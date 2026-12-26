// Anchor both windows to the COROS snapshot, including unrecorded calendar nights.
window.pulseRecovery = function pulseRecovery(D = {}) {
  const end = Date.parse(D.asof);
  if (!Number.isFinite(end)) return '<p>Recovery dates unavailable.</p>';
  const calendar = Array.from({length:35}, (_,i) => {
    const day = new Date(end - (34-i)*86400000);
    return {
      iso:day.toISOString().slice(0,10),
      label:day.toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'})
    };
  });
  function median(values, minimum) {
    const sorted = values.filter(Number.isFinite).sort((a,b)=>a-b);
    const mid = sorted.length/2;
    return sorted.length >= minimum ? (sorted[Math.floor(mid)]+sorted[Math.ceil(mid)-1])/2 : null;
  }

  // Shape-preserving cubic interpolation. Split the trace at every missing night.
  function sparkline(id, title, values, baseline, format) {
    const recorded = values.filter(Number.isFinite);
    if (!recorded.length) return '<div class="pr35-empty">No recorded nights</div>';
    const min = Math.min(...recorded), max = Math.max(...recorded);
    const y = value => max === min ? 40 : 70 - (value-min)*60/(max-min);
    const groups = [];
    const points = [];
    let targets = '', readings = '';
    values.forEach((value,i)=>{
      const label = calendar[i].label + ' · ' + (value == null ? 'No reading' : format(value));
      readings += '<li>'+label+'</li>';
      targets += `<rect x="${i*10}" width="10" height="80" fill="transparent"><title>${label}</title></rect>`;
      if (value == null) return;
      if (values[i-1] == null) groups.push([]);
      const p = {x:i*10+5,y:y(value)};
      groups.at(-1).push(p);
      points.push(p);
    });
    const paths = groups.map(group=>{
      const first = group[0], last = group.at(-1);
      if (group.length === 1) return `<circle cx="${first.x}" cy="${first.y}" r="2" fill="currentColor"/>`;
      const slopes = group.map((p,i)=>{
        if (!i || i === group.length-1) return 0;
        const a = p.y-group[i-1].y, b = group[i+1].y-p.y;
        return a*b <= 0 ? 0 : 2*a*b/(a+b);
      });
      let d = 'M'+first.x+' '+first.y;
      for (let i=1;i<group.length;i++) {
        const p=group[i-1], q=group[i];
        d += `C${p.x+3.33} ${p.y+slopes[i-1]/3} ${q.x-3.33} ${q.y-slopes[i]/3} ${q.x} ${q.y}`;
      }
      return `<path d="${d}V80 H${first.x} Z" fill="url(#${id})"/>
        <path d="${d}" stroke="currentColor" stroke-width="1.8" vector-effect="non-scaling-stroke" fill="none"/>`;
    }).join('');
    const last = points.at(-1);
    return `<div class="pr35-trace">
      <svg viewBox="0 0 350 80" preserveAspectRatio="none" role="img" aria-label="${title} over 35 nights, ${recorded.length} readings. Latest reading ${calendar[(last.x-5)/10].label}, ${format(recorded.at(-1))}.">
        <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">
          <stop stop-color="currentColor" stop-opacity=".27"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/>
        </linearGradient></defs>
        ${baseline == null ? '' : `<path d="M0 ${y(baseline)}H350" stroke="var(--muted)" stroke-opacity=".65" stroke-dasharray="4 4"/>`}
        ${paths}${targets}
      </svg>
      <i style="left:${last.x/3.5}%;top:${last.y/.8}%"></i>
      <ul class="pr35-sr" aria-label="Nightly ${title}">${readings}</ul>
    </div>`;
  }

  const sleep = new Map((D.sleep || []).map(row=>[row.date,row]));
  const hrv = new Map((D.hrv || []).map(row=>[row[0],row[1]]));
  function column(id,title,color,get,unit) {
    const series = calendar.map(day=>{
      const v = get(day.iso);
      return Number.isFinite(v) && v > 0 ? v : null;
    });
    const recent = series.slice(28), prior = series.slice(0,28);
    const current = median(recent,4), baseline = median(prior,14);
    const duration = unit === 'min';
    const format = value => duration ? Math.floor(Math.round(value)/60)+'h '+Math.round(value)%60+'m' : value+' '+unit;
    let comparison;
    if (current == null) comparison = 'Need 4 of 7 nights';
    else if (baseline == null) comparison = 'Need 14 prior nights';
    else {
      const delta = duration ? Math.round(current)-Math.round(baseline) : current-baseline;
      const direction = duration ? (delta>0?'longer':'shorter') : (delta>0?'higher':'lower');
      comparison = delta ? Math.abs(delta)+' '+unit+' '+direction : 'Unchanged';
    }
    return `<div class="pr35-col" style="--pr-color:${color}">
      <div class="pr35-row"><span class="pr35-name">${title}</span><span>${recent.filter(Boolean).length}/7 nights</span></div>
      <div class="pr35-value"><b>${current == null ? '—' : format(current).replace(/(bpm|ms|h|m)/g,'<small>$1</small>')}</b><span>${comparison}</span></div>
      ${sparkline('pr35-'+id,title,series,baseline,format)}
      <div class="pr35-row"><span>${calendar[0].label}</span>
        <span class="${baseline == null ? '' : 'pr35-key'}" title="${prior.filter(Boolean).length} of 28 prior nights recorded">Earlier · ${baseline == null ? '—' : format(baseline)}</span>
        <span>${calendar.at(-1).label}</span></div>
    </div>`;
  }

  return `<style>
    .pr35{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));color:var(--muted);font-size:12px;line-height:1.4;font-variant-numeric:tabular-nums}
    .pr35-col{min-width:0}
    .pr35-col+.pr35-col{border-left:1px solid #ffffff1c;padding-left:clamp(14px,2vw,28px)}
    .pr35-col:not(:last-child){padding-right:clamp(14px,2vw,28px)}
    .pr35-row,.pr35-value{display:flex;align-items:center;flex-wrap:wrap;gap:4px 10px}
    .pr35-row{justify-content:space-between;font-size:11px}
    .pr35-name{font-size:14px;color:#f4f8f8;font-weight:600}
    .pr35-value{margin-top:8px;align-items:baseline;color:var(--pr-color);font-weight:500}
    .pr35-value b{color:#f4f8f8;font-size:28px;letter-spacing:-1px;font-weight:600;line-height:1.2}
    .pr35-value small{font-size:16px;letter-spacing:0;font-weight:500}
    .pr35-trace,.pr35-empty{height:78px;position:relative;margin:10px 0 5px}
    .pr35-empty{display:grid;place-items:center}
    .pr35-trace svg{display:block;width:100%;height:100%;color:var(--pr-color)}
    .pr35-trace i{position:absolute;transform:translate(-50%,-50%);width:7px;height:7px;border-radius:50%;background:var(--pr-color);box-shadow:0 0 0 2px #121314;pointer-events:none}
    .pr35-key::before{content:"";display:inline-block;vertical-align:middle;border-top:1px dashed var(--muted);width:13px;margin-right:5px}
    .pr35-sr{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden;white-space:nowrap}
    @media(max-width:769px){
      .pr35{grid-template-columns:1fr}
      .pr35-col+.pr35-col{border:none;border-top:1px solid #ffffff1c;padding:18px 0 0;margin-top:18px}
      .pr35-col:not(:last-child){padding-right:0}
    }
  </style><div class="pr35">
    ${column('sleep','Sleep duration','var(--sleep)',d=>sleep.get(d)?.mins,'min')}
    ${column('heart','Overnight heart rate','var(--heart)',d=>sleep.get(d)?.hrAvg,'bpm')}
    ${column('hrv','Heart rate variability','var(--variability)',d=>hrv.get(d),'ms')}
  </div>`;
};
