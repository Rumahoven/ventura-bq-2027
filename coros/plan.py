# Ventura Marathon BQ Build — 11 weeks (Mon Dec 7, 2026 – Sun Feb 21, 2027)
# Goal: 2:46:30–2:47:30 (safe Boston 2028 BQ, 0 B.A.A. downhill penalty on -931 ft net drop)
# Weekly layout: 6 run days (Mon–Sat), Sun full rest, 2x/wk 60m Z1 Peloton (Mon/Wed), Tue PM eccentric strength.
# kind: easy | quality | ml | long | bike | rest | race
W = [
 (1, "Return", "Recover", "2026-12-07", "Reset easy HR ≤ 140 bpm and restore aerobic rhythm after illness with zero workout stress.", [
  ("2026-12-07", "easy", "4.5 mi easy", 4.5, "HR <= 138–140. Optional 45–60 min Z1 Peloton (log as Indoor Bike)."),
  ("2026-12-08", "easy", "6.5 mi easy + strides", 6.5, "HR <= 140. Skip strides if easy HR is still > 142."),
  ("2026-12-09", "easy", "4.5 mi recovery + Z1 bike", 4.5, "Pure recovery, HR <= 136–138. 45–60 min Z1 Peloton (HR < 130)."),
  ("2026-12-10", "ml", "8 mi medium-long", 8.0, "Easy aerobic, HR <= 140–142."),
  ("2026-12-11", "easy", "4.5 mi easy", 4.5, "Conversational, HR <= 138."),
  ("2026-12-12", "long", "12 mi easy", 12.0, "Easy aerobic, HR <= 142. Carlsbad or Oceanside."),
  ("2026-12-13", "rest", "Rest", 0, "Full rest day.")]),

 (2, "Base + Sub-T", "Build", "2026-12-14", "Re-ignite lactate clearance (30 min sub-T) and rebuild 50+ mi aerobic durability + eccentric quad prep.", [
  ("2026-12-14", "easy", "5.5 mi easy + hill sprints", 5.5, "HR <= 138, finish with 6 x 12–15s steep hill sprints (90s walk). Optional 45–60 min Z1 bike."),
  ("2026-12-15", "quality", "8 mi · 6 × 5 min @ 6% incline", 8.0, "Indoor treadmill SWAP sub-T (no HR cap, govern by smooth breathing). WU: 10m @ 1–2% + 5m @ 8% easy. Main: 6 × 5m @ 6% w/ 90s easy jog @ 6% — Rep 1: 7.3 mph, Rep 2: 7.4, Rep 3–4: 7.5, Rep 5–6: 7.6 mph. CD: 12m @ 1%. PM: 15–20 min eccentric leg strength."),
  ("2026-12-16", "easy", "5 mi recovery + Z1 bike", 5.0, "Pure recovery, HR <= 136–138. 60 min Z1 Peloton (HR < 130)."),
  ("2026-12-17", "ml", "10.5 mi medium-long", 10.5, "Aerobic, HR <= 140–142. PM: 15 min low-DOMS glute/core."),
  ("2026-12-18", "easy", "5 mi easy + strides", 5.0, "HR <= 138, 6 × 20s strides with 0.55 mi left."),
  ("2026-12-19", "long", "16 mi · last 4 @ 6:45 → 6:28", 16.0, "Carlsbad South Coast. 12 mi easy, last 4 progressive 6:45 -> 6:28 (HR <= 162). Practice 80 g/h fueling."),
  ("2026-12-20", "rest", "Rest", 0, "Full rest day.")]),

 (3, "Threshold", "Build", "2026-12-21", "Push sub-threshold density to 40 min and layer your first 8 mi of controlled marathon pace under 165 bpm.", [
  ("2026-12-21", "easy", "6 mi easy + hill sprints", 6.0, "HR <= 138, 6 × 12–15s steep hill sprints. Optional 45–60 min Z1 bike."),
  ("2026-12-22", "quality", "11 mi · 4 × 10 min @ 6:14–6:20", 11.0, "2.0 mi WU, 4 × 10 min @ 6:14–6:20 (2 min jog @ 9:45), 2.0 mi CD. HR 158–164. PM: eccentric leg strength."),
  ("2026-12-23", "easy", "5.5 mi recovery + Z1 bike", 5.5, "Pure recovery, HR <= 136–138. 60 min Z1 Peloton (HR < 130)."),
  ("2026-12-24", "ml", "11.5 mi medium-long", 11.5, "Aerobic, HR <= 140–142. PM: 15 min low-DOMS glute/core."),
  ("2026-12-25", "easy", "6 mi easy + strides", 6.0, "Christmas Day easy 6 + 6 × 20s strides."),
  ("2026-12-26", "long", "18 mi · 2 × 4 mi @ 6:26–6:30", 18.0, "Carlsbad South Coast. 5 easy, 4 @ 6:26–6:30, 1 mi float @ 7:10, 4 @ 6:26–6:30, 4 easy. HR <= 165; fuel 80–90 g/h."),
  ("2026-12-27", "rest", "Rest", 0, "Full rest day.")]),

 (4, "Deload", "Build", "2026-12-28", "Absorb W2–W3 fatigue (-21% volume) while sharpening neuromuscular turnover with 4×1 mi @ 6:02–6:08.", [
  ("2026-12-28", "easy", "5 mi easy + strides", 5.0, "HR <= 138. Optional 45 min Z1 bike."),
  ("2026-12-29", "quality", "9 mi · 4 × 1 mi @ 6:02–6:08", 9.0, "2.2 mi WU, 4 × 1 mi @ 6:02–6:08 (2 min jog @ 9:45), 2.15 mi CD. Sharp deload intensity, lower duration (~24 min). PM: light strength."),
  ("2026-12-30", "easy", "4.5 mi recovery + Z1 bike", 4.5, "Pure recovery, HR <= 136. 45–60 min Z1 Peloton."),
  ("2026-12-31", "ml", "9 mi easy", 9.0, "Restorative aerobic, HR <= 140."),
  ("2027-01-01", "easy", "4.5 mi easy + strides", 4.5, "New Year's Day easy 4.5 + strides."),
  ("2027-01-02", "long", "14 mi easy", 14.0, "Truly restorative, HR <= 142."),
  ("2027-01-03", "rest", "Rest", 0, "Full rest day.")]),

 (5, "Power + Specific", "Specific", "2027-01-04", "Raise your 10K/threshold ceiling (36 min @ 6:00–6:06) and train Canova lactate clearance at MP on Oceanside.", [
  ("2027-01-04", "easy", "6.5 mi easy + hill sprints", 6.5, "HR <= 138, 6 × 12–15s steep hill sprints. Optional 45–60 min Z1 bike."),
  ("2027-01-05", "quality", "11 mi · 6 × 1 mi @ 6:00–6:06", 11.0, "2.0 mi WU, 6 × 1 mi @ 6:00–6:06 (2 min jog @ 9:45), 1.95 mi CD. ~36 min work on flattest stretch. PM: eccentric leg strength."),
  ("2027-01-06", "easy", "6 mi recovery + Z1 bike", 6.0, "Pure recovery, HR <= 136–138. 60 min Z1 Peloton."),
  ("2027-01-07", "ml", "12 mi medium-long", 12.0, "Aerobic, HR <= 140–142. Fuel 30–60g carbs. PM: low-DOMS glute/core."),
  ("2027-01-08", "easy", "6.5 mi easy + strides", 6.5, "HR <= 138, 6 × 20s strides."),
  ("2027-01-09", "long", "20 mi · 4 × (2 @ 6:24–6:28, 1 @ 7:05)", 20.0, "Oceanside Bike Path. 5 easy out, 4 × (2 mi @ 6:24–6:28 + 1 mi float @ 7:05), 3 easy. HR <= 165 on fast miles; 80–90 g/h fuel."),
  ("2027-01-10", "rest", "Rest", 0, "Full rest day.")]),

 (6, "Peak #1", "Peak", "2027-01-11", "Build unbroken threshold stamina (40 min via 2×20m) + Ojai quad durability on Carlsbad rolling hills.", [
  ("2027-01-11", "easy", "7.5 mi easy + hill sprints", 7.5, "HR <= 138, 6 × 12–15s steep hill sprints. Optional 45–60 min Z1 bike."),
  ("2027-01-12", "quality", "11 mi · 2 × 20 min @ 6:10–6:15", 11.0, "2.15 mi WU, 2 × 20 min @ 6:10–6:15 (3 min jog @ 9:45), 2.1 mi CD. 40 min unbroken threshold, HR <= 166. PM: eccentric leg strength."),
  ("2027-01-13", "easy", "6 mi recovery + Z1 bike", 6.0, "Pure recovery, HR <= 136–138. 60 min Z1 Peloton."),
  ("2027-01-14", "ml", "12.5 mi medium-long", 12.5, "Aerobic, HR <= 140–142. Fuel 30–60g carbs. PM: low-DOMS glute/core."),
  ("2027-01-15", "easy", "7 mi easy + strides", 7.0, "HR <= 138, 6 × 20s strides."),
  ("2027-01-16", "long", "20 mi · last 5 @ 6:35 → 6:24", 20.0, "Carlsbad South Coast. 15 mi rolling easy, last 5 progressive 6:35 -> 6:24 (HR <= 165). Rehearse 80–90 g/h fuel."),
  ("2027-01-17", "rest", "Rest", 0, "Full rest day.")]),

 (7, "Peak #2 · Gate", "Peak", "2027-01-18", "Peak 66-mi aerobic load and prove 2:46–2:47 readiness with 14 negative-split MP miles on Oceanside.", [
  ("2027-01-18", "easy", "7.5 mi easy", 7.5, "HR <= 138. No hill sprints this week; save legs for Sat. Optional 45 min Z1 bike."),
  ("2027-01-19", "quality", "11 mi · 3 × 10 min @ 6:12–6:18", 11.0, "2.9 mi WU, 3 × 10 min @ 6:12–6:18 (2 min jog @ 9:45), 2.85 mi CD. Controlled; arrive fresh for Sat. PM: eccentric leg strength."),
  ("2027-01-20", "easy", "6 mi recovery + Z1 bike", 6.0, "Pure recovery, HR <= 136–138. 60 min Z1 Peloton."),
  ("2027-01-21", "ml", "12.5 mi medium-long", 12.5, "Aerobic, HR <= 140–142. Fuel 30–60g carbs. Skip Thu strength this week."),
  ("2027-01-22", "easy", "7 mi easy + strides", 7.0, "HR <= 138, 6 × 20s strides."),
  ("2027-01-23", "long", "22 mi · 7 @ 6:27, 7 @ 6:21", 22.0, "Oceanside Bike Path (6:30 AM start + 3:45 AM breakfast rehearsal). 5 easy out, 7 @ 6:27 (HR <= 165), 7 inbound @ 6:21 (HR <= 166), 3 easy. 80–90 g/h fuel."),
  ("2027-01-24", "rest", "Rest", 0, "Full rest day.")]),

 (8, "Step-Down", "Specific", "2027-01-25", "Begin shedding peak fatigue (56 mi) while locking in 36 min threshold + 10 continuous MP miles 22 days out.", [
  ("2027-01-25", "easy", "6 mi easy", 6.0, "HR <= 138. Optional 45 min Z1 bike."),
  ("2027-01-26", "quality", "10 mi · 3 × 12 min @ 6:08–6:14", 10.0, "1.9 mi WU, 3 × 12 min @ 6:08–6:14 (2 min jog @ 9:45), 1.85 mi CD. 36 min threshold retention. PM: final eccentric leg strength of build."),
  ("2027-01-27", "easy", "5 mi recovery + Z1 bike", 5.0, "Pure recovery, HR <= 136. 45–60 min Z1 Peloton."),
  ("2027-01-28", "ml", "11 mi medium-long", 11.0, "Aerobic, HR <= 140–142. PM: light glute/core."),
  ("2027-01-29", "easy", "6 mi easy + strides", 6.0, "HR <= 138, 6 × 20s strides."),
  ("2027-01-30", "long", "18 mi · 10 @ 6:22–6:26", 18.0, "Oceanside Bike Path. 4 easy out, 10 @ 6:22–6:26 (HR <= 164, negative split inbound), 4 easy. 80–90 g/h fuel."),
  ("2027-01-31", "rest", "Rest", 0, "Full rest day.")]),

 (9, "Taper 1", "Taper", "2027-02-01", "Drop volume 27% (48 mi) and cut leg strength while keeping speed sharp (5×1 mi) and rehearsing 6:30 AM race start.", [
  ("2027-02-01", "easy", "5 mi easy", 5.0, "HR <= 138. Optional 45 min Z1 bike."),
  ("2027-02-02", "quality", "9.5 mi · 5 × 1 mi @ 6:00–6:06", 9.5, "1.85 mi WU, 5 × 1 mi @ 6:00–6:06 (2 min jog @ 9:45), 1.8 mi CD. ~30 min faster-than-threshold sharpness, 19 days out."),
  ("2027-02-03", "easy", "5 mi recovery + Z1 bike", 5.0, "Pure recovery, HR <= 136. 45 min Z1 Peloton."),
  ("2027-02-04", "ml", "9.5 mi easy", 9.5, "Aerobic, HR <= 140."),
  ("2027-02-05", "easy", "5 mi easy + strides", 5.0, "HR <= 138, 6 × 20s strides."),
  ("2027-02-06", "long", "14 mi · 7 @ 6:22–6:26", 14.0, "Oceanside Bike Path (6:30 AM start rehearsal #2). 4 easy, 7 @ 6:22–6:26 (HR <= 164), 3 easy. 15 days out."),
  ("2027-02-07", "rest", "Rest", 0, "Full rest day.")]),

 (10, "Taper 2", "Taper", "2027-02-08", "Supercompensate (-42% volume) with crisp low-fatigue speed (5×1 km) so legs feel springy without burning glycogen.", [
  ("2027-02-08", "easy", "4 mi easy", 4.0, "HR <= 138."),
  ("2027-02-09", "quality", "8 mi · 5 × 1 km @ 5:50–5:56", 8.0, "2.05 mi WU, 5 × 1 km @ 5:50–5:56 (2 min jog @ 9:45), 2.0 mi CD. Pure speed, low fatigue (~18 min work), 12 days out."),
  ("2027-02-10", "easy", "4.5 mi recovery + Z1 bike", 4.5, "Pure recovery, HR <= 136. 30–40 min easy Z1 spin."),
  ("2027-02-11", "easy", "7 mi easy", 7.0, "Easy aerobic, HR <= 138."),
  ("2027-02-12", "easy", "4.5 mi easy + strides", 4.5, "HR <= 138, 6 × 20s strides."),
  ("2027-02-13", "long", "10 mi · 4 @ 6:24", 10.0, "3 easy, 4 @ 6:24 (HR <= 162), 3 easy. 8 days out: controlled dress rehearsal."),
  ("2027-02-14", "rest", "Rest", 0, "Full rest day.")]),

 (11, "Ventura", "Race", "2027-02-15", "Top off muscle glycogen (carb-load Thu–Sat), keep legs primed with 3×1 mi @ MP, and execute 2:46–2:47.", [
  ("2027-02-15", "easy", "4.5 mi easy", 4.5, "HR <= 138."),
  ("2027-02-16", "quality", "6.5 mi · 3 × 1 mi @ 6:24", 6.5, "2.0 mi WU, 3 × 1 mi @ 6:22–6:26 (2 min jog @ 9:45), 1.1 mi CD. Smooth rhythm prime."),
  ("2027-02-17", "easy", "4 mi easy + strides", 4.0, "HR <= 138, 4 × 20s strides."),
  ("2027-02-18", "easy", "3 mi easy", 3.0, "Start carb-load (8–10 g/kg/day)."),
  ("2027-02-19", "rest", "Rest / travel to Ventura", 0, "Stay off feet, hydrate with electrolytes."),
  ("2027-02-20", "easy", "2.5 mi shakeout + strides", 2.5, "2 mi easy + 4 × 20s strides. Early dinner & sleep."),
  ("2027-02-21", "race", "Ventura Marathon · 26.2 mi", 26.2, "Goal 2:46:30–2:47:30. Mi 1–9 (Ojai): 6:28–6:33 (float Mi 8 +66ft to 6:35–6:42, HR <= 164). Mi 9–21 (Bike Path): 6:17–6:22 (180+ spm, HR <= 166). Mi 21–26.2 (Flat coast): defend 6:19–6:25. Fuel 80–90 g/h.")]),
]

NOTES = {
 1: "0 min quality · 40 mi easy + strides",
 2: "30 min sub-T + 4 mi progression",
 3: "40 min sub-T + 8 mi MP",
 4: "24 min sharp 10K/T · deload",
 5: "36 min @ 6:00–6:06 + 8 mi MP / 4 mi float",
 6: "40 min unbroken T + 5 mi progressive",
 7: "30 min sub-T + 14 mi MP gate",
 8: "36 min threshold + 10 mi MP",
 9: "30 min @ 6:00–6:06 + 7 mi MP",
 10: "18 min fast 5K/10K + 4 mi MP",
 11: "19 min MP prime → 26.2 mi race",
}

# Pre-Oct 2026 historical load snapshot (Jul 5 – Sep 15) preserved for long-term chart continuity
LOAD_HIST = """Jul 5 43 60|Jul 7 42 59|Jul 9 31 59|Jul 11 29 58|Jul 13 21 58|Jul 15 31 59|Jul 17 39 60|Jul 19 56 64|Jul 21 61 66|Jul 23 93 74|Jul 25 94 76|Jul 27 81 75|Jul 29 79 75|Jul 31 82 76|Aug 1 109 80|Aug 2 93 78|Aug 3 89 78|Aug 4 98 80|Aug 6 87 78|Aug 8 114 83|Aug 10 94 81|Aug 11 105 83|Aug 13 95 82|Aug 15 111 86|Aug 18 93 84|Aug 20 83 82|Aug 21 85 82|Aug 23 84 82|Aug 26 81 82|Aug 27 92 84|Aug 28 91 84|Aug 29 131 90|Aug 30 112 88|Aug 31 105 88|Sep 1 119 90|Sep 2 102 88|Sep 3 112 90|Sep 4 112 91|Sep 5 139 96|Sep 6 119 93|Sep 7 115 93|Sep 8 124 95|Sep 9 106 93|Sep 10 114 95|Sep 11 112 95|Sep 12 142 100|Sep 13 122 98|Sep 14 113 97|Sep 15 107 97"""
