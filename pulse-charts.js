(() => {
  let instance = 0;
  let weekday, fullDate;
  const bySnapshot=new WeakMap();
  function milesByDate(data) {
    if (!bySnapshot.has(data)) {
      const daily=new Map();
      for (const run of data.runs) daily.set(run.date,(daily.get(run.date)||0)+run.mi);
      bySnapshot.set(data,daily);
    }
    return bySnapshot.get(data);
  }

  // Monotone cubic Hermite interpolation. A horizontal tangent at a rest
  // day keeps the cumulative total flat instead of drawing phantom miles.
  function path(values, y) {
    const slopes = values.slice(1).map((v, i) => v - values[i]);
    const tangent = values.map((_, i) => {
      if (!i) return slopes[0];
      if (i === slopes.length) return slopes.at(-1);
      const a = slopes[i - 1], b = slopes[i];
      return a * b > 0 ? 2 * a * b / (a + b) : 0;
    });
    return values.reduce((d, v, i) => {
      if (!i) return `M0 ${y(v)}`;
      return d + ` C${3*i-2} ${y(values[i-1] + tangent[i-1]/3)} ${3*i-1} ${y(v - tangent[i]/3)} ${3*i} ${y(v)}`;
    }, '');
  }

  window.pulseWeekChart = function(el, D, week) {
    const id = 'pwc-' + ++instance;
    weekday ??= new Intl.DateTimeFormat('en-US',{weekday:'short',timeZone:'UTC'});
    fullDate ??= new Intl.DateTimeFormat('en-US',{weekday:'short',month:'short',day:'numeric',timeZone:'UTC'});
    const daily=milesByDate(D);
    let total = 0, target = 0;
    const days = week.days.map(day => {
      const date = new Date(day.date+'T00:00:00Z');
      const short = weekday.format(date);
      const label = fullDate.format(date);
      target += day.mi || 0;
      const done = day.date <= D.asof;
      const logged = done ? (daily.get(day.date)||0) : 0;
      total += logged;
      return {...day, label, short, done, logged, actual:total, target};
    });
    const latest = days.findLastIndex(d => d.done);
    const step = Math.max(5, Math.ceil(Math.max(target,total)/20)*5);
    const y = mi => 100 - mi * 25 / step;
    const x = i => i * 100 / (days.length-1);
    const miles = mi => mi.toFixed(1);
    const delta = d => {
      const diff = Math.round((d.actual-d.target)*100)/100;
      return Math.abs(diff) < .05 ? 'On plan' : miles(Math.abs(diff))+' mi '+(diff>0?'ahead':'behind');
    };
    const plan = path(days.map(d=>d.target), y);
    const actual = path(days.slice(0, latest+1).map(d=>d.actual),y);
    const end = days[latest];
    const current = !!el.closest('.current-week');
    const width = 3*(days.length-1);
    el.innerHTML = `
      <div class="pwc">
        <div class="pwc-head">
          <div class="pwc-total"><b>${miles(total)}</b> / ${+miles(target)} mi</div>
          <div class="pwc-legend"><span>Actual</span><span>Planned</span></div>
        </div>
        <div class="pwc-status">${end ? `<b class="${end.actual < end.target-.05?'pwc-behind':''}">${current ? total < target-.05 ? miles(target-total)+' mi left' : 'Goal reached' : delta(end)}</b><span>${current ? miles(end.actual)+' of '+ +miles(target)+' mi · '+delta(end) : miles(end.target)+' mi planned'} through ${end.short}</span>` : 'Upcoming week · starts '+days[0].label}</div>
        <div class="pwc-scrub" role="slider" tabindex="0" aria-label="Cumulative weekly mileage by day" aria-valuemin="1" aria-valuemax="${days.length}">
          <div class="pwc-plot">
            ${[0,1,2,3,4].map(i=>`<div class="pwc-grid" style="top:${y(i*step)}%"><span>${i*step}</span></div>`).join('')}
            <svg viewBox="0 0 ${width} 100" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">
                  <stop stop-color="var(--mileage)" stop-opacity=".24"/>
                  <stop offset="1" stop-color="var(--mileage)" stop-opacity=".015"/>
                </linearGradient>
                <linearGradient id="${id}-edge">
                  <stop offset="0" stop-color="white" stop-opacity=".28"/>
                  <stop offset=".14" stop-color="white"/>
                  <stop offset=".80" stop-color="white"/>
                  <stop offset="1" stop-color="white" stop-opacity="0"/>
                </linearGradient>
                <mask id="${id}-fade" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#${id}-edge)"/></mask>
              </defs>
              ${latest>0?`<path mask="url(#${id}-fade)" fill="url(#${id})" d="${actual} L${latest*3} 100 L0 100 Z"/>`:''}
              <path fill="none" stroke="var(--planned)" stroke-width="1.8" stroke-dasharray="5 6" stroke-linecap="round" vector-effect="non-scaling-stroke" d="${plan}"/>
              <path fill="none" stroke="var(--mileage)" stroke-width="2.8" stroke-linecap="round" vector-effect="non-scaling-stroke" style="filter:drop-shadow(0 1px 4px #82b4ff4d)" d="${actual}"/>
            </svg>
            ${days.map((d,i)=>`<span class="pwc-day" style="left:${x(i)}%">${d.short}</span>`).join('')}
            <div class="pwc-guide"></div>
            <div class="pwc-pin"><span class="pwc-bubble"></span></div>
            <div class="pwc-pop" hidden><b></b><div></div><strong></strong></div>
          </div>
        </div>
      </div>`;

    const get = selector => el.querySelector('.pwc-'+selector);
    const scrub = get('scrub'), plot = get('plot'), guide = get('guide');
    const pin = get('pin'), bubble = get('bubble'), pop = get('pop');
    const ticks = plot.querySelectorAll('.pwc-day');
    const initial = Math.max(0,latest);
    let active, inspecting;
    function select(i, inspect) {
      const index = Math.min(days.length-1, Math.max(0,i));
      if (active === index && inspect === inspecting) return;
      inspecting = inspect;
      active = index;
      const day = days[active];
      const amount = day.done ? day.actual : day.target;
      const top = y(amount);
      ticks.forEach((tick,k) => tick.classList.toggle('is-selected',k===active));
      guide.style.left = pin.style.left = x(active)+'%';
      guide.style.top = pin.style.top = top+'%';
      pin.classList.toggle('is-plan',!day.done);
      bubble.hidden = inspect;
      bubble.textContent = day.short+' · '+miles(amount)+' mi';
      bubble.style.right = active<3?'auto':'0';
      bubble.style.left = active<3?'0':'auto';
      bubble.style.bottom = top<12?'auto':'15px';
      bubble.style.top = top<12?'15px':'auto';
      pop.hidden = !inspect;
      pop.style.top = top<50?'auto':'-8px';
      pop.style.bottom = top<50?'-8px':'auto';
      pop.style.left = active<3?'auto':'0';
      pop.style.right = active<3?'0':'auto';
      const title = day.label+' · '+(day.done?miles(day.logged)+' mi logged':'Upcoming');
      const workout = day.workout ??= 'Planned · '+planEnglish(day.title);
      const summary = day.done ? miles(amount)+' / '+miles(day.target)+' mi · '+delta(day) : miles(day.target)+' mi planned through '+day.short;
      pop.children[0].textContent = title;
      pop.children[1].textContent = workout;
      pop.children[2].textContent = summary;
      scrub.setAttribute('aria-valuenow',active+1);
      scrub.setAttribute('aria-valuetext',[title,workout,summary].join('. '));
    }
    function reset() { select(initial,false); }
    function point(e) {
      const box = plot.getBoundingClientRect();
      select(Math.round((e.clientX-box.left)/box.width*(days.length-1)),true);
    }
    dashboardUI.inspect(scrub, point);
    scrub.onpointerleave = e => { if (e.pointerType==='mouse') reset(); };
    scrub.onblur = reset;
    scrub.onkeydown = e => {
      const keys = {ArrowLeft:active-1,ArrowRight:active+1,ArrowUp:active+1,ArrowDown:active-1,Home:0,End:days.length-1};
      if (e.key==='Escape') return reset();
      if (!Object.hasOwn(keys,e.key)) return;
      e.preventDefault();
      select(keys[e.key],true);
    };
    reset();
  };
})();
