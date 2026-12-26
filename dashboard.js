// The HTML contains the current COROS data. All four tabs share it locally.
const RACE_DATE = '2027-02-21';
const DAYS_SHORT = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const TIKTOK_DAYS = ['Sun','Mon','Tues','Wed','Thurs','Fri','Sat'];
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pDate = ds => { const [y,m,d] = ds.split('-').map(Number); return new Date(y, m - 1, d); };
const fmtMD = ds => { const d = pDate(ds); return `${MONTHS[d.getMonth()]} ${d.getDate()}`; };
const fmtDOW = ds => DAYS_SHORT[pDate(ds).getDay()];
const fmtPace = s => (!s || !isFinite(s)) ? '—' : `${Math.floor(Math.round(s)/60)}:${String(Math.round(s)%60).padStart(2,'0')}`;
const fmtTime = s => {
  s = Math.round(s);
  const h = Math.floor(s/3600), m = Math.floor((s%3600)/60), sec = s%60;
  return h ? `${h}:${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}` : `${m}:${String(sec).padStart(2,'0')}`;
};
const fmtHM = mins => !mins ? '—' : `${Math.floor(mins/60)}h ${mins%60}m`;
const daysBetween = (a,b) => Math.round((pDate(b) - pDate(a)) / 86400000);
const kmPaceToMi = s => {
  if (!s || !s.includes(':')) return '—';
  const [m, sec] = s.split(':').map(Number);
  const kmS = m * 60 + sec;
  // COROS reports threshold pace in min/km (< 5:00); convert to min/mi
  return kmS < 300 ? fmtPace(Math.round(kmS * 1.609344)) : s;
};
const cleanCopy = s => esc(planEnglish(s))
  .replace(/&lt;=/g, '≤').replace(/&gt;=/g, '≥').replace(/-&gt;/g, '→')
  .replace(/(\d:\d\d(?:[–-]\d:\d\d)?\/mi|\d+\s*bpm)/g, '<span class="nw">$1</span>');

// Narrow screens stack the values of a row under their own column labels.
function labelTables(parent) {
  for (const table of parent.querySelectorAll('table')) {
    const headers = Array.from(table.querySelectorAll('thead th'), el=>el.textContent);
    table.classList.toggle('wide-data',headers.length>=5);
    if (headers.length<5 && !table.closest('.px-compare')) continue;
    for (const row of table.querySelectorAll('tbody tr')) {
      Array.from(row.cells).forEach((cell,i)=>cell.dataset.label=headers[i] || '');
    }
  }
}

// ── Tabs ──
let weeksDrawn = false, progressDrawn = false, venturaDrawn = false, currentTab = 'weeks';
let analysis;
function trainingAnalysis() {
  return analysis ??= pulseAnalysis(D);
}
const VALID_TABS = new Set(['weeks', 'progress', 'pulse', 'ventura']);
const TAB_KEY = 'venturaActiveTab';
const SCROLL_KEY = 'venturaTabScroll:';
const tabOffsets = new Map();
const tabButtons = $$('[data-tab]');
function saveScroll() {
  const y = Math.max(0,window.scrollY);
  tabOffsets.set(currentTab,y);
  try { sessionStorage.setItem(SCROLL_KEY + currentTab, String(y)); } catch {}
  return y;
}
function savedScroll(tab) {
  if (tabOffsets.has(tab)) return tabOffsets.get(tab);
  try { return Math.max(0,Number(sessionStorage.getItem(SCROLL_KEY+tab)) || 0); } catch { return 0; }
}
function setTab(name, opts = {}) {
  const next = VALID_TABS.has(name) ? name : 'weeks';
  const panel = $('#tab-'+next);
  if (opts.scroll === false) {
    panel.hidden = false;
    panel.inert = false;
    return showTab(next,opts);
  }
  if (next === currentTab) return;
  const from = saveScroll(), y = savedScroll(next);
  dashboardUI.changeTab($('#tab-'+currentTab),panel,tabOffsets.has(next) ? y : 0,()=>{
    showTab(next,opts);
    if (from || y) window.scrollTo({top:y,behavior:'instant'});
    dashboardUI.release();
  });
}
function showTab(next,opts) {
  currentTab = next;
  for (const button of tabButtons) {
    const on = button.dataset.tab === next;
    if (!on && !button.classList.contains('on') && button.hasAttribute('aria-current')) continue;
    button.classList.toggle('on',on);
    button.setAttribute('aria-current',on ? 'page' : 'false');
  }
  if (opts.updateHash !== false) {
    const h = '#' + next;
    if (location.hash !== h) history.replaceState(null, '', h);
    try { localStorage.setItem(TAB_KEY, next); } catch {}
  }
  if (next === 'weeks' && !weeksDrawn) {
    renderSummary();
    renderWeeks();
    weeksDrawn = true;
  }
  if (next === 'pulse' && !$('#tab-pulse').children.length) renderPulse(trainingAnalysis());
  if (next === 'progress' && !progressDrawn) { renderProgress(); progressDrawn = true; }
  if (next === 'ventura' && !venturaDrawn) { renderVentura(); venturaDrawn = true; }
}
tabButtons.forEach(btn => btn.addEventListener('click', () => {
  if (btn.dataset.tab === currentTab) dashboardUI.toTop();
  else setTab(btn.dataset.tab);
}));
window.addEventListener('pagehide', saveScroll);

// ── Run matching + bike awareness ──
const bikesByDate = {};
(D.bikes || []).forEach(b => { (bikesByDate[b.date] ||= []).push(b); });

function matchWeek(wk) {
  const start = wk.days[0].date, end = wk.days[wk.days.length - 1].date;
  const wkRuns = (D.runs || []).filter(r => r.date >= start && r.date <= end).map(r => ({...r, used:false}));
  // Pass 1: Match same-day runs to non-rest planned workouts first
  const matched = wk.days.map(day => {
    const bikes = bikesByDate[day.date] || [];
    if (day.kind === 'rest') return {day, run:null, status:null, bikes};
    const same = wkRuns.filter(r => !r.used && r.date === day.date);
    if (same.length) {
      same.sort((a,b) => Math.abs(a.mi - (day.mi || 0)) - Math.abs(b.mi - (day.mi || 0)));
      const pick = same[0];
      pick.used = true;
      return {day, run:pick, status:'DONE', bikes};
    }
    return {day, run:null, status:null, bikes};
  });
  // Pass 2: Match any remaining runs (including runs done on a rest day like Sat->Sun) to unmatched workouts with similar mileage
  matched.forEach(m => {
    if (m.run || !m.day.mi || m.day.kind === 'rest') return;
    const cand = wkRuns.filter(r => !r.used && Math.abs(r.mi - m.day.mi) <= Math.max(2.5, m.day.mi * 0.35));
    if (cand.length) {
      cand.sort((a,b) => Math.abs(a.mi - m.day.mi) - Math.abs(b.mi - m.day.mi));
      cand[0].used = true;
      m.run = cand[0];
      m.status = 'MOVED';
    }
  });
  // Pass 3: Any leftover run on a rest day that didn't fulfill a moved workout shows as EXTRA
  matched.forEach(m => {
    if (m.run || m.day.kind !== 'rest') return;
    const same = wkRuns.filter(r => !r.used && r.date === m.day.date);
    if (same.length) {
      same[0].used = true;
      m.run = same[0];
      m.status = 'EXTRA';
    }
  });
  const planMi = wk.days.reduce((a,d) => a + (d.mi || 0), 0);
  const doneMi = wkRuns.reduce((a,r) => a + r.mi, 0);
  const isKeyDay = d => d.kind === 'quality' || d.kind === 'key' || d.kind === 'long' || d.kind === 'race';
  const qualMi = wk.days.filter(isKeyDay).reduce((a,d) => a + (d.mi || 0), 0);
  const keyDays = wk.days.filter(isKeyDay);
  return {matched, planMi, doneMi, qualMi, keyDays, start, end};
}

// ── Top Bar & Live Local Calendar Date ──
const localIso = (() => {
  const n = new Date();
  return `${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}-${String(n.getDate()).padStart(2,'0')}`;
})();
// Use the user's real local calendar day (fallback to D.asof if clock is far off)
const TODAY_ISO = localIso >= D.asof ? localIso : D.asof;

$('#sync-txt').textContent = `COROS · ${fmtMD(D.asof)}`;
const dLeft = daysBetween(TODAY_ISO, RACE_DATE);
$('#top-cd').textContent = `${dLeft}d · Feb 21`;

const weekTitle = w => ['Back to running','Building endurance','Controlled speed','A lighter week','Race pace practice','Sustained speed','Race rehearsal','Holding race pace','Easing back','Staying sharp','Race week'][w.n-1] || w.name;
const allWeeks = (D.weeks || []).map(w => ({w, m: matchWeek(w)}));
let curIdx = allWeeks.findIndex(x => TODAY_ISO >= x.m.start && TODAY_ISO <= x.m.end);
if (curIdx === -1) curIdx = TODAY_ISO < allWeeks[0].m.start ? 0 : allWeeks.length - 1;
const curWk = allWeeks[curIdx];
// The plan follows the local calendar. Only recorded data uses the last sync date.
const upcomingRuns = allWeeks.flatMap(({m})=>m.matched)
  .filter(x=>!x.run && x.day.date>=TODAY_ISO && x.day.kind!=='rest').map(x=>x.day);

// ── Render Tab 1: Weekly Summary ──
// Keep values and their units together as the target line wraps.
function cueLine(value) {
  return esc(value).replace(/ (bpm|mi|g|sec|min|km)\b/g, '\u00a0$1');
}

function renderSummary() {
  const {w, m} = curWk;
  const isPre = TODAY_ISO < m.start;
  $('#sum-phase').textContent = isPre ? `Starts ${fmtMD(m.start)} · ${w.phase}` : `Week ${w.n} of ${allWeeks.length} · ${w.phase}`;
  $('#sum-dates').textContent = `${fmtMD(m.start)}–${m.start.slice(0,7)===m.end.slice(0,7)?Number(m.end.slice(-2)):fmtMD(m.end)}`;
  $('#sum-title').textContent = weekTitle(w);
  $('#week-ring').innerHTML = mileageRing(m.doneMi,m.planMi,'weeks');
  $('#sum-miles').innerHTML = `${m.doneMi.toFixed(1)}<span class="of"> / ${Number(m.planMi.toFixed(1))} mi</span>`;
  $('#sum-sub').textContent = isPre ? 'Starts Monday' : m.doneMi < m.planMi ? (m.planMi-m.doneMi).toFixed(1)+' mi left' : 'Goal reached';

  const dailyPeak=Math.max(1,...m.matched.map(x=>x.run?.mi ?? x.day.mi ?? 0));
  $('#sum-strip').innerHTML = m.matched.map(x => {
    const isK = x.day.kind === 'quality' || x.day.kind === 'key' || x.day.kind === 'long' || x.day.kind === 'race';
    const isToday = x.day.date === TODAY_ISO;
    const cls = [
      x.run ? 'done' : '',
      isToday ? 'today' : '',
      isK ? 'key' : '',
      x.day.kind === 'rest' ? 'rest' : ''
    ].filter(Boolean).join(' ');
    const miTxt = x.run ? `${x.run.mi.toFixed(1)}` : (x.day.mi ? `${x.day.mi}` : 'Rest');
    const miles=x.run?.mi ?? x.day.mi ?? 0;
    return `<div class="ds-pill ${cls}" aria-label="${fmtDOW(x.day.date)} · ${miles?miTxt+' miles '+(x.run?'logged':'planned'):'Rest'}">
      <span class="ds-dow">${fmtDOW(x.day.date)}</span><span class="day-plot" aria-hidden="true">${miles?`<i style="height:${100*miles/dailyPeak}%"></i>`:''}</span><span class="ds-mi num">${miTxt}</span><span class="ds-dot"></span></div>`;
  }).join('');

  const nights = (D.sleep || []).filter(s => s.date <= D.asof).reverse();
  const lastSleep = nights.find(s => s.score > 0);
  const overnight = nights.find(s => s.hrAvg > 0);
  const recovery = D.fitness.recovery;
  const nextDay = upcomingRuns[0];
  const nAnchor = m.keyDays.length;
  const doneKeys = m.matched.filter(x=>x.run && m.keyDays.includes(x.day)).length;


  $('#sum-metrics').innerHTML = `
    <div class="m-tile">
      <div class="m-k"><svg class="ic" aria-hidden="true"><use href="#i-fuel"/></svg>${recovery != null ? 'Recovery' : 'Heart rate'}</div>
      <div class="m-v num">${recovery != null ? esc(recovery) + '%' : overnight ? `${overnight.hrAvg} <span class="unit">bpm</span>` : '—'}</div>
      <div class="m-s">${recovery != null ? esc(D.fitness.recLevel || 'COROS') : overnight ? `Asleep · ${fmtMD(overnight.date)}` : 'No reading'}</div>
    </div>
    <div class="m-tile">
      <div class="m-k"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 16A10 10 0 0 1 8 3 10 10 0 1 0 20 16Z"/></svg>Sleep</div>
      <div class="m-v num">${lastSleep ? lastSleep.score : '—'}<span class="unit"> /100</span></div>
      <div class="m-s num">${lastSleep ? `${fmtHM(lastSleep.mins)} · ${fmtMD(lastSleep.date)}` : 'No reading'}</div>
    </div>
    <div class="m-tile">
      <div class="m-k"><svg class="ic" aria-hidden="true"><use href="#i-bolt"/></svg>Key runs</div>
      <div class="m-v num">${Number(m.qualMi.toFixed(1))} <span class="unit">mi</span></div>
      <div class="m-s">${nAnchor ? 'Planned miles':'None planned'}</div>
    </div>
    `;
  const keys=m.matched.filter(x=>m.keyDays.includes(x.day));
  const nextIsKey=keys.some(x=>x.day===nextDay);
  const next=nextDay && !nextIsKey ? allWeeks.flatMap(a=>a.m.matched).find(x=>x.day===nextDay) : null;
  const focus=$('#sum-gain');
  const items=next?[next,...keys]:keys;
  function target(x) {
    const {day,run}=x;
    const {name,cue,blocks,rows}=workoutPlan(day);
    const logged=!!run, up=day===nextDay;
    const status=logged?'Logged':up?(day.date===TODAY_ISO?'Today':'Next'):day.date<TODAY_ISO?'No log':'Planned';
    const limit=rows.find(r=>['Fast miles','Heart rate'].includes(r.label))?.value;
    const carbs=rows.find(r=>r.label==='Carbs')?.value;
    const pace=limit?cue.split(' · ').filter(c=>!c.endsWith(' jog')).join(' · '):cue;
    const targets=[pace,limit&&!cue.includes(limit)?limit:''].filter(Boolean);
    const profile=blocks.length?`<span class="run-profile" aria-hidden="true">${blocks.map(c=>`<i class="${c}"></i>`).join('')}</span>`:'';
    return `<div class="focus-item ${logged?'logged':up?'upcoming':''}">
      <button class="focus-row" aria-expanded="false" type="button" data-focus="${items.indexOf(x)}">
        <span class="focus-date">${fmtDOW(day.date)}<small>${status}</small></span>
        <span class="focus-work"><strong>${esc(name)}</strong><span>${logged?'Target ':''}${cueLine(targets.join(' · '))}</span>${carbs?`<span>Carbs · ${cueLine(carbs)}</span>`:''}</span>
        <span class="focus-total">${day.mi} <small>mi</small>${profile}</span>
        <svg class="ic wk-caret" aria-hidden="true"><use href="#i-caret"/></svg>
      </button>
      <div class="focus-more day-splits" hidden></div>
    </div>`;
  }
  focus.innerHTML=`${next?`<section><h3>Next workout<small>${fmtMD(nextDay.date)}</small></h3>${target(next)}</section>`:''}
    <section><h3>This week’s focus<small>${doneKeys} of ${nAnchor} logged</small></h3>
    ${keys.map(target).join('')}
    ${w.n===11?'<div class="focus-note">Thu–Sat · Carb loading · 8–10 g/kg daily</div>':''}
    </section>`;
  focus.onclick=e=>{
    const btn=e.target.closest('[data-focus]');
    if(!btn) return;
    const more=btn.parentElement.querySelector('.focus-more');
    if(!more.childElementCount){
      const x=items[Number(btn.dataset.focus)], r=x.run;
      more.innerHTML=(r?`<div class="focus-note">Logged ${fmtMD(r.date)} · ${r.mi.toFixed(2)} mi · ${fmtPace(r.pace)}/mi${r.hr?' · '+r.hr+' bpm':''}</div>`:'')+dayDetails(x);
      labelTables(more);
    }
    dashboardUI.fold(btn,more);
  };
}

// ── TikTok Weekly Summary Copy ──
function buildTikTokCaption(wk, m) {
  const lines = [`Week ${wk.n} — ${m.doneMi > 0 ? m.doneMi.toFixed(1) : Number(m.planMi.toFixed(1))} miles`];
  m.matched.forEach(x => {
    const dow = TIKTOK_DAYS[pDate(x.day.date).getDay()];
    let desc = '';
    if (x.run) {
      desc = `${x.run.mi.toFixed(1)} mi @ ${fmtPace(x.run.pace)}/mi`;
    } else if (x.day.kind === 'rest') {
      desc = 'Rest';
    } else {
      desc = x.day.title.replace(/\bmedium-long\b/gi, '').replace(/\s{2,}/g, ' ').trim();
    }
    if (x.bikes.length) {
      const bMin = x.bikes.reduce((a,b) => a + b.mins, 0);
      desc += bMin >= 55 && bMin <= 65 ? ' + 1 hr Z1 bike' : ` + ${bMin} min Z1 bike`;
    }
    lines.push(`${dow}: ${desc}`);
  });
  return lines.join('\n');
}

// Keep collapsed weeks and unopened lap tables out of the initial document.
// Build each branch once, while it is hidden, before measuring its spring.
function renderLaps(splits) {
  return `<table class="split-tbl num">
    <thead><tr><th>Lap</th><th class="r">Miles</th><th class="r">Pace</th><th class="r">Flat pace</th><th class="r">Bpm</th><th class="r">Up/down (ft)</th></tr></thead>
    <tbody>${splits.map((s, si) => `<tr><td>${si+1}</td><td class="r">${s[0]}</td><td class="r">${fmtPace(s[1])}</td><td class="r">${fmtPace(s[7])}</td><td class="r">${s[2]||'—'}</td><td class="r">+${s[5]}/-${s[6]}</td></tr>`).join('')}</tbody>
  </table>`;
}

// Short, scannable prescriptions for this plan. Use the detailed target
// when the title rounds a pace. Keep actual COROS values separate.
function workoutPlan(day) {
  const {title,detail:t='',kind,mi} = day;
  const rows = [];
  const add = (label,value,level='') => rows.push({label,value,level});
  const hr = t.match(/HR (<= )?(\d+(?:–\d+)?)/);
  const limit = hr ? (hr[1] ? hr[2]+' bpm max' : hr[2]+' bpm') : '';
  const repeats = t.match(/([\d.]+) mi WU, (\d+) × ([\d.]+ (?:mi|km|min)) @ ([\d:–]+) \((\d+ min) jog @ ([\d:]+)\), ([\d.]+) mi CD/);
  const burst = t.match(/(\d+) [×x] (\d+(?:–\d+)?)s/);
  const hills = title.includes('hill sprints');
  const strides = title.includes('strides');
  const recovery = title.includes('recovery');
  const bike = t.match(/(\d+(?:–\d+)?) min (?:easy )?Z1/);
  const fuel = t.match(/(80(?:–90)?) g\/h/);
  let name, cue, blocks = [];
  const intervals = n => Array.from({length:2*n-1},(_,i)=>i%2?'jog':'fast');
  if (repeats) {
    const [,warm,n,amount,pace,jog,slow,cool] = repeats;
    name = n+' × '+amount;
    cue = pace+'/mi · '+jog+' jog';
    blocks = intervals(+n);
    add('Warm up',+warm+' mi');
    add('Run',name+' at '+pace+'/mi','fast');
    add('Between repeats',jog+' jog at '+slow+'/mi','jog');
    add('Cool down',+cool+' mi');
    if (limit) add('Heart rate',limit);
    if (t.includes('flattest')) add('Route','Use the flattest stretch');
    if (t.includes('arrive fresh')) add('Effort','Stay fresh for Saturday');
    if (t.includes('Pure speed')) add('Effort','Fast but relaxed');
    if (t.includes('Smooth rhythm')) add('Effort','Smooth and steady');
  } else if (t.startsWith('Indoor treadmill SWAP') && t.includes('6 × 5m @ 6%')) {
    name='6 × 5 min'; cue='6% incline · 90 sec jog'; blocks=intervals(6);
    add('Warm up','10 min at 1–2%, then 5 min easy at 8%');
    add('Treadmill','6 × 5 min at 6% incline','fast');
    add('Speed (mph)','7.3 · 7.4 · 7.5 · 7.5 · 7.6 · 7.6');
    add('Between repeats','90 sec easy jog at 6%','jog');
    add('Cool down','12 min at 1%');
    add('Effort','Smooth breathing, no heart rate limit');
  } else if (kind==='race' && t.includes('Ojai')) {
    name='Ventura Marathon'; cue='Goal '+t.match(/Goal ([\d:–]+)/)?.[1];
    add('Miles 1–9','6:28–6:33/mi · 164 bpm max','fast');
    add('Mile 8 climb','Ease to 6:35–6:42/mi');
    add('Miles 9–21','6:17–6:22/mi · 166 bpm max','fast');
    add('Bike path','180+ steps per minute');
    add('Miles 21–26.2','6:19–6:25/mi along the coast','fast');
  } else if (kind==='long' && title.includes('@')) {
    const pace = title.match(/@ ([\d:–]+(?: → [\d:]+)?)/)?.[1];
    const finish = title.match(/last (\d+) @/);
    const warm = t.match(/(\d+) (?:mi (?:rolling )?)?easy/);
    const last = t.match(/, (\d+) easy\./);
    const fast = title.match(/· (\d+) @/);
    const pair = t.match(/(\d+) @ ([\d:]+) \(HR <= (\d+)\), (\d+) inbound @ ([\d:]+) \(HR <= (\d+)\)/);
    const steady = t.match(/(\d+) mi float @ ([\d:]+)/);
    const sets = title.match(/(\d+) × \(?(\d+)/);
    if (warm) add('Start',warm[1]+' mi easy'+(t.includes('rolling')?' on rolling hills':''));
    if (finish) {
      name='Fast finish';cue='Last '+finish[1]+' mi · '+pace;
      add('Last '+finish[1]+' mi','Build from '+pace.replace(' → ',' to ')+'/mi','fast');
      blocks=['easy','easy','build','fast'];
    } else if (pair) {
      name='Race rehearsal';cue=pair[1]+' mi at '+pair[2]+' → '+pair[4]+' mi at '+pair[5];
      add('Out · '+pair[1]+' mi',pair[2]+'/mi · '+pair[3]+' bpm max','fast');
      add('Back · '+pair[4]+' mi',pair[5]+'/mi · '+pair[6]+' bpm max','fast');
      blocks=['easy','build','fast','easy'];
    } else if (sets && steady) {
      name='Long run · '+sets[1]+' × '+sets[2]+' mi';cue=pace+'/mi';
      add('Race pace',sets[1]+' × '+sets[2]+' mi at '+pace+'/mi','fast');
      const each=title.includes('× (');
      add(each?'After each':'Between sets',steady[1]+' mi at '+steady[2]+'/mi','jog');
      blocks=['easy',...intervals(+sets[1]),...(each?['jog']:[]),'easy'];
    } else if (fast) {
      name='Long run';cue=fast[1]+' mi at '+pace+'/mi';
      add('Race pace',cue,'fast');
      if (t.includes('negative split')) add('Return','Run the second half faster');
      blocks=['easy','fast','easy'];
    }
    if (last) add('Finish',last[1]+' mi easy');
    if (!pair && limit) add('Fast miles',limit);
    if (t.startsWith('Oceanside')) add('Route','Oceanside Bike Path');
    if (t.startsWith('Carlsbad')) add('Route','Carlsbad South Coast');
    if (t.includes('6:30 AM')) add('Start',t.includes('breakfast')?'3:45 am breakfast · 6:30 am run':'6:30 am');
    if (t.includes('dress rehearsal')) add('Practice','Rehearse your race routine');
  } else if (kind==='rest') {
    name=title.includes('travel')?'Travel to Ventura':'Rest day';
    cue=title.includes('travel')?'Rest · electrolytes':'';
    if (cue) add('Travel','Stay off your feet and hydrate with electrolytes');
  } else if (['long','ml','easy'].includes(kind)) {
    name = hills?'Easy + hills':strides?(title.includes('shakeout')?'Shakeout + strides':'Easy + strides'):
      recovery?'Recovery + bike':kind==='long'?'Easy long run':title.includes('medium-long')?'Medium-long run':'Easy run';
    const speed = burst ? burst[1]+' × '+burst[2]+' sec' : '';
    cue=[speed,limit || (strides?'Relaxed pickups':'')].filter(Boolean).join(' · ');
    add('Run',mi+' mi '+(recovery?'very easy':'easy'));
    if (limit) add('Heart rate',limit);
    if (hills) add('Steep hill',speed+' sprints'+(t.includes('90s')?' · walk 90 sec between':''));
    if (strides) add('Strides',(speed ? speed+' · ':'')+'Short, relaxed bursts');
    if (t.includes('0.55')) add('When','With 0.55 mi left');
    if (t.includes('> 142')) add('Skip strides','If easy running is above 142 bpm');
    if (title.includes('shakeout')) add('Routine','2 mi easy before strides · early dinner and sleep');
    if (t.includes('No hill')) add('Skip hills','Save your legs for Saturday');
    if (t.includes('Carlsbad')) add('Route','Carlsbad or Oceanside');
    if (bike) add(t.includes('Optional')?'Optional bike':'Easy bike',bike[1]+' min · zone 1'+(t.includes('< 130')?' · under 130 bpm':''));
    if (t.includes('30–60g')) add('Carbs','30–60 g');
    if (t.includes('carb-load')) {cue='Start carb loading';add('Carbs','8–10 g per kg of body weight daily');}
    if (t.includes('Skip Thu')) add('Strength','Skip today');
  }
  if (fuel) add('Carbs',fuel[1]+' g per hour');
  const evening=t.split('PM: ')[1];
  if (evening) add('Evening',planEnglish(evening).replace(/\.$/,''));
  if (!name) return {name:planEnglish(title),cue:'',rows:[{label:'Plan',value:planEnglish(t)}],blocks:[]};
  return {name,cue,rows,blocks};
}

function dayDetails(x) {
  const {rows} = workoutPlan(x.day);
  const laps = x.run?.splits;
  return `<div class="run-plan"><h4>${x.run?'Planned workout':'Workout steps'}${x.run&&x.day.mi?' · '+x.day.mi+' mi':''}</h4>
    <dl>${rows.map(({label,value,level})=>`<div class="${level||''}"><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>
    ${laps?.length?`<h4>Recorded laps · ${fmtMD(x.run.date)}</h4>`:''}</div>${laps?.length?renderLaps(laps):''}`;
}

function weekBody(idx) {
  const {w,m} = allWeeks[idx];
  const daysHtml = m.matched.map((x,day) => {
    const r=x.run, d=x.day;
    const {name,cue,rows,blocks}=workoutPlan(d);
    const key=['quality','key','long','race'].includes(d.kind);
    const hasSplits=!!r?.splits?.length;
    const expandable=hasSplits || rows.some(row=>!['Run','Heart rate'].includes(row.label)) || !!r;
    const miles=r?r.mi.toFixed(2):d.mi;
    const status=x.status==='MOVED'?'Moved to '+fmtMD(r.date):x.status==='EXTRA'?'Extra run':'';
    const bike=x.bikes.reduce((a,b)=>a+b.mins,0);
    const sub=r?[fmtPace(r.pace)+'/mi',r.hr?r.hr+' bpm':'',status,bike?bike+' min bike':''].filter(Boolean).join(' · '):[cue,bike?bike+' min bike logged':''].filter(Boolean).join(' · ');
    return `<div class="day-row ${r?'is-done':key?'is-key':''} ${d.date===TODAY_ISO?'run-today':''}">
      <button type="button" class="day-btn" ${expandable?`data-run-toggle aria-expanded="false" ${hasSplits?'data-split-toggle="1"':''}`:'disabled'}>
        <span class="day-date">${fmtDOW(d.date)}<small>${fmtMD(d.date)}</small></span>
        <span class="day-main"><span class="day-title">${r?'<svg class="ic" aria-label="Completed"><use href="#i-check"/></svg>':''}${esc(name)}</span>
          ${sub?`<span class="day-detail">${cueLine(sub)}</span>`:''}
          ${blocks.length&&!r?`<span class="run-profile" aria-hidden="true">${blocks.map(type=>`<i class="${type}"></i>`).join('')}</span>`:''}
        </span>
        <span class="day-mi num">${miles?miles+' <small>mi</small>':''}</span>
        ${expandable?'<svg class="ic wk-caret" aria-hidden="true"><use href="#i-caret"/></svg>':''}
      </button>
      ${expandable?`<div class="day-splits" hidden data-day="${day}"></div>`:''}
    </div>`;
  }).join('');
  return `<div class="day-list">${daysHtml}</div>
    <button class="week-purpose" type="button" data-purpose aria-expanded="false">Week focus<svg class="ic wk-caret" aria-hidden="true"><use href="#i-caret"/></svg></button>
    <div class="week-why" hidden>${w.note?`<strong>${cleanCopy(w.note)}</strong>`:''}
      <ul>${weekFocus(w).replace(/\. (?=[A-Z])/g,'.\n').split('\n').map(sentence=>`<li>${esc(sentence)}</li>`).join('')}</ul></div>
    <button class="copy-btn" type="button" data-copy-wk="${idx}">Copy TikTok summary</button>`;
}


function renderWeekCard(item, idx, startOpen) {
  const {w, m} = item;
  const isCur = idx === curIdx;
  const isPast = m.end < TODAY_ISO;
  const badge = isCur ? '<span class="pill pill-now">Current</span>' : isPast ? '<span class="pill pill-done">Completed</span>' : `<span class="pill">${esc(w.phase)}</span>`;
  return `
    <article class="wk-card ${isCur ? 'is-cur' : ''} ${startOpen ? 'open' : ''}">
      <button class="wk-hd" type="button" data-wk-toggle="${w.n}" aria-expanded="${startOpen}">
        <div>
          <div class="wk-hd-top"><span class="wk-name">Week ${w.n} · ${esc(weekTitle(w))}</span></div>
          <div class="wk-sub">${badge}<span>${fmtMD(m.start)} – ${fmtMD(m.end)}</span></div>
        </div>
        <div class="wk-mi num">${m.doneMi > 0 ? `${m.doneMi.toFixed(1)} / ` : ''}${Number(m.planMi.toFixed(1))} mi<small>${Number(m.qualMi.toFixed(1))} mi in key runs</small></div>
        <svg class="ic wk-caret" aria-hidden="true"><use href="#i-caret"/></svg>
      </button>
      <div class="wk-body" data-index="${idx}" ${startOpen ? '' : 'hidden'}>
        ${startOpen ? weekBody(idx) : ''}
      </div>
    </article>`;
}

function renderWeeks() {
  const past = [], active = [];
  allWeeks.forEach((item, idx) => {
    if (item.m.end < TODAY_ISO && idx !== curIdx) past.push({item, idx});
    else active.push({item, idx});
  });
  const totPlan = allWeeks.reduce((a,x) => a + x.m.planMi, 0);
  $('#sched-meta').textContent = `${totPlan.toFixed(0)} mi including race · Auto-matched`;
  if (past.length) {
    $('#completed-wrap').hidden = false;
    $('#completed-label').textContent = `Completed weeks (${past.length})`;
    $('#completed-list').innerHTML = past.map(p => renderWeekCard(p.item, p.idx, false)).join('');
  }
  $('#active-list').innerHTML = active.map(a => renderWeekCard(a.item, a.idx, a.idx === curIdx)).join('');

  $('#completed-btn').addEventListener('click', e => {
    dashboardUI.fold(e.currentTarget, $('#completed-list'));
  });
  $('#tab-weeks').addEventListener('click', e => {
    const wkBtn = e.target.closest('[data-wk-toggle]');
    if (wkBtn) {
      const body = wkBtn.closest('.wk-card').querySelector('.wk-body');
      if (!body.childElementCount) body.innerHTML = weekBody(Number(body.dataset.index));
      dashboardUI.fold(wkBtn,body);
      return;
    }
    const purpose = e.target.closest('[data-purpose]');
    if (purpose) {
      dashboardUI.fold(purpose,purpose.closest('.wk-body').querySelector('.week-why'));
      return;
    }
    const spBtn = e.target.closest('[data-run-toggle]');
    if (spBtn) {
      const sp = spBtn.closest('.day-row').querySelector('.day-splits');
      if (!sp) return;
      if (!sp.childElementCount) {
        const week = allWeeks[Number(sp.closest('.wk-body').dataset.index)];
        sp.innerHTML = dayDetails(week.m.matched[Number(sp.dataset.day)]);
        labelTables(sp);
      }
      dashboardUI.fold(spBtn,sp);
      return;
    }
    const cpBtn = e.target.closest('[data-copy-wk]');
    if (cpBtn) {
      const {w, m} = allWeeks[Number(cpBtn.dataset.copyWk)];
      navigator.clipboard?.writeText(buildTikTokCaption(w, m)).catch(() => {});
      cpBtn.textContent = 'Copied ✓';
      cpBtn.classList.add('copied');
      setTimeout(() => { cpBtn.textContent = 'Copy TikTok summary'; cpBtn.classList.remove('copied'); }, 1800);
    }
  });
}

// ── Reusable Touch-Scrub Helper ──
const selectedPoints = new Map();
function attachScrub(svg, xs, onIdx) {
  let selected = selectedPoints.get(svg.id);
  if (selected != null && selected < xs.length) onIdx(selected);
  dashboardUI.inspect(svg, e => {
    const rect = svg.getBoundingClientRect();
    const vb = svg.viewBox.baseVal;
    const px = ((e.clientX - rect.left) / rect.width) * vb.width;
    let best = 0, dist = Infinity;
    for (let i = 0; i < xs.length; i++) {
      const d = Math.abs(xs[i] - px);
      if (d < dist) { dist = d; best = i; }
    }
    if (selected === best) return;
    selected = best;
    selectedPoints.set(svg.id,best);
    onIdx(best);
  });
}

// ── Render Tab 2: Progress ──
function renderProgress() {
  const easyRuns = (D.runs || []).filter(r => r.mi >= 3.5 && r.hr >= 125 && r.hr <= 152 && r.gap >= 390 && r.gap <= 600);
  const lastLong = (D.runs || []).slice().reverse().find(r => r.date <= D.asof && r.mi >= 12);
  const lastLoad = (D.load || []).slice().reverse().find(a =>
    a[0] <= D.asof && a[4] !== 'Bridged' && Number.isFinite(a[3]));
  const loadLabel = lastLoad ? `${fmtMD(lastLoad[0])} · ${lastLoad[3].toFixed(2)}×` : 'No recorded ratio';

  const mpEfforts = [];
  (D.runs || []).forEach(r => {
    if (!r.splits || r.splits.length < 3) return;
    let cur = [];
    const flush = () => {
      const dist = cur.reduce((a,s) => a + s[0], 0);
      if (dist >= 2.8) {
        const pace = Math.round(cur.reduce((a,s) => a + s[7] * s[0], 0) / dist);
        const hr = Math.round(cur.reduce((a,s) => a + s[2] * s[0], 0) / dist);
        if (hr >= 135) mpEfforts.push({date:r.date, mi:dist, pace, hr});
      }
      cur = [];
    };
    r.splits.forEach(s => {
      if (s[0] >= 0.4 && s[7] <= 405) cur.push(s);
      else flush();
    });
    flush();
  });

  const under166 = mpEfforts.filter(x => x.hr <= 166);
  const thrMi = kmPaceToMi(D.fitness.thr);
  const matched = trainingAnalysis().easy;
  const {delta,points,n}=matched;
  const direction=delta>0?'slower':delta<0?'faster':'unchanged';
  const scale=Math.max(1,...points.map(p=>Math.abs(p.delta)));
  const matches=points.filter(p=>Math.sign(p.delta)===Math.sign(delta)).length;
  $('#prog-sub').innerHTML=`
    <div class="prog-line"><h2>Easy pace at the same heart rate</h2>
      <div class="prog-lead num">${delta==null?'More runs needed':delta===0?'Holding steady':`${Math.abs(delta)} <span>sec/mi ${direction}</span>`}</div>
      <div class="prog-caption">Last 4 weeks vs. previous 4</div>
    </div>
    ${delta==null?`<div class="prog-caption">${n} of 5 pairs</div>`:`<div class="prog-mini">
      <div class="prog-bars" aria-hidden="true">${points.map(p=>`<i class="${p.delta<0?'faster':p.delta>0?'slower':'steady'}" style="height:${Math.max(4,48*Math.abs(p.delta)/scale)}%"></i>`).join('')}</div>
      <div class="prog-caption">${matches} of ${n} ${direction}</div>
    </div>`}
    <button type="button" class="prog-info" aria-expanded="false">How the runs compare <svg class="ic wk-caret" aria-hidden="true"><use href="#i-caret"/></svg></button>
    <div class="prog-detail" hidden>${delta==null?esc(matched.summary):`Each bar pairs two runs at the same heart rate. Above the line is faster, below is slower. The headline is the middle change in pace after adjusting for hills. See all ${n} pairs in Pulse.`}</div>`;
  const line=s=>s?`<span>${s}</span>`:'';
  $('#read-grid').innerHTML = `
    <div class="read-tile">
      <div class="read-k">${D.fitness.mar ? 'COROS marathon estimate' : 'Last long run'}</div>
      <div class="read-v num">${D.fitness.mar ? esc(D.fitness.mar) : lastLong ? `${lastLong.mi.toFixed(2)} <small>mi</small>` : '—'}</div>
      <div class="read-s num">${D.fitness.mar
        ? line(D.fitness.thr && `Threshold ${thrMi}/mi`)+line(D.fitness.vo2 && `VO2max ${esc(D.fitness.vo2)}`)
        : lastLong ? line(fmtMD(lastLong.date))+line([lastLong.pace && `${fmtPace(lastLong.pace)}/mi`, lastLong.hr && `${lastLong.hr}&nbsp;bpm`].filter(Boolean).join(' · ')) : 'No runs of 12 mi or more'}</div>
    </div>
    <div class="read-tile">
      <div class="read-k">Training load</div>
      <div class="read-v num">${lastLoad ? `${lastLoad[1]} <small>/ ${lastLoad[2]}</small>` : '—'}</div>
      <div class="read-s">${line('7 days / 6 weeks')+line(esc(loadLabel))+line(esc(lastLoad?.[4] || ''))}</div>
    </div>
    <div class="read-tile rehearsal">
      <div><div class="read-k">Jan 23 practice</div>
      <div class="read-v num">14 mi <small>at 6:24/mi</small></div></div>
      <div class="read-s"><span>7 mi at 6:27 → 7 mi at 6:21</span><span>166 bpm max</span></div>
    </div>`;
  $('#tab-progress').addEventListener('click',e=>{
    const button=e.target.closest('.prog-info');
    if(button) dashboardUI.fold(button,button.parentElement.querySelector('.prog-detail'));
  });

  // Sleep and recovery over the last 30 nights
  const sl = (D.sleep || []).filter(s => s.score > 0).slice(-30);
  if (sl.length >= 2) {
    const avgScore = Math.round(sl.reduce((a,s) => a + s.score, 0) / sl.length);
    const avgMins = Math.round(sl.reduce((a,s) => a + s.mins, 0) / sl.length);
    const hrDays = sl.filter(s => s.hrAvg > 0);
    const avgHR = hrDays.length ? Math.round(hrDays.reduce((a,s) => a + s.hrAvg, 0) / hrDays.length) : 0;
    const lastHrv = (D.hrv || []).slice().reverse().find(a => a[0] <= D.asof && a[1] > 0);
    $('#sleep-row').innerHTML = `
      <div class="sl-tile"><div class="sl-k">Avg score</div><div class="sl-v num">${avgScore}</div></div>
      <div class="sl-tile"><div class="sl-k">Avg sleep</div><div class="sl-v num">${fmtHM(avgMins)}</div></div>
      <div class="sl-tile"><div class="sl-k">Sleeping pulse</div><div class="sl-v num">${avgHR ? avgHR+' bpm':'—'}</div></div>
      <div class="sl-tile"><div class="sl-k">Heart rate variability${lastHrv ? ` · ${fmtMD(lastHrv[0])}` : ''}</div><div class="sl-v num">${lastHrv ? `${lastHrv[1]} ms` : '—'}</div></div>`;
    const vEl = $('#rec-verdict');
    vEl.textContent = `${sl.length} nights · through ${fmtMD(sl[sl.length-1].date)}`;
    vEl.className = 'pill';
  }

  // Training block comparison
  const blks = D.blocks || [];
  if (blks.length) {
    $('#blk-cards').innerHTML = blks.map(b => {
      const pCls = b.isCurrent ? 'pill-now' : b.outcome.includes('DNS') ? 'pill-warn' : 'pill-done';
      return `
        <div class="blk-card ${b.isCurrent ? 'is-cur' : ''}">
          <div class="blk-hd"><span class="blk-nm">${esc(b.name)}</span><span class="pill ${pCls}">${esc(b.outcome.replace('DNS','Did not start'))}</span></div>
          <div class="blk-dt">${fmtMD(b.start)} – ${fmtMD(b.end)} · ${b.weeks} weeks</div>
          <button type="button" class="prog-info" aria-expanded="false">Training approach <svg class="ic wk-caret" aria-hidden="true"><use href="#i-caret"/></svg></button>
          <p class="blk-ap prog-detail" hidden>${esc(planEnglish(b.approach))}</p>
        </div>`;
    }).join('');

    const fmtVal = (b, fn) => b.runs > 0 ? fn(b) : (b.isCurrent ? 'Starts Dec 7' : '—');
    const rows = [
      ['Total miles', b => b.isCurrent ? `${b.totalMi.toFixed(0)}<small>of ${b.plannedMi.toFixed(0)} before race</small>` : `${b.totalMi.toFixed(0)} mi`],
      ['Avg miles / week', b => b.isCurrent && !b.runs ? `0.0<small>50.1 plan</small>` : `${b.avgWkMi.toFixed(1)} mi`],
      ['Time running', b => b.runs ? `${b.totalHrs.toFixed(1)} hrs<small>${b.avgWkHrs.toFixed(1)} h/wk</small>` : '—'],
      ['Easy pace on flat ground', b => b.avgEasyPace ? `${fmtPace(b.avgEasyPace)}/mi<small>${b.avgEasyHr} bpm avg</small>` : '—'],
      ['Heartbeats / mile<small>At the same pace, lower means less effort</small>', b => b.beatsPerMi ? `${b.beatsPerMi.toLocaleString()}` : '—'],
      ['Avg long run (13+ mi)', b => b.longCount ? `${b.avgLongMi.toFixed(1)} mi<small>${b.longCount} long run${b.longCount===1?'':'s'}</small>` : '—'],
      ['Race-pace miles per long run', b => b.longCount ? `${b.avgLrMp.toFixed(1)} mi` : '—'],
      ['Race-pace miles in all long runs', b => b.isCurrent ? `${b.lrMpTotal.toFixed(1)}<small>of ${b.plannedLrMp.toFixed(0)} planned</small>` : `${b.lrMpTotal.toFixed(1)} mi`]
    ];
    // Compare like units within each metric. Pace stays as a time, not a length.
    const quantities=['totalMi','avgWkMi','totalHrs',null,null,'avgLongMi','avgLrMp','lrMpTotal'];
    const scales=quantities.map(k=>k?Math.max(0,...blks.map(b=>b[k]||0)):0);
    function compareCell(b,i,fn) {
      const value=b[quantities[i]];
      const show=scales[i]>0 && Number.isFinite(value) && (i!==5&&i!==6 || b.longCount);
      const track=show?`<span class="block-track" aria-hidden="true"><i style="width:${100*value/scales[i]}%"></i></span>`:'';
      return `<td class="${b.isCurrent?'cur-col':''}">${track}${fn(b)}</td>`;
    }
    $('#blk-tbl').innerHTML = `
      <thead><tr><th>Metric</th>${blks.map(b => `<th${b.isCurrent?' style="color:var(--accent-hi)"':''}>${esc(b.name)}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(([lbl, fn],i) => `<tr><td>${lbl}</td>${blks.map(b => compareCell(b,i,fn)).join('')}</tr>`).join('')}</tbody>`;
    labelTables($('#tab-progress'));
  }

  const series = {easyRuns, mpEfforts, under166, loadLabel, sl};
  sizeChart('#ef-wrap',620,width => drawProgressCharts(width,series));
}

function drawProgressCharts(chartWidth,{easyRuns,mpEfforts,under166,loadLabel,sl}) {
  // 1) Easy-run hill-adjusted pace
  if (easyRuns.length >= 2) {
    const W = chartWidth, H = W < 470 ? 148 : 190, L = 48, R = 26, T = 14, B = 28;
    const t0 = pDate(easyRuns[0].date).getTime(), t1 = pDate(easyRuns[easyRuns.length-1].date).getTime();
    const paces = easyRuns.map(r => r.gap);
    const pMin = Math.floor((Math.min(...paces) - 10)/15)*15, pMax = Math.ceil((Math.max(...paces) + 10)/15)*15;
    const x = d => L + ((pDate(d).getTime() - t0) / Math.max(1, t1 - t0)) * (W - L - R);
    const y = p => T + ((p - pMin) / Math.max(1, pMax - pMin)) * (H - T - B);
    const roll = easyRuns.map((_, i) => {
      const sl = easyRuns.slice(Math.max(0, i - 4), i + 1);
      return Math.round(sl.reduce((a,r) => a + r.gap, 0) / sl.length);
    });
    const diff = roll[Math.min(4, roll.length - 1)] - roll[roll.length - 1];
    const vEl = $('#ef-verdict');
    vEl.textContent = diff > 3 ? `${diff}s/mi faster` : diff < -3 ? `${Math.abs(diff)}s/mi slower` : 'Holding steady';
    if (roll.length >= 10) vEl.textContent += ' since '+fmtMD(easyRuns[0].date);
    else vEl.textContent='Waiting for 10 runs';
    vEl.className = 'pill ' + (diff >= 0 ? 'pill-done' : 'pill-warn');

    const lineD = easyRuns.map((r,i) => `${i?'L':'M'}${x(r.date).toFixed(1)},${y(roll[i]).toFixed(1)}`).join(' ');
    const areaD = `${lineD} L${x(easyRuns[easyRuns.length-1].date).toFixed(1)},${H-B} L${x(easyRuns[0].date).toFixed(1)},${H-B} Z`;
    const yTicks = [pMin, Math.round((pMin+pMax)/2), pMax];
    const mTicks = [easyRuns[0].date, easyRuns[Math.floor(easyRuns.length/2)].date, easyRuns[easyRuns.length-1].date];
    $('#ef-wrap').innerHTML = `
      <svg class="chart-svg" id="ef-svg" viewBox="0 0 ${W} ${H}">
        <defs><linearGradient id="g-ef" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--accent)" stop-opacity=".24"/><stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs>
        ${yTicks.map(p => `<line x1="${L}" y1="${y(p)}" x2="${W-R}" y2="${y(p)}" stroke="rgba(255,255,255,.07)" stroke-width="1"/><text x="${L-8}" y="${y(p)+4}" text-anchor="end" font-size="11" fill="#a9abae">${fmtPace(p)}</text>`).join('')}
        ${mTicks.map(d => `<text x="${x(d)}" y="${H-6}" text-anchor="middle" font-size="11" fill="#a9abae">${fmtMD(d)}</text>`).join('')}
        <path d="${areaD}" fill="url(#g-ef)"/>
        <path d="${lineD}" fill="none" stroke="var(--pace)" stroke-width="2.5" stroke-linecap="round"/>
        ${easyRuns.map(r => `<circle cx="${x(r.date).toFixed(1)}" cy="${y(r.gap).toFixed(1)}" r="3.5" fill="#94a3b8" opacity="0.75"/>`).join('')}
        <line id="ef-cur" x1="0" y1="${T}" x2="0" y2="${H-B}" stroke="rgba(255,255,255,.4)" stroke-dasharray="3 3" opacity="0"/>
        <circle id="ef-dot" cx="0" cy="0" r="5.5" fill="var(--accent)" stroke="#fff" stroke-width="2" opacity="0"/>
      </svg>`;
    attachScrub($('#ef-svg'), easyRuns.map(r => x(r.date)), i => {
      const r = easyRuns[i], cx = x(r.date), cy = y(r.gap);
      $('#ef-cur').setAttribute('x1', cx); $('#ef-cur').setAttribute('x2', cx); $('#ef-cur').setAttribute('opacity', '1');
      $('#ef-dot').setAttribute('cx', cx); $('#ef-dot').setAttribute('cy', cy); $('#ef-dot').setAttribute('opacity', '1');
      $('#ef-readout').innerHTML = `<strong>${fmtMD(r.date)}</strong> · ${r.mi.toFixed(1)} mi · Adjusted for hills <strong>${fmtPace(r.gap)}/mi</strong> (recorded ${fmtPace(r.pace)}/mi) · ${r.hr} bpm`;
    });
  }

  // 2) Short and long-term training load
  const ld = D.load || [];
  if (ld.length >= 2) {
    const W = chartWidth, H = W < 470 ? 148 : 190, L = 42, R = 24, T = 14, B = 28;
    const t0 = pDate(ld[0][0]).getTime(), t1 = pDate(ld[ld.length-1][0]).getTime();
    const vals = ld.flatMap(a => [a[1], a[2]]);
    const vMin = Math.max(0, Math.floor((Math.min(...vals) - 10)/20)*20);
    const vMax = Math.ceil((Math.max(...vals) + 10)/20)*20;
    const x = d => L + ((pDate(d).getTime() - t0) / Math.max(1, t1 - t0)) * (W - L - R);
    const y = v => T + ((vMax - v) / Math.max(1, vMax - vMin)) * (H - T - B);
    const fitD = ld.map((a,i) => `${i?'L':'M'}${x(a[0]).toFixed(1)},${y(a[2]).toFixed(1)}`).join(' ');
    const fitArea = `${fitD} L${x(ld[ld.length-1][0]).toFixed(1)},${H-B} L${x(ld[0][0]).toFixed(1)},${H-B} Z`;
    const fatD = ld.map((a,i) => `${i?'L':'M'}${x(a[0]).toFixed(1)},${y(a[1]).toFixed(1)}`).join(' ');
    const yTicks = [vMin, Math.round((vMin+vMax)/2), vMax];
    const months = [...new Set(ld.map(row => row[0].slice(0,7)+'-01'))].filter(d => pDate(d).getTime() >= t0 && pDate(d).getTime() <= t1);
    const mTicks = months.filter((_, i)=>i % Math.ceil(months.length / Math.max(3,Math.floor((W-L-R)/41))) === 0);
    const vEl = $('#load-verdict');
    vEl.textContent = loadLabel;
    vEl.className = 'pill';

    $('#load-wrap').innerHTML = `
      <svg class="chart-svg" id="load-svg" viewBox="0 0 ${W} ${H}">
        <defs><linearGradient id="g-fit" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--accent)" stop-opacity=".22"/><stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs>
        ${yTicks.map(v => `<line x1="${L}" y1="${y(v)}" x2="${W-R}" y2="${y(v)}" stroke="rgba(255,255,255,.07)" stroke-width="1"/><text x="${L-8}" y="${y(v)+4}" text-anchor="end" font-size="11" fill="#a9abae">${v}</text>`).join('')}
        ${mTicks.map(d => `<text x="${x(d)}" y="${H-6}" text-anchor="middle" font-size="11" fill="#a9abae">${MONTHS[pDate(d).getMonth()]}</text>`).join('')}
        <path d="${fitArea}" fill="url(#g-fit)"/>
        <path d="${fitD}" fill="none" stroke="var(--accent-hi)" stroke-width="2.5" stroke-linecap="round"/>
        <path d="${fatD}" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linecap="round" opacity="0.92"/>
        <line id="ld-cur" x1="0" y1="${T}" x2="0" y2="${H-B}" stroke="rgba(255,255,255,.4)" stroke-dasharray="3 3" opacity="0"/>
        <circle id="ld-fit" cx="0" cy="0" r="4.5" fill="var(--accent-hi)" stroke="#fff" stroke-width="2" opacity="0"/>
        <circle id="ld-fat" cx="0" cy="0" r="4.5" fill="var(--ink)" stroke="#fff" stroke-width="2" opacity="0"/>
      </svg>`;
    attachScrub($('#load-svg'), ld.map(a => x(a[0])), i => {
      const a = ld[i], cx = x(a[0]);
      $('#ld-cur').setAttribute('x1', cx); $('#ld-cur').setAttribute('x2', cx); $('#ld-cur').setAttribute('opacity', '1');
      $('#ld-fit').setAttribute('cx', cx); $('#ld-fit').setAttribute('cy', y(a[2])); $('#ld-fit').setAttribute('opacity', '1');
      $('#ld-fat').setAttribute('cx', cx); $('#ld-fat').setAttribute('cy', y(a[1])); $('#ld-fat').setAttribute('opacity', '1');
      const note = a[4] === 'Bridged' ? ' (estimated from activities)' : '';
      $('#load-readout').innerHTML = `<strong>${fmtMD(a[0])}</strong> · Six weeks <strong>${a[2]}</strong> · One week <strong>${a[1]}</strong> · Ratio ${a[3].toFixed(2)}×${note}`;
    });
  }

  // 3) Holding Race Pace 166 bpm or less
  if (mpEfforts.length) {
    const W = chartWidth, H = W < 470 ? 148 : 190, L = 44, R = 28, T = 16, B = 28;
    const hrs = mpEfforts.map(e => e.hr);
    const hMin = Math.min(148, Math.floor((Math.min(...hrs) - 4)/5)*5);
    const hMax = Math.max(176, Math.ceil((Math.max(...hrs) + 4)/5)*5);
    const x = i => L + 8 + (mpEfforts.length === 1 ? (W-L-R-16)/2 : (i / (mpEfforts.length - 1)) * (W - L - R - 16));
    const y = h => T + ((hMax - h) / Math.max(1, hMax - hMin)) * (H - T - B);
    const best = mpEfforts.slice().sort((a,b) => a.hr - b.hr)[0];
    $('#mp-verdict').textContent = `${under166.length} of ${mpEfforts.length} within limit`;
    $('#mp-verdict').className = 'pill ' + (under166.length ? 'pill-done' : 'pill-warn');

    $('#mp-wrap').innerHTML = `
      <svg class="chart-svg" id="mp-svg" viewBox="0 0 ${W} ${H}">
        ${[hMin, 166, hMax].map(h => `<line x1="${L}" y1="${y(h)}" x2="${W-R}" y2="${y(h)}" stroke="${h===166?'#bec3c6':'rgba(255,255,255,.07)'}" stroke-width="${h===166?1.5:1}" stroke-dasharray="${h===166?'4 4':''}"/><text x="${L-8}" y="${y(h)+4}" text-anchor="end" font-size="11" fill="${h===166?'#bec3c6':'#a9abae'}">${h}</text>`).join('')}
        ${mpEfforts.map((e,i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(e.hr).toFixed(1)}" r="${Math.min(9.5, 4 + e.mi * 0.42).toFixed(1)}" fill="${e.hr<=166?'var(--heart)':'#301f2c'}" stroke="var(--heart)" stroke-width="1.5" opacity="0.94"/>`).join('')}
        ${mpEfforts.map((e,i) => (i===0||i===mpEfforts.length-1||i===Math.floor(mpEfforts.length/2)) ? `<text x="${x(i)}" y="${H-6}" text-anchor="middle" font-size="11" fill="#a9abae">${fmtMD(e.date)}</text>` : '').join('')}
        <circle id="mp-sel" cx="0" cy="0" r="10" fill="none" stroke="#fff" stroke-width="2" opacity="0"/>
      </svg>`;
    attachScrub($('#mp-svg'), mpEfforts.map((_,i) => x(i)), i => {
      const e = mpEfforts[i];
      $('#mp-sel').setAttribute('cx', x(i)); $('#mp-sel').setAttribute('cy', y(e.hr)); $('#mp-sel').setAttribute('opacity', '1');
      $('#mp-readout').innerHTML = `<strong>${fmtMD(e.date)}</strong> · ${e.mi.toFixed(1)} mi at <strong>${fmtPace(e.pace)}/mi</strong> · <strong>${e.hr} bpm</strong> ${e.hr<=166?'(within limit)':'(over 166)'}`;
    });
    if (best && !selectedPoints.has('mp-svg')) $('#mp-readout').innerHTML = `Lowest heart rate · <strong>${fmtMD(best.date)}</strong> · ${best.mi.toFixed(1)} mi @ <strong>${fmtPace(best.pace)}/mi</strong> · <strong>${best.hr} bpm</strong>`;
  }

  // Sleep and recovery
  if (sl.length >= 2) {
    const W = chartWidth, H = W < 470 ? 148 : 190, L = 36, R = 36, T = 14, B = 28;
    const x = i => L + (i / (sl.length - 1)) * (W - L - R);
    const floorScore = Math.min(40, 10*Math.floor(Math.min(...sl.map(n=>n.score))/10));
    const yS = v => T + ((100 - v) / (100 - floorScore)) * (H - T - B);
    const hrs = sl.map(s => s.hrAvg).filter(Boolean);
    const hMin = hrs.length ? Math.floor((Math.min(...hrs) - 3)/2)*2 : 42, hMax = hrs.length ? Math.ceil((Math.max(...hrs) + 3)/2)*2 : 60;
    const yH = v => T + ((hMax - v) / Math.max(1, hMax - hMin)) * (H - T - B);
    const sPath = sl.map((s,i) => `${i?'L':'M'}${x(i).toFixed(1)},${yS(s.score).toFixed(1)}`).join(' ');
    const sArea = `${sPath} L${x(sl.length-1).toFixed(1)},${H-B} L${x(0).toFixed(1)},${H-B} Z`;
    const hPts = sl.map((s,i) => s.hrAvg ? [i, x(i), yH(s.hrAvg)] : null).filter(Boolean);
    const hPath = hPts.map((p,idx) => `${idx && p[0]===hPts[idx-1][0]+1?'L':'M'}${p[1].toFixed(1)},${p[2].toFixed(1)}`).join(' ');
    const xTicks = [0, Math.floor(sl.length/2), sl.length - 1];

    $('#rec-wrap').innerHTML = `
      <svg class="chart-svg" id="rec-svg" viewBox="0 0 ${W} ${H}">
        <defs><linearGradient id="g-sl" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--sleep)" stop-opacity=".22"/><stop offset="100%" stop-color="var(--sleep)" stop-opacity="0"/></linearGradient></defs>
        ${[floorScore,(100+floorScore)/2,100].map(v => `<line x1="${L}" y1="${yS(v)}" x2="${W-R}" y2="${yS(v)}" stroke="rgba(255,255,255,.07)" stroke-width="1"/><text x="${L-8}" y="${yS(v)+4}" text-anchor="end" font-size="11" fill="var(--sleep)">${v}</text>`).join('')}
        ${hrs.length?[hMin,(hMin+hMax)/2,hMax].map(v=>`<text x="${W-R+8}" y="${yH(v)+4}" font-size="11" fill="var(--heart)">${v}</text>`).join(''):''}
        ${xTicks.map(i => `<text x="${x(i)}" y="${H-6}" text-anchor="middle" font-size="11" fill="#a9abae">${fmtMD(sl[i].date)}</text>`).join('')}
        <path d="${sArea}" fill="url(#g-sl)"/>
        <path d="${sPath}" fill="none" stroke="var(--sleep)" stroke-width="2.2" stroke-linecap="round"/>
        ${hPath ? `<path d="${hPath}" fill="none" stroke="var(--heart)" stroke-width="2" stroke-linecap="round"/>` : ''}
        <line id="rec-cur" x1="0" y1="${T}" x2="0" y2="${H-B}" stroke="rgba(255,255,255,.4)" stroke-dasharray="3 3" opacity="0"/>
        <circle id="rec-dot" cx="0" cy="0" r="5" fill="var(--sleep)" stroke="#fff" stroke-width="2" opacity="0"/>
      </svg>`;
    attachScrub($('#rec-svg'), sl.map((_,i) => x(i)), i => {
      const s = sl[i], cx = x(i);
      $('#rec-cur').setAttribute('x1', cx); $('#rec-cur').setAttribute('x2', cx); $('#rec-cur').setAttribute('opacity', '1');
      $('#rec-dot').setAttribute('cx', cx); $('#rec-dot').setAttribute('cy', yS(s.score)); $('#rec-dot').setAttribute('opacity', '1');
      $('#rec-readout').innerHTML = `<strong>${fmtMD(s.date)}</strong> · Sleep <strong>${s.score}</strong> (${fmtHM(s.mins)}) · Overnight heart rate <strong>${s.hrAvg || '—'} bpm</strong>`;
    });
  }
}

// ── Render Tab 3: Ventura Course + Exact Cumulative Goal-Time Slider ──
const VENTURA_ELEV = [[0, 955], [1, 985], [2, 860], [3, 877], [4, 807], [5, 757], [6, 749], [7, 784], [8, 849], [9, 861], [10, 789], [11, 751], [12, 788], [13, 710], [14, 642], [15, 622], [16, 561], [17, 438], [18, 332], [19, 285], [20, 240], [21, 205], [22, 165], [23, 136], [24, 92], [25, 52], [26, 25], [26.2, 28]];
const MILE_WEIGHTS = [
  1.018,1.012,1.008,1.006,1.006,1.008,1.010,1.014,
  0.986,0.982,0.980,0.978,0.980,0.982,0.985,0.988,0.992,
  1.002,1.004,1.006,1.006,1.006,1.006,1.004,1.002,0.998,0.995
];
const DIST_STEPS = [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0.21875];
const WEIGHT_SUM = DIST_STEPS.reduce((a,d,i) => a + d * MILE_WEIGHTS[i], 0);

function computeSplits(targetSecs) {
  let cumRaw = 0, prevRounded = 0;
  const cum = [0];
  for (let i = 0; i < DIST_STEPS.length; i++) {
    cumRaw += (DIST_STEPS[i] * MILE_WEIGHTS[i] / WEIGHT_SUM) * targetSecs;
    const r = i === DIST_STEPS.length - 1 ? targetSecs : Math.round(cumRaw);
    cum.push(r);
    prevRounded = r;
  }
  return {cum};
}

let currentSplits = computeSplits(10000);
function updateGoal(secs, save = true) {
  if (save) {
    try { localStorage.venturaGoal = secs; } catch {}
  }
  $('#explorer').href = location.protocol==='file:'?'Ventura-3D.html?goal='+secs+'#mi=0':(matchMedia('(pointer:coarse), (max-width: 820px)').matches?'Ventura-Mobile.html':'Ventura.html')+'?goal=' + secs;
  currentSplits = computeSplits(secs);
  const avg = secs / 26.21875;
  const buf = 10500 - secs;
  $('#g-fin').textContent = fmtTime(secs);
  if ($('#px-goal')) { $('#px-goal').textContent=fmtTime(secs); $('#px-pace').textContent=fmtPace(avg); }
  $('#g-avg').textContent = `${fmtPace(avg)}/mi`;
  $('#g-buf').textContent = `${buf>=0?'':'+'}${fmtTime(Math.abs(buf))}`;

  const p1 = (currentSplits.cum[8] - currentSplits.cum[0]) / 8;
  const p2 = (currentSplits.cum[17] - currentSplits.cum[8]) / 9;
  const p3 = (currentSplits.cum[22] - currentSplits.cum[17]) / 5;
  const p4 = (currentSplits.cum[27] - currentSplits.cum[22]) / 4.21875;

  const phases = [
    ['Miles 1–8', 'Ojai Valley', p1, 'Ease into the climb and rolling loop.'],
    ['Miles 9–17', 'Valley descent', p2, 'Leave town for the downhill trail.'],
    ['Miles 18–22', 'Hold your form', p3, 'Keep taking gels as your legs tire.'],
    ['Miles 23–26.2', 'Into Ventura', p4, 'Follow the trail downtown.']
  ];
  // A shared pace scale centred on the selected goal. Each mark represents
  // one course split. The short final segment uses the same per-mile units.
  const plot=$('#pace-profile');
  if(!plot.childElementCount) plot.innerHTML=DIST_STEPS.map(()=>'<i></i>').join('');
  // Use unrounded pace so rounding at a split doesn't change the shape.
  MILE_WEIGHTS.forEach((weight,i)=>{
    const pace=secs*weight/WEIGHT_SUM;
    const bar=plot.children[i];
    bar.style.height=Math.min(100,Math.max(0,50+(avg-pace)*5))+'%';
    bar.classList.toggle('quick',pace<avg);
    bar.title=(i===26?'Finish':'Mile '+(i+1))+' · '+fmtPace(pace)+'/mi';
  });
  const grid = $('#phase-grid');
  if (!grid.childElementCount) grid.innerHTML = phases.map(([m,n,p,nt]) => `
    <div class="phase-card">
      <div class="phase-mi">${m}</div>
      <div class="phase-nm">${n}</div>
      <div class="phase-p num">${fmtPace(p)}/mi</div>
      <div class="phase-nt">${nt}</div>
    </div>`).join('');
  else phases.forEach((phase,i)=>{
    const pace=grid.children[i].querySelector('.phase-p');
    const text=fmtPace(phase[2])+'/mi';
    if (pace.textContent!==text) pace.textContent=text;
  });

  const cps = [
    ['5 km (3.1 mi)', Math.round(currentSplits.cum[3] + (currentSplits.cum[4]-currentSplits.cum[3])*0.107)],
    ['10 km (6.2 mi)', Math.round(currentSplits.cum[6] + (currentSplits.cum[7]-currentSplits.cum[6])*0.214)],
    ['Half (13.1 mi)', Math.round(currentSplits.cum[13] + (currentSplits.cum[14]-currentSplits.cum[13])*0.109)],
    ['Mile 18', currentSplits.cum[18]],
    ['Mile 20', currentSplits.cum[20]],
    ['Finish (26.2 mi)', currentSplits.cum[27]]
  ];
  const checkpoints = $('#cp-grid');
  if (!checkpoints.childElementCount) checkpoints.innerHTML = cps.map(([k,t], idx) => `
    <div class="cp-card">
      <div class="cp-k">${k}</div>
      <div class="cp-t num" ${idx===5?'style="color:var(--ok)"':''}>${fmtTime(t)}</div>
      ${idx===5 ? `<div class="cp-s num">${fmtPace(avg)}/mi</div>` : ''}
    </div>`).join('');
  else {
    cps.forEach(([,time],i)=>{
      const display=checkpoints.children[i].querySelector('.cp-t');
      if (display.textContent!==fmtTime(time)) display.textContent=fmtTime(time);
    });
    checkpoints.lastElementChild.querySelector('.cp-s').textContent=fmtPace(avg)+'/mi';
  }
  const selectedMile = selectedPoints.get('elev-svg');
  if (selectedMile != null && $('#race-elapsed')) $('#race-elapsed').textContent = fmtTime(currentSplits.cum[selectedMile]);
  $('#goal-slider').setAttribute('aria-valuetext',fmtTime(secs));
}

function renderVentura() {
  $('#race-count').textContent = dLeft === 0 ? 'Race day' : `${Math.abs(dLeft)} day${Math.abs(dLeft)===1?'':'s'} ${dLeft>0?'to race':'since race'}`;
  $('#race-map').innerHTML = valleyMap();
  // Bring in the static relief only on first use. The route and labels
  // are immediately visible even when the image arrives over a slow link.
  const map = $('#race-map .valley');
  const relief = new Image();
  relief.decoding = 'async';
  relief.alt = '';
  relief.className = 'valley-relief';
  relief.src = 'assets/valley.webp';
  relief.decode().then(()=>{
    map.prepend(relief);
    if (!map.closest('[hidden]') && relief.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      relief.animate([{opacity:0},{opacity:1}],{duration:280,easing:'ease-out'});
    }
  }).catch(()=>{}); // The map is still usable without terrain shading.
  const slider = $('#goal-slider');
  const syncGoal = () => {
    let secs = Number(slider.value);
    try { secs = Number(localStorage.venturaGoal) || secs; } catch {}
    slider.min = Math.min(9900,secs); slider.max = Math.max(10200,secs); slider.step=1;
    slider.value = secs;
    const ticks = document.querySelectorAll('#tab-ventura .slider-ticks span');
    [Number(slider.min),(Number(slider.min)+Number(slider.max))/2,Number(slider.max)].forEach((t,i)=>ticks[i].textContent=fmtTime(Math.round(t)));
    updateGoal(secs);
  };
  syncGoal();
  window.addEventListener('pageshow', e=>{ if(e.persisted) syncGoal(); });
  window.addEventListener('storage', e=>{ if(e.key==='venturaGoal') syncGoal() });
  dashboardUI.range(slider,updateGoal);

  sizeChart('#elev-wrap',950,drawElevation);
}

function drawElevation(W) {
  const H = W < 470 ? 148 : 190, L = 54, R = 28, T = 16, B = 28;
  const x = m => L + (m / 26.2) * (W - L - R);
  const y = e => T + ((1050 - e) / 1050) * (H - T - B);
  const lineD = VENTURA_ELEV.map(([m,e],i) => `${i?'L':'M'}${x(m).toFixed(1)},${y(e).toFixed(1)}`).join(' ');
  const areaD = `${lineD} L${x(26.2).toFixed(1)},${H-B} L${x(0).toFixed(1)},${H-B} Z`;
  $('#elev-wrap').innerHTML = `
    <svg class="chart-svg" id="elev-svg" viewBox="0 0 ${W} ${H}">
      <defs><linearGradient id="g-el" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--accent)" stop-opacity=".26"/><stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs>
      ${[0,500,1000].map(e => `<line x1="${L}" y1="${y(e)}" x2="${W-R}" y2="${y(e)}" stroke="rgba(255,255,255,.07)" stroke-width="1"/><text x="${L-8}" y="${y(e)+4}" text-anchor="end" font-size="11" fill="#a9abae">${e.toLocaleString()} ft</text>`).join('')}
      ${(W < 410 ? [0,8,13.1,26.2] : [0,8,13.1,20,26.2]).map(m => `<text x="${x(m)}" y="${H-6}" text-anchor="middle" font-size="11" fill="#a9abae">Mi ${m}</text>`).join('')}
      <path d="${areaD}" fill="url(#g-el)"/>
      <path d="${lineD}" fill="none" stroke="var(--accent-hi)" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="${x(8)}" cy="${y(849)}" r="4.5" fill="#fff" stroke="var(--accent)" stroke-width="2"/>
      <line id="el-cur" x1="0" y1="${T}" x2="0" y2="${H-B}" stroke="rgba(255,255,255,.45)" stroke-dasharray="3 3" opacity="0"/>
      <circle id="el-dot" cx="0" cy="0" r="5.5" fill="var(--accent)" stroke="#fff" stroke-width="2" opacity="0"/>
    </svg>`;
  attachScrub($('#elev-svg'), VENTURA_ELEV.map(([m]) => x(m)), i => {
    const [m, e] = VENTURA_ELEV[i], cx = x(m), cy = y(e);
    $('#el-cur').setAttribute('x1', cx); $('#el-cur').setAttribute('x2', cx); $('#el-cur').setAttribute('opacity', '1');
    $('#el-dot').setAttribute('cx', cx); $('#el-dot').setAttribute('cy', cy); $('#el-dot').setAttribute('opacity', '1');
    const splitT = currentSplits.cum[i] ?? currentSplits.cum[currentSplits.cum.length - 1];
    $('#elev-readout').innerHTML = `<strong>Mile ${m}</strong> · <strong>${e.toLocaleString()} ft</strong> · Target <strong id="race-elapsed">${fmtTime(splitT)}</strong>`;
  });
}

// Refit plots on rotation without replacing the user's comparisons,
// selected points or goal. Address-bar changes only affect the height.
function sizeChart(selector,limit,draw) {
  const host = $(selector);
  const fit = width => Math.max(300, Math.min(limit,Math.round(width)-12));
  let width, frame;
  function render() {
    const size = host.clientWidth;
    if (size && fit(size)!==width) {
      width = fit(size);
      draw(width);
    }
  }
  render();
  new ResizeObserver(([entry]) => {
    if (!entry.contentRect.width || fit(entry.contentRect.width)===width) return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(render);
  }).observe(host);
}

// Boot
$('#go-pulse').onclick = () => setTab('pulse');
(() => {
  const hashTab = location.hash.slice(1);
  let savedTab = '';
  try { savedTab = localStorage.getItem(TAB_KEY) || ''; } catch {}
  const initialTab = VALID_TABS.has(hashTab) ? hashTab : (VALID_TABS.has(savedTab) ? savedTab : 'weeks');
  setTab(initialTab, { scroll: false });
  const savedY = savedScroll(initialTab);
  if (savedY > 0) window.scrollTo({top:savedY,behavior:'instant'});
})();
window.addEventListener('hashchange', () => {
  const t = location.hash.slice(1);
  if (VALID_TABS.has(t)) setTab(t, { updateHash: false });
});
