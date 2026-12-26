window.pulseHistory = function(el,D,patterns) {
  const sum = (rows,fn)=>rows.reduce((s,r)=>s+fn(r),0);
  const mi = n=>n==null?'—':n.toFixed(1);
  const pace = minutes=>{
    if(!minutes) return '—';
    const s=Math.round(minutes*60);
    return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
  };
  const dayFormat=new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',timeZone:'UTC'});
  const dates = new Map();
  function date(d) {
    if (!dates.has(d)) dates.set(d,dayFormat.format(new Date(d)));
    return dates.get(d);
  }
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
  const get = selector=>el.querySelector(selector);
  const glyph = path=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
  const sections=[
    ['compare','Weekly comparison','M4 20v-8m5 8V4m5 16V9m5 11V6'],
    ['mix','Distance and heart rate','M2 12h5l3-8 4 16 3-8h5'],
    ['best','Best efforts','M10 2h4m-2 0v3m6 2 2-2M12 14l3-4M4 14a8 8 0 1 0 16 0 8 8 0 1 0-16 0'],
    ['sessions','Speed workouts and long runs','M5 22V3c5 4 9-3 15 1v11c-6-4-10 3-15-1']
  ];

  // Keep every control and disclosure in the DOM across range changes. Only
  // the figures and the relevant visualisations are replaced.
  el.innerHTML=`<div class="ph"><details>
    <summary aria-expanded="false">Training history<span class="ph-dates"></span></summary>
    <div class="ph-controls">
    <div class="ph-range" role="group" aria-label="History period" style="--count:${ranges.length}">
      ${ranges.map(n=>`<button type="button" data-weeks="${n}" aria-pressed="${n===period}" aria-label="${n===length?'All '+n+' weeks':n+' weeks'}">${n===length?'All':n+' weeks'}</button>`).join('')}
    </div>
    <div class="ph-header">
      <div class="ph-read"></div>
      <label class="ph-choice"><span></span>${glyph('m6 9 6 6 6-6')}
        <select aria-label="Weekly metric">${metrics.map(([title,key])=>`<option value="${key}">${title}</option>`).join('')}</select>
      </label>
    </div>
    </div>
    <div class="ph-chart"></div>
    <div class="ph-total"><div class="ph-period"></div><div class="ph-stat"></div></div>
    <div class="ph-body">${sections.map(([id,title,path])=>`
      <details data-part="${id}">
        <summary aria-expanded="false">${glyph(path)}<span>${title}<small class="ph-hint"></small></span></summary>
        <div class="ph-detail"></div>
      </details>`).join('')}
    </div>
  </details></div>`;
  const weekdays = (last.getUTCDay()+6)%7 + 1;
  const weekday = last.toLocaleDateString('en-US',{weekday:'short',timeZone:'UTC'});
  const periodText = (start,end)=>{
    const from=new Date(start),to=new Date(end);
    const sameYear=from.getUTCFullYear()===to.getUTCFullYear();
    if (!sameYear) return date(start)+', '+from.getUTCFullYear()+' – '+date(end)+', '+to.getUTCFullYear();
    return from.getUTCMonth()===to.getUTCMonth() ? date(start)+'–'+to.getUTCDate() : date(start)+' – '+date(end);
  };
  const monthLabel = new Intl.DateTimeFormat('en-US',{month:'short',year:'numeric',timeZone:'UTC'});
  let selectedRange;
  let matchDays=false;
  const comparisons={};
  let history;
  function build(n,days=7) {
    const day = 86400000;
    const asOf = new Date(D.asof);
    const monday = +asOf - (asOf.getUTCDay() + 6) % 7 * day;
    const iso = ms => new Date(ms).toISOString().slice(0, 10);
    function mean(values) {
      const valid = values.filter(value => value > 0);
      return valid.length ? Math.round(sum(valid, x => x) / valid.length) : null;
    }

    // Index once by Monday. A longer training log should not force a
    // rescan of every run, night's sleep and load value for every week.
    const firstDay = monday - (n-1)*7*day;
    const weeks = Array.from({length:n}, (_,i)=>{
      const first = firstDay + i*7*day;
      return {start:iso(first), end:iso(Math.min(first+(days-1)*day,+asOf)),
        label:date(first), sessions:[], nights:[], variability:[]};
    });
    const weekOf = d => {
      const w = weeks[Math.floor((Date.parse(d)-firstDay)/(7*day))];
      return w && d <= w.end ? w : null;
    };
    for (const run of D.runs) weekOf(run.date)?.sessions.push(run);
    for (const night of D.sleep) weekOf(night.date)?.nights.push(night);
    for (const [d,value] of D.hrv) weekOf(d)?.variability.push(value);
    for (const row of D.load) {
      const w = weekOf(row[0]);
      // Never substitute the build's simulated rows for a COROS observation.
      if (w && row[4] !== 'Bridged') w.reading = row;
    }
    return weeks.map(({start,end,label,sessions,nights,reading,variability})=>{
      const bands = [0, 0, 0, 0, 0];
      const runs = sessions.map(r => {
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
        ...Object.fromEntries(types.map(t=>[t,distance(runs,t)])),
        ...Object.fromEntries(bands.map((v,i)=>['band'+i,bands.some(Boolean)?v:null])),
        gain: runs.every(r => r.gain != null) ? sum(runs, r => r.gain) : null,
        longest: runs.length ? Math.max(...runs.map(r => r.miles)) : null,
        pace: miles && minutes ? minutes / miles : null,
        hr: tracked.length ? Math.round(sum(tracked, r => r.hr * r.minutes) /
            sum(tracked, r => r.minutes)) : null,
        zones: bands.some(Boolean) ? bands : null,
        loadDate: reading?.[0] ?? null,
        load: reading?.[1] ?? null,
        longLoad: reading?.[2] ?? null,
        hrv: mean(variability),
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
    el.style.setProperty('--series','var(--'+series+')');
    get('.ph-choice span').textContent=title;
    if(!valid.length) {
      get('.ph-read').textContent='—';
      container.innerHTML='<div class="ph-empty">No '+title.toLowerCase()+' recorded in this period.</div>';
      return;
    }
    const low = Math.min(...valid), high = Math.max(...valid);
    const reverse = key==='pace';
    const isTime = key==='minutes'||key==='sleep';
    const steps = reverse ? [1/6,.25,.5,1,2,5,10,15] : isTime ?
      [5,10,15,30,45,60,90,120,150,180,240,300] : [1,2,3,4,5,10,15,20,25,30,40,50,75,100,150,200,250,300,400,500,750,1000,1500,2000];
    const step = steps.find(s=>Math.ceil(high/s)-Math.floor(low/s)<=4) || Math.ceil(high/3) || 1;
    const base = Math.max(0,Math.max(Math.ceil(high/step)-4,Math.round((low+high)/step/2)-2)*step);
    const top = base+step*4;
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
    const tick = v=>reverse?pace(v):isTime?hours(v):rounded(v);
    const labels = new Set([0,Math.round((period-1)/3),Math.round((period-1)*2/3),period-1]);
    container.innerHTML=`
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
    const cursor=plot.querySelector('.ph-cursor');
    const dots=[];
    plot.querySelectorAll('.ph-dot').forEach(dot=>{dots[Number(dot.dataset.i)]=dot;});
    const amount=document.createElement('strong'), label=document.createElement('span');
    read.replaceChildren(amount,' ',label);
    let index;
    function select(i){
      const next=Math.max(0,Math.min(period-1,i));
      if (next===index) return;
      dots[index]?.classList.remove('ph-active');
      index=next;
      const w=weeks[index];
      const note=key.startsWith('band')?' · est.':key.toLowerCase().includes('load') && w.loadDate?' · '+date(w.loadDate):'';
      const dates=periodText(w.start,w.end);
      const value=format(metric,points[index]);
      amount.textContent=value;
      label.textContent=dates+note;
      slider.setAttribute('aria-valuenow',index+1);
      slider.setAttribute('aria-valuetext',read.textContent);
      cursor.style.left=x(index)+'%';
      dots[index]?.classList.add('ph-active');
    }
    dashboardUI.inspect(slider,e=>{
      const box=plot.getBoundingClientRect();
      select(Math.round((e.clientX-box.left)/box.width*(period-1)));
    });
    slider.onkeydown=e=>{
      const keys={ArrowRight:index+1,ArrowUp:index+1,ArrowLeft:index-1,ArrowDown:index-1,Home:0,End:period-1};
      if(Object.hasOwn(keys,e.key)){e.preventDefault();select(keys[e.key]);}
    };
    select(points.findLastIndex(Number.isFinite));
  }
  const hours = min=>Math.floor(Math.round(min)/60)+':'+String(Math.round(min)%60).padStart(2,'0');
  const finishTime = seconds=>seconds>=3599.5 ? Math.floor(Math.round(seconds)/3600)+':'+
    String(Math.floor(Math.round(seconds)%3600/60)).padStart(2,'0')+':'+String(Math.round(seconds)%60).padStart(2,'0') : pace(seconds/60);

  // These groups keep the units of the comparison visible even on narrow
  // screens. Time is h:mm, pace is m:ss/mi and changes in pace use seconds.
  const categories = [
    ['Running', [['miles','Miles'],['minutes','Time (h:mm)'],['count','Runs'],['longest','Longest (mi)'],['pace','Pace /mi'],['hr','Avg bpm'],['gain','Climb (ft)']]],
    ['Mileage by run type', [['easy','Easy'],['long','Long'],['quality','Speed']]],
    ['Estimated minutes by heart rate',bands.map((band,i)=>['band'+i,band+' bpm'])],
    ['Training load',[['load','7 days'],['longLoad','6 weeks']]],
    ['Sleep and recovery',[['sleep','Hours (h:mm)'],['score','Score /100'],['heart','Asleep (bpm)'],['low','Lowest bpm'],['hrv','HRV (ms)']]]
  ];
  const tableHead = heads=>`<thead><tr>${heads.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead>`;
  function compareValue(key,n,change=false) {
    if (!Number.isFinite(n)) return '—';
    if (key==='pace') return change ? rounded(n*60)+'s' : pace(n);
    if (key==='minutes'||key==='sleep') return hours(n);
    if (key==='count' && Number.isInteger(n)) return n;
    if (['hr','gain','score','heart','low','hrv','load','longLoad'].includes(key)) return rounded(n);
    return mi(n);
  }
  // Compare lengths only within a common unit. Keep a single scale for
  // all run types, and another for the five heart rate ranges.
  function measure(value,peak,ink) {
    if (!Number.isFinite(value) || !peak) return '';
    return `<span class="ph-meter" aria-hidden="true" style="--ink-bar:${ink}"><i style="width:${100*value/peak}%"></i></span>`;
  }
  function comparison() {
    const prior=Math.min(3,length-1);
    const weeks=matchDays?build(prior+1,weekdays):history.slice(-prior-1);
    const latest=weeks.at(-1);
    const previous=weeks.slice(0,-1);
    const priorMean=key=>avg(previous.map(w=>w[key]));
    const scales=new Map();
    for (const index of [1,2]){
      const peak=Math.max(0,...groups[index].flatMap(k=>[latest[k],priorMean(k)]));
      groups[index].forEach((k,i)=>scales.set(k,[peak,palettes[index][i]]));
    }
    const rows=categories.map(([heading,items])=>`<tbody><tr class="ph-group"><th colspan="4" scope="rowgroup">${heading}</th></tr>${
      items.map(([key,label])=>{
        const value=latest[key], mean=priorMean(key);
        const factor=key==='pace'?60:key==='minutes'||key==='sleep'||['hr','gain','score','heart','low','hrv','load','longLoad'].includes(key)?1:10;
        // Subtract at display precision so displayed changes agree with the two values.
        const delta=value==null||mean==null?null:(Math.round(value*factor)-Math.round(mean*factor))/factor;
        const difference=delta==null?'—':delta===0?'0':(delta<0?'−':'+')+compareValue(key,Math.abs(delta),true);
        const [peak,ink]=scales.get(key) || [['miles','minutes','count','longest','gain','load','longLoad'].includes(key)?Math.max(value,mean):0,'#87cbff'];
        const bars=Number.isFinite(value)&&Number.isFinite(mean)&&peak>0;
        return `<tr data-metric="${key}"><th scope="row">${label}</th>
          <td>${compareValue(key,value)}${bars?measure(value,peak,ink):''}</td>
          <td>${compareValue(key,mean)}${bars?measure(mean,peak,'#b1b9cc'):''}</td>
          <td>${difference}</td></tr>`;
      }).join('')}</tbody>`).join('');
    const through=weekdays===1?'Monday':'Mon–'+weekday;
    const weekText=prior===1?'week':'weeks';
    const description=matchDays ? `${through} · matching days in the last ${prior} ${weekText}` :
      `Through ${date(D.asof)} vs. ${prior} full ${weekText}`;
    return `<div class="ph-explain"><p>${description}</p>
      ${weekdays<7 && prior ? `<button type="button" class="ph-match" aria-label="Compare the same days of the week" aria-pressed="${matchDays}"><i></i>Same days</button>`:''}</div>
      <div class="ph-pane ph-compare-wrap" role="region" tabindex="0" aria-label="Weekly comparisons, scroll for all metrics">
        <table class="ph-comparison" aria-label="This week and previous weeks">
          ${tableHead(['Metric','This week','Prior avg','Change'])}${rows}
        </table>
      </div>
      <p class="ph-note">Recorded values only · Negative pace change means faster</p>`;
  }

  function runMix({months,weeks,runs,miles}) {
    const series=(title,labels,values,tones,unit)=>{
      const total=sum(values,v=>v);
      if (!total) return `<section><h4>${title}</h4><p class="ph-note">No recorded data for this period.</p></section>`;
      const paint=blend(values,tones,total*.023);
      // Largest remainder keeps the displayed shares at exactly 100%.
      const shares=values.map(v=>100*v/total);
      const tenths=shares.map(v=>Math.floor(v*10));
      const order=shares.map((v,i)=>[i,v*10-tenths[i]]).sort((a,b)=>b[1]-a[1]);
      for (const [i] of order.slice(0,1000-sum(tenths,x=>x))) tenths[i]++;
      return `<section><h4>${title}</h4>
        <div class="ph-stripe" aria-hidden="true" style="background:linear-gradient(to right,${paint})"></div>
        ${labels.map((label,i)=>`<div class="ph-fact"><span><i style="background:${tones[i]}"></i>${label}${measure(values[i],total,tones[i])}</span>
          <b>${mi(values[i])} ${unit}</b><span>${tenths[i]/10}%</span></div>`).join('')}</section>`;
    };
    const byMonth=months.map(m=>sum(runs.filter(r=>r.date.startsWith(m)),r=>r.miles));
    const largest=Math.max(...byMonth,1);
    return `<div class="ph-mix">
      ${series('Miles by run type',names[1],types.map(t=>distance(runs,t)),palettes[1],'mi')}
      ${series('Time by heart rate',bands.map(b=>b+' bpm'),bands.map((_,i)=>sum(weeks,w=>w.zones?.[i]||0)),palettes[2],'min')}
      <section><h4>Miles by month</h4>${months.map((m,i)=>`
        <div class="ph-month"><span>${monthLabel.format(new Date(m+'-01'))}</span>
        <div aria-hidden="true"><i style="width:${100*byMonth[i]/largest}%"></i></div><b>${mi(byMonth[i])}</b></div>`).join('')}</section>
      </div><p class="ph-note"><span>Long runs · 13+ mi</span><span>Shorter speed runs · by name</span><span>Heart rate time · estimated from lap averages</span></p>`;
  }
  function bestEfforts({runs}) {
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
      const time=when?finishTime(fastest):'—';
      const split=when?pace(fastest/60/d):'—';
      return `<tr><th scope="row">${km>20?'Half marathon':km+'K'}</th><td>${time}</td><td>${split}</td><td>${when?date(when):'—'}</td></tr>`;
    });
    return `<table class="ph-best" aria-label="Best estimated efforts">
      ${tableHead(['Distance','Time','Pace /mi','Date'])}<tbody>${efforts.join('')}</tbody></table>
      <p class="ph-note">Fastest continuous stretch · complete laps only</p>`;
  }

  function sessionList({quality}) {
    if (!quality.length) return '<p class="ph-note">No speed workouts or long runs in this period.</p>';
    const farthest=Math.max(...quality.map(r=>r.miles));
    return `<div class="ph-pane ph-log-wrap" role="region" tabindex="0" aria-label="Speed workouts and long runs">
      <table class="ph-log" aria-label="Session details">
      ${tableHead(['Workout','Miles','Pace /mi','Avg bpm'])}
      <tbody>${quality.map(r=>{
        const peak=Math.max(0,...r.splits.map(s=>s[3]||0));
        const type=r.type==='long'?'Long':'Speed';
        return `<tr><th scope="row"><b class="ph-${r.type}">${date(r.date)} · ${type}</b><small>${safe(r.name)}</small></th>
          <td>${r.miles.toFixed(2)}${measure(r.miles,farthest,palettes[1][types.indexOf(r.type)])}<small>${r.gain==null?'—':r.gain+' ft'}</small></td>
          <td>${pace(r.pace)}</td>
          <td>${r.hr??'—'}<small>${peak?'Max '+peak:'—'}</small></td></tr>`;
      }).join('')}</tbody></table></div>
      <p class="ph-note">Feet · total climb &nbsp; Max · highest lap heart rate</p>`;
  }

  const panels={compare:comparison,mix:runMix,best:bestEfforts,sessions:sessionList};
  const rangeCache=new Map();
  function range(n) {
    if (rangeCache.has(n)) return rangeCache.get(n);
    const weeks=history.slice(-n), runs=weeks.flatMap(w=>w.runs);
    const cadence=runs.flatMap(r=>r.splits).filter(s=>s[4]>0);
    const spm=sum(cadence,s=>s[4]*s[0]*s[1])/sum(cadence,s=>s[0]*s[1]);
    const quality=runs.filter(r=>r.type==='quality'||r.type==='long').reverse();
    const miles=sum(runs,r=>r.miles);
    const gain=runs.filter(r=>r.gain!=null);
    const months=[...new Set(runs.map(r=>r.date.slice(0,7)))];
    const stats=[
      ['Distance',mi(miles)+' mi'],['Time running',duration(sum(weeks,w=>w.minutes))],['Runs',runs.length],
      ['Total climb',gain.length?rounded(sum(gain,r=>r.gain))+' ft':'—'],
      ['Steps per min',spm?Math.round(spm):'—'],['Speed runs',runs.filter(r=>r.type==='quality').length]
    ];
    const data={weeks,runs,quality,miles,months,stats,content:{}};
    rangeCache.set(n,data);
    return data;
  }

  // Long tables are built only on demand. The scrollable pane itself stays
  // mounted, preserving its focus and scroll offset when switching ranges.
  function updateDetails(details,force=false) {
    const key=details.dataset.part;
    const host=details.querySelector('.ph-detail');
    const version=key==='compare'?String(matchDays):String(period);
    if (!force && host.dataset.version===version) return;
    const html=key==='compare'?(comparisons[version]??=comparison()):(selectedRange.content[key]??=panels[key](selectedRange));
    const pane=host.querySelector('.ph-pane');
    const offset=pane?.scrollTop || 0;
    if (pane) {
      const temp=document.createElement('template');
      temp.innerHTML=html;
      const table=temp.content.querySelector('table');
      if (table) pane.querySelector('table').replaceChildren(...table.childNodes);
      else host.replaceChildren(temp.content);
      if (key==='compare' && table) {
        host.querySelector('.ph-explain p').textContent=temp.content.querySelector('.ph-explain p').textContent;
        host.querySelector('.ph-match')?.setAttribute('aria-pressed',String(matchDays));
      }
      pane.scrollTop=offset;
    } else host.innerHTML=html;
    host.dataset.version=version;
  }

  function show(n) {
    period=n;
    selectedRange=range(n);
    const {weeks,stats}=selectedRange;
    get('.ph-range').style.setProperty('--index',ranges.indexOf(n));
    el.querySelectorAll('[data-weeks]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.weeks)===period));
    chart();
    get('.ph-period').innerHTML=`<b>${periodText(weeks[0].start,D.asof)}</b><span>${n} weeks including this week</span>`;
    const {runs,quality,miles}=selectedRange;
    const easyMiles=distance(runs,'easy');
    const hints={
      compare:'This week vs. '+Math.min(3,length-1)+' prior weeks',
      mix:miles?mi(easyMiles)+' mi easy · '+Math.round(easyMiles/miles*100)+'% of miles':'No miles recorded',
      sessions:quality.filter(r=>r.type==='quality').length+' speed · '+quality.filter(r=>r.type==='long').length+' long',
      best:'Estimated from recorded laps'
    };
    el.querySelectorAll('.ph-body details').forEach(d=>d.querySelector('.ph-hint').textContent=hints[d.dataset.part]);
    get('.ph-stat').innerHTML=stats.map(([name,value])=>`<div>${name}<strong>${value}</strong></div>`).join('');
    el.querySelectorAll('.ph-body details[open]').forEach(d=>updateDetails(d));
  }
  history=build(length);
  get('.ph-dates').textContent=length+' weeks total';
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
  function blend(values,tones,softness) {
    const parts=values.map((value,i)=>({value,tone:tones[i]})).filter(p=>p.value>0);
    const total=sum(parts,p=>p.value);
    if(!total) return '';
    const percent=v=>(100*v/total).toFixed(4)+'%';
    const stops=[parts[0].tone+' 0%'];
    let edge=0;
    for(let k=1;k<parts.length;k++){
      const before=parts[k-1],after=parts[k];
      edge+=before.value;
      const half=Math.min(softness,before.value*.36,after.value*.36);
      stops.push(before.tone+' '+percent(edge-half),after.tone+' '+percent(edge+half));
    }
    stops.push(parts.at(-1).tone+' 100%');
    return stops.join(',');
  }
  function column(w,keys,series,ceiling) {
    const values=keys.map(k=>w[k]);
    const total=sum(values,v=>v||0);
    if(!total) return '';
    const stops=blend(values,palettes[series],ceiling*.048);
    const paint=series===0?'linear-gradient(to top,#4283ed,#64aeff 58%,#8bd6ff)':'linear-gradient(to top,'+stops+')';
    return `<i class="column" style="height:${100*total/ceiling}%;background-image:${paint};--peak:${palettes[series][values.findLastIndex(v=>v>0)]}"></i>`;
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
        return `<button aria-label="${w.label} · ${tip}" data-week="${i}" tabindex="-1" aria-pressed="false">${column(w,keys,j,ceiling)}</button>`;
      }).join('')}</div>
      <div class="bar-dates"><span>${sample[0].label}</span><span>${sample[Math.floor(sample.length/2)].label}</span><span>${sample.at(-1).label}</span></div>
      <div class="bar-key"></div>
    </article>`;
  }).join('')}</div><p class="bar-foot">Long runs · 13+ mi &nbsp; Heart rate time · estimated from lap averages</p>`;
  let selected=-1;
  const picker=patterns.querySelector('.bar-switch');
  const plots=Array.from(patterns.querySelectorAll('.bars'),plot=>dashboardUI.series(plot,inspect));
  const legends=Array.from(patterns.querySelectorAll('.bar-key'));
  const amounts=legends.map((key,j)=>{
    key.innerHTML=j===0?'<b></b>':groups[j].map((k,p)=>
      `<span><i style="background:${palettes[j][p]}"></i>${names[j][p]}${j===2?' bpm':''} <b></b></span>`).join('');
    return key.querySelectorAll('b');
  });
  const totalText=document.createTextNode('');
  legends[0].append(totalText);
  picker.firstElementChild.onclick=()=>inspect(selected-1);
  picker.lastElementChild.onclick=()=>inspect(selected+1);
  function inspect(index){
    if(index===selected || index<0 || index>=sample.length) return;
    for (const buttons of plots) {
      if (selected>=0) {
        buttons[selected].setAttribute('aria-pressed','false');
        buttons[selected].tabIndex=-1;
      }
      buttons[index].setAttribute('aria-pressed','true');
      buttons[index].tabIndex=0;
    }
    selected=index;
    const w=sample[index];
    picker.firstElementChild.disabled=index===0;
    picker.lastElementChild.disabled=index===sample.length-1;
    picker.querySelector('span').textContent=w.label+' – '+date(w.end)+(new Date(w.end).getUTCDay()===0?'':' · partial');
    amounts[0][0].textContent=mi(w.miles)+' mi';
    totalText.data=` · ${w.count} ${w.count===1?'run':'runs'} · ${duration(w.minutes)}`;
    groups[1].forEach((k,i)=>amounts[1][i].textContent=mi(w[k]));
    groups[2].forEach((k,i)=>amounts[2][i].textContent=w.zones?Math.round(w[k])+' min':'—');
  }
  inspect(sample.length-1);
  el.addEventListener('click',e=>{
    if (e.target.closest('.ph-match')) {
      dashboardUI.preserve(()=>{
        matchDays=!matchDays;
        updateDetails(get('[data-part="compare"]'));
      });
      return;
    }
    const summary=e.target.closest('summary');
    if (!summary) return;
    e.preventDefault();
    if (!selectedRange) {
      dashboardUI.reserve();
      show(period);
    }
    if (summary.parentElement.dataset.part && !summary.parentElement.open) updateDetails(summary.parentElement);
    dashboardUI.fold(summary);
  });
  get('select').onchange=()=>dashboardUI.preserve(chart);
  el.querySelectorAll('[data-weeks]').forEach(b=>b.onclick=()=>{
    const next=Number(b.dataset.weeks);
    if (next!==period) dashboardUI.preserve(()=>show(next));
  });
};
