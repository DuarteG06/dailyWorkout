"use strict";
const gear = {bar:"Pull-up bar", band:"Long resistance band", loop:"Mini loop band"};
const reps = "8 reps", side = "6 per side", hold = "15 sec";
const move = (name, dose, cue, pose) => ({name, dose, cue, pose});
const slot = (equipment, primary, swap) => ({equipment, primary, swap});
const free = (...args) => slot(null, move(...args));
const day = (title, ...slots) => ({title, slots});
const rest = day("Rest day");

// Keep instructions and alternatives together when a move comes back in another week.
const curls = slot("band",
  move("Band bicep curls",reps,"Stand on the middle of a light band. Keep elbows by your sides, palms up. Curl your hands toward your shoulders, then lower slowly.","curl"),
  move("Hand-resisted bicep curls",side,"Keep one elbow by your side, palm up. Curl your hand toward your shoulder while pressing down gently with your other hand. Switch arms.","curl"));
const rows = slot("band",
  move("Band rows",reps,"Stand on the band with knees slightly bent. Lean forward from your hips. Pull the ends toward your waist, then lower slowly.","row"),
  move("Shoulder blade squeezes",reps,"Stand tall and bend your elbows. Pull them back and gently squeeze your shoulder blades together. Hold for two seconds, then relax.","spread"));
const bar = slot("bar",
  move("Supported bar hold","10 sec","Use a secure bar you can reach while standing. Hold it with both hands and bend your knees slightly. Keep your feet on the floor to support your weight. If the bar is too high, use the alternative.","pull"),
  move("Standing arm pulls",reps,"Reach both hands up. Pull your elbows down toward your sides and squeeze your shoulder blades together. Reach up again.","press"));
const chest = slot("band",
  move("Band chest press",reps,"Place the band across your upper back, under your arms. Start with hands by your chest. Press straight ahead, then return slowly.","spread"),
  move("Palm press",hold,"Press your palms together in front of your chest. Keep your shoulders relaxed and breathe normally.","stand"));
const pullApart = slot("band",
  move("Band pull-aparts",reps,"Hold a light band in front of your chest with soft elbows. Open your arms out to the sides, then bring them back slowly.","spread"),
  move("Arm openers",reps,"Reach both arms forward. Open them out to your sides and gently squeeze your shoulder blades. Bring them back together.","spread"));
const steps = slot("loop",
  move("Band side steps","6 steps each way","Place the loop above your knees. Bend your knees a little and take small steps sideways. Repeat in the other direction.","stand"),
  move("Side steps","6 steps each way","Step to the side and bring the other foot beside it. Keep your knees soft. Repeat in the other direction.","stand"));
const wallPush = free("Wall push-ups",reps,"Put both hands on a wall at chest height. Step back slightly. Bend your elbows to bring your chest toward the wall, then push away.","push");
const kneePush = free("Knee push-ups","5 reps","Start on hands and knees. Move your hands forward until your body is straight from shoulders to knees. Lower your chest a little and push back up. Use a wall if needed.","push");
const push = free("Push-ups","5 reps","Place your hands just wider than your shoulders. Keep your body straight as you lower your chest and press back up. Rest your knees on the floor or use a wall to make it easier.","push");
const circles = free("Arm circles","10 each way","Hold your arms out to the sides. Make small circles forward, then backward. Keep your shoulders relaxed.","spread");
const slides = free("Wall slides",reps,"Stand with your back against a wall and bend your elbows. Slide your arms up as far as comfortable, then lower them.","press");
const raises = free("Side arm raises",reps,"Stand with arms by your sides. Raise both arms out to shoulder height, pause, then slowly lower them.","spread");
const shrugs = free("Shoulder shrugs",reps,"Lift both shoulders toward your ears. Pause for a second, then slowly lower them.","stand");

const squats = free("Squats",reps,"Stand with feet shoulder-width apart. Sit your hips back and bend your knees as far as comfortable. Keep heels down and stand up.","squat");
const wide = free("Wide squats",reps,"Place your feet a little wider than your shoulders, toes slightly out. Bend your knees in line with your toes, then stand tall.","squat");
const bridges = free("Glute bridges",reps,"Lie on your back with knees bent and feet flat. Press through your heels to raise your hips. Pause, then lower slowly.","bridge");
const calves = free("Calf raises","10 reps","Stand tall and hold a wall for balance. Rise onto your toes, pause, then slowly lower your heels.","stand");
const wallSit = free("Wall sit",hold,"Lean your back against a wall and step your feet forward. Slide down a little and hold with your feet flat. Slide back up.","squat");
const lunges = free("Reverse lunges",side,"Hold a wall for balance if needed. Step one foot back, bend both knees slightly, then step forward again. Alternate legs.","lunge");
const legLift = free("Side leg raises",side,"Stand beside a wall for balance. Lift your outside leg out to the side without leaning. Lower it slowly. Switch sides.","stand");
const heelCurl = free("Standing leg curls",side,"Hold a wall for balance. Bend one knee to lift your heel toward your bottom. Lower slowly and switch legs.","stand");
const backLift = free("Back leg raises",side,"Stand facing a wall with your hands on it. Lift one leg a little behind you without arching your back. Lower and switch legs.","stand");
const toes = free("Toe raises","10 reps","Stand with your back against a wall and feet a little forward. Keep heels down as you lift your toes. Lower slowly.","stand");
const bridgeHold = free("Glute bridge hold",hold,"Lie on your back with knees bent and feet flat. Raise your hips, squeeze your glutes and hold. Lower gently.","bridge");

const crunch = free("Crunches",reps,"Lie on your back with knees bent and feet flat. Reach toward your knees and lift your shoulders slightly. Lower gently without pulling on your neck.","floor");
const march = free("March in place","20 sec","Stand tall and lift one knee at a time at an easy pace. Let your arms swing naturally.","stand");
const kneePlank = free("Knee plank",hold,"Rest on your forearms and knees with elbows below shoulders. Keep a straight line from head to knees. Hold and breathe.","front");
const taps = free("Heel taps",side,"Lie on your back with knees bent, feet flat and arms by your sides. Lift your shoulders a little and reach toward one heel, then the other.","floor");
const knees = free("Standing knee lifts",side,"Stand tall. Lift one knee toward your chest, pause, then lower it. Alternate sides. Touch a wall for balance if needed.","stand");
const plank = free("Plank",hold,"Rest on your forearms with elbows below shoulders. Keep your body straight and breathe. Lower your knees if needed.","front");
const twists = free("Standing twists",side,"Stand with knees soft and arms crossed over your chest. Gently turn your upper body to one side, return to center, then switch sides.","stand");
const kneeHug = free("Lying knee pulls",side,"Lie on your back with knees bent and feet flat. Bring one knee toward your chest, lower it slowly and switch legs.","tuck");
const reach = free("Standing side reaches",side,"Stand tall, lift one arm and reach gently over to the opposite side. Return to center and switch sides.","stand");
const heelSlide = free("Heel slides",side,"Lie on your back with knees bent. Keep your heel on the floor as you slide one leg out, then bring it back. Switch legs.","floor");

const schedule = [
  // Week A
  day("Upper body",wallPush,curls,circles),
  day("Legs",squats,calves,bridges),
  rest,
  day("Back & core",rows,bar,crunch),
  day("Legs",lunges,legLift,wallSit),
  day("Light core",knees,kneePlank,taps),
  rest,
  // Week B
  day("Upper body",chest,pullApart,shrugs),
  day("Legs",wide,steps,toes),
  rest,
  day("Arms & chest",kneePush,curls,slides),
  day("Legs",heelCurl,backLift,bridgeHold),
  day("Light core",march,plank,twists),
  rest,
  // Week C
  day("Upper body",rows,push,raises),
  day("Legs",steps,calves,wallSit),
  rest,
  day("Arms & back",curls,bar,pullApart),
  day("Legs",squats,heelCurl,legLift),
  day("Light core",reach,heelSlide,kneeHug),
  rest
];
