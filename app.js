"use strict";
const $ = id => document.getElementById(id);
const arrow = '<svg class="arrow" aria-hidden="true" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>';
const poses = {
  pull:[20,11,"M5 4h30M9 5l3 11 8 2 8-2 3-11M20 17v9l-3 10m3-10 3 10"],
  row:[29,9,"M24 13l-11 8 5 7-6 8M13 21l-2 7-4 8M24 13l-7 2 8 7M7 36h7l11-14"],
  hang:[21,11,"M6 4h28M11 5l2 10 8 3 7-4 2-9M21 17l-2 11 11-2 2 9M19 28l7 2 1 6"],
  press:[20,12,"M9 5l1 11 10 2 10-2 1-11M20 18v8l-5 10m5-10 5 10M6 5h6m16 0h6"],
  spread:[20,7,"M4 13l16 1 16-1M20 14v10L11 36m9-12 9 12"],
  stand:[20,6,"M11 22l3-9 6-1 6 1 3 9M20 12v13l-4 10m4-10 4 10"],
  curl:[19,6,"M19 12v13l-5 11m5-11 5 11M19 13l8 9 5-9M19 13l-7 9-5-9"],
  squat:[24,7,"M22 13l-10 10 14 2-2 10h6M22 13l12 4M12 23l8 3-4 9"],
  hinge:[32,14,"M27 16l-14 3 5 9-5 8M13 19l-4 9-2 8M26 16l1 13"],
  lunge:[22,7,"M21 13l-4 11 13-1 2 12h4M17 24l-5 9H4M21 13l-8 3 4 6M21 13l4 6 7-2"],
  bridge:[6,27,"M11 29l14-11 8 12h4M11 29h10M4 34h32"],
  plank:[7,15,"M11 19l23 10M11 19l-2 12h-5M11 19l5-14"],
  push:[7,14,"M12 18l21 8 2 5M12 18l4 6-6 7H6M4 35h32"],
  bird:[10,13,"M3 19l20 2 13-4M14 20l-2 12M23 21l3 10h8"],
  prone:[7,19,"M3 14l10 9 21 3M13 23l-9 4M5 32h30"],
  pike:[8,23,"M11 20l9-10 14 21M11 20l3 6-9 5M4 35h32"],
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
const indexOfDay = d => ((d - epoch) % 14 + 14) % 14;
const format = (d, options) => new Date(d * DAY).toLocaleDateString("en-US",{timeZone:"UTC", ...options});
const fullDate = d => format(d,{dateStyle:"full"});
let current = localDay(), selected = current, theme = 0;
const available = {bar:true,band:true,loop:true};
const prefKey = "dailyWorkout.gear.v1";
try {
  const prefs = JSON.parse(localStorage.getItem(prefKey));
  for (const id of Object.keys(gear)) if (typeof prefs?.[id] === "boolean") available[id]=prefs[id];
} catch { /* Storage is optional. */ }

function renderWeek() {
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
  const equipment = m===slot.primary && slot.equipment ? gear[slot.equipment] : "Bodyweight";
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
function showExercise(slot,m,i) {
  const other=m===slot.primary ? slot.swap : slot.primary;
  openSheet(`${tile(m,i)}<h2 id="modalTitle">${m.name}</h2>${details(m,slot)}
    <p class="instruction">${m.cue}</p>
    ${other ? '<button id="swap">View '+other.name+'</button>' : ""}`);
  if(other) $("swap").onclick=()=>showExercise(slot,other,i);
}
$("equipment").onclick=()=>{
  const options=Object.entries(gear).map(([id,label])=>
    `<label class="choice">${label}<input type="checkbox" role="switch" name="${id}" ${available[id]?"checked":""}></label>`).join("");
  openSheet(`<h2 id="modalTitle">Equipment</h2>
    <p>Choose what you have. Leave an item off to get bodyweight alternatives.</p>
    <form><div class="choices">${options}</div><button class="primary">Done</button></form>`);
  modal.querySelector("form").onsubmit=e=>{
    e.preventDefault();
    for(const input of modal.querySelectorAll("input")) available[input.name]=input.checked;
    try { localStorage.setItem(prefKey,JSON.stringify(available)) } catch { /* Keep in memory. */ }
    modal.close();
    render();
  };
};
function render() {
  renderWeek();
  const index=indexOfDay(selected);
  const plan=schedule[index], resting=!plan.slots.length;
  const workout=resting ? schedule[(index+1)%14] : plan;
  const date=format(selected,{weekday:"long",month:"long",day:"numeric"});
  const symbol=resting ? '<path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z"/>' : '<path d="M14 2L4 14h7l-1 8 10-13h-7z"/>';
  $("date").innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${symbol}</svg>${date}`;
  $("focus").textContent=plan.title;
  $("subtitle").textContent=resting ? "Take it easy and let your muscles recover." : "3 exercises · "+(index%7===5?"1 easy round":"1–2 rounds");
  $("heading").textContent=resting ? (selected===current?"Tomorrow’s workout":"Next workout") : (selected===current?"Today’s exercises":"Exercises");
  $("context").textContent="";
  if(resting){
    const button=document.createElement("button");
    button.innerHTML=workout.title+arrow;
    button.setAttribute("aria-label","View "+workout.title+" on "+fullDate(selected+1));
    button.onclick=()=>{select(selected+1);document.querySelector(".day[aria-pressed=true]").focus()};
    $("context").append(button);
  } else $("context").textContent=index<7?"Week A":"Week B";
  $("list").replaceChildren();
  workout.slots.forEach((s,i)=>{
    const m=s.equipment && !available[s.equipment] ? s.swap : s.primary;
    const b=document.createElement("button");
    b.className="entry";
    b.setAttribute("aria-haspopup","dialog");
    b.innerHTML=`${tile(m,i)}<span class="label"><strong>${m.name}</strong>${details(m,s)}</span>${arrow}`;
    b.onclick=()=>showExercise(s,m,i);
    $("list").append(b);
  });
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
    current=d;
    select(d);
  }
  const midnight=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);
  clearTimeout(timer);
  timer=setTimeout(syncDate,Math.min(60000,midnight-now+30));
}
window.addEventListener("pageshow",syncDate);
window.addEventListener("focus",syncDate);
document.addEventListener("visibilitychange",syncDate);
render();
syncDate();
