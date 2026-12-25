// All paces are seconds per mile. Dates use the sync's local calendar, never the browser clock.
window.pulseAnalysis = function pulseAnalysis(D = {}) {
  const valid = date => typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date) &&
    Number.isFinite(Date.parse(date)) && new Date(date).toISOString().slice(0, 10) === date;
  const asof = valid(D.asof) ? D.asof : null;
  const ago = n => asof && new Date(Date.parse(asof) - n * 86400000).toISOString().slice(0, 10);
  const md = date => new Date(date).toLocaleDateString('en-US', {month:'short', day:'numeric', timeZone:'UTC'});
  const paceText = sec => Math.floor(sec/60) + ':' + String(sec%60).padStart(2,'0');
  const median = a => {
    if (!a.length) return null;
    const b = a.slice().sort((x,y) => x-y);
    return (b[Math.floor((b.length-1)/2)] + b[Math.floor(b.length/2)]) / 2;
  };
  const byDate = (a,b) => a.date.localeCompare(b.date);
  const runs = (D.runs || []).filter(r => valid(r?.date) && r.date <= asof &&
    Number.isFinite(r.mi) && Array.isArray(r.splits)).sort(byDate);
  const usable = s => Array.isArray(s) && [s[0], s[1], s[2], s[7]].every(Number.isFinite)
    && s[0] > 0 && s[1] > 0 && s[2] >= 70 && s[2] <= 220 && s[7] >= 180;

  // Reduce a double day to at most one value per HR. Do not turn strides into easy samples.
  const start = ago(27), priorStart = ago(55);
  const days = new Map();
  for (const run of runs) {
    if (run.date < priorStart || run.mi < 3.5 || run.mi >= 12 || !(run.hr > 0 && run.hr <= 148)
      || run.splits.some(s => s?.[0] >= .4 && s[7] > 0 && s[7] <= 405)) continue;
    run.splits.forEach((s,i) => {
      if (!usable(s) || s[0] < .8 || (!i && s[0] < 2) || s[2] < 136 || s[2] > 144 ||
          s[7] < 420 || s[7] > 660) return;
      if (!days.has(run.date)) days.set(run.date, new Map());
      const laps = days.get(run.date);
      if (!laps.has(s[2])) laps.set(s[2], []);
      laps.get(s[2]).push(s[7]);
    });
  }
  const priorDays = [...days.keys()].filter(d => d < start);
  const recentDays = [...days.keys()].filter(d => d >= start);
  // Find the maximum number of distinct date pairs. Choose edges by HR only, never by pace.
  const options = new Map(recentDays.map(date => {
    const hrs = [...days.get(date).keys()].sort((a,b) => Math.abs(a-140)-Math.abs(b-140) || a-b);
    return [date, hrs.flatMap(hr => priorDays.filter(d => days.get(d).has(hr))
      .map(priorDate => ({date, priorDate, hr})))];
  }));
  const used = new Map();
  function pair(date, seen) {
    for (const match of options.get(date)) {
      const key = match.priorDate;
      if (seen.has(key)) continue;
      seen.add(key);
      if (!used.has(key) || pair(used.get(key).date, seen)) {
        used.set(key, match);
        return true;
      }
    }
    return false;
  }
  recentDays.sort((a,b) => options.get(a).length-options.get(b).length).forEach(d => pair(d,new Set()));
  const points = [...used.values()].sort(byDate).map(({date, priorDate, hr}) => {
    const pace = Math.round(median(days.get(date).get(hr)));
    const priorPace = Math.round(median(days.get(priorDate).get(hr)));
    return {date, priorDate, hr, pace, priorPace, delta:pace-priorPace};
  });
  const n = points.length;
  const enough = n >= 5;
  const delta = enough ? Math.round(median(points.map(p => p.delta))) : null;
  const recent = n ? Math.round(median(points.map(p => p.pace))) : null;
  const prior = n ? Math.round(median(points.map(p => p.priorPace))) : null;
  const easy = {
    start, priorStart, end:asof, priorEnd:ago(28), points, n, delta, recent, prior,
    recentDays:recentDays.length, priorDays:priorDays.length,
    headline: !enough ? 'Too few matched days' : delta === 0 ? 'Same pace at matched HR' :
      Math.abs(delta) + ' sec/mi ' + (delta > 0 ? 'slower' : 'faster') + ' at matched HR',
    summary: enough ? `${points.filter(p => Math.sign(p.delta) === Math.sign(delta)).length} of ${n} pairs were ${delta === 0 ? 'unchanged' : delta > 0 ? 'slower' : 'faster'}. Median adjusted pace was ${paceText(recent)}/mi vs ${paceText(prior)}/mi in the previous 28 days.`
      : `${n} of 5 pairs needed. The last 28 days had ${recentDays.length} eligible days, the previous 28 had ${priorDays.length}.`,
    action: !enough ? 'Record steady easy miles with HR on the same route for a cleaner comparison.'
      : delta > 0 ? 'Let pace float near 140 bpm on easy days. Repeat a familiar route to check the gap.'
      : 'Keep easy days near 140 bpm and check whether the trend holds on the same route.',
    method:'Two consecutive 28-day windows. Runs 3.5 to <12 mi averaging ≤148 bpm, excluding sustained speed work. Match distinct days once at identical lap HR (136–144 bpm). Compare median grade-adjusted lap paces, then take the median paired change. Weather and fatigue can still affect pace.'
  };

  // Keep effort blocks intact for display. A float, invalid lap or missing HR breaks continuity.
  const blocks = [];
  const longRuns = runs.filter(r => r.mi >= 12);
  let covered = 0;
  for (const run of longRuns) {
    let group = [], distance = 0, validMiles = 0;
    function flush() {
      const mi = group.reduce((a,s) => a+s[0],0);
      const adjusted = group.reduce((a,s) => a+s[7]*s[0],0);
      if (mi >= 3-1e-6 && adjusted <= 395*mi+1e-6) {
        let elapsed = 0, beats = 0, firstTime = 0, firstBeats = 0, pos = 0, under = 0;
        // Time-weight HR using raw pace. Split the boundary lap proportionally at halfway.
        for (const s of group) {
          const first = Math.max(0,Math.min(s[0],mi/2-pos));
          firstTime += first*s[1];
          firstBeats += first*s[1]*s[2];
          pos += s[0];
          elapsed += s[0]*s[1];
          beats += s[0]*s[1]*s[2];
        }
        // Sub-block must also average 6:35/mi or better. Never join separated repeats.
        for (let i=0;i<group.length;i++) {
          let miles=0, secs=0;
          for (let j=i;j<group.length && group[j][2]<=166;j++) {
            miles += group[j][0];
            secs += group[j][0]*group[j][7];
            if (secs <= 395*miles+1e-6) under = Math.max(miles,under);
          }
        }
        const drift = group.length < 2 ? null :
          Math.round((beats-firstBeats)/(elapsed-firstTime)-firstBeats/firstTime);
        blocks.push({date:run.date, mi:+mi.toFixed(2), runMi:run.mi,
          startMi:+(distance-mi).toFixed(2), endMi:+distance.toFixed(2),
          pace:Math.round(adjusted/mi), hr:Math.round(beats/elapsed),
          under:+under.toFixed(2), drift});
      }
      group = [];
    }
    for (const s of run.splits) {
      if (usable(s)) validMiles += s[0];
      if (usable(s) && s[0] >= .4 && s[7] <= 405) group.push(s);
      else flush();
      if (Number.isFinite(s?.[0]) && s[0]>0) distance += s[0];
    }
    flush();
    if (validMiles >= .95*run.mi) covered++;
  }
  const latest = blocks.at(-1) || null;
  const best = blocks.reduce((a,b) => !a || b.under >= a.under ? b : a, null);
  const mp = {
    points:blocks, latest, best, longRuns:longRuns.length, covered,
    headline:latest ? `${latest.under} of ${latest.mi} mi within the HR cap` : 'No qualifying block yet',
    summary:latest ? `${md(latest.date)} · ${latest.runMi} mi run. The block averaged ${paceText(latest.pace)}/mi adjusted and ${latest.hr} bpm. Longest stretch at ≤166 bpm was ${best.under} mi (${md(best.date)}).`
      : `${covered} of ${longRuns.length} long runs have at least 95% lap coverage. No continuous 3 mi block met the pace screen.`,
    action:!latest ? 'Check lap HR and adjusted pace after the next scheduled marathon-pace session.'
      : latest.under < latest.mi ? 'Ease off if HR exceeds the planned cap. Track consecutive controlled miles before extending the effort.'
      : 'Compare first- and second-half HR at the next scheduled marathon-pace effort.',
    method:'Runs ≥12 mi. Consecutive laps ≥0.4 mi at 6:45/mi or faster must cover ≥3 mi averaging 6:35/mi or faster, grade-adjusted. Count the longest stretch averaging ≤6:35 with every lap ≤166 bpm. The plan’s 14 mi rehearsal at 6:27 then 6:21 is stricter.'
  };
  return {easy, mp};
};
