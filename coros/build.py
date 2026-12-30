"""Build the Ventura BQ 2027 Precision Telemetry Dashboard from live COROS data.
   python3 build.py --fetch   # pull activities, laps, load, RHR, HRV, sleep, daily health
   python3 build.py           # rebuild from cached data
"""
import json, math, re, os, subprocess, sys, datetime as dt

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from plan import W, NOTES, LOAD_HIST

RUN_TYPES = {100, 101, 102, 103}
BIKE_TYPES = {200, 201, 202, 203, 204}

def call(tool, args):
    r = subprocess.run(['coros-mcp', 'call-tool', '--tool', tool, '--arguments-json', json.dumps(args)], capture_output=True, text=True)
    if r.returncode != 0 or not r.stdout.strip():
        print(f"[warn] {tool} failed (rc={r.returncode}): {(r.stderr or 'empty stdout').strip()[:200]}", file=sys.stderr)
        return ''
    try:
        d = json.loads(r.stdout)
        if d.get('isError'): return ''
        t = d['content'][0]['text']
    except (ValueError, KeyError, TypeError, IndexError, AttributeError):
        return ''
    try: t = json.loads(t)
    except Exception: pass
    return t

def p(*a):
    # The launch agent builds in isolation but retains the private Mac cache.
    root = HERE if a[0] in ('dashboard.template.html', 'sprite.svg') else os.environ.get('VENTURA_CACHE', HERE)
    return os.path.join(root, *a)
TODAY = dt.date.today()

def parse_records(t):
    out = []
    for blk in re.split(r'\n\d+\. ', t)[1:]:
        g = lambda pat: (re.search(pat, blk) or [None, None])[1]
        m = re.match(r'(.+?) — (\d{4}-\d\d-\d\d)', blk)
        if not m: continue
        out.append(dict(sport=m[1], date=m[2], name=g(r'Location: (.+)'), dur=g(r'Duration: ([\d:]+)'),
            km=float(g(r'Distance: ([\d.]+) km') or 0), hr=int(g(r'Avg HR: (\d+)') or 0), st=int(g(r'SportType: (\d+)') or 0),
            start=int(g(r'startTimestamp=(\d+)') or 0), labelId=g(r'LabelId: (\d+)')))
    return out

# The installed CLI's live catalog can differ from the connector's cached list.
# Only call known, read-only queries. A successful response must also have
# recognizable measurements before replacing a good local cache.
OPTIONAL = {
    'load.txt': ('queryTrainingLoadAssessment','queryTrainingLoad','queryTrainingLoadHistory'),
    'rhr.txt': ('queryRestingHeartRate','queryRestingHR','queryRestingHeartRateHistory'),
    'fitness.txt': ('queryFitnessAssessmentOverview','queryFitnessAssessment','queryRunningFitness'),
    'recovery.txt': ('queryRecoveryStatus','queryRecovery','queryRecoveryAssessment'),
}


def catalog():
    try:
        proc = subprocess.run(['coros-mcp','list-tools','--refresh'], capture_output=True,
                              text=True, timeout=25, check=True)
        tools = json.loads(proc.stdout)
        if isinstance(tools, dict):
            tools = tools.get('tools', [])
        names = {t['name']:t.get('inputSchema') or {} for t in tools}
        if names:
            return names
    except (OSError, ValueError, TypeError, KeyError, subprocess.SubprocessError):
        pass
    print('[warn] Could not refresh COROS catalog; trying standard queries', file=sys.stderr)
    return None


# Only trainingLoad accepts a lookback here. Dates or days on the other
# two sections would return history in place of the current assessment.
EVOLAB = {
    'load.txt': {'section':'trainingLoad', 'days':120},
    'fitness.txt': {'section':'overview'},
    'recovery.txt': {'section':'recovery'},
}


def load_rows(text):
    parts = re.split(r'(?<!\d)(\d{4}-?\d\d-?\d\d)(?!\d)', text)
    for stamp, row in zip(parts[1::2],parts[2::2]):
        try:
            day = dt.datetime.strptime(stamp.replace('-',''), '%Y%m%d').date()
        except ValueError:
            continue
        short = re.search(r'Short[- ]Term Load:\s*(\d+)', row, re.I)
        long = re.search(r'Long[- ]Term Load:\s*(\d+)', row, re.I)
        ratio = re.search(r'Load Ratio:\s*(\d+(?:\.\d+)?)\s*(%?)', row, re.I)
        comment = re.search(r'Comment:[ \t]*([^|\r\n]+)', row, re.I)
        if short and long and ratio and day <= TODAY:
            value = float(ratio[1]) / (100 if ratio[2] else 1)
            yield [day.isoformat(), int(short[1]), int(long[1]), value,
                   comment[1].strip() if comment else '']


def assessment(fit, rec):
    def field(label, fmt, source=fit):
        match = re.search(r'(?:^|[\n|])[\s*•-]*(?:'+label+r')\s*:\s*('+fmt+r')',source,re.I)
        return match[1].strip() if match else None
    time = r'(?:\d+:)?\d{1,2}:[0-5]\d'
    return dict(
        vo2=field(r'VO[2₂]\s*max',r'\d+(?:\.\d+)?'),
        level=field('Running Level',r'\d+(?:\.\d+)?'),
        thr=field('Threshold Pace',time),
        k5=field(r'5\s*km?(?: Prediction)?',time),
        k10=field(r'10\s*km?(?: Prediction)?',time),
        half=field(r'Half[- ]Marathon(?: Prediction)?',time),
        mar=field(r'(?:Full )?Marathon(?: Prediction)?',time),
        recovery=field(r'Recovery(?: Percentage| Status)?',r'(?:100|\d{1,2})(?=\s*%)',rec),
        recLevel=field(r'(?:Recovery )?Level',r'[^|\r\n]+',rec)
    )


def requests_for(fn, names, tools):
    if fn in EVOLAB and (tools is None or 'queryEvoLab' in tools):
        yield 'queryEvoLab', EVOLAB[fn]
    for name in (names if tools is not None else names[:1]):
        if tools is not None and name not in tools:
            continue
        args = {'days':120} if fn in ('load.txt','rhr.txt') else {}
        if tools is not None:
            schema = tools[name]
            props = schema.get('properties', {})
            if 'properties' in schema and 'days' not in props:
                args.pop('days', None)
            if 'days' in args:
                args['days'] = min(args['days'], props.get('days',{}).get('maximum',120))
            if {'startDate','endDate'} <= props.keys() and 'days' not in args:
                args.update(startDate=(TODAY-dt.timedelta(days=119)).strftime('%Y%m%d'),
                            endDate=TODAY.strftime('%Y%m%d'))
            if set(schema.get('required',[]))-args.keys():
                continue
        yield name,args


def optional_metrics(tools):
    for fn, names in OPTIONAL.items():
        for name,args in requests_for(fn,names,tools):
            value = call(name,args)
            if not isinstance(value,str) or not value.strip():
                continue
            if fn == 'load.txt':
                rows = list(load_rows(value))
                if not rows:
                    continue
                detail = 'through '+max(row[0] for row in rows)
            elif fn == 'fitness.txt':
                fields = [k for k,v in assessment(value,'').items() if v]
                if not fields:
                    continue
                detail = ', '.join(fields)
            elif fn == 'recovery.txt':
                if assessment('',value)['recovery'] is None:
                    continue
                detail = 'current'
            else:
                if not re.search(r'\d{4}-\d\d-\d\d: \d+ bpm',value):
                    continue
                detail = 'history'
            with open(p(fn)+'.new','w') as f:
                f.write(value)
            os.replace(p(fn)+'.new',p(fn))
            print('[sync]',name,args.get('section',''),detail)
            break
        else:
            if fn != 'rhr.txt':
                print('[info] No compatible reading for',EVOLAB[fn]['section'],file=sys.stderr)



def resting_history():
    # The dated test is distinct from the undated current value in the header
    # and the daily low or sleeping heart rate.
    path = p('rhr_history.json')
    readings = {}
    if os.path.isfile(path):
        with open(path) as f:
            readings.update(json.load(f))
    parts = re.split(r'--- (\d{8}) ---', txt('health.txt'))
    for stamp, body in zip(parts[1::2],parts[2::2]):
        test = re.search(r'(?m)^Test RHR:\s*(\d+) bpm',body)
        if test and 0 < int(test[1]) < 250:
            date = dt.datetime.strptime(stamp,'%Y%m%d').date().isoformat()
            readings[date] = int(test[1])
    for date,value in re.findall(r'(\d{4}-\d\d-\d\d): (\d+) bpm',txt('rhr.txt')):
        if 0 < int(value) < 250:
            readings[date] = int(value)
    rows = [[date,readings[date]] for date in sorted(readings) if date <= TODAY.isoformat()]
    with open(path+'.new','w') as f:
        json.dump(rows,f)
    os.replace(path+'.new',path)
    return rows


def activity_records(start, end):
    response = call('querySportRecords', {'startDate': start.strftime('%Y%m%d'), 'endDate': end.strftime('%Y%m%d')})
    if not isinstance(response, str) or not re.search(r'Sport Records|no (?:sport )?records', response, re.I):
        raise RuntimeError(f'COROS activity query failed for {start} through {end}; keeping previous data')
    parsed = parse_records(response)
    count = re.search(r'\((\d+) records?\)', response)
    if count and int(count[1]) != len(parsed):
        raise RuntimeError('Incomplete COROS record list')
    return parsed


def morning_changes(published):
    # Compare with what made it to the site. A failed push can leave the Mac
    # cache ahead of the published runs, even when COROS hasn't changed again.
    recent = activity_records(TODAY - dt.timedelta(days=1), TODAY)
    complete = {r['id'] for r in published['runs'] if r['splits']}
    rides = [(b['date'], b['mins']) for b in published['bikes']]
    for r in recent:
        if r['st'] in RUN_TYPES and r['labelId'] not in complete:
            return True
        if r['st'] in BIKE_TYPES:
            h, m, s = ([0] + [int(x) for x in (r['dur'] or '0:0').split(':')])[-3:]
            ride = (r['date'], round((h * 3600 + m * 60 + s) / 60))
            if ride not in rides:
                return True
            rides.remove(ride)
    today = TODAY.isoformat()
    if any(n['date'] == today and n['mins'] for n in published['sleep']):
        return False
    sleep = call('querySleepOverview', {'days': 2})
    return isinstance(sleep, str) and any(
        block.startswith(today + '\n') and 'Main Sleep (asleep):' in block
        for block in re.split(r'\n(?=\d{4}-\d\d-\d\d\n)', sleep))


def fetch(start=None):
    recs = {r['labelId']: r for r in json.load(open(p('all_records.json')))} if os.path.exists(p('all_records.json')) else {}
    d = max(dt.date(2026, 7, 13), TODAY - dt.timedelta(days=21)) if recs else dt.date(2026, 7, 13)
    if start is not None: d = start
    while d <= TODAY:
        e = min(d + dt.timedelta(days=6), TODAY)
        for r in activity_records(d, e):
            if r['labelId']:
                recs[r['labelId']] = r
        d = e + dt.timedelta(days=1)
    json.dump(sorted(recs.values(), key=lambda r: r['start']), open(p('all_records.json'), 'w'), indent=1)
    os.makedirs(p('laps'), exist_ok=True)
    for r in recs.values():
        f = p('laps', r['labelId'] + '.json')
        if r['st'] in RUN_TYPES and r['date'] >= '2026-07-20' and not valid_laps(f):
            out = subprocess.run(['coros-mcp', 'call-tool', '--tool', 'queryActivityLapData', '--arguments-json',
                                  json.dumps({'labelId': r['labelId'], 'sportType': r['st']})], capture_output=True, text=True).stdout
            if valid_laps(f, out):
                with open(f, 'w') as lap_file:
                    lap_file.write(out)
            else:
                print('[warn] No usable laps for', r['date'], '— will retry on next sync')
    tools = catalog()
    optional_metrics(tools)
    for tool, args, fn in [
        ('querySleepHrv', {'startDate': '20260715', 'endDate': TODAY.strftime('%Y%m%d')}, 'hrv.txt'),
        ('querySleepOverview', {'days': 30}, 'sleep.txt'),
        ('queryDailyHealthData', {'days': 30}, 'health.txt'),
    ]:
        t = call(tool, args)
        out = t if isinstance(t, str) else json.dumps(t)
        expected = {'health.txt':'--- ', 'hrv.txt':'HRV Avg:', 'sleep.txt':'Main Sleep (asleep):'}
        if expected[fn] in out:
            with open(p(fn), 'w') as cache:
                cache.write(out)
        else:
            print(f"[warn] keeping previous {fn} (empty response from {tool})", file=sys.stderr)

def valid_laps(path, raw=None):
    try:
        if raw is None:
            with open(path) as f:
                raw = f.read()
        return bool(json.loads(json.loads(raw)['content'][0]['text']).get('lapGroups'))
    except (OSError, ValueError, TypeError, KeyError, IndexError, AttributeError):
        return False

def txt(fn):
    fp = p(fn)
    if not os.path.exists(fp): return ''
    with open(fp) as f:
        t = f.read()
    try: return json.loads(t)
    except Exception: return t

def gap_fallback(pace_s, dist_mi, gain_ft, loss_ft):
    """Velocity-proportional Minetti-inspired fallback GAP when COROS adjustedPace is absent."""
    if not pace_s or dist_mi < 0.20: return pace_s
    up_pct = (gain_ft / dist_mi) / 52.8
    dn_pct = (loss_ft / dist_mi) / 52.8
    # +1% grade ~ +3.3% slower; -1% grade ~ -1.8% faster
    factor = max(0.75, min(1.35, 1.0 - 0.033 * up_pct + 0.018 * dn_pct))
    return round(pace_s * factor)

def laps_for(lid):
    f = p('laps', lid + '.json')
    if not os.path.exists(f): return [], 0, 0, 0
    try:
        d = json.loads(json.load(open(f))['content'][0]['text'])
    except Exception:
        return [], 0, 0, 0
    g = {x['type']: x for x in d.get('lapGroups', [])}
    use = g.get(10) or g.get(2)
    out = []
    for l in (use or {}).get('laps', []):
        if not l.get('avgPace') or l['distance'] < 1600: continue
        mi = round(l['distance'] / 160934.4, 2)
        ps = round(l['avgPace'] * 1.609344)
        up = round(l.get('elevGain', 0) * 3.281)
        dn = round(l.get('totalDescent', 0) * 3.281)
        # Prefer COROS native second-by-second adjustedPace when sane (within +-35% of raw pace)
        ap = l.get('adjustedPace')
        if ap and ap > 0:
            gp_cand = round(ap * 1.609344)
            gp = gp_cand if 0.65 * ps <= gp_cand <= 1.35 * ps else gap_fallback(ps, mi, up, dn)
        else:
            gp = gap_fallback(ps, mi, up, dn)
        out.append([mi, ps, l.get('avgHr', 0), l.get('maxHr', 0), l.get('avgCadence', 0), up, dn, gp])
    tot = g.get(-1, {}).get('laps', [{}])[0]
    tot_ap = tot.get('adjustedPace')
    run_gap = round(tot_ap * 1.609344) if tot_ap and tot_ap > 0 else 0
    return out, round(tot.get('elevGain', 0) * 3.281), round(tot.get('totalDescent', 0) * 3.281), run_gap

def merge_load(raw_recs=None):
    hist_p = p('load_history.json')
    by_d = {x[0]: x for x in json.load(open(hist_p))} if os.path.exists(hist_p) else {}
    # Drop previously bridged rows so fresh COROS data always wins and bridges recompute cleanly
    by_d = {k: v for k, v in by_d.items() if v[4] != 'Bridged'}
    for item in LOAD_HIST.split('|'):
        mo, d_, st, lt = item.split()
        ds = dt.datetime.strptime(f'2026 {mo} {d_}', '%Y %b %d').date().isoformat()
        by_d.setdefault(ds, [ds, int(st), int(lt), round(int(st) / int(lt), 2), ''])
    for row in load_rows(txt('load.txt')):
        by_d[row[0]] = row

    # Bridge any multi-day gaps (e.g. Sep 16 - Nov 3) from actual COROS activities using calibrated Banister TRIMP EWMA
    if raw_recs:
        trimp_d = {}
        for r in raw_recs:
            h, m_, s = ([0] + [int(x) for x in (r.get('dur') or '0:0').split(':')])[-3:]
            mins = (h * 3600 + m_ * 60 + s) / 60.0
            hr = r.get('hr') or 130
            hrr = max(0.1, min(1.0, (hr - 44.0) / (186.0 - 44.0)))
            trimp_d[r['date']] = trimp_d.get(r['date'], 0.0) + mins * hrr * 0.64 * math.exp(1.92 * hrr)
        keys = sorted(by_d)
        for i in range(len(keys) - 1):
            d0 = dt.date.fromisoformat(keys[i])
            d1 = dt.date.fromisoformat(keys[i + 1])
            gap_days = (d1 - d0).days
            if gap_days <= 2: continue
            stl, ltl = float(by_d[keys[i]][1]), float(by_d[keys[i]][2])
            sim = []
            cur = d0 + dt.timedelta(days=1)
            while cur <= d1:
                tl = trimp_d.get(cur.isoformat(), 0.0) * 1.22
                stl = stl + (tl - stl) / 7.0
                ltl = ltl + (tl - ltl) / 42.0
                sim.append((cur.isoformat(), stl, ltl))
                cur += dt.timedelta(days=1)
            # Smoothly anchor end-of-gap residual to the exact observed COROS endpoint
            err_s = by_d[keys[i + 1]][1] - sim[-1][1]
            err_l = by_d[keys[i + 1]][2] - sim[-1][2]
            n = len(sim)
            for idx, (ds, s_v, l_v) in enumerate(sim[:-1], start=1):
                frac = idx / float(n)
                s_adj = max(1, round(s_v + err_s * frac))
                l_adj = max(1, round(l_v + err_l * frac))
                by_d[ds] = [ds, s_adj, l_adj, round(s_adj / l_adj, 2), 'Bridged']

    out = [by_d[k] for k in sorted(by_d)]
    json.dump(out, open(hist_p, 'w'), indent=1)
    return out

def merge_sleep():
    hist_p = p('sleep_history.json')
    by_d = {x['date']: x for x in json.load(open(hist_p))} if os.path.exists(hist_p) else {}
    for blk in re.split(r'\n(?=\d{4}-\d\d-\d\d\n)', txt('sleep.txt')):
        m = re.match(r'(\d{4}-\d\d-\d\d)\n', blk)
        if not m: continue
        d = m[1]
        sc = re.search(r'Sleep Score: (\d+)', blk)
        hm = re.search(r'Main Sleep \(asleep\): (\d+)h (\d+)min', blk)
        dp = re.search(r'Deep Sleep Ratio: (\d+)%', blk)
        rm = re.search(r'REM Ratio: (\d+)%', blk)
        mins = (int(hm[1]) * 60 + int(hm[2])) if hm else 0
        rec = by_d.setdefault(d, dict(date=d, score=0, mins=0, deep=0, rem=0, hrAvg=0, hrMin=0))
        if sc: rec['score'] = int(sc[1])
        if mins: rec['mins'] = mins
        if dp: rec['deep'] = int(dp[1])
        if rm: rec['rem'] = int(rm[1])
    parts = re.split(r'--- (\d{8}) ---', txt('health.txt'))
    for i in range(1, len(parts) - 1, 2):
        ds = parts[i]
        d = f"{ds[:4]}-{ds[4:6]}-{ds[6:8]}"
        shr = re.search(r'Sleep HR: Avg (\d+) bpm \| Min (\d+) bpm', parts[i + 1])
        if shr:
            rec = by_d.setdefault(d, dict(date=d, score=0, mins=0, deep=0, rem=0, hrAvg=0, hrMin=0))
            rec['hrAvg'] = int(shr[1])
            rec['hrMin'] = int(shr[2])
    out = [by_d[k] for k in sorted(by_d)]
    json.dump(out, open(hist_p, 'w'), indent=1)
    return out

def build():
    runs = []
    bikes = []
    raw_recs = json.load(open(p('all_records.json')))
    for r in raw_recs:
        if r['date'] < '2026-07-20': continue
        h, m_, s = ([0] + [int(x) for x in (r['dur'] or '0:0').split(':')])[-3:]
        secs = h * 3600 + m_ * 60 + s
        if r['st'] in BIKE_TYPES:
            bikes.append(dict(date=r['date'], mins=round(secs / 60), hr=r['hr'], name=r['name'] or 'Bike'))
            continue
        if r['st'] not in RUN_TYPES: continue
        splits, gain, loss, run_gap = laps_for(r['labelId'])
        mi = r['km'] / 1.609344
        pace = round(secs / mi) if mi else 0
        if run_gap and 0.65 * pace <= run_gap <= 1.35 * pace:
            gp = run_gap
        elif splits:
            tot_d = sum(x[0] for x in splits)
            gp = round(sum(x[7] * x[0] for x in splits) / tot_d) if tot_d else pace
        else:
            gp = gap_fallback(pace, mi, gain, loss) if mi else 0
        runs.append(dict(id=r['labelId'], date=r['date'], name=r['name'], mi=round(mi, 2), secs=secs,
                         pace=pace, gap=gp, hr=r['hr'], gain=gain, loss=loss, splits=splits))
    load = merge_load(raw_recs)
    sleep = merge_sleep()
    rhr = resting_history()
    hrv = [[m[1], int(m[2]), m[3].strip(), int(m[4]), int(m[5]), int(m[6])] for m in re.finditer(
        r'(\d{4}-\d\d-\d\d):\n\s+HRV Avg: (\d+) ms — ([^\n]+)\n\s+Normal Range: (\d+) - (\d+) ms\n\s+Baseline: (\d+)', txt('hrv.txt'))]
    # Do not advertise an old recovery percentage as today's reading.
    def current(fn):
        return txt(fn) if os.path.isfile(p(fn)) and dt.date.fromtimestamp(os.path.getmtime(p(fn))) == TODAY else ''
    fitness = assessment(current('fitness.txt'), current('recovery.txt'))
    weeks = [dict(n=n, name=nm, phase=ph, start=st, focus=fo, note=NOTES.get(n, ''),
                  days=[dict(date=d, kind=k, title=t, mi=mi, detail=de) for d, k, t, mi, de in days]) for n, nm, ph, st, fo, days in W]

    # Compute plain-English training block comparisons (Chicago, CIM, and live-accumulating Ventura)
    def summarize_block(name, s0, s1, outcome, approach, mp_cut, planned_mi=0, planned_lr_mp=0, is_current=False):
        br = [r for r in runs if s0 <= r['date'] <= s1]
        end_ref = min(TODAY, dt.date.fromisoformat(s1)) if is_current else dt.date.fromisoformat(s1)
        start_d = dt.date.fromisoformat(s0)
        elapsed_wks = max(1.0, ((end_ref - start_d).days + 1) / 7.0) if end_ref >= start_d else 0.0
        total_wks = max(1, round(((dt.date.fromisoformat(s1) - start_d).days + 1) / 7.0))
        tot_mi = round(sum(r['mi'] for r in br), 1)
        tot_secs = sum(r['secs'] for r in br)
        tot_hrs = round(tot_secs / 3600.0, 1)
        wk_div = elapsed_wks if (is_current and elapsed_wks > 0) else total_wks
        avg_wk_mi = round(tot_mi / wk_div, 1) if br else 0.0
        avg_wk_hrs = round(tot_hrs / wk_div, 1) if br else 0.0
        easy = [r for r in br if r['mi'] >= 3.0 and 120 <= r['hr'] <= 150 and r['gap'] > 0]
        easy_mi = sum(r['mi'] for r in easy)
        avg_easy_gap = round(sum(r['gap'] * r['mi'] for r in easy) / easy_mi) if easy_mi else 0
        avg_easy_hr = round(sum(r['hr'] * r['mi'] for r in easy) / easy_mi) if easy_mi else 0
        beats_per_mi = round(avg_easy_hr * (avg_easy_gap / 60.0)) if (avg_easy_hr and avg_easy_gap) else 0
        longs = [r for r in br if r['mi'] >= 13.0]
        avg_long_mi = round(sum(r['mi'] for r in longs) / len(longs), 1) if longs else 0.0
        lr_mp_total = 0.0
        for r in longs:
            m_mp = sum(sp[0] for sp in r['splits'] if sp[0] >= 0.4 and sp[7] <= mp_cut)
            if m_mp >= 1.5:
                lr_mp_total += m_mp
        lr_mp_total = round(lr_mp_total, 1)
        avg_lr_mp = round(lr_mp_total / len(longs), 1) if longs else 0.0
        return dict(
            name=name, start=s0, end=s1, weeks=total_wks, runs=len(br),
            outcome=outcome, approach=approach, isCurrent=is_current,
            totalMi=tot_mi, plannedMi=planned_mi, avgWkMi=avg_wk_mi,
            totalHrs=tot_hrs, avgWkHrs=avg_wk_hrs,
            avgEasyPace=avg_easy_gap, avgEasyHr=avg_easy_hr, beatsPerMi=beats_per_mi,
            longCount=len(longs), avgLongMi=avg_long_mi,
            lrMpTotal=lr_mp_total, avgLrMp=avg_lr_mp, plannedLrMp=planned_lr_mp
        )

    ventura_plan_mi = round(sum(d[3] for _, _, _, _, _, days in W for d in days if d[0] <= '2027-02-20'), 1)
    blocks = [
        summarize_block('Chicago', '2026-07-20', '2026-10-10', '3:10:17 finish',
                        'Steady aerobic base with lighter race-pace volume inside long runs.', 405),
        summarize_block('CIM', '2026-10-12', '2026-12-06', 'DNS (illness)',
                        'Short turnaround with 2× more race-pace miles per long run; peaked at 21 mi @ 152 bpm.', 395),
        summarize_block('Ventura', '2026-12-07', '2027-02-20', 'Goal 2:46–2:47',
                        'Higher weekly volume (50+ mi/wk), sub-threshold Tuesdays, and 53+ race-pace long-run miles.',
                        392, planned_mi=ventura_plan_mi, planned_lr_mp=53.0, is_current=True),
    ]

    data = dict(asof=TODAY.isoformat(), weeks=weeks, blocks=blocks, runs=sorted(runs, key=lambda r: r['date']),
                bikes=sorted(bikes, key=lambda b: b['date']), load=load,
                rhr=sorted(rhr), hrv=sorted(hrv), sleep=sleep, fitness=fitness)
    tpl = open(p('dashboard.template.html')).read()
    sprite = open(p('sprite.svg')).read() if os.path.exists(p('sprite.svg')) else ''
    out = tpl.replace('<!--__SPRITE__-->', sprite).replace('/*__DATA__*/null', json.dumps(data, separators=(',', ':')))
    out_path = os.path.join(os.path.dirname(HERE), 'ventura-dashboard.html')
    idx_path = os.path.join(os.path.dirname(HERE), 'index.html')
    open(out_path, 'w').write(out)
    open(idx_path, 'w').write(out)
    print('built', len(runs), 'runs,', len(bikes), 'bikes,', len(load), 'load days,', len(rhr), 'rhr,', len(hrv), 'hrv,', len(sleep), 'sleep nights, asof', TODAY)

if __name__ == '__main__':
    if '--if-new' in sys.argv and not morning_changes(json.load(sys.stdin)):
        print('No new activities or sleep since the last publication.')
        sys.exit(0)
    if '--fetch' in sys.argv: fetch()
    build()
