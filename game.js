"use strict";
const $=id=>document.getElementById(id);
const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
const lerp=(a,b,t)=>a+(b-a)*t;
const ease=t=>t*t*(3-2*t);
const norm=s=>String(s).trim().toLowerCase().replace(/\s+/g," ").replace(/[.!?]+$/,"");
const VW=1280,VH=720,GROUND=570;
const ATLAS={
  bg:{file:"runner-backgrounds.webp",cols:2,rows:2},
  hero:{file:"hero-sprites.webp",cols:4,rows:4},
  monster:{file:"monster-sprites.webp",cols:2,rows:2},
  props:{file:"runner-props.webp",cols:4,rows:4},
  actions:{file:"hero-actions.webp",cols:4,rows:3},
  npcs:{file:"runner-npcs.webp",cols:4,rows:2},
  gear:{file:"route-gear.webp",cols:4,rows:4},
  gear2:{file:"route-gear2.webp",cols:4,rows:4},
  costume:{file:"hero-costumes.webp",cols:2,rows:2}
};
const THEME=[
 {top:"#7dbe52",edge:"#3e7937",ground:"#876047",deep:"#34291c",accent:"#dbd89a"},
 {top:"#81a8b7",edge:"#496a7d",ground:"#405866",deep:"#263642",accent:"#92dadd"},
 {top:"#e0bf85",edge:"#ae845c",ground:"#8a765c",deep:"#4b382b",accent:"#e3c9a0"},
 {top:"#b1b0e8",edge:"#7d76b0",ground:"#59618c",deep:"#292947",accent:"#d0c4ff"}
];
const ITEMS={
 coin:["props",0,"Coins"],key:["props",2,"Key"],apple:["props",5,"Apple"],rope:["props",7,"Rope"],
 helmet:["gear",2,"Helmet"],badge:["gear",10,"Badge"],map:["gear",8,"Map"],star:["gear2",1,"Star drawing"],
 word:["gear2",1,"Magic word"],wand:["gear2",11,"Wand"],wizard:["gear2",10,"Wizard outfit"],trophy:["props",12,"Trophy"]
};
const bagCopy=b=>({...b});
function capture(g=game){return {bag:bagCopy(g.bag),money:g.money,carried:g.carried,flags:{...g.flags}};}
function restore(st){game.bag=bagCopy(st.bag);game.money=st.money;game.carried=st.carried;game.flags={...st.flags};}
function hasRequirement(st,req){
 if(req.startsWith("flag:"))return !!st.flags[req.slice(5)];
 if(req.startsWith("money:"))return st.money>=Number(req.slice(6));
 if(req.startsWith("held:"))return st.carried===req.slice(5);
 return (st.bag[req]||0)>0;
}
function resultState(st,move){
 const out={bag:bagCopy(st.bag),money:st.money,carried:st.carried,flags:{...st.flags}};
 for(const r of move.requires||[])if(!hasRequirement(st,r))throw Error("Missing required item: "+r);
 for(const item of move.gain||[])out.bag[item]=(out.bag[item]||0)+1;
 for(const item of move.lose||[]){out.bag[item]--;if(out.bag[item]<=0)delete out.bag[item];}
 out.money+=move.money||0;if(out.money<0)throw Error("Not enough coins");
 if(Object.prototype.hasOwnProperty.call(move,"carry"))out.carried=move.carry;
 if(move.flag)out.flags[move.flag]=true;
 return out;
}
function syncDock(phase){
 $("gatePanel").hidden=phase!=="gate";
 $("readingPanel").hidden=!["action","read"].includes(phase);
 $("runControls").hidden=phase!=="run";
 $("replayBtn").hidden=!["action","read"].includes(phase);
 $("continueBtn").hidden=!["action","read"].includes(phase);
 if(phase==="run")syncMovementControls();
}
const BASIC_POSE={idle:4,jump:5,crouch:6,crawl:7,bike:10,fly:11,swing:12,cart:13,bend:14,cheer:15};
const ACTION_POSE={take:0,eat:1,drink:2,give:3,read:4,write:5,draw:6,sing:7,sleep:8,wake:9,think:10,trophy:11};
const canvas=$("canvas"),ctx=canvas.getContext("2d",{alpha:false});
let MODE=stored("escape-run-mode","choose")==="type"?"type":"choose";
let MOVEMENT=stored("escape-movement-mode","auto")==="manual"?"manual":"auto";
let completed=stored("escape-run-completed",[]);
if(!Array.isArray(completed))completed=[];
let worldIndex=0,game=null,raf=0,screen="menu",startToken=0;
const held={left:false,right:false};
const images={},loadFailures=[];
function stored(key,fallback){try{const v=localStorage.getItem(key);return v===null?fallback:JSON.parse(v);}catch{return fallback;}}
function save(key,value){try{localStorage.setItem(key,JSON.stringify(value));}catch{}}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;}
function loadImages(){
 return Promise.all(Object.entries(ATLAS).map(([name,a])=>new Promise(resolve=>{
   const img=new Image();images[name]=img;
   img.onload=()=>resolve();img.onerror=()=>{loadFailures.push(name);resolve();};img.src=assetURL(a.file);
 })));
}
const imageReady=loadImages();
function setMode(mode){MODE=mode;save("escape-run-mode",mode);document.querySelectorAll(".answer-tab").forEach(b=>{b.classList.toggle("active",b.dataset.mode===mode);b.setAttribute("aria-pressed",String(b.dataset.mode===mode));});}
document.querySelectorAll(".answer-tab").forEach(b=>b.onclick=()=>setMode(b.dataset.mode));
function setMovement(mode){
 MOVEMENT=mode==="manual"?"manual":"auto";
 save("escape-movement-mode",MOVEMENT);
 document.querySelectorAll(".movement-tab").forEach(b=>{const selected=b.dataset.movement===MOVEMENT;b.classList.toggle("active",selected);b.setAttribute("aria-pressed",String(selected));});
 $("movementDescription").textContent=MOVEMENT==="manual"?"Hold the arrow keys to move. Release them to stop.":"The hero runs automatically. Jump to collect coins.";
}
function syncMovementControls(){
 const manual=(game?.movement||MOVEMENT)==="manual";
 $("controlHint").textContent=manual?"Hold ← / → or A / D to move · Space / ↑ to jump · Release to stop":"Space / ↑ to jump · ← to slow down · → to sprint";
 $("slowBtn").textContent=manual?"← Left":"Slow";
 $("speedBtn").textContent=manual?"Right →":"Sprint";
 $("slowBtn").setAttribute("aria-label",manual?"Hold to move left":"Hold to slow down");
 $("speedBtn").setAttribute("aria-label",manual?"Hold to move right":"Hold to sprint");
}
document.querySelectorAll(".movement-tab").forEach(b=>b.onclick=()=>setMovement(b.dataset.movement));
setMode(MODE);setMovement(MOVEMENT);
function showScreen(which){
 screen=which;for(const id of ["menu","game","results"])$(id).hidden=id!==which;
 $("mapBtn").hidden=which==="menu";$("pauseBtn").hidden=which!=="game";
 if(which!=="game"){held.left=held.right=false;cancelAnimationFrame(raf);raf=0;game&& (game.phase="ended");}
 window.scrollTo({top:0,behavior:"instant"});
}
function showMenu(){
 startToken++;
 showScreen("menu");
 const grid=$("worldCards");grid.replaceChildren();
 WORLDS.forEach((world,i)=>{
   const card=document.createElement("button");card.className="world-card";card.type="button";card.setAttribute("aria-label",world.name+": "+world.verbs.length+" verbs");
   card.innerHTML='<div class="world-cover"></div><div class="world-body"><h3></h3><p class="world-goal"></p><div class="world-meta"><span></span><span class="complete-tag"></span></div><div class="play-label">Start adventure</div></div>';
   card.querySelector("h3").textContent=world.name;card.querySelector(".world-goal").textContent=world.subtitle;card.querySelector(".world-meta span").textContent=world.verbs.length+" verbs";
   card.querySelector(".world-cover").style.backgroundPosition=(i%2*100)+"% "+(Math.floor(i/2)*100)+"%";
   if(completed.includes(i))card.querySelector(".complete-tag").textContent="Completed";
   card.onclick=()=>start(i);grid.append(card);
 });
}
$("mapBtn").onclick=showMenu;$("backBtn").onclick=showMenu;
function routeFor(verbs){
 let x=800;const gates=[],coins=[],obstacles=[];
 verbs.forEach((v,i)=>{
   const move=v.move,prev=gates[i-1],same=!!(prev&&move.scene&&move.scene===prev.move.scene);
   if(same)x=prev.x;else if(prev&&move.nearPrevious)x=prev.end+155;
   const length=move.length||190;
   const stop=same?prev.end:x-75;
   const travelling=["dash","swim","swing","ride","fly","cart","fall","ferry","portal","approach","build","grow"].includes(move.kind);
   const end=move.kind==="fall"?x+length*.72:move.kind==="portal"?(v.base==="sing"?x+335:move.climb?x+135:x+130):travelling?x+length+70:x+39;
   const gate={x,len:length,stop,end,v,move,i,cleared:false,scene:move.scene||v.base};
   gates.push(gate);
   if(!same&&!move.nearPrevious){
     const from=prev?prev.end+175:280, gap=stop-from;
     if(gap>240){
       const obstacleX=from+gap*.5;
       obstacles.push({x:obstacleX,size:50,prop:i%2?6:3,hit:false});
       [0,1,2].forEach(n=>coins.push({x:obstacleX-65+n*65,y:GROUND-130-(n===1?25:0),taken:false}));
     }
     if(gap>100){coins.push({x:from+18,y:GROUND-50,taken:false});coins.push({x:stop-42,y:GROUND-48,taken:false});}
   }
   x=end+520+(i%3)*25;
 });
 const last=gates[gates.length-1];
 return {gates,coins,obstacles,finish:last.end+300};
}
async function start(i,review){
 const token=++startToken;worldIndex=i;held.left=held.right=false;
 const list=WORLDS[i].verbs.slice(); // Replay the complete route so every prerequisite remains present.
 showScreen("game");$("worldLabel").textContent=WORLDS[i].name+(review?" · review":"");$("gameTitle").textContent=WORLDS[i].goal;
 $("loading").hidden=false;syncDock("run");$("pauseOverlay").hidden=true;$("notice").hidden=true;
 await imageReady;
 if(token!==startToken)return;
 if(loadFailures.length){$("loading").querySelector("h2").textContent="Game artwork could not load";$("loading").querySelector("p").textContent="Reload the page and try again.";return;}
 cancelAnimationFrame(raf);
 const route=routeFor(list);
 game={list,review:!!review,route,movement:MOVEMENT,runMoving:MOVEMENT!=="manual",phase:"run",gateIndex:0,player:{x:260,feet:GROUND,vy:0,pose:MOVEMENT==="manual"?"idle":"run",scale:1,facing:1},cam:0,gap:220,gapTarget:220,monster:{mode:WORLDS[i].chase?"chase":"safe",x:40,facing:1,moving:false},
   money:WORLDS[i].money||0,bag:bagCopy(WORLDS[i].kit||{}),carried:null,flags:{},story:[],missed:new Set(),jumps:0,particles:[],attempts:0,noticeUntil:0,last:0,clock:0,checkpoint:260,action:null,pauseFrom:"run",prevX:130};
 $("loading").hidden=true;syncDock("run");
 $("pauseBtn").textContent="Pause";updateHUD();$("bagMessage").textContent=i===2?"Packed before leaving: 5 coins and an apple.":"Collect useful items on your way.";
 $("modalTitle").textContent=WORLDS[i].name;$("modalText").textContent=WORLDS[i].intro;$("resumeBtn").textContent="Start";game.pauseFrom="run";game.phase="paused";$("pauseOverlay").hidden=false;syncDock("paused");raf=requestAnimationFrame(loop);
}
function updateBag(){
 const bag=$("bagSlots");bag.replaceChildren();
 function chip(key,num,held=false){
   const [sheet,tile,label]=ITEMS[key],el=document.createElement("span");
   el.className="item-chip"+(held?" held":"");el.title=held?"In his hand: "+label:label;
   const pic=document.createElement("span");pic.className="item-icon";
   pic.style.backgroundImage='url("'+assetURL(ATLAS[sheet].file)+'")';
   pic.style.backgroundPosition=((tile%4)/3*100)+"% "+(Math.floor(tile/4)/3*100)+"%";
   el.append(pic);
   const t=document.createElement("span");t.textContent=held?"Coin in hand":key==="coin"?String(num):label+(num>1?" ×"+num:"");
   el.append(t);bag.append(el);
 }
 chip("coin",game.money);
 for(const [k,n] of Object.entries(game.bag))if(n>0&&ITEMS[k])chip(k,n);
 if(game.carried)chip(game.carried,1,true);
}
function updateHUD(){
 if(!game)return;
 $("coinHud").textContent=game.money;
 $("verbHud").textContent=game.gateIndex+"/"+game.list.length;
 $("progress").replaceChildren(...game.list.map((_,i)=>{const span=document.createElement("span");if(i<game.gateIndex)span.className="done";else if(i===game.gateIndex)span.className="current";return span;}));
 updateGap();updateBag();
}
function assetURL(filename){return typeof ASSET_DATA!=="undefined"&&ASSET_DATA[filename]?ASSET_DATA[filename]:"assets/"+filename;}
function chasing(){return game?.monster.mode==="chase";}
function updateGap(){
 if(!game)return;const m=game.monster,d=game.player.x-m.x;
 $("gapLabel").textContent=m.mode==="chase"?"Monster distance":"Monster";
 $("gapText").textContent=m.mode==="search"?"Searching":m.mode==="blocked"?"Left behind":m.mode==="safe"?"Safe here":d<100?"Very close":d<180?"Closer":"Safe";
 $("gapFill").style.width=m.mode==="chase"?clamp((d-40)/260*100,5,100)+"%":"100%";
 document.querySelector(".stage-hud").classList.toggle("danger",chasing()&&d<130);
}
function addGap(delta){if(chasing()){game.gapTarget=clamp(game.gapTarget+delta,55,320);updateGap();}}
function moveMonster(dt){
 const g=game,m=g.monster;
 m.moving=false;
 if(m.mode!=="chase")return;
 // Independent world coordinate: the monster approaches on foot, never teleports to the player.
 const target=g.player.x-g.gapTarget;
 const step=clamp(target-m.x,0,245*dt);
 m.x+=step;m.facing=1;m.moving=step>.05;updateGap();
}
function actionMonster(a,f){
 const m=game.monster,prev=a.monsterBefore,g=a.gate,kind=g.move.threat;
 Object.assign(m,prev);m.moving=false;
 if(kind==="search"){
  // It approaches the tree, loses sight of the hero and turns back along the trail.
  const approach=Math.max(prev.x,a.from-85),retreat=approach-270;
  if(f<.48){m.x=lerp(prev.x,approach,ease(clamp(f/.3,0,1)));m.facing=1;m.moving=f<.3;}
  else{m.x=lerp(approach,retreat,ease((f-.48)/.52));m.facing=-1;m.moving=f<1;}
  m.mode=f>.25?"search":"chase";
 }else if(kind==="chase"){
  // The rustle of the leaves reveals the hiding place; it turns towards the sound.
  m.mode=f>.66?"chase":"search";m.facing=f>.66?1:prev.facing;
  m.x=prev.x+Math.max(0,Math.min(game.player.x-230-prev.x,100))*ease(clamp((f-.66)/.34,0,1));m.moving=f>.66&&f<1;
 }else if(kind==="blocked"){
  // It stops at the near bank, mine gate or castle door and remains there for this chapter.
  const barrier=g.v.base==="sing"?g.x+190:g.x-78;
  m.x=lerp(prev.x,Math.max(prev.x,Math.min(barrier,a.to-100)),ease(clamp(f/.85,0,1)));
  m.mode=f>=.85?"blocked":prev.mode;m.facing=1;m.moving=f<.85;
 }else if(prev.mode==="chase"){
  const target=Math.max(prev.x,game.player.x-game.gapTarget);
  m.x=lerp(prev.x,target,ease(f));m.moving=f<1&&target>prev.x+5;
 }
 updateGap();
}
function jump(){
 if(!game||game.phase!=="run"||game.player.feet<GROUND-2)return;
 game.player.vy=-610;game.jumps++;game.player.pose="jump";
}
$("jumpBtn").addEventListener("pointerdown",e=>{e.preventDefault();jump();});
canvas.addEventListener("pointerdown",e=>{e.preventDefault();jump();});
function hold(btn,key){
 btn.addEventListener("pointerdown",e=>{if(!game||game.phase!=="run")return;btn.setPointerCapture(e.pointerId);held[key]=true;e.preventDefault()});
 for(const type of ["pointerup","pointercancel","lostpointercapture"])btn.addEventListener(type,()=>{held[key]=false});
}
hold($("slowBtn"),"left");hold($("speedBtn"),"right");
document.addEventListener("keydown",e=>{
 if(screen!=="game"||!game)return;
 if(e.key==="Escape"){if(game.phase==="paused")resume();else pause();return;}
 if(game.phase==="gate"&&MODE==="choose"&&/^([123])$/.test(e.key)){
  const b=$("choiceButtons").children[Number(e.key)-1];if(b&&!b.disabled)b.click();return;
 }
 if(game.phase!=="run")return;
 const left=e.key==="ArrowLeft"||e.code==="KeyA",right=e.key==="ArrowRight"||e.code==="KeyD";
 const up=e.key===" "||e.key==="ArrowUp"||e.code==="KeyW";
 if(left||right||up)e.preventDefault();
 if(up&&!e.repeat)jump();
 if(left)held.left=true;
 if(right)held.right=true;
});
document.addEventListener("keyup",e=>{
 if(e.key==="ArrowLeft"||e.code==="KeyA")held.left=false;
 if(e.key==="ArrowRight"||e.code==="KeyD")held.right=false;
});
window.addEventListener("blur",()=>{held.left=held.right=false;});
document.addEventListener("visibilitychange",()=>{if(document.hidden)held.left=held.right=false;});
function pause(){
 if(!game||screen!=="game"||["paused","caught","ended"].includes(game.phase))return;
 game.pauseFrom=game.phase;game.phase="paused";held.left=held.right=false;syncDock("paused");
 $("modalTitle").textContent="Paused";$("modalText").textContent="Ready to keep running?";$("resumeBtn").textContent="Resume";
 $("pauseOverlay").hidden=false;$("pauseBtn").textContent="Resume";
}
function caught(){
 game.phase="caught";held.left=held.right=false;
 $("gatePanel").hidden=true;$("modalTitle").textContent="The monster caught up!";
 $("modalText").textContent="Return to the last checkpoint. Your completed verbs are safe.";$("resumeBtn").textContent="Try again";
 $("pauseOverlay").hidden=false;
}
function resume(){
 if(!game)return;
 if(game.phase==="caught"){
   game.player.x=game.checkpoint;game.player.feet=GROUND;game.player.vy=0;game.player.facing=1;game.player.pose=game.movement==="manual"?"idle":"run";game.runMoving=game.movement!=="manual";game.cam=Math.max(0,game.checkpoint-310);
   game.gapTarget=270;game.gap=270;game.monster.x=game.checkpoint-270;game.monster.facing=1;game.monster.moving=false;game.phase="run";syncDock("run");updateGap();
 } else if(game.phase==="paused"){
   game.phase=game.pauseFrom;syncDock(game.phase);
   if(game.phase==="gate"){$("gatePanel").hidden=false;if(MODE==="type")$("verbInput").focus({preventScroll:true});}
 }
 $("pauseOverlay").hidden=true;$("pauseBtn").textContent="Pause";
}
$("pauseBtn").onclick=()=>game?.phase==="paused"?resume():pause();$("resumeBtn").onclick=resume;

function showGate(){
 const gate=game.route.gates[game.gateIndex];if(!gate)return;
 game.player.x=gate.stop;game.player.feet=GROUND;game.player.vy=0;game.player.facing=1;game.runMoving=false;
 game.player.pose=gate.v.base==="begin"?"cart":gate.v.base==="wake"?"sleep":gate.v.base==="find"?"crouch":"idle";
 game.phase="gate";game.attempts=0;held.left=held.right=false;game.action=null;
 $("gateVerb").textContent=gate.v.base;$("gateHint").textContent=gate.v.detail||"";
 $("gateContext").textContent=gate.v.context;
 $("feedback").textContent="";$("verbInput").value="";$("verbInput").classList.remove("error");
 syncDock("gate");$("verbForm").hidden=MODE!=="type";$("choiceButtons").hidden=MODE==="type";
 $("choiceButtons").replaceChildren();
 if(MODE==="choose"){
   shuffle([gate.v.past[0],...gate.v.wrong]).forEach(option=>{
    const b=document.createElement("button");b.type="button";b.className="answer-btn";b.textContent=option;b.onclick=()=>check(option,b);$("choiceButtons").append(b);
   });
 }else $("verbInput").focus({preventScroll:true});
}
$("verbForm").onsubmit=e=>{e.preventDefault();check($("verbInput").value);};
$("hintBtn").onclick=()=>{
 if(!game||game.phase!=="gate")return;
 const v=game.route.gates[game.gateIndex].v;game.missed.add(game.gateIndex);game.attempts++;
 $("feedback").textContent=game.attempts>1?"Try: "+v.past[0]:"Hint: "+v.past[0].split(" ").map(w=>w[0]+"…").join(" ");
 if(MODE==="type")$("verbInput").focus({preventScroll:true});
};
function richSentence(sentence,answer,el=$("sentenceToast")){
 el.replaceChildren();sentence.split("**").forEach((part,i)=>{
  if(i%2){const strong=document.createElement("strong");strong.textContent=answer||part;el.append(strong);}
  else el.append(document.createTextNode(part));
 });
}
function check(raw,btn){
 if(!game||game.phase!=="gate")return;
 const gate=game.route.gates[game.gateIndex],answer=norm(raw);
 if(!answer){$("feedback").textContent="Enter the past form.";return;}
 if(!gate.v.past.includes(answer)){
  game.attempts++;game.missed.add(game.gateIndex);addGap(-34);
  $("feedback").textContent=chasing()?"Try again! The monster is getting closer.":"Try again! You can do it.";
  if(btn){btn.classList.add("wrong");btn.disabled=true;}else{$("verbInput").classList.add("error");$("verbInput").select();}
  return;
 }
 const before=capture(),after=resultState(before,gate.move);if(gate.v.base==="hear")playBell();
 addGap(52);
 game.action={gate,t:0,duration:gate.move.duration||3.8,from:game.player.x,to:gate.end,
  before,after,answer,initialPose:game.player.pose,initialCam:game.cam,monsterBefore:{...game.monster},gapBefore:game.gapTarget,completed:false};
 beginAnimation();
}
function playBell(){try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;const ac=new AC(),osc=ac.createOscillator(),gain=ac.createGain();osc.type="sine";osc.frequency.value=790;gain.gain.setValueAtTime(.0001,ac.currentTime);gain.gain.exponentialRampToValueAtTime(.10,ac.currentTime+.02);gain.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+.9);osc.connect(gain);gain.connect(ac.destination);osc.start();osc.stop(ac.currentTime+1);osc.onended=()=>ac.close();}catch{}}
function beginAnimation(){
 game.phase="action";game.player.facing=1;const a=game.action;
 $("readingForm").textContent=a.gate.v.base+" → "+a.answer;
 richSentence(a.gate.v.sentence,a.answer);
 $("readingStatus").textContent=a.gate.v.note||"Watch and read. Continue when you’re ready.";
 $("bagMessage").textContent="";
 syncDock("action");
}
function completeAction(){
 const a=game.action,g=a.gate,p=game.player,m=g.move;
 restore(a.after);
 if(!a.completed){g.cleared=true;game.gateIndex++;game.checkpoint=a.to;game.story.push({sentence:g.v.sentence,answer:a.answer});a.completed=true;}
 game.phase="read";syncDock("read");p.vy=0;
 const notes=[];for(const k of m.gain||[])notes.push("+ "+ITEMS[k][2]);for(const k of m.lose||[])notes.push(ITEMS[k][2]+" used");
 if(m.money)notes.push((m.money>0?"+":"−")+Math.abs(m.money)+" coin"+(Math.abs(m.money)===1?"":"s"));
 if(m.carry==="coin")notes.push("Coin found — in hand");
 $("bagMessage").textContent=notes.join(" · ");
 updateHUD();
}
$("continueBtn").onclick=()=>{
 if(!game||!["action","read"].includes(game.phase)||!game.action)return;
 // Continuing during the animation applies its final pose and inventory changes once,
 // so there is no compulsory wait and no incomplete action or duplicated reward.
 if(game.phase==="action"){
  const a=game.action;
  actionTick(a.duration-a.t);
  game.cam=Math.max(0,game.player.x-335);
 }
 const a=game.action,next=game.route.gates[game.gateIndex];game.action=null;
 if(!next){finish();return;}
 $("bagMessage").textContent="";held.left=held.right=false;
 if(next&&next.scene===a.gate.scene){showGate();return;}
 game.phase="run";game.runMoving=game.movement!=="manual";game.player.pose=game.runMoving?"run":"idle";game.player.facing=1;
 game.player.feet=GROUND;game.player.vy=0;game.player.scale=1;syncDock("run");
};
$("replayBtn").onclick=()=>{
 if(!game||!["action","read"].includes(game.phase)||!game.action)return;
 const a=game.action;restore(a.before);Object.assign(game.monster,a.monsterBefore);game.gapTarget=a.gapBefore;a.t=0;
 game.player.x=a.from;game.player.feet=GROUND;game.player.pose=a.initialPose;game.player.scale=1;game.player.vy=0;
 game.cam=a.initialCam;updateHUD();beginAnimation();
};
function notice(text,seconds=1.5){
 $("notice").textContent=text;$("notice").hidden=false;game.noticeUntil=game.clock+seconds;
}
function spawn(x,y,color,n=8){
 const palette=color==="gold"?["#fff3a7","#ffe17f","#eebc3c"]:color==="blue"?["#adf7ff","#8bd8f2","#ddffff"]:["#c9efab","#a1e5c4","#ffeb9e"];
 for(let i=0;i<n;i++)game.particles.push({x,y,vx:(Math.random()-.5)*190,vy:-30-Math.random()*130,life:.45+Math.random()*.6,color:palette[i%palette.length],r:3+Math.random()*5});
}
function updateParticles(dt){
 game.particles=game.particles.filter(p=>p.life>0);for(const p of game.particles){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=280*dt;}
}
function runTick(dt){
 const g=game,p=g.player,oldX=p.x,manual=g.movement==="manual";
 // Manual mode has no automatic forward velocity. The current safe route segment
 // is the only one the learner can backtrack within; solved gaps stay behind them.
 let speed=manual?(held.right===held.left?0:held.right?215:-165):(held.left?90:held.right?235:145);
 if(manual){
  p.x=Math.max(g.checkpoint,oldX+dt*speed);
  const delta=p.x-oldX;
  if(chasing()&&delta>0)g.gapTarget=clamp(g.gapTarget+dt*18,42,320);
  else if(chasing()&&delta<0)g.gapTarget=clamp(g.gapTarget-dt*14,42,320);
  if(speed!==0)p.facing=speed>0?1:-1;
 }else{
  p.x+=dt*speed;p.facing=1;
  if(chasing()&&held.right)g.gapTarget=clamp(g.gapTarget+dt*27,55,320);else if(chasing()&&held.left)g.gapTarget=clamp(g.gapTarget-dt*16,55,320);
 }
 g.runMoving=Math.abs(p.x-oldX)>.01;
 if((held.left||held.right)&&Math.floor(g.clock*5)!==Math.floor((g.clock-dt)*5))updateGap();
 if(g.runMoving)moveMonster(dt);else g.monster.moving=false;if(g.runMoving&&chasing()&&p.x-g.monster.x<=58){caught();return;}
 if(p.feet<GROUND||p.vy<0){p.vy+=1450*dt;p.feet+=p.vy*dt;if(p.feet>=GROUND){p.feet=GROUND;p.vy=0;}}
 p.pose=p.feet<GROUND-3?"jump":g.runMoving?"run":"idle";p.scale=1;
 for(const o of g.route.obstacles){
   if(o.hit||Math.abs(o.x-p.x)>34)continue;
   if(p.feet>GROUND-o.size+12){o.hit=true;p.vy=-340;p.feet=GROUND-3;addGap(-50);spawn(o.x,GROUND-o.size*.5,"green",7);notice("Jump over the obstacles!",1.2);if(chasing()&&p.x-g.monster.x<=58){caught();return;}}
 }
 for(const c of g.route.coins){
  if(!c.taken&&Math.abs(c.x-p.x)<37&&Math.abs(c.y-(p.feet-62))<47){c.taken=true;g.money++;spawn(c.x,c.y,"gold",7);$("coinHud").textContent=g.money;updateBag();}
 }
 const gate=g.route.gates[g.gateIndex];
 if(gate&&p.x>=gate.stop){showGate();return;}
 if(p.x>=g.route.finish){finish();return;}
}
function actionTick(dt){
 const a=game.action,g=a.gate,m=g.move,p=game.player,v=g.v.base;
 a.t=Math.min(a.duration,a.t+dt);
 const f=clamp(a.t/a.duration,0,1),k=m.kind,mid=g.x+39;
 let x=lerp(a.from,mid,ease(clamp(f/.22,0,1))),y=GROUND,pose=f<.22&&Math.abs(a.from-mid)>4?"run":m.pose,sc=1;
 const travel=(start=.2,finish=.9)=>clamp((f-start)/(finish-start),0,1);
 if(k==="dash"||k==="approach"){x=lerp(a.from,a.to,ease(f));pose=f>.94?"idle":"run";}
 else if(k==="swim"){
   const t=travel(.14,.9);x=lerp(g.x-20,g.x+g.len+35,t);
   if(f<.14){x=lerp(a.from,g.x-20,f/.14);pose="run";}
   else if(f>.9){x=lerp(g.x+g.len+35,a.to,(f-.9)/.1);pose="idle";}
   else{pose="swim";y=GROUND+65*Math.sin(t*Math.PI)**.35+6*Math.sin(f*12);}
 }
 else if(["ride","cart","fly","swing","ferry"].includes(k)){
   const t=travel(.2,.88),on=f>=.2&&f<.88;
   x=f<.2?lerp(a.from,g.x+30,f/.2):f>=.88?lerp(g.x+g.len+20,a.to,(f-.88)/.12):lerp(g.x+30,g.x+g.len+20,t);
   pose=on?m.pose:(k==="cart"&&f<.2?"cart":f>.88?"idle":"run");
   if(k==="fly"&&on)y=GROUND-Math.sin(t*Math.PI)*180;
   if(k==="swing"&&on)y=GROUND-Math.sin(t*Math.PI)*135;
   if(k==="ferry"&&on)y=GROUND+8;
 }
 else if(k==="hide"){
   if(f<.25){x=lerp(a.from,mid,f/.25);pose="run";}
   else {x=mid;pose="crouch";}
   if(f>.8)pose="crouch";
 }
 else if(k==="fall"){
  // Step up onto the low ledge, then slip down onto the waiting cushion.
  x=lerp(a.from,a.to,ease(f));pose=f>.78?"crouch":f<.22?"run":"jump";
  y=f<.33?GROUND-45*ease(f/.33):f<.78?lerp(GROUND-45,GROUND-23,ease((f-.33)/.45)):GROUND-23;
 }
 else if(k==="portal"){
  const t=travel(v==="sing"?.58:.38,.96);x=lerp(a.from,a.to,t);pose=f<(v==="sing"?.58:.38)?m.pose:f>.96?"idle":"run";
  if(m.climb){y=GROUND-150*ease(t);pose=t>.1&&t<.96?"jump":"idle";}
  if(f>.87)sc=lerp(1,.70,ease((f-.87)/.13));
 }
 else if(k==="build"||k==="grow"){
   const t=travel(.62,.95);x=f<.62?lerp(a.from,mid,clamp(f/.2,0,1)):lerp(mid,a.to,t);
   y=f>.62?GROUND-Math.sin(t*Math.PI)*155:GROUND;pose=f<.62?"idle":f>.95?"idle":"jump";
 }
 else if(v==="sleep"){pose=f>.35?"sleep":"idle";}
 else if(v==="wake"){pose=f<.32?"sleep":f<.8?"wake":"idle";}
 else if(v==="sit"){pose=f>.45?"cart":"idle";}
 else if(v==="lie"){pose=f>.3?"crawl":"idle";}
 if(v==="find"&&f>.65)pose="idle";
 if(v==="take"&&f>.78)pose="idle";
 if(v==="wear"&&f>.58)pose="idle";
 if(f===1){x=a.to;y=m.climb?GROUND-150:k==="fall"?GROUND-23:GROUND;pose=m.endPose||((k==="interact"||k==="hide")?pose:"idle");}
 p.x=x;p.feet=y;p.pose=pose;p.scale=sc;actionMonster(a,f);
 if(f>=1){completeAction();}
}
function loop(now){
 if(screen!=="game"||!game||game.phase==="ended")return;
 const dt=game.last?Math.min(.12,(now-game.last)/1000):0;game.last=now;
 if(!["paused","caught","read"].includes(game.phase)){
  game.clock+=dt;
  if(game.phase==="run")runTick(dt);
  else if(game.phase==="action")actionTick(dt);
  else if(game.phase==="gate")moveMonster(dt);
  if(screen!=="game")return;
  if(game.noticeUntil&&game.clock>=game.noticeUntil)$("notice").hidden=true;
  updateParticles(dt);
  game.gap=lerp(game.gap,game.gapTarget,1-Math.exp(-7*dt));
  const target=Math.max(0,game.player.x-335);
  game.cam=lerp(game.cam,target,1-Math.exp(-7*dt));
 }
 drawScene();raf=requestAnimationFrame(loop);
}
/* Rendering: the game scene is a moving, camera-followed canvas, with sprite frame animation and collision physics. */
function tileDraw(name,tile,x,y,w,h,flip=false){
 const a=ATLAS[name],img=images[name];if(!img||!img.complete||!img.naturalWidth)return;
 const sw=img.naturalWidth/a.cols,sh=img.naturalHeight/a.rows,pad=name==="bg"?4:name==="gear"?6:name==="gear2"?3:1,sx=sw*(tile%a.cols)+pad,sy=sh*Math.floor(tile/a.cols)+pad;
 ctx.save();if(flip){ctx.translate(x+w,y);ctx.scale(-1,1);ctx.drawImage(img,sx,sy,sw-2*pad,sh-2*pad,0,0,w,h);}else ctx.drawImage(img,sx,sy,sw-2*pad,sh-2*pad,x,y,w,h);ctx.restore();
}
function roundRect(x,y,w,h,r,fill,border=null){
 ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=fill;ctx.fill();if(border){ctx.lineWidth=2;ctx.strokeStyle=border;ctx.stroke();}
}
function text(str,x,y,size,color="#fff",weight="800",align="center"){
 ctx.font=weight+" "+size+"px system-ui, sans-serif";ctx.textAlign=align;ctx.textBaseline="middle";ctx.fillStyle=color;ctx.fillText(str,x,y);
}
function drawBackground(){
 const g=game;const w=VW*1.22,h=VH*1.22;const pan=(1-Math.cos(g.cam/1700))*.5*(w-VW);
 tileDraw("bg",worldIndex,-pan,GROUND-h*.79,w,h);
}
function drawGround(){
 const g=game,t=THEME[worldIndex],img=images.bg;
 const sw=img.naturalWidth/2,sh=img.naturalHeight/2,pad=4;
 const sx=(worldIndex%2)*sw+pad,sy=Math.floor(worldIndex/2)*sh+sh*.795;
 const srcH=sh*.205-pad,tw=VW*.92,off=g.cam%tw,origin=Math.floor(g.cam/tw);
 for(let i=-1;i<3;i++){
  const x=i*tw-off,flip=Math.abs(origin+i)%2===1;
  ctx.save();if(flip){ctx.translate(x+tw,GROUND);ctx.scale(-1,1);ctx.drawImage(img,sx,sy,sw-pad*2,srcH,0,0,tw,VH-GROUND+1);}
  else ctx.drawImage(img,sx,sy,sw-pad*2,srcH,x,GROUND,tw,VH-GROUND+1);ctx.restore();
 }
 ctx.fillStyle=t.edge+"55";ctx.fillRect(0,GROUND-2,VW,4);
}
function drawGap(gate,front=false){
 const kind=gate.move.kind;
 if(!["swim","fly","swing","fall","ferry"].includes(kind))return;
 const x=gate.x,y=GROUND-8,w=gate.len;
 if(front&&kind!=="swim"&&kind!=="ferry")return;
 if(kind==="swim"||kind==="ferry"){
  const top=front?GROUND+13:y;
  const water=ctx.createLinearGradient(0,top,0,VH);water.addColorStop(0,front?"#36bfd7db":"#66c5ce");water.addColorStop(.35,front?"#1e96b8d9":"#268eb5");water.addColorStop(1,"#164f73");ctx.fillStyle=water;ctx.fillRect(x,top,w,VH-top);
  ctx.strokeStyle="#cdfcffaa";ctx.lineWidth=2.5;
  for(let n=0;n<4;n++){ctx.beginPath();for(let px=0;px<=w;px+=8){const yy=top+5+n*17+3.5*Math.sin(px/16+game.clock*5+n);px?ctx.lineTo(x+px,yy):ctx.moveTo(x+px,yy);}ctx.stroke();}
  if(!front){ctx.fillStyle="#a5efefaa";for(let n=0;n<9;n++){const q=x+((n*39+game.clock*15)%w);ctx.fillRect(q,top+9+(n%3)*15,14,2);}ctx.fillStyle="#335b5b";ctx.fillRect(x-4,top,4,VH-top);ctx.fillRect(x+w,top,4,VH-top);}
 }else{
   if(front)return;
   const grad=ctx.createLinearGradient(0,y,0,VH);grad.addColorStop(0,"#152f34");grad.addColorStop(1,"#122126");
   ctx.fillStyle=grad;ctx.fillRect(x,y,w,VH-y);ctx.fillStyle="#69897a";ctx.fillRect(x-5,y,7,VH-y);ctx.fillRect(x+w-2,y,7,VH-y);
   if(kind==="fall"){roundRect(x+w*.6,GROUND+18,w*.36,15,7,"#da6d52","#f3ab7b");ctx.strokeStyle="#d8dfdf";ctx.lineWidth=4;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(x+w*.63+i*w*.083,GROUND+33);ctx.lineTo(x+w*.65+i*w*.083,GROUND+65);ctx.stroke();}}
 }
}
function propAt(i,x,y,size){tileDraw("props",i,x-size/2,y-size,size,size);}
function npcAt(i,x,y,size){tileDraw("npcs",i,x-size/2,y-size,size,size);}
function gear(i,x,y,size,flip=false){tileDraw("gear",i,x-size/2,y-size,size,size,flip);}
function gear2(i,x,y,size,flip=false){tileDraw("gear2",i,x-size/2,y-size,size,size,flip);}
function itemAt(k,x,y,size){const [sheet,tile]=ITEMS[k];tileDraw(sheet,tile,x-size/2,y-size,size,size);}
// Collect scene labels and draw them in a dedicated foreground pass.
// All coordinates submitted here refer to the indicated object, not screen pixels.
const sceneBubbles=[];
let bubblePriority=1;
function bubble(label,x,y,color="#1f523b",reward=false){
 sceneBubbles.push({label,x,y,color,reward,priority:bubblePriority});
}
function layoutBubbles(bubbles,cam,font){
 const placed=[],lineH=Math.round(font*1.17),py=11,px=19;
 const collides=(r,q)=>r.x<q.x+q.w+12&&r.x+r.w+12>q.x&&r.y<q.y+q.h+9&&r.y+r.h+9>q.y;
 ctx.font="850 "+font+"px system-ui";
 for(const b of [...bubbles].sort((a,b)=>b.priority-a.priority)){
   const anchor=b.x-cam;if(anchor<-35||anchor>VW+35)continue;
   const maxText=VW*.47,lines=[];let line="";
   for(const word of b.label.split(" ")){const next=line?line+" "+word:word;if(line&&ctx.measureText(next).width>maxText){lines.push(line);line=word;}else line=next;}if(line)lines.push(line);
   const w=Math.min(VW-36,Math.max(76,...lines.map(t=>ctx.measureText(t).width))+px*2),h=lineH*lines.length+py*2;
   const x=clamp(anchor-w/2,18,VW-w-18),desired=clamp(b.y-48-h/2,134,VH-h-100);
   let candidate={...b,x,y:desired,w,h,lines,lineH,py,font};
   // Stack overlapping labels upwards; if the upper area is full, slide sideways
   // before omitting a nonessential distant sign. Prioritise the current action.
   for(let i=0;i<6&&placed.some(q=>collides(candidate,q));i++){
     const hits=placed.filter(q=>collides(candidate,q));
     candidate.y=Math.min(...hits.map(q=>q.y-h-12));
     if(candidate.y<120)break;
   }
   if(candidate.y<120||placed.some(q=>collides(candidate,q))){
     const alternatives=[x+w+16,x-w-16,VW-w-18,18];
     const alt=alternatives.map(xx=>({...candidate,x:clamp(xx,18,VW-w-18),y:desired})).find(r=>!placed.some(q=>collides(r,q)));
     if(!alt)continue;candidate=alt;
   }
   placed.push(candidate);
 }
 return placed;
}
function drawBubbles(){
 const displayWidth=canvas.clientWidth||VW;
 const font=Math.round(clamp(19*VW/displayWidth,32,49));
 const boxes=layoutBubbles(sceneBubbles,game.cam,font);
 for(const b of boxes){
   ctx.save();ctx.shadowColor="rgba(13,25,19,.38)";ctx.shadowBlur=10;ctx.shadowOffsetY=3;
   roundRect(b.x,b.y,b.w,b.h,14,b.reward?"#ffe9a7":"#fbfff6",b.color);
   ctx.shadowBlur=0;ctx.shadowOffsetY=0;
   b.lines.forEach((line,i)=>text(line,b.x+b.w/2,b.y+b.py+(i+.5)*b.lineH,b.font,b.color,"900"));
   ctx.restore();
 }
}
function starAt(x,y,size,color="#ffdc72"){
 ctx.beginPath();for(let i=0;i<10;i++){let r=i%2?size*.42:size,t=-Math.PI/2+i*Math.PI/5;let xx=x+Math.cos(t)*r,yy=y+Math.sin(t)*r;i?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy);}ctx.closePath();ctx.fillStyle=color;ctx.fill();ctx.strokeStyle="#a67431";ctx.lineWidth=2;ctx.stroke();
}
function tableAt(x,y,w=90){roundRect(x-w/2,y-52,w,54,9,"#74512e","#d1a26a");roundRect(x-w/2-5,y-63,w+10,15,4,"#bc8751","#e0b17a");}
function postAt(x,y,h=100){roundRect(x-9,y-h,18,h,5,"#916139","#d5a666");}
function railAt(x,w){ctx.strokeStyle="#7d6654";ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(x,GROUND);ctx.lineTo(x+w,GROUND);ctx.stroke();for(let u=x;u<x+w;u+=29){ctx.strokeStyle="#bc9669";ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(u,GROUND-7);ctx.lineTo(u+14,GROUND+8);ctx.stroke();}}
function bannerAt(x,w){const a=x+28,b=x+w-25;postAt(a,GROUND,145);postAt(b,GROUND,145);for(let n=0;n<8;n++)for(let row=0;row<2;row++){ctx.fillStyle=(n+row)%2?"#24352e":"#fff7e2";ctx.fillRect(a+(b-a)*n/8,GROUND-143+row*14,(b-a)/8,14);}}
function flowItem(k,fromX,fromY,toX,toY,f,start=.25,end=.74,size=56){
 if(f<start||f>end)return;const t=ease(clamp((f-start)/(end-start),0,1));
 itemAt(k,lerp(fromX,toX,t),lerp(fromY,toY,t)-Math.sin(t*Math.PI)*45,size);
}
function flowProp(sheet,i,fromX,fromY,toX,toY,f,start=.25,end=.74,size=56){
 if(f<start||f>end)return;const t=ease(clamp((f-start)/(end-start),0,1));
 tileDraw(sheet,i,lerp(fromX,toX,t)-size/2,lerp(fromY,toY,t)-Math.sin(t*Math.PI)*45-size,size,size);
}
function motionPhase(g){return game.action?.gate===g?clamp(game.action.t/game.action.duration,0,1):g.cleared?1:0;}
function activeGate(){return game.action?.gate||game.route.gates[game.gateIndex];}
function chosenGate(g){
 const active=activeGate();if(active?.scene===g.scene)return active===g;
 const group=game.route.gates.filter(q=>q.scene===g.scene);
 return (group.find(q=>!q.cleared)||group[group.length-1])===g;
}
function drawGate(g){
 if(Math.abs(g.x-game.cam-VW/2)>VW+400||!chosenGate(g))return;
 const v=g.v.base,k=g.move.kind,x=g.x,mid=x+110,f=motionPhase(g),done=f>=.76,act=game.action?.gate===g;
 const p=game.player,py=p.feet;const before=act?game.action.before:capture();
 const ground=GROUND, near=x+90,far=x+225;
 // Every item is staged before the question. Linked verbs share the same location.
 if(["swim","fly","swing","ferry"].includes(k))drawGap(g);
 switch(v){
 case "run":bannerAt(x,g.len);break;
 case "hide":case "find":case "put":
   gear(4,x+53,ground,265);
   if(v==="hide"||v==="find"&&!done){gear(5,x+73+(v==="find"?f*72:0),ground,100);if(v==="find"&&f>.2&&f<.67)propAt(0,x+63,ground-13,44);if(v==="find"&&f<.2)starAt(x+74,ground-32,8);}
   break;
 case "take":
   propAt(3,near,ground,113);if(f<.3)propAt(2,near,ground-80,56);postAt(near+125,ground,155);bubble("CAVE →",near+125,ground-165);
   if(act)flowItem("key",near,ground-75,p.x-25,py-65,f,.38,.77,47);
   break;
 case "swim":if(f>.85)bubble("Safe across the river!",x+g.len+95,ground-135);break;
 case "swing":
   gear(4,x-26,ground,255);gear(4,x+g.len+32,ground,235);
   if(!act||f<.2||f>.88){ctx.strokeStyle="#548237";ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(x+45,ground-215);ctx.quadraticCurveTo(x+95,ground-245,x+105,ground-112);ctx.stroke();}
   break;
 case "drink":
   propAt(3,near,ground,112);if(f<.25)propAt(4,near,ground-86,62);
   if(done){ctx.globalAlpha=.5;propAt(4,near,ground-86,42);ctx.globalAlpha=1;}
   break;
 case "eat":
   gear(4,near+45,ground,215);if(f<.24)propAt(5,near-8,ground-88,55);
   break;
 case "ride":
   postAt(x+115,ground,155);bubble("Ranger bikes",x+115,ground-165);if(f<.2)gear(0,x+32,ground,170);
   else if(f>.88){gear(0,x+g.len+4,ground,170);postAt(x+g.len+100,ground,145);bubble("Bike parking",x+g.len+100,ground-155);}
   break;
 case "fly":
   propAt(3,x+27,ground,102);postAt(x-70,ground,130);bubble("Gear station",x-70,ground-150);if(f<.2)gear(1,x+27,ground-70,92);
   else if(f>.88){propAt(3,x+g.len+10,ground,102);gear(1,x+g.len+10,ground-70,92);}
   break;
 case "go":
   gear2(f<.39?3:4,x+105,ground,246);
   if(act)flowItem("key",p.x-22,ground-80,x+105,ground-111,f,.03,.35,52);
   break;
 case "come":case "wear":
   npcAt(5,x+200,ground,220);npcAt(0,near+90,ground,155);tableAt(near,ground,88);
   if(v==="come"||f<.34)gear(2,near,ground-60,82);
   if(v==="come"&&f<.75)bubble("Come here!",near+90,ground-170);
   if(act&&f>=.34&&f<.7)flowProp("gear",2,near,ground-65,p.x+10,py-103,f,.34,.7,65);
   break;
 case "choose":case "sit":case "begin":{
   railAt(x-10,390);if(v==="begin"&&f>.82){gear2(3,x-12,ground,230);bubble("Gate closed",x-12,ground-250);}else gear2(4,x-12,ground,230);ctx.save();ctx.filter="hue-rotate(135deg) saturate(.8)";gear(3,x+245,ground-58,166);ctx.restore();
   if(v==="choose"||v==="sit"&&f<.45){gear(3,x+39,ground,173);if(f>.48||v==="sit"){roundRect(x+4,ground-186,70,31,9,"#c7ef91","#fff2b0");text("✓",x+39,ground-171,24,"#21533b");}}
   if(v==="begin"&&f>.88)gear(3,x+g.len+5,ground,175);
   postAt(x+180,ground,172);roundRect(x+154,ground-189,52,55,10,"#283a33","#d2c8a9");
   ctx.fillStyle=v==="begin"&&f>.1?"#9eed60":"#f46b55";ctx.beginPath();ctx.arc(x+180,ground-162,14,0,Math.PI*2);ctx.fill();
   break;}
 case "fall":
   gear2(0,x+g.len*.72,ground+5,150);roundRect(x-25,ground-45,112,45,6,"#627682","#97a5ac");
   break;
 case "lie":
   roundRect(near-74,ground-15,143,15,7,"#76ab52","#c8ddb3");
   break;
 case "do":case "draw":{
   tableAt(near,ground,170);gear2(15,near-25,ground-49,112);gear2(1,near+78,ground-50,86);
   const t=v==="draw"?1:ease(clamp((f-.26)/.45,0,1));starAt(lerp(near-77,near-48,t),lerp(ground-57,ground-112,t),21);
   if(t>.85)bubble("3:00",near-15,ground-175);
   if(v==="draw"&&f>.33)starAt(near+78,ground-89,19);
   break;}
 case "set":{
   npcAt(6,x-62,ground,172);
   const cx=x-74,cy=ground-87;ctx.beginPath();ctx.arc(cx,cy,32,0,Math.PI*2);ctx.fillStyle="#fce2ac";ctx.fill();ctx.strokeStyle="#b38645";ctx.lineWidth=3;ctx.stroke();
   for(let h=0;h<12;h++){ctx.fillStyle="#805c37";ctx.beginPath();ctx.arc(cx+Math.sin(h*Math.PI/6)*26,cy-Math.cos(h*Math.PI/6)*26,2,0,Math.PI*2);ctx.fill();}
   ctx.strokeStyle="#573921";ctx.lineWidth=4;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.sin(lerp(.5,Math.PI/2,clamp(f/.64,0,1)))*24,cy-Math.cos(lerp(.5,Math.PI/2,clamp(f/.64,0,1)))*24);ctx.moveTo(cx,cy);ctx.lineTo(cx,cy-26);ctx.stroke();ctx.lineCap="butt";bubble("3:00",x-67,ground-160);if(f<.25)itemAt("star",p.x+22,ground-80,55);if(act)flowItem("star",p.x+22,ground-80,x-62,ground-48,f,.1,.4,48);if(f>.4)starAt(x-62,ground-30,18);
   gear2(f>.65?4:3,x+105,ground,190);if(f>.65)gear2(2,x+90,ground,120);bubble("Wood store",x+105,ground-205);
   break;}
 case "make":case "leave":
   // The boards and exit are present before the ladder is built.
   roundRect(x+102,ground-153,255,153,5,"#526b79","#98b0b4");gear2(4,x+190,ground-145,185);gear2(4,x-58,ground,170);
   if(v==="make"&&f<.60){gear2(2,near-4,ground,120);bubble("Wood store",near,ground-135);}
   else propAt(14,x+95,ground,238);
   break;
 case "meet":case "say":
   gear2(8,near+42,ground,115);
   if(v==="say"&&act&&f>.28)bubble("Hello!",p.x+15,ground-173);
   if(v==="meet"&&act&&f>.62)bubble("Hello!",near+35,ground-115);
   break;
 case "buy":
   propAt(15,far-15,ground,210);npcAt(0,far-25,ground,140);if(f<.55)propAt(7,near,ground,78);
   if(f<.32)bubble("2 coins",near,ground-107);
   if(act){flowItem("coin",p.x-30,ground-58,far-25,ground-85,f,.2,.48,40);flowItem("rope",near,ground-7,p.x-35,ground-75,f,.55,.88,60);}
   break;
 case "have":
   propAt(15,far-15,ground,210);npcAt(0,far-25,ground,140);if(act&&f>.2){roundRect(near+10,ground-255,156,158,14,"#183c33ed","#d1efaf");text("Backpack",near+88,ground-232,19,"#e8facf");gear(15,near+88,ground-112,117);itemAt("rope",near+88,ground-145,66);}
   break;
 case "feed":case "let":{
   const open=v==="let"&&f>.4,birdX=near+45,birdSize=65,caretakerX=near+225;
   npcAt(0,caretakerX,ground,162);
   // Bird is drawn first, then bars cover it, so it actually sits inside the cage.
   if(open){npcAt(4,birdX,ground,143);const t=ease(clamp((f-.4)/.6,0,1));if(act)propAt(10,birdX+200*t,ground-25-165*t,birdSize);}
   else{gear(11,birdX,ground,143);propAt(10,birdX,ground-13,birdSize);ctx.strokeStyle="#9f7762";ctx.lineWidth=5;for(let j=-1;j<=1;j++){ctx.beginPath();ctx.moveTo(birdX+j*20,ground-78);ctx.lineTo(birdX+j*20,ground-22);ctx.stroke();}}
   gear(9,near-38,ground,75);
   if(v==="feed"&&f>.3&&f<.93)for(let j=0;j<7;j++){ctx.fillStyle="#e9b65b";ctx.beginPath();ctx.arc(birdX-19+j*6,ground-22-(j%2)*3,3,0,Math.PI*2);ctx.fill();}
   if(act){
     // The villager displays the reward, then each coin flies into the hero's backpack.
     const amount=g.move.money||0,first=v==="feed"?.56:.70;
     if(f>=first&&f<.98)for(let j=0;j<amount;j++){
       const start=first+j*.045,end=Math.min(.98,start+.23);
       if(f<start)propAt(0,caretakerX-25+j*15,ground-75,44);
       else flowItem("coin",caretakerX-25+j*15,ground-75,p.x-34,ground-75,f,start,end,45);
     }
     if(f>=first){bubble("Thank you! +"+amount+" coins",caretakerX,ground-215,"#704b16",true);}
   }
   break;}
 case "give":
   npcAt(0,near+65,ground,152);
   if(act&&f<.44)itemAt("apple",p.x+30,ground-75,47);
   if(act)flowItem("apple",p.x+30,ground-75,near+65,ground-79,f,.35,.74,47);
   if(done)itemAt("apple",near+67,ground-75,48);if(f<.98)itemAt("badge",near+80,ground-107,44);
   break;
 case "get":
   npcAt(0,near+65,ground,152);itemAt("apple",near+82,ground-63,43);if(f<.36)itemAt("badge",near+62,ground-76,61);
   if(act)flowItem("badge",near+60,ground-80,p.x-27,ground-74,f,.35,.82,58);
   break;
 case "show":
   npcAt(1,near+56,ground,165);gear2(done?4:3,far+70,ground,225);
   if(act&&f>.22&&f<.88)itemAt("badge",p.x+47,ground-96,60);
   if(done)bubble("Password: STAR",near+60,ground-175);
   break;
 case "tell":
   npcAt(2,near+72,ground,173);if(f<.66)gear(8,near+90,ground-63,62);
   if(f>.25&&f<.7)bubble("STAR!",p.x,ground-174);
   if(act)flowItem("map",near+90,ground-65,p.x-30,ground-70,f,.66,.94,60);
   if(done)bubble("Take this map.",near+72,ground-184);
   break;
 case "read":
   if(f<.22)itemAt("map",p.x+15,ground-68,66);
   if(done&&act)bubble("Old home → Ferry",p.x+55,ground-235);
   break;
 case "be born":
   npcAt(5,near+115,ground,265);gear2(9,near,ground-55,130+70*ease(f));
   break;
 case "spend":
   npcAt(0,x-45,ground,145);
   if(f<.2)gear2(5,x+26,ground+24,188);
   else if(f>.88)gear2(5,x+g.len+12,ground+24,188);else gear2(5,p.x,ground+40,198);
   if(f<.4)bubble("3 coins",x+20,ground-175);
   if(act){flowItem("coin",p.x-30,ground-100,x-45,ground-70,f,.02,.2,47);
      if(f>.08&&f<.25)bubble("3 coins",x-45,ground-150);
      if(f>.88){postAt(x+g.len+85,ground,65);ctx.strokeStyle="#cba673";ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(x+g.len+35,ground-42);ctx.quadraticCurveTo(x+g.len+60,ground-10,x+g.len+85,ground-50);ctx.stroke();flowItem("rope",p.x-32,ground-75,x+g.len+65,ground-28,f,.88,.99,48);}
   }
   break;
 case "hear":case "see":case "think":case "write":case "sing":{
   const doorX=x+300,opened=v==="sing"&&f>.56&&f<.93;
   gear(14,x+40,ground,185);gear2(opened?4:3,doorX,ground,238);
   tableAt(x+155,ground,104);gear2(1,x+155,ground-52,104);
   if(v!=="hear"){ctx.strokeStyle="rgba(255,215,100,.7)";ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(doorX,ground-109,69,93,0,0,Math.PI*2);ctx.stroke();}
   if(v==="hear"&&f>.2&&f<.85){for(let j=1;j<=3;j++){ctx.strokeStyle="#ffe39dbb";ctx.lineWidth=3;ctx.beginPath();ctx.arc(x+58,ground-100,20+j*17,-.65,.65);ctx.stroke();}}
   if(v==="think"||v==="write"||v==="sing"){starAt(doorX-23,ground-139,17);text("♪",doorX+25,ground-139,23,"#ffe7a4");}
   if(v==="think"&&act&&f>.27)bubble("STAR + a song",p.x+20,ground-180);
   if(v==="sing"||v==="write"&&f>.33)text("STAR",x+155,ground-102,18,"#603b20","900");
   if(v==="sing"&&act&&f>.24&&f<.56)bubble("♪",p.x+42,ground-178);
   if(v==="sing"&&f>.93)bubble("Door locked",doorX,ground-250);
   break;}
 case "learn":case "become":
   npcAt(2,near+105,ground,180);if(v==="learn"&&f<.36)gear2(6,near+12,ground,82);else gear2(7,near+12,ground,v==="become"?130:85+45*ease(f));
   if(v==="learn"&&f<.65)gear2(11,near+53,ground,87);if(v==="learn"){tableAt(near+220,ground,95);gear2(10,near+220,ground-60,112);}
   if(v==="learn"&&act)flowItem("wand",near+58,ground-45,p.x-30,ground-72,f,.65,.95,52);
   if(v==="become"){tableAt(near+220,ground,95);if(f<.58)gear2(10,near+220,ground-60,112);if(act)flowProp("gear2",10,near+220,ground-60,p.x,ground-80,f,.35,.58,82);}
   if(v==="become"&&f>.47&&f<.86){ctx.strokeStyle="#d8bbffb8";ctx.lineWidth=7;ctx.beginPath();ctx.ellipse(p.x,ground-78,76+Math.sin(game.clock*8)*10,89,0,0,Math.PI*2);ctx.stroke();}
   break;
 case "grow":
   roundRect(x+155,ground-105,130,105,6,"#657391","#aba8dc");if(f<.35)gear2(6,near,ground,110);
   else gear2(7,near,ground,lerp(100,265,ease(clamp((f-.35)/.3,0,1))));
   if(f<.6&&f>.17&&act)itemAt("wand",p.x+40,ground-75,57);
   break;
 case "know":
   ctx.save();if(f>.4){ctx.translate(near,ground-35);ctx.rotate(-.27*ease(clamp((f-.4)/.3,0,1)));gear2(13,0,35,112);ctx.restore();}else{ctx.restore();gear2(13,near,ground,112);}
   gear2(13,far+34,ground,112);starAt(near,ground-106,19);ctx.fillStyle="#6eacda";ctx.beginPath();ctx.arc(far+34,ground-105,17,0,Math.PI*2);ctx.fill();gear2(done?4:3,far+165,ground,200);if(done)bubble("Path open!",near,ground-151);break;
 case "feel":
   if(act&&f>.24)bubble("So tired…",p.x,ground-168);
   break;
 case "be":case "sleep":case "wake":
   npcAt(5,near+104,ground,255);if(v==="be"||v==="sleep"&&f<.35||v==="wake"&&f>.8)gear(12,x+39,ground,145);
   if(v==="sleep"&&act&&f>.4){bubble("Z z z",p.x,ground-127);}
   if(v==="wake"&&act&&f>.32){bubble("Good morning!",p.x+30,ground-166);}
   break;
 case "win":
   npcAt(2,near+150,ground,180);if(f<.33)gear2(12,near,ground,143);
   else roundRect(near-38,ground-32,76,32,7,"#995e32","#e6b365");
   break;
 }
 if(game.gateIndex===g.i&&game.phase==="run"&&g.stop-p.x<420){
  const label=g.v.base.toUpperCase();ctx.font="900 22px system-ui";const w=Math.max(90,ctx.measureText(label).width+28);
  roundRect(x-13-w/2,ground-225,w,38,11,"#153f31eb","#c9f49c");text(label,x-13,ground-206,22,"#efffe6","900");
 }
}
function drawHero(){
 const p=game.player,pose=p.pose,a=game.action,f=a?a.t/a.duration:0,v=a?.gate.v.base;
 let atlas="hero",frame=BASIC_POSE[pose]??4;
 if(pose==="run")frame=Math.floor(game.clock*8)%4;
 if(pose==="swim")frame=8+Math.floor(game.clock*5)%2;
 if(ACTION_POSE[pose]!==undefined){atlas="actions";frame=ACTION_POSE[pose];}
 const gearState=a&&game.phase==="action"?a.before:game;
 const helmet=!!gearState.bag?.helmet||(v==="wear"&&f>.58);
 const wizard=!!gearState.bag?.wizard||(v==="become"&&f>.58);
 if(ATLAS.costume&&images.costume?.naturalWidth&&["idle","run","cheer"].includes(pose)&&(helmet||wizard)){
  atlas="costume";frame=(wizard?2:0)+(pose==="run"?1:0);
 }
 const size=(pose==="bike"||pose==="cart"?190:pose==="swim"?170:165)*p.scale;
 if(p.feet<=GROUND+2){ctx.fillStyle="rgba(0,0,0,.24)";ctx.beginPath();ctx.ellipse(p.x,GROUND+1,36*p.scale,8,0,0,Math.PI*2);ctx.fill();}
 let feet=p.feet;if(v==="spend"&&f>.2&&f<.88)feet-=50;
 const flip=game.phase==="run"&&p.facing===-1;
 tileDraw(atlas,frame,p.x-size/2,feet-size-(atlas==="costume"&&pose==="run"?Math.abs(Math.sin(game.clock*12))*6:0),size,size,flip);
 if(atlas!=="costume"&&helmet&&["idle","run","cheer","cart","jump","think"].includes(pose))gear(2,p.x+(flip?-8:8),feet-size+46,65,flip);
 // The found coin is in the hero's hand until he puts that exact coin away.
 const heldCoin=(game.carried==="coin"&&!(v==="put"&&f>.26))||(v==="find"&&f>.65);
 if(heldCoin&&pose!=="bend")itemAt("coin",p.x+(flip?-36:36),feet-78,36);
 if(v==="put"&&a){flowItem("coin",p.x+36,feet-78,p.x-38,feet-83,f,.26,.7,38);}
}
function drawMonster(){
 const m=game.monster;if(m.mode==="safe")return;
 const pos=m.x,size=176;
 if(pos-game.cam < -size||pos-game.cam>VW+size)return;
 const frame=m.moving?Math.floor(game.clock*8)%4:0;
 ctx.fillStyle="#0003";ctx.beginPath();ctx.ellipse(pos,GROUND+2,49,10,0,Math.PI*2);ctx.fill();
 tileDraw("monster",frame,pos-size/2,GROUND-size,size,size,m.facing===-1);
 if(m.mode==="search")bubble("Where is he?",pos,GROUND-155,"#553855");
 if(m.mode==="blocked")bubble("I can’t follow!",pos,GROUND-155,"#553855");
}
function drawActionEffects(){
 const a=game.action;if(!a)return;const p=game.player,m=a.gate.move,v=a.gate.v.base,f=a.t/a.duration;
 if(m.kind==="swing"&&f>.2&&f<.88){ctx.lineWidth=8;ctx.strokeStyle="#549d47";ctx.beginPath();ctx.moveTo(a.gate.x+45,GROUND-215);ctx.lineTo(p.x,p.feet-122);ctx.stroke();}
 if(v==="hide"&&f>.23)gear(4,a.gate.x+53,GROUND,265);
 if(v==="find"&&f<.3)gear(4,a.gate.x+53,GROUND,265);
 
 
 
}
function drawScene(){
 const g=game;if(!g)return;
 sceneBubbles.length=0;ctx.clearRect(0,0,VW,VH);drawBackground();drawGround();
 ctx.save();ctx.translate(-g.cam,0);
 for(const gate of g.route.gates){bubblePriority=gate===activeGate()?4:1;drawGate(gate);}
 for(const o of g.route.obstacles){if(o.x<g.cam-100||o.x>g.cam+VW+100)continue;ctx.save();if(o.hit)ctx.globalAlpha=.5;propAt(o.prop,o.x,GROUND,o.size*1.35);ctx.restore();}
 for(const c of g.route.coins){if(c.taken||c.x<g.cam-80||c.x>g.cam+VW+80)continue;const bob=Math.sin(g.clock*5+c.x*.04)*4;propAt(0,c.x,c.y+19+bob,43);}
 // Finish flag ahead of the last gate.
 const finish=g.route.finish;ctx.fillStyle="#d4d8c6";ctx.fillRect(finish,GROUND-152,8,152);for(let n=0;n<5;n++)for(let row=0;row<3;row++){ctx.fillStyle=(n+row)%2?"#1b372d":"#fff8df";ctx.fillRect(finish+8+n*16,GROUND-152+row*13,16,13);}
 bubblePriority=3;drawMonster();drawHero();if(!g.action&&activeGate()?.v.base==="find")gear(4,activeGate().x+53,GROUND,265);
 for(const gate of g.route.gates)if(gate.move.kind==="swim"&&gate.x+gate.len>g.cam&&gate.x<g.cam+VW)drawGap(gate,true);
 drawActionEffects();
 for(const p of g.particles){ctx.globalAlpha=clamp(p.life*1.7,0,1);ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();}
 ctx.globalAlpha=1;ctx.restore();
 const a=g.action;if(a?.gate.v.base==="sleep"||a?.gate.v.base==="wake"){const f=a.t/a.duration;const shade=a.gate.v.base==="sleep"?.36*ease(clamp(f/.55,0,1)):.36*(1-ease(clamp(f/.55,0,1)));ctx.fillStyle="rgba(15,27,70,"+shade+")";ctx.fillRect(0,0,VW,VH);}
 drawBubbles();
}
function finish(){
 if(!game)return;const g=game,missed=Array.from(g.missed).map(i=>g.list[i]);
 if(!g.review&&!completed.includes(worldIndex)){completed.push(worldIndex);save("escape-run-completed",completed);}
 const i=worldIndex;const review=g.review;const current=g.list.length;
 $("resultText").textContent=WORLDS[i].result+" You completed "+current+" verbs.";
 $("finishedVerbs").textContent=(current-missed.length)+"/"+current;$("finishedCoins").textContent=g.money;$("finishedJumps").textContent=g.jumps;
 $("reviewBox").hidden=missed.length===0;$("reviewList").replaceChildren();
 missed.forEach(v=>{const el=document.createElement("span");el.textContent=v.base+" — "+v.past.join(" / ");$("reviewList").append(el);});
 $("storyList").replaceChildren(...g.story.map(row=>{const li=document.createElement("li");richSentence(row.sentence,row.answer,li);return li;}));
 $("retryBtn").textContent="Replay route";$("retryBtn").onclick=()=>start(i,true);$("againBtn").onclick=()=>start(i);
 showScreen("results");
}
showMenu();
