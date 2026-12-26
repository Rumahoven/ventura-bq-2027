// Pulse is calculated in the browser from the same snapshot as Weeks.
window.renderPulse = function renderPulse({easy,mp}=pulseAnalysis(D)){
  const root = document.getElementById('tab-pulse');
  const find = s => root.querySelector(s);
  const sessions = pulseSessions(D);
  const icons = {
    flag:'M5 21V4c5-5 9 4 15 0v10c-6 4-10-5-15 0',
    arrow:'M5 12h14m-6-6 6 6-6 6',
    prev:'m14 6-6 6 6 6',next:'m10 6 6 6-6 6',
    down:'m6 9 6 6 6-6',close:'M6 6l12 12M6 18 18 6',
    route:'M6 10a3 3 0 1 1 0-6 3 3 0 0 1 0 6m3-3h8a2.5 2.5 0 0 1 0 5H7a2.5 2.5 0 0 0 0 5h8m3 3a3 3 0 1 1 0-6 3 3 0 0 1 0 6',
    shoe:'M2 18h20M3 14l1-8 5-2q2 6 11 8 2 0 2 3H3zM11 8l-2 2m5-1-2 2',
    heart:'M20 13q-2 3-8 8l-7-6Q0 10 3 6q4-5 9 0 5-5 9 0 2 3 0 6M4 12h4l2-3 3 6 2-3h5',
    sleep:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12zM17 3v6m-3-3h6',
    watch:'M7 6l1-4h8l1 4M7 18l1 4h8l1-4M5 12a7 7 0 1 1 14 0 7 7 0 1 1-14 0m7-4v4l2 1',
    trend:'M2 17l7-8 4 4 8-9m-6 0h6v6',
    bolt:'M14 2 4 14h7l-1 8 10-12h-7z',
    info:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18m0-10v5m0-9v.3'
  };
  const icon = name=>`<svg class="px-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
  const heading = (name,label)=>`<h2>${label}</h2>`;
  const clock = sec=>fmtPace(Math.round(sec));
  const units = n=>Math.round(n*100)/100;
  const cur = curIdx;
  let goal=10000;
  try { goal=Number(localStorage.venturaGoal)||goal; } catch {}
  const next = upcomingRuns.find(day=>['long','quality','race','key'].includes(day.kind));
  const dayLabel = d=>fmtDOW(d)+', '+fmtMD(d);
  const pill = (key,label)=>`<button class="px-help" data-info="${key}" aria-label="${label}">${icon('info')}</button>`;
  const daysLeft = dLeft;
  const hero = `<header class="today-head">
    <h1>Pulse</h1><span>${dayLabel(TODAY_ISO)}</span>
  </header>`;
  const {doneMi,planMi}=curWk.m;
  // These shortcuts open the same comparisons without moving the page.
  const latest=mp.latest, diff=latest && latest.hr-166;
  const direction=easy.delta>0?'slower':easy.delta<0?'faster':'unchanged';
  const quickStats = `<div class="quick-stats">
    <button class="widget px-go" aria-haspopup="dialog" data-chart="weekly-chart">
      <span>This week ${icon('next')}</span><b>${doneMi.toFixed(1)} <small>mi</small></b>
      <span>of ${+planMi.toFixed(1)} mi</span>
    </button>
    <button class="widget" aria-haspopup="dialog" data-chart="easy-trend">
      <span>Easy pace ${icon('next')}</span><b>${easy.delta==null?'—':easy.delta===0?'Steady':Math.abs(easy.delta)+' <small>sec</small>'}</b>
      <span>${easy.delta==null?'More runs needed':easy.delta===0?'At same effort':direction+' per mile'}</span>
    </button>
    <button class="widget" aria-haspopup="dialog" data-chart="race-trend">
      <span>${latest?'At '+clock(latest.pace)+'/mi':'Race effort'} ${icon('next')}</span><b>${latest?latest.hr+' <small>bpm</small>':'—'}</b>
      <span>${!latest?'More runs needed':!diff?'On target':Math.abs(diff)+(diff>0?' above':' below')+' target'}</span>
    </button>
  </div>`;
  const start = D.weeks[0].start;
  const planDays = daysBetween(start,RACE_DATE);
  const position = day=>Math.max(0,Math.min(100,100*daysBetween(start,day)/planDays));
  const since = new Date(Date.parse(D.asof)-27*86400000).toISOString().slice(0,10);
  const recent = D.runs.filter(r=>r.date>=since && r.date<=D.asof);
  const longest = Math.max(...recent.map(r=>r.mi),0);
  const dateTrack = `<span class="race-road">
    <span class="road-line"><span class="road-run" style="width:${position(TODAY_ISO)}%"></span></span>
    ${[[start,'Plan starts'],['2027-01-23','Rehearsal'],[RACE_DATE,'Race day']].map(([date,name])=>
        `<span class="road-stop" style="left:${position(date)}%"><span><span>${name} · </span>${fmtMD(date)}</span></span>`).join('')}
    <span class="road-today" style="left:clamp(39px,${position(TODAY_ISO)}%,100% - 39px)">Week ${cur+1} of ${D.weeks.length}</span>
  </span>`;
  const race = `<button class="widget px-race" aria-label="Ventura Marathon race plan for February 21, 2027">
      <span class="widget-title">Ventura Marathon ${icon('next')}</span>
      ${dateTrack}
      <span class="race-days">${daysLeft===0?'Race day':Math.abs(daysLeft)+' day'+(Math.abs(daysLeft)===1?'':'s')+(daysLeft>0?' left':' ago')}</span>
      <span class="race-target">
        <span>Goal time<b id="px-goal">${fmtTime(goal)}</b></span>
        <span>Goal pace<b><span id="px-pace">${clock(goal/26.21875)}</span><small>/mi</small></b></span>
        <span>Longest<span class="road-wide"> run</span> · 4<span class="road-wide"> weeks</span><span class="road-short">w</span><b>${longest?longest.toFixed(1)+' <small>mi</small>':'—'}</b></span>
        <span>Weekly avg<span class="road-wide"> · 4 weeks</span><span class="road-short"> · 4w</span><b>${recent.length?(recent.reduce((s,r)=>s+r.mi,0)/4).toFixed(1)+' <small>mi</small>':'—'}</b></span>
      </span>
    </button>`;

  // Draw the prescribed workout, not an invented terrain or heart-rate trace.
  function profile(day,fillId='workout-fill'){
    const steps=sessions.steps(day);
    if(!steps.length) return '';
    const total=steps.reduce((n,s)=>n+s.weight,0);
    let start=0, line='';
    const ticks=[];
    steps.forEach((s,i)=>{
      const end=start+s.weight*600/total;
      const y=88-68*s.level;
      const radius=Math.min(12,(end-start)*.25);
      if(!i) line='M0 '+y;
      else {
        const prev=88-68*steps[i-1].level;
        line+=' C'+start+' '+prev+' '+start+' '+y+' '+(start+radius)+' '+y;
      }
      const nextRadius=Math.min(12,((steps[i+1]?.weight||0)*600/total)*.25);
      line+=' H'+(end-nextRadius);
      if(steps.length<=6 || s.level===1)
        ticks.push(`<span style="left:${(start+end)/12}%" class="${s.level===1?'px-work':''}">${s.label}</span>`);
      start=end;
    });
    return `<div class="px-profile" role="img" aria-label="${steps.map(s=>s.name+' '+s.label+', '+s.target).join('. ')}">
      <svg viewBox="0 0 600 100" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="${fillId}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".39"/><stop offset="1" stop-color="currentColor" stop-opacity=".02"/></linearGradient></defs>
        <path d="${line}V100H0Z" fill="url(#${fillId})"/>
        <path d="${line}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
      </svg>${ticks.join('')}</div>`;
  }
  function workout(){
    if(!next) return `<div class="px-row">${heading('flag','Race week')}</div><h3>End of the plan</h3><p>See how your runs compared with your goal below.</p>`;
    const {name,cue,rows}=workoutPlan(next);
    const cap=rows.find(r=>['Heart rate','Fast miles'].includes(r.label))?.value;
    const fuel=rows.find(r=>r.label==='Carbs')?.value;
    const limits=[cap&&!cue.includes(cap)?cap:'',fuel?'Carbs · '+fuel:''].filter(Boolean);
    if(next.kind==='race') limits.unshift('Start ≤164 bpm','Bike path 162–166 bpm');
    if(next.kind==='long' && name==='Race rehearsal') limits.unshift('Out ≤165 bpm','Back ≤166 bpm');
    const steps=profile(next);
    return `<div class="px-row"><h2>${runMark()}${next.date===TODAY_ISO?'Today’s workout':'Next key workout'}</h2><span class="px-date${next.date===TODAY_ISO?' px-short':''}">${dayLabel(next.date)}</span></div>
      <div class="px-session"><b>${next.mi}<small> mi</small></b> ${esc(name)}</div>
      <p>${esc(cue)}</p>
      ${steps}
      ${limits.length?`<div class="px-note px-limits">${limits.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`:''}
      <button class="px-link" data-info="session" aria-label="Workout details"><span>Workout details</span> ${icon('next')}</button>`;
  }

  function changeCards(){
    const count=easy.points.filter(p=>Math.sign(p.delta)===Math.sign(easy.delta)).length;
    return `<article class="px-card px-easy" id="easy-trend" tabindex="-1">
        <div class="px-row">${heading('trend','Easy pace at the same heart rate')}${pill('easy','How easy runs are compared')}</div>
        <div class="px-signal">
          <h3>${easy.delta===null?'More runs needed':easy.delta===0?'Steady pace':'<b>'+Math.abs(easy.delta)+'</b> sec/mi '+direction}</h3>
          <p>${easy.delta===null?easy.summary:`<strong>${count} of ${easy.n} pairs ${direction}</strong><span>Adjusted for hills</span>`}</p>
        </div>
        <div class="px-legend"><span>Last 28 days</span><span>Previous 28 days</span></div>
        <div id="px-easy-chart"></div>
        <div class="px-insight">${easy.delta==null?'Record heart rate on a familiar easy run.':'Repeat the same route and effort to check your pace.'}</div>
      </article>
      <article class="px-card px-mp" id="race-trend" tabindex="-1">
        <div class="px-row">${heading('heart','Heart rate near race pace')}${pill('mp','How fast stretches are selected')}</div>
        <div class="px-signal">
          <h3>${latest?`<b>${latest.hr}</b> bpm · ${diff===0?'on target':Math.abs(diff)+(diff>0?' above':' below')+' target'}`:'Waiting for a longer effort'}</h3>
          <p>${latest?`<strong>${latest.mi} mi · ${clock(latest.pace)}/mi</strong><span>${fmtMD(latest.date)} · adjusted for hills</span>`:mp.summary}</p>
        </div>
        <div class="px-legend"><span>Fast stretches</span><span>Target · 166 bpm</span></div>
        <div id="px-mp-chart"></div>
        <div class="px-insight">${latest&&mp.best.under?`Longest at or below 166 bpm <strong>${mp.best.under} mi · ${fmtMD(mp.best.date)}</strong>`:'Track miles within the limit as efforts get longer.'}</div>
      </article>`;
  }

  root.innerHTML=`${hero}
    <div class="px-week">
      ${race}${quickStats}
      <article class="px-card widget px-next">${workout()}</article>
      <section class="patterns" aria-label="Weekly trends"></section>
      <article class="px-card widget volume" id="weekly-chart" tabindex="-1">
        <div class="px-row px-week-title">${heading('route','Weekly mileage')}
          <div class="px-switch"><button aria-label="Previous week">${icon('prev')}</button><span aria-live="polite"></span><button aria-label="Next week">${icon('next')}</button></div>
        </div>
        <div id="px-week-chart"></div>
      </article>

    </div>
    <div class="px-section"><h2>Training trends</h2><span>Through ${fmtMD(D.asof)}</span></div>
    <div class="px-pair">${changeCards()}</div>
    ${sessions.key.length?`<article class="px-card px-review">
      <div class="px-row">${heading('watch','Workout review')}<div class="px-choice">
        <select aria-label="Choose a workout">${sessions.key.map((r,i)=>`<option value="${i}">${fmtMD(r.date)} · ${units(r.mi)} mi · ${esc(r.name)}</option>`).join('')}</select>
        <span></span>${icon('down')}
      </div></div><div id="px-review-content"></div></article>`:''}
    <article class="px-card px-rest"><div class="px-row">${heading('sleep','Sleep and recovery')}${pill('rest','How recovery trends are calculated')}</div>
      <p>Last 7 nights vs. previous 28</p>
      ${pulseRecovery(D)}</article>
    <article class="px-card" id="px-history"></article>
    <dialog class="px-dialog"><div class="px-row"><h2 id="px-topic"></h2><button class="px-close" aria-label="Close">${icon('close')}</button></div><div class="px-dialog-body"></div></dialog>`;
  pulseHistory(find('#px-history'),D,find('.patterns'));
  find('.px-race').onclick=()=>setTab('ventura');
  const picker=find('.px-switch');
  function drawWeek(index){
    const w=D.weeks[index], end=w.days.at(-1).date;
    picker.querySelector('span').textContent=fmtMD(w.start)+' – '+(w.start.slice(0,7)===end.slice(0,7)?Number(end.slice(-2)):fmtMD(end));
    picker.firstElementChild.disabled=index===0;
    picker.lastElementChild.disabled=index===D.weeks.length-1;
    picker.firstElementChild.onclick=()=>drawWeek(index-1);
    picker.lastElementChild.onclick=()=>drawWeek(index+1);
    find('.volume').classList.toggle('current-week',index===cur);
    pulseWeekChart(find('#px-week-chart'),D,w);
  }
  drawWeek(cur);

  function trend(el,points,paired){
    if(!points.length) return;
    const format=paired?clock:v=>v;
    const all=paired?points.flatMap(p=>[p.pace,p.priorPace]):[166,...points.map(p=>p.hr)];
    const min=Math.min(...all),max=Math.max(...all);
    // Four grid intervals, with enough room for the outermost selected dot.
    const quantum=paired?15:1;
    const low=Math.floor(min/quantum)*quantum;
    const step=Math.max(paired?15:3,Math.ceil((max-low)/(4*quantum))*quantum);
    const high=low+step*4;
    const y=v=>100*(paired?v-low:high-v)/(high-low);
    const x=i=>100*(i+.5)/points.length;
    const dots=points.map((p,i)=>[x(i),y(paired?p.pace:p.hr)]);
    const line=dots.reduce((s,[a,b],i)=>{
      if(!i) return 'M'+a+' '+b;
      const [pa,pb]=dots[i-1],mid=(pa+a)/2;
      return s+' C'+mid+' '+pb+' '+mid+' '+b+' '+a+' '+b;
    },'');
    const grid=Array.from({length:5},(_,i)=>low+i*step).map(v=>
      `<div class="px-grid" style="top:${y(v)}%"><span>${format(v)}</span></div>`).join('');
    const label=p=>paired?`${fmtMD(p.date)} · ${clock(p.pace)}/mi vs ${clock(p.priorPace)}/mi on ${fmtMD(p.priorDate)} · ${p.hr} bpm`
      :`${fmtMD(p.date)} · ${p.mi} mi at ${clock(p.pace)}/mi · ${p.hr} bpm`;
    const fill=el.closest('dialog')?'px-rose-detail':'px-rose';
    const draw=paired?'':`<svg preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden="true">
      <defs><linearGradient id="${fill}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".26"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs>
      <path d="${line}V100H${x(0)}Z" fill="url(#${fill})"/>
      <path d="${line}" stroke="currentColor" stroke-width="2.3" fill="none" vector-effect="non-scaling-stroke"/>
      <path d="M0 ${y(166)}H100" stroke="#c0c9d3" stroke-width="1.3" stroke-dasharray="4 5" vector-effect="non-scaling-stroke"/>
      </svg>`;
    const ticks=new Set([0,Math.floor(points.length/2),points.length-1]);
    const fields=paired?['Recent','Earlier','Heart rate']:['Stretch','Pace','Heart rate'];
    el.innerHTML=`<div class="px-plot">${grid}${draw}
      ${points.map((p,i)=>{
        const top=dots[i][1],other=paired?y(p.priorPace):0;
        return `<button tabindex="-1" aria-pressed="false" aria-label="${label(p)}" style="width:${100/points.length}%">
          ${paired?`<i class="px-thread" style="top:${Math.min(top,other)}%;height:${Math.abs(top-other)}%;--to:${top<other?0:180}deg"></i>
          <i class="px-dot older" style="top:${other}%"></i>`:''}
          <i class="px-dot" style="top:${top}%"></i>
          ${ticks.has(i)?`<span>${fmtMD(p.date)}</span>`:''}
        </button>`;
      }).join('')}</div><div class="px-readout">${fields.map(label=>`<span><small>${label}</small><strong></strong></span>`).join('')}</div>`;
    const buttons=dashboardUI.series(el.firstElementChild,highlight);
    const values=el.lastElementChild.querySelectorAll('strong');
    let highlighted=-1;
    function highlight(i){
      if (i===highlighted) return;
      if (highlighted>=0) {
        buttons[highlighted].setAttribute('aria-pressed','false');
        buttons[highlighted].tabIndex=-1;
      }
      buttons[i].tabIndex=0;
      buttons[i].setAttribute('aria-pressed','true');
      highlighted=i;
      const p=points[i];
      values[0].previousElementSibling.textContent=(paired?'Recent · ':'')+fmtMD(p.date);
      if(paired) values[1].previousElementSibling.textContent='Earlier · '+fmtMD(p.priorDate);
      values[0].textContent=paired?clock(p.pace)+'/mi':p.mi+' mi';
      values[1].textContent=clock(paired?p.priorPace:p.pace)+'/mi';
      values[2].textContent=p.hr+' bpm';
    }
    highlight(points.length-1);
  }
  trend(find('#px-easy-chart'),easy.points,true);
  trend(find('#px-mp-chart'),mp.points,false);

  const table = (headers,rows)=>`<div class="px-scroll"><table><thead><tr>${headers.map(h=>'<th>'+h+'</th>').join('')}</tr></thead>
    <tbody>${rows.map(row=>'<tr>'+row.map(cell=>'<td>'+cell+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`;
  let selected;
  function review(r){
    selected=r;
    const check=sessions.compare(r);
    const day=sessions.byDate.get(r.date);
    const effort=mp.points.filter(p=>p.date===r.date);
    const primary=check?.work || (effort.length?effort:null);
    const rows=primary||r.splits;
    const all=!primary;
    const hit=check?.hit, count=rows.length;
    let note='';
    const monitored=check && check.cap && check.work.every(s=>s[2]>0);
    const fact=(label,value)=>`<div><span>${label}</span><strong>${value}</strong></div>`;
    if(check){
      note=fact('On pace',hit+' of '+count+' repeats')+fact('Target',clock(check.fast)+'–'+clock(check.slow)+'/mi');
      if(monitored) note+=fact('At or below '+check.cap+' bpm',(count-check.over)+' of '+count+' repeats');
      if(monitored && check.over) note+='<small>Start at the slower end of your pace range.</small>';
    } else if(effort.length){
      const longest=effort.reduce((a,b)=>a.mi>b.mi?a:b);
      note=fact('Longest fast stretch',longest.mi+' mi')+fact('In a row at ≤166 bpm',longest.under+' mi');
      if(longest.drift!=null) note+=fact('Second half',longest.drift?Math.abs(longest.drift)+' bpm '+(longest.drift>0?'higher':'lower'):'Steady heart rate');
    } else if(day && ['long','quality'].includes(day.kind)){
      const plan=workoutPlan(day);
      note=fact('Plan',day.mi+' mi · '+esc(plan.name))+fact('Target',esc(plan.cue)||'Easy');
    } else note='<small>Compare pace and heart rate by lap.</small>';
    const title=check ? check.work.length+' repeats' : day?.kind==='quality'?'Intervals':r.mi>=12?'Long run':'Workout';
    find('.px-choice span').textContent=fmtMD(r.date)+' · '+units(r.mi)+' mi';
    const laps=(check||all);
    const head=laps?[check?'Repeat':'Lap','Miles','Pace /mi','Heart rate']:['Miles','Adjusted /mi','Avg bpm','Within limit'];
    const view=rows.slice(0,5).map((s,i)=>laps?[
      i+1,s[0].toFixed(2),clock(s[1]),s[2]?`<span class="${monitored&&s[2]>check.cap?'px-over':''}">${s[2]} bpm</span>`:'—'
    ]:[s.startMi+'–'+s.endMi,clock(s.pace),s.hr,s.under+' mi']);
    find('#px-review-content').innerHTML=`
      <div><h3>${title} <span>· ${fmtTime(r.secs)}</span></h3>
        <div class="px-facts">${note}</div>
        <button class="px-link" data-info="laps">View all laps (${r.splits.length}) ${icon('arrow')}</button></div>
      <div>${table(head,view)}${count>5?'<small>First five shown</small>':''}</div>`;
    labelTables(find('#px-review-content'));
  }
  if(sessions.key.length){
    const choice=find('.px-choice select');
    choice.onchange=()=>dashboardUI.preserve(()=>review(sessions.key[choice.selectedIndex]));
    review(sessions.key[0]);
  }
  const dialog=find('dialog');
  dialog.setAttribute('aria-labelledby','px-topic');
  const show = dashboardUI.sheet(dialog);
  const body = find('.px-dialog-body');
  dialog.addEventListener('close',()=>{if(!dialog.open) body.replaceChildren()});

  // Render a separate chart inside the sheet. The selected data point and
  // position of the original chart stay intact when the sheet closes.
  function preview(key) {
    if (key==='weekly-chart') {
      const week=D.weeks[cur];
      const rows=week.days.map(day=>{
        const runs=D.runs.filter(r=>r.date===day.date);
        const miles=runs.reduce((sum,r)=>sum+r.mi,0);
        return [dayLabel(day.date),day.mi?day.mi+' mi':'Rest',day.date>D.asof?'—':miles.toFixed(1)+' mi'];
      });
      body.innerHTML=`<div class="px-week-detail current-week"></div>${table(['Day','Plan','Actual'],rows)}`;
      pulseWeekChart(body.firstElementChild,D,week);
    } else {
      const source=document.getElementById(key), paired=key==='easy-trend';
      const section=document.createElement('div');
      section.className='px-quick-detail '+(paired?'px-easy':'px-mp');
      const plot=document.createElement('div');
      const copy=selector=>source.querySelector(selector).cloneNode(true);
      section.append(copy('.px-signal'),copy('.px-legend'),plot,copy('.px-insight'));
      body.replaceChildren(section);
      trend(plot,paired?easy.points:mp.points,paired);
    }
    find('#px-topic').textContent=document.getElementById(key).querySelector('h2').textContent;
    labelTables(dialog);
  }
  root.addEventListener('click',e=>{
    const trigger=e.target.closest('[data-info],[data-chart]');
    if(!trigger) return;
    if(trigger.dataset.chart){
      preview(trigger.dataset.chart);
      show(trigger);
      return;
    }
    function open(title,html){
      find('#px-topic').textContent=title;
      body.innerHTML=html;
      labelTables(dialog);
      show(trigger);
    }
    // Compact method notes keep the results and the comparison rules together.
    function guide(rows){
      return '<dl class="px-guide">'+rows.map(([label,value])=>`<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')+'</dl>';
    }
    switch(trigger.dataset.info){
      case 'easy':
        open('Comparing easy runs',guide([
          ['Dates',fmtMD(easy.start)+'–'+fmtMD(D.asof)+' vs. the previous four weeks'],
          ['Easy runs','3.5 to under 12 mi · 148 bpm average or less · no sustained fast efforts'],
          ['Lap match','At least 0.8 mi at the same average heart rate, from 136 to 144 bpm'],
          ['Pace','Adjusted for hills. Each day counts once, using the middle pace if several laps match.'],
          ['Change','Middle difference across at least five pairs. One slow run has less influence.']
        ])+table(['Recent','Pace','Earlier','Pace','Bpm'],easy.points.map(p=>[fmtMD(p.date),clock(p.pace),fmtMD(p.priorDate),clock(p.priorPace),p.hr]))+
        '<p>Heat, weather and fatigue can still affect pace.</p>');break;
      case 'mp':
        open('Effort near race pace',guide([
          ['Race goal',find('#px-pace').textContent+' per mile · 166 bpm max. Ease off if you exceed your workout limit, which may be lower.'],
          ['Each dot','One stretch of 3+ mi on a run of 12+ mi, in date order'],
          ['Pace','6:35/mi or faster on average, adjusted for hills'],
          ['Breaks','Laps under 0.4 mi or slower than 6:45/mi end a stretch.'],
          ['Within limit','Longest stretch averaging 6:35/mi or faster with every lap at 166 bpm or less']
        ])+table(['Date','Miles','Pace','Bpm','Within limit'],mp.points.slice().reverse().map(p=>[fmtMD(p.date),p.mi,clock(p.pace),p.hr,p.under+' mi'])));break;
      case 'rest':
        open('Reading your recovery trends',guide([
          ['Trend','Last 35 nights · gaps mean missing readings'],
          ['Large number','Middle reading over the last 7 nights · at least 4 needed'],
          ['Dashed line','Middle reading over the previous 28 nights · at least 14 needed'],
          ['Heart rate','Average beats per minute while asleep'],
          ['Variability','How much the time between beats changes, in milliseconds (HRV)']
        ])+'<p>Look for changes over several nights. If your sleeping heart rate rises while variability falls, check how you feel before a hard session.</p>');break;
      case 'session':{
        const phases=sessions.steps(next);
        open(dayLabel(next.date)+' · '+next.mi+' miles',`
          ${profile(next,'workout-detail-fill')}${dayDetails({day:next})}${phases.length?'<h3 class="px-order">In running order</h3>'+table(['Stage',next.kind==='quality'?'Work or rest':'Distance','Pace'],phases.map(s=>[s.name,s.label,s.target])):''}
          <p>${next.kind==='quality'?'Repeats shown between your warm-up and cool-down. ':''}From your Ventura training plan.</p>`); break;
      }
      case 'laps':
        open(fmtMD(selected.date)+' · '+selected.mi+' miles',`<p>${esc(selected.name)} · ${fmtTime(selected.secs)} · ${clock(selected.pace)}/mi</p>
          ${table(['Lap','Miles','Pace','Bpm','Uphill'],selected.splits.map((s,i)=>[i+1,s[0].toFixed(2),clock(s[1]),s[2]||'—',s[5]+' ft']))}
          <p>Pace is time per mile. Heart rate is the lap average in beats per minute.</p>`);break;
    }
  });
};
