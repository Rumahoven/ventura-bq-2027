// Translate the Ventura plan's long-run prescriptions into distance-based steps.
// The text in D is always the source for full session instructions.
window.pulseSessions = function pulseSessions(data) {
  const days = data.weeks.flatMap(w => w.days);
  const byDate = new Map(days.map(d => [d.date,d]));
  const sessions = days.filter(d => ['long','quality','race','key'].includes(d.kind));
  const next = sessions.find(d => d.date > data.asof ||
    (d.date === data.asof && !data.runs.some(r=>r.date===d.date)));
  const schedule = {
    '2026-12-26': [5,[4,'6:26–6:30'],[1,'7:10','Steady'],[4,'6:26–6:30'],4],
    '2027-01-02': [14],
    '2027-01-09': [5,...Array(4).fill([[2,'6:24–6:28'],[1,'7:05','Steady']]).flat(),3],
    '2027-01-16': [15,[5,'6:35 → 6:24','Progression']],
    '2027-01-23': [5,[7,'6:27'],[7,'6:21'],3],
    '2027-01-30': [4,[10,'6:22–6:26'],4],
    '2027-02-06': [4,[7,'6:22–6:26'],3],
    '2027-02-13': [3,[4,'6:24'],3],
    '2027-02-21': [[9,'6:28–6:33','Ojai'],[12,'6:17–6:22','Bike path'],[5.2,'6:19–6:25','Coast']]
  };
  function steps(day){
    if(!day) return [];
    const series = schedule[day.date];
    if(series && Math.abs(series.reduce((s,x)=>s+(x[0]||x),0)-day.mi)<.01){
      return series.map(s=>Array.isArray(s)
        ? {weight:s[0],label:s[0]+' mi',target:s[1]+'/mi',name:s[2]||'Work',level:s[2]==='Steady' ? .48 : 1}
        : {weight:s,label:s+' mi',target:'Easy',name:'Easy',level:.22});
    }
    // Repetitions use minutes to compare different units with the jog recovery.
    const reps = day.detail.match(/(\d+) × ([\d.]+) (min|mi|km) @ (\d+:\d+(?:–\d+:\d+)?) \((\d+) min jog @ (\d+:\d+)\)/);
    if(!reps) return [];
    const [,count,amount,unit,pace,jog,slow]=reps;
    const [m,s]=pace.split('–')[0].split(':').map(Number);
    const work = unit==='min'? +amount : +amount*(m+s/60)/(unit==='km'?1.609344:1);
    return Array.from({length:2*count-1},(_,i)=>i%2
      ? {weight:+jog,label:jog+' min',target:slow+'/mi',name:'Jog',level:.18}
      : {weight:work,label:amount+' '+unit,target:pace+'/mi',name:'Rep '+(i/2+1),level:1});
  }
  const key = data.runs.filter(r=>r.date<=data.asof && r.splits?.length &&
    (r.mi>=12 || ['long','quality','race'].includes(byDate.get(r.date)?.kind) ||
     /threshold|sub-t|interval|rehearsal|fitness test|at (5k|10k) pace/i.test(r.name))).slice().reverse();
  // Only score a rep if the count and lap lengths match the prescription.
  function compare(run){
    const plan=byDate.get(run.date);
    const prescribed=plan?.kind==='quality' && steps(plan).filter(s=>s.level===1);
    if(!prescribed?.length) return null;
    const [amount,unit]=prescribed[0].label.split(' ');
    const target=prescribed[0].target.match(/(\d+):(\d+)–(\d+):(\d+)/);
    if(!target) return null;
    const fast=+target[1]*60 + +target[2], slow=+target[3]*60 + +target[4];
    const work=run.splits.filter(([mi,pace])=>{
      const measure=unit==='min'?mi*pace/60:unit==='km'?mi*1.609344:mi;
      return Math.abs(measure-amount) <= .05*amount;
    });
    if(work.length!==prescribed.length) return null;
    const cap=plan.detail.match(/HR (?:\d+–|<= )(\d+)/)?.[1];
    return {work,fast,slow,cap:cap?Number(cap):null,
      hit:work.filter(s=>s[1]>=fast && s[1]<=slow).length,
      over:cap?work.filter(s=>s[2]>+cap).length:null};
  }
  return {byDate, next, steps, key, compare};
};
