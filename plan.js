"use strict";
const gear = {bar:"Pull-up bar", band:"Long resistance band", loop:"Mini loop band", chair:"Sturdy chair for dips"};
const move = (name, dose, cue, pose) => ({name, dose, cue, pose});
const slot = (equipment, primary, swap) => ({equipment, primary, swap});
const free = primary => slot(null, primary);
const day = (title, ...slots) => ({title, slots});
const rest = day("Rest day");

// A swap keeps the session balanced. Floor exercises cannot replicate a loaded pull.
const superman = move("Supermans","8–10 reps","Lie face down with arms overhead. Lift your arms, chest and legs just a little. Keep looking down, pause and lower slowly. This works your back without hanging from a bar.","prone");
const birdDog = move("Bird dogs","8 per side","Start on hands and knees. Reach one arm forward and the opposite leg behind you. Pause with hips level, then switch sides.","bird");
const shoulderTaps = move("Plank shoulder taps","8 per side","Start in a high plank with feet apart. Tap the opposite shoulder and alternate hands without rocking your hips. This swap works your shoulders and core. For biceps specifically, try curls with two filled water bottles.","tap");
const closePush = move("Close-grip push-ups","6–10 reps","Place your hands just inside shoulder width. Keep elbows near your sides as you lower your chest and press back up. Put your knees down if needed.","push");
const reverseCrunch = move("Reverse crunches","10–12 reps","Lie on your back with knees bent above your hips. Curl your hips just off the floor toward your ribs. Lower slowly without swinging your legs.","tuck");
const sideLunge = move("Side lunges","8 per side","Step wide to one side. Bend that knee and sit your hips back, keeping your other leg straight. Push back to the middle, then switch sides.","lunge");
const pullUps = slot("bar",
  move("Pull-ups","3–6 reps","Grip a secure bar just outside shoulder width, palms away. Pull your elbows down until your chin clears the bar. Lower under control. Stop before you need to swing.","pull"),
  superman);
const chinUps = slot("bar",
  move("Chin-ups","3–6 reps","Hold a secure bar with hands shoulder-width apart and palms toward you. Pull until your chin clears the bar, then lower slowly without swinging.","pull"),
  superman);
const rows = slot("band",
  move("Band rows","10–12 reps","Stand on the middle of the band. Soften your knees and lean forward from the hips with a straight back. Pull both ends toward your waist, pause, then lower slowly.","row"),
  birdDog);
const curls = slot("band",
  move("Band bicep curls","10–12 reps","Stand on the middle of a band. Keep elbows by your sides, palms up. Curl your hands toward your shoulders, then lower slowly. Two filled water bottles also work for curls.","curl"),
  shoulderTaps);
const dips = slot("chair",
  move("Chair dips","6–8 reps","Use one sturdy, non-rolling chair braced against a wall. Grip the front edge beside your hips. Keep knees bent and feet flat. Slide just off the seat, lower a few inches, then press up. Stay close to the chair. Skip dips if you have shoulder problems and stop if you feel pain.","dip"),
  closePush);
const hanging = slot("bar",
  move("Hanging knee raises","6–10 reps","Hang from a secure bar with shoulders engaged. Raise bent knees toward your chest. Lower slowly and pause before the next rep to avoid swinging.","hang"),
  reverseCrunch);
const steps = slot("loop",
  move("Band side steps","10 each way","Place the loop above your knees. Sink into a shallow squat. Keep your feet facing forward and the band taut as you step sideways. Repeat the other way.","stand"),
  sideLunge);

const push = free(move("Push-ups","8–12 reps","Start in a high plank with hands just wider than your shoulders. Keep your body straight as you lower your chest and push up. Use your knees for an easier set.","push"));
const pike = free(move("Pike push-ups","5–8 reps","Start on hands and feet. Raise your hips into an inverted V. Bend your elbows to bring your head toward the floor just ahead of your hands. Press up before your head touches down.","pike"));
const squats = free(move("Squats","12–15 reps","Stand with feet shoulder-width apart. Sit your hips back, bend your knees and keep your heels down. Push through both feet to stand.","squat"));
const sumo = free(move("Sumo squats","12 reps","Stand wide with toes turned slightly outward. Sit down between your hips with knees tracking over your toes. Press through both feet to rise.","squat"));
const split = free(move("Split squats","8 per side","Step into a staggered stance and keep both feet in place. Lower your back knee toward the floor, then push through the front foot to rise. Switch sides after the set.","lunge"));
const bridges = free(move("Glute bridges","12–15 reps","Lie on your back with knees bent and feet flat. Press through your heels until your shoulders, hips and knees form a line. Squeeze your glutes and lower slowly.","bridge"));
const singleBridge = free(move("Single-leg bridges","8 per side","Lie on your back with one foot flat and the other leg raised. Drive through the planted foot to lift your hips evenly. Lower slowly and switch sides after the set.","bridge"));
const calves = free(move("Calf raises","15–20 reps","Stand tall and rise onto the balls of your feet. Pause at the top and lower your heels slowly. Touch a wall for balance if needed.","stand"));
const wallSit = free(move("Wall sit","30 sec","Lean against a wall with feet a step forward. Slide down to a comfortable squat, keeping knees above ankles and feet flat. Hold, then slide up.","squat"));
const lunges = free(move("Reverse lunges","8 per side","Step one foot back. Bend both knees and lower the back knee toward the floor. Push through your front foot to stand. Alternate legs.","lunge"));
const forward = free(move("Forward lunges","8 per side","Step forward and bend both knees, keeping your front heel planted. Push off the front foot to return to standing. Alternate legs.","lunge"));

const plank = free(move("Plank","30 sec","Rest on forearms and toes, elbows under shoulders. Tighten your stomach and keep your body straight. Breathe normally. Rest on your knees if needed.","front"));
const sidePlank = free(move("Side plank","20 sec per side","Lie on your side with elbow below shoulder. Lift your hips until your body is straight. Hold, then switch sides. Bend your knees and rest on them for an easier hold.","side"));
const crunch = free(move("Crunches","12 reps","Lie on your back with knees bent and feet flat. Lift your shoulders and reach toward your knees. Lower slowly without pulling on your neck.","floor"));
const bicycle = free(move("Bicycle crunches","8 per side","Lie on your back with knees raised. Rotate one shoulder toward the opposite knee as you extend the other leg. Alternate slowly and keep your lower back down.","tuck"));
const climbers = free(move("Mountain climbers","20 sec","Start in a high plank. Bring one knee toward your chest, return it and alternate. Keep hips steady and choose a pace you can control.","climb"));
const legRaises = free(move("Lying leg raises","8–10 reps","Lie on your back with legs raised. Lower your legs only as far as you can keep your lower back against the floor. Raise them again. Bend your knees to make it easier.","raise"));
const taps = free(move("Heel taps","10 per side","Lie on your back with knees bent and feet flat. Lift your shoulders slightly. Reach sideways toward one heel, then the other.","floor"));

const schedule = [
  // Week A
  day("Upper body",pullUps,push,curls),
  day("Legs",squats,calves,bridges),
  rest,
  day("Back & core",rows,hanging,sidePlank),
  day("Legs",lunges,steps,wallSit),
  day("Light core",crunch,plank,taps),
  rest,
  // Week B
  day("Upper body",chinUps,dips,plank),
  day("Legs",sumo,singleBridge,calves),
  rest,
  day("Upper body",rows,pike,curls),
  day("Legs",split,steps,bridges),
  day("Light core",bicycle,sidePlank,free(reverseCrunch)),
  rest,
  // Week C
  day("Upper body",pullUps,push,climbers),
  day("Legs",forward,calves,wallSit),
  rest,
  day("Arms & core",curls,dips,hanging),
  day("Legs",squats,free(sideLunge),singleBridge),
  day("Light core",legRaises,plank,bicycle),
  rest
];
