window.pulseHistory = function(el,D,patterns) {
  const sum = (rows,fn)=>rows.reduce((s,r)=>s+fn(r),0);
  const mi = n=>n==null?'—':n.toFixed(1);
  const pace = minutes=>{
    if(!minutes) return '—';
    const s=Math.round(minutes*60);
    return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
  };
  const date = d=>new Date(d).toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'});
  const safe = str=>String(str).replaceAll('&','&amp;').replaceAll('<','&lt;');
  const avg = values => {
    const valid = values.filter(Number.isFinite);
    return valid.length ? sum(valid,x=>x)/valid.length : null;
  };
  const distance = (runs,type)=>sum(runs.filter(r=>r.type===type), r=>r.miles);
  const types = ['easy','long','quality'];
  const bands = ['≤140','141–150','151–160','161–170','171+'];
  const duration = m=>Math.floor(Math.round(m)/60)+'h '+Math.round(m)%60+'m';
  const rounded = n=>Math.round(n).toLocaleString('en-US');
  const metrics = [
    ['Miles','miles','mi'],['Time running','minutes','',duration],['Runs','count',''],['Longest run','longest','mi'],
    ['Average pace','pace','/mi',pace],['Average heart rate','hr','bpm',rounded],['Elevation gain','gain','ft',rounded],
    ['7-day training load','load','',rounded],['6-week training load','longLoad','',rounded],
    ['Easy miles','easy','mi'],['Long run miles','long','mi'],['Speed workout miles','quality','mi'],
    ...bands.map((band,i)=>['Time at '+band+' bpm','band'+i,'min']),
    ['Sleep per night','sleep','',duration],['Sleep score','score','/100',rounded],['Sleeping heart rate','heart','bpm',rounded],
    ['Lowest sleeping pulse','low','bpm',rounded],['Heart rate variability','hrv','ms',rounded]
  ];
  const format = ([,,unit,fn=mi],v)=>Number.isFinite(v)?(fn===mi && !unit ? +mi(v) : fn(v))+(unit?' '+unit:''):'—';
  const start = D.runs.reduce((a,r)=>r.date<a?r.date:a,D.asof);
  const last = new Date(D.asof);
  const length = 1+Math.ceil(((last-new Date(start))/86400000-(last.getUTCDay()+6)%7)/7);
  let period = Math.min(12,length);
  const ranges = [...new Set([4,8,12,length].filter(n=>n<=length))];
  el.innerHTML = `<style>
  .ph{font-size:13px;font-variant-numeric:tabular-nums;color:var(--slate);line-height:1.55;container-type:inline-size}
  .ph summary{list-style:none;display:flex;align-items:center;gap:10px;color:var(--pearl);font-weight:600;cursor:pointer;letter-spacing:-.02em}
  .ph summary::-webkit-details-marker{display:none}
  .ph summary::after{content:'';width:7px;height:7px;border-right:1.5px solid var(--slate);border-bottom:1.5px solid var(--slate);margin:0 5px 4px auto;transform:rotate(45deg)}
  .ph summary[aria-expanded=true]::after{transform:translateY(4px) rotate(225deg)}
  .ph>details>summary{font-size:17px}
  .ph summary svg{width:20px;color:var(--accent)}
  .ph-toolbar{margin:21px 0 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
  .ph select,.ph-range{background:#171b22;color:var(--pearl);font:inherit;border:1px solid var(--rail);border-radius:10px;padding:0 10px;height:40px}
  .ph-range{display:flex;align-items:center;gap:3px;padding:3px}
  .ph-range button{border:none;background:transparent;cursor:pointer;font:inherit;padding:0 11px;height:100%;font-size:12px;font-weight:500;color:var(--slate);border-radius:7px}
  .ph-range button[aria-pressed=true]{background:#25344a;color:var(--accent)}
  .ph-scrub{touch-action:pan-y pinch-zoom;padding:19px 20px 32px 52px;cursor:crosshair;user-select:none}
  .ph-plot{position:relative;height:165px;pointer-events:none}
  .ph-plot svg{position:absolute;inset:0;height:100%;width:100%;overflow:visible}
  .ph-line{position:absolute;left:0;right:0;border-top:1px solid var(--rail)}
  .ph-line span,.ph-date{position:absolute;font-size:11px;white-space:nowrap}
  .ph-line span{right:calc(100% + 10px);transform:translateY(-50%)}
  .ph-date{top:calc(100% + 9px);transform:translateX(-50%)}
  .ph-dot{position:absolute;background:var(--series);height:5px;width:5px;border-radius:50%;transform:translate(-50%,-50%)}
  .ph-dot.ph-active{height:9px;width:9px;box-shadow:0 0 0 5px color-mix(in srgb,var(--series) 18%,transparent)}
  .ph-cursor{position:absolute;top:0;bottom:0;border-left:1px dashed color-mix(in srgb,var(--series) 38%,transparent)}
  .ph strong{font-weight:600;color:var(--pearl)}
  .ph-read strong{color:var(--series);font-size:19px;letter-spacing:-.035em;margin-right:8px}
  .ph-stat{display:grid;grid-template-columns:repeat(auto-fit,minmax(116px,1fr));gap:12px;margin:14px 0 20px}
  .ph-stat strong{display:block;font-size:18px;letter-spacing:-.025em}
  .ph-body details{border-top:1px solid var(--rail);padding:13px 0}
  .ph-body details:last-child{padding-bottom:0}
  .ph-body summary{font-size:14px}
  .ph-body p{font-size:12px;margin-top:10px}
  .ph table{width:100%;border-collapse:collapse;font:inherit;margin:12px 0}
  .ph th,.ph td{text-align:right;padding:7px 5px;border-bottom:1px solid var(--rail);font-weight:400}
  .ph th:first-child,.ph td:first-child{text-align:left;padding-left:0}
  .ph td{color:var(--pearl)}
  .ph-columns{display:grid;grid-template-columns:1fr 1fr;gap:24px}
  .ph-scroll{container-type:inline-size}
  @container(max-width:540px){
    .ph-toolbar>*{width:100%}.ph-range button{flex:1;padding:0 4px}
    .ph-columns{display:block}.ph table{font-size:12px}
    .ph-scrub{padding-left:40px}.ph-line span,.ph-date{font-size:10px}
  }
  </style><div class="ph"><details><summary><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4v6h6M3 10a9 9 0 1 1 1 7M12 7v5l3 2"/></svg>Training history</summary>
  <div class="ph-toolbar"><select aria-label="Weekly metric">${metrics.map(([title])=>`<option>${title}</option>`).join('')}</select>
  <div class="ph-range" role="group" aria-label="History period">${ranges.map(n=>`<button type="button" data-weeks="${n}">${n===length?'All':n+' wk'}</button>`).join('')}</div></div>
  <div class="ph-chart"></div><div class="ph-body"></div></details></div>`;
  const get = selector=>el.querySelector(selector);
  let history;
  function build(n) {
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
        heart: mean(nights.map(s=>s.hrAvg)), low: mean(nights.map(s=>s.hrMin)),
        score: mean(nights.map(s => s.score))
      };
    });
  }
  function chart(){
    const weeks = history.slice(-period);
    const metric = metrics[get('select').selectedIndex];
    const [title,key] = metric;
    const points = weeks.map(w=>w[key]);
    const valid = points.filter(Number.isFinite);
    const container = get('.ph-chart');
    const series = key.startsWith('band') || ['hr','heart','low'].includes(key) ? 'heart'
      : ['sleep','score'].includes(key) ? 'sleep' : key === 'hrv' ? 'variability'
      : key === 'pace' ? 'pace' : 'mileage';
    container.style.setProperty('--series','var(--'+series+')');
    if(!valid.length) {
      container.textContent = 'No '+title.toLowerCase()+' recorded in this period.';
      return;
    }
    const low = Math.min(...valid), high = Math.max(...valid);
    const reverse = key==='pace';
    const step = reverse ? Math.max(.25,Math.ceil(high-low)/4) : Math.max(1,Math.ceil((high-low)/4));
    const base = Math.max(0,Math.min(low,Math.floor((low+high)/2-2*step)));
    const top = Math.max(base+step*4,high);
    const y = v=>100*(reverse?v-base:top-v)/(top-base);
    const x = i=>period===1?50:100*i/(period-1);
    // Separate paths across missing weeks. Horizontal control handles
    // keep every curve between its two measured endpoints.
    let lines='',areas='';
    points.forEach((v,i)=>{
      if(!Number.isFinite(v)) return;
      const mid=(x(i)+x(i-1))/2;
      const d=Number.isFinite(points[i-1])?`C${mid} ${y(points[i-1])} ${mid} ${y(v)} ${x(i)} ${y(v)}`:`M${x(i)} ${y(v)}`;
      lines+=d;
      areas+=d.startsWith('M')?`M${x(i)} 100 L${d.slice(1)}`:d;
      if(!Number.isFinite(points[i+1])) areas+=`L${x(i)} 100Z`;
    });
    const tick = v=>reverse?pace(v):key==="sleep"?Math.floor(v/60)+":"+String(Math.round(v)%60).padStart(2,"0"):+mi(v);
    const labels = new Set([0,Math.round((period-1)/3),Math.round((period-1)*2/3),period-1]);
    container.innerHTML=`<div class="ph-read"></div>
      <div class="ph-scrub" role="slider" tabindex="0" aria-label="${title} by week" aria-valuemin="1" aria-valuemax="${period}">
      <div class="ph-plot">
        ${[0,1,2,3,4].map(i=>`<div class="ph-line" style="top:${25*i}%"><span>${tick(base+(reverse?i:4-i)*(top-base)/4)}</span></div>`).join('')}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="ph-fill" x1="0" y1="0" x2="0" y2="1"><stop stop-color="var(--series)" stop-opacity=".21"/><stop offset="1" stop-color="var(--series)" stop-opacity=".01"/></linearGradient></defs>
          <path fill="url(#ph-fill)" d="${areas}"/><path fill="none" stroke="var(--series)" stroke-width="2.5" vector-effect="non-scaling-stroke" d="${lines}"/>
        </svg>
        <div class="ph-cursor"></div>
        ${points.map((v,i)=>Number.isFinite(v)?`<span class="ph-dot" data-i="${i}" style="left:${x(i)}%;top:${y(v)}%"></span>`:'').join('')}
        ${[...labels].map(i=>`<span class="ph-date" style="left:${x(i)}%">${weeks[i].label}</span>`).join('')}
      </div></div>`;
    const slider=get('.ph-scrub'), plot=get('.ph-plot'), read=get('.ph-read');
    let index;
    function select(i){
      const next=Math.max(0,Math.min(period-1,i));
      if (next===index) return;
      index=next;
      const w=weeks[index];
      const detail=w.label+' – '+date(w.end)+(key.startsWith('band')?' · estimated':key.toLowerCase().includes('load') && w.loadDate?' · reading '+date(w.loadDate):'');
      read.innerHTML=`<strong>${format(metric,points[index])}</strong> ${detail}`;
      slider.setAttribute('aria-valuenow',index+1);
      slider.setAttribute('aria-valuetext',read.textContent);
      get('.ph-cursor').style.left=x(index)+'%';
      plot.querySelectorAll('.ph-dot').forEach(dot=>dot.classList.toggle('ph-active',Number(dot.dataset.i)===index));
    }
    dashboardUI.inspect(slider,e=>{
      const box=plot.getBoundingClientRect();
      select(Math.round((e.clientX-box.left)/box.width*(period-1)));
    });
    slider.onkeydown=e=>{
      const keys={ArrowRight:index+1,ArrowUp:index+1,ArrowLeft:index-1,ArrowDown:index-1,Home:0,End:period-1};
      if(Object.hasOwn(keys,e.key)){e.preventDefault();select(keys[e.key]);}
    };
    select(period-1);
  }
  function show(n){
    period=n;
    el.querySelectorAll('[data-weeks]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.weeks)===period));
    chart();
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
    const row = cells=>'<tr>'+cells.map(v=>'<td>'+v+'</td>').join('')+'</tr>';
    const table = (headers,rows)=>'<table><thead><tr>'+headers.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row).join('')+'</tbody></table>';
    const thisWeek = weeks.at(-1);
    const previous = weeks.slice(-4,-1);
    const gain = runs.filter(r=>r.gain!=null);
    const stats = [
      ['Distance',mi(miles)+' mi'],['Time running',duration(sum(weeks,w=>w.minutes))],['Runs',runs.length],
      ['Total climb',gain.length?rounded(sum(gain,r=>r.gain))+' ft':'—'],
      ['Steps per minute',spm?Math.round(spm):'—'],['Speed workouts',runs.filter(r=>r.type==='quality').length]
    ];
    const months = [...new Set(runs.map(r=>r.date.slice(0,7)))];
    const expanded=[...el.querySelectorAll('.ph-body summary')].map(s=>s.getAttribute('aria-expanded')==='true');
    get('.ph-body').innerHTML=`
      <p>${date(weeks[0].start)} – ${date(D.asof)} · ${period} weeks including this week</p>
      <div class="ph-stat">${stats.map(([name,value])=>`<div>${name}<strong>${value}</strong></div>`).join('')}</div>
      <details><summary>Weekly comparison</summary>
      <p>This week through ${date(D.asof)} compared with the previous three weeks. Averages use weeks with recorded values.</p>
      ${table(['Metric','This week','Prior avg'],metrics.map(m=>[m[0],format(m,thisWeek[m[1]]),format(m,avg(previous.map(w=>w[m[1]])))]))}
      </details>
      <details><summary>Distance and heart rate</summary><div class="ph-columns">
      <div>${table(['Run type','Miles','Share'],types.map(type=>{
        const value=distance(runs,type);
        return [type==='quality'?'Speed':type[0].toUpperCase()+type.slice(1),mi(value),miles?Math.round(value/miles*100)+'%':'—'];
      }))}
      <p>Runs of 13 miles or more count as long. Workout names identify speed workouts among shorter runs. The rest count as easy.</p>
      ${table(['Month','Miles in range'],months.map(m=>[new Date(m+'-01').toLocaleDateString('en-US',{month:'short',year:'numeric',timeZone:'UTC'}),mi(sum(runs.filter(r=>r.date.startsWith(m)),r=>r.miles))]))}</div>
      <div>${table(['Heart rate (bpm)','Est. minutes'],bands.map((band,i)=>[band,weeks.some(w=>w.zones)?mi(sum(weeks,w=>w.zones?.[i]||0)):'—']))}
      <p>Each split counts toward the band for its average heart rate. Missing heart rate readings are excluded.</p></div></div></details>
      <details><summary>Best efforts</summary>
      ${table(['Distance','Pace /mi','Time · date'],efforts.map(([name,value,,note])=>[name.replace('Best ','').replace(' · est.',''),value||'—',note]))}
      <p>We assume a steady pace within each recorded lap and look for the fastest continuous stretch. We skip runs if lap totals differ from the run by more than 2% in distance or 3% in time.</p></details>
      <details><summary>Speed workouts and long runs</summary>
      ${quality.length?`<div class="ph-scroll" role="region" aria-label="Session details">${table(['Date','Session','Miles','Pace /mi','Avg bpm','Peak bpm','Gain (ft)'],quality.map(r=>[date(r.date),safe(r.name),r.miles.toFixed(2),pace(r.pace),r.hr??'—',Math.max(0,...r.splits.map(s=>s[3]||0))||'—',r.gain??'—']))}</div><p>Peak heart rate is the highest recorded split maximum.</p>`:'<p>No sessions in this period.</p>'}</details>`;
    el.querySelectorAll('.ph-body details').forEach((details,i)=>{
      if (!expanded[i]) return;
      details.open=true;
      details.querySelector('summary').setAttribute('aria-expanded','true');
    });
    labelTables(el);
  }
  history=build(length);
  for(const week of history) {
    types.forEach(type=>week[type]=distance(week.runs,type));
    bands.forEach((_,i)=>week['band'+i]=week.zones?.[i]??null);
  }
  // The weekly charts all read the same selected week. Mark the trailing
  // partial week so that it isn't mistaken for a drop in training.
  const sample=history.slice(-26);
  const captions=['Running distance','Miles by run type','Minutes by heart rate'];
  const groups=[['miles'],types,bands.map((_,i)=>'band'+i)];
  const names=[['Miles'],['Easy','Long','Speed'],bands];
  // The centre of each blend is the measured cumulative boundary. Limit
  // its width on either side so even short segments retain their own hue.
  const palettes=[
    ['#80caff'],
    ['#54dec2','#69afff','#e0b0ff'],
    ['#72bcff','#50debd','#cded77','#ffdc72','#ff879f']
  ];
  function column(w,keys,series,ceiling) {
    const parts=keys.map((k,i)=>({value:w[k],tone:palettes[series][i]})).filter(p=>p.value>0);
    const total=sum(parts,p=>p.value);
    if(!total) return '';
    const percent=v=>(100*v/total).toFixed(4)+'%';
    const stops=[parts[0].tone+' 0%'];
    let edge=0;
    for(let k=1;k<parts.length;k++){
      const before=parts[k-1],after=parts[k];
      edge+=before.value;
      const half=Math.min(ceiling*.048,before.value*.36,after.value*.36);
      stops.push(before.tone+' '+percent(edge-half),after.tone+' '+percent(edge+half));
    }
    stops.push(parts.at(-1).tone+' 100%');
    const paint=series===0?'linear-gradient(to top,#4283ed,#64aeff 58%,#8bd6ff)':'linear-gradient(to top,'+stops.join(',')+')';
    return `<i class="column" style="height:${100*total/ceiling}%;background-image:${paint};--peak:${parts.at(-1).tone}"></i>`;
  }
  const totals = groups.map(keys=>sample.map(w=>sum(keys,k=>w[k]||0)));
  patterns.innerHTML=`<div class="patterns-head"><h2>Last ${sample.length} weeks</h2>
      <div class="bar-switch">
        <button aria-label="Select earlier week"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m12 5-5 5 5 5"/></svg></button>
        <span aria-live="polite" aria-atomic="true"></span>
        <button aria-label="Select later week"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m8 5 5 5-5 5"/></svg></button>
      </div>
    </div><div class="patterns-grid">${groups.map((keys,j)=>{
    const step=j===2?60:10, ceiling=step*Math.max(1,Math.ceil(Math.max(...totals[j])/step));
    return `<article>
      <h3>${captions[j]}</h3>
      <div class="bars"><div class="bar-scale" aria-hidden="true"><span>${ceiling}</span><span>${ceiling/2}</span><span>0</span></div>${sample.map((w,i)=>{
        const tip=names[j].map((n,k)=>n+' '+(w[keys[k]]==null?'—':mi(w[keys[k]]))+(j===2?' min':' mi')).join(', ');
        return `<button aria-label="${w.label} · ${tip}" data-week="${i}">${column(w,keys,j,ceiling)}</button>`;
      }).join('')}</div>
      <div class="bar-dates"><span>${sample[0].label}</span><span>${sample[Math.floor(sample.length/2)].label}</span><span>${sample.at(-1).label}</span></div>
      <div class="bar-key"></div>
    </article>`;
  }).join('')}</div><p class="bar-foot">Heart rate minutes are estimates based on each lap’s average. Runs of 13 miles or more count as long.</p>`;
  let selected=-1;
  const picker=patterns.querySelector('.bar-switch');
  picker.firstElementChild.onclick=()=>inspect(selected-1);
  picker.lastElementChild.onclick=()=>inspect(selected+1);
  function inspect(index){
    if(index===selected || index<0 || index>=sample.length) return;
    selected=index;
    const w=sample[index];
    picker.firstElementChild.disabled=index===0;
    picker.lastElementChild.disabled=index===sample.length-1;
    picker.querySelector('span').textContent=w.label+' – '+date(w.end)+(new Date(w.end).getUTCDay()===0?'':' · partial');
    patterns.querySelectorAll('[data-week]').forEach(b=>{
      const active=Number(b.dataset.week)===index;
      b.setAttribute('aria-pressed',active);
      b.tabIndex=active?0:-1;
    });
    patterns.querySelectorAll('.bar-key').forEach((key,j)=>{
      key.innerHTML=j===0?`<b>${mi(w.miles)} mi</b> · ${w.count} ${w.count===1?'run':'runs'} · ${duration(w.minutes)}`:
        j===2 && !w.zones ? 'No recorded heart rates' : groups[j].map((k,p)=>`<span><i style="background:${palettes[j][p]}"></i>${names[j][p]}${j===2?' bpm':''} <b>${j===2?Math.round(w[k])+' min':mi(w[k])}</b></span>`).join('');
    });
  }
  patterns.querySelectorAll('[data-week]').forEach(b=>{
    b.onfocus=b.onclick=()=>inspect(Number(b.dataset.week));
    b.onpointerenter=e=>{ if(e.pointerType==='mouse') inspect(Number(b.dataset.week)); };
    b.onkeydown=e=>{
      const i=Number(b.dataset.week);
      const keys={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:sample.length-1};
      if(!Object.hasOwn(keys,e.key)) return;
      e.preventDefault();
      b.parentElement.querySelector(`[data-week="${keys[e.key]}"]`)?.focus({preventScroll:true});
    };
  });
  inspect(sample.length-1);
  el.addEventListener('click',e=>{
    const summary=e.target.closest('summary');
    if (!summary) return;
    e.preventDefault();
    if (!get('.ph-body').childElementCount) {
      dashboardUI.reserve();
      show(period);
    }
    dashboardUI.fold(summary);
  });
  get('select').onchange=chart;
  el.querySelectorAll('[data-weeks]').forEach(b=>b.onclick=()=>show(Number(b.dataset.weeks)));
};
