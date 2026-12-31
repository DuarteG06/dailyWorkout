"use strict";
const $ = id => document.getElementById(id);
const arrow = '<svg class="arrow" aria-hidden="true" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>';
const poses = {
  walk:[22,6,"M21 12l-4 11 8 5 2 8M17 23l-5 9-6 2M21 12l-8 2-4 6M21 12l6 7 6-1"],
  deadHang:[20,15,"M5 4h30M12 5l2 11 6 4 6-4 2-11M20 20v7l-3 10m3-10 3 10"],
  lean:[6,14,"M11 18l19 5 6 8M11 18l7 13h-5M4 35h32"],
  dip:[18,7,"M4 23h10M6 23v12M18 13l-1 12 12 1 4 9h3M18 13l-8 3 2 7"],
  hang:[21,11,"M6 4h28M11 5l2 10 8 3 7-4 2-9M21 17l-2 11 11-2 2 9M19 28l7 2 1 6"],
  prone:[7,15,"M3 10l10 12 12 1 11-9M5 31h30"],
  bird:[10,13,"M3 19l20 2 13-4M14 20l-2 12M23 21l3 10h8"],
  tap:[7,12,"M12 16l21 10 2 5M12 16l-2 15H6M15 17l6 7-10-4"],
  pike:[8,23,"M11 20l9-10 14 21M11 20l3 6-9 5M4 35h32"],
  side:[7,15,"M11 19l23 10M11 19l-2 12h-5M11 19l5-14"],
  climb:[7,12,"M12 16l12 5 10 10M12 16l-2 15H6M24 21l-8 4 7 6"],
  raise:[6,23,"M11 26h12l7-19M12 26l6 3M5 33h30"],
  front:[7,15,"M12 19l21 8 2 4M12 19l-1 12H5M4 35h32"],
  pull:[20,11,"M5 4h30M9 5l3 11 8 2 8-2 3-11M20 17v9l-3 10m3-10 3 10"],
  row:[29,9,"M24 13l-11 8 5 7-6 8M13 21l-2 7-4 8M24 13l-7 2 8 7M7 36h7l11-14"],
  press:[20,12,"M9 5l1 11 10 2 10-2 1-11M20 18v8l-5 10m5-10 5 10M6 5h6m16 0h6"],
  spread:[20,7,"M4 13l16 1 16-1M20 14v10L11 36m9-12 9 12"],
  stand:[20,6,"M11 22l3-9 6-1 6 1 3 9M20 12v13l-4 10m4-10 4 10"],
  curl:[19,6,"M19 12v13l-5 11m5-11 5 11M19 13l8 9 5-9M19 13l-7 9-5-9"],
  squat:[24,7,"M22 13l-10 10 14 2-2 10h6M22 13l12 4M12 23l8 3-4 9"],
  lunge:[22,7,"M21 13l-4 11 13-1 2 12h4M17 24l-5 9H4M21 13l-8 3 4 6M21 13l4 6 7-2"],
  bridge:[6,27,"M11 29l14-11 8 12h4M11 29h10M4 34h32"],
  push:[7,14,"M12 18l21 8 2 5M12 18l4 6-6 7H6M4 35h32"],
  floor:[7,21,"M11 26h12l6-10 6 11M12 26l4-7 5 5M5 32h31"],
  tuck:[7,21,"M11 25l9 4 6-14 10 3M11 25l8-8M4 34h30"]
};
function tile(m,i) {
  const [x,y,path] = poses[m.pose];
  return `<span class="tile ${["blue","purple","orange"][i]}"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="${x}" cy="${y}" r="3.6"/><path d="${path}"/></svg></span>`;
}

// Encode local calendar dates as whole days, independent of DST offsets.
const DAY = 86400000;
function localDay(now = new Date()) {
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / DAY;
}
const epoch = Date.UTC(2026,11,28) / DAY; // Monday of week A
const indexOfDay = d => ((d - epoch) % schedule.length + schedule.length) % schedule.length;
const format = (d, options) => new Date(d * DAY).toLocaleDateString("en-US",{timeZone:"UTC", ...options});
const fullDate = d => format(d,{dateStyle:"full"});
let current = localDay(), selected = current, theme = 0;
const available = {bar:true,band:true,loop:true,chair:false};
const prefKey = "dailyWorkout.gear.v1";
try {
  const prefs = JSON.parse(localStorage.getItem(prefKey));
  for (const id of Object.keys(gear)) if (typeof prefs?.[id] === "boolean") available[id]=prefs[id];
} catch { /* Storage is optional. */ }

const weekButtons = Array.from($("rotation").children);
weekButtons.forEach((b, i) => {
  b.onclick = () => select(selected + 7 * (i - Math.floor(indexOfDay(selected)/7)));
});

function renderWeek() {
  const active = Math.floor(indexOfDay(selected) / 7);
  weekButtons.forEach((b,i) => b.setAttribute("aria-pressed", i === active));
  const monday = selected - indexOfDay(selected)%7;
  $("month").textContent=format(selected,{month:"long",year:"numeric"});
  const week=$("week");
  if (week.dataset.monday !== String(monday)) {
    week.dataset.monday=monday;
    week.replaceChildren();
    for(let d=monday;d<monday+7;d++){
      const b=document.createElement("button");
      b.className="day";
      b.setAttribute("aria-label",fullDate(d)+", "+schedule[indexOfDay(d)].title);
      b.innerHTML=`<span>${format(d,{weekday:"short"})}</span><b>${format(d,{day:"numeric"})}</b>`;
      b.onclick=()=>select(d);
      week.append(b);
    }
  }
  Array.from(week.children).forEach((b,i)=>{
    b.setAttribute("aria-pressed",monday+i===selected);
    if (monday+i===current) b.setAttribute("aria-current","date");
    else b.removeAttribute("aria-current");
  });
}
function details(m,slot) {
  const equipment = m===slot.primary && slot.equipment ? shortGear[slot.equipment] : "Bodyweight";
  return `<span class="meta">${m.dose}<i></i>${equipment}</span>`;
}
const modal=document.querySelector("dialog");
let opener;
function openSheet(html) {
  $("content").innerHTML=html;
  if (!modal.open) {
    opener=document.activeElement;
    modal.showModal();
  }
  $("close").focus();
  modal.scrollTop=0;
}
$("close").onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal) modal.close()};
modal.onclose=()=>{if(opener?.isConnected) opener.focus()};
const shortGear = {bar:"Pull-up bar",band:"Band",loop:"Mini loop",chair:"Chair"};
const swapIcon = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 8h17l-4-4M21 16H4l4 4"/></svg>';
// One-off changes affect only this date in the open tab, never equipment preferences.
const overrides = new Map();
function exerciseFor(slot,i) {
  const alternate = overrides.get(selected+":"+i) ?? (slot.equipment && !available[slot.equipment]);
  return alternate ? slot.swap : slot.primary;
}
function swapText(slot,m) {
  if (m===slot.primary) return "No equipment";
  return slot.equipment==="chair" ? "Try chair dips" : "Use "+shortGear[slot.equipment].toLowerCase();
}
function swapMove(slot,i) {
  overrides.set(selected+":"+i,exerciseFor(slot,i)===slot.primary);
  renderExercises(schedule[indexOfDay(selected)]);
}
function showExercise(slot,i) {
  const m=exerciseFor(slot,i);
  const other=m===slot.primary ? slot.swap : slot.primary;
  const swapLabel = other && (slot.equipment==="chair" && other===slot.primary
    ? "Try chair dips" : swapText(slot,m)+"<br>"+other.name);
  openSheet(`${tile(m,i)}<h2 id="modalTitle">${m.name}</h2>${details(m,slot)}
    <p class="instruction">${m.cue}</p>
    ${other ? '<button id="swap">'+swapIcon+'<span>'+swapLabel+'</span></button>' : ""}`);
  if(other) $("swap").onclick=()=>{
    swapMove(slot,i);
    opener=$("list").children[i].querySelector(".entry");
    showExercise(slot,i);
    $("swap").focus();
  };
}
function renderExercises(plan) {
  $("workout").hidden = !plan.slots.length;
  $("heading").textContent=selected===current?"Today’s exercises":"Exercises";
  $("list").replaceChildren();
  plan.slots.forEach((slot,i)=>{
    const m=exerciseFor(slot,i);
    const row=document.createElement("div");
    row.className="exercise";
    const b=document.createElement("button");
    b.className="entry";
    b.setAttribute("aria-haspopup","dialog");
    b.innerHTML=`${tile(m,i)}<span class="label"><strong>${m.name}</strong>${details(m,slot)}</span>${arrow}`;
    b.onclick=()=>showExercise(slot,i);
    row.append(b);
    if(slot.swap){
      const swap=document.createElement("button");
      swap.className="switch-move";
      const other=m===slot.primary ? slot.swap : slot.primary;
      swap.innerHTML=swapIcon+swapText(slot,m);
      swap.setAttribute("aria-label",swapText(slot,m)+": swap "+m.name+" for "+other.name);
      swap.onclick=()=>{
        swapMove(slot,i);
        $("list").children[i].querySelector(".switch-move").focus({preventScroll:true});
      };
      row.append(swap);
    }
    $("list").append(row);
  });
}
$("equipment").onclick=()=>{
  const options=Object.entries(gear).map(([id,label])=>
    `<label class="choice">${label}<input type="checkbox" role="switch" name="${id}" ${available[id]?"checked":""}></label>`).join("");
  openSheet(`<h2 id="modalTitle">Equipment</h2>
    <p>Turn off any item to use bodyweight exercises. Chair dips are optional. Skip them if you have shoulder problems.</p>
    <form><div class="choices">${options}</div><button class="primary">Done</button></form>`);
  modal.querySelector("form").onsubmit=e=>{
    e.preventDefault();
    for(const input of modal.querySelectorAll("input")) available[input.name]=input.checked;
    try { localStorage.setItem(prefKey,JSON.stringify(available)) } catch { /* Keep in memory. */ }
    overrides.clear();
    challengeSwaps.clear();
    modal.close();
    render();
  };
};
const challengeSwaps = new Set();
const trophy = $("challengeLink").querySelector("svg").outerHTML;
function goalList(container, items) {
  container.replaceChildren();
  items.forEach((item,i)=>{
    const row=document.createElement("div");
    row.className="exercise";
    const b=document.createElement("button");
    b.className="entry";
    b.setAttribute("aria-haspopup","dialog");
    const unit=item.timed ? "sec" : (item.unit || "rep")+(item.count===1?"":"s");
    const total=item.count+" "+unit;
    const hint=item.alternating ? "Total, alternating sides" : item.timed ? "Hold" : "";
    b.innerHTML=`${tile(item,i)}<span class="label"><strong>${item.name}</strong>${hint ? '<span class="meta">'+hint+'</span>' : ''}</span><b class="amount">${total}</b>${arrow}`;
    b.onclick=()=>openSheet(`${tile(item,i)}<h2 id="modalTitle">${item.name}</h2>
      <span class="meta">${total} total${item.timed ? " · 1 second counts as 1 rep" : ""}</span>
      <p class="instruction">${item.cue}</p>${item.alternating?"<p>Count each side as one rep. Alternate sides until you reach the total.</p>":""}`);
    row.append(b);
    if(item.key){
      const swap=document.createElement("button");
      swap.className="switch-move";
      swap.innerHTML=swapIcon+item.action;
      swap.onclick=()=>{
        if(challengeSwaps.has(item.key)) challengeSwaps.delete(item.key);
        else challengeSwaps.add(item.key);
        renderChallenge();
        container.children[i].querySelector(".switch-move").focus({preventScroll:true});
      };
      row.append(swap);
    }
    container.append(row);
  });
}
function renderChallenge(){
  const target=challengeFor(current,available.bar,challengeSwaps);
  const {number,days,steps,preview,strength,easy}=target;
  const timed=strength.some(move=>move.timed);
  $("challengeDate").textContent=(preview?"Starts ":"")+fullDate(target.date);
  $("date").innerHTML=trophy+(preview?"Preview · ":"")+"Day "+number+" of "+days;
  $("focus").textContent=steps ? steps.toLocaleString("en-US")+" steps" : number+(number===1?" rep":" reps");
  $("subtitle").textContent=steps ? "Active rest · Easy walking" : target.focus;
  $("goalNote").textContent=steps ? "Count your usual walking toward today’s steps. No reps to make up." :
    timed ? "Each second you hold counts as one rep. Split the time into short holds." :
    number===1 ? "One rep to start the year." : "Split the total into sets whenever you like.";
  $("strengthBlock").hidden=!strength.length;
  $("easyBlock").hidden=!easy.length;
  if (easy.length) $("goalNote").textContent += " Each easy step or tap adds one rep.";
  $("goalHeading").textContent=preview?"Day 1":easy.length?"Strength":"Today’s exercises";
  goalList($("strengthList"),strength);
  goalList($("easyList"),easy);
  $("goalTip").textContent=steps ? "Walk at a comfortable pace and take breaks as needed." :
    "Use this as your workout for the day. Scale down if tired and stop if anything hurts.";
  $("hero").classList.toggle("rest",Boolean(steps));
  theme=steps?0:4;
  paint();
}
function render() {
  const challenge=location.hash==="#challenge";
  const active=challenge?"challengeLink":"standardLink";
  for(const key of ["standardLink","challengeLink"]){
    if(key===active) $(key).setAttribute("aria-current","page");
    else $(key).removeAttribute("aria-current");
  }
  $("calendar").hidden=challenge;
  $("challengeTop").hidden=$("dailyGoal").hidden=!challenge;
  if(challenge){
    $("workout").hidden=true;
    renderChallenge();
    return;
  }
  renderWeek();
  const index=indexOfDay(selected);
  const plan=schedule[index], resting=!plan.slots.length;
  $("hero").classList.toggle("rest",resting);
  const date=format(selected,{weekday:"long",month:"long",day:"numeric"});
  const symbol=resting ? '<path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z"/>' : '<path d="M14 2L4 14h7l-1 8 10-13h-7z"/>';
  $("date").innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${symbol}</svg>${date}`;
  $("focus").textContent=plan.title;
  $("subtitle").textContent=resting ? "Take it easy and let your muscles recover." : "3 exercises · "+(index%7===5?"1 easy round":"1–2 rounds");
  renderExercises(plan);
  theme=resting?0:1+index%3;
  paint();
}
const canvas=document.querySelector("canvas");
function paint(){drawScene(canvas,theme)}
new ResizeObserver(paint).observe($("hero"));
function select(day){selected=day;render()}
$("prev").onclick=()=>select(selected-7);
$("next").onclick=()=>select(selected+7);
$("today").onclick=()=>select(current=localDay());

let timer;
function syncDate() {
  const now=new Date(), d=localDay(now);
  if(current!==d) {
    if(modal.open && !modal.querySelector("form")) modal.close();
    challengeSwaps.clear();
    current=d;
    select(d);
  }
  const midnight=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);
  clearTimeout(timer);
  timer=setTimeout(syncDate,Math.min(60000,midnight-now+30));
}
window.addEventListener("hashchange",()=>{
  if(modal.open) modal.close();
  syncDate();
  render();
  window.scrollTo(0,0);
});
window.addEventListener("pageshow",syncDate);
window.addEventListener("focus",syncDate);
document.addEventListener("visibilitychange",syncDate);
render();
syncDate();
