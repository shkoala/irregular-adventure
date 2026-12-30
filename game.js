"use strict";

const verb = (base, past, sentence, sheet, tile, wrong, detail="") =>
  ({base,past:Array.isArray(past)?past:[past],sentence,sheet,tile,wrong,detail});

const WORLDS = [
  {name:"Jungle Trail", subtitle:"River, ruins and vines", theme:0, verbs:[
    verb("run","ran","He **ran** along the jungle path.",1,0,["runed","runned"]),
    verb("swim","swam","He **swam** across the river.",1,1,["swimmed","swum"]),
    verb("hide","hid","He **hid** behind a tree.",1,2,["hided","hidden"]),
    verb("ride","rode","He **rode** a bicycle.",1,3,["rided","ridden"]),
    verb("fly","flew","He **flew** over the valley.",1,4,["flied","flown"]),
    verb("swing","swung","He **swung** on a vine.",1,5,["swinged","swang"]),
    verb("drink","drank","He **drank** some water.",1,6,["drinked","drunk"]),
    verb("eat","ate","He **ate** an apple.",1,7,["eated","eaten"]),
    verb("take","took","He **took** a golden key.",1,8,["taked","taken"]),
    verb("put","put","He **put** a stone on the button.",1,9,["puted","putted"]),
    verb("find","found","He **found** a gold coin.",7,0,["finded","founded"]),
    verb("go","went","He **went** through a stone tunnel.",1,11,["goed","gone"])
  ]},
  {name:"Crystal Cave", subtitle:"Tunnels and treasure",theme:1,verbs:[
    verb("come","came","He **came** to a little cabin.",2,0,["comed","come"]),
    verb("fall","fell","He **fell** onto a trampoline.",2,1,["falled","fallen"]),
    verb("leave","left","He **left** the cave.",2,2,["leaved","leave"]),
    verb("lie","lay","He **lay** on the grass.",2,3,["lied","lain"],"to lie down"),
    verb("sit","sat","He **sat** in a mine cart.",2,4,["sitted","sit"]),
    verb("wear","wore","He **wore** a protective suit.",2,5,["weared","worn"]),
    verb("begin","began","He **began** the race.",2,8,["begined","begun"]),
    verb("choose","chose","He **chose** a treasure chest.",2,10,["choosed","chosen"]),
    verb("draw","drew","He **drew** a star.",2,11,["drawed","drawn"]),
    verb("make","made","He **made** a ladder.",3,3,["maked","maken"]),
    verb("set","set","He **set** a timer.",3,4,["setted","sat"]),
    verb("do","did","He **did** a puzzle.",3,8,["doed","done"])
  ]},
  {name:"Forest Village", subtitle:"Shops and friendly characters",theme:2,verbs:[
    verb("buy","bought","He **bought** a rope.",2,9,["buyed","brought"]),
    verb("feed","fed","He **fed** a little bird.",3,0,["feeded","feed"]),
    verb("get","got","He **got** a trophy.",3,1,["getted","get"]),
    verb("give","gave","He **gave** the guard a key.",3,2,["gived","given"]),
    verb("show","showed","He **showed** his badge to the guard.",3,5,["show","shown"]),
    verb("spend","spent","He **spent** some coins.",3,6,["spended","spend"]),
    verb("have","had","He **had** a rope in his backpack.",3,7,["haved","has"]),
    verb("let","let","He **let** the bird out of the cage.",3,9,["letted","let's"]),
    verb("meet","met","He **met** a friendly monster.",3,10,["meeted","meet"]),
    verb("say","said","He **said** hello to the guard.",4,1,["sayed","say"]),
    verb("tell","told","He **told** the wizard the password.",4,2,["telled","tell"]),
    verb("read","read","He **read** a map.",4,4,["readed","rode"],""),
    verb("be born","was born","He **was born** in a little cabin.",5,2,["were born","be born"],"he")
  ]},
  {name:"Magic Castle", subtitle:"Spells and the final escape",theme:3,verbs:[
    verb("become","became","He **became** a superhero.",2,6,["becomed","become"]),
    verb("grow","grew","He **grew** much taller.",2,7,["growed","grown"]),
    verb("hear","heard","He **heard** a noise.",3,11,["heared","hear"]),
    verb("see","saw","He **saw** the glowing exit.",4,0,["seed","seen"]),
    verb("sing","sang","He **sang** a song.",4,3,["singed","sung"]),
    verb("write","wrote","He **wrote** in his notebook.",4,5,["writed","written"]),
    verb("think","thought","He **thought** of a plan.",4,6,["thinked","think"]),
    verb("know","knew","He **knew** the right way.",4,7,["knowed","known"]),
    verb("learn",["learnt","learned"],"He **learnt** a new magic trick.",4,8,["learn","lernt"]),
    verb("feel","felt","He **felt** tired.",4,9,["feeled","feel"]),
    verb("sleep","slept","He **slept** in a tent.",4,10,["sleeped","sleep"]),
    verb("wake","woke","He **woke** up.",4,11,["waked","woken"]),
    verb("be","was","He **was** in a warm cabin.",5,0,["were","been"],"he"),
    verb("win","won","He **won** a trophy!",5,1,["winned","win"])
  ]}
];
const SHEETS={1:{file:"actions-1.webp",cols:4,rows:3},2:{file:"actions-2.webp",cols:4,rows:3},3:{file:"actions-3.webp",cols:4,rows:3},4:{file:"actions-4.webp",cols:4,rows:3},5:{file:"actions-5.webp",cols:2,rows:2},6:{file:"worlds.webp",cols:2,rows:2},7:{file:"coin.webp",cols:1,rows:1}};
function tile(el,sheetIndex,index){
  const sheet=SHEETS[sheetIndex],x=index%sheet.cols,y=Math.floor(index/sheet.cols);
  el.style.backgroundImage='url("assets/'+sheet.file+'")';
  el.style.backgroundSize=(sheet.cols*100)+"% "+(sheet.rows*100)+"%";
  el.style.backgroundPosition=(sheet.cols===1?0:x*100/(sheet.cols-1))+"% "+(sheet.rows===1?0:y*100/(sheet.rows-1))+"%";
}
const $=id=>document.getElementById(id);
const app=$("app");
const state={mode:"type",world:0,queue:[],i:0,coins:0,distance:85,missed:new Set(),locked:false,attempts:0,review:false};
function stored(k,fallback){try{const v=localStorage.getItem(k);return v===null?fallback:JSON.parse(v);}catch{return fallback;}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
state.mode=stored("monster-mode","type")==="choice"?"choice":"type";
let completed=stored("monster-completed",[]);
if(!Array.isArray(completed))completed=[];
function clone(id){app.replaceChildren($(id).content.cloneNode(true));}
function showMode(){
  $("modeButton").textContent=state.mode==="choice"?"Choose answers":"Type answers";
  document.querySelectorAll(".mode-tab").forEach(b=>{b.classList.toggle("active",b.dataset.mode===state.mode);b.setAttribute("aria-pressed",b.dataset.mode===state.mode?"true":"false")});
}
function changeMode(mode){state.mode=mode;save("monster-mode",mode);showMode();if($("answerForm")&&!state.locked)displayAnswerMode();}
$("homeButton").onclick=showHome;
$("modeButton").onclick=()=>changeMode(state.mode==="type"?"choice":"type");
function showHome(){
  state.locked=false;
  clone("home-template");
  $("homeButton").hidden=true;
  tile($("cover"),6,0);
  document.querySelectorAll(".mode-tab").forEach(b=>b.onclick=()=>changeMode(b.dataset.mode));
  showMode();
  const grid=$("worldGrid");
  WORLDS.forEach((world,i)=>{
    const card=document.createElement("button");
    card.type="button";card.className="world-card";
    card.innerHTML='<div class="world-cover"></div><div class="world-card-body"><h3></h3><div class="world-meta"><span></span><span class="complete-tag"></span></div><div class="world-button">Play</div></div>';
    card.querySelector("h3").textContent=world.name;
    card.querySelector(".world-meta span").textContent=world.verbs.length+" verbs";
    if(completed.includes(i))card.querySelector(".complete-tag").textContent="Completed";
    card.setAttribute("aria-label",world.name+": "+world.verbs.length+" verbs");
    tile(card.querySelector(".world-cover"),6,world.theme);
    card.onclick=()=>start(i);
    grid.append(card);
  });
}
function start(i,reviewQueue){
  state.world=i;state.queue=reviewQueue?reviewQueue.slice():WORLDS[i].verbs.slice();state.review=!!reviewQueue;
  state.i=0;state.coins=0;state.distance=85;state.missed=new Set();state.locked=false;state.attempts=0;
  for(const sheetId of new Set(state.queue.map(v=>v.sheet))){const preloaded=new Image();preloaded.src="assets/"+SHEETS[sheetId].file;}
  renderGame();
}
function renderGame(){
  clone("game-template");
  $("homeButton").hidden=false;
  $("worldName").textContent=WORLDS[state.world].name+(state.review?" • Review":"");
  $("gameTitle").textContent=state.review?"Try again":"Keep going!";
  tile($("worldArt"),6,WORLDS[state.world].theme);
  $("answerForm").onsubmit=e=>{e.preventDefault();check($("answerInput").value);};
  $("hintButton").onclick=hint;
  $("nextButton").onclick=next;
  loadVerb();
}
function current(){return state.queue[state.i]}
function updateHUD(){
  $("coins").textContent=state.coins;
  $("coinLabel").textContent=state.coins===1?"coin":"coins";
  $("counter").textContent=(state.i+1)+"/"+state.queue.length;
  $("track").replaceChildren(...state.queue.map((_,n)=>{
    const segment=document.createElement("span");
    segment.className="step"+(n<state.i||n===state.i&&state.locked?" done":n===state.i?" current":"");
    return segment;
  }));
  const distance=state.distance;
  $("distanceFill").style.width=distance+"%";
  $("distanceMeter").setAttribute("aria-valuenow",distance);
  const close=distance<40;
  $("distanceText").textContent=close?"Monster is close!":distance<66?"Getting closer":"Safe distance";
  $("distanceMeter").closest(".distance-box").classList.toggle("danger",close);
  const monster=$("monsterRunner");
  if(monster)monster.style.left=(82-distance*.78)+"%";
}
function loadVerb(){
  state.locked=false;state.attempts=0;
  const v=current();
  $("verb").textContent=v.base;
  $("verbDetail").textContent=v.detail;
  $("answerArea").hidden=false;$("successArea").hidden=true;
  $("answerInput").value="";$("answerInput").classList.remove("invalid");
  $("feedback").textContent="";
  $("scene").classList.remove("revealed");$("revealCard").hidden=true;$("flash").hidden=true;
  $("hintButton").textContent="Need a hint?";
  displayAnswerMode();updateHUD();
}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function displayAnswerMode(){
  const v=current(),isChoice=state.mode==="choice";
  $("answerForm").hidden=isChoice;$("choiceArea").hidden=!isChoice;
  $("choiceArea").replaceChildren();
  if(isChoice){
    shuffle([v.past[0],...v.wrong]).forEach(option=>{
      const b=document.createElement("button");b.type="button";b.className="choice-btn";b.textContent=option;
      b.onclick=()=>check(option,b);$("choiceArea").append(b);
    });
  } else {
    $("answerInput").focus({preventScroll:true});
  }
}
function normalise(s){return String(s).trim().toLowerCase().replace(/\s+/g," ").replace(/[.!?]+$/,"")}
function hint(){
  if(state.locked)return;
  state.missed.add(state.i);
  const v=current();
  const answer=v.past[0];
  const msg=state.attempts>=2||$("hintButton").dataset.used==="true"
    ?"Try again: "+answer
    :"Hint: "+answer.split(" ").map(w=>w.charAt(0)+"…").join(" ");
  $("feedback").textContent=msg;
  $("hintButton").dataset.used="true";
  if(state.mode==="type")$("answerInput").focus({preventScroll:true});
}
function check(raw,btn){
  if(state.locked)return;
  const value=normalise(raw),v=current();
  if(!value){$("feedback").textContent="Enter a verb first.";return;}
  if(v.past.includes(value)){
    correct(value);
  }else{
    state.attempts++;state.missed.add(state.i);state.distance=Math.max(15,state.distance-14);
    $("feedback").textContent=state.attempts===1?"Not quite. The monster is getting closer. Try again!":"Try again! Use the Past Simple form.";
    if(btn){btn.classList.add("disabled-choice");btn.disabled=true;}
    else {$("answerInput").classList.add("invalid");$("answerInput").select();}
    const card=$("challenge");card.classList.remove("shake");void card.offsetWidth;card.classList.add("shake");
    updateHUD();
  }
}
function renderSentence(container,sentence,answer){
  container.replaceChildren();
  const parts=sentence.split("**");
  parts.forEach((part,i)=>{
    if(i%2){const strong=document.createElement("strong");strong.textContent=answer||part;container.append(strong);}
    else container.append(document.createTextNode(part));
  });
}
function correct(answer){
  const v=current();state.locked=true;state.coins+=state.missed.has(state.i)?1:2;state.distance=Math.min(100,state.distance+19);
  $("answerArea").hidden=true;$("successArea").hidden=false;$("verbPair").textContent=v.base+" → "+answer;
  renderSentence($("resultSentence"),v.sentence,answer);
  $("scene").classList.add("revealed");
  const art=$("actionArt");tile(art,v.sheet,v.tile);art.style.aspectRatio=v.sheet===5?"4/3":"1 / 1";art.setAttribute("aria-label",v.sentence.replaceAll("**",""));
  $("revealCard").hidden=false;$("flash").hidden=false;
  if(v.base==="say"||v.base==="tell"){const bubble=document.createElement("span");bubble.className="speech-bubble";bubble.textContent=v.base==="say"?"Hello!":"Open sesame!";art.replaceChildren(bubble);}else art.replaceChildren();
  $("nextButton").textContent=state.i===state.queue.length-1?"Finish adventure":"Next verb";
  $("nextButton").focus({preventScroll:true});
  updateHUD();
}
function next(){
  if(!state.locked)return;
  $("hintButton").dataset.used="false";
  state.i++;
  if(state.i>=state.queue.length)finish();else loadVerb();
}
function finish(){
  const total=state.queue.length,clean=total-state.missed.size,missed=Array.from(state.missed).map(i=>state.queue[i]);
  if(!state.review&&!completed.includes(state.world)){completed.push(state.world);save("monster-completed",completed);}
  clone("results-template");
  $("homeButton").hidden=false;
  tile($("finishArt"),5,1);
  $("finishTitle").textContent=state.review?"Great practice!":"You escaped!";
  $("finishMessage").textContent="You completed all "+total+" verbs in "+WORLDS[state.world].name+".";
  $("finalScore").textContent=clean+"/"+total;
  $("finalCoins").textContent=state.coins;
  if(missed.length){
    $("reviewArea").hidden=false;
    for(const v of missed){const tag=document.createElement("span");tag.textContent=v.base+" — "+v.past.join(" / ");$("reviewList").append(tag);}
    $("reviewBtn").onclick=()=>start(state.world,missed);
  }
  $("playAgain").onclick=()=>start(state.world);
  $("backMap").onclick=showHome;
}
showHome();
