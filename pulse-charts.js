// Weekly aggregates, ordered oldest to newest. Gaps never connect across missing samples.
window.pulseCharts = function (weeks) {
  if (!weeks.length) return '';
  const blue = '#62b4ff', green = '#40d9a1', amber = '#ffc553', gray = '#b2b2b5';
  const n = weeks.length, valid = Number.isFinite;
  const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
  const time = minutes => {
    const seconds = Math.round(minutes * 60);
    return Math.floor(seconds/60) + ':' + String(seconds%60).padStart(2,'0');
  };
  const numeric = v => +v.toFixed(1);
  const series = (name, color, get, format=numeric) => ({name,color,format,values:weeks.map(get)});
  const legend = items => items.map(s => `<span><i style="background:${s.color}"></i>${s.name}</span>`).join('');
  function chart(title, items, wide=false, lines=false, note='', overlay=false) {
    const totals = weeks.map((_,i) => items.reduce((sum,s) => sum + (s.values[i] || 0),0));
    function scale(values, line) {
      const data = values.filter(valid);
      const min = line ? Math.min(...data) : 0;
      const max = Math.max(...data);
      const target = Math.max(1, max-min)/4;
      const base = 10 ** Math.floor(Math.log10(target));
      const step = [1,1.5,2,2.5,3,4,5,6,8,10].find(x => x*base >= target)*base;
      const low = line && data.length ? Math.floor(min/step)*step : 0;
      const delta = Math.max(step,Math.ceil((max-low)*10/4)/10);
      return {y:v=>100-(v-low)*25/delta,tick:i=>low+i*delta};
    }
    const axes = lines ? items.map(s => scale(s.values,true)) : [scale(overlay ? items.flatMap(s=>s.values):totals,false)];
    const grid = axes.map((a,k) => Array.from({length:5},(_,i) => {
      if (lines && i%2) return '';
      const value = lines ? items[k].format(a.tick(k===0?4-i:i)) : numeric(a.tick(i));
      const position = lines ? 56*(1-k)+11*i : i*25;
      return `<div class="pc-gridline" style="bottom:${position}%"><span style="color:${lines?items[k].color:'#aaaeb5'}">${value}</span></div>`;
    }).join('')).join('');
    const centers = i => (i+.5)*600/n;
    const curves = (lines||overlay) ? items.map((s,k) => {
      if (overlay && !k) return "";
      let path = '', dots = '';
      s.values.forEach((v,i) => {
        if (!valid(v)) return;
        const x = centers(i), y = lines ? 56*k+.44*(k===0 ? 100-axes[k].y(v) : axes[k].y(v)) : axes[0].y(v);
        path += (valid(s.values[i-1])?'L':'M')+x+' '+y;
        dots += `<ellipse cx="${x}" cy="${y}" rx="3" ry="1.4" fill="${s.color}"/>`;
      });
      return `<path d="${path}" fill="none" stroke="${s.color}" stroke-width="1.75" vector-effect="non-scaling-stroke"/>${dots}`;
    }).join('') : '';
    const bars = lines ? '' : weeks.map((_,i) => {
      let bottom = 100;
      const width = Math.min(95,505/n);
      return (overlay?items.slice(0,1):items).map(s => {
        const height = 100-axes[0].y(s.values[i]||0);
        bottom -= height;
        return `<rect x="${centers(i)-width/2}" y="${bottom}" width="${width}" height="${height}" fill="${wide && i===n-1 ? amber:s.color}"/>`;
      }).join('');
    }).join('');
    const average = totals.reduce((a,b)=>a+b,0)/n;
    const guide = wide && !lines ? `<path d="M0 ${axes[0].y(average)}h600" stroke="#eee" stroke-dasharray="4 3" vector-effect="non-scaling-stroke"/>` : '';
    const labels = new Set(Array.from({length:Math.min(n,4)},(_,k)=>Math.round(k*(n-1)/Math.max(1,Math.min(n,4)-1))));
    const targets = weeks.map((w,i) => {
      const label = escape(w.label);
      const rows = items.map(s => s.name+' '+(valid(s.values[i])?s.format(s.values[i]):'—'));
      const align = (i+.5)/n < .35?'left:0':(i+.5)/n > .65?'right:0':'left:50%;transform:translateX(-50%)';
      return `<button type="button" aria-label="${label}, ${rows.join(', ')}">
        ${labels.has(i)?`<span class="pc-date">${label}</span>`:''}
        <span class="pc-tip" style="${align}"><b>${label}</b><br>${rows.join('<br>')}</span>
      </button>`;
    }).join('');
    const hasData = items.some(s=>s.values.some(valid));
    return `<div class="pc-card${wide?' pc-wide':''}">
      <strong>${title}</strong><div class="pc-note">${note}</div>
      <div class="pc-key">${legend(items)}${wide&&!lines ? legend([{color:amber,name:'This week'}])+'<span>┄ Avg '+numeric(average)+' mi</span>':''}</div>
      <div class="pc-plot" style="${!overlay ? "background:linear-gradient(to left,#be842621 "+(300/n)+"%,transparent 0)":""}">
        ${hasData?grid:''}
        <svg viewBox="0 0 600 100" preserveAspectRatio="none" aria-hidden="true">${bars}${guide}${curves}</svg>
        ${hasData?targets:'<span class="pc-empty">No data for these weeks</span>'}
      </div></div>`;
  }
  const zoneColors = ['#55c579','#c6df41',amber,'#ff9551','#ff6868'];
  const byType = type => w=>w.runs.reduce((a,r)=>a+(r.type===type?r.miles:0),0);
  const previous = weeks.slice(-4,-1);
  const comparison = [
    ['Running mi',w=>w.miles],['Running hours',w=>w.minutes/60],
    ['Longest run (mi)',w=>w.longest??0],['Runs',w=>w.count],
    ['Quality mi',byType('quality')],['Elevation (ft)',w=>w.gain]
  ].map(([label,get])=>{
    const values = previous.map(get);
    const avg = values.length && values.every(valid) ? values.reduce((a,b)=>a+b,0)/values.length : null;
    const current = get(weeks.at(-1));
    return `<tr><th>${label}</th><td>${valid(current)?numeric(current):'—'}</td><td>${valid(avg)?numeric(avg):'—'}</td></tr>`;
  }).join('');
  return `<style>
    .pc-cards{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px;font-variant-numeric:tabular-nums}
    .pc-card{grid-column:span 2;padding:15px 14px 12px;background:#191a1c;border:1px solid #2a2b2e;border-radius:9px;color:#f2f3f5;font-size:14px;line-height:1.4;min-width:0}
    .pc-wide{grid-column:span 3}
    .pc-cards #pulse-training{grid-column:1/-1}
    .pc-note{font-size:11px;color:#b4b4b8;line-height:1.4;margin:4px 0 8px}
    .pc-cards table{width:100%;font-size:12px;border-collapse:collapse;text-align:right}
    .pc-cards th,.pc-cards td{font-weight:500;padding:6px 0;text-align:right}
    .pc-cards th:first-child{text-align:left}
    .pc-cards thead th{color:#aaaeb5;font-size:11px}
    .pc-cards td:last-child{color:#ccc}
    .pc-card strong{font-weight:600;letter-spacing:-.02em}
    .pc-key{display:flex;flex-wrap:wrap;gap:4px 12px;color:#bbbfc5;margin-top:5px;font-size:11px}
    .pc-key i{display:inline-block;width:7px;height:7px;border-radius:2px;margin-right:5px}
    .pc-plot{position:relative;display:flex;height:146px;margin:20px 12px 25px 36px;font-size:10px;color:#aaaeb5;white-space:nowrap}
    .pc-wide .pc-plot{height:191px}
    .pc-gridline{position:absolute;left:0;right:0;border-bottom:1px solid #323336}
    .pc-gridline span{position:absolute;right:calc(100% + 6px);transform:translateY(-50%)}
    .pc-gridline span+span{left:calc(100% + 6px);right:auto}
    .pc-plot svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
    .pc-plot button{position:relative;flex:1 1 0;min-width:0;padding:0;border:none;background:none;cursor:crosshair}
    .pc-date{position:absolute;top:calc(100% + 8px);left:50%;transform:translateX(-50%)}
    .pc-tip{display:none;position:absolute;top:4px;background:#09090bf5;color:white;padding:7px 10px;border:1px solid #414347;border-radius:6px;font-size:11px;text-align:left;line-height:1.6;pointer-events:none;z-index:3}
    .pc-plot button:is(:hover,:focus){background:#ffffff17}
    .pc-plot:hover button:focus:not(:hover) .pc-tip{display:none}
    .pc-plot button:is(:hover,:focus) .pc-tip{display:block}
    .pc-empty{margin:auto}
    @media(max-width:900px){.pc-card{grid-column:span 3}}
    @media(max-width:690px){.pc-card{grid-column:span 6}.pc-wide .pc-plot{height:155px}}
  </style><div class="pc-cards">${[
    chart('Weekly running distance',[series('Miles',blue,w=>w.miles)],true,false,'Total miles per week. Shading marks the latest three weeks.'),
    chart('Pace vs heart rate',[series('Min/mi',blue,w=>w.pace,time),series('Bpm','#ff9158',w=>w.hr)],true,true,'Weekly averages. Faster paces appear higher in the top chart.'),
    '<div id="pulse-training"></div>',
    chart('Weekly miles by run type',[series('Easy',green,byType('easy')),series('Long',blue,byType('long')),series('Quality',amber,byType('quality'))],false,false,'Distance grouped by the type of each run.'),
    chart('Weekly time by heart rate band',zoneColors.map((c,i)=>series(['≤140','141–150','151–160','161–170','171+'][i],c,w=>w.zones?.[i])),false,false,'Estimated minutes from split averages in bpm.'),
    chart('Training load',[series('Short-term',gray,w=>w.load),series('Long-term',amber,w=>w.longLoad)],false,false,'Last recorded COROS reading each week.',true),
    chart('Long run each week',[series('Miles',blue,w=>w.longest)],false,false,'The single longest run by distance.'),
    chart('Weekly running time',[series('Hours',blue,w=>w.minutes/60)],false,false,'Total time across all runs.'),
    `<div class="pc-card"><strong>This week vs the previous 3 weeks</strong>
      <div class="pc-note">Week to date against the prior weekly average.</div>
      <table><thead><tr><th>Metric</th><th>This week</th><th>Prior avg</th></tr></thead><tbody>${comparison}</tbody></table></div>`
  ].join('')}</div>`;
};
