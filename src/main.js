/* Ascend — 6-Day Workout
   Data transcribed from the user's six workout sheets (Days 1–6).
   Illustrations: shared pool in img/ex-*.jpg (regenerated in a consistent vector style). */

const DAYS = {
  1: {
    title: ["Chest, Shoulders,", "Arms & Core"],
    subtitle: "Build upper-body strength, a strong core, better posture and overall fitness using bodyweight, push-up handles, a chair and an optional jump rope.",
    duration: "≈ 40–50 min",
    equipment: "Bodyweight · Push-up handles · Sturdy chair · Jump rope (optional)",
    glance: [
      ["Exercises", "16, in the order shown"],
      ["Sets", "Start with 1, progress to 2–3"],
      ["Rest", "30–60 seconds between exercises"],
      ["Warm-Up", "5–7 min · march, arm circles, shoulder rolls, torso rotations, hip circles, easy squats (30–45 sec each)"]
    ],
    safety: [
      "Use a sturdy, non-slip chair.",
      "Keep your back neutral and core engaged.",
      "Stop if you feel pain — normal muscle effort is fine, pain is not.",
      "Stay hydrated and wear comfortable shoes.",
      "Progress gradually to 2–3 sets over 2–4 weeks.",
      "For persistent pain or medical concerns, consult a healthcare professional."
    ],
    cooldown: "Cool-down 5–7 min · hold each stretch 20–30 sec: chest stretch, shoulder stretch, triceps stretch, child's pose, gentle cobra, supine spinal twist.",
    exercises: [
      { n: 1,  img: "pushup-handles", cat: "Chest · Shoulders · Triceps · Core", name: "Push-Up", desc: "Hands on push-up handles, body in a straight line. Lower your chest toward the floor, then push up.", dose: "8–15", doseLabel: "Reps", note: "With handles · Sets 1–3" },
      { n: 2,  img: "incline-pushup", cat: "Chest · Shoulders · Triceps", name: "Incline Push-Up", desc: "Hands on a sturdy chair, body straight. Lower your chest toward the chair, then push up.", dose: "10–20", doseLabel: "Reps", note: "On chair · Sets 1–3" },
      { n: 3,  img: "pike-pushup", cat: "Shoulders · Triceps", name: "Pike Push-Up", desc: "Start in an inverted \u201CV\u201D with hips up. Bend your elbows, lowering your head toward the floor, then push back up.", dose: "8–12", doseLabel: "Reps", note: "Sets 1–3" },
      { n: 4,  img: "chair-dips", cat: "Triceps · Chest · Shoulders", name: "Chair Dips", desc: "Hands on the chair edge, feet forward, hips off the seat. Lower down with control, then push up.", dose: "10–15", doseLabel: "Reps", note: "Sets 1–3" },
      { n: 5,  img: "plank", cat: "Core · Shoulders · Glutes", name: "Plank", desc: "Forearms on the floor, body in a straight line from head to heels. Keep your core tight and don't drop your hips.", dose: "20–60 sec", doseLabel: "Hold", note: "Forearm plank · Sets 1–3" },
      { n: 6,  img: "side-plank", cat: "Obliques · Shoulders", name: "Side Plank", desc: "Forearm on the floor, body in a straight line. Keep your hips lifted and core engaged.", dose: "20–45 sec", doseLabel: "Each side", note: "Sets 1–3" },
      { n: 7,  img: "bicycle-crunch", cat: "Abs · Obliques", name: "Bicycle Crunch", desc: "Hands lightly behind your head. Bring opposite elbow to opposite knee, then switch.", dose: "12–20", doseLabel: "Reps", note: "Sets 1–3" },
      { n: 8,  img: "dead-bug", cat: "Deep Core Stability", name: "Dead Bug", desc: "Lie on your back, arms up, knees at 90°. Lower opposite arm and leg with control, then switch.", dose: "10–16", doseLabel: "Reps each side", note: "Sets 1–3" },
      { n: 9,  img: "glute-bridge", cat: "Glutes · Hamstrings · Core", name: "Glute Bridge", desc: "Lie on your back, knees bent, feet flat. Lift your hips until shoulders–hips–knees form a line, squeeze your glutes, then lower.", dose: "12–20", doseLabel: "Reps", note: "With core focus · Sets 1–3" },
      { n: 10, img: "superman", cat: "Lower Back · Upper Back · Glutes", name: "Superman", desc: "Lie face down, arms extended forward. Lift your arms, chest and legs a few inches, hold briefly, then lower.", dose: "10–15", doseLabel: "Reps", note: "Hold 2 sec per rep · Sets 1–3" },
      { n: 11, img: "chair-squat", cat: "Quads · Glutes · Core", name: "Chair Squat", desc: "Sit on a sturdy chair, feet hip-width. Stand up with control, then sit down lightly.", dose: "12–20", doseLabel: "Reps", note: "Sit-to-stand · Sets 1–3" },
      { n: 12, img: "step-up", cat: "Quads · Glutes · Calves · Core", name: "Chair Step-Up", desc: "Step onto the chair with one foot, stand tall, then step down. Alternate legs.", dose: "8–12", doseLabel: "Reps each leg", note: "Alternating · Sets 1–3" },
      { n: 13, img: "jump-rope", cat: "Cardio · Endurance", name: "Jump Rope", desc: "Jump rope at a steady, comfortable pace. Option: brisk marching with high knees.", dose: "1–3 min", doseLabel: "Or fast march", note: "Sets 1–2" },
      { n: 14, img: "mountain-climber", cat: "Core · Chest · Shoulders · Hips", name: "Mountain Climber", desc: "In a high plank (on the floor or handles), drive one knee toward your chest, then switch quickly, keeping your core tight.", dose: "20–40", doseLabel: "Reps total", note: "Sets 1–3" },
      { n: 15, img: "shoulder-tap", cat: "Core Stability · Shoulders · Chest", name: "Shoulder Tap", desc: "In a high plank, tap the opposite shoulder with one hand, keeping your hips steady. Alternate hands.", dose: "10–20", doseLabel: "Reps total", note: "Plank · Sets 1–3" },
      { n: 16, img: "reverse-crunch", cat: "Lower Abs · Core · Hips", name: "Reverse Crunch", desc: "Lie on your back, knees bent at 90°. Curl your hips off the floor, bringing your knees toward your chest, then lower with control.", dose: "12–18", doseLabel: "Reps", note: "Hip lift · Sets 1–3" }
    ]
  },

  2: {
    title: ["Legs, Glutes &", "Lower-Back Stability"],
    subtitle: "Build lower-body strength, a strong core and a resilient, pain-free back.",
    duration: "≈ 40–50 min",
    equipment: "Bodyweight · Sturdy chair · Push-up handles · Jump rope (optional)",
    glance: [
      ["Exercises", "16, in the order shown"],
      ["Sets", "1–3 per exercise"],
      ["Focus", "Legs, glutes, lower back, core, hip stability"],
      ["Warm-Up", "5–7 min · march, arm circles, hip circles, squats, leg swings (30 sec each)"]
    ],
    safety: [
      "Start with 1 set of each exercise, focusing on good form.",
      "Progress to 2–3 sets as you get stronger (typically after 2–3 weeks).",
      "Move slowly and control each repetition.",
      "Keep your core engaged and your back in a neutral position.",
      "Breathe naturally — exhale on the effort, inhale on the return.",
      "Stop if you feel sharp pain and consult a healthcare professional if back pain persists."
    ],
    cooldown: "Cool-down 5–7 min · hold each 20–30 sec: child's pose, spinal twist, figure-four stretch, hamstring stretch, butterfly stretch.",
    exercises: [
      { n: 1,  img: "squat", cat: "Quads · Glutes · Hamstrings", name: "Bodyweight Squat", desc: "Feet shoulder-width, chest up. Push your hips back and down. Keep knees over toes, then rise.", dose: "12–15", doseLabel: "Reps", note: "Sets 1–3" },
      { n: 2,  img: "reverse-lunge", cat: "Quads · Glutes · Hamstrings", name: "Reverse Lunge", desc: "Step one foot back and lower your hips. Keep your front knee over the ankle. Push through the front heel to return.", dose: "10–12", doseLabel: "Reps each leg", note: "Sets 1–3" },
      { n: 3,  img: "step-up", cat: "Quads · Glutes · Calves", name: "Chair Step-Up", desc: "Place one foot firmly on the chair. Press through the heel to step up. Step down with control and alternate.", dose: "10–12", doseLabel: "Reps each leg", note: "Sets 1–3" },
      { n: 4,  img: "glute-bridge", cat: "Glutes · Hamstrings · Core", name: "Glute Bridge", desc: "On your back, knees bent, feet flat. Squeeze your glutes and lift your hips to a straight line. Hold 1–2 sec, then lower.", dose: "15–20", doseLabel: "Reps", note: "Sets 1–3" },
      { n: 5,  img: "sl-bridge", cat: "Glutes · Hamstrings · Core", name: "Single-Leg Glute Bridge", desc: "On your back, one foot flat and the other leg raised. Lift your hips and keep your pelvis level. Squeeze your glutes, then lower.", dose: "10–12", doseLabel: "Reps each leg", note: "Sets 1–3" },
      { n: 6,  img: "hip-hinge", cat: "Hamstrings · Glutes · Lower Back", name: "Romanian Hip Hinge", desc: "Feet hip-width, slight knee bend. Hinge at the hips and keep your back straight. Return to standing with your glutes engaged.", dose: "12–15", doseLabel: "Reps", note: "Good morning · Sets 1–3" },
      { n: 7,  img: "calf-raise", cat: "Calves", name: "Calf Raise", desc: "Stand tall, feet hip-width. Raise your heels to the top and squeeze your calves. Lower with control.", dose: "15–20", doseLabel: "Reps", note: "Sets 1–3" },
      { n: 8,  img: "wall-sit", cat: "Quads · Glutes", name: "Wall Sit", desc: "Back against a wall, feet shoulder-width. Lower to about 90°. Keep your core tight. Hold and breathe steadily.", dose: "20–45 sec", doseLabel: "Hold", note: "Sets 1–3" },
      { n: 9,  img: "bird-dog", cat: "Lower Back · Core · Glutes", name: "Bird Dog", desc: "On hands and knees, core engaged. Extend your right arm and left leg, hold briefly. Return and alternate sides.", dose: "10–12", doseLabel: "Reps each side", note: "Sets 1–3" },
      { n: 10, img: "superman", cat: "Lower Back · Glutes · Shoulders", name: "Superman", desc: "Lie face down, arms extended. Lift your chest, arms and legs off the floor. Hold 2–3 sec, then lower.", dose: "12–15", doseLabel: "Reps", note: "Sets 1–3" },
      { n: 11, img: "dead-bug", cat: "Core · Deep Abs · Hip Stability", name: "Dead Bug", desc: "Lie on your back, arms up, knees at 90°. Lower opposite arm and leg slowly. Keep your lower back on the floor and alternate.", dose: "10–12", doseLabel: "Reps each side", note: "Sets 1–3" },
      { n: 12, img: "bicycle-crunch", cat: "Abs · Obliques · Core", name: "Bicycle Crunch", desc: "Lie on your back, hands lightly behind your head. Bring right elbow to left knee, extending the other leg. Alternate in a controlled motion.", dose: "15–20", doseLabel: "Reps total", note: "Sets 1–3" },
      { n: 13, img: "side-plank", cat: "Obliques · Core · Glutes", name: "Side Plank", desc: "On your side, elbow under your shoulder. Lift your hips to a straight line. Hold, then switch sides.", dose: "20–40 sec", doseLabel: "Hold each side", note: "Sets 1–3" },
      { n: 14, img: "pushup-handles", cat: "Chest · Shoulders · Triceps · Core", name: "Push-Up", desc: "Hands on push-up handles, body straight. Lower your chest toward the floor, elbows at ~45°. Push up with control.", dose: "10–15", doseLabel: "Reps", note: "Handles or floor · Sets 1–3" },
      { n: 15, img: "jump-rope", cat: "Cardio · Heart · Lungs · Legs", name: "Jump Rope", desc: "Keep a light, relaxed bounce. Land softly on the balls of your feet. Maintain a steady rhythm.", dose: "1–3 min", doseLabel: "Cardio", note: "Sets 1–3" },
      { n: 16, img: "hip-flexor", cat: "Hip Flexors · Lower-Back Mobility", name: "Hip Flexor Stretch", desc: "Kneel in a lunge with the other foot forward. Gently push your hips forward. Hold, then switch sides.", dose: "30 sec", doseLabel: "Hold each side", note: "Sets 1–2" }
    ]
  },

  3: {
    title: ["Cardio, Mobility", "& Balance"],
    subtitle: "A lighter, recovery-focused session to boost cardiovascular fitness, loosen and mobilize the body, improve balance and support back health.",
    duration: "≈ 30–40 min",
    equipment: "Bodyweight · Sturdy chair · Jump rope (optional)",
    glance: [
      ["Warm-Up", "5–7 minutes (Ex. 1–4)"],
      ["Main Routine", "20–25 minutes (Ex. 5–14)"],
      ["Cool-Down", "5–7 minutes (Ex. 15–16)"],
      ["Intensity", "Light — recovery session"]
    ],
    safety: [
      "This is a lighter recovery session, not a high-intensity workout.",
      "Move within a pain-free range.",
      "Keep movements controlled and stable.",
      "Use the chair for support when needed.",
      "Stop if you feel pain, dizziness or unusual discomfort."
    ],
    cooldown: "Benefits · cardio fitness & circulation, mobility & joint flexibility, balance & coordination, back health & posture, reduced stiffness & fatigue.",
    exercises: [
      { n: 1,  img: "march", cat: "Warm-Up · Cardio", name: "March in Place", desc: "Keep an upright posture. Lift your knees comfortably. Swing your arms naturally. Or jog lightly.", dose: "2–3 min", doseLabel: "Duration", note: "Gently raises heart rate and warms the body" },
      { n: 2,  img: "arm-circles", cat: "Shoulders · Upper Back", name: "Arm Circles & Shoulder Rolls", desc: "Arms out to the sides. Make small to large forward circles (30 sec), then backward (30 sec).", dose: "1 min", doseLabel: "Duration", note: "Loosens the shoulders and upper back" },
      { n: 3,  img: "cat-cow", cat: "Spine Mobility", name: "Cat–Cow", desc: "On hands and knees. Inhale: drop your belly, lift your chest (cow). Exhale: round your back, tuck your chin (cat). Move smoothly.", dose: "10–12", doseLabel: "Reps", note: "Improves spine mobility and reduces stiffness" },
      { n: 4,  img: "hip-circles", cat: "Hips · Lower Back", name: "Hip Circles", desc: "Feet shoulder-width apart. Make slow, controlled circles with your hips. Reverse direction after 15 seconds.", dose: "30–45 sec", doseLabel: "Duration", note: "Loosens the hips and lower back" },
      { n: 5,  img: "leg-swings", cat: "Hip Mobility", name: "Dynamic Leg Swings", desc: "Hold the chair for balance. Swing one leg forward and back (10–12 reps), then swing it to the side (10–12 reps). Repeat on the other leg.", dose: "10–12", doseLabel: "Each way, per leg", note: "Front & side · opens the hips" },
      { n: 6,  img: "step-touch", cat: "Cardio · Coordination", name: "Step Touch", desc: "Step to one side, then bring the other foot in. Keep a steady rhythm and swing your arms.", dose: "1–2 min", doseLabel: "Duration", note: "Light cardio and lateral mobility" },
      { n: 7,  img: "jump-rope", cat: "Cardio · Endurance", name: "Jump Rope", desc: "Keep a light, relaxed bounce. Land softly on the balls of your feet. Low-impact option: fast march in place with arm swings.", dose: "1–3 min", doseLabel: "Duration", note: "Boosts cardiovascular fitness" },
      { n: 8,  img: "squat", cat: "Lower-Body Strength · Mobility", name: "Bodyweight Squat", desc: "Feet shoulder-width apart. Push your hips back and down, chest up. Keep knees in line with toes. Rise and repeat.", dose: "12–15", doseLabel: "Reps", note: "Mobility version" },
      { n: 9,  img: "reverse-lunge", cat: "Legs · Glutes · Balance", name: "Reverse Lunge", desc: "Step one foot back and lower until both knees are about 90°. Keep your torso upright. Push through the front heel to return. Repeat on both sides.", dose: "10–12", doseLabel: "Reps each leg", note: "Supported if needed" },
      { n: 10, img: "bird-dog", cat: "Core · Lower-Back Stability", name: "Bird Dog", desc: "On hands and knees. Extend one arm forward and the opposite leg back. Keep hips level and core engaged. Hold briefly, then switch sides.", dose: "10", doseLabel: "Reps each side", note: "Core stability" },
      { n: 11, img: "glute-bridge", cat: "Glutes · Hamstrings · Lower Back", name: "Glute Bridge", desc: "Lie on your back with knees bent and feet flat. Tighten your glutes and lift your hips to a straight line from knees to shoulders. Pause, then lower.", dose: "12–15", doseLabel: "Reps", note: "Supports the lower back" },
      { n: 12, img: "dead-bug", cat: "Deep Core · Spinal Stability", name: "Dead Bug", desc: "Lie on your back with arms up and knees at 90°. Slowly extend one leg and the opposite arm. Return and switch sides.", dose: "10", doseLabel: "Reps each side", note: "Core control" },
      { n: 13, img: "single-leg-balance", cat: "Balance · Ankle Stability", name: "Single-Leg Balance", desc: "Stand tall, arms out for balance. Lift one foot and hold steady, gaze forward. Repeat on the other leg.", dose: "20–30 sec", doseLabel: "Hold each leg", note: "Improves balance and fall prevention" },
      { n: 14, img: "hamstring-stretch", cat: "Hamstrings · Lower-Back Relief", name: "Chair Hamstring Stretch", desc: "Sit on the chair's edge. Extend one leg with the heel on the floor and toes up. Hinge forward from the hips, keeping your back straight. Repeat on both sides.", dose: "20–30 sec", doseLabel: "Hold each leg", note: "Relieves lower-back tension" },
      { n: 15, img: "open-book", cat: "Thoracic Mobility · Posture", name: "Open-Book Rotation", desc: "Lie on your side with knees bent and arms together. Open the top arm and rotate your chest toward the ceiling. Keep hips stacked. Repeat on both sides.", dose: "8–10", doseLabel: "Reps each side", note: "Improves upper-back mobility and breathing" },
      { n: 16, img: "childs-pose", cat: "Recovery · Back · Hips · Shoulders", name: "Child\u2019s Pose", desc: "Kneel and sit back on your heels. Reach your arms forward and relax your back and shoulders. Breathe slowly and deeply.", dose: "30–60 sec", doseLabel: "Hold", note: "Relax & lengthen · promotes recovery" }
    ]
  }
};

DAYS[4] = {
  title: ["Upper-Body Strength,", "Back & Posture"],
  subtitle: "Build upper-body strength, a stronger back and better posture with bodyweight, a chair, push-up handles and an optional jump rope.",
  duration: "≈ 40–50 min",
  equipment: "Bodyweight · Sturdy chair · Push-up handles · Jump rope (optional)",
  glance: [
    ["Exercises", "16, in the order shown"],
    ["Sets", "1–3 per exercise"],
    ["Rest", "30–90 seconds between sets"],
    ["Warm-Up", "5–7 min · march, arm circles, shoulder rolls, torso rotations, standing cat–cow, hip circles"]
  ],
  safety: [
    "Keep your core engaged and spine in a neutral position.",
    "Move with control; avoid jerky or rushed movements.",
    "Breathe naturally — exhale on the effort, inhale on return.",
    "Use a sturdy, non-slip chair and a clear exercise space.",
    "Stop if you feel sharp pain, dizziness or unusual discomfort."
  ],
  cooldown: "Cool-down 5–7 min · child's pose, cat–cow, chest stretch, upper-back stretch, seated spinal twist, hamstring stretch, hip flexor stretch (30 sec each).",
  exercises: [
    { n: 1,  img: "pushup-handles", cat: "Chest · Shoulders · Triceps · Core", name: "Push-Up", desc: "Hands on push-up handles, body in a straight line. Lower your chest toward the floor, then push up. Keep your core tight and back flat.", dose: "8–15", doseLabel: "Reps", note: "With handles · Sets 1–3" },
    { n: 2,  img: "pike-pushup", cat: "Shoulders · Triceps · Upper Chest", name: "Pike Push-Up", desc: "Start in an inverted \u201CV\u201D with hips up. Bend your elbows, lower your head toward the floor, then push back up. Keep your core engaged.", dose: "8–12", doseLabel: "Reps", note: "Sets 1–3" },
    { n: 3,  img: "chair-dips", cat: "Triceps · Chest · Shoulders", name: "Triceps Dip", desc: "Hands on the chair edge, legs out, hips off the seat. Bend your elbows to lower, then press up. Keep your shoulders down, away from your ears.", dose: "10–15", doseLabel: "Reps", note: "On chair · Sets 1–3" },
    { n: 4,  img: "inverted-row", cat: "Upper Back · Lats · Biceps", name: "Inverted Row", desc: "Lie under a sturdy table or chair edge and grip firmly. Pull your chest toward the edge, then lower with control. Keep your body straight from head to heels.", dose: "8–12", doseLabel: "Reps", note: "Table/chair edge · Sets 1–3" },
    { n: 5,  img: "superman", cat: "Lower Back · Upper Back · Glutes", name: "Superman", desc: "Lie face down, arms extended. Lift your arms, chest and legs a few inches. Hold 2–3 sec, then lower with control.", dose: "10–15", doseLabel: "Reps", note: "Sets 1–3" },
    { n: 6,  img: "t-raise", cat: "Upper Back · Rear Shoulders", name: "T-Raise", desc: "Lie face down, arms out to the sides in a \u201CT\u201D. Lift your arms and chest slightly, squeeze your shoulder blades, hold 1–2 sec, then lower.", dose: "12–15", doseLabel: "Reps", note: "Prone · Sets 1–3" },
    { n: 7,  img: "y-raise", cat: "Upper Back · Shoulders · Posture", name: "Y-Raise", desc: "Lie face down, arms in a \u201CY\u201D with thumbs up. Lift your arms and chest slightly, hold 1–2 sec. Lower with control.", dose: "12–15", doseLabel: "Reps", note: "Prone · Sets 1–3" },
    { n: 8,  img: "snow-angel", cat: "Upper Back · Rear Shoulders", name: "Reverse Snow Angel", desc: "Lie face down, arms by your sides, palms down. Sweep your arms out and up, squeezing your shoulder blades, then return.", dose: "12–15", doseLabel: "Reps", note: "Sets 1–3" },
    { n: 9,  img: "wall-angel", cat: "Shoulders · Upper Back · Posture", name: "Wall Angel", desc: "Stand with your back, head and hips against a wall. Start with arms in a \u201CW\u201D, slide up to a \u201CY\u201D and back. Keep your lower back gently against the wall.", dose: "10–15", doseLabel: "Reps", note: "Sets 1–3" },
    { n: 10, img: "scapular-pushup", cat: "Serratus · Chest · Core", name: "Scapular Push-Up", desc: "Plank on push-up handles, arms straight. Without bending your elbows, let your shoulder blades come together, then push them apart. Keep your core engaged and back flat.", dose: "12–15", doseLabel: "Reps", note: "Sets 1–3" },
    { n: 11, img: "dead-bug", cat: "Deep Core · Lower-Back Stability", name: "Dead Bug", desc: "Lie on your back, arms up, knees at 90°. Extend opposite arm and leg, keeping your lower back pressed to the floor. Return and switch.", dose: "10–15", doseLabel: "Reps each side", note: "Sets 1–3" },
    { n: 12, img: "side-plank", cat: "Core (Sides) · Shoulders · Hips", name: "Side Plank", desc: "Rest on your forearm, body in a straight line. Engage your core and keep your hips lifted. Keep your neck in line with your spine.", dose: "20–40 sec", doseLabel: "Hold each side", note: "Sets 1–3" },
    { n: 13, img: "bicycle-crunch", cat: "Abs · Obliques", name: "Bicycle Crunch", desc: "Lie on your back, hands behind your head. Bring opposite elbow to opposite knee, extend the other leg, and alternate. Keep movements controlled.", dose: "15–20", doseLabel: "Reps each side", note: "Sets 1–3" },
    { n: 14, img: "glute-bridge", cat: "Glutes · Hamstrings · Core", name: "Glute Bridge", desc: "Lie on your back, knees bent, feet hip-width. Lift your hips until shoulders–hips–knees form a line. Squeeze your glutes, hold 2 sec, then lower.", dose: "12–15", doseLabel: "Reps", note: "Sets 1–3" },
    { n: 15, img: "chair-plank", cat: "Core · Shoulders · Chest · Posture", name: "Chair Plank", desc: "Place your hands on a sturdy chair and step your feet back. Keep a straight line from head to heels. Hold, breathing steadily.", dose: "20–40 sec", doseLabel: "Hold", note: "Incline plank · Sets 1–3" },
    { n: 16, img: "jump-rope", cat: "Cardio · Endurance · Energy", name: "Jump Rope", desc: "Jump with a light, relaxed bounce. Keep your core engaged and land softly. Or march in place with higher knees for a low-impact option.", dose: "1–3 min", doseLabel: "Or low-impact march", note: "Sets 1–3" }
  ]
};

DAYS[5] = {
  title: ["Lower-Body Strength,", "Hips & Core"],
  subtitle: "Build leg and glute strength, improve hip mobility, strengthen your core and support back health.",
  duration: "≈ 40–50 min",
  equipment: "Bodyweight · Sturdy chair · Jump rope (optional)",
  glance: [
    ["Exercises", "16, in the order shown"],
    ["Sets", "Start with 1, progress to 2–3"],
    ["Rest", "30–60 seconds between sets"],
    ["Warm-Up", "5–8 min · march 1 min, hip circles, leg swings, squats ×10, torso twists ×20"]
  ],
  safety: [
    "Use a sturdy, non-slip chair.",
    "Keep your core engaged, especially in hip hinge and core moves.",
    "Maintain good form and a neutral spine.",
    "Stop if you feel sharp pain — mild muscle fatigue is normal.",
    "Stay hydrated, breathe steadily, and listen to your body."
  ],
  cooldown: "Cool-down 5–8 min · hamstring stretch, hip flexor stretch, figure-four glute stretch, spinal twist (30 sec each), child's pose (30–60 sec).",
  exercises: [
    { n: 1,  img: "squat", cat: "Quads · Glutes · Hamstrings", name: "Bodyweight Squat", desc: "Feet shoulder-width, chest up. Sit back and down, knees over your toes.", dose: "12–15", doseLabel: "Reps", note: "Sets 1–3" },
    { n: 2,  img: "reverse-lunge", cat: "Quads · Glutes · Hamstrings", name: "Reverse Lunge", desc: "Step one foot back and lower until both knees are ~90°. Keep your torso upright and push through the front heel.", dose: "10–12", doseLabel: "Reps each leg", note: "Sets 1–3" },
    { n: 3,  img: "step-up", cat: "Quads · Glutes · Calves", name: "Chair Step-Up", desc: "Use a sturdy, stable chair. Step up with your full foot, stand tall, then step down with control.", dose: "10–12", doseLabel: "Reps each leg", note: "Sets 1–3" },
    { n: 4,  img: "glute-bridge", cat: "Glutes · Hamstrings · Core", name: "Glute Bridge", desc: "Lie on your back, knees bent, feet flat. Lift your hips until shoulders–hips–knees align. Squeeze your glutes, then lower with control.", dose: "15–20", doseLabel: "Reps", note: "Sets 1–3" },
    { n: 5,  img: "sl-bridge", cat: "Glutes · Hamstrings · Core", name: "Single-Leg Glute Bridge", desc: "One foot on the floor, the other leg extended. Lift your hips, keep them level, and squeeze your glutes.", dose: "10–12", doseLabel: "Reps each leg", note: "Sets 1–3" },
    { n: 6,  img: "bulgarian", cat: "Quads · Glutes · Hamstrings", name: "Bulgarian Split Squat", desc: "Back foot on the chair, front foot firm. Lower until your front thigh is near parallel. Keep your torso upright.", dose: "8–12", doseLabel: "Reps each leg", note: "Rear-foot elevated · Sets 1–3" },
    { n: 7,  img: "hip-hinge", cat: "Hamstrings · Glutes · Lower Back", name: "Hip Hinge", desc: "Hands on your hips or across your chest. Hinge at the hips and keep your back straight. Slight knee bend, then return upright.", dose: "12–15", doseLabel: "Reps", note: "Good morning · Sets 1–3" },
    { n: 8,  img: "calf-raise", cat: "Calves · Ankles", name: "Calf Raise", desc: "Stand tall, feet hip-width apart. Raise your heels, pause 1 sec, then lower slowly.", dose: "15–20", doseLabel: "Reps", note: "Sets 1–3" },
    { n: 9,  img: "side-lunge", cat: "Quads · Glutes · Inner Thighs", name: "Side Lunge", desc: "Step to the side and bend the working knee. Keep the other leg straight and toes forward. Push back to center and repeat.", dose: "10–12", doseLabel: "Reps each side", note: "Sets 1–3" },
    { n: 10, img: "donkey-kick", cat: "Glutes · Hamstrings", name: "Donkey Kick", desc: "On hands and knees, core engaged. Kick one foot back and up, keeping the knee bent. Squeeze your glutes, then lower.", dose: "12–15", doseLabel: "Reps each leg", note: "Sets 1–3" },
    { n: 11, img: "fire-hydrant", cat: "Glutes · Outer Hips", name: "Fire Hydrant", desc: "On hands and knees. Lift one knee out to the side, keeping your core steady. Lower with control.", dose: "12–15", doseLabel: "Reps each leg", note: "Sets 1–3" },
    { n: 12, img: "plank", cat: "Core · Obliques · Shoulders", name: "Plank", desc: "Forearms on the floor, body in a straight line. Keep your core tight and avoid sagging hips.", dose: "30–60 sec", doseLabel: "Hold", note: "Sets 1–3" },
    { n: 13, img: "side-plank", cat: "Obliques · Hips · Shoulders", name: "Side Plank", desc: "On one forearm, body in a straight line. Keep your hips lifted and core engaged.", dose: "20–40 sec", doseLabel: "Hold each side", note: "Sets 1–3" },
    { n: 14, img: "bicycle-crunch", cat: "Abs · Obliques · Core", name: "Bicycle Crunch", desc: "Hands lightly behind your head. Bring opposite elbow to opposite knee, extending the other leg. Keep a steady, controlled rhythm.", dose: "15–20", doseLabel: "Reps each side", note: "Sets 1–3" },
    { n: 15, img: "dead-bug", cat: "Deep Core · Lower-Back Stability", name: "Dead Bug", desc: "On your back, arms up, knees at 90°. Slowly extend opposite arm and leg, keeping your lower back on the floor. Return and repeat on the other side.", dose: "10–12", doseLabel: "Reps each side", note: "Sets 1–3" },
    { n: 16, img: "jump-rope", cat: "Cardio · Calves · Core", name: "Jump Rope", desc: "Jump at a comfortable rhythm, light on your feet. Or march in place with high knees if preferred.", dose: "1–3 min", doseLabel: "Or march in place", note: "Sets 1–2" }
  ]
};

DAYS[6] = {
  title: ["Cardio, Flexibility,", "Recovery & Balance"],
  subtitle: "A lighter, recovery-focused session to boost circulation, mobility, flexibility, posture and overall well-being.",
  duration: "≈ 30–40 min",
  equipment: "Bodyweight (primary) · Push-up handles · Sturdy chair · Jump rope (optional)",
  glance: [
    ["Exercises", "16, in the order shown"],
    ["Sets", "1 (up to 2)"],
    ["Intensity", "Light–moderate"],
    ["Warm-Up", "≈ 5 min · march, arm circles & shoulder rolls, hip openers, torso rotations, gentle squats (1 min each)"]
  ],
  safety: [
    "This is a lighter, recovery-focused session.",
    "Move at a comfortable pace and breathe steadily.",
    "Keep movements controlled and pain-free.",
    "Use the chair for support during balance exercises.",
    "Stay hydrated and stop if you feel dizziness or discomfort.",
    "Adjust the duration and repetitions to your fitness level."
  ],
  cooldown: "Cool-down ≈ 5–7 min · hamstring stretch, calf stretch, hip flexor stretch (30 sec each side), child's pose (30–60 sec).",
  exercises: [
    { n: 1,  img: "march", cat: "Cardio · Warm-Up", name: "March in Place", desc: "March or jog in place with a tall posture. Swing your arms naturally. Breathe steadily.", dose: "2–3 min", doseLabel: "Duration", note: "Or light jog" },
    { n: 2,  img: "arm-circles", cat: "Mobility", name: "Arm Circles & Shoulder Rolls", desc: "Do forward arm circles 30 sec, then backward 30 sec. Add shoulder rolls ×10 each way.", dose: "1–2 min", doseLabel: "Duration" },
    { n: 3,  img: "hip-opener", cat: "Hip Mobility", name: "Dynamic Hip Openers", desc: "Lift your knee, open it outward, then lower (like a gate). Alternate sides with control.", dose: "10", doseLabel: "Reps each side" },
    { n: 4,  img: "torso-rotations", cat: "Spine Mobility", name: "Torso Rotations", desc: "Arms at shoulder height. Gently rotate left and right. Keep your hips stable.", dose: "12", doseLabel: "Reps each side", note: "Standing" },
    { n: 5,  img: "jump-rope", cat: "Cardio · Endurance", name: "Jump Rope", desc: "Jump at a comfortable pace, light on your feet. Or march briskly in place, or do a low-impact \u201Cimaginary rope\u201D.", dose: "2–5 min", doseLabel: "Or low-impact option" },
    { n: 6,  img: "chair-squat", cat: "Legs · Glutes", name: "Chair Squat", desc: "Sit to the chair, then stand up without using your hands. Keep your chest up and core engaged.", dose: "12–15", doseLabel: "Reps", note: "Sit-to-stand" },
    { n: 7,  img: "reverse-lunge", cat: "Leg Strength · Balance", name: "Reverse Lunge", desc: "Step one foot back and lower into a lunge. Keep your torso upright. Alternate sides.", dose: "10", doseLabel: "Reps each side", note: "Alternating" },
    { n: 8,  img: "step-up", cat: "Legs · Cardiovascular", name: "Step-Up", desc: "Step up with one foot, stand tall, then step down with control. Alternate sides. Use a sturdy, stable chair.", dose: "10", doseLabel: "Reps each side", note: "On chair" },
    { n: 9,  img: "pushup-handles", cat: "Chest · Arms · Core", name: "Push-Up", desc: "Use push-up handles for a deeper, wrist-friendly range. Keep your body in a straight line.", dose: "8–15", doseLabel: "Reps", note: "With handles" },
    { n: 10, img: "bird-dog", cat: "Core · Back Stability", name: "Bird Dog", desc: "From hands and knees, extend your right arm and left leg. Hold 2–3 sec, then alternate. Keep your hips level.", dose: "10", doseLabel: "Reps each side" },
    { n: 11, img: "superman", cat: "Back · Posture", name: "Superman", desc: "Lie on your stomach, arms extended. Lift your arms, chest and legs slightly. Hold 2–3 sec, then lower with control.", dose: "10–15", doseLabel: "Reps" },
    { n: 12, img: "glute-bridge", cat: "Glutes · Lower Back", name: "Glute Bridge", desc: "Lie on your back, knees bent, feet flat. Lift your hips until shoulders–hips–knees align. Squeeze your glutes, hold 2 sec, then lower.", dose: "15", doseLabel: "Reps" },
    { n: 13, img: "dead-bug", cat: "Core Stability", name: "Dead Bug", desc: "Lie on your back, arms up, knees at 90°. Slowly extend opposite arm and leg, then return. Keep your lower back gently pressed to the floor.", dose: "10", doseLabel: "Reps each side" },
    { n: 14, img: "single-leg-balance", cat: "Balance · Stability", name: "Single-Leg Balance", desc: "Stand tall and lift one foot off the floor. Hold steady; use a chair for light support if needed. Alternate sides.", dose: "30–45 sec", doseLabel: "Hold each side" },
    { n: 15, img: "figure-four", cat: "Hip · Glute Flexibility", name: "Figure-Four Glute Stretch", desc: "Lie on your back. Cross one ankle over the opposite knee. Gently pull the lower thigh toward you. Keep your lower back relaxed.", dose: "30 sec", doseLabel: "Hold each side" },
    { n: 16, img: "cat-cow", cat: "Spine Mobility · Recovery", name: "Cat–Cow Stretch", desc: "On hands and knees. Inhale: lift your chest, gently arch your back (cow). Exhale: round your back, tuck your chin (cat). Move slowly and smoothly.", dose: "10–12", doseLabel: "Cycles" }
  ]
};

/* ---------- rendering ---------- */

const scroller = document.getElementById("scroller");
const progressFill = document.getElementById("progressFill");
const curLabel = document.getElementById("curLabel");
const totLabel = document.getElementById("totLabel");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const hint = document.getElementById("hint");
const tabs = Array.from(document.querySelectorAll(".tab"));

const pad = n => String(n).padStart(2, "0");
let activeDay = 1;
let cards = [];
let currentIndex = 0;

function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function exerciseCard(ex, total) {
  return `
  <section class="card accented" data-kind="exercise" data-n="${ex.n}" aria-label="Exercise ${ex.n} of ${total}: ${esc(ex.name)}">
    <div class="ghost" aria-hidden="true">${pad(ex.n)}</div>
    <div class="ex-grid">
      <p class="kicker anim" style="--i:0">${esc(ex.cat)}</p>
      <h2 class="name anim" style="--i:1">${esc(ex.name)}</h2>
      <figure class="fig anim" style="--i:2">
        <img src="img/ex-${ex.img}.jpg" alt="${esc(ex.name)} — form illustration" loading="lazy" draggable="false">
        <figcaption>Fig. ${pad(ex.n)}</figcaption>
      </figure>
      <p class="desc anim" style="--i:3">${esc(ex.desc)}</p>
      <div class="dose anim" style="--i:4">
        <strong>${esc(ex.dose)}</strong>
        <em>${esc(ex.doseLabel)}</em>
      </div>
      ${ex.note ? `<p class="note anim" style="--i:5">${esc(ex.note)}</p>` : ""}
    </div>
  </section>`;
}

function overviewCard(day, d) {
  const rows = [
    ["Duration", d.duration],
    ["Equipment", d.equipment],
    ...d.glance
  ].map(([k, v]) => `<div class="meta-row"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
  return `
  <section class="card" data-kind="overview" aria-label="Day ${day} overview">
    <p class="kicker anim" style="--i:0">Day ${pad(day)} — Overview</p>
    <h2 class="day-big anim" style="--i:1">${esc(d.title[0])}<br><span class="hollow">${esc(d.title[1])}</span></h2>
    <p class="desc anim" style="--i:2">${esc(d.subtitle)}</p>
    <dl class="meta anim" style="--i:3">${rows}</dl>
  </section>`;
}

function safetyCard(day, d) {
  const items = d.safety.map(t => `<li>${esc(t)}</li>`).join("");
  return `
  <section class="card" data-kind="safety" aria-label="Form and safety tips for day ${day}">
    <p class="kicker anim" style="--i:0">Day ${pad(day)} — Before you finish</p>
    <h2 class="day-big anim" style="--i:1">Form &<br><span class="hollow">Safety</span></h2>
    <ul class="tips anim" style="--i:2">${items}</ul>
    <p class="glance anim" style="--i:3">${esc(d.cooldown)}</p>
  </section>`;
}

function renderDay(day) {
  const d = DAYS[day];
  const total = d.exercises.length;
  scroller.innerHTML =
    overviewCard(day, d) +
    d.exercises.map(ex => exerciseCard(ex, total)).join("") +
    safetyCard(day, d);
  cards = Array.from(scroller.querySelectorAll(".card"));
  totLabel.textContent = "";
  bindObserver();
  scroller.scrollTop = 0;
  onScroll();
}

/* ---------- observation / progress ---------- */

let observer = null;

function bindObserver() {
  if (observer) observer.disconnect();
  observer = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        const idx = cards.indexOf(e.target);
        if (idx !== -1) setCurrent(idx);
      }
    }
  }, { root: scroller, threshold: 0.55 });
  cards.forEach(c => observer.observe(c));
}

function setCurrent(idx) {
  currentIndex = idx;
  const card = cards[idx];
  const kind = card.dataset.kind;
  if (kind === "exercise") {
    curLabel.textContent = pad(Number(card.dataset.n));
    totLabel.textContent = "/ " + pad(DAYS[activeDay].exercises.length);
  } else if (kind === "overview") {
    curLabel.textContent = "Start";
    totLabel.textContent = "";
  } else {
    curLabel.textContent = "Done";
    totLabel.textContent = "";
  }
  prevBtn.disabled = idx === 0;
  nextBtn.disabled = idx === cards.length - 1;
  if (idx > 0) hint.classList.add("gone");
}

function onScroll() {
  const max = scroller.scrollHeight - scroller.clientHeight;
  const p = max > 0 ? scroller.scrollTop / max : 0;
  progressFill.style.transform = `scaleX(${p})`;
}

scroller.addEventListener("scroll", onScroll, { passive: true });

/* ---------- navigation ---------- */

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

function goTo(idx) {
  idx = Math.max(0, Math.min(cards.length - 1, idx));
  cards[idx].scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
}

prevBtn.addEventListener("click", () => goTo(currentIndex - 1));
nextBtn.addEventListener("click", () => goTo(currentIndex + 1));

document.addEventListener("keydown", e => {
  if (e.key === "ArrowDown" || e.key === "PageDown") { e.preventDefault(); goTo(currentIndex + 1); }
  if (e.key === "ArrowUp" || e.key === "PageUp") { e.preventDefault(); goTo(currentIndex - 1); }
  const n = Number(e.key);
  if (n >= 1 && n <= 6) switchDay(n);
});

/* ---------- day tabs ---------- */

function switchDay(day) {
  day = Number(day);
  if (day === activeDay) { scroller.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); return; }
  activeDay = day;
  document.body.dataset.day = String(day);
  tabs.forEach(t => {
    const on = Number(t.dataset.day) === day;
    t.setAttribute("aria-selected", String(on));
    if (on) t.scrollIntoView({ inline: "center", block: "nearest", behavior: reduceMotion ? "auto" : "smooth" });
  });
  scroller.classList.add("leaving");
  setTimeout(() => {
    renderDay(day);
    hint.classList.remove("gone");
    scroller.classList.remove("leaving");
  }, reduceMotion ? 0 : 180);
}

tabs.forEach(t => t.addEventListener("click", () => switchDay(t.dataset.day)));

/* ---------- init ---------- */

renderDay(1);

if ("serviceWorker" in navigator) {
  addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
