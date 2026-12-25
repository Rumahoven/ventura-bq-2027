window.renderPulse = function renderPulse() {
  const root = document.querySelector('#tab-pulse');
  const block = D.blocks.find(b=>b.isCurrent);
  const length = Math.max(1,Math.floor(daysBetween('2026-07-20',D.asof)/7)+1);
  const history = pulseData(length);
  const current = history.at(-1);
  const plan = D.weeks.find(w=>w.start===current.start);
  const sum = (rows,fn)=>rows.reduce((s,r)=>s+fn(r),0);
  const avg = (rows,fn)=>rows.length ? sum(rows,fn)/rows.length : null;
  const mi = n=>n==null?'—':n.toFixed(1);
  const pace = minutes=>{
    if(!minutes) return '—';
    const s=Math.round(minutes*60);
    return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
  };
  const date = d=>new Date(d).toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'});
  const safe = str=>String(str).replaceAll('&','&amp;').replaceAll('<','&lt;');
  const stats = (items,cols=5)=>`<div class="p-stats" style="--cols:${cols}">${items.map(([label,value,unit,note])=>
    `<div><small>${label}</small><strong>${value??'—'} <em>${value==null||value==='—'?'':unit}</em></strong><small>${note}</small></div>`).join('')}</div>`;
  const goal = plan && sum(plan.days,d=>d.mi||0);
  const previous = history.slice(-5,-1);
  const runWeeks = history.filter(w=>w.start>=block.start);
  const left = daysBetween(D.asof,RACE_DATE);
  const progress = Math.max(0,Math.min(1,daysBetween(block.start,D.asof)/daysBetween(block.start,RACE_DATE)));
  const race = D.weeks.at(-1);
  const ranges = [...new Set([4,8,12,length].filter(n=>n<=length))];
  root.innerHTML = `<div class="p-box p-hero">
    <div class="p-head"><div><span class="p-sub">MARATHON BUILD &nbsp; / &nbsp; VENTURA 2027</span>
    <h1>Road to 2:46:40</h1></div><aside>${left>0?left+' days to race day':left===0?'Race day':'Race date passed'}<small>Ventura Marathon · Feb 21</small></aside></div>
    <div class="p-track">${D.weeks.map(w=>`<span title="Week ${w.n} · ${w.phase}" style="background:${w===plan?'#f4bc49':w===race?'#7acb91':w.start<current.start?'#58adff':'#393a3c'}"></span>`).join('')}<b style="left:${Math.max(5,Math.min(95,progress*100))}%">${plan?'W'+plan.n:'Finish'}</b></div>
    <div class="p-months"><span>Dec 7</span><span>Dec 28</span><span>Jan 18</span><span>Feb 8</span><span>Feb 21</span></div>
    ${stats([['Goal pace','6:21','/mi','2:46:40 finish'],['Boston standard','2:55:00','','8:20 target buffer'],['Race-pace miles',mi(block.lrMpTotal),'mi','of 53 in long runs'],['Longest run',mi(Math.max(0,...runWeeks.map(w=>w.longest||0))),'mi','Ventura build']],4)}
  </div>
  <h2>Comeback · Ventura build</h2>
  <p class="p-sub" style="margin:-4px 0 10px">Key workout · 22 miles with 14 at marathon pace. Aim for 7 at 6:27, then 7 at 6:21, averaging ≤166 bpm.</p>
  ${stats([['Pre-break volume',mi(D.blocks[1].avgWkMi),'mi/wk','CIM block'],['Since Dec 7',mi(block.totalMi),'mi',block.runs+' runs'],['This week',mi(current.miles),'mi',goal?'of '+mi(goal)+' mi planned':'Through '+date(D.asof)],['Long runs',block.longCount,'','13 mi or more']],4)}
  ${stats([['Last week',mi(previous.at(-1)?.miles),'mi',previous.at(-1)?.count+' runs'],['Week before',mi(previous.at(-2)?.miles),'mi',previous.at(-2)?.count+' runs'],['4-week average',mi(avg(previous,w=>w.miles)),'mi/wk','Completed weeks'],['Easy pace',pace(block.avgEasyPace/60),'/mi','Grade adjusted · Ventura'],['Easy heart rate',block.avgEasyHr||null,'bpm','Ventura build'],['Average long run',mi(block.avgLongMi),'mi','Ventura build'],['Aerobic cost',block.beatsPerMi||null,'beats/mi','Easy runs · Ventura'],['Time running',mi(block.totalHrs),'h','Ventura build']])}
  <div class="p-head p-filter"><h2>Trends</h2><div>${ranges.map(n=>`<button data-range="${n}">${n===length?'All':n+' wk'}</button>`).join('')}</div></div>
  <div id="p-results"></div>`;

  function show(n){
    root.querySelectorAll('[data-range]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.range)===n));
    const weeks=history.slice(-n), runs=weeks.flatMap(w=>w.runs);
    const splits=runs.flatMap(r=>r.splits);
    const cadence=splits.filter(s=>s[4]>0);
    const spm=sum(cadence,s=>s[4]*s[0]*s[1])/sum(cadence,s=>s[0]*s[1]);
    const quality=runs.filter(r=>r.type==='quality'||r.type==='long').reverse();
    // With constant pace within each lap, a fastest interval starts or
    // ends on a lap boundary. Ignore sessions with incomplete lap coverage.
    const tracks=runs.map(r=>{
      const points=[{x:0,t:0}];
      for(const [mi,sec] of r.splits){
        if(!(mi>0 && sec>0)) continue;
        const prev=points.at(-1);
        points.push({x:prev.x+mi,t:prev.t+mi*sec});
      }
      const end=points.at(-1);
      if(Math.abs(end.x-r.miles)>.02*r.miles || Math.abs(end.t-r.minutes*60)>r.minutes*1.8) return null;
      function at(x){
        if(x<=0) return 0;
        const i=points.findIndex(p=>p.x>=x);
        if(i<0) return end.t;
        const a=points[i-1], b=points[i];
        return a.t+(x-a.x)*(b.t-a.t)/(b.x-a.x);
      }
      return {points,at,end,date:r.date};
    }).filter(Boolean);
    const efforts=[5,10,21.0975].map(km=>{
      const d=km/1.609344;
      let fastest=Infinity,when;
      for(const {points,at,end,date} of tracks){
        for(const {x} of points){
          for(const start of [x,x-d]){
            if(start<0 || start+d>end.x+1e-7) continue;
            const seconds=at(start+d)-at(start);
            if(seconds<fastest){ fastest=seconds; when=date; }
          }
        }
      }
      return ['Best '+(km>20?'half marathon':km+'K')+' · est.',when?pace(fastest/60/d):null,'/mi',when?pace(fastest/60)+' · '+date(when):'No complete splits'];
    });
    const miles=sum(runs,r=>r.miles);
    const training=`<h2>Training and progress</h2>${stats([...efforts,
      ['Average cadence',Math.round(spm)||null,'spm','Timed splits with cadence'],
      ['Quality sessions',runs.filter(r=>r.type==='quality').length,'','Excludes long runs'],
      ['Running time',mi(sum(weeks,w=>w.minutes)/60),'h',runs.length+' runs'],
      ['Elevation gain',Math.round(sum(runs,r=>r.gain||0)).toLocaleString('en-US'),'ft','Recorded climbs'],
      ['Total distance',mi(miles),'mi',n+' weeks incl. this week']])}`;
    const html=pulseCharts(weeks);
    const results=root.querySelector('#p-results');
    results.innerHTML=`<div class="p-sub" style="margin-bottom:10px">${date(weeks[0].start)} – ${date(D.asof)} · COROS · Load through ${date(history.filter(w=>w.loadDate).at(-1)?.loadDate || D.asof)}</div>
      ${html}
      <h2>Quality sessions and long runs</h2>
      <div class="p-box p-table"><table><thead><tr><th>Date</th><th>Session</th><th>Miles</th><th>Pace /mi</th><th>Avg HR</th><th>Peak HR</th><th>Gain (ft)</th></tr></thead>
      <tbody>${quality.map(r=>`<tr><td>${date(r.date)}</td><td>${safe(r.name)}</td><td>${r.miles.toFixed(2)}</td><td>${pace(r.pace)}</td><td>${r.hr??'—'}</td><td>${Math.max(0,...r.splits.map(s=>s[3]))||'—'}</td><td>${r.gain??'—'}</td></tr>`).join('')||'<tr><td colspan="7">No qualifying sessions in this period.</td></tr>'}</tbody></table></div>
      ${pulseRecovery(weeks)}
      <h2>Volume and balance</h2><div class="p-balance">
      <div class="p-box"><strong>Running by month</strong>${[...new Set(weeks.flatMap(w=>w.runs).map(r=>r.date.slice(0,7)))].map(month=>{
        const total=sum(runs.filter(r=>r.date.startsWith(month)),r=>r.miles);
        return `<div style="margin-top:10px">${new Date(month+'-01').toLocaleDateString('en-US',{month:'long',timeZone:'UTC'})} · ${mi(total)} mi</div><div class="p-bar"><i style="width:${100*total/(miles||1)}%"></i></div>`;
      }).join('')}</div><div class="p-box"><strong>Training mix by distance</strong>${['easy','long','quality'].map((type,i)=>{
        const total=sum(runs.filter(r=>r.type===type),r=>r.miles);
        const pct=Math.round(100*total/(miles||1));
        return `<div style="margin-top:10px">${type[0].toUpperCase()+type.slice(1)} · ${mi(total)} mi · ${pct}%</div><div class="p-bar">${'<i></i>'.repeat(i)}<i style="width:${pct}%"></i></div>`;
      }).join('')}</div></div>
      <details><summary>How the metrics are calculated</summary>
      Weeks start Monday. Runs of at least 13 miles count as long. Workout names identify quality sessions among shorter runs. All remaining runs are grouped as easy. Heart-rate bands use split averages. Peak HR is the highest recorded split maximum. Best efforts are estimates from contiguous recorded laps assuming constant pace within each lap. Runs with lap totals differing by over 2% in distance or 3% in time are excluded. Ventura easy metrics use runs of at least 3 miles averaging 120–150 bpm. Race-pace mileage counts splits of 0.4 mi or longer at 6:32/mi or faster, grade adjusted, in long runs with at least 1.5 qualifying miles. Load includes all sports and excludes interpolated readings. Monthly bars show shares of the selected distance.</details>`;
    results.querySelector('#pulse-training').innerHTML=training;
  }
  root.querySelectorAll('[data-range]').forEach(b=>b.onclick=()=>show(Number(b.dataset.range)));
  show(length);
};
