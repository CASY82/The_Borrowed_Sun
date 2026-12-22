/* ===== 2탄 · 새벽 스킬 고유 연출에 맞춘 효과음 80종 (q23 궁극기 12 · q24 기본 17 · q25 각성 51) =====
   p9zd 소리 설계와 같은 Web Audio 합성 레시피([시작Hz, 끝Hz, 길이, 파형|'noise', 볼륨, 지연, Q]).
   연출의 박자(날아가 맞는 순간, 기둥이 내리꽂히는 순간, 0.5초 틱, 끝나는 폭발)에 맞춰 소리를 놓는다.
   - 1초 안의 소리는 레시피 지연으로 한 번에, 그 뒤 소리는 later()로 그 순간에 낸다(일시정지·맵 이동을 따른다, 목소리 상한 48을 오래 붙잡지 않게).
   - 이 스킬들에는 공용 스킬음(p9zd skillRecipe)을 내지 않고 이 소리만 낸다. 2탄 기본 스킬은 원래 소리가 없었다. */
(function(){
const N=(f0,f1,d,w,v,dl,q)=>[f0,f1,d,w,v,dl||0,q];
const at=(t,r)=>r.map(n=>{const o=n.slice();o[5]=(o[5]||0)+t;return o;});
const pitch=(r,k)=>r.map(n=>[n[0]*k,n[1]*k,...n.slice(2)]);
const vol=(r,k)=>r.map(n=>{const o=n.slice();o[4]*=k;return o;});

/* ---------- 빌드 모양마다 음색(q25 TH 와 같은 9가지) ---------- */
const TV={
 d1b0:{go:[N(900,300,.14,'noise',.07,0,1.2)],hit:[N(1400,250,.28,'noise',.1,0,.9),N(170,60,.18,'triangle',.1)],tick:[N(1200,500,.12,'noise',.05,0,1)]},/* 숯: 화륵·톡톡 튀는 불티 */
 d1b1:{go:[N(2600,3200,.06,'sine',.05),N(3000,3600,.05,'sine',.04,.05)],hit:[N(2000,500,.1,'square',.04),N(5000,2000,.07,'noise',.04,0,4),N(2800,3400,.08,'sine',.04,.03)],tick:[N(2900,3400,.05,'sine',.035)]},/* 반딧불: 찌릿한 짹 */
 d1b2:{go:[N(600,1400,.2,'noise',.07,0,3)],hit:[N(2600,3400,.16,'sine',.05),N(3200,2200,.16,'noise',.05,.02,9),N(300,180,.18,'sine',.05)],tick:[N(2400,2800,.08,'triangle',.035)]},/* 소금 물살: 쏴 · 쨍 */
 d2b0:{go:[N(880,1760,.12,'sine',.05)],hit:[N(880,880,.22,'sine',.05),N(1320,1320,.22,'sine',.04,.02),N(3520,3520,.12,'triangle',.03,.04)],tick:[N(1760,1760,.08,'sine',.035)]},/* 렌즈: 유리 울림 */
 d2b1:{go:[N(500,200,.12,'noise',.06,0,1.5)],hit:[N(300,90,.26,'noise',.1,0,1.3),N(200,80,.2,'sine',.08)],tick:[N(260,120,.14,'noise',.05,0,1.4)]},/* 먹: 철퍽 */
 d2b2:{go:[N(400,2400,.22,'noise',.08,0,5)],hit:[N(2400,600,.26,'noise',.08,0,4),N(140,90,.2,'triangle',.06)],tick:[N(800,1800,.14,'noise',.04,0,5)]},/* 뼈배 바람: 휘익 */
 d3b0:{go:[N(523,784,.14,'sine',.05)],hit:[N(523,523,.3,'sine',.06),N(659,659,.3,'sine',.05,.04),N(784,784,.34,'sine',.05,.08),N(1400,300,.2,'noise',.05,0,1)],tick:[N(784,784,.12,'sine',.035)]},/* 작은 해: 따뜻한 화음 */
 d3b1:{go:[N(1046,1040,.08,'triangle',.06),N(1500,1500,.02,'square',.03,.04)],hit:[N(1500,1500,.03,'square',.05),N(1300,1300,.03,'square',.05,.05),N(784,780,.18,'triangle',.06,.02)],tick:[N(1200,1200,.03,'square',.035)]},/* 매듭 실: 퉁 · 딸깍 */
 d3b2:{go:[N(200,400,.16,'sine',.05),N(120,90,.2,'sawtooth',.035)],hit:[N(130,92,.3,'sawtooth',.05),N(400,200,.2,'noise',.05,0,2),N(260,180,.22,'sine',.03,.18)],tick:[N(220,180,.14,'sine',.035),N(220,180,.12,'sine',.018,.16)]}};/* 에코: 웅 — 그리고 뒤늦은 메아리 */

/* ---------- q25 빌드 스킬: 판정 모양마다 박자 ---------- */
function shapeCue(v){const th=TV[v.th],d=v.d||{},E=[];const add=(t,r)=>E.push([t,r]);
  switch(v.f){
   case 'proj':add(0,th.go);add(0.22,th.hit);if(/_act2$/.test(v.sid))add(0,[N(3000,1200,.18,'noise',.05,0,6)]);if(d.pull)add(0.3,[N(700,1100,.16,'triangle',.05)]);break;
   case 'nova':add(0,th.go);add(0.05,pitch(th.hit,.9));add(0,[N(300,900,.3,'sine',.05)]);if(v.combo){add(0.15,pitch(th.hit,.75));add(0,[N(90,45,.45,'triangle',.1),N(600,120,.4,'noise',.06,0,1)]);}break;
   case 'pillar':add(0,[N(200,60,.32,'triangle',.12),N(1500,300,.3,'noise',.06,.02,1)]);add(0.05,th.hit);for(let i=1;i<4;i++)add(0.12*i,vol(th.tick,.7));break;
   case 'chain':{const n=Math.max(1,Math.min(v.tg.length,(d.n||4)+2));add(0,th.go);for(let i=0;i<n;i++)add(i*0.07+0.06,pitch(th.tick,1+i*0.06));add(n*0.07+0.05,vol(th.hit,.6));break;}
   case 'summon':{const tick=d.tick||0.5,n=Math.round((d.dur||6)/tick);add(0,th.go);add(0,[N(440,440,.12,'sine',.04),N(554,554,.12,'sine',.04,.08),N(659,659,.14,'sine',.04,.16)]);for(let i=0;i<n;i++)add(i*tick+0.2,vol(th.tick,.8));break;}
   case 'fan':{const n=d.n||5;for(let i=0;i<n;i++)add(i*0.03,pitch(th.go,.9+i*0.05));add(0.2,vol(th.hit,.7));break;}
   case 'field':{const tick=d.tick||0.5,n=Math.round((d.dur||5)/tick);add(0,th.go);add(0,[N(200,400,.4,'triangle',.05)]);if(d.pull)add(0,[N(300,1200,.6,'noise',.05,0,4)]);for(let i=0;i<n;i++)add(i*tick+0.15,vol(th.tick,i%2?.6:.85));break;}
   case 'rain':{const n=d.n||8,dur=d.dur||1.2;let a=(v.seed>>>0)||1;const r=()=>{a=(a*1103515245+12345)>>>0;return a/4294967296;};for(let i=0;i<n;i++){const t0=r()*dur;add(t0,vol(th.go,.6));add(t0+0.25,vol(th.hit,.55));}break;}
   case 'nearest':add(0,th.go);add(0,[N(400,900,.2,'sine',.04)]);add(0.22,th.hit);add(0.22,[N(150,60,.2,'triangle',.08)]);break;
   case 'multi':{const n=Math.max(1,Math.min(v.tg.length,d.n||6));add(0,th.go);for(let i=0;i<n;i++)add(0.15+i*0.06,vol(th.hit,.55));break;}}
  return E;}

/* ---------- q25 방어 6종 · 지속 시간 동안 1초 맥박(파동 있는 것은 피해 틱과 맞춤) ---------- */
const AURA_S={
 d1d_in:{on:[N(1400,250,.3,'noise',.06,0,.9),N(330,660,.4,'sine',.05),N(495,990,.4,'sine',.03,.05)],pulse:[N(330,330,.25,'sine',.025)]},
 d1d_open:{on:[N(1400,250,.4,'noise',.08,0,.8),N(220,440,.5,'sine',.06),N(110,110,.4,'triangle',.05)],pulse:[N(900,300,.18,'noise',.05,0,1),N(220,200,.2,'triangle',.04)]},
 d2d_board:{on:[N(140,90,.4,'triangle',.08),N(600,1200,.4,'noise',.05,0,3),N(700,700,.05,'square',.03,.1),N(600,600,.05,'square',.03,.2)],pulse:[N(500,900,.3,'noise',.025,0,3)]},
 d2d_lens:{on:[N(880,880,.5,'sine',.06),N(1320,1320,.5,'sine',.04,.03),N(3520,3520,.2,'triangle',.03,.05)],pulse:[N(1760,1760,.14,'sine',.035),N(2640,2640,.1,'sine',.02,.02)]},
 d3d_cross:{on:[N(600,1400,.4,'noise',.07,0,3),N(392,523,.4,'sine',.05),N(523,659,.4,'sine',.04,.08)],pulse:[N(500,1000,.3,'noise',.025,0,3)]},
 d3d_never:{on:[N(523,523,.5,'sine',.06),N(659,659,.5,'sine',.05,.05),N(784,784,.55,'sine',.05,.1),N(1046,1046,.5,'sine',.03,.15)],pulse:[N(784,784,.2,'sine',.035),N(1046,1046,.18,'sine',.02,.02)]}};
function auraCue(v){const a=AURA_S[v.sid],E=[[0,a.on]];const n=Math.floor((v.d.dur||6));for(let i=1;i<=n;i++)E.push([i,a.pulse]);E.push([v.T-0.35,[N(660,330,.3,'sine',.03)]]);return E;}

/* ---------- 손으로 짠 것: 궁극기 12 · 기본 17 · 동료 줄기 9 (연출 박자 그대로) ---------- */
const swell=(f,v,d)=>[N(f,f*2,d||.5,'sine',v||.05),N(f*1.5,f*3,d||.5,'sine',(v||.05)*.6,.04)];
const boom=(v)=>[N(70,35,.6,'sawtooth',.08*(v||1)),N(800,100,.6,'noise',.09*(v||1),0,.7)];
const chord=(fs,v,d,dl)=>fs.map((f,i)=>N(f,f,d||.4,'sine',v||.05,(dl||0)+i*.05));
const HAND={
 /* 궁극기 (q23) */
 ring:v=>{const E=[[0,[N(900,300,.2,'noise',.06,0,1.2)]],[0.3,[N(1400,250,.4,'noise',.1,0,.8),N(160,60,.3,'triangle',.1)]]];for(let t=0.5;t<5.2;t+=0.5)E.push([t,[N(1200,400,.16,'noise',.06,0,1),N(180,120,.12,'triangle',.04)]]);E.push([5,[N(600,120,.4,'noise',.05,0,1)]]);return E;},
 firefly:v=>{const E=[[0,[N(200,150,.6,'sine',.04),N(2600,3200,.1,'sine',.04)]]];for(let i=0;i<12;i++)E.push([0.2+i*0.16,[N(3200,1800,.3,'sine',.035)]],[0.55+i*0.16,[N(2000,500,.1,'square',.04),N(5000,2000,.07,'noise',.04,0,4)]]);return E;},
 iceSea:v=>[[0,[N(600,1400,.3,'noise',.08,0,3),N(2600,3400,.3,'sine',.06),N(90,45,.4,'triangle',.08)]],[0.12,chord([2093,2637,3136],.03,.25)],[0.3,[N(3200,2200,.4,'noise',.06,0,9),N(1650,1650,.3,'triangle',.04)]],[2.3,[N(3000,1500,.3,'noise',.05,0,8),N(2400,1200,.2,'triangle',.04)]]],
 lens:v=>{const E=[[0,[N(1200,600,.4,'sine',.04)]],[0.4,[N(880,1760,.2,'sine',.06)]],[0.5,boom(.8).concat(chord([880,1320,1760],.05,.5))]];for(let i=0;i<12;i++)E.push([0.75+i*0.5,[N(1760,1760,.1,'sine',i%2?.025:.04),N(2640,2640,.08,'triangle',.02)]]);return E;},
 ledger:v=>{const E=[[0,[N(200,120,.3,'noise',.06,0,1),N(300,600,.2,'noise',.05,.1,2)]],[0.1,[N(1800,900,.12,'noise',.05,0,4),N(1600,800,.12,'noise',.04,.1,4)]]];for(let i=0;i<8;i++)E.push([0.45+i*0.07,[N(300,90,.25,'noise',.07,0,1.3),N(200,80,.18,'sine',.05)]]);return E;},
 boatWind:v=>[[0,[N(400,2400,.9,'noise',.09,0,5),N(300,1800,.9,'noise',.06,.3,6)]],[0.2,[N(110,70,.6,'triangle',.08),N(900,900,.05,'square',.03,.3),N(780,780,.05,'square',.03,.5)]],[0.8,[N(2400,500,.8,'noise',.07,0,4)]],[1.5,[N(1200,300,.5,'noise',.05,0,4)]]],
 spring:v=>[[0,[N(392,784,.6,'sine',.05),N(523,1046,.6,'sine',.03,.1)]],[0.7,boom(1).concat(chord([523,659,784,1046],.06,.8))],[1.0,[N(1600,2600,.6,'noise',.03,0,6),N(2093,2093,.2,'sine',.025,.2),N(2637,2637,.2,'sine',.02,.35)]]],
 knot:v=>{const E=[[0,[N(1046,1040,.1,'triangle',.06)]]];for(let i=0;i<8;i++)E.push([i*0.04,[N(1500+i*60,1480+i*60,.05,'square',.025)]]);E.push([0.45,[N(784,780,.3,'triangle',.08),N(1500,1500,.03,'square',.06),N(1300,1300,.03,'square',.06,.05),N(90,50,.25,'triangle',.07)]]);E.push([1.9,[N(1046,700,.4,'triangle',.05),N(600,300,.3,'noise',.03,0,3)]]);return E;},
 syllable:v=>[[0,[N(120,90,.5,'sawtooth',.05),N(130,92,.5,'sawtooth',.04,.01)]],[0.05,[N(330,330,.3,'sine',.07),N(330,330,.25,'sine',.03,.25)]],[0.6,[N(262,262,.35,'sine',.08),N(262,262,.3,'sine',.035,.28),N(1200,200,.5,'noise',.08,0,1.5),N(80,40,.4,'triangle',.08)]],[0.8,[N(1400,1400,.06,'sine',.03)]]],
 lamps:v=>{const E=[[0,[N(660,1320,.22,'sine',.05)]]];[0.15,0.3,0.45].forEach((t,i)=>E.push([t,[N(880+i*220,880+i*220,.3,'sine',.05),N(1400,600,.1,'noise',.03,0,3)]]));const n=Math.floor(v.T-0.3);for(let i=1;i<n;i++)E.push([i+0.5,[N(660,660,.2,'sine',.02)]]);return E;},
 ropes:v=>{const E=[[0,[N(70,70,.3,'sawtooth',.05),N(700,1100,.3,'triangle',.05)]],[0.1,[N(1000,1000,.05,'square',.04),N(1250,1250,.05,'square',.04,.1),N(1500,1500,.05,'square',.04,.2)]]];const n=Math.floor(v.T-0.3);for(let i=1;i<n;i++)E.push([i,[N(523,659,.2,'sine',.02),N(150,150,.15,'triangle',.02)]]);return E;},
 bloom:v=>{const end=v.T-0.8,E=[[0,swell(392,.05,.6).concat([N(1600,2400,.5,'noise',.03,0,6)])]];for(let t=1;t<end;t+=1)E.push([t,[N(784+(t%3)*130,784+(t%3)*130,.2,'sine',.022)]]);for(let i=0;i<3;i++)E.push([end-1.2+i*0.4,[N(1046,1046,.1,'sine',.03+i*.01)]]);E.push([end,boom(1).concat(chord([523,659,784,1046,1318],.06,.9))]);return E;},
 /* 기본 (q24) */
 palm:v=>[[0,[N(1046,2093,.12,'sine',.07),N(2600,1400,.12,'noise',.04,0,4)]],[0.1,[N(2093,2637,.18,'sine',.03)]]],
 push:v=>[0,0.14].map((t,i)=>[t,[N(240-i*30,80,.14,'triangle',.12),N(1300,300,.1,'noise',.07,0,1.2),N(660+i*220,440,.1,'sine',.04)]]),
 dayray:v=>[[0,[N(1760,1760,.06,'sine',.03)]],[0.05,[N(700,2400,.25,'noise',.06,0,4),N(440,880,.25,'sine',.06)]],[0.25,[N(900,2800,.3,'noise',.07,0,3),N(587,1174,.3,'sine',.06),N(120,60,.2,'triangle',.08)]]],
 sunrise:v=>{const E=[[0,[N(130,196,.6,'triangle',.07),N(262,392,.7,'sine',.05)]]];for(let i=1;i<=8;i++)E.push([i*0.25,[N(330+i*42,340+i*42,.14,'sine',.035),N(900,400,.08,'noise',.025,0,1)]]);E.push([2.15,boom(1).concat(chord([523,659,784,1046],.06,.7))]);return E;},
 veil:v=>[[0,[N(700,1400,.25,'noise',.04,0,5),N(523,784,.3,'sine',.05)]],[0.33,[N(1568,1568,.35,'sine',.05),N(2349,2349,.3,'sine',.03),N(1200,1200,.03,'square',.03)]]],
 fadeout:v=>[[0,[N(2400,500,.4,'noise',.06,0,3),N(880,440,.4,'sine',.04)]],[Math.max(0.3,v.T-0.35),[N(440,880,.25,'sine',.03)]]],
 refill:v=>{const E=[[0,[N(262,523,.5,'sine',.07),N(330,659,.5,'sine',.04,.05),N(500,1100,.45,'noise',.03,0,6)]],[0.5,[N(784,1046,.3,'sine',.05)]]];for(let i=1;i<=5;i++)E.push([i,[N(660+i*60,880+i*60,.14,'sine',.025)]]);return E;},
 noshade:v=>{const E=[[0,[N(392,392,.7,'sine',.06),N(587,587,.7,'sine',.05,.06),N(784,784,.8,'sine',.05,.12),N(3000,5000,.4,'noise',.02,0,7)]]];for(let i=2;i<v.T-0.5;i+=2)E.push([i,[N(1174,1174,.2,'sine',.018)]]);E.push([v.T-0.4,[N(784,392,.35,'sine',.035)]]);return E;},
 give:v=>[[0,[N(660,1320,.22,'sine',.08),N(990,1980,.2,'sine',.04,.03)]],[0.3,[N(1320,1760,.18,'sine',.06),N(1760,1760,.12,'triangle',.03,.04)]]],
 pull:v=>[[0,[N(500,1400,.16,'noise',.06,0,3)]],[0.12,[N(1400,500,.2,'noise',.06,0,3),N(300,160,.15,'triangle',.08)]],[0.18,[N(1500,1500,.03,'square',.04),N(1300,1300,.03,'square',.04,.05)]]],
 chain:v=>{const E=[[0,[N(660,1320,.16,'sine',.06)]]];v.got.forEach((m,i)=>E.push([i*0.15+0.1,[N(1000+i*250,1000+i*250,.06,'square',.035),N(1320+i*220,1760+i*220,.18,'sine',.05)]]));return E;},
 lend:v=>[[0,[N(500,700,.2,'noise',.03,0,3)]],[0.25,[N(1200,1200,.04,'square',.04),N(700,500,.12,'triangle',.08),N(1760,2200,.2,'sine',.05,.02)]],[0.4,[N(523,659,.4,'sine',.04)]]],
 again:v=>{const E=[[0,[N(523,1046,.3,'sine',.07),N(659,1318,.3,'sine',.05,.06),N(784,1568,.35,'sine',.05,.12)]]];const n=Math.floor(v.T-0.3);for(let i=1;i<n;i++)E.push([i,[N(1568,1568,.05,'sine',.018)]]);E.push([v.T-0.4,[N(1046,523,.3,'sine',.04)]]);return E;},
 share:v=>[[0,[N(440,660,.3,'sine',.05)]],[0.3,[N(880,880,.4,'sine',.06),N(1320,1320,.35,'sine',.03),N(1760,1760,.3,'sine',.02)]],[0.55,[N(2200,2600,.12,'triangle',.03)]]],
 lens:v=>[[0,[N(1200,2400,.2,'sine',.03),N(3520,3520,.1,'triangle',.04)]],[0.22,[N(880,1760,.15,'sine',.06),N(3000,1500,.2,'noise',.04,0,6)]],[0.32,chord([1320,1760],.04,.3)]],
 thread:v=>{const E=[[0,[N(1046,1040,.1,'triangle',.06),N(600,1200,.2,'noise',.03,0,4)]]];for(let i=0;i<Math.max(3,v.tg.length);i++)E.push([0.12+i*0.03,[N(1300+i*90,1300+i*90,.04,'square',.03)]]);E.push([0.4,[N(784,780,.2,'triangle',.06)]]);return E;},
 circle:v=>[0,0.3,0.6].map((t,i)=>[t,[N(300+i*80,900+i*200,.35,'sine',.06),N(150-i*20,80,.2,'triangle',.06+i*.015),N(800,200,.25,'noise',.03,0,1.5)]]),
 /* 동료 줄기 (q25 DMF) */
 dm1_call:v=>[[0,[N(523,784,.15,'triangle',.06),N(784,1046,.15,'triangle',.05,.1)]],[0.15,[N(400,1600,.3,'noise',.04,0,4)]]],
 dm1_strike:v=>{const E=[[0,[N(660,1320,.1,'sine',.04)]]];liveMates().forEach((m,i)=>E.push([i*0.08+0.12,[N(420,160,.12,'triangle',.08),N(1800,600,.07,'noise',.04,0,3)]]));E.push([0.15,[N(120,60,.2,'triangle',.08)]]);return E;},
 dm1_guard:v=>[[0,[N(880,880,.4,'sine',.06),N(1320,1320,.35,'sine',.03,.03),N(700,700,.05,'square',.03)]],[0.3,[N(523,659,.3,'sine',.04),N(659,784,.3,'sine',.03,.1)]],[2,[N(880,440,.25,'sine',.025)]]],
 dm2_call:v=>[0,0.35,0.7].map((t,i)=>[t,[N(1760,1760,.25,'sine',.05),N(2640,2640,.15,'triangle',.025),N(880,880,.2,'sine',.03)]]),
 dm2_strike:v=>{const E=[[0,[N(1800,900,.12,'noise',.04,0,4)]]];liveMates().forEach((m,i)=>E.push([i*0.1+0.28,[N(300,90,.18,'noise',.06,0,1.3)]]));E.push([0.4,[N(900,900,.03,'square',.04),N(1100,1100,.03,'square',.04,.06),N(1300,1300,.03,'square',.04,.12)]]);return E;},
 dm2_guard:v=>[[0,[N(400,1800,.5,'noise',.06,0,5),N(110,70,.4,'triangle',.07)]],[0.4,[N(160,90,.2,'triangle',.08),N(900,900,.05,'square',.03,.05)]]],
 dm3_call:v=>{const E=[];liveMates().forEach((m,i)=>E.push([i*0.1,[N(600,1400,.3,'noise',.05,0,3),N(523,784,.3,'sine',.04,.1)]]));if(!E.length)E.push([0,[N(523,784,.3,'sine',.04)]]);return E;},
 dm3_strike:v=>[[0,[N(523,784,.2,'sine',.05)]],[0.2,[N(1400,250,.3,'noise',.08,0,.9),N(150,60,.25,'triangle',.1)].concat(chord([523,659,784],.04,.35))]],
 dm3_guard:v=>{const E=[[0,[N(330,330,.6,'sine',.05),N(220,220,.6,'triangle',.04),N(440,440,.5,'sine',.03,.1)]]];for(let i=1;i<6;i++)E.push([i,[N(330,330,.3,'sine',.02)]]);E.push([6,[N(440,220,.4,'sine',.03)]]);return E;}};
const liveMates=()=>(typeof mates!=='undefined'?mates:[]).filter(m=>!m.down);

function cueOf(v){if(v.k==='ufx2'||v.k==='sfx2')return HAND[v.fx]?HAND[v.fx](v):null;
  if(v.k==='afx2'){if(v.kind==='shape')return shapeCue(v);if(v.kind==='aura')return auraCue(v);if(v.kind==='dm')return HAND[v.sid]?HAND[v.sid](v):null;}return null;}
function play(v,key){const E=cueOf(v);if(!E||!E.length)return 0;let now=[],n=0;const map=M&&M.id;
  for(const [t,r] of E){if(t<1)now=now.concat(at(t,r));else later(t,()=>{if(M&&M.id===map)GameAudio.playRecipe(key+'@'+t.toFixed(2),r,.02);});n+=r.length;}
  if(now.length)GameAudio.playRecipe(key,now,.05);return n;}
const OWN=new Set(['afx2','ufx2','sfx2']);
/* 공용 스킬음 대신: 이 스킬들은 GameAudio.play('light') 를 건너뛴다 */
let G2_OWN_SND=false;
const _gp=GameAudio.play;GameAudio.play=function(name){if(G2_OWN_SND&&(name==='light'||name==='chain'))return;return _gp.apply(this,arguments);};
const _u=useSkill;useSkill=function(slot){const ch=A(),sid=ch&&ch.keys[slot],g2=typeof g2On==='function'&&g2On()&&(!S.g2.pov||S.g2.pov==='dawn')&&sid&&ch===C.seon,old=g2?new Set(vfx):null;
  G2_OWN_SND=!!(g2&&G2_SND_IDS.has(sid));let r;try{r=_u.apply(this,arguments);}finally{G2_OWN_SND=false;}
  if(old)for(const v of vfx)if(!old.has(v)&&OWN.has(v.k))play(v,'g2s_'+sid);return r;};
const G2_SND_IDS=new Set([].concat(window.G2_ULT_FX_IDS||[],window.G2_SKILL_FX_IDS||[],window.G2_AW_FX_IDS||[]));
window.G2_FX_SND={cueOf,play,ids:G2_SND_IDS};
})();
