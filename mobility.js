"use strict";

// Repeat A, B and C from Monday through Saturday. Sunday is off.
const mobilityDays = [
  {
    title: "Upper body",
    moves: [
      ["Arm circles", "Shoulders", "10 each way",
       "Stand tall with your arms out to the sides. Make small forward circles, gradually widening them as far as feels comfortable. Reverse direction and keep your shoulders relaxed."],
      ["Wall slides", "Shoulders", "10 reps",
       "Stand with your back against a wall and bend your elbows like goalposts. Slide your arms up without arching your lower back. Lower them slowly. One trip up and down is one rep."],
      ["Open book rotations", "Upper back", "8 per side",
       "Lie on your side with knees bent and stacked, arms reaching forward together. Sweep the top arm behind you as you turn your chest toward the ceiling. Keep your knees together, return and repeat on the other side."],
      ["Wrist circles", "Wrists", "10 each way",
       "Hold your arms in front of you with elbows slightly bent. Make loose fists and slowly circle both wrists. Keep your forearms still. Reverse direction after ten circles."],
      ["Wrist flexor stretch", "Wrists & forearms", "20s per side",
       "Extend one arm in front of you, palm up. Gently guide the fingers down and back with your other hand until you feel a light stretch along the inside of the forearm. Hold, release and switch arms."]
    ]
  },
  {
    title: "Lower body",
    moves: [
      ["90/90 hip switches", "Hips", "10 reps",
       "Sit with knees bent and feet wider than your hips. Place your hands behind you for support. Lower both knees toward one side, aiming for a right angle at each knee. Rotate back through center and switch sides. Count each switch once."],
      ["Deep squat hold", "Hips & ankles", "30s",
       "Stand with feet just wider than your hips and toes slightly out. Lower into a comfortable squat, keeping heels down and knees in line with toes. Hold only as low as you can balance. Use a wall for support if needed."],
      ["Knee-to-wall rocks", "Ankles", "10 per side",
       "Face a wall in a staggered stance, front toes a few centimeters away. Bend the front knee toward the wall over your middle toes, keeping your heel down. Rock back slowly. Move closer if the heel lifts, then switch legs."],
      ["Butterfly stretch", "Inner thighs", "30s",
       "Sit tall with the soles of your feet together. Let your knees fall outward naturally. Hold your ankles and lean forward slightly from the hips. Avoid pushing down on your knees."],
      ["Standing calf stretch", "Calves", "30s per side",
       "Face a wall with your hands against it. Step one leg back, toes forward and heel down. Keep the back leg straight as you bend the front knee. Hold when you feel a gentle stretch in the back calf, then switch."]
    ]
  },
  {
    title: "Spine & posterior chain",
    moves: [
      ["Cat-cow", "Spine", "10 reps",
       "Start on hands and knees with hands below shoulders. Breathe out and round your back, letting your head drop. Breathe in and gently lift your chest as your back arches. Count both movements together as one rep."],
      ["Child’s pose", "Back", "30s",
       "From hands and knees, ease your hips back toward your heels and reach your arms forward. Let your chest settle toward the floor. Keep the position comfortable for your knees and breathe slowly."],
      ["Downward dog", "Hamstrings & back", "30s",
       "From hands and knees, tuck your toes and lift your hips up and back. Press through your palms and lengthen your spine. Keep your knees soft. Your heels can stay off the floor."],
      ["Kneeling hip flexor stretch", "Front of hips", "30s per side",
       "Kneel on one knee with the other foot flat in front. Gently tuck your pelvis and squeeze the glute on the kneeling side. Shift forward a little without arching your back. Hold, then switch sides."],
      ["Lying hamstring stretch", "Back of thighs", "30s per side",
       "Lie on your back with knees bent. Lift one leg and hold behind the thigh with both hands. Slowly straighten that knee until you feel a gentle stretch. Keep your hips down, hold and switch legs."]
    ]
  }
];

function mobilityFor(date) {
  const weekday = indexOfDay(date) % 7; // Monday is 0 in the workout calendar.
  if (weekday === 6) return null;
  const index = weekday % mobilityDays.length;
  return { ...mobilityDays[index], letter: "ABC"[index] };
}

// Keep vertical scrolling native in the exercise list. Only the heading drags.
function enableSheetDrag(handle) {
  let drag;
  handle.onpointerdown = event => {
    if (!matchMedia("(max-width: 640px)").matches || !event.isPrimary || event.button !== 0) return;
    handle.setPointerCapture(event.pointerId);
    drag = {id:event.pointerId, y:event.clientY};
  };
  handle.onpointermove = event => {
    if (drag?.id !== event.pointerId) return;
    const distance = Math.max(0,event.clientY-drag.y);
    modal.style.transform = "translateY("+distance+"px)";
  };
  handle.onpointerup = handle.onlostpointercapture = handle.onpointercancel = event => {
    if (drag?.id !== event.pointerId) return;
    const dismiss = event.type === "pointerup" && event.clientY - drag.y > 72;
    drag = null;
    modal.style.removeProperty("transform");
    if (dismiss) modal.close();
  };
}

$("mobility").onclick = () => {
  syncDate();
  const date = location.hash === "#challenge" ? current : selected;
  const routine = mobilityFor(date);
  const label = format(date,{weekday:"short", month:"short", day:"numeric"});
  const icon = $("mobility").querySelector("svg").outerHTML;
  if (!routine) {
    openSheet(`<div id="mobilityPanel">
      <div id="mobilityHead">
        <div class="routine-label">${icon}Mobility · ${label}</div>
        <h2 id="modalTitle">Rest day</h2>
        <div class="routine-meta">Enjoy your day off.</div>
      </div>
    </div>`);
    enableSheetDrag($("mobilityHead"));
    return;
  }
  const rows = routine.moves.map(([name,area,dose,cue]) => `
    <details name="mobilityExercise">
      <summary>
        <span class="move-name">${name}<small>${area}</small></span>
        <span class="dose">${dose}</span>
        <svg class="disclosure" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
      </summary>
      <p>${cue}</p>
    </details>`).join("");
  openSheet(`<div id="mobilityPanel">
    <div id="mobilityHead">
      <div class="routine-label">${icon}Mobility · Day ${routine.letter}</div>
      <h2 id="modalTitle">${routine.title}</h2>
      <div class="routine-meta">${label} · 5 exercises · About 5 min</div>
    </div>
    <div class="mobility-moves">${rows}</div>
    <p class="mobility-tip">Warm up first. Move slowly and stop if you feel pain.</p>
  </div>`);
  enableSheetDrag($("mobilityHead"));
  for (const row of $("mobilityPanel").querySelectorAll("details")) {
    row.ontoggle = () => {
      if (row.open) row.scrollIntoView({block:"nearest"});
    };
  }
};
