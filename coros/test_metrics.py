"""Offline regression tests for the COROS sync."""
import datetime as dt
import json
import os
from pathlib import Path
import subprocess
import tempfile
import unittest
from unittest.mock import patch

import build
import mac_sync
import cloud_sync


class MetricsTest(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        env = patch.dict(os.environ, VENTURA_CACHE=tmp.name)
        env.start()
        self.addCleanup(env.stop)

    def test_health_only(self):
        (self.root/'health.txt').write_text(
            'Resting HR (current): 47 bpm\n--- 20260101 ---\nTest RHR: 42 bpm\n'
            'Sleep HR: Avg 38 bpm | Min 34 bpm\n--- 20260102 ---\nTest RHR: No data\n')
        self.assertEqual(build.resting_history(), [['2026-01-01',42]])
        (self.root/'health.txt').write_text('--- 20260103 ---\nTest RHR: 45 bpm\n')
        (self.root/'rhr.txt').write_text('2026-01-03: 44 bpm')
        self.assertEqual(build.resting_history(), [['2026-01-01',42],['2026-01-03',44]])

    def test_catalog(self):
        result = subprocess.CompletedProcess([], 0, json.dumps([
            {'name':'queryTrainingLoad','inputSchema':{'properties':{'days':{'maximum':30}}}},
            {'name':'queryRecovery','inputSchema':{'required':['unsupported']}}]))
        with patch('build.subprocess.run',return_value=result), patch('build.call') as query:
            query.return_value = ('2026-01-03\nComment: Stable\nShort-Term Load: 100\n'
                                  'Long-Term Load: 99\nLoad Ratio: 1.01')
            build.optional_metrics(build.catalog())
            query.assert_called_once_with('queryTrainingLoad',{'days':30})
            self.assertEqual(build.txt('load.txt'),query.return_value)

    def test_unknown_tool_keeps_cache(self):
        (self.root/'recovery.txt').write_text('Recovery: 71%')
        with patch('build.call',return_value='Unknown tool') as query:
            build.optional_metrics({'queryDailyHealthData':{}})
            query.assert_not_called()
            build.optional_metrics({'queryRecoveryStatus':{}})
            self.assertEqual(build.txt('recovery.txt'),'Recovery: 71%')

    def test_evolab_only(self):
        replies = {
            'trainingLoad': ('--- 20260102 ---\nShort-Term Load: 86\nLong-Term Load: 100\nLoad Ratio: 86%\n'
                             '2026-01-03\nComment: Stable\nShort-Term Load: 93\nLong-Term Load: 100\nLoad Ratio: 0.93'),
            'overview': ('VO2max: 52\nRunning Level: 87.5\nThreshold Pace: 3:55 /km\n'
                         '5 km Prediction: 18:31\n10 km Prediction: 38:42\n'
                         'Half Marathon Prediction: 1:23:00\nMarathon Prediction: 2:57:00'),
            'recovery': 'Recovery: 80%\nLevel: Good\nFull Recovery Time: 12h',
        }
        tools = {'queryEvoLab':{}, 'queryRecoveryStatus':{}, 'queryDailyHealthData':{}}
        with patch('build.call',side_effect=lambda name,args:replies[args['section']]) as query:
            build.optional_metrics(tools)
            self.assertEqual([c.args for c in query.call_args_list],[
                ('queryEvoLab',{'section':'trainingLoad','days':120}),
                ('queryEvoLab',{'section':'overview'}),
                ('queryEvoLab',{'section':'recovery'})])
        self.assertEqual(list(build.load_rows(build.txt('load.txt'))),[
            ['2026-01-02',86,100,0.86,''],['2026-01-03',93,100,0.93,'Stable']])
        self.assertEqual(build.assessment(build.txt('fitness.txt'),build.txt('recovery.txt')),
                         dict(vo2='52',level='87.5',thr='3:55',k5='18:31',k10='38:42',
                              half='1:23:00',mar='2:57:00',recovery='80',recLevel='Good'))

    def test_bad_evolab_does_not_replace_valid_cache(self):
        for fn in build.EVOLAB:
            (self.root/fn).write_text('old')
        with patch('build.call',side_effect=lambda name,args: 'Recovery: 101%' if args.get('section')=='recovery' else 'No data'):
            build.optional_metrics({'queryEvoLab':{}})
        self.assertTrue(all(build.txt(fn)=='old' for fn in build.EVOLAB))
        self.assertEqual(build.assessment('Half Marathon Prediction: 1:22:00','Recovery: 0%')['recovery'],'0')
        self.assertIsNone(build.assessment('Half Marathon Prediction: 1:22:00','')['mar'])


    def test_all_supported(self):
        responses = {'queryTrainingLoadAssessment':'2026-01-03\nComment: Stable\nShort-Term Load: 93\nLong-Term Load: 100\nLoad Ratio: 0.93',
                     'queryRestingHeartRate':'2026-01-03: 44 bpm',
                     'queryFitnessAssessmentOverview':'VO2max: 53',
                     'queryRecoveryStatus':'Recovery: 90%'}
        with patch('build.call',side_effect=lambda name,args:responses[name]):
            build.optional_metrics({name:{} for name in responses})
        for fn, names in build.OPTIONAL.items():
            self.assertEqual(build.txt(fn),responses[names[0]])


class MorningSyncTest(unittest.TestCase):
    def test_quarter_hours_and_missed_full_sync(self):
        events = [e['Hour'] * 60 + e['Minute'] for e in mac_sync.schedule()]
        self.assertEqual(events, list(range(6 * 60, 12 * 60 + 1, 15)) + [18 * 60])
        evening = dt.datetime(2026, 12, 29, 18, 2)
        morning = dt.datetime(2026, 12, 30, 8)
        self.assertTrue(mac_sync.quick_check(morning - dt.timedelta(minutes=15), evening))
        self.assertFalse(mac_sync.quick_check(morning, evening))
        wake = morning + dt.timedelta(hours=1, minutes=7)
        self.assertFalse(mac_sync.quick_check(wake, evening))
        self.assertTrue(mac_sync.quick_check(wake, morning))
        self.assertFalse(mac_sync.quick_check(morning.replace(hour=18), morning))

    def test_late_upload_and_failed_publication(self):
        today = build.TODAY.isoformat()
        live = dict(runs=[], bikes=[], sleep=[dict(date=today, mins=415)])
        response = (f'Sport Records (1 record)\n1. Run — {today}\n'
                    'SportType: 100\nDuration: 40:00\nLabelId: 123')
        with patch('build.call',return_value=response):
            self.assertTrue(build.morning_changes(live))
            live['runs'].append(dict(id='123', splits=[]))
            self.assertTrue(build.morning_changes(live))
            live['runs'][0]['splits'] = [[1, 480]]
            self.assertFalse(build.morning_changes(live))

    def test_sleep_arrives_on_a_rest_day(self):
        live = dict(runs=[], bikes=[], sleep=[])
        sleep = build.TODAY.isoformat() + '\nMain Sleep (asleep): 7h 15min'
        with patch('build.call',side_effect=['Sport Records (0 records)', sleep]):
            self.assertTrue(build.morning_changes(live))
        with patch('build.call',return_value='Sport Records (2 records)'):
            with self.assertRaisesRegex(RuntimeError, 'Incomplete'):
                build.morning_changes(live)

    def test_cloud_laps_survive_until_mac_catches_up(self):
        run = dict(id='123', date=build.TODAY.isoformat(), mi=5.0, secs=2400, splits=[[1.0,480]])
        base = dict(runs=[], bikes=[], sleep=[])
        prior = dict(runs=[run], sleep=[])
        trimmed = dict(runs=[], sleep=[])
        with self.assertRaisesRegex(ValueError, 'Lost activity'):
            cloud_sync.validate(trimmed, base, prior)
        base['runs'].append(run)
        cloud_sync.validate(trimmed, base, prior)
        with self.assertRaisesRegex(ValueError, 'Invalid activity'):
            cloud_sync.validate(dict(prior,runs=[dict(run,location='private')]), base, prior)


if __name__ == '__main__':
    unittest.main()
