/* ===== 소리 — 파일 없이 만들어 낸다 ===== */
let AC=null,MG=null,SG=null,NB=null;
function audioOn(){if(AC){if(AC.state==='suspended')AC.resume();return;}try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(_){return;}SG=AC.createGain();SG.gain.value=.5;SG.connect(AC.destination);MG=AC.createGain();MG.gain.value=.0;MG.connect(AC.destination);NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;musVol();}
function tone(f,t,ty,v,f2,dl){if(!AC)return;const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime+(dl||0);o.type=ty||'sine';o.frequency.setValueAtTime(f,n);if(f2)o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),n+t);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v||.2,n+.008);g.gain.exponentialRampToValueAtTime(.0006,n+t);o.connect(g);g.connect(SG);o.start(n);o.stop(n+t+.03);}
function noise(t,v,f,q,f2,dl){if(!AC)return;const s=AC.createBufferSource(),g=AC.createGain(),b=AC.createBiquadFilter(),n=AC.currentTime+(dl||0);s.buffer=NB;s.loop=true;b.type='bandpass';b.frequency.setValueAtTime(f||800,n);if(f2)b.frequency.exponentialRampToValueAtTime(f2,n+t);b.Q.value=q||.8;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v||.2,n+.006);g.gain.exponentialRampToValueAtTime(.0006,n+t);s.connect(b);b.connect(g);g.connect(SG);s.start(n,R()*.8);s.stop(n+t+.03);}
const SND={bow:()=>{noise(.05,.22,2400,2,900);tone(290,.09,'triangle',.16,150);},ice:()=>{tone(1870,.16,'triangle',.08,1240);tone(2490,.22,'sine',.05,0,.03);noise(.09,.14,4200,2,2400);},sizzle:()=>noise(.35,.2,3000,.6,1200),chain:()=>{for(let i=0;i<4;i++)tone(900+i*130,.05,'square',.05,0,i*.035);noise(.2,.14,2200,2);},star:()=>{[1046,1318,1568,2093].forEach((f,i)=>tone(f,.5,'sine',.07,0,i*.07));},hit:()=>{noise(.09,.5,420,.7,160);tone(150,.09,'triangle',.25,70);},swing:()=>noise(.12,.18,900,1,380),flick:()=>{noise(.07,.2,2600,2,1200);tone(720,.06,'triangle',.08,1100);},pop:()=>{noise(.08,.24,1500,1,500);},ash:()=>noise(.28,.22,1900,.5,500),fire:()=>noise(.4,.26,600,.5,240),blow:()=>noise(.2,.14,500,.6,300),boom:()=>{noise(.45,.6,260,.5,70);tone(85,.4,'sine',.5,34);},slam:()=>{noise(.3,.6,200,.6,70);tone(70,.32,'sine',.6,30);},stamp:()=>{tone(64,.2,'sine',.4,36);noise(.12,.2,260,.6);},roll:()=>noise(.8,.2,170,.7,110),jump:()=>noise(.2,.14,500,1,1300),
 cloth:()=>noise(.25,.2,1100,.6,600),warm:()=>{tone(392,.4,'sine',.12);tone(523,.5,'sine',.1,0,.09);noise(.4,.1,2300,.8,1500);},pat:()=>{for(let i=0;i<2;i++){noise(.07,.24,340,.8,200,i*.11);}},wood:()=>{tone(210,.08,'square',.08,130);noise(.07,.24,700,2);},call:()=>{tone(440,.5,'sine',.13);tone(587,.6,'sine',.1,0,.12);},wind:()=>noise(.45,.34,700,.5,1900),clay:()=>noise(.25,.24,380,.6),bone:()=>{tone(130,.4,'triangle',.25,90);noise(.1,.24,1100,2);},
 hurt:()=>{tone(170,.12,'sawtooth',.1,90);noise(.08,.24,500,.8);},block:()=>{tone(620,.1,'square',.07,420);noise(.06,.2,2300,3);},sleep:()=>noise(.35,.13,900,.4,250),sleepBig:()=>{noise(.7,.24,700,.4,130);tone(220,.6,'sine',.12,110);},gold:()=>{tone(1250,.07,'triangle',.1);tone(1680,.09,'triangle',.08,0,.05);},pick:()=>tone(620,.06,'triangle',.12,820),drop:()=>{tone(880,.12,'triangle',.12);tone(1175,.16,'triangle',.08,0,.06);},rune:()=>{tone(523,.3,'triangle',.13);tone(784,.4,'triangle',.11,0,.08);tone(1046,.5,'sine',.09,0,.17);},unique:()=>{[392,523,659,784,1046].forEach((f,i)=>tone(f,.6,'triangle',.13,0,i*.07));},
 equip:()=>{noise(.07,.2,1700,2);tone(330,.07,'triangle',.1,260);},drink:()=>{tone(300,.08,'sine',.16,500);tone(360,.08,'sine',.14,600,.09);},no:()=>tone(150,.12,'square',.06,120),step:()=>noise(.04,.03,600,.6),step2:()=>{tone(587,.12,'triangle',.12);tone(880,.18,'triangle',.1,0,.08);},quest:()=>{[523,659,784].forEach((f,i)=>tone(f,.4,'triangle',.13,0,i*.1));},level:()=>{[392,494,587,784,988].forEach((f,i)=>tone(f,.7,'triangle',.15,0,i*.09));},light:()=>{noise(.3,.18,1800,.7,900);tone(660,.3,'sine',.08);},chest:()=>{tone(190,.14,'square',.07,250);noise(.14,.2,900,1.5);},door:()=>noise(.5,.24,240,.6,140),boat:()=>noise(.8,.18,420,.4,800),bell:()=>{tone(523,1.3,'sine',.18);tone(1318,.9,'sine',.06);},knock:()=>{tone(230,.06,'square',.12,170);noise(.04,.2,700,2);},roar:()=>{tone(95,.6,'sawtooth',.14,52);noise(.6,.24,240,.5,110);},zap:()=>{tone(1300,.15,'sawtooth',.06,420);},kiln:()=>{noise(.7,.24,380,.5,850);tone(523,.5,'triangle',.1,0,.4);},fall:()=>{tone(294,.6,'triangle',.18,147);tone(220,.9,'sine',.14,110,.25);}};
const SLAST={};function snd(k){if(!AC||!S||!S.opt.snd||!SND[k])return;const n=performance.now();if(n-(SLAST[k]||0)<(k==='step'?170:55))return;SLAST[k]=n;SND[k]();}
function musVol(){if(MG)MG.gain.setTargetAtTime(S&&S.opt.mus?.16:0,AC.currentTime,.8);}
/* 배경: 다섯 음으로 천천히 이어지는 가락. 지역마다 으뜸음·빠르기·음색이 다르다 */
const MODES={major:[0,2,4,7,9],minor:[0,3,5,7,10],high:[0,2,5,7,9],dark:[0,1,5,7,8]};let MU={root:57,mode:'major',bpm:62,wave:'triangle',next:0,i:0,mel:2};
function playArea(){const m=G.m;if(!m)return;let r=57,md='major',b=60,w='triangle',safe=false;if(G.rift?.sun){r=41;md='minor';b=88+G.rift.stage*10;w='triangle';}else if(m.kind==='dungeon'){r=45+hashStr(m.dgn.id)%6;md='dark';b=50;w='sine';}else if(G.hero&&inSafe(G.hero.x,G.hero.y)){safe=true;r=60;md='high';b=72;}else{const g=G.hero&&regionAt(m,G.hero.x,G.hero.y);r=50+(g?hashStr(g.id)%8:0);md=m.side==='ash'?'minor':areaPhase()==='night'?'minor':areaPhase()==='half'?'high':'major';b=m.side==='ash'?52:60;}Object.assign(MU,{safe,root:r,mode:md,bpm:b,wave:w});}
// 긴 화음은 비올라, 저음은 첼로, 짧은 음은 피아노와 하프의 배음으로 연주한다.
const areaWaves=new WeakMap();
function useAreaInstrument(l,w){
 const pref=S.opt.bgmColor;
 if(pref===1)return false;
 if(pref===2||G.boss)return true;
 if(G.rift?.sun||MU.mode==='dark')return false;
 // Safe settlements use the full ensemble. At night only the bed warms up.
 if(MU.safe)return true;
 return MU.mode==='minor'?l>3.5:w==='triangle';
}
function areaNote(f,l,v,w,at){
 if(!useAreaInstrument(l,w)){
  const o=AC.createOscillator(),g=AC.createGain();
  o.type=w;o.frequency.value=f;g.gain.setValueAtTime(0,at);
  g.gain.linearRampToValueAtTime(v,at+Math.min(.08,l*.2));
  g.gain.exponentialRampToValueAtTime(.0008,at+l);
  o.connect(g);g.connect(MG);o.start(at);o.stop(at+l+.05);
  return;
 }
 const o=AC.createOscillator(),g=AC.createGain(),filter=AC.createBiquadFilter();
 const pad=l>3.5,low=f<130,soft=w==='sine';
 if(AC.createPeriodicWave&&o.setPeriodicWave){
  let bank=areaWaves.get(AC);
  if(!bank){
   bank=[
    [1,.46,.35,.18,.2,.11,.06,.05,.02],
    [1,.57,.3,.28,.14,.09,.11,.04,.02],
    [1,.35,.13,.08,.045,.025],
    [1,.55,.31,.12,.05,.08,.04,.02]
   ].map(h=>AC.createPeriodicWave(new Float32Array(h.length+1),Float32Array.of(0,...h)));
   areaWaves.set(AC,bank);
  }
  o.setPeriodicWave(bank[pad?0:low?1:soft?2:3]);
 }else o.type=w;
 o.frequency.value=f;
 const rise=Math.min(l*.2,pad?.28:low?.04:.009);
 filter.type='lowpass';filter.Q.value=.55;
 filter.frequency.setValueAtTime(Math.min(9000,Math.max(1100,f*(pad?3:12))),at);
 filter.frequency.exponentialRampToValueAtTime(Math.max(480,f*(pad?5:1.65)),at+Math.min(l*.8,pad?1:.32));
 g.gain.setValueAtTime(0,at);
 g.gain.linearRampToValueAtTime(v,at+rise);
 g.gain.exponentialRampToValueAtTime(.0008,at+l);
 g.gain.linearRampToValueAtTime(0,at+l+.04);
 o.connect(filter);filter.connect(g);g.connect(MG);
 o.onended=()=>{o.disconnect();filter.disconnect();g.disconnect();};
 o.start(at);o.stop(at+l+.05);
}
function musTick(){if(!AC||!S||!S.opt.mus||AC.state!=='running')return;const t=AC.currentTime;if(MU.next<t)MU.next=t+.05;while(MU.next<t+.35){const sc=MODES[MU.mode],bt=60/MU.bpm/2,q=(d,oc)=>440*Math.pow(2,(MU.root+sc[((d%5)+5)%5]+12*(Math.floor(d/5)+(oc||0))-69)/12);const pl=areaNote;
    const i=MU.i++,boss=!!G.boss;if(G.rift?.sun){pl(q([0,2,4,1,3,2,0,-1][i%8],-1),bt*.9,.23,'triangle',MU.next);if(i%4===0)pl(q(-5,-1),bt*3,.38,'sine',MU.next);MU.next+=bt;continue;}if(i%16===0){MU.ch=[0,3,1,2][(i/16|0)%4];pl(q(MU.ch,-1),bt*15,.42,'sine',MU.next);pl(q(MU.ch+2,-1),bt*14,.2,'sine',MU.next);}if(boss&&i%2===0)pl(q(MU.ch||0,-2),bt*1.6,.5,'triangle',MU.next);if(R()<(boss?.6:.36)){MU.mel+=R.int(-2,2);MU.mel=CL(MU.mel,-1,7);pl(q(MU.mel),bt*R.range(2,5),R.range(.12,.24),MU.wave,MU.next);}if(i%8===4&&R()<.5)pl(q(MU.ch+R.int(0,2),0),bt*4,.12,'sine',MU.next);MU.next+=bt;}}
