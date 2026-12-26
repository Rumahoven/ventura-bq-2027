"""Merge COROS summaries into a small fallback file, separate from the Mac build.
Input on stdin: JSON with records and health text, or --fetch on a separately
authorized coros-mcp host. Never publish raw responses, locations or tokens.
"""
import datetime as dt
import json
import re
import sys
from pathlib import Path
from build import parse_records, RUN_TYPES

ROOT = Path(__file__).resolve().parent.parent
TARGET = ROOT / 'coros-backup.js'
PREFIX = 'window.corosBackup = '


def minutes(value):
    hours = re.search(r'(\d+)\s*h', value)
    mins = re.search(r'(\d+)\s*min', value)
    return (60 * int(hours[1]) if hours else 0) + (int(mins[1]) if mins else 0)


def merge(base, prior, records, health):
    known = {r['id'] for r in base['runs'] if not r.get('summaryOnly')}
    detailed = {r['id'] for r in base['runs'] if r.get('splits')}
    runs = {r['id']: r for r in prior['runs'] if r['id'] not in known
            or (r.get('splits') and r['id'] not in detailed)}
    nights = {s['date'] for s in base['sleep'] if s.get('mins') and s.get('hrAvg') and s.get('score')}
    sleep = {s['date']: s for s in prior['sleep'] if s['date'] not in nights}
    for r in parse_records(records):
        rid = r['labelId']
        if not rid or rid in known or runs.get(rid, {}).get('splits') or r['st'] not in RUN_TYPES or not r['dur']:
            continue
        if not ('2026-12-07' <= r['date'] <= '2027-02-23'):
            continue
        parts = [int(n) for n in r['dur'].split(':')]
        if len(parts) not in (2, 3) or max(parts[-2:]) >= 60:
            continue
        secs = sum(n * 60**i for i, n in enumerate(reversed(parts)))
        mi = r['km'] / 1.609344
        if mi > 0 and secs > 0:
            runs[rid] = dict(id=rid, date=r['date'], mi=round(mi, 2), secs=secs,
                             pace=round(secs/mi), hr=r['hr'] or None)
    for block in re.split(r'(?m)^--- ', health):
        stamp = re.match(r'(\d{8}) ---', block)
        stages = re.search(r'Deep: ([^|\n]+)\| Light: ([^|\n]+)\| REM: ([^|\n]+)', block)
        heart = re.search(r'Sleep HR: Avg (\d+) bpm \| Min (\d+) bpm', block)
        if not (stamp and stages and heart):
            continue
        date = dt.datetime.strptime(stamp[1], '%Y%m%d').date().isoformat()
        if date in nights or sleep.get(date, {}).get('score') or not '2026-12-07' <= date <= '2027-02-23':
            continue
        deep, light, rem = map(minutes, stages.groups())
        total = deep + light + rem
        if 0 < total <= 1440 and 0 < int(heart[2]) <= int(heart[1]):
            sleep[date] = dict(date=date, mins=total, deep=round(100*deep/total),
                               rem=round(100*rem/total), hrAvg=int(heart[1]), hrMin=int(heart[2]))
    return dict(runs=sorted(runs.values(), key=lambda r: (r['date'], r['id'])),
                sleep=[sleep[d] for d in sorted(sleep)])



def fetch(base, prior):
    """Run the existing Mac collectors in an isolated disposable directory."""
    import tempfile
    import build
    if build.TODAY > dt.date(2027, 2, 23):
        sys.exit(0)
    with tempfile.TemporaryDirectory() as tmp:
        work = Path(tmp) / 'coros'
        work.mkdir()
        (work / 'dashboard.template.html').write_text('/*__DATA__*/null')
        original = build.HERE
        try:
            build.HERE = str(work)
            since = min(build.TODAY - dt.timedelta(days=21), dt.date.fromisoformat(base['asof']))
            build.fetch(start=max(dt.date(2026, 12, 7), since))
            build.build()
        finally:
            build.HERE = original
        if not json.loads((work / 'all_records.json').read_text()):
            sys.exit('No activities returned. Keeping the existing supplement.')
        snapshot = json.loads((Path(tmp) / 'index.html').read_text())
        return supplement(base, prior, snapshot, (work/'health.txt').read_text()
                          if (work/'health.txt').exists() else '')


def supplement(base, prior, snapshot, health):
    out = merge(base, prior, '', health)
    known = {r['id']: r for r in base['runs']}
    runs = {r['id']: r for r in out['runs']}
    for r in snapshot['runs']:
        if r['date'] < '2026-12-07' or not r['mi'] or not r['secs']:
            continue
        rid = r['id']
        if rid in known and (known[rid]['splits'] or not r['splits']):
            continue
        if runs.get(rid, {}).get('splits') and not r['splits']:
            continue
        fields = ['id', 'date', 'mi', 'secs', 'pace', 'hr']
        if r['splits']:
            fields += ['splits', 'gap', 'gain', 'loss']
        runs[rid] = {k: r[k] for k in fields}
    out['runs'] = sorted(runs.values(), key=lambda r: (r['date'], r['id']))
    nights = {s['date']: s for s in out['sleep']}
    for s in snapshot['sleep']:
        if s['date'] < '2026-12-07':
            continue
        night = nights.setdefault(s['date'], dict(date=s['date']))
        night.update({k: s[k] for k in ('score','mins','deep','rem','hrAvg','hrMin') if s.get(k)})
    out['sleep'] = [nights[k] for k in sorted(nights)]
    for key in ('hrv','rhr','load'):
        rows = {r[0]: r for r in prior.get(key, [])}
        for row in snapshot[key]:
            if row[0] >= '2026-12-07' and (key != 'load' or row[4] != 'Bridged'):
                rows[row[0]] = row
        out[key] = [rows[d] for d in sorted(rows)]
    bikes = {d: group for d, group in prior.get('bikes', {}).items()}
    for day in {b['date'] for b in snapshot['bikes'] if b['date'] >= '2026-12-07'}:
        bikes[day] = [dict(date=day, mins=b['mins'], hr=b['hr'], name='Bike')
                      for b in snapshot['bikes'] if b['date'] == day]
    out['bikes'] = bikes
    out['fitness'] = dict(prior.get('fitness', {}))
    for key, value in snapshot['fitness'].items():
        if value:
            out['fitness'][key] = [snapshot['asof'], value]
    return out



if __name__ == '__main__':
    base = json.loads(re.search(r'const D = (.*);', (ROOT/'index.html').read_text())[1])
    prior = json.loads(TARGET.read_text()[len(PREFIX):].strip().rstrip(';')) if TARGET.exists() else dict(runs=[], sleep=[])
    if '--fetch' in sys.argv:
        data = fetch(base, prior)
    else:
        payload = json.load(sys.stdin)
        records, health = payload['records'], payload['health']
        if not isinstance(records, str) or 'Sport Records' not in records:
            sys.exit('Missing workout response. Previous snapshot retained.')
        data = {**prior, **merge(base, prior, records, health if isinstance(health, str) else '')}
    if data != prior or not TARGET.exists():
        TARGET.write_text(PREFIX + json.dumps(data, separators=(',', ':')) + ';\n')
    print(len(data['runs']), 'backup runs,', len(data['sleep']), 'backup nights')
