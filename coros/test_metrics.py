"""Offline regression tests for optional COROS readings."""
import json
import os
from pathlib import Path
import subprocess
import tempfile
import unittest
from unittest.mock import patch

import build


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

    def test_all_supported(self):
        responses = {'queryTrainingLoadAssessment':'2026-01-03\nComment: Stable\nShort-Term Load: 93\nLong-Term Load: 100\nLoad Ratio: 0.93',
                     'queryRestingHeartRate':'2026-01-03: 44 bpm',
                     'queryFitnessAssessmentOverview':'VO2max: 53',
                     'queryRecoveryStatus':'Recovery: 90%'}
        with patch('build.call',side_effect=lambda name,args:responses[name]):
            build.optional_metrics({name:{} for name in responses})
        for fn, (names, _) in build.OPTIONAL.items():
            self.assertEqual(build.txt(fn),responses[names[0]])


if __name__ == '__main__':
    unittest.main()
