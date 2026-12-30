// The Mac owns the full snapshot. A separate supplement can fill missing
// observations without replacing recorded laps or inventing a sleep score.
function applyBackup(data, extra) {
  if (!extra) return;
  const asof = data.asof;
  const touch = date=>{if (date > data.asof) data.asof = date;};
  const byDate = (a,b)=>a.date.localeCompare(b.date);
  const ids = new Map(data.runs.map(r=>[r.id,r]));
  let changed = false;
  for (const r of extra.runs) {
    const existing = ids.get(r.id);
    if (existing) {
      if (existing.splits?.length || !r.splits?.length) continue;
      Object.assign(existing,r);
      delete existing.summaryOnly;
    } else {
      const run = {name:'Run', gap:null, gain:null, loss:null, splits:[], ...r, summaryOnly:!r.splits?.length};
      ids.set(r.id,run);
      data.runs.push(run);
    }
    touch(r.date);
    changed = true;
  }
  for (const [date,rides] of Object.entries(extra.bikes||{})) {
    if (!data.bikes.some(b=>b.date===date)) data.bikes.push(...rides);
    touch(date);
  }
  data.bikes.sort(byDate);
  for (const s of extra.sleep) {
    const entry = data.sleep.find(n=>n.date===s.date);
    if (!entry) data.sleep.push({score:null,...s});
    else for (const k of ['score','mins','deep','rem','hrAvg','hrMin']) {
      if (!entry[k] && s[k]) entry[k] = s[k];
    }
    touch(s.date);
  }
  data.sleep.sort(byDate);
  for (const key of ['load','hrv','rhr']) {
    if (!extra[key]?.length) continue;
    const rows = new Map(data[key].map(r=>[r[0],r]));
    for (const row of extra[key]) {
      if (!rows.has(row[0]) || (key==='load' && rows.get(row[0])[4]==='Bridged')) rows.set(row[0],row);
      touch(row[0]);
    }
    data[key] = [...rows.values()].sort((a,b)=>a[0].localeCompare(b[0]));
  }
  for (const [key,[date,value]] of Object.entries(extra.fitness||{})) {
    if (date > asof || (date===asof && !data.fitness[key])) data.fitness[key]=value;
  }
  if (!changed && data.asof===asof) return;
  data.runs.sort(byDate);
  const b = data.blocks.find(b=>b.isCurrent);
  if (!b) return;
  const runs = data.runs.filter(r=>r.date>=b.start && r.date<=b.end);
  const long = runs.filter(r=>r.mi>=13);
  const elapsed = (Date.parse(data.asof>b.end?b.end:data.asof)-Date.parse(b.start))/86400000+1;
  const weeks = Math.max(1,elapsed)/7;
  const one = x=>Math.round(x*10)/10;
  const miles = rows=>rows.reduce((n,r)=>n+r.mi,0);
  b.runs=runs.length;
  b.totalMi=one(miles(runs));
  b.totalHrs=one(runs.reduce((n,r)=>n+r.secs,0)/3600);
  b.avgWkMi=one(b.totalMi/weeks);
  b.avgWkHrs=one(b.totalHrs/weeks);
  b.longCount=long.length;
  b.avgLongMi=long.length?one(miles(long)/long.length):0;
  const easy=runs.filter(r=>r.mi>=3 && r.hr>=120 && r.hr<=150 && r.gap>0);
  if (easy.length) {
    const avg=k=>Math.round(easy.reduce((n,r)=>n+r[k]*r.mi,0)/miles(easy));
    b.avgEasyPace=avg('gap');
    b.avgEasyHr=avg('hr');
    b.beatsPerMi=Math.round(b.avgEasyPace*b.avgEasyHr/60);
  }
  const covered=long.filter(r=>r.splits?.length);
  b.pendingLaps=covered.length<long.length;
  b.lrMpTotal=one(covered.reduce((total,r)=>{
    const fast=r.splits.reduce((n,s)=>n+(s[0]>=.4 && s[7]>0 && s[7]<=392?s[0]:0),0);
    return total+(fast>=1.5?fast:0);
  },0));
  b.avgLrMp=covered.length?one(b.lrMpTotal/covered.length):0;
}
applyBackup(D,window.corosBackup);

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
let analysis, terrain;
function trainingAnalysis() {
  return analysis ??= pulseAnalysis(D);
}
const VALID_TABS = new Set(['weeks', 'progress', 'pulse', 'ventura']);
const TAB_KEY = 'venturaActiveTab';
const SCROLL_KEY = 'venturaTabScroll:';
const tabOffsets = new Map();
const tabButtons = $$('[data-tab]');
function saveScroll() {
  const y = Math.max(0,$('#tab-'+currentTab).closest('.tab-scroll').scrollTop);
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
  const initial = opts.scroll === false;
  dashboardUI.show(panel, savedScroll(next), () => drawTab(next), () => {
    if (!initial) saveScroll();
    showTab(next,opts);
  }, initial);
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
}
function drawTab(next) {
  if (next === 'weeks' && !weeksDrawn) {
    renderSummary();
    renderWeeks();
    weeksDrawn = true;
  }
  if (next === 'pulse' && !$('#tab-pulse').children.length) renderPulse(trainingAnalysis());
  if (next === 'progress' && !progressDrawn) { renderProgress(); progressDrawn = true; }
  if (next === 'ventura') {
    if (!venturaDrawn) { renderVentura(); venturaDrawn = true; }
    return terrain;
  }
}
tabButtons.forEach(btn => btn.addEventListener('click', () => {
  setTab(btn.dataset.tab);
}));
window.addEventListener('pagehide', saveScroll);

// ── Run matching + bike awareness ──
let bikesByDate;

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

// The plan follows the local calendar. Only recorded data uses the last sync date.
function localDay() {
  const n = new Date();
  return `${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}-${String(n.getDate()).padStart(2,'0')}`;
}
const weekTitle = w => ['Back to running','Building endurance','Controlled speed','A lighter week','Race pace practice','Sustained speed','Race rehearsal','Holding race pace','Easing back','Staying sharp','Race week'][w.n-1] || w.name;
let TODAY_ISO, dLeft, allWeeks, curIdx, curWk, upcomingRuns, weekSessions;
let stopProgressCharts;
function prepareDashboard() {
  const day = localDay();
  TODAY_ISO = day >= D.asof ? day : D.asof;
  dLeft = daysBetween(TODAY_ISO, RACE_DATE);
  $('#top-cd').textContent = `${dLeft}d · Feb 21`;
  $('#sync-txt').textContent = `COROS · ${fmtMD(D.asof)}`;
  $('#race-count').textContent = dLeft === 0 ? 'Race day' : `${Math.abs(dLeft)} day${Math.abs(dLeft)===1?'':'s'} ${dLeft>0?'to race':'since race'}`;
  analysis = weekSessions = undefined;
  bikesByDate = {};
  for (const b of D.bikes || []) (bikesByDate[b.date] ||= []).push(b);
  allWeeks = D.weeks.map(w => ({w, m: matchWeek(w)}));
  curIdx = allWeeks.findIndex(x => TODAY_ISO >= x.m.start && TODAY_ISO <= x.m.end);
  if (curIdx === -1) curIdx = TODAY_ISO < allWeeks[0].m.start ? 0 : allWeeks.length - 1;
  curWk = allWeeks[curIdx];
  upcomingRuns = allWeeks.flatMap(({m})=>m.matched)
    .filter(x=>!x.run && x.day.date>=TODAY_ISO && x.day.kind!=='rest').map(x=>x.day);
}

function refreshDashboard(next) {
  // Update the mounted app, even when a navigation would return cached HTML.
  dashboardUI.preserve(() => {
    Object.assign(D, next);
    prepareDashboard();
    stopProgressCharts?.();
    stopProgressCharts = undefined;
    selectedPoints.clear();
    weeksDrawn = progressDrawn = false;
    $('#tab-pulse').replaceChildren();
    for (const panel of $$('[data-panel]:not([hidden])')) drawTab(panel.dataset.panel);
  });
}

function watchUpdates() {
  const button = $('.sync-pill'), label = $('#sync-txt');
  const start = $('.sync-start');
  // The device's Shortcut owns the GitHub permission. Never pass a token,
  // callback URL or any dashboard data through the link.
  if (start && (/iPhone|iPod|iPad/.test(navigator.userAgent) ||
                (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1))) {
    start.href = 'shortcuts://run-shortcut?name=Ventura%20Sync';
    start.removeAttribute('target');
    start.title = 'Start COROS sync with Ventura Sync';
    start.setAttribute('aria-label',start.title);
  }
  // Opening Shortcuts or GitHub doesn't confirm a sync. Look for the new
  // publication for two minutes, even if iOS suspended and restored the app.
  const followKey = 'venturaSyncUntil';
  let followUntil = 0;
  try { followUntil = Number(sessionStorage.getItem(followKey)) || 0; } catch {}
  start?.addEventListener('click',()=>{
    followUntil = Date.now() + 120000;
    try { sessionStorage.setItem(followKey,String(followUntil)); } catch {}
    schedule(12000);
  });
  let loadedData = JSON.stringify(D);
  let active, poll, message;
  const stamp = () => label.textContent = `COROS · ${fmtMD(D.asof)}`;
  function schedule(delay) {
    clearTimeout(poll);
    if (!document.hidden) poll = setTimeout(check,Date.now() < followUntil ? Math.min(delay,12000) : delay);
  }
  async function check(manual = false) {
    if (document.hidden || (active && !manual)) return;
    active?.abort();
    clearTimeout(poll);
    clearTimeout(message);
    const controller = active = new AbortController();
    const timeout = setTimeout(()=>controller.abort(),10000);
    let delay = 120000;
    if (manual) label.textContent = 'Checking…';
    else stamp();
    const version = Date.now();
    async function read(file) {
      const url = new URL(file,location.href);
      url.searchParams.set('_coros',version);
      const res = await fetch(url,{cache:'no-store',signal:controller.signal});
      if (!res.ok) throw Error('Unavailable');
      return res.text();
    }
    try {
      // A missing travel supplement must not block the Mac's main snapshot.
      const [page,extra] = await Promise.all([
        read('index.html'),
        read('coros-backup.js').then(script =>
          JSON.parse(script.match(/^window\.corosBackup = (.+);$/m)[1])
        ).catch(()=>window.corosBackup)
      ]);
      if (active !== controller || document.hidden) return;
      const next = JSON.parse(page.match(/^const D = (.+);$/m)[1]);
      applyBackup(next,extra);
      const runs = new Map(next.runs.map(r=>[r.id,r]));
      if (!next.asof || next.asof < D.asof || !next.weeks?.length || !next.fitness ||
          !Array.isArray(next.sleep) || runs.size !== next.runs.length ||
          D.runs.some(r=>!runs.has(r.id) || (r.splits?.length && !runs.get(r.id).splits?.length))) {
        throw Error('Older or incomplete snapshot');
      }
      const serialized = JSON.stringify(next);
      if (serialized !== loadedData || localDay() > TODAY_ISO) {
        // Let the athlete finish reading a detail sheet before replacing its contents.
        if ($('dialog[open]')) {
          delay = 10000;
          stamp();
          return;
        }
        refreshDashboard(next);
        loadedData = serialized;
        window.corosBackup = extra;
      } else if (manual) label.textContent = 'No updates';
    } catch {
      delay = 30000;
      if (active === controller && manual) label.textContent = 'Check failed';
    } finally {
      clearTimeout(timeout);
      if (active === controller) {
        active = null;
        if (manual) message = setTimeout(stamp,2200);
        schedule(delay);
      }
    }
  }
  function resume() {
    // A request suspended by iOS can otherwise block every subsequent check.
    active?.abort();
    active = null;
    schedule(0);
  }
  button.addEventListener('click',()=>check(true));
  document.addEventListener('visibilitychange',resume);
  window.addEventListener('pageshow',e=>{if (e.persisted) resume();});
  window.addEventListener('focus',()=>check());
  window.addEventListener('online',resume);
  check();
}

// ── Render Tab 1: Weekly Summary ──
// Keep values and their units together as the target line wraps.
function cueLine(value) {
  return esc(value).replace(/ (bpm|mi|g|sec|min|km)\b/g, '\u00a0$1');
}

// Scale each interval by its prescribed duration or distance, as in Pulse.
function effortStrip(day,blocks) {
  if (!blocks.length) return '';
  weekSessions ??= pulseSessions(D);
  const steps=weekSessions.steps(day);
  const segments=steps.length>1 ? steps.map(({weight,level,name})=>({
    weight, type:name==='Progression'?'ramp':level===1?'fast':level<.3?'easy':'build'
  })) : blocks.map(type=>({type,weight:type==='jog' ? .3 : 1}));
  return `<span class="run-profile" aria-hidden="true">${segments.map(({type,weight})=>`<i class="${type}" style="flex-grow:${weight}"></i>`).join('')}</span>`;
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
  const lastSleep = nights.find(s => s.mins > 0);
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
      <div class="m-v num">${lastSleep?.score ? lastSleep.score+'<span class="unit"> /100</span>' : lastSleep ? fmtHM(lastSleep.mins) : '—'}</div>
      <div class="m-s num">${lastSleep ? `${lastSleep.score ? fmtHM(lastSleep.mins) : 'Asleep'} · ${fmtMD(lastSleep.date)}` : 'No reading'}</div>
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
    const profile=effortStrip(day,blocks);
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
    ${x.run?.summaryOnly?`<h4>Recorded · ${fmtTime(x.run.secs)} · Splits pending</h4>`:''}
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
          ${r?'':effortStrip(d,blocks)}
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
}

function bindWeekControls() {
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
    if (selectedPoints.get(svg.id) === best) return;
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

  const currentLoad = lastLoad && daysBetween(lastLoad[0],D.asof) <= 1;
  const milesSince = days => D.runs.reduce((sum,r)=>{
    const age = daysBetween(r.date,D.asof);
    return sum + (age >= 0 && age < days ? r.mi : 0);
  },0);
  const recentMiles=milesSince(7), typicalMiles=milesSince(42)/6;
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
      ${currentLoad ? `<div class="read-k">Training load</div>
      <div class="read-v num">${lastLoad ? `${lastLoad[1]} <small>/ ${lastLoad[2]}</small>` : '—'}</div>
      <div class="read-s">${line('7 days / 6 weeks')+line(esc(loadLabel))+line(esc(lastLoad?.[4] || ''))}</div>` :
      `<div class="read-k">Last 7 days</div>
       <div class="read-v num">${recentMiles.toFixed(1)} <small>mi</small></div>
       <div class="read-s">${line('6-week average')+line(typicalMiles.toFixed(1)+' mi per week')}</div>`}
    </div>
    <div class="read-tile rehearsal">
      <div><div class="read-k">Jan 23 practice</div>
      <div class="read-v num">14 mi <small>at 6:24/mi</small></div></div>
      <div class="read-s"><span>7 mi at 6:27 → 7 mi at 6:21</span><span>166 bpm max</span></div>
    </div>`;
  $('#tab-progress').onclick=e=>{
    const button=e.target.closest('.prog-info');
    if(button) dashboardUI.fold(button,button.parentElement.querySelector('.prog-detail'));
  };

  // Sleep and recovery over the last 30 nights
  const sl = (D.sleep || []).filter(s => s.mins > 0).slice(-30);
  const sleepView={key:'mins',index:null};
  $('#rec-verdict').textContent=sl.length?sl.length+' recorded nights':'No sleep records';
  $('#night-controls').hidden=!sl.length;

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
      ['Race-pace miles per long run', b => b.pendingLaps ? 'Awaiting splits' : b.longCount ? `${b.avgLrMp.toFixed(1)} mi` : '—'],
      ['Race-pace miles in all long runs', b => b.pendingLaps ? `${b.lrMpTotal.toFixed(1)} mi<small>Recorded splits only</small>` : b.isCurrent ? `${b.lrMpTotal.toFixed(1)}<small>of ${b.plannedLrMp.toFixed(0)} planned</small>` : `${b.lrMpTotal.toFixed(1)} mi`]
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

  const series = {easyRuns, mpEfforts, under166, loadLabel, currentLoad, sl, sleepView};
  stopProgressCharts = sizeChart('#ef-wrap',620,width => drawProgressCharts(width,series));
}

function drawProgressCharts(chartWidth,{easyRuns,mpEfforts,under166,loadLabel,currentLoad,sl,sleepView}) {
  const W = chartWidth, H = W < 470 ? 154 : 192;
  const L=37, R=W-25, T=12, B=H-24, depth=B-T;
  const axis='#bdbfc9';
  const pt=([x,y])=>x.toFixed(1)+','+y.toFixed(1);
  // Monotone tangents give a smooth trace through the measured points without
  // introducing new highs or lows. Duplicate dates draw a vertical segment.
  function trace(points) {
    if(!points.length) return '';
    const slopes=points.slice(1).map(([x,y],i)=>(y-points[i][1])/(x-points[i][0]||1));
    const tangent=i=>{
      const a=slopes[i-1],b=slopes[i];
      return a*b>0?2*a*b/(a+b):0;
    };
    return points.reduce((path,[x,y],i)=>{
      if(!i) return 'M'+pt([x,y]);
      const [u,v]=points[i-1], d=(x-u)/3;
      return path+'C'+pt([u+d,v+d*tangent(i-1)])+' '+pt([x-d,y-d*tangent(i)])+' '+pt([x,y]);
    },'');
  }
  const gradient=(id,color,top,bottom)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${color}" stop-opacity="${top}"/><stop offset="1" stop-color="${color}" stop-opacity="${bottom}"/></linearGradient>`;
  const path=(d,color,width=2)=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const text=(x,y,value,anchor='middle',color=axis)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="11" fill="${color}">${value}</text>`;
  const horizontal=(y,label,color=axis)=>`<path d="M${L},${y}H${R}" stroke="#ffffff17"/>${text(L-7,y+4,label,'end',color)}`;
  const dates=(xs,labels)=>{
    const end=xs.length-1;
    return labels.map((d,i)=>i===0||i===end||i===Math.floor(end/2)&&Math.min(xs[i]-xs[0],xs[end]-xs[i])>49
      ?text(xs[i],H-5,fmtMD(d)):'').join('');
  };
  const byDate=labels=>{
    const start=+pDate(labels[0]), span=+pDate(labels[labels.length-1])-start;
    return labels.map(d=>span?L+(R-L)*(pDate(d)-start)/span:(L+R)/2);
  };
  const dot=(x,y,r,fill,stroke='none',width=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const series=(id,label,xs,content,inspect)=>{
    const wrap=$('#'+id+'-wrap');
    wrap.innerHTML=`<svg class="chart-svg" id="${id}-svg" role="img" aria-label="${label}" viewBox="0 0 ${W} ${H}">${content}
      <g class="position-indicator"></g></svg>`;
    const svg=wrap.firstElementChild, marker=svg.lastElementChild;
    if(!selectedPoints.has(svg.id) && id!=='mp') {
      $('#'+id+'-readout').innerHTML=inspect(xs.length-1).caption;
    }
    attachScrub(svg,xs,i=>{
      const {marks,caption}=inspect(i);
      marker.innerHTML=`<path d="M${xs[i]},${T}V${B}" stroke="#ffffff70" stroke-dasharray="3 3"/>${marks}`;
      $('#'+id+'-readout').innerHTML=caption;
    });
  };
  const pin=(x,y,fill)=>dot(x,y,4.25,fill,'#fff',1.6);
  if(easyRuns.length>=2){
    const labels=easyRuns.map(r=>r.date), xs=byDate(labels), paces=easyRuns.map(r=>r.gap);
    const low=Math.floor((Math.min(...paces)-10)/15)*15;
    const high=Math.ceil((Math.max(...paces)+10)/15)*15;
    const y=p=>T+depth*(p-low)/(high-low);
    const roll=paces.map((_,i)=>{
      const recent=paces.slice(Math.max(0,i-4),i+1);
      return Math.round(recent.reduce((a,v)=>a+v,0)/recent.length);
    });
    const diff=roll[Math.min(4,roll.length-1)]-roll[roll.length-1];
    const change=diff>3?`${diff}s/mi faster`:diff < -3?`${Math.abs(diff)}s/mi slower`:'Holding steady';
    $('#ef-verdict').textContent=roll.length>=10?change+' since '+fmtMD(labels[0]):'Waiting for 10 runs';
    const line=trace(roll.map((p,i)=>[xs[i],y(p)]));
    series('ef','Pace adjusted for hills and five-run average',xs,`
      <defs>${gradient('ef-fill','#5fb5ff',.37,.01)}</defs>
      ${[low,(low+high)/2,high].map(v=>horizontal(y(v),fmtPace(v))).join('')}
      ${dates(xs,labels)}
      <path d="${line}L${R} ${B}H${L}Z" fill="url(#ef-fill)"/>
      ${paces.map((p,i)=>dot(xs[i],y(p),2.55,'#b2c4e784')).join('')}
      ${path(line,'#89cdff',2.4)}
      ${dot(xs[xs.length-1],y(roll[roll.length-1]),3.3,'#8cd7ff','#162137',1.2)}`,i=>{
        const r=easyRuns[i];
        return {marks:pin(xs[i],y(r.gap),'#77beff'),caption:`<strong>${fmtMD(r.date)}</strong> · ${r.mi.toFixed(1)} mi · ${r.hr} bpm<br>Flat <strong>${fmtPace(r.gap)}/mi</strong> · Recorded ${fmtPace(r.pace)}/mi`};
      });
  }

  const ld=(D.load||[]).filter(a=>Number.isFinite(a[1])&&Number.isFinite(a[2]));
  if(ld.length>=2){
    const labels=ld.map(a=>a[0]), xs=byDate(labels);
    const vals=ld.flatMap(a=>[a[1],a[2]]);
    const low=Math.max(0,Math.floor((Math.min(...vals)-10)/20)*20);
    const high=Math.ceil((Math.max(...vals)+10)/20)*20;
    const y=v=>T+depth*(high-v)/(high-low);
    const week=ld.map((a,i)=>[xs[i],y(a[1])]), base=ld.map((a,i)=>[xs[i],y(a[2])]);
    const short=trace(week),long=trace(base);
    const area=short+'L'+trace(base.slice().reverse()).slice(1)+'Z';
    $('#load-verdict').textContent=loadLabel;
    if (!currentLoad) $('#load-verdict').parentElement.querySelector('h2').textContent='Training load history';
    series('load','Seven-day and six-week training loads',xs,`
      <defs>${gradient('load-fill','#65dbd4',.42,.1)}</defs>
      ${[low,(low+high)/2,high].map(v=>horizontal(y(v),v)).join('')}
      ${dates(xs,labels)}
      <path d="${area}" fill="url(#load-fill)" fill-rule="evenodd"/>
      ${path(long,'#79baff',2.4)}
      ${path(short,'#75e2c9',1.85)}`,i=>{
        const a=ld[i],ratio=Number.isFinite(a[3])?a[3].toFixed(2)+'×':'—';
        return {marks:pin(...base[i],'#79baff')+pin(...week[i],'#75e2c9'),
          caption:`<strong>${fmtMD(a[0])}</strong> · Ratio ${ratio}${a[4]==='Bridged'?' · Estimated':''}<br>7 days <strong>${a[1]}</strong> · 6 weeks <strong>${a[2]}</strong>`};
      });
  }

  if(mpEfforts.length){
    const hrs=mpEfforts.map(e=>e.hr);
    const low=Math.min(148,Math.floor((Math.min(...hrs)-4)/5)*5);
    const high=Math.max(176,Math.ceil((Math.max(...hrs)+4)/5)*5);
    const y=h=>T+depth*(high-h)/(high-low);
    const xs=mpEfforts.map((e,i)=>mpEfforts.length===1?(L+R)/2:L+8+i*(R-L-16)/(mpEfforts.length-1));
    const size=e=>Math.min(9.5,3+1.55*Math.sqrt(e.mi));
    const best=mpEfforts.reduce((a,b)=>b.hr<a.hr?b:a);
    $('#mp-verdict').textContent=`${under166.length} of ${mpEfforts.length} within limit`;
    series('mp','Fast stretches and the 166 bpm limit',xs,`
      <defs>${gradient('mp-band','#65e3bb',.16,.015)}${gradient('mp-good','#81efd1',1,.6)}${gradient('mp-high','#ff94b1',.6,.2)}</defs>
      <rect x="${L}" y="${y(166)}" width="${R-L}" height="${B-y(166)}" fill="url(#mp-band)"/>
      ${horizontal(B,low)}${horizontal(T,high)}
      ${text(L-7,y(166)+4,166,'end','#80e7c6')}
      <path d="M${L},${y(166)}H${R}" stroke="#80e7c6" stroke-dasharray="4 3"/>
      ${mpEfforts.map((e,i)=>dot(xs[i],y(e.hr),size(e),e.hr<=166?'url(#mp-good)':'url(#mp-high)',e.hr<=166?'#8ff7d7':'#ff9eb9',1.4)).join('')}
      ${dates(xs,mpEfforts.map(e=>e.date))}`,i=>{
        const e=mpEfforts[i];
        return {marks:dot(xs[i],y(e.hr),size(e)+2.5,'none','#fff',1.4),
          caption:`<strong>${fmtMD(e.date)}</strong> · ${e.mi.toFixed(1)} mi at ${fmtPace(e.pace)}/mi<br><strong>${e.hr} bpm</strong> · ${e.hr<=166?'Within limit':'Over 166 bpm'}`};
      });
    if(!selectedPoints.has('mp-svg')) $('#mp-readout').innerHTML=`Lowest pulse · <strong>${best.hr} bpm</strong><br>${fmtMD(best.date)} · ${best.mi.toFixed(1)} mi at ${fmtPace(best.pace)}/mi`;
  }

  if (sl.length) {
    const hrv=new Map((D.hrv||[]).filter(a=>a[0]<=D.asof && a[1]>0).map(a=>[a[0],a[1]]));
    const resting=new Map(D.rhr||[]);
    const nights=sl.map(s=>({...s,hrv:hrv.get(s.date),rhr:resting.get(s.date)}));
    const latestHrv=Array.from(hrv.entries()).at(-1);
    const metrics=[
      ['mins','Asleep','#91bcff'],['score','Score','#c3a7ff'],
      ['hrAvg','Sleep HR','#ff9db9'],['hrv','HRV','#72e0ca'],
      ...(nights.some(n=>n.rhr>0)?[['rhr','Rest HR','#7ecfff']]:[])
    ];
    const fmt=(k,v)=>!v?'—':k==='mins'?fmtHM(v):v+({score:'/100',hrAvg:' bpm',rhr:' bpm',hrv:' ms'}[k]);
    const metricBar=$('#sleep-row');
    const state=sleepView;
    state.index=Math.min(state.index??nights.length-1,nights.length-1);
    metricBar.innerHTML=metrics.map(([k,label,color])=>`<button type="button" data-night="${k}" style="--night:${color}" aria-pressed="${state.key===k}"><span>${label}</span><b></b></button>`).join('');
    const buttons=Array.from(metricBar.children);
    const unit=v=>v.replace(/(h|m(?!s)|\/100| bpm| ms)/g,'<small>$1</small>');
    const dx=(R-L)/nights.length, xs=nights.map((_,i)=>L+dx*(i+.5));
    const swatch=(color,label)=>`<span><i style="background:${color}"></i>${label}</span>`;
    function drawSleep(){
      const [key,label,color]=metrics.find(m=>m[0]===state.key);
      const vals=nights.map(n=>n[key]).filter(v=>v>0);
      const avg=vals.length?Math.round(vals.reduce((a,b)=>a+b,0)/vals.length):0;
      const bars=key==='mins'||key==='score';
      const low=bars||!vals.length?0:Math.max(0,Math.floor((Math.min(...vals)-2)/5)*5);
      const high=key==='score'?100:key==='mins'?Math.max(480,Math.ceil(Math.max(0,...vals)/120)*120):Math.ceil((Math.max(low,...vals)+2)/5)*5;
      const y=v=>B-depth*(v-low)/(high-low);
      const w=Math.min(19,dx*.76);
      const phase=n=>n.deep>0&&n.rem>0&&n.deep+n.rem<=100;
      const stageColors=['#e0b0ff','#69afff','#54dec2'];
      const defs=[gradient('night-fill',color,.35,0),gradient('night-score',color,1,.42)];
      const points=[];
      const marks=nights.map((n,i)=>{
        const v=n[key];
        if(!(v>0)) return '';
        const cx=xs[i],cy=y(v);
        if(!bars){
          if(!i||!(nights[i-1][key]>0)||daysBetween(nights[i-1].date,n.date)!==1) points.push([]);
          points.at(-1).push([cx,cy]);
          return dot(cx,cy,2.35,color,'#211d28',.7);
        }
        let fill='url(#night-score)';
        if(key==='mins'){
          fill='#8492aa';
          if(phase(n)){
            // Same blend as Pulse, converted from chart units to bar percentages.
            // Keep the measured boundary at the midpoint of each transition.
            const stages=[n.deep,n.rem,100-n.deep-n.rem].filter(v=>v>0);
            const stops=[`<stop offset="0" stop-color="${stageColors[0]}"/>`];
            let edge=0;
            for(let j=1;j<stages.length;j++){
              edge+=stages[j-1];
              const half=Math.min(4.8*high/v,stages[j-1]*.36,stages[j]*.36);
              stops.push(`<stop offset="${edge-half}%" stop-color="${stageColors[j-1]}"/>`,
                         `<stop offset="${edge+half}%" stop-color="${stageColors[j]}"/>`);
            }
            defs.push(`<linearGradient id="night-${i}" x1="0" x2="0" y1="1" y2="0">${stops.join('')}<stop offset="1" stop-color="${stageColors[stages.length-1]}"/></linearGradient>`);
            fill='url(#night-'+i+')';
          }
        }
        return `<rect x="${cx-w/2}" y="${cy}" width="${w}" height="${B-cy}" rx="${Math.min(3,w/2)}" fill="${fill}"/>`;
      }).join('');
      const lines=points.map(group=>`<path d="${trace(group)}V${B}H${group[0][0]}Z" fill="url(#night-fill)"/>${path(trace(group),color)}`).join('');
      $('#rec-wrap').innerHTML=`<svg class="chart-svg" id="rec-svg" role="img" aria-label="${label} over ${sl.length} recorded nights" viewBox="0 0 ${W} ${H}">
        <defs>${defs.join('')}</defs>
        ${[low,(low+high)/2,high].map(v=>horizontal(y(v),key==='mins'?v/60+'h':v)).join('')}
        ${dates(xs,nights.map(n=>n.date))}${lines}${marks}
        ${avg?`<path d="M${L},${y(avg)}H${R}" stroke="#ffffffa8" stroke-dasharray="3 3"/>`:''}
        <g class="position-indicator"></g></svg>`;
      const svg=$('#rec-svg'),marker=svg.lastElementChild;
      buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.night===key)));
      $('#rec-average').textContent=avg?'Avg '+fmt(key,avg):'No readings';
      function pick(i){
        const n=nights[i],v=n[key];
        state.index=i;
        selectedPoints.set('rec-svg',i);
        $('#night-date').textContent=fmtDOW(n.date)+', '+fmtMD(n.date);
        $('#night-prev').disabled=i===0;
        $('#night-next').disabled=i===nights.length-1;
        buttons.forEach(b=>{const k=b.dataset.night;b.lastElementChild.innerHTML=unit(fmt(k,n[k]));});
        marker.innerHTML=`<rect x="${xs[i]-dx*.49}" y="${T}" width="${dx*.98}" height="${depth}" rx="3" fill="#ffffff15"/>`+
          (v>0?(bars?`<rect x="${xs[i]-w/2}" y="${y(v)}" width="${w}" height="${B-y(v)}" rx="${Math.min(3,w/2)}" fill="none" stroke="white" stroke-width="1.3"/>`:pin(xs[i],y(v),color)):'');
        const delta=Math.abs(v-avg);
        const diff=key==='mins'?(delta>=60?fmtHM(delta):delta+' min'):delta+({score:' pts',hrAvg:' bpm',rhr:' bpm',hrv:' ms'}[key]);
        $('#night-diff').textContent=!v?'No reading':v===avg?'At average':diff+(v>avg?' above avg':' below avg');
        $('#rec-readout').innerHTML=key==='mins'?(phase(n)?['Deep','REM','Other'].map((l,j)=>swatch(stageColors[j],l+' '+[n.deep,n.rem,100-n.deep-n.rem][j]+'%')).join(''):'Sleep stages unavailable'):
          key==='score'?'Sleep score out of 100':key==='hrAvg'?'Lowest sleeping heart rate · '+fmt('hrAvg',n.hrMin):
          key==='rhr'?'Resting heart rate · COROS daily reading':
          latestHrv?'Latest HRV · '+fmtMD(latestHrv[0])+' · '+fmt('hrv',latestHrv[1]):'No variability readings';
      }
      pick(state.index);
      attachScrub(svg,xs,pick);
      const move=step=>pick(Math.max(0,Math.min(nights.length-1,state.index+step)));
      $('#night-prev').onclick=()=>move(-1);
      $('#night-next').onclick=()=>move(1);
    }
    metricBar.onclick=e=>{
      const button=e.target.closest('button[data-night]');
      if(!button||button.dataset.night===state.key) return;
      state.key=button.dataset.night;
      drawSleep();
    };
    drawSleep();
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
  if(!plot.childElementCount) {
    plot.innerHTML=DIST_STEPS.map((_,i)=>`<button type="button" tabindex="${i?-1:0}"><i></i></button>`).join('');
    dashboardUI.series(plot,selectPace);
  }
  // Use unrounded pace so rounding at a split doesn't change the shape.
  MILE_WEIGHTS.forEach((weight,i)=>{
    const pace=secs*weight/WEIGHT_SUM;
    const bar=plot.children[i];
    bar.firstElementChild.style.height=Math.min(100,Math.max(0,50+(avg-pace)*5))+'%';
    bar.classList.toggle('quick',pace<avg);
    bar.dataset.pace=fmtPace(pace)+'/mi';
    bar.setAttribute('aria-label',(i===26?'Finish':'Mile '+(i+1))+' · '+bar.dataset.pace);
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
  if (paceIndex>=0) selectPace(paceIndex);
  const selectedMile = selectedPoints.get('elev-svg');
  if (selectedMile != null && $('#race-elapsed')) $('#race-elapsed').textContent = fmtTime(currentSplits.cum[selectedMile]);
  $('#goal-slider').setAttribute('aria-valuetext',fmtTime(secs));
}

let paceIndex=-1;
function selectPace(i) {
  const bars=$('#pace-profile').children;
  if(paceIndex>=0) bars[paceIndex].classList.remove('picked');
  bars[Math.max(0,paceIndex)].tabIndex=-1;
  bars[i].tabIndex=0;
  bars[i].classList.add('picked');
  paceIndex=i;
  $('#pace-selected').textContent=(i===26?'Finish':'Mi '+(i+1))+' · '+bars[i].dataset.pace+' · '+fmtTime(currentSplits.cum[i+1]);
  const active=i<8?0:i<17?1:i<22?2:3;
  Array.from($('#phase-grid').children).forEach((card,j)=>card.classList.toggle('phase-active',j===active));
}

function renderVentura() {
  $('#race-map').innerHTML = valleyMap();
  // Bring in the static relief only on first use. The route and labels
  // are immediately visible even when the image arrives over a slow link.
  const map = $('#race-map .valley');
  const relief = new Image();
  relief.decoding = 'async';
  relief.alt = '';
  relief.className = 'valley-relief';
  relief.src = 'assets/valley.webp';
  terrain = relief.decode().then(()=>{
    map.prepend(relief);
    if (!map.closest('[hidden],.staging') && relief.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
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
  const observer = new ResizeObserver(([entry]) => {
    if (!entry.contentRect.width || fit(entry.contentRect.width)===width) return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(render);
  });
  observer.observe(host);
  return () => { observer.disconnect(); cancelAnimationFrame(frame); };
}

// Boot
prepareDashboard();
bindWeekControls();
$('#go-pulse').onclick = () => setTab('pulse');
(() => {
  const hashTab = location.hash.slice(1);
  let savedTab = '';
  try { savedTab = localStorage.getItem(TAB_KEY) || ''; } catch {}
  const initialTab = VALID_TABS.has(hashTab) ? hashTab : (VALID_TABS.has(savedTab) ? savedTab : 'weeks');
  setTab(initialTab, { scroll: false });

})();
window.addEventListener('hashchange', () => {
  const t = location.hash.slice(1);
  if (VALID_TABS.has(t)) setTab(t, { updateHash: false });
});
watchUpdates();
