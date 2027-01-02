"use strict";

// Dates are whole local calendar days encoded as UTC, just like the workout calendar.
const challengeStart = Date.UTC(2027, 0, 1) / 86400000;
const walkGoal = 6000;
const strengthLimit = 60;

// Use the normal plan's movement cues but never inherit its doses or round counts.
const challengeMove = (exercise, extra = {}) => ({ ...exercise, ...extra });
const hold = (name, cue, pose) => ({name, cue, pose, timed:true});
const forearmPlank = challengeMove(plank.primary, {timed:true});
const highPlank = hold("High plank", "Keep hands under shoulders, arms straight and body in one line. Push the floor away and breathe. Lower your knees if needed.", "front");
const lean = hold("Planche lean", "Only if you already train planche progressions. Warm up your wrists and shoulders. From a high plank, push the floor away and lean slightly forward with feet down. Use short holds and finish the remaining seconds in a regular plank. Stop for wrist or shoulder discomfort.", "lean");
const hang = hold("Dead hang", "Use a secure bar with a stable way to step down. Grip it with palms facing away, hands shoulder-width apart and arms straight. Keep still. Support some weight with your feet if needed. Split the time into short holds and step down before your grip slips.", "deadHang");
const wallHold = challengeMove(wallSit.primary, {timed:true});
const hollow = hold("Hollow hold", "Lie on your back, knees bent over your hips. Reach toward your heels and lift your shoulders slightly. Keep your lower back on the floor and breathe.", "tuck");
const bridge = hold("Glute bridge hold", "Lie on your back with knees bent and feet flat. Press through your heels and lift your hips into line with your knees and shoulders. Hold without arching your back.", "bridge");
const tapsChallenge = challengeMove(shoulderTaps, {cue:"From a high plank, lift one hand to touch the opposite shoulder. Alternate hands and keep your hips steady. Lower your knees to make it easier.", alternating:true});
const alternate = exercise => challengeMove(exercise, {alternating:true});
const supportedPush = challengeMove(push.primary, {cue:"Keep your body straight and hands just wider than your shoulders. Lower your chest and press back up. Use your knees or a wall if needed. Split the total into smaller sets."});
const calf = challengeMove(calves.primary);
const glute = challengeMove(bridges.primary);
const abs = challengeMove(crunch.primary);
const squat = challengeMove(squats.primary);
const bike = alternate(bicycle.primary);
const heels = alternate(taps.primary);
const reverseLunge = alternate(lunges.primary);
const dayPlan = (focus, ...moves) => ({focus, moves});

// Primary strength work changes on adjacent days. Thursday is the only bar day.
// All participants have the same total, including when a bar is unavailable.
const challengeWeeks = [
  [
    dayPlan("Chest, legs & core", supportedPush, squat, abs),
    dayPlan("Glutes, back & calves", glute, superman, calf),
    null,
    dayPlan("Upper body", hang, highPlank, tapsChallenge),
    dayPlan("Legs & glutes", squat, glute, calf),
    dayPlan("Core", abs, hollow, heels),
    null
  ],
  [
    dayPlan("Chest, legs & core", sumo.primary, closePush, bike),
    dayPlan("Back, calves & glutes", superman, calf, bridge),
    null,
    dayPlan("Upper body", tapsChallenge, hang, highPlank),
    dayPlan("Legs & glutes", reverseLunge, wallHold, bridge),
    dayPlan("Core", reverseCrunch, forearmPlank, bike),
    null
  ],
  [
    dayPlan("Chest, legs & core", reverseCrunch, wallHold, supportedPush),
    dayPlan("Calves, glutes & back", calf, glute, superman),
    null,
    dayPlan("Upper body", highPlank, tapsChallenge, hang),
    dayPlan("Legs & glutes", sumo.primary, calf, glute),
    dayPlan("Core", heels, forearmPlank, abs),
    null
  ]
];

const lightMoves = [
  [
    ["March in place","March gently, counting each footfall.","step"],
    ["Side steps","Step to one side and bring the other foot in. Alternate directions. Each step out counts once."],
    ["Heel taps forward","Tap one heel on the floor in front of you and bring it back. Alternate feet, counting each tap."]
  ],
  [
    ["Easy walking","Walk at a comfortable pace. Each step counts once.","step"],
    ["Side toe taps","Stand tall and tap one toe out to the side. Bring it back, then switch. Count each tap."],
    ["Step backs","Take a small step back, tap your toes down and return. Alternate legs. Each tap counts once."]
  ]
].map(group => group.map(([name,cue,unit])=>({name,cue,unit,pose:"walk"})));

function divideReps(total, moves) {
  return moves.map((item, i) => ({
    ...item, count: Math.floor(total / moves.length) + Number(i < total % moves.length)
  })).filter(item => item.count > 0);
}

function challengeFor(localDate, hasBar, swaps = new Set()) {
  const date = Math.max(localDate, challengeStart);
  const year = new Date(date * DAY).getUTCFullYear();
  const jan1 = Date.UTC(year, 0, 1) / DAY;
  const number = date - jan1 + 1;
  const days = Date.UTC(year + 1, 0, 1) / DAY - jan1;
  const info = {date, year, number, days, preview:localDate < challengeStart};
  // The first 20 calendar days include Wednesdays and Sundays.
  if (number <= 20) {
    return {...info, focus:"Chest & triceps", strength:[{...supportedPush, count:number}], easy:[]};
  }

  const cycle = indexOfDay(date);
  const weekday = cycle % 7;
  const plan = challengeWeeks[Math.floor(cycle / 7)][weekday];
  if (!plan) return {...info, steps:walkGoal, strength:[], easy:[]};

  const strength = divideReps(Math.min(number, strengthLimit), plan.moves.map(m => {
    if (m === hang) {
      const useBar = hasBar !== swaps.has("bar");
      const replacement = challengeMove(superman,{timed:true, name:"Superman hold", cue:"Lie face down, arms overhead. Lift your arms and legs a little, look down and hold. Breathe normally. Relax between short holds."});
      return {...(useBar ? hang : replacement), key:"bar", action:useBar ? "No equipment" : "Use pull-up bar"};
    }
    if (m === highPlank) {
      const advanced = swaps.has("lean");
      return {...(advanced ? lean : highPlank), key:"lean", action:advanced ? "Use high plank" : "Try planche lean"};
    }
    return m;
  }));
  const remaining = Math.max(0,number-strengthLimit);
  const choices = lightMoves[weekday % 2];
  const easy = divideReps(remaining,choices.slice(0,Math.max(1,Math.ceil(remaining/40))));
  return {...info,focus:plan.focus,strength,easy};
}
