"""Build the Ventura BQ 2027 dashboard from live COROS data.
   python3 build.py --fetch   # pull new activities, laps, load, RHR, HRV from COROS, then build
   python3 build.py           # rebuild from cached data
"""
import json, re, os, subprocess, sys, datetime as dt, base64

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from plan import W, NOTES, LOAD_HIST

def call(tool, args):
    r = subprocess.run(['coros-mcp', 'call-tool', '--tool', tool, '--arguments-json', json.dumps(args)], capture_output=True, text=True)
    t = json.loads(r.stdout)['content'][0]['text']
    try: t = json.loads(t)
    except Exception: pass
    return t

def p(*a): return os.path.join(HERE, *a)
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

def fetch():
    recs = {r['labelId']: r for r in json.load(open(p('all_records.json')))} if os.path.exists(p('all_records.json')) else {}
    # Refresh last 21 days to stay fast while capturing any new runs/rides
    d = max(dt.date(2026, 7, 13), TODAY - dt.timedelta(days=21)) if recs else dt.date(2026, 7, 13)
    while d <= TODAY:
        e = min(d + dt.timedelta(days=6), TODAY)
        for r in parse_records(call('querySportRecords', {'startDate': d.strftime('%Y%m%d'), 'endDate': e.strftime('%Y%m%d')})):
            if r['labelId']:
                recs[r['labelId']] = r
        d = e + dt.timedelta(days=1)
    json.dump(sorted(recs.values(), key=lambda r: r['start']), open(p('all_records.json'), 'w'), indent=1)
    os.makedirs(p('laps'), exist_ok=True)
    for r in recs.values():
        f = p('laps', r['labelId'] + '.json')
        if r['st'] == 100 and r['date'] >= '2026-07-20' and not os.path.exists(f):
            out = subprocess.run(['coros-mcp', 'call-tool', '--tool', 'queryActivityLapData', '--arguments-json',
                                  json.dumps({'labelId': r['labelId'], 'sportType': 100})], capture_output=True, text=True).stdout
            open(f, 'w').write(out)
    for tool, args, fn in [('queryTrainingLoadAssessment', {'days': 120}, 'load.txt'),
                           ('queryRestingHeartRate', {'days': 120}, 'rhr.txt'),
                           ('querySleepHrv', {'startDate': '20260715', 'endDate': TODAY.strftime('%Y%m%d')}, 'hrv.txt'),
                           ('queryFitnessAssessmentOverview', {}, 'fitness.txt'),
                           ('queryRecoveryStatus', {}, 'recovery.txt')]:
        t = call(tool, args)
        open(p(fn), 'w').write(t if isinstance(t, str) else json.dumps(t))

def txt(fn):
    t = open(p(fn)).read()
    try: return json.loads(t)
    except Exception: return t

def laps_for(lid):
    f = p('laps', lid + '.json')
    if not os.path.exists(f): return []
    d = json.loads(json.load(open(f))['content'][0]['text'])
    g = {x['type']: x for x in d.get('lapGroups', [])}
    use = g.get(10) or g.get(2)
    out = []
    for l in (use or {}).get('laps', []):
        if not l.get('avgPace') or l['distance'] < 1600: continue
        out.append([round(l['distance'] / 160934.4, 2), round(l['avgPace'] * 1.609344), l['avgHr'], l['maxHr'], l['avgCadence'],
                    round(l['elevGain'] * 3.281), round(l.get('totalDescent', 0) * 3.281)])
    tot = g.get(-1, {}).get('laps', [{}])[0]
    return out, round(tot.get('elevGain', 0) * 3.281), round(tot.get('totalDescent', 0) * 3.281)

def build():
    runs = []
    for r in json.load(open(p('all_records.json'))):
        if r['st'] != 100 or r['date'] < '2026-07-20': continue
        res = laps_for(r['labelId'])
        splits, gain, loss = res if res else ([], 0, 0)
        mi = r['km'] / 1.609344
        h, m_, s = ([0] + [int(x) for x in r['dur'].split(':')])[-3:]
        secs = h * 3600 + m_ * 60 + s
        runs.append(dict(id=r['labelId'], date=r['date'], name=r['name'], mi=round(mi, 2), secs=secs, pace=round(secs / mi) if mi else 0,
                         hr=r['hr'], gain=gain, loss=loss, splits=splits))
    load = []
    for m in re.finditer(r'(\d{4}-\d\d-\d\d)\nComment: (.+)\nShort-Term Load: (\d+)\nLong-Term Load: (\d+)\nLoad Ratio: ([\d.]+)', txt('load.txt')):
        load.append([m[1], int(m[3]), int(m[4]), float(m[5]), m[2]])
    have = {x[0] for x in load}
    for item in LOAD_HIST.split('|'):
        mo, d_, st, lt = item.split()
        ds = dt.datetime.strptime(f'2026 {mo} {d_}', '%Y %b %d').date().isoformat()
        if ds not in have: load.append([ds, int(st), int(lt), round(int(st) / int(lt), 2), ''])
    rhr = [[m[1], int(m[2])] for m in re.finditer(r'(\d{4}-\d\d-\d\d): (\d+) bpm', txt('rhr.txt'))]
    hrv = [[m[1], int(m[2]), m[3].strip(), int(m[4]), int(m[5]), int(m[6])] for m in re.finditer(
        r'(\d{4}-\d\d-\d\d):\n\s+HRV Avg: (\d+) ms — ([^\n]+)\n\s+Normal Range: (\d+) - (\d+) ms\n\s+Baseline: (\d+)', txt('hrv.txt'))]
    fit = txt('fitness.txt') if os.path.exists(p('fitness.txt')) else ''
    rec = txt('recovery.txt') if os.path.exists(p('recovery.txt')) else ''
    g = lambda pat, t: (re.search(pat, t) or [None, None])[1]
    fitness = dict(vo2=g(r'VO2max: (\d+)', fit), level=g(r'Running Level: (\d+)', fit), thr=g(r'Threshold Pace: ([\d:]+)', fit),
                   k5=g(r'5 km Prediction: ([\d:]+)', fit), k10=g(r'10 km Prediction: ([\d:]+)', fit), half=g(r'Half Marathon Prediction: ([\d:]+)', fit),
                   mar=g(r'\nMarathon Prediction: ([\d:]+)', fit), recovery=g(r'Recovery: (\d+)%', rec), recLevel=g(r'Level: (.+)', rec))
    weeks = [dict(n=n, name=nm, phase=ph, start=st, focus=fo, note=NOTES.get(n, ''),
                  days=[dict(date=d, kind=k, title=t, mi=mi, detail=de) for d, k, t, mi, de in days]) for n, nm, ph, st, fo, days in W]
    data = dict(asof=TODAY.isoformat(), weeks=weeks, runs=sorted(runs, key=lambda r: r['date']), load=sorted(load), rhr=sorted(rhr), hrv=sorted(hrv), fitness=fitness)
    tpl = open(p('dashboard.template.html')).read()
    out = tpl.replace('/*__DATA__*/null', json.dumps(data, separators=(',', ':')))
    imgs = {'fairoaks': 'fair-oaks-bridge-bluffs-3', 'folsom': 'folsom-dam-release', 'skyline': 'sacramento-skyline-cropped',
            'watch': 'wikipedia-longines-prof-stopwatch-1950', 'tower': 'tower-bridge-sacramento'}
    WD = os.path.join(os.path.dirname(HERE), 'assets', 'worlds')
    for w in ['ridge', 'stadium', 'mountain']:
        for suf, key in [('-band-1440', '_band'), ('-828', '')]:
            fp = os.path.join(WD, w + suf + '.webp')
            if os.path.exists(fp):
                b = open(fp, 'rb').read()
                out = out.replace('__WORLD_' + w + key + '__', 'data:image/webp;base64,' + base64.b64encode(b).decode())
    if os.path.exists(p('sprite.svg')):
        out = out.replace('__SPRITE__', open(p('sprite.svg')).read())
    for k, fn in imgs.items():
        fp = os.path.join(os.path.dirname(HERE), 'assets', 'web', fn + '.jpg')
        if os.path.exists(fp):
            b = open(fp, 'rb').read()
            out = out.replace('__IMG_' + k + '__', 'data:image/jpeg;base64,' + base64.b64encode(b).decode())
    out_path = os.path.join(os.path.dirname(HERE), 'ventura-dashboard.html')
    idx_path = os.path.join(os.path.dirname(HERE), 'index.html')
    open(out_path, 'w').write(out)
    open(idx_path, 'w').write(out)
    print('built', len(runs), 'runs,', len(load), 'load days,', len(rhr), 'rhr,', len(hrv), 'hrv, asof', TODAY, '->', out_path)

if __name__ == '__main__':
    if '--fetch' in sys.argv: fetch()
    build()
