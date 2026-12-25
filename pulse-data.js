// Build Monday–Sunday buckets from the same COROS snapshot as Weeks.
// UTC arithmetic keeps civil dates stable across time zones and DST.
window.pulseData = function pulseData(n = 12) {
  const day = 86400000;
  const asOf = new Date(D.asof);
  const monday = +asOf - (asOf.getUTCDay() + 6) % 7 * day;
  const iso = ms => new Date(ms).toISOString().slice(0, 10);
  const sum = (rows, fn) => rows.reduce((total, row) => total + fn(row), 0);
  function mean(values) {
    const valid = values.filter(value => value > 0);
    return valid.length ? Math.round(sum(valid, x => x) / valid.length) : null;
  }

  return Array.from({length: n}, (_, i) => {
    const first = monday - (n - 1 - i) * 7 * day;
    const start = iso(first);
    const end = iso(Math.min(first + 6 * day, +asOf));
    const label = new Date(first).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', timeZone: 'UTC'
    });
    const within = date => start <= date && date <= end;
    const nights = D.sleep.filter(s => within(s.date));
    // Never substitute the build's simulated rows for a COROS observation.
    const reading = D.load.filter(row => within(row[0]) && row[4] !== 'Bridged').at(-1);
    const bands = [0, 0, 0, 0, 0];
    const runs = D.runs.filter(r => within(r.date)).map(r => {
      // Estimated time by split-average HR, not second-by-second zone time.
      for (const [mi, pace, hr] of r.splits || []) {
        if (mi > 0 && pace > 0 && hr > 0) {
          const band = hr <= 140 ? 0 : hr <= 150 ? 1 : hr <= 160 ? 2 : hr <= 170 ? 3 : 4;
          bands[band] += mi * pace / 60;
        }
      }
      return {
        type: r.mi >= 13 ? 'long' : /threshold|sub-t|interval|pace|fitness test|×|rehearsal/i.test(r.name) && !/^easy/i.test(r.name) ? 'quality' : 'easy',
        splits: r.splits || [],
        date: r.date, name: r.name, miles: r.mi, minutes: r.secs / 60,
        hr: r.hr || null, pace: r.pace ? r.pace / 60 : null,
        load: null, gain: r.splits?.length || r.gain ? r.gain : null
      };
    });
    const miles = sum(runs, r => r.miles);
    const minutes = sum(runs, r => r.minutes);
    const tracked = runs.filter(r => r.hr > 0 && r.minutes > 0);
    return {
      start, end, label, runs, count: runs.length, miles, minutes,
      gain: runs.every(r => r.gain != null) ? sum(runs, r => r.gain) : null,
      longest: runs.length ? Math.max(...runs.map(r => r.miles)) : null,
      pace: miles && minutes ? minutes / miles : null,
      hr: tracked.length ? Math.round(sum(tracked, r => r.hr * r.minutes) /
          sum(tracked, r => r.minutes)) : null,
      zones: bands.some(Boolean) ? bands : null,
      loadDate: reading?.[0] ?? null,
      load: reading?.[1] ?? null,
      longLoad: reading?.[2] ?? null,
      hrv: mean(D.hrv.filter(row => within(row[0])).map(row => row[1])),
      sleep: mean(nights.map(s => s.mins)),
      score: mean(nights.map(s => s.score))
    };
  });
};
