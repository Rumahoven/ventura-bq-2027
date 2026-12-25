// Sleep HR and HRV are distinct from daytime resting HR and stress.
window.pulseRecovery = function pulseRecovery(weeks) {
  if (!weeks.length) return '';
  const mean = values => {
    const good = values.filter(n => Number.isFinite(n) && n > 0);
    return good.length ? Math.round(good.reduce((a,b) => a+b,0) / good.length) : null;
  };
  const summarize = (start, end) => {
    const nights = D.sleep.filter(s => s.date >= start && s.date <= end);
    return {
      heart: mean(nights.map(s => s.hrAvg)),
      score: mean(nights.map(s => s.score)),
      sleep: mean(nights.map(s => s.mins)),
      hrv: mean(D.hrv.filter(([d]) => d >= start && d <= end).map(row => row[1])),
      low: mean(nights.map(s => s.hrMin))
    };
  };
  const data = weeks.map(w => ({...w, ...summarize(w.start, w.end)}));
  const latest = data.at(-1);
  const overall = summarize(data[0].start, latest.end);
  const stats = [
    ['heart', 'Sleeping HR', 'bpm'], ['score', 'Sleep score', '/ 100'],
    ['sleep', 'Sleep per night', ''], ['hrv', 'Overnight HRV', 'ms'],
    ['low', 'Nightly low HR', 'bpm']
  ].map(([key, name, unit]) => {
    const format = n => n == null ? '—' : key === 'sleep' ? Math.floor(n/60)+'h '+n%60+'m' : n;
    return `<div><span>${name}</span><strong>${format(latest[key])} <small>${latest[key] == null ? '' : unit}</small></strong><span>Period avg · ${format(overall[key])}</span></div>`;
  }).join('');

  function chart(title, caption, bars, line, color, unit) {
    const width = line && bars ? 245 : 275;
    const step = width / data.length;
    const x = i => 29 + step * (i + .5);
    const values = data.map(w => w[line || bars]);
    const valid = values.filter(Number.isFinite);
    const maxLoad = Math.ceil(Math.max(1, ...data.map(w => w.load || 0))/40)*40;
    const floor = line ? Math.max(0,Math.floor((Math.min(...valid)-2)/5)*5) : 0;
    const ceil = line ? floor + 4*Math.ceil((Math.max(...valid)+2-floor)/4) :
      240 * Math.ceil(Math.max(480,...valid)/240);
    const y = v => 138 - 120*(v-floor)/(ceil-floor);
    const loadY = v => 138 - 120*v/maxLoad;
    let grid = '', rects = '', dots = '', labels = '', path = '';
    for (let k=0;k<=4;k++) {
      const level = 138-30*k;
      const tick = floor+(ceil-floor)*k/4;
      grid += `<path d="M29 ${level}h${width}" stroke="#343537"/><text x="23" y="${level+3}" text-anchor="end">${line ? tick : tick/60+'h'}</text>`;
      if (bars === 'load') grid += `<text x="281" y="${level+3}">${maxLoad*k/4}</text>`;
    }
    const interval = Math.max(1, Math.ceil((data.length-1)/4));
    data.forEach((w,i) => {
      const v = values[i], cx = x(i);
      if ((data.length-1-i)%interval===0) labels += `<text x="${cx}" y="155" text-anchor="middle">${w.label}</text>`;
      if (bars && w[bars] != null) {
        const top = bars === 'load' ? loadY(w.load) : y(w.sleep);
        const tip = bars === 'load' ? w.loadDate+' · short-term load '+w.load : w.label+' · '+Math.floor(w.sleep/60)+'h '+w.sleep%60+'m per night';
        rects += `<rect x="${cx-step*.41}" y="${top}" width="${step*.82}" height="${138-top}" rx="1.5" fill="${bars === 'load' ? '#92918b' : color}"><title>${tip}</title></rect>`;
      }
      if (line && v != null) {
        path += (i && values[i-1] != null ? 'L' : 'M') + cx+' '+y(v);
        dots += `<circle cx="${cx}" cy="${y(v)}" r="2" stroke="transparent" stroke-width="9" fill="${color}"><title>${w.label} · ${v} ${unit}</title></circle>`;
      }
    });
    const reference = bars === 'sleep' ? `<path d="M29 ${y(480)}h${width}" stroke="#ffdc92" stroke-dasharray="3 3"/>` : '';
    const graphic = valid.length ? `<svg viewBox="0 0 320 165" role="img" aria-label="${title}, weekly from ${data[0].label} through ${latest.label}">${grid}${rects}${reference}<path d="${path}" stroke="${color}" stroke-width="2" fill="none"/>${dots}${labels}</svg>` : '<p>No readings for this period</p>';
    return `<div><b>${title}</b><span>${caption}</span>${graphic}</div>`;
  }
  return `<style>
  .pr-wrap{color:#f5f5f5;margin:24px 0 14px;font-size:12px;line-height:1.4}
  .pr-wrap h3{font-size:15px;font-weight:650;margin:0 0 9px}
  .pr-wrap span,.pr-wrap small{display:block;color:#b7b9bd;font-size:11px;font-weight:400}
  .pr-wrap small{display:inline}
  .pr-wrap strong{display:block;font-size:21px;line-height:1.35;font-variant-numeric:tabular-nums}
  .pr-stats,.pr-plots{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}
  .pr-plots{grid-template-columns:repeat(3,minmax(0,1fr));margin-top:10px}
  .pr-stats>div,.pr-plots>div{padding:13px;background:#191a1c;border-radius:7px}
  .pr-plots b{display:block;font-size:14px;margin-bottom:3px}
  .pr-plots span{min-height:3em}
  .pr-plots svg{display:block;width:100%;height:auto;fill:#abafb4;font-size:10px;overflow:visible}
  @media(max-width:860px){.pr-stats{grid-template-columns:repeat(3,minmax(0,1fr))}.pr-plots{grid-template-columns:1fr}}
  @media(max-width:540px){.pr-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.pr-stats>div:last-child{grid-column:1/-1}}
  </style><div class="pr-wrap"><h3>Recovery <small>Week of ${latest.label} · averages from available nights</small></h3>
    <div class="pr-stats">${stats}</div>
    <div class="pr-plots">
      ${chart('Sleeping HR vs training load','Orange line shows average bpm. Gray bars show the last recorded short-term load each week.','load','heart','#ff995e','bpm')}
      ${chart('Sleep','Average hours per night by week. The dotted line marks eight hours.','sleep',null,'#65baff','')}
      ${chart('Heart rate variability','Weekly average of overnight HRV in milliseconds. Gaps indicate missing readings.',null,'hrv','#5ce2ad','ms')}
    </div></div>`;
};
