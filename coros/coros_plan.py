"""Structured COROS training plan for Ventura Marathon BQ Build (Mon Dec 7, 2026 – Sun Feb 21, 2027).
Writes coros_plan.json for createTrainingPlan. Paces are per mile and converted to sec/km.
Watch ergonomics:
- Easy runs capped by HR (125–140), recovery runs (120–138), medium-longs (128–142).
- Timed rests stay timed with NO HR target.
- Cool-downs have NO HR target.
- Intervals use (n-1) paired reps + final work rep so there is no extra trailing rest before cool-down.
- Strides start with 0.55 mi left: 6 x 20s @ 5:00–5:45 with 30s standing rest (no target) + 0.1 mi CD.
"""
import json, os

MI = 1609

def pk(mmss):  # "6:24" per mile -> sec/km
    m, s = mmss.split(':')
    return round((int(m) * 60 + int(s)) / 1.609344)

def pace(a, b=None):
    b = b or a
    return dict(intensityType=2, intensityValueStart=pk(a), intensityValueEnd=pk(b))

EASY = dict(intensityType=1, intensityValueStart=125, intensityValueEnd=140)
REC  = dict(intensityType=1, intensityValueStart=120, intensityValueEnd=138)
ML   = dict(intensityType=1, intensityValueStart=128, intensityValueEnd=142)
LONG = dict(intensityType=1, intensityValueStart=128, intensityValueEnd=144)

def sec(t, dist=None, time=None, **inten):
    d = dict(sectionType=t, targetType=1 if dist else 2, targetValue=int(round(dist if dist else time)))
    d.update(inten)
    return d

def wu(mi): return sec(1, mi * MI, **EASY)
def cd(mi): return sec(4, mi * MI)  # no HR target
def run(mi, **i): return sec(2, mi * MI, **(i or EASY))
def jog(s): return sec(3, time=s)   # timed recovery, no HR target
def reps(n, *sets): return dict(intervalGroup=True, repeats=n, sets=list(sets))

def clean_intervals(n, work_sec, rest_s):
    """Avoids COROS trailing rest after final rep: (n-1) x (work + rest), then final work."""
    if n <= 1:
        return [work_sec]
    return [reps(n - 1, work_sec, jog(rest_s)), work_sec]

def strides_block(n=6):
    return [reps(n - 1, sec(2, time=20, **pace('5:00', '5:45')), jog(30)),
            sec(2, time=20, **pace('5:00', '5:45'))]

def course(day, name, desc, sections, sport=1):
    return dict(dayNo=day, sportType=sport, courseName=name, courseDescription=desc, sections=sections)

def easy(day, mi, strides=False, hill_sprints=False, recovery=False, name=None):
    if strides:
        n_str = 4 if mi <= 4.0 else 6
        rem = round(mi - (0.38 if n_str == 4 else 0.55), 2)
        return course(
            day, name or f"Easy {mi:g} + strides",
            f"Easy {mi:g} mi with heart rate 125–140, then start {n_str} × 20s strides at 5:00–5:45 (fast, relaxed) with 30s standing rest, no target. Finish with 0.1 mi easy.",
            [run(rem, **EASY), *strides_block(n_str), cd(0.1)]
        )
    if hill_sprints:
        return course(
            day, name or f"Easy {mi:g} + hill sprints",
            f"Easy {mi:g} mi with heart rate 125–140. After finishing, do 6 × 12–15s steep hill sprints with 90s walk recovery.",
            [run(mi, **EASY)]
        )
    if recovery:
        return course(
            day, name or f"Recovery {mi:g}",
            f"Pure recovery {mi:g} mi. Keep heart rate 120–138; slow down on hills. Pair with 45–60 min easy Zone 1 Peloton spin.",
            [run(mi, **REC)]
        )
    return course(
        day, name or f"Easy {mi:g}",
        f"Conversational {mi:g} mi. Heart rate 125–140; slow down on hills to stay in range.",
        [run(mi, **EASY)]
    )

def ml(day, mi, extra=""):
    desc = f"Medium-long {mi:g} mi aerobic run. Keep heart rate 128–142; relax on hills."
    if extra:
        desc += " " + extra
    return course(day, f"Medium-long {mi:g}", desc, [run(mi, **ML)])

C = []

# W1: Dec 7–13 (Return, 40 mi) — dayNo 0..6
C += [
    easy(0, 4.5),
    easy(1, 6.5, strides=True, name="Easy 6.5 + strides"),
    easy(2, 4.5, recovery=True),
    ml(3, 8),
    easy(4, 4.5),
    course(5, "Long 12 easy", "12 mi easy aerobic at heart rate 128–144. Carlsbad or Oceanside.", [run(12, **LONG)]),
]

# W2: Dec 14–20 (Base + Sub-T, 52 mi) — dayNo 7..13
C += [
    easy(7, 5.5, hill_sprints=True),
    course(8, "Indoor Uphill Sub-T · 6 × 5 min @ 6%",
           "Start in Indoor Run mode on treadmill. 15 min easy warm-up (last 5 min at 8% incline, HR 125–140), then 6 × 5 min at 6% incline (7.3–7.7 mph, govern by HR 158–164, cap 166) with 90s easy jog recovery at 6% incline, then 12 min easy cool-down at 1%. PM: 15–20 min eccentric leg strength.",
           [sec(1, time=900, **EASY), *clean_intervals(6, sec(2, time=300, intensityType=1, intensityValueStart=158, intensityValueEnd=164), 90), sec(4, time=720)]),
    easy(9, 5, recovery=True),
    ml(10, 10.5, "PM: 15 min low-DOMS glute/core."),
    easy(11, 5, strides=True),
    course(12, "16 mi progression",
           "Carlsbad South Coast. 12 mi easy (HR 128–144), then 4 mi progressive: 6:45, 6:39, 6:34, 6:28 (HR <= 162). Practice 80 g/h fueling.",
           [run(12, **LONG), run(1, **pace('6:42', '6:48')), run(1, **pace('6:36', '6:42')), run(1, **pace('6:31', '6:37')), run(1, **pace('6:25', '6:31'))]),
]

# W3: Dec 21–27 (Threshold, 58 mi) — dayNo 14..20
C += [
    easy(14, 6, hill_sprints=True),
    course(15, "Sub-T 4 × 10 min (11 mi)",
           "2.0 mi warm-up, 4 × 10 min at 6:14–6:20 with 2 min easy jogs (~9:45/mi), 2.0 mi cool-down. Keep HR 158–164. Exact 11 mi. PM: eccentric leg strength.",
           [wu(2.0), *clean_intervals(4, sec(2, time=600, **pace('6:14', '6:20')), 120), cd(2.0)]),
    easy(16, 5.5, recovery=True),
    ml(17, 11.5, "PM: 15 min low-DOMS glute/core."),
    easy(18, 6, strides=True),
    course(19, "18 mi · 2 × 4 mi MP",
           "Carlsbad South Coast. 5 mi easy, 4 mi at 6:26–6:30, 1 mi float at 7:10, 4 mi at 6:26–6:30, 4 mi easy. Hold HR <= 165 on MP miles; fuel 80–90 g/h.",
           [wu(5), run(4, **pace('6:26', '6:30')), run(1, **pace('7:05', '7:15')), run(4, **pace('6:26', '6:30')), cd(4)]),
]

# W4: Dec 28–Jan 3 (Deload, 46 mi) — dayNo 21..27
C += [
    easy(21, 5, strides=True),
    course(22, "4 × 1 mi sharp (9 mi)",
           "2.2 mi warm-up, 4 × 1 mi at 6:02–6:08 with 2 min easy jogs (~9:45/mi), 2.15 mi cool-down. Sharp deload intensity, lower duration (~24 min work). Exact 9 mi.",
           [wu(2.2), *clean_intervals(4, run(1, **pace('6:02', '6:08')), 120), cd(2.15)]),
    easy(23, 4.5, recovery=True),
    ml(24, 9, "Restorative deload week."),
    easy(25, 4.5, strides=True),
    course(26, "Long 14 easy", "14 mi truly restorative at heart rate 128–142.", [run(14, **LONG)]),
]

# W5: Jan 4–10 (Power + Specific, 62 mi) — dayNo 28..34
C += [
    easy(28, 6.5, hill_sprints=True),
    course(29, "6 × 1 mi @ 10K/T (11 mi)",
           "2.0 mi warm-up, 6 × 1 mi at 6:00–6:06/mi with 2 min easy jogs (~9:45/mi), 1.95 mi cool-down. ~36 min work on flattest stretch. Exact 11 mi. PM: eccentric leg strength.",
           [wu(2.0), *clean_intervals(6, run(1, **pace('6:00', '6:06')), 120), cd(1.95)]),
    easy(30, 6, recovery=True),
    ml(31, 12, "Fuel 30–60g carbs. PM: low-DOMS glute/core."),
    easy(32, 6.5, strides=True),
    course(33, "20 mi · 4 × (2 on, 1 float)",
           "Oceanside Bike Path. 5 mi easy out, 4 × (2 mi at 6:24–6:28 + 1 mi float at 7:05), 3 mi easy. Hold HR <= 165 on fast miles; fuel 80–90 g/h.",
           [wu(5), reps(4, run(2, **pace('6:24', '6:28')), sec(3, MI, **pace('7:00', '7:10'))), cd(3)]),
]

# W6: Jan 11–17 (Peak #1, 64 mi) — dayNo 35..41
C += [
    easy(35, 7.5, hill_sprints=True),
    course(36, "Threshold 2 × 20 min (11 mi)",
           "2.15 mi warm-up, 2 × 20 min at 6:10–6:15/mi with 3 min easy jog (~9:45/mi), 2.1 mi cool-down. 40 min unbroken threshold, HR <= 166. Exact 11 mi. PM: eccentric leg strength.",
           [wu(2.15), *clean_intervals(2, sec(2, time=1200, **pace('6:10', '6:15')), 180), cd(2.1)]),
    easy(37, 6, recovery=True),
    ml(38, 12.5, "Fuel 30–60g carbs. PM: low-DOMS glute/core."),
    easy(39, 7, strides=True),
    course(40, "20 mi · last 5 progressive",
           "Carlsbad South Coast. 15 mi rolling easy, then 5 mi getting faster: 6:35, 6:32, 6:30, 6:27, 6:24 (HR <= 165). Rehearse 80–90 g/h fuel.",
           [run(15, **LONG), run(1, **pace('6:33', '6:37')), run(1, **pace('6:30', '6:34')), run(1, **pace('6:28', '6:32')), run(1, **pace('6:25', '6:29')), run(1, **pace('6:22', '6:26'))]),
]

# W7: Jan 18–24 (Peak #2 · Gate, 66 mi) — dayNo 42..48
C += [
    easy(42, 7.5),
    course(43, "Sub-T 3 × 10 min (11 mi)",
           "2.9 mi warm-up, 3 × 10 min at 6:12–6:18 with 2 min easy jogs (~9:45/mi), 2.85 mi cool-down. Controlled so legs are fresh for Sat dress rehearsal. Exact 11 mi. PM: eccentric leg strength.",
           [wu(2.9), *clean_intervals(3, sec(2, time=600, **pace('6:12', '6:18')), 120), cd(2.85)]),
    easy(44, 6, recovery=True),
    ml(45, 12.5, "Fuel 30–60g carbs. Skip Thu strength this week."),
    easy(46, 7, strides=True),
    course(47, "22 mi Dress Rehearsal",
           "Oceanside Bike Path (6:30 AM start + 3:45 AM breakfast rehearsal). 5 mi easy out, 7 mi at 6:27 (HR <= 165), 7 mi inbound at 6:21 (HR <= 166), 3 mi easy. Race kit, 80–90 g/h fuel.",
           [wu(5), run(7, **pace('6:25', '6:29')), run(7, **pace('6:19', '6:23')), cd(3)]),
]

# W8: Jan 25–31 (Step-Down, 56 mi) — dayNo 49..55
C += [
    easy(49, 6),
    course(50, "Threshold 3 × 12 min (10 mi)",
           "1.9 mi warm-up, 3 × 12 min at 6:08–6:14 with 2 min easy jogs (~9:45/mi), 1.85 mi cool-down. 36 min threshold retention. Exact 10 mi. PM: final eccentric leg strength of build.",
           [wu(1.9), *clean_intervals(3, sec(2, time=720, **pace('6:08', '6:14')), 120), cd(1.85)]),
    easy(51, 5, recovery=True),
    ml(52, 11, "PM: light glute/core."),
    easy(53, 6, strides=True),
    course(54, "18 mi · 10 @ MP",
           "Oceanside Bike Path (22 days out). 4 mi easy out, 10 mi at 6:22–6:26 (HR <= 164, negative split inbound), 4 mi easy. Fuel 80–90 g/h.",
           [wu(4), run(10, **pace('6:22', '6:26')), cd(4)]),
]

# W9: Feb 1–7 (Taper 1, 48 mi) — dayNo 56..62
C += [
    easy(56, 5),
    course(57, "5 × 1 mi sharp (9.5 mi)",
           "1.85 mi warm-up, 5 × 1 mi at 6:00–6:06 with 2 min easy jogs (~9:45/mi), 1.8 mi cool-down. ~30 min faster-than-threshold sharpness, 19 days out. Exact 9.5 mi.",
           [wu(1.85), *clean_intervals(5, run(1, **pace('6:00', '6:06')), 120), cd(1.8)]),
    easy(58, 5, recovery=True),
    ml(59, 9.5),
    easy(60, 5, strides=True),
    course(61, "14 mi · 7 @ MP",
           "Oceanside Bike Path (15 days out, 6:30 AM start rehearsal #2). 4 mi easy, 7 mi at 6:22–6:26 (HR <= 164), 3 mi easy.",
           [wu(4), run(7, **pace('6:22', '6:26')), cd(3)]),
]

# W10: Feb 8–14 (Taper 2, 38 mi) — dayNo 63..69
C += [
    easy(63, 4),
    course(64, "5 × 1 km fast (8 mi)",
           "2.05 mi warm-up, 5 × 1 km at 5:50–5:56/mi with 2 min easy jogs (~9:45/mi), 2.0 mi cool-down. Pure speed, low fatigue (~18 min work), 12 days out. Exact 8 mi.",
           [wu(2.05), *clean_intervals(5, sec(2, 1000, **pace('5:50', '5:56')), 120), cd(2.0)]),
    easy(65, 4.5, recovery=True),
    easy(66, 7),
    easy(67, 4.5, strides=True),
    course(68, "10 mi · 4 @ MP",
           "8 days out: 3 mi easy, 4 mi at 6:22–6:26 (HR <= 162), 3 mi easy. Controlled dress rehearsal.",
           [wu(3), run(4, **pace('6:22', '6:26')), cd(3)]),
]

# W11: Feb 15–21 (Ventura Race Week, 20.5 + 26.2 mi) — dayNo 70..76
C += [
    easy(70, 4.5),
    course(71, "3 × 1 mi @ MP (6.5 mi)",
           "2.0 mi warm-up, 3 × 1 mi at 6:22–6:26 with 2 min easy jogs (~9:45/mi), 1.1 mi cool-down. Smooth race-week prime. Exact 6.5 mi.",
           [wu(2.0), *clean_intervals(3, run(1, **pace('6:22', '6:26')), 120), cd(1.1)]),
    easy(72, 4, strides=True),
    easy(73, 3, name="Easy 3 (carb-load)"),
    easy(75, 2.5, strides=True, name="Shakeout 2.5 + strides"),
    course(76, "Ventura Marathon",
           "Goal 2:46:30–2:47:30. Mi 1–9 (Ojai): 6:28–6:33 (float Mi 8 climb to 6:35–6:42, HR <= 164). Mi 9–21 (Bike Path): 6:17–6:22 (180+ spm, HR <= 166). Mi 21–26.2 (Flat coast): defend 6:19–6:25. Fuel 80–90 g/h.",
           [run(9, **pace('6:28', '6:33')),
            run(12, **pace('6:17', '6:22')),
            sec(2, 42195 - 21 * MI, **pace('6:19', '6:25'))]),
]

PLAN = dict(
    planInfo=dict(
        planName="Ventura 2:46–2:47 BQ Build",
        planStartDate=20261207,
        totalWeeks=11,
        planOverview=(
            "11-week build for Ventura Marathon (Feb 21, 2027), targeting 2:46:30–2:47:30 for a safe Boston 2028 BQ. "
            "6 run days/week (Mon–Sat) with Sunday full rest, 2x/wk Zone 1 Peloton (Mon/Wed, logged as Indoor Bike), "
            "upgraded Tuesday threshold/sub-T volume with exact 9:45/mi jog out-and-back math, Thursday medium-long runs, "
            "Tue PM eccentric leg strength through W8, and Saturday long runs optimized for Carlsbad South Coast and Oceanside Bike Path."
        ),
    ),
    phaseInfo=dict(
        planRationale="Recover cleanly from Thanksgiving illness, build sustained 58–66 mi/wk aerobic volume and threshold density, rehearse Ventura MP negative splits on Oceanside Bike Path, then taper monotonically.",
        periodization=[
            dict(phaseType=6, startDate=20261207, endDate=20261213, durationWeeks=1),
            dict(phaseType=3, startDate=20261214, endDate=20270103, durationWeeks=3),
            dict(phaseType=4, startDate=20270104, endDate=20270131, durationWeeks=4),
            dict(phaseType=5, startDate=20270201, endDate=20270221, durationWeeks=3),
        ],
    ),
    courseList=C,
)

if __name__ == '__main__':
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'coros_plan.json')
    json.dump(PLAN, open(out, 'w'), indent=1)
    print(len(C), 'courses,', len(json.dumps(PLAN)), 'bytes ->', out)
