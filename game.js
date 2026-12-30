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
  npcs:{file:"runner-npcs.webp",cols:4,rows:2}
};
const THEME=[
 {top:"#7dbe52",edge:"#3e7937",ground:"#876047",deep:"#34291c",accent:"#dbd89a"},
 {top:"#81a8b7",edge:"#496a7d",ground:"#405866",deep:"#263642",accent:"#92dadd"},
 {top:"#e0bf85",edge:"#ae845c",ground:"#8a765c",deep:"#4b382b",accent:"#e3c9a0"},
 {top:"#b1b0e8",edge:"#7d76b0",ground:"#59618c",deep:"#292947",accent:"#d0c4ff"}
];
/* All VPR challenges retain an in-world move or interaction, rather than a static question card. */
const cfg=(kind,prop=null,pose="idle",opts={})=>({kind,prop,pose,...opts});
const MOVES={
 run:cfg("dash",null,"run",{length:280,duration:1.04}),
 swim:cfg("swim",null,"swim",{length:350,duration:2.2}),
 hide:cfg("hide",3,"crouch",{duration:2,length:200}),
 ride:cfg("ride",null,"bike",{length:360,duration:1.65}),
 fly:cfg("fly",null,"fly",{length:350,duration:1.8}),
 swing:cfg("swing",7,"swing",{length:310,duration:1.95}),
 drink:cfg("interact",4,"drink",{duration:2}),
 eat:cfg("interact",5,"eat",{duration:2}),
 take:cfg("interact",2,"take",{duration:1.8,collect:true}),
 put:cfg("interact",3,"bend",{duration:2,effect:"place"}),
 find:cfg("interact",0,"bend",{duration:1.9,collect:true,effect:"coin"}),
 go:cfg("portal",8,"run",{length:210,duration:1.45}),
 come:cfg("interact",null,"idle",{npc:5,duration:1.8}),
 fall:cfg("fall",null,"jump",{length:260,duration:1.7}),
 leave:cfg("portal",8,"run",{length:210,duration:1.5}),
 lie:cfg("crawl",6,"crawl",{length:200,duration:1.65}),
 sit:cfg("cart",null,"cart",{length:330,duration:1.9}),
 wear:cfg("interact",7,"idle",{duration:1.6,effect:"glow",sentence:"He **wore** his yellow backpack."}),
 begin:cfg("dash",null,"run",{length:250,duration:1.25}),
 choose:cfg("interact",1,"think",{duration:1.85,effect:"choose"}),
 draw:cfg("interact",13,"draw",{duration:1.95}),
 make:cfg("interact",14,"bend",{duration:2,effect:"build"}),
 set:cfg("interact",null,"take",{npc:6,duration:2,effect:"clock"}),
 do:cfg("interact",11,"think",{duration:1.9,effect:"glow",sentence:"He **did** a magic puzzle."}),
 buy:cfg("interact",7,"give",{npc:0,duration:2.05,effect:"trade"}),
 feed:cfg("interact",10,"give",{duration:2,effect:"feed"}),
 get:cfg("interact",12,"trophy",{duration:1.8,collect:true}),
 give:cfg("interact",2,"give",{npc:1,duration:2,effect:"trade"}),
 show:cfg("interact",2,"take",{npc:1,duration:1.95,sentence:"He **showed** his key to the guard."}),
 spend:cfg("interact",0,"give",{npc:0,duration:2,effect:"trade"}),
 have:cfg("interact",7,"idle",{duration:1.65,effect:"glow"}),
 let:cfg("interact",10,"give",{npc:4,duration:2,effect:"bird"}),
 meet:cfg("interact",null,"cheer",{npc:3,duration:1.85}),
 say:cfg("interact",null,"idle",{npc:1,duration:1.9,speech:"Hello!"}),
 tell:cfg("interact",null,"idle",{npc:2,duration:1.9,speech:"Open sesame!"}),
 read:cfg("interact",13,"read",{duration:2}),
 "be born":cfg("interact",null,"idle",{npc:5,duration:2,speech:"My first home!",sentence:"He **was born** in this village."}),
 become:cfg("fly",11,"fly",{length:300,duration:2.1,effect:"glow"}),
 grow:cfg("grow",11,"idle",{length:220,duration:2.05}),
 hear:cfg("interact",null,"idle",{duration:1.65,effect:"sound"}),
 see:cfg("portal",8,"idle",{length:220,duration:1.6,effect:"glow"}),
 sing:cfg("interact",null,"sing",{duration:2,effect:"sound"}),
 write:cfg("interact",13,"write",{duration:1.85}),
 think:cfg("interact",11,"think",{duration:1.8}),
 know:cfg("portal",8,"think",{duration:1.85,length:220}),
 learn:cfg("interact",11,"think",{npc:2,duration:2.05,effect:"glow"}),
 feel:cfg("interact",null,"crouch",{duration:1.7,sentence:"He **felt** tired."}),
 sleep:cfg("interact",null,"sleep",{duration:2.25}),
 wake:cfg("interact",null,"wake",{duration:2}),
 be:cfg("interact",null,"idle",{npc:7,duration:1.8,sentence:"He **was** safe inside the castle."}),
 win:cfg("interact",12,"trophy",{duration:2,collect:true})
};
const BASIC_POSE={idle:4,jump:5,crouch:6,crawl:7,bike:10,fly:11,swing:12,cart:13,bend:14,cheer:15};
const ACTION_POSE={take:0,eat:1,drink:2,give:3,read:4,write:5,draw:6,sing:7,sleep:8,wake:9,think:10,trophy:11};
const canvas=$("canvas"),ctx=canvas.getContext("2d",{alpha:false});
let MODE=stored("escape-run-mode","choose")==="type"?"type":"choose";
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
   img.onload=()=>resolve();img.onerror=()=>{loadFailures.push(name);resolve();};img.src="assets/"+a.file;
 })));
}
const imageReady=loadImages();
function setMode(mode){MODE=mode;save("escape-run-mode",mode);document.querySelectorAll(".mode-tab").forEach(b=>{b.classList.toggle("active",b.dataset.mode===mode);b.setAttribute("aria-pressed",String(b.dataset.mode===mode));});}
document.querySelectorAll(".mode-tab").forEach(b=>b.onclick=()=>setMode(b.dataset.mode));
setMode(MODE);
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
   card.innerHTML='<div class="world-cover"></div><div class="world-body"><h3></h3><div class="world-meta"><span></span><span class="complete-tag"></span></div><div class="play-label">Start adventure</div></div>';
   card.querySelector("h3").textContent=world.name;card.querySelector(".world-meta span").textContent=world.verbs.length+" verbs";
   card.querySelector(".world-cover").style.backgroundPosition=(i%2*100)+"% "+(Math.floor(i/2)*100)+"%";
   if(completed.includes(i))card.querySelector(".complete-tag").textContent="Completed";
   card.onclick=()=>start(i);grid.append(card);
 });
}
$("mapBtn").onclick=showMenu;$("backBtn").onclick=showMenu;
function routeFor(verbs){
 let x=840;const gates=[],coins=[],obstacles=[];
 verbs.forEach((v,i)=>{
   const move=MOVES[v.base]||cfg("interact",0,"idle");
   const length=move.length||175;
   const gate={x,len:length,v,move,i,cleared:false};gates.push(gate);
   const from=i?gates[i-1].x+gates[i-1].len+125:300;
   const gap=x-from;
   const obstacleX=from+gap*.5;
   if(gap>220){
    obstacles.push({x:obstacleX,size:i%3===0?62:52,prop:i%2?6:3,hit:false});
    [0,1,2].forEach((n)=>coins.push({x:obstacleX-65+n*65,y:GROUND-130-(n===1?25:0),taken:false}));
   }
   coins.push({x:from+35,y:GROUND-50,taken:false});
   coins.push({x:x-115,y:GROUND-48,taken:false});
   x+=length+640+(i%3)*55;
 });
 const last=gates[gates.length-1];
 const finish=last.x+last.len+320;
 return{gates,coins,obstacles,finish};
}
async function start(i,review){
 const token=++startToken;worldIndex=i;held.left=held.right=false;
 const list=review&&review.length?review.slice():WORLDS[i].verbs.slice();
 showScreen("game");$("worldLabel").textContent=WORLDS[i].name+(review?" · review":"");$("gameTitle").textContent="Escape the Monster!";
 $("loading").hidden=false;$("gatePanel").hidden=true;$("pauseOverlay").hidden=true;$("sentenceToast").hidden=true;$("notice").hidden=true;
 await imageReady;
 if(token!==startToken)return;
 if(loadFailures.length){$("loading").querySelector("h2").textContent="Game artwork could not load";$("loading").querySelector("p").textContent="Reload the page and try again.";return;}
 cancelAnimationFrame(raf);
 const route=routeFor(list);
 game={list,review:!!review,route,phase:"run",gateIndex:0,player:{x:260,feet:GROUND,vy:0,pose:"run",scale:1},cam:0,gap:220,gapTarget:220,
   money:0,missed:new Set(),jumps:0,particles:[],attempts:0,toastUntil:0,noticeUntil:0,last:0,clock:0,checkpoint:260,action:null,pauseFrom:"run",prevX:130};
 $("loading").hidden=true;
 $("pauseBtn").textContent="Pause";updateHUD();
 raf=requestAnimationFrame(loop);
}
function updateHUD(){
 if(!game)return;
 $("coinHud").textContent=game.money;
 $("verbHud").textContent=game.gateIndex+"/"+game.list.length;
 $("progress").replaceChildren(...game.list.map((_,i)=>{const span=document.createElement("span");if(i<game.gateIndex)span.className="done";else if(i===game.gateIndex)span.className="current";return span;}));
 updateGap();
}
function updateGap(){
 if(!game)return;const d=game.gapTarget;
 $("gapFill").style.width=clamp((d-40)/260*100,5,100)+"%";
 $("gapText").textContent=d<100?"Very close":d<180?"Closer":"Safe";
 document.querySelector(".stage-hud").classList.toggle("danger",d<130);
}
function addGap(delta){game.gapTarget=clamp(game.gapTarget+delta,42,320);updateGap();}
function jump(){
 if(!game||game.phase!=="run"||game.player.feet<GROUND-2)return;
 game.player.vy=-720;game.jumps++;game.player.pose="jump";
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
 if([" ","ArrowUp","ArrowLeft","ArrowRight"].includes(e.key))e.preventDefault();
 if(e.key===" "||e.key==="ArrowUp"||e.key==="w")jump();
 if(e.key==="ArrowLeft"||e.key==="a")held.left=true;
 if(e.key==="ArrowRight"||e.key==="d")held.right=true;
});
document.addEventListener("keyup",e=>{
 if(e.key==="ArrowLeft"||e.key==="a")held.left=false;
 if(e.key==="ArrowRight"||e.key==="d")held.right=false;
});
window.addEventListener("blur",()=>{held.left=held.right=false;});
function pause(){
 if(!game||screen!=="game"||["paused","caught","ended"].includes(game.phase))return;
 game.pauseFrom=game.phase;game.phase="paused";held.left=held.right=false;$("gatePanel").hidden=true;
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
   game.player.x=game.checkpoint;game.player.feet=GROUND;game.player.vy=0;game.cam=Math.max(0,game.checkpoint-275);
   game.gapTarget=270;game.gap=270;game.phase="run";updateGap();
 } else if(game.phase==="paused"){
   game.phase=game.pauseFrom;
   if(game.phase==="gate"){$("gatePanel").hidden=false;if(MODE==="type")$("verbInput").focus({preventScroll:true});}
 }
 $("pauseOverlay").hidden=true;$("pauseBtn").textContent="Pause";
}
$("pauseBtn").onclick=()=>game?.phase==="paused"?resume():pause();$("resumeBtn").onclick=resume;

function showGate(){
 const gate=game.route.gates[game.gateIndex];if(!gate)return;
 game.player.x=gate.x-75;game.player.feet=GROUND;game.player.vy=0;game.player.pose="idle";
 game.phase="gate";game.attempts=0;held.left=held.right=false;
 $("gateVerb").textContent=gate.v.base;$("gateHint").textContent=gate.v.detail||"";
 $("feedback").textContent="";$("verbInput").value="";$("verbInput").classList.remove("error");
 $("gatePanel").hidden=false;$("verbForm").hidden=MODE!=="type";$("choiceButtons").hidden=MODE==="type";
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
function richSentence(sentence,answer){
 const el=$("sentenceToast");el.replaceChildren();sentence.split("**").forEach((part,i)=>{
  if(i%2){const strong=document.createElement("strong");strong.textContent=answer||part;el.append(strong);}
  else el.append(document.createTextNode(part));
 });
}
function check(raw,btn){
 if(!game||game.phase!=="gate")return;
 const gate=game.route.gates[game.gateIndex],answer=norm(raw);
 if(!answer){$("feedback").textContent="Enter the past form.";return;}
 if(!gate.v.past.includes(answer)){
  game.attempts++;game.missed.add(game.gateIndex);addGap(-48);
  $("feedback").textContent=game.gapTarget<=52?"The monster reached the gate! Try once more.":"Try again! The monster is getting closer.";
  if(game.gapTarget<=52){addGap(100);notice("Keep trying!",1.6);}
  if(btn){btn.classList.add("wrong");btn.disabled=true;}else{$("verbInput").classList.add("error");$("verbInput").select();}
  return;
 }
 $("gatePanel").hidden=true;
 game.money+=game.missed.has(game.gateIndex)?1:2;addGap(60);
 const sentence=gate.move.sentence||gate.v.sentence;
 richSentence(sentence,answer);
 $("sentenceToast").hidden=false;
 game.toastUntil=game.clock+(gate.move.duration||1.8)+2;
 game.phase="action";
 game.action={gate,t:0,duration:gate.move.duration||1.8,from:game.player.x,to:gate.x+gate.len+75,effectDone:false};
 spawn(game.player.x+40,GROUND-85,"gold",10);
 updateHUD();
}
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
 const g=game,p=g.player,oldX=p.x;
 let speed=held.left?120:held.right?350:235;
 if(held.right)g.gapTarget=clamp(g.gapTarget+dt*27,42,320);else if(held.left)g.gapTarget=clamp(g.gapTarget-dt*16,42,320);
 if((held.left||held.right)&&Math.floor(g.clock*5)!==Math.floor((g.clock-dt)*5))updateGap();
 if(g.gapTarget<=52){caught();return;}
 p.x+=dt*speed;
 if(p.feet<GROUND||p.vy<0){p.vy+=1800*dt;p.feet+=p.vy*dt;if(p.feet>=GROUND){p.feet=GROUND;p.vy=0;}}
 p.pose=p.feet<GROUND-3?"jump":"run";p.scale=1;
 for(const o of g.route.obstacles){
   if(o.hit||Math.abs(o.x-p.x)>34)continue;
   if(p.feet>GROUND-o.size+12){o.hit=true;p.vy=-340;p.feet=GROUND-3;addGap(-50);spawn(o.x,GROUND-o.size*.5,"green",7);notice("Jump over the obstacles!",1.2);if(g.gapTarget<=52){caught();return;}}
 }
 for(const c of g.route.coins){
  if(!c.taken&&Math.abs(c.x-p.x)<37&&Math.abs(c.y-(p.feet-62))<47){c.taken=true;g.money++;spawn(c.x,c.y,"gold",7);$("coinHud").textContent=g.money;}
 }
 const gate=g.route.gates[g.gateIndex];
 if(gate&&p.x>=gate.x-75){showGate();return;}
 if(p.x>=g.route.finish){finish();return;}
}
function actionTick(dt){
 const a=game.action,g=a.gate,move=g.move,p=game.player;
 a.t+=dt;
 let f=clamp(a.t/a.duration,0,1),y=GROUND,pose="run",sc=1,x=lerp(a.from,a.to,ease(f));
 const middle=(t)=>t>.18&&t<.77;
 const kind=move.kind;
 if(kind==="dash"){pose="run";x=lerp(a.from,a.to,f);}
 else if(kind==="swim"){
   pose=f<.1||f>.9?"jump":"swim";y=GROUND+(middle(f)?80+Math.sin(f*12)*10:-Math.sin(f*Math.PI)*12);x=lerp(a.from,a.to,f);
 }
 else if(kind==="fly"){pose="fly";y=GROUND-Math.sin(f*Math.PI)*190;x=lerp(a.from,a.to,f);}
 else if(kind==="swing"){pose="swing";y=GROUND-Math.sin(f*Math.PI)*150;x=lerp(a.from,a.to,f);}
 else if(kind==="fall"){pose="jump";y=f<.64?GROUND+Math.sin(f/.64*Math.PI/2)*34:GROUND+34*Math.cos((f-.64)/.36*Math.PI/2)-Math.sin((f-.64)/.36*Math.PI)*105;x=lerp(a.from,a.to,f);}
 else if(kind==="ride"||kind==="cart"){pose=move.pose;x=lerp(a.from,a.to,f);}
 else if(kind==="hide"||kind==="crawl"){
   pose=middle(f)?move.pose:"run";x=lerp(a.from,a.to,f);y=GROUND;
 }
 else if(kind==="grow"){
   pose=middle(f)?"cheer":"run";sc=1+Math.sin(f*Math.PI)*.65;x=lerp(a.from,a.to,f);
 }
 else if(kind==="portal"){pose=middle(f)&&move.pose!=="run"?move.pose:"run";}
 else {
   const midX=g.x+g.len*.43;
   if(f<.25){x=lerp(a.from,midX,ease(f/.25));pose="run";}
   else if(f<.74){x=midX;pose=move.pose;}
   else{x=lerp(midX,a.to,ease((f-.74)/.26));pose="run";}
 }
 p.x=x;p.feet=y;p.pose=pose;p.scale=sc;
 if(f>.48&&!a.effectDone){a.effectDone=true;spawn(p.x+40,p.feet-75,move.effect==="sound"?"blue":"gold",13);if(move.collect){game.money++;$("coinHud").textContent=game.money;}}
 if(f>=1){
   g.cleared=true;game.gateIndex++;game.checkpoint=a.to;
   p.x=a.to;p.feet=GROUND;p.pose="run";p.scale=1;p.vy=0;game.phase="run";game.action=null;
   updateHUD();
 }
}
function loop(now){
 if(screen!=="game"||!game||game.phase==="ended")return;
 const dt=game.last?Math.min(.04,(now-game.last)/1000):0;game.last=now;
 if(!["paused","caught"].includes(game.phase)){
  game.clock+=dt;
  if(game.phase==="run")runTick(dt);
  else if(game.phase==="action")actionTick(dt);
  if(screen!=="game")return;
  if(game.toastUntil&&game.clock>=game.toastUntil)$("sentenceToast").hidden=true;
  if(game.noticeUntil&&game.clock>=game.noticeUntil)$("notice").hidden=true;
  updateParticles(dt);
  game.gap=lerp(game.gap,game.gapTarget,1-Math.exp(-7*dt));
  const target=Math.max(0,game.player.x-285);
  game.cam=lerp(game.cam,target,1-Math.exp(-8*dt));
 }
 drawScene();
 raf=requestAnimationFrame(loop);
}
/* Rendering: the game scene is a moving, camera-followed canvas, with sprite frame animation and collision physics. */
function tileDraw(name,tile,x,y,w,h,flip=false){
 const a=ATLAS[name],img=images[name];if(!img||!img.complete||!img.naturalWidth)return;
 const sw=img.naturalWidth/a.cols,sh=img.naturalHeight/a.rows,pad=name==="bg"?4:1,sx=sw*(tile%a.cols)+pad,sy=sh*Math.floor(tile/a.cols)+pad;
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
 if(!["swim","fly","swing","fall"].includes(kind))return;
 const x=gate.x,y=GROUND-8,w=gate.len;
 if(front&&kind!=="swim")return;
 if(kind==="swim"){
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
function drawGate(gate){
 if(Math.abs(gate.x-game.cam-VW/2)>VW+400)return;
 const move=gate.move,kind=move.kind,mid=gate.x+gate.len*.5;
 drawGap(gate);
 if(gate.cleared)return;
 if(kind==="dash"){
  // A pair of finish posts and a checkered race banner.
  const a=gate.x+42,b=gate.x+gate.len-20;ctx.strokeStyle="#8d7041";ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(a,GROUND);ctx.lineTo(a,GROUND-145);ctx.moveTo(b,GROUND);ctx.lineTo(b,GROUND-145);ctx.stroke();
  for(let n=0;n<8;n++)for(let row=0;row<2;row++){ctx.fillStyle=(n+row)%2?"#24352e":"#fff7e2";ctx.fillRect(a+(b-a)*n/8,GROUND-144+row*14,(b-a)/8,14);}
 }
 if(kind==="swing"){ctx.strokeStyle="#4a8d44";ctx.lineWidth=14;ctx.beginPath();ctx.moveTo(mid,GROUND-270);ctx.lineTo(mid,GROUND-95);ctx.stroke();ctx.strokeStyle="#c1df77";ctx.lineWidth=3;ctx.stroke();}
 if(kind==="crawl"){roundRect(gate.x+16,GROUND-68,gate.len-32,18,8,"#9f6b3d","#c8a572");roundRect(gate.x+19,GROUND-50,14,50,5,"#866443");roundRect(gate.x+gate.len-32,GROUND-50,14,50,5,"#866443");}
 if(kind==="ride"){ctx.strokeStyle="#e9d8a2";ctx.setLineDash([12,12]);ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(gate.x,GROUND-6);ctx.lineTo(gate.x+gate.len,GROUND-6);ctx.stroke();ctx.setLineDash([]);}
 if(kind==="cart"){ctx.strokeStyle="#9f8765";ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(gate.x,GROUND);ctx.lineTo(gate.x+gate.len,GROUND);ctx.stroke();for(let x=gate.x;x<gate.x+gate.len;x+=29){ctx.strokeStyle="#c79b75";ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(x,GROUND-6);ctx.lineTo(x+12,GROUND+11);ctx.stroke();}}
 if(move.prop!==null&&move.prop!==undefined&&kind!=="swing"&&kind!=="crawl"){
  let px=mid,py=GROUND,sz=kind==="hide"?135:move.prop===8?170:move.prop===3?110:move.prop===11?100:move.prop===1?105:82;
  if(move.npc!==undefined)px=gate.x+gate.len*.25;
  if(game.phase==="action"&&game.action?.gate===gate){const f=game.action.t/game.action.duration;
    if(move.collect&&f>.48){py=GROUND-(f-.48)*160;sz*=Math.max(.15,1-(f-.48)*1.8);}
    if(move.effect==="bird"&&f>.45){px+=220*(f-.45);py=GROUND-(f-.45)*260;}
    if(move.effect==="build"&&f>.5)sz=130;
    if(move.effect==="choose"){propAt(1,mid-46,GROUND,84);propAt(1,mid+46,GROUND,84);}
  }else if(move.effect==="choose"){propAt(1,mid-50,GROUND,87);propAt(1,mid+50,GROUND,87);}
  propAt(move.prop,px,py,sz);
 }
 if(move.npc!==undefined){const size=move.npc===5?180:move.npc===6?130:move.npc===7?164:145;npcAt(move.npc,gate.x+gate.len*.75,GROUND,size);}
 if(move.effect==="place"){
   roundRect(mid-39,GROUND-14,78,12,5,"#7f9093");ctx.fillStyle=game.phase==="action"&&game.action?.gate===gate&&game.action.t/game.action.duration>.5?"#b5f27e":"#ff8b67";ctx.fillRect(mid-26,GROUND-22,52,10);
 }
 if(kind==="grow"){ctx.strokeStyle="#b6f4a9aa";ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(mid,GROUND-5,80,17,0,0,Math.PI*2);ctx.stroke();}
 if(game.gateIndex===gate.i&&game.phase==="run"&&gate.x-game.player.x<430){
   const label=gate.v.base.toUpperCase();ctx.font="900 22px system-ui";const w=Math.max(93,ctx.measureText(label).width+29);
   roundRect(gate.x-13-w/2,GROUND-210,w,40,12,"#153f31eb","#c9f49c");
   text(label,gate.x-13,GROUND-190,22,"#efffe6","900");
   ctx.fillStyle="#b9ef9c";ctx.beginPath();ctx.moveTo(gate.x-21,GROUND-170);ctx.lineTo(gate.x-5,GROUND-170);ctx.lineTo(gate.x-13,GROUND-158);ctx.fill();
 }
}
function drawHero(){
 const p=game.player,pose=p.pose;
 let atlas="hero",frame=BASIC_POSE[pose]??4;
 if(pose==="run")frame=Math.floor(game.clock*12)%4;
 if(pose==="swim")frame=8+Math.floor(game.clock*7)%2;
 if(ACTION_POSE[pose]!==undefined){atlas="actions";frame=ACTION_POSE[pose];}
 const size=(pose==="bike"||pose==="cart"?180:pose==="swim"?168:158)*p.scale;
 // The ground contact shadow stays on the terrain, even when the sprite jumps.
 if(p.feet<=GROUND+2){ctx.fillStyle="rgba(0,0,0,.24)";ctx.beginPath();ctx.ellipse(p.x,GROUND+1,36*p.scale,8,0,0,Math.PI*2);ctx.fill();}
 const drawY=p.feet-size;
 tileDraw(atlas,frame,p.x-size/2,drawY,size,size);
}
function drawMonster(){
 let pos=game.player.x-game.gap;
 const size=176,frame=["run","action"].includes(game.phase)?Math.floor(game.clock*10)%4:0;
 if(game.action?.gate.move.kind==="swim")pos=Math.min(pos,game.action.gate.x-38);
 if(pos-game.cam < -size)return;
 let feet=GROUND;const gap=game.route.gates.find(g=>["swim","fly","swing","fall"].includes(g.move.kind)&&pos>g.x&&pos<g.x+g.len);
 if(gap)feet=gap.move.kind==="swim"?GROUND+30:GROUND-Math.sin((pos-gap.x)/gap.len*Math.PI)*110;
 ctx.fillStyle="#0003";ctx.beginPath();ctx.ellipse(pos,GROUND+2,49,10,0,0,Math.PI*2);ctx.fill();
 tileDraw("monster",frame,pos-size/2,feet-size,size,size);
}
function drawActionEffects(){
 const a=game.action;if(!a||game.phase!=="action")return;const p=game.player,move=a.gate.move,f=a.t/a.duration;
 if(move.kind==="swing"){
  ctx.lineWidth=7;ctx.strokeStyle="#549d47";ctx.beginPath();ctx.moveTo(a.gate.x+a.gate.len*.5,GROUND-340);ctx.lineTo(p.x,p.feet-113);ctx.stroke();
 }
 if(move.kind==="hide"&&f>.24&&f<.76)propAt(3,a.gate.x+a.gate.len*.5,GROUND,142);
 if(move.kind==="fly"&&f>.12&&f<.87){
  ctx.fillStyle="#ffcc72c4";ctx.beginPath();ctx.ellipse(p.x-58,p.feet-65,55,13,-.12,0,Math.PI*2);ctx.fill();ctx.fillStyle="#eab16d44";ctx.beginPath();ctx.ellipse(p.x-96,p.feet-64,55,22,0,0,Math.PI*2);ctx.fill();
 }
 if((move.effect==="glow"||move.kind==="grow"||move.kind==="portal")&&f>.25&&f<.8){
   ctx.strokeStyle="#cfffa880";ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(p.x,p.feet-60,76+Math.sin(game.clock*9)*7,70,0,0,Math.PI*2);ctx.stroke();
 }
 if(move.effect==="sound"&&f>.25&&f<.78){
   for(let i=1;i<4;i++){ctx.strokeStyle="rgba(180,245,242,"+(.8-i*.15)+")";ctx.lineWidth=3;ctx.beginPath();ctx.arc(p.x+25,p.feet-106,12+i*13, -.65,.7);ctx.stroke();}
 }
 if(move.speech&&f>.25&&f<.82){
   ctx.font="800 19px system-ui";const w=ctx.measureText(move.speech).width+28;
   roundRect(p.x-w/2,p.feet-174,w,34,11,"#f8ffed","#47785b");text(move.speech,p.x,p.feet-157,19,"#17462d");
 }
 if(move.effect==="trade"&&f>.35&&f<.7){const tx=lerp(p.x+20,a.gate.x+a.gate.len*.75,clamp((f-.35)/.35,0,1));propAt(move.prop===2?2:0,tx,GROUND-52,35);}
 if(move.effect==="feed"&&f>.35&&f<.7){for(let i=0;i<6;i++){ctx.fillStyle="#e8c77d";ctx.beginPath();ctx.arc(p.x+18+i*6,GROUND-11-(i%2)*4,3,0,Math.PI*2);ctx.fill();}}
}
function drawScene(){
 const g=game;if(!g)return;
 ctx.clearRect(0,0,VW,VH);drawBackground();drawGround();
 ctx.save();ctx.translate(-g.cam,0);
 for(const gate of g.route.gates)drawGate(gate);
 for(const o of g.route.obstacles){if(o.x<g.cam-100||o.x>g.cam+VW+100)continue;ctx.save();if(o.hit)ctx.globalAlpha=.5;propAt(o.prop,o.x,GROUND,o.size*1.35);ctx.restore();}
 for(const c of g.route.coins){if(c.taken||c.x<g.cam-80||c.x>g.cam+VW+80)continue;const bob=Math.sin(g.clock*5+c.x*.04)*4;propAt(0,c.x,c.y+19+bob,43);}
 // Finish flag ahead of the last gate.
 const finish=g.route.finish;ctx.fillStyle="#d4d8c6";ctx.fillRect(finish,GROUND-152,8,152);for(let n=0;n<5;n++)for(let row=0;row<3;row++){ctx.fillStyle=(n+row)%2?"#1b372d":"#fff8df";ctx.fillRect(finish+8+n*16,GROUND-152+row*13,16,13);}
 drawMonster();drawHero();
 for(const gate of g.route.gates)if(gate.move.kind==="swim"&&gate.x+gate.len>g.cam&&gate.x<g.cam+VW)drawGap(gate,true);
 drawActionEffects();
 for(const p of g.particles){ctx.globalAlpha=clamp(p.life*1.7,0,1);ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();}
 ctx.globalAlpha=1;ctx.restore();
}
function finish(){
 if(!game)return;const g=game,missed=Array.from(g.missed).map(i=>g.list[i]);
 if(!g.review&&!completed.includes(worldIndex)){completed.push(worldIndex);save("escape-run-completed",completed);}
 const i=worldIndex;const review=g.review;const current=g.list.length;
 $("resultText").textContent="You reached the exit in "+WORLDS[i].name+" and completed "+current+" verbs.";
 $("finishedVerbs").textContent=(current-missed.length)+"/"+current;$("finishedCoins").textContent=g.money;$("finishedJumps").textContent=g.jumps;
 $("reviewBox").hidden=missed.length===0;$("reviewList").replaceChildren();
 missed.forEach(v=>{const el=document.createElement("span");el.textContent=v.base+" — "+v.past.join(" / ");$("reviewList").append(el);});
 $("retryBtn").onclick=()=>start(i,missed);$("againBtn").onclick=()=>start(i);
 showScreen("results");
}
showMenu();
