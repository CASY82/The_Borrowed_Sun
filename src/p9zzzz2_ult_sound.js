/* ===== 1탄 각성 궁극기 18종 맞춤 효과음 (p9zzzz_ult_fx 연출 박자에 맞춤) =====
   p9zd 소리 설계와 같은 Web Audio 합성 레시피([시작Hz, 끝Hz, 길이, 파형|'noise', 볼륨, 지연, Q]). 외부 음원 없음.
   연출(vfx k:'ufx')이 뜬 시전에만 소리를 내고, 그 시전에는 공용 스킬음(p9zd skillRecipe 'light'·'chain')을 내지 않는다.
   1초 안의 소리는 레시피 지연으로 한 번에, 그 뒤는 later()로 그 순간에 낸다(맵을 옮기면 멈춘다). 1탄 전용. */
(function(){
const N=(f0,f1,d,w,v,dl,q)=>[f0,f1,d,w,v,dl||0,q];
const at=(t,r)=>r.map(n=>{const o=n.slice();o[5]=(o[5]||0)+t;return o;});
const chord=(fs,v,d,dl)=>fs.map((f,i)=>N(f,f,d||.4,'sine',v||.05,(dl||0)+i*.05));
const boom=k=>[N(70,35,.6,'sawtooth',.08*(k||1)),N(800,100,.6,'noise',.09*(k||1),0,.7)];
const zap=(f,v)=>[N(f,f*.25,.12,'square',v||.04),N(5000,2000,.08,'noise',(v||.04),0,4)];
const CUE={
 /* ---- 세온 ---- */
 rings:()=>{const E=[[0,[N(660,1320,.2,'sine',.06)]]];for(let i=0;i<10;i++)E.push([i*0.085,zap(1800+i*90,.035).concat([N(1320+i*60,1320+i*60,.08,'sine',.025)])]);return E;},           /* 빛 고리가 적마다 튀는 사슬 번개 */
 pillar:()=>[[0,[N(200,60,.35,'triangle',.12),N(1400,250,.5,'noise',.1,0,.8)]],[0.12,[N(300,700,.6,'sawtooth',.03),N(1200,400,.8,'noise',.06,.1,1)]],[0.8,[N(900,200,.4,'noise',.05,0,1)]]],  /* 불기둥 솟음 · 타오름 */
 winter:()=>{const E=[[0,[N(2600,3400,.3,'sine',.05),N(800,3000,.6,'noise',.06,0,6)]]];for(let i=0;i<16;i+=2)E.push([0.12+i*0.035,[N(2400+i*80,1800+i*60,.1,'triangle',.04)]]);E.push([0.8,[N(3200,2000,.6,'noise',.04,0,9)]]);return E;}, /* 얼음 가시가 줄지어 쨍쨍 */
 noon:()=>[[0,[N(220,880,1,'sine',.05),N(330,1320,1,'sine',.03,.05),N(400,3000,1,'noise',.03,0,4)]],[1,boom(1.2).concat(chord([523,659,784,1046],.07,.9))],[1.4,[N(1046,1046,.6,'sine',.03)]]],  /* 모였다가 한낮이 터짐 */
 tide:()=>[[0,[N(140,90,.4,'triangle',.1),N(300,1400,.9,'noise',.1,0,2)]],[0.5,[N(1400,500,1,'noise',.09,0,2),N(200,120,.6,'sine',.06)]],[1.3,[N(900,300,.6,'noise',.06,0,3)]]],              /* 밀물이 화면을 쓸고 감 */
 storm:()=>{const E=[[0,[N(400,2400,1.6,'noise',.07,0,5),N(80,60,1.6,'sawtooth',.03)]]];for(let k=0;k<6;k++)E.push([k/3,[N(3000,800,.15,'noise',.05,0,3),N(1600,400,.1,'square',.025)]]);return E;},  /* 폭풍 바람 · 번쩍임마다 */
 again:()=>{const E=[[0,[N(523,523,.5,'sine',.05),N(659,659,.5,'sine',.04,.05),N(784,784,.5,'sine',.04,.1)]]];for(let t=1;t<6;t++)E.push([t,[N(784+t*40,784+t*40,.18,'sine',.025),N(1046,1046,.12,'sine',.015,.05)]]);E.push([6,boom(1.3).concat(chord([523,659,784,1046,1318],.07,1))]);return E;},/* 6초 셈 후 해가 다시 뜸 */
 meteor:()=>{const E=[[0,[N(200,150,.8,'sine',.03)]]];for(let i=0;i<20;i++){E.push([0.15+i*0.14,[N(3000,1200,.3,'noise',.035,0,6)]]);E.push([0.47+i*0.14,[N(160,60,.2,'triangle',.07),N(1400,300,.18,'noise',.05,0,1)]]);}return E;},/* 별똥 20개: 슉 · 쿵 */
 hands:()=>[[0,[N(120,90,.6,'sawtooth',.05),N(130,92,.6,'sawtooth',.04,.01)]],[0.05,[N(200,500,.3,'noise',.04,0,2)]],[0.45,[N(600,150,.5,'noise',.06,0,1.5),N(260,120,.4,'sine',.05)]],[1.1,[N(90,40,.35,'triangle',.1),N(500,100,.3,'noise',.07,0,1)]]], /* 그림자 손이 솟아 끌어당겨 내리침 */
 /* ---- 브란 ---- */
 slam:()=>{const E=[];for(let k=0;k<3;k++){E.push([k*0.35,[N(1200,1200,.03,'square',.035),N(1000,1000,.03,'square',.03,.05)]]);E.push([k*0.35+0.14,[N(90,40,.3,'triangle',.14),N(500,100,.22,'noise',.1,0,1)]]);}return E;},  /* 쇠 인장 셋이 사슬 소리와 함께 쾅쾅쾅 */
 seals:()=>{const E=[];for(let i=0;i<12;i++){E.push([0.05+i*0.16,[N(900,600,.08,'square',.025)]]);E.push([0.25+i*0.16,[N(200,90,.14,'triangle',.08),N(1200,400,.1,'noise',.04,0,1.5)]]);}return E;},  /* 붉은 인장 비: 찍 · 탁 */
 ledger:()=>[[0,[N(1800,900,.2,'noise',.04,0,4),N(300,200,.3,'sine',.03)]],[0.35,[N(70,35,.5,'triangle',.16),N(600,90,.45,'noise',.12,0,1),N(2000,800,.3,'noise',.04,.05,5)]],[0.5,[N(2400,1600,.4,'noise',.03,0,6)]]], /* 큰 장부가 떨어져 쾅 · 종이 흩날림 */
 ink:()=>{const E=[[0,[N(200,1200,.35,'noise',.08,0,1.5)]]];for(let i=0;i<16;i+=2)E.push([0.08+i*0.045,[N(320,90,.22,'noise',.07,0,1.3),N(180,80,.14,'sine',.05)]]);return E;},  /* 먹물 파도 · 얼룩이 철퍽 */
 furnace:()=>{const E=[[0,[N(1400,250,.5,'noise',.1,0,.8),N(110,90,.6,'sawtooth',.05)]]];for(let t=0.5;t<6;t+=0.5)E.push([t,[N(900,300,.3,'noise',.06,0,1),N(100,80,.3,'sawtooth',.03)]]);return E;},  /* 용광로 6초: 0.5초마다 불꽃 박자 */
 forgive:()=>[[0,[N(1600,1600,.05,'square',.04),N(1400,1400,.05,'square',.035,.06),N(1200,900,.2,'triangle',.06,.1)]],[0.1,chord([523,659,784],.06,.8)],[0.3,[N(2000,800,.8,'noise',.04,0,5)]]],  /* 사슬이 풀리고 빚 문서가 흩어짐 */
 aira:()=>{const E=[[0,[N(200,180,1.2,'sine',.04),N(1600,2400,1.5,'noise',.04,0,7)]]];for(let i=0;i<10;i++)E.push([0.15+i*0.06,[N(2200+i*100,1700,.1,'triangle',.035)]]);E.push([0.15,[N(90,50,.3,'triangle',.08)]]);return E;},  /* 오로라 아래 얼음이 솟음 */
 thunder:()=>{const E=[[0,[N(60,45,1.2,'sawtooth',.05),N(200,150,1.2,'noise',.04,0,1)]]];for(let i=0;i<20;i++)E.push([0.15+i*0.14,[N(3000,600,.12,'noise',.06,0,2),N(80,40,.25,'triangle',.06,.02)]]);return E;},  /* 먹구름 · 벼락 20번 */
 names:()=>{const E=[[0,[N(1600,1600,.04,'square',.03),N(1300,1300,.04,'square',.03,.06),N(1000,1000,.04,'square',.03,.12),N(330,330,.6,'sine',.04)]]];for(let i=1;i<10;i++)E.push([+(i*0.8).toFixed(1),[N(880,880,.1,'sine',.03),N(1100,1100,.08,'square',.015)]]);E.push([8,boom(1.2).concat(chord([392,523,659],.07,.9))]);return E;}}; /* 세 사람의 이름: 0.8초마다 부름 · 끝에 셋이 함께 */
const ID=new Set(window.ULT_FX_IDS||[]);
function play(v,key){const f=CUE[v.fx];if(!f)return 0;const E=f(v);let now=[];const map=M&&M.id;
  for(const [t,r] of E){if(t<1)now=now.concat(at(t,r));else later(t,()=>{if(M&&M.id===map)GameAudio.playRecipe(key+'@'+t.toFixed(2),r,.02);});}
  if(now.length)GameAudio.playRecipe(key,now,.05);return E.length;}
let OWN=false;
const _gp=GameAudio.play;GameAudio.play=function(name){if(OWN&&(name==='light'||name==='chain'))return;return _gp.apply(this,arguments);};
const _u=useSkill;useSkill=function(slot){const ch=A(),sid=ch&&ch.keys[slot],mine=!!(sid&&ID.has(sid)),old=mine?new Set(vfx):null;OWN=mine;let r;try{r=_u.apply(this,arguments);}finally{OWN=false;}
  if(old)for(const v of vfx)if(!old.has(v)&&v.k==='ufx')play(v,'ult1_'+sid);return r;};
window.ULT_SND={cue:CUE,play};
})();
