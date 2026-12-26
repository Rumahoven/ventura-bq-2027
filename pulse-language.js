// Presentation only. Leave the synced plan and workout matching untouched.
(() => {
  const purposes = [
    'Ease back into running after illness. Keep easy runs at 140 beats per minute or less and skip hard workouts.',
    'Build back to 50 or more miles, run 30 minutes just below a hard effort and strengthen your thighs for downhill running.',
    'Run 40 minutes at a controlled, comfortably hard effort on Tuesday. On Saturday, run two 4-mile stretches at marathon pace. Keep your heart rate at or below 165 beats per minute.',
    'Run 21% less to recover from weeks 2 and 3. Keep some speed with four one-mile repeats at 6:02–6:08 per mile.',
    'Build speed with 36 minutes at 6:00–6:06 per mile. In Oceanside, practice recovering at a steady jog between miles at marathon pace.',
    'Run two steady 20-minute efforts for 40 minutes of hard running. Use the rolling hills in Carlsbad to prepare your thighs for Ojai.',
    'Reach 66 miles this week. In Oceanside, test your 2:46–2:47 goal with 14 miles at marathon pace, running the second half faster.',
    'Cut back to 56 miles. Keep 36 minutes of sustained hard running and practice 10 miles straight at marathon pace 22 days before the race.',
    'Run 48 miles, 27% below peak, and stop leg strength work. Keep your speed with five one-mile repeats and practice starting at 6:30 AM.',
    'Run 42% less than your peak week to save energy. Keep your legs quick with five short efforts of one kilometer each.',
    'Eat extra carbohydrates Thursday through Saturday. Run three one-mile repeats at marathon pace early in the week, then aim for 2:46–2:47 on race day.'
  ];

  // Match only known text so future schedule changes retain their new targets.
  const originalFocus = [
    "Reset easy HR ≤ 140 bpm and restore aerobic rhythm after illness with zero workout stress.",
    "Re-ignite lactate clearance (30 min sub-T) and rebuild 50+ mi aerobic durability + eccentric quad prep.",
    "Push sub-threshold density to 40 min and layer your first 8 mi of controlled marathon pace under 165 bpm.",
    "Absorb W2–W3 fatigue (-21% volume) while sharpening neuromuscular turnover with 4×1 mi @ 6:02–6:08.",
    "Raise your 10K/threshold ceiling (36 min @ 6:00–6:06) and train Canova lactate clearance at MP on Oceanside.",
    "Build unbroken threshold stamina (40 min via 2×20m) + Ojai quad durability on Carlsbad rolling hills.",
    "Peak 66-mi aerobic load and prove 2:46–2:47 readiness with 14 negative-split MP miles on Oceanside.",
    "Begin shedding peak fatigue (56 mi) while locking in 36 min threshold + 10 continuous MP miles 22 days out.",
    "Drop volume 27% (48 mi) and cut leg strength while keeping speed sharp (5×1 mi) and rehearsing 6:30 AM race start.",
    "Supercompensate (-42% volume) with crisp low-fatigue speed (5×1 km) so legs feel springy without burning glycogen.",
    "Top off muscle glycogen (carb-load Thu–Sat), keep legs primed with 3×1 mi @ MP, and execute 2:46–2:47."
  ];

  function planEnglish(input) {
    const s = String(input ?? '');
    if (s === 'Steady aerobic base with lighter race-pace volume inside long runs.')
      return 'Mostly steady running, with fewer miles at race pace on long runs.';
    if (s === 'Short turnaround with 2× more race-pace miles per long run; peaked at 21 mi @ 152 bpm.')
      return 'A shorter build with twice as many race-pace miles per long run. Your longest run was 21 miles at 152 bpm.';
    if (s === 'Higher weekly volume (50+ mi/wk), sub-threshold Tuesdays, and 53+ race-pace long-run miles.')
      return 'The plan calls for 50+ miles a week, controlled speed on Tuesdays and 53+ miles at race pace across your long runs.';
    const index = originalFocus.indexOf(s);
    if (index >= 0) return purposes[index];

    if (s === "Indoor treadmill SWAP sub-T (no HR cap, govern by smooth breathing). WU: 10m @ 1–2% + 5m @ 8% easy. Main: 6 × 5m @ 6% w/ 90s easy jog @ 6% — Rep 1: 7.3 mph, Rep 2: 7.4, Rep 3–4: 7.5, Rep 5–6: 7.6 mph. CD: 12m @ 1%. PM: 15–20 min eccentric leg strength.") {
      return 'Use a treadmill instead. Run at a comfortably hard effort, keeping your breathing smooth with no heart rate limit. Warm up for 10 minutes at a 1–2% incline, then 5 easy minutes at 8%. Run six 5-minute efforts at 6%, jogging easily for 90 seconds at 6% between efforts. Run the first at 7.3 mph, the second at 7.4 mph, the third and fourth at 7.5 mph and the last two at 7.6 mph. Cool down for 12 minutes at 1%. In the evening, do 15–20 minutes of leg strength exercises, lowering the weight slowly.';
    }
    if (s === "Goal 2:46:30–2:47:30. Mi 1–9 (Ojai): 6:28–6:33 (float Mi 8 +66ft to 6:35–6:42, HR <= 164). Mi 9–21 (Bike Path): 6:17–6:22 (180+ spm, HR <= 166). Mi 21–26.2 (Flat coast): defend 6:19–6:25. Fuel 80–90 g/h.") {
      return 'Aim to finish in 2:46:30–2:47:30. Miles 1–9 in Ojai, run 6:28–6:33 per mile and keep your heart rate at or below 164 beats per minute. Let yourself slow to 6:35–6:42 on the 66-foot climb in mile 8. Miles 9–21 on the bike path, run 6:17–6:22 per mile at 180 or more steps per minute with your heart rate at or below 166. Miles 21–26.2 on the flat coast, hold 6:19–6:25 per mile. Take in 80–90 grams of carbohydrates per hour.';
    }

    return s
      // Weekly workout summaries
      .replace('0 min quality · 40 mi easy','No hard workouts · 40 easy miles')
      .replace('4 mi progression','4 miles getting gradually faster')
      .replace('24 min sharp 10K/T · deload','24 minutes near 10K race effort in a lighter week')
      .replace('40 min unbroken T','Two 20-minute efforts at a hard, steady pace')
      .replace('5 mi progressive','5 miles getting gradually faster')
      .replace('mi MP gate','miles at marathon pace to test your goal')
      .replace('18 min fast 5K/10K','18 minutes at 5K to 10K race effort')
      .replace('19 min MP prime → 26.2 mi race','19 minutes practicing marathon pace, then the 26.2-mile race')
      .replace(/\bsub-T\b/gi,'at a comfortably hard effort')
      .replace(/(\d+) mi MP/g,'$1 miles at marathon pace')
      .replace(' / 4 mi float',' with 4 steady miles between efforts')
      .replace('36 min threshold retention','36 minutes to maintain your ability to hold a hard pace')
      .replace('36 min threshold','36 minutes at a hard, steady effort')
      // Individual workouts
      .replace('Pure recovery,','Run very easily.')
      .replace(/^(Easy aerobic|Aerobic|Restorative aerobic|Truly restorative|Conversational),/,'Run at a pace where you can talk.')
      .replace('Skip strides if easy HR is still > 142','Skip strides if your heart rate is still above 142 beats per minute at an easy pace')
      .replace(/HR <= (\d+(?:–\d+)?)/g,'Heart rate limit of $1 beats per minute')
      .replace('HR < 130','heart rate below 130 beats per minute')
      .replace(/HR (\d+–\d+)/g,'Heart rate of $1 beats per minute')
      .replace(/([,(] )Heart rate/g,'$1heart rate')
      .replace('PM:','In the evening, do')
      .replace('final eccentric leg strength of build','your last leg strength session with slow lowering movements before the race')
      .replace('eccentric leg strength','leg strength exercises with slow lowering movements')
      .replace('low-DOMS glute/core','gentle hip and core exercises to avoid soreness')
      .replace('light glute/core','light hip and core exercises')
      .replace('light strength','light strength exercises')
      .replace('Thu strength','Thursday strength work')
      .replace('for Sat.', 'for Saturday.')
      .replace('Controlled; arrive fresh','Keep the effort controlled to stay fresh')
      .replace('Z1 bike','very easy cycling in zone 1')
      .replace('Z1 Peloton','very easy cycling on the Peloton in zone 1')
      .replace('easy Z1 spin','very easy cycling in zone 1')
      .replace('shakeout','short easy run')
      .replace('medium-long','steady run at an easy effort')
      .replace('mi recovery','mi very easy')
      .replace('Christmas Day easy 6','Christmas Day, run 6 easy miles')
      .replace("New Year's Day easy 4.5","On New Year's Day, run 4.5 easy miles")
      .replace('Sharp deload intensity, lower duration (~24 min)','Keep the pace quick but limit the hard running to about 24 minutes')
      .replace('~36 min work on flattest stretch','Run the 36 minutes of faster work on the flattest stretch')
      .replace('40 min unbroken threshold','40 minutes total at a hard, steady pace')
      .replace('~30 min faster-than-threshold sharpness','About 30 minutes slightly faster than your usual sustained hard effort')
      .replace('Pure speed, low fatigue (~18 min work)','Run fast for about 18 minutes total without tiring yourself out')
      .replace('Smooth rhythm prime','Practice a smooth, steady rhythm')
      .replace('controlled dress rehearsal','practice your race routine at a controlled effort')
      .replace(/(\d+) days out/g,'$1 days before the race')
      .replace('negative split inbound','run the return leg faster')
      .replace('7 inbound','7 miles on the way back')
      .replace('start rehearsal #2','start practice, second time')
      .replace('breakfast rehearsal','practice breakfast')
      .replace('Start carb-load (8–10 g/kg/day)','Start eating extra carbohydrates (8–10 grams per kilogram of body weight per day)')
      .replace('Fuel 30–60g carbs','Take in 30–60 grams of carbohydrates')
      .replace(/(?:Practice |Rehearse )?(80(?:–90)?) g\/h fuel(?:ing)?/g,(match,g)=>
        (match.startsWith('80')?'Take in ':'Practice taking in ')+g+' grams of carbohydrates per hour')
      .replace('fuel 80–90 g/h','take in 80–90 grams of carbohydrates per hour')
      // Distances, repeats, paces and recoveries
      .replace(/([\d.]+) mi WU/g,'Warm up for $1 miles')
      .replace(/([\d.]+) mi CD/g,'cool down for $1 miles')
      .replace(/(\d+) min jog @ (\d+:\d+)/g,'jog for $1 minutes at $2 per mile between efforts')
      .replace(/(\d+) mi float/g,'$1 steady mile')
      .replace(/(\d+) mi rolling easy/g,'$1 easy miles on rolling hills')
      .replace(/(\d+) easy out/g,'$1 easy miles on the way out')
      .replace(/(\d+) easy(?=[,.])/g,'$1 easy miles')
      .replace(/last (\d+) progressive (\d+:\d+) -> (\d+:\d+)/g,'gradually speed up over the last $1 miles from $2 to $3 per mile')
      .replace(/last (\d+) @ (\d+:\d+) → (\d+:\d+)/g,'last $1 miles getting faster from $2 to $3 per mile')
      .replace(/(\d+) × 1 mi @/g,'$1 one-mile repeats @')
      .replace(/(\d+) × 1 km @/g,'$1 one-kilometer repeats @')
      .replace(/(\d+) × (\d+) mi @/g,(_,n,mi)=>(n==='2'?'two':n)+' '+mi+'-mile stretches @')
      .replace(/(\d+) × (\d+) min @/g,'$1 $2-minute repeats @')
      .replace(/(\d+) (?:×|x) (\d+(?:–\d+)?)s/g,'$1 × $2 seconds of')
      .replace(/(\d+) × (\d+(?:–\d+)?) seconds of steep hill sprints/g,'$1 steep hill sprints lasting $2 seconds each')
      .replace(/(\d+) × (\d+) seconds of strides/g,'$1 relaxed bursts of speed lasting $2 seconds each')
      .replace('90s walk','walk for 90 seconds')
      .replace('4 × (','4 rounds of (')
      .replace(/(\d+) @/g,(_,n)=>n+(n==='1'?' mile @':' miles @'))
      .replace(/ @ (\d+:\d+(?:–\d+:\d+)?)/g,' at $1 per mile')
      .replace(' @ 6% incline',' at a 6% incline')
      .replace(/\bmin\b/g,'minutes')
      .replace(/\bstrides\b/g,'short, relaxed bursts of speed')
      .replace(/ \+ /g,' plus ')
      .replace(/\bmi\b/g,'miles')
      .replace('minutes gentle','minutes of gentle')
      .replace('minutes very easy','minutes of very easy')
      .replace('(Heart rate','(heart rate')
      .replace('beats per minute, finish','beats per minute. Finish')
      .replace(/beats per minute, (\d+)/,'beats per minute. Do $1')
      .replace(/(Warm up for [\d.]+ miles), /,'$1. Run ')
      .replace(' · two ', ' · Two ')
      .replace('), cool down','). Cool down')
      .replace('days before the race: practice','days before the race. Practice')
      .replace(/; /g,'. ')
      .replace(/\. ([a-z])/g,(_,c)=>'. '+c.toUpperCase());
  }

  window.planEnglish = planEnglish;
  window.weekFocus = w => w?.focus ? planEnglish(w.focus) : purposes[w?.n-1] || '';
})();
