/* ===== 맵별 배경음(BGM) 엔진 — 1탄·2탄 공용 =====
   외부 음원 없이 Web Audio로 합성한다. 예전 배경음(p9_audio의 16음 한 줄)을 대신한다.
   곡 = { 조(key, MIDI 으뜸음) · 선법(mode) · 빠르기(bpm) · 박자(m: 4 또는 3) · 단락(A·B·C…: 8마디 화성 진행 + 선율) ·
          악기(lead 주선율 · lead2 둘째 회차 주선율 · acc 반주 · pad 화음 바탕 · bass) · 반주 꼴(ap) · 베이스 꼴(bp) ·
          드럼(dr 싸움 맵 · drT 마을) · 환경음(fx) · 울림(room 초 · wet) · 메아리(echo) }
   선율은 손으로 쓴 악보(mel) 또는 곡 이름을 씨앗으로 화성에 맞춰 짓는 선율(gen)을 쓴다.
   맵 성격에 따라 같은 곡 안에서 층을 더한다: 0 마을·쉼터 · 1 사냥터·던전(드럼) · 2 깊은 층(대선율) · 3 탑 꼭대기·보스(센 드럼).
   같은 곡을 쓰는 맵끼리는 곡이 끊기지 않고 이어진다. */
const BGM=(()=>{
 const MODES={maj:[0,2,4,5,7,9,11],min:[0,2,3,5,7,8,10],dor:[0,2,3,5,7,9,10],mix:[0,2,4,5,7,9,10],lyd:[0,2,4,6,7,9,11],phr:[0,1,3,5,7,8,10],hm:[0,2,3,5,7,8,11],phd:[0,1,4,5,7,8,10],loc:[0,1,3,5,6,8,10],mm:[0,2,3,5,7,9,11]};
 const SONGS={},MAPSONG={},hz=m=>440*Math.pow(2,(m-69)/12);
 const hash=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;};
 const rng=seed=>{let x=hash(seed)||1;return ()=>{x^=x<<13;x>>>=0;x^=x>>>17;x^=x<<5;x>>>=0;return (x%1000003)/1000003;};};

 /* ---------- 악기: o=[[파형,배율,음량,디튠cent]] a어택 d감쇠 s지속(0이면 타악형) r여운 lp=[필터Hz,필터 엔벨로프 배수,Q] ft필터종류 kt음높이 따라 필터 vib=[속도,깊이cent,지연] ---------- */
 const INST={
  flute:{o:[['sine',1,1],['triangle',2,.1]],a:.05,d:.2,s:.85,r:.2,vib:[5,10,.2],v:.9,br:.05},
  ocarina:{o:[['sine',1,1],['sine',2,.07],['sine',3,.03]],a:.035,d:.1,s:.9,r:.12,vib:[5.5,9,.22],v:.9,br:.03},
  whistle:{o:[['sine',1,1],['sine',3,.04]],a:.02,d:.1,s:.85,r:.1,vib:[6.2,16,.12],v:.75,br:.04},
  bell:{o:[['sine',1,1],['sine',2.76,.35],['sine',5.4,.15]],a:.002,d:1.8,s:0,r:.4,v:.5},
  celesta:{o:[['sine',1,1],['sine',4,.22]],a:.002,d:1,s:0,r:.25,v:.6},
  musicbox:{o:[['sine',1,1],['sine',3,.18],['sine',6.1,.06]],a:.001,d:.8,s:0,r:.15,v:.55},
  kalimba:{o:[['sine',1,1],['sine',5.2,.12]],a:.002,d:.55,s:0,r:.1,v:.7},
  marimba:{o:[['sine',1,1],['sine',4,.28],['sine',10,.04]],a:.002,d:.38,s:0,r:.08,v:.75},
  harp:{o:[['triangle',1,1],['sine',2,.3]],a:.003,d:1.2,s:0,r:.35,lp:[3200,1,.5],v:.62},
  pluck:{o:[['sawtooth',1,.55],['triangle',1,.6]],a:.003,d:.5,s:0,r:.14,lp:[700,3.5,1],fd:.2,kt:1,v:.55},
  harpsi:{o:[['sawtooth',1,.5],['square',2,.12]],a:.002,d:.55,s:0,r:.1,lp:[2600,1.5,.7],fd:.1,v:.32},
  pizz:{o:[['triangle',1,1],['sawtooth',1,.25]],a:.003,d:.28,s:0,r:.08,lp:[1500,1,1],v:.62},
  reed:{o:[['sawtooth',1,.7],['square',1,.25,5]],a:.045,d:.2,s:.8,r:.14,lp:[1500,.5,2],vib:[5,9,.25],v:.36},
  accordion:{o:[['sawtooth',1,.45],['sawtooth',1,.45,11],['square',2,.12]],a:.03,d:.1,s:.85,r:.1,lp:[1900,.2,1],v:.3},
  brass:{o:[['sawtooth',1,.8],['sawtooth',1,.4,-7]],a:.06,d:.3,s:.75,r:.16,lp:[650,2.4,1.4],fd:.28,kt:.6,v:.38},
  horn:{o:[['sawtooth',1,.6],['triangle',1,.5]],a:.09,d:.3,s:.8,r:.25,lp:[520,1.4,.9],fd:.35,kt:.5,v:.45},
  strings:{o:[['sawtooth',1,.5,-8],['sawtooth',1,.5,8]],a:.22,d:.3,s:.9,r:.5,lp:[1700,0,.6],vib:[5,6,.3],v:.3},
  organ:{o:[['sine',1,1],['sine',2,.5],['sine',3,.25],['sine',4,.14]],a:.03,d:.1,s:1,r:.18,v:.34},
  chip:{o:[['square',1,1]],a:.003,d:.14,s:.5,r:.05,lp:[3600,0,.5],v:.18},
  glass:{o:[['sine',1,1],['sine',2.01,.45],['sine',3,.18]],a:.1,d:.5,s:.7,r:.9,vib:[3,6,.1],v:.45},
  voice:{o:[['sawtooth',1,.5,-6],['sawtooth',1,.5,6]],ft:'bandpass',lp:[950,0,1.4],a:.12,d:.2,s:.9,r:.4,vib:[5,12,.25],v:.75},
  /* 화음 바탕(패드) */
  pwarm:{o:[['triangle',1,.6,-6],['sawtooth',1,.22,6]],a:.7,d:.5,s:.85,r:1.3,lp:[900,0,.5],v:.42},
  pchoir:{o:[['sawtooth',1,.5,-7],['sawtooth',1,.5,7]],ft:'bandpass',lp:[1050,0,2.6],a:.9,d:.5,s:.9,r:1.5,vib:[4.5,7,.4],v:.85},
  pdark:{o:[['sawtooth',1,.5,-10],['sawtooth',.5,.4,10]],a:1.1,d:.5,s:.9,r:1.6,lp:[420,0,.7],v:.5},
  pglass:{o:[['sine',1,.6],['sine',2,.3,4],['sine',3,.12,-4]],a:1,d:.5,s:.8,r:1.8,vib:[.7,8,0],v:.42},
  pstr:{o:[['sawtooth',1,.5,-9],['sawtooth',1,.5,9]],a:.9,d:.5,s:.9,r:1.4,lp:[1300,0,.5],vib:[5,5,.4],v:.34},
  porgan:{o:[['sine',1,1],['sine',2,.45],['sine',4,.12]],a:.25,d:.2,s:1,r:.6,v:.38},
  /* 베이스 */
  bround:{o:[['sine',1,1],['triangle',1,.35]],a:.012,d:.35,s:.7,r:.12,v:.7},
  bpluck:{o:[['triangle',1,1],['sawtooth',1,.3]],a:.004,d:.45,s:.12,r:.1,lp:[600,2,1],fd:.12,v:.68},
  bsaw:{o:[['sawtooth',1,.8],['square',.5,.25]],a:.01,d:.22,s:.7,r:.1,lp:[380,2,4],fd:.15,v:.42},
  bupright:{o:[['triangle',1,1],['sine',2,.18]],a:.008,d:.6,s:.06,r:.1,v:.75},
  bdrone:{o:[['sawtooth',1,.35,-5],['sine',1,.7]],a:.9,d:.5,s:1,r:1.6,lp:[260,0,.5],v:.45},
  bsub:{o:[['sine',1,1]],a:.012,d:.25,s:.8,r:.12,v:.75}};
 /* 역할별 음량 */
 const ROLE={lead:.11,lead2:.1,ctr:.055,acc:.05,pad:.042,bass:.085};

 let C=null,OUT=null,NB=null,live=0,MAXV=96;
 function noiseBuf(){if(!NB){NB=C.createBuffer(1,C.sampleRate*2,C.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}return NB;}
 // Each spectrum starts at the written fundamental. Higher partials fade
 // independently of the note envelope, like the transient of a struck string.
 const spectra={
  wood:[1,.24,.11,.045,.019], air:[1,.12,.08,.025,.01],
  cane:[1,.18,.52,.11,.23,.08,.08,.04,.02],
  horn:[1,.65,.34,.2,.09,.055,.02], brass:[1,.85,.52,.39,.26,.15,.09,.06,.03],
  bow:[1,.61,.4,.54,.21,.23,.18,.07,.1,.045,.025],
  viola:[1,.51,.33,.18,.21,.09,.08,.03,.02],
  vowel:[1,.42,.63,.24,.09,.06,.02], pipe:[1,.21,.24,.05,.08],
  felt:[1,.45,.17,.12,.04,.025], gut:[1,.55,.29,.09,.035,.07,.03],
  mallet:[1,.07,.04,.18,.01,.008], tine:[1,.19,.12,.03,.08],
  bass:[1,.34,.21,.095,.045,.02], deep:[1,.21,.08,.035],
  attack:[0,.55,1,.64,.41,.29,.38,.21,.17,.09,.06,.04]
 };
 const colors={
  flute:'wood',ocarina:'air',whistle:'wood',reed:'cane',accordion:'cane',
  horn:'horn',brass:'brass',strings:'bow',organ:'pipe',voice:'vowel',
  chip:'felt',bell:'tine',celesta:'felt',musicbox:'tine',glass:'air',
  kalimba:'tine',marimba:'mallet',harp:'gut',pluck:'gut',harpsi:'gut',pizz:'viola',
  pwarm:'viola',pchoir:'vowel',pdark:'viola',pglass:'air',pstr:'bow',porgan:'pipe',
  bround:'bass',bpluck:'bass',bsaw:'viola',bupright:'bass',bdrone:'deep',bsub:'deep'
 };
 const waveBanks=new WeakMap();
 function colorOsc(o,name,fallback){
  if(!C.createPeriodicWave||!o.setPeriodicWave||!name){o.type=fallback;return;}
  let bank=waveBanks.get(C);
  if(!bank)waveBanks.set(C,bank=new Map());
  if(!bank.has(name)){
   const im=Float32Array.of(0,...spectra[name]);
   bank.set(name,C.createPeriodicWave(new Float32Array(im.length),im));
  }
  o.setPeriodicWave(bank.get(name));
 }
 // Scores with a distinct clockwork, underground or hunting pulse keep
 // their original oscillators. Mixed scores preserve either lead or backing.
 const arrangements=new Map();
 function arrange(parts,ids){
  for(const id of ids.split(/\s+/))arrangements.set(id,parts);
 }
 arrange('all','title credits interlude town salgu bela council burnarch ern lusen_dusk soltar salgu_house branch kanon_open lusen_dawn northsea underfire raid_shore raid_ring kd_town hr_town hr_port hr_hill nx_town nx_stage boss_p1 boss_p2 boss_p3 boss_final boss_region boss_raid fallback_town');
 arrange('all','title2 credits2 interlude2 g_pier g_lusen_spring g_plaza g_dock g_ranport g_harbor g_rantower g_reached g_lighthouse_end g2boss_p1 g2boss_p2 g2boss_p3 g2boss_final g2boss_mid');
 arrange('lead','arena orma rail gordin inkgol archive skychain eclhall innersea kanon_quiet nox stair hr_lane hr_reed hr_kiln boss_field g_stack g_inkcanal g_eira_ice g_gold g_archive g_ashisle g_saltplain g_grayshore g2boss_field');
 arrange('back','tower haran oldtree mirur origin irene lusen_tower lusen_night tiel eira_ice eira_hall cradle firstisle as_town nx_back g_firsttower g_irene g_eira_hall g_lenstop g_inside g_home g_cradlesky g_origin g_soundboat');
 const felt={o:[['sine',1,1]],a:.006,d:.28,s:.14,r:.18,lp:[1850,1.8,.65],fd:.14,v:.38};
 const modeKey='borrowed-sun.bgm.color.'+(typeof location==='undefined'?'':location.pathname);
 const modes=['하이브리드','오리지널','오케스트라'];
 let mode=0;
 try{mode=Number(localStorage.getItem(modeKey))||0;}catch{}
 if(!modes[mode])mode=0;
 function cycleColor(){
  mode=(mode+1)%modes.length;
  try{localStorage.setItem(modeKey,String(mode));}catch{}
 }
 function arrangement(id){return mode===1?'original':mode===2?'all':arrangements.get(id)||'original';}
 function note(inst,f,t,dur,vel,dest,acoustic){const I=acoustic&&inst==='chip'?felt:INST[inst];if(!I||live>=MAXV||!(f>0))return;live++;
  const g=C.createGain(),pk=Math.max(.0001,vel*I.v);let head=g,filt=null;
  if(I.lp){filt=C.createBiquadFilter();filt.type=I.ft||'lowpass';filt.Q.value=I.lp[2]||.7;const base=Math.min(15000,I.lp[0]*(I.kt?Math.pow(f/440,I.kt):1));
   if(I.lp[1]){filt.frequency.setValueAtTime(Math.min(16000,base*(1+I.lp[1])),t);filt.frequency.exponentialRampToValueAtTime(base,t+(I.fd||.3));}else filt.frequency.setValueAtTime(base,t);filt.connect(g);head=filt;}
  let end;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(pk,t+I.a);
  if(I.s>0){g.gain.setTargetAtTime(pk*I.s,t+I.a,I.d/3);const off=t+Math.max(dur,I.a+.02);g.gain.setTargetAtTime(0,off,I.r/4);end=off+I.r*1.2;}
  else{const dd=I.d*Math.min(1.6,.55+dur*1.2);g.gain.exponentialRampToValueAtTime(.0001,t+I.a+dd);end=t+I.a+dd+.02;}
  const oscs=[];let lfo=null,lg=null;
  if(I.vib){lfo=C.createOscillator();lfo.frequency.value=I.vib[0];lg=C.createGain();lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(I.vib[1],t+I.vib[2]+.25);lfo.connect(lg);lfo.start(t);lfo.stop(end);}
  const struck=!I.s||['chip','bupright','bpluck'].includes(inst);
  for(const [type,ratio,gain,det] of I.o){
   const o=C.createOscillator(),og=C.createGain();
   if(acoustic)colorOsc(o,ratio<=1?colors[inst]:null,ratio<=1?type:'sine');else o.type=type;
   o.frequency.setValueAtTime(f*ratio,t);
   if(det)o.detune.setValueAtTime(det,t);
   if(lg)lg.connect(o.detune);
   og.gain.setValueAtTime(gain,t);
   if(acoustic&&ratio>1&&struck)og.gain.setTargetAtTime(gain*.12,t+I.a,.085);
   o.connect(og);og.connect(head);o.start(t);o.stop(end);oscs.push(o,og);
  }
  if(acoustic&&(struck||I.a<.4)&&C.createPeriodicWave&&oscs[0].setPeriodicWave){
   const edge=C.createOscillator(),eg=C.createGain();
   colorOsc(edge,'attack','sine');
   edge.frequency.setValueAtTime(f,t);
   if(lg)lg.connect(edge.detune);
   const rise=struck ? .006 : I.a*.8, depth=(struck ? .31 : I.br ? .055 : .105)*Math.min(1,680/f);
   eg.gain.setValueAtTime(0,t);
   eg.gain.linearRampToValueAtTime(depth,t+rise);
   eg.gain.setTargetAtTime(0,t+rise,struck ? .042 : .14);
   edge.connect(eg);eg.connect(head);edge.start(t);edge.stop(end);oscs.push(edge,eg);
  }
  let nb=null;if(I.br){nb=C.createBufferSource();nb.buffer=noiseBuf();const bf=C.createBiquadFilter(),bg=C.createGain();bf.type='bandpass';bf.frequency.value=Math.min(9000,f*2);bf.Q.value=1.5;bg.gain.setValueAtTime(0,t);bg.gain.linearRampToValueAtTime(I.br,t+.03);bg.gain.exponentialRampToValueAtTime(.0001,t+.25);nb.connect(bf);bf.connect(bg);bg.connect(g);nb.start(t,Math.random());nb.stop(t+.3);oscs.push(nb,bf,bg);}
  g.connect(dest);oscs[0].onended=()=>{for(const n of oscs)n.disconnect();if(lfo){lfo.disconnect();lg.disconnect();}if(filt)filt.disconnect();g.disconnect();live--;};}

 /* ---------- 타악기 · 환경음 ---------- */
 function nz(t,dur,v,type,f,q,dest,a){if(live>=MAXV)return;live++;const s=C.createBufferSource(),fl=C.createBiquadFilter(),g=C.createGain();s.buffer=noiseBuf();fl.type=type;fl.frequency.setValueAtTime(f[0],t);if(f[1])fl.frequency.exponentialRampToValueAtTime(f[1],t+dur);fl.Q.value=q||1;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+(a||.003));g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(fl);fl.connect(g);g.connect(dest);s.start(t,Math.random()*1.5);s.stop(t+dur+.02);s.onended=()=>{s.disconnect();fl.disconnect();g.disconnect();live--;};}
 function tn(t,f0,f1,dur,v,type,dest,a){if(live>=MAXV)return;live++;const o=C.createOscillator(),g=C.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+(a||.003));g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(dest);o.start(t);o.stop(t+dur+.02);o.onended=()=>{o.disconnect();g.disconnect();live--;};}
 const DRUM={
  k:(t,v,d)=>tn(t,140,42,.32,v*1.1,'sine',d),                                   /* 북 */
  s:(t,v,d)=>{nz(t,.17,v*.55,'bandpass',[1900],.8,d);tn(t,200,140,.1,v*.35,'triangle',d);}, /* 스네어 */
  h:(t,v,d)=>nz(t,.045,v*.28,'highpass',[7000],.7,d),                           /* 닫힌 심벌 */
  o:(t,v,d)=>nz(t,.22,v*.22,'highpass',[6500],.7,d),                            /* 열린 심벌 */
  c:(t,v,d)=>{for(let i=0;i<3;i++)nz(t+i*.011,.09,v*.35,'bandpass',[1300],1.2,d);}, /* 손뼉 */
  r:(t,v,d)=>{tn(t,1750,1700,.035,v*.3,'triangle',d);nz(t,.02,v*.18,'bandpass',[3500],2,d);}, /* 림 */
  i:(t,v,d)=>tn(t,2700,2600,.018,v*.22,'sine',d),                               /* 째깍 */
  I:(t,v,d)=>tn(t,1900,1850,.022,v*.22,'sine',d),                               /* 깍 */
  b:(t,v,d)=>nz(t,.07,v*.2,'bandpass',[5200],2,d,.02),                          /* 셰이커 */
  t:(t,v,d)=>tn(t,190,95,.26,v*.6,'sine',d),                                    /* 톰 */
  T:(t,v,d)=>{tn(t,95,48,.55,v*1.1,'sine',d);nz(t,.2,v*.3,'lowpass',[320],.7,d);}, /* 큰북(타이코) */
  j:(t,v,d)=>{tn(t,3150,3100,.12,v*.07,'sine',d);tn(t+.005,4180,4100,.1,v*.05,'sine',d);tn(t+.01,5300,5200,.08,v*.04,'sine',d);}, /* 방울 */
  a:(t,v,d)=>{tn(t,1250,1240,.5,v*.12,'sine',d);tn(t,2710,2700,.35,v*.07,'sine',d);tn(t,4020,4000,.22,v*.04,'sine',d);nz(t,.03,v*.2,'highpass',[3000],1,d);}, /* 모루 */
  x:(t,v,d)=>nz(t,1.4,v*.22,'highpass',[3800],.6,d),                            /* 크래시 */
  B:(t,v,d)=>{tn(t,98,97.6,2.6,v*.25,'sine',d,.005);tn(t,98*2.76,98*2.75,1.8,v*.1,'sine',d,.005);tn(t,98*5.4,98*5.38,1.1,v*.05,'sine',d,.005);}, /* 종 */
  H:(t,v,d)=>{tn(t,60,38,.18,v*.9,'sine',d);tn(t+.2,55,36,.16,v*.6,'sine',d);}  /* 심장 */
 };
 /* 드럼 꼴: 글자열 한 칸 = 16분음표. 4박 16칸, 3박 12칸 */
 const DR={
  soft:{k:'x.......x.......',b:'..x...x...x...x.'},
  folk:{k:'x.......x.......',r:'....x.......x...',b:'x.x.x.x.x.x.x.x.'},
  march:{k:'x...x...x...x...',s:'....x.......x..x',h:'x.x.x.x.x.x.x.x.'},
  drive:{k:'x..x..x.x..x....',s:'....x.......x...',h:'x.xxx.xxx.xxx.xx'},
  battle:{k:'x.x...x.x.x...x.',s:'....x.......x...',h:'xxxxxxxxxxxxxxxx',T:'x...............'},
  fest:{k:'x...x...x...x...',c:'....x.......x...',j:'x.x.x.x.x.x.x.x.',t:'..........x.x...'},
  clock:{i:'x.......x.......',I:'....x.......x...',r:'..x...x...x...x.'},
  clockfast:{k:'x.......x.x.....',i:'x...x...x...x...',I:'..x...x...x...x.',h:'.x.x.x.x.x.x.x.x'},
  tribal:{T:'x.....x...x.....',t:'...x.......x..x.',b:'.x.x.x.x.x.x.x.x'},
  forge:{k:'x.......x.......',a:'....x.......x..x',b:'..x...x...x...x.'},
  swing:{k:'x.......x.......',r:'....x.......x...',h:'x..xx..xx..xx..x'},
  tango:{k:'x..x..x.x.......',r:'....x.......x.x.',b:'x.xxx.xxx.xxx.xx'},
  heart:{H:'x...............'},
  eerie:{r:'......x.........'},
  toll:{B:'x...............'},
  boss:{k:'x.x...x.x.x...x.',s:'....x.......x...',h:'x.xxx.xxx.xxx.xx',T:'x.......x.......'},
  bosshv:{k:'x.x.x.x.x.x.x.xx',s:'....x.......x...',o:'..x...x...x...x.',T:'x...x...x...x...'},
  waltz:{k:'x...........',h:'....x...x...'},
  waltzf:{k:'x.....x.....',h:'..x.x...x.x.',b:'.x.x.x.x.x.x'},
  jig:{k:'x.....x.....',r:'...x.....x..',b:'x.xx.xx.xx.x'},
  waltzb:{k:'x.....x.....',s:'....x.....x.',h:'xxxxxxxxxxxx',T:'x...........'},
  w_eerie:{r:'........x...'},w_soft:{k:'x...........',b:'..x.x...x.x.'},w_clock:{i:'x...x...x...',I:'..x...x...x.'}
 };
 /* 리듬 주머니(선율 짓기용, 16분음표 단위·음수=쉼표) */
 const RH={
  calm:[[8,8],[4,4,8],[6,2,8],[8,4,4],[4,4,4,4],[12,4],[6,2,4,4]],
  lively:[[4,2,2,4,4],[2,2,4,2,2,4],[4,4,2,2,4],[3,3,2,4,4],[2,2,2,2,4,4],[4,2,2,8]],
  march:[[4,2,2,4,4],[6,2,4,4],[4,4,4,4],[6,2,6,2]],
  sparse:[[16],[12,4],[8,8],[-8,8],[-4,4,8],[-8,4,4]],
  boss:[[2,2,4,2,2,4],[4,4,4,4],[3,3,2,4,4],[2,2,2,2,8],[6,2,4,4]],
  w_calm:[[4,4,4],[8,4],[6,2,4],[4,8]],w_lively:[[2,2,4,4],[4,2,2,4],[3,1,4,4],[4,4,2,2]],w_sparse:[[12],[-4,8],[8,4],[-4,4,4]]};
 const CAD={4:[[4,4,8],[16],[6,2,8],[8,8]],3:[[12],[4,8],[8,4]]};

 /* ---------- 악보 읽기 ---------- */
 function scaleMidi(song,d,acc){const sc=MODES[song.mode]||MODES.maj,o=Math.floor(d/7),i=((d%7)+7)%7;return song.key+sc[i]+12*o+(acc||0);}
 function parseChords(s){return s.trim().split(/\s+/).map(tok=>tok.split('.').map(c=>{const m=/^([1-7])(\+?)(s?)$/.exec(c);if(!m)throw Error('BGM chord '+c);return {d:+m[1]-1,sev:!!m[2],sus:!!m[3]};}));}
 function parseMel(s,spb){const ev=[];let pos=0;const bars=s.split('|');bars.forEach((b,bi)=>{const start=bi*spb;pos=start;for(const tok of b.trim().split(/\s+/).filter(Boolean)){
   const m=/^(-|[b#]?[1-7][',]*)(?::(\d+))?$/.exec(tok);if(!m)throw Error('BGM note '+tok);const dur=+(m[2]||2);
   if(m[1]!=='-'){const acc=m[1][0]==='b'?-1:m[1][0]==='#'?1:0,core=m[1].replace(/^[b#]/,''),deg=+core[0]-1,oc=(core.match(/'/g)||[]).length-(core.match(/,/g)||[]).length;ev.push({p:pos,d:deg+7*oc,acc,dur});}
   pos+=dur;}
   if(pos-start!==spb)ev.bad=(ev.bad||[]).concat(bi+1);});ev.len=bars.length;return ev;}
 function chordTones(ch){const r=ch.d;return ch.sus?[r,r+3,r+4]:ch.sev?[r,r+2,r+4,r+6]:[r,r+2,r+4];}
 const near=(tones,x)=>{let best=null,bd=1e9;for(const t of tones)for(let o=-2;o<=2;o++){const v=t+7*o,dd=Math.abs(v-x);if(dd<bd){bd=dd;best=v;}}return best;};

 /* 선율 짓기: 1·3마디는 같은 리듬(3마디는 화음 따라 옮긴 꼴), 4마디 반마침, 8마디 으뜸음 마침 */
 function genMel(song,chords,sec,si){const R=rng(song.id+':'+sec+':'+si),spb=song.spb,w=song.m===3,pool=RH[(w?'w_':'')+(song.gen||'calm')]||RH[w?'w_calm':'calm'],cad=CAD[song.m];
  const pk=a=>a[Math.floor(R()*a.length)];const rA=pk(pool),rB=pk(pool),rC=pk(pool),c1=pk(cad),c2=pk(cad);
  const rhy=si%2?[rC,rA,rC,c1,rB,rB,rC,c2]:[rA,rB,rA,c1,rC,rB,rA,c2];
  const ctr=(song.reg??4)+(si%2?2:0),ev=[];let prev=ctr,dir=1,bar0=null;
  for(let b=0;b<8;b++){const ch=chords[b][0],ct=chordTones(ch),bev=[];let pos=0;
   if(b===2&&rhy[2]===rhy[0]&&bar0){const sh=chords[2][0].d-chords[0][0].d;const k=((sh%7)+7)%7>3?((sh%7)+7)%7-7:((sh%7)+7)%7;for(const e of bar0)bev.push({...e,p:e.p-0+b*spb,d:Math.max(-3,Math.min(11,e.d+k))});ev.push(...bev);prev=bev.length?bev[bev.length-1].d:prev;continue;}
   const r=rhy[b];r.forEach((dur,j)=>{const ad=Math.abs(dur);if(dur<0){pos+=ad;return;}const half=pos%(spb/2)===0,last=j===r.length-1;let d;
     const chHere=chords[b][Math.min(chords[b].length-1,Math.floor(pos/(spb/chords[b].length)))],cth=chordTones(chHere);
     if(last&&(b===3||b===7)){d=b===7?near([0],prev):near([cth[1],cth[2]],prev);}
     else if(half||j===0){const drift=(R()*4-2)+(ctr-prev)*.35;d=near(cth,prev+drift);}
     else{if(R()<.25)dir=-dir;if(prev>ctr+4)dir=-1;if(prev<ctr-3)dir=1;d=prev+dir*(R()<.8?1:2);}
     if(bev.length>=2&&bev[bev.length-1].d===d&&bev[bev.length-2].d===d)d+=dir;
     d=Math.max(-3,Math.min(11,d));bev.push({p:b*spb+pos,d,acc:0,dur:ad});prev=d;pos+=ad;});
   if(b===0)bar0=bev.map(e=>({...e,p:e.p}));ev.push(...bev);}
  ev.len=8;return ev;}
 /* 대선율: 박마다 주선율 아래 3도(화음음에 맞춤), 2박 길이 */
 function genCtr(song,chords,mel){const spb=song.spb,beat=spb/(song.m===3?3:2),ev=[];for(let b=0;b<chords.length;b++)for(let p=0;p<spb;p+=beat){const at=b*spb+p;let cur=null;for(const e of mel)if(e.p<=at)cur=e;else break;const ch=chords[b][Math.min(chords[b].length-1,Math.floor(p/(spb/chords[b].length)))];
   const base=cur?cur.d-2:(song.reg??4)-2;ev.push({p:at,d:near(chordTones(ch),base),acc:0,dur:beat});}return ev;}

 /* ---------- 곡 등록 ---------- */
 function prep(id,s){const song={id,m:4,mode:'maj',bpm:90,key:60,form:'AB',lead:'flute',pad:'pwarm',bass:'bround',bp:'half',ap:null,acc:null,room:1.8,wet:.25,fx:[],oct:0,...s};
  song.spb=song.m===3?12:16;song.sec={};
  for(const k of Object.keys(s).filter(k=>/^[A-F]$/.test(k))){const chords=parseChords(s[k]);if(chords.length!==8)throw Error('BGM '+id+' '+k+' needs 8 bars');
   const raw=s['mel'+k];const mel=raw==='-'?[]:raw?parseMel(raw,song.spb):genMel(song,chords,k,'ABCDEF'.indexOf(k));
   song.sec[k]={chords,mel,ctr:genCtr(song,chords,mel),hand:!!raw};}
  song.form=[...song.form];for(const k of song.form)if(!song.sec[k])throw Error('BGM '+id+' form '+k);
  song.bars=song.form.length*8;SONGS[id]=song;return song;}
 function def(table){for(const [id,s] of Object.entries(table))prep(id,s);}

 /* ---------- 한 칸(16분음표) 연주 ---------- */
 const BASSP={
  whole:(b,p,s)=>p===0?[[0,s.spb]]:null, half:(b,p,s)=>p===0?[[0,s.spb/2]]:p===s.spb/2?[[s.m===3?0:4,s.spb/2]]:null,
  pulse:(b,p,s)=>p%2===0?[[0,1.6]]:null, oct:(b,p,s)=>p%4===0?[[(p/4)%2?7:0,3]]:null,
  walk:(b,p,s)=>p%4===0?[[[0,2,4,'ap'][p/4%4],4]]:null,
  waltz:(b,p,s)=>p===0?[[0,4]]:p===8&&s.m===3?[[4,4]]:null,
  drone:(b,p,s)=>p===0&&b%2===0?[[0,s.spb*2]]:null,
  gallop:(b,p,s)=>[0,3,4,8,11,12].includes(p)?[[0,1.5]]:null,
  sync:(b,p,s)=>p===0?[[0,6]]:p===6?[[0,2]]:p===8?[[4,6]]:p===14?[[0,2]]:null,
  tango:(b,p,s)=>p===0?[[0,5]]:p===6?[[4,2]]:p===8?[[0,4]]:p===12?[[4,4]]:null};
 const ACCP={
  arp8:(b,p,s)=>p%2===0?[[[0,1,2,3,2,1,2,1][p/2%8],2]]:null, arp16:(b,p,s)=>[[[0,1,2,3][p%4]+(p%8>3?1:0),1]],
  up4:(b,p,s)=>p%4===0?[[[0,1,2,3][p/4%4],4]]:null,
  strum:(b,p,s)=>p===4||p===12?[['c',2]]:null, stab:(b,p,s)=>p%4===2?[['c',1]]:null,
  waltz:(b,p,s)=>p===4||p===8?[['c',3]]:null, alberti:(b,p,s)=>p%2===0?[[[0,2,1,2][p/2%4],2]]:null,
  bell:(b,p,s)=>p===0?[[2,8]]:p===s.spb/2?[[1,8]]:null, broken:(b,p,s)=>p%3===0&&p<15?[[[0,2,1,3,2][p/3%5],3]]:null,
  ost:(b,p,s)=>p%2===0?[[[0,0,2,0,3,0,2,1][p/2%8],2]]:null, w_arp:(b,p,s)=>p%2===0?[[[0,1,2,3,2,1][p/2%6],2]]:null};
 function chordAt(sec,b,p,song){const cs=sec.chords[b];return cs[Math.min(cs.length-1,Math.floor(p/(song.spb/cs.length)))];}
 function play(song,st,step,t,dest){const spb=song.spb,step16=60/song.bpm/4,bar=Math.floor(step/spb),pos=step%spb,lb=bar%song.bars,loop=Math.floor(bar/song.bars),k=song.form[Math.floor(lb/8)],sec=song.sec[k],b=lb%8,ch=chordAt(sec,b,pos,song),I=st.lvl,sw=song.swing&&pos%4===2?step16*song.swing:0,at=t+sw;
  const ct=chordTones(ch),mid=d=>scaleMidi(song,d);
  const mix=arrangement(song.id),front=mix==='lead'||mix==='all',back=mix==='back'||mix==='all';
  /* 주선율 */
  const inSec=b*spb+pos,alt=loop%2===1&&song.lead2;
  for(const e of sec.mel)if(e.p===inSec){const inst=alt?song.lead2:song.lead,o=12*((alt?song.oct2||0:0)+song.oct);note(inst,hz(scaleMidi(song,e.d,e.acc)+o),at,e.dur*step16*.95,ROLE[alt?'lead2':'lead']*(song.lv||1),dest,front);}
  /* 대선율 */
  if((I>=2||(alt&&song.ctrAlt))&&song.ctrI!=='none')for(const e of sec.ctr)if(e.p===inSec)note(song.ctrI||'strings',hz(mid(e.d)+12*(song.ctrO||0)),at,e.dur*step16*.95,ROLE.ctr,dest,front);
  /* 반주 */
  if(song.ap&&song.acc&&(!song.accI||I>=song.accI)){const f=ACCP[song.ap](b,pos,song);if(f)for(const [w,dur] of f){const ao=12*(song.accO??-1);if(w==='c'){for(const tt of ct.slice(0,3))note(song.acc,hz(mid(tt)+ao),at,dur*step16,ROLE.acc*.7,dest,back);}else note(song.acc,hz(mid(w<3&&w<ct.length?ct[w]:ct[(w-3)%3]+7)+ao),at,dur*step16,ROLE.acc,dest,back);}}
  /* 화음 바탕 */
  if(song.pad&&pos%(spb/sec.chords[b].length)===0){const len=spb/sec.chords[b].length;for(const tt of ct.slice(0,song.padN||3))note(song.pad,hz(mid(tt)+12*(song.padO??-1)),t,len*step16*1.02,ROLE.pad,dest,back);}
  /* 베이스 */
  if(song.bass){const bp=I>=3&&song.bp3?song.bp3:song.bp,f=BASSP[bp]&&BASSP[bp](b,pos,song);if(f)for(const [w,dur] of f){let d;if(w==='ap'){const nx=sec.chords[(b+1)%8][0].d;d=nx-1;}else d=ct[0]+w;note(song.bass,hz(scaleMidi(song,((d%7)+7)%7)-24+12*(song.bassO||0)),at,dur*step16,ROLE.bass,dest,back);}}
  /* 드럼 */
  const dk=I>=3&&song.dr3?song.dr3:I>=1?song.dr:song.drT;const pat=dk&&DR[dk];
  if(pat){for(const [kk,line] of Object.entries(pat))if(line[pos%line.length]==='x')DRUM[kk](at,(pos%4===0?1:.7)*(song.drv||1)*.12,dest);if(pos===0&&b===0&&I>=2&&song.crash!==false)DRUM.x(at,.1,dest);}
  /* 환경음 */
  if(pos===0)for(const f of song.fx)FX[f]&&st.R()<(FXP[f]||.5)&&FX[f](t+st.R()*step16*spb*.6,dest,st.R);}
 const FXP={waves:.35,wind:.3,drip:.6,fire:.7,ice:.45,bubbles:.4,birds:.3,gulls:.18,chains:.35,crowd:.4,hum:.25,embers:.5,gears:.6,paper:.35,reeds:.3,rain:.8,deep:.25};
 const FX={
  waves:(t,d)=>{nz(t,3.8,.05,'lowpass',[380,1300],.5,d,1.6);},
  wind:(t,d,R)=>{nz(t,4.5,.035,'bandpass',[500+R()*400,1300+R()*600],2.5,d,1.8);},
  drip:(t,d,R)=>{const f=900+R()*900;tn(t,f,f*1.9,.06,.03,'sine',d);},
  fire:(t,d,R)=>{for(let i=0;i<5;i++)nz(t+R()*1.2,.018,.04,'highpass',[1800+R()*2000],1,d);},
  embers:(t,d,R)=>{for(let i=0;i<3;i++)nz(t+R()*1.5,.03,.025,'bandpass',[2500+R()*1500],3,d);},
  ice:(t,d,R)=>{const f=2800+R()*2200;tn(t,f,f,.6,.012,'sine',d,.002);tn(t+.07,f*1.5,f*1.5,.4,.008,'sine',d,.002);},
  bubbles:(t,d,R)=>{for(let i=0;i<4;i++){const f=350+R()*400;tn(t+i*.09+R()*.05,f,f*2.2,.07,.02,'sine',d);}},
  birds:(t,d,R)=>{for(let i=0;i<3;i++){const f=2400+R()*900;tn(t+i*.13,f,f*1.35,.07,.012,'sine',d);}},
  gulls:(t,d,R)=>{for(let i=0;i<2;i++){tn(t+i*.32,1350+R()*200,900,.28,.009,'sawtooth',d,.05);}},
  chains:(t,d,R)=>{for(let i=0;i<3;i++)DRUM.a(t+i*.11+R()*.04,.05,d);},
  crowd:(t,d,R)=>{nz(t,3,.02,'bandpass',[450+R()*150,700],1.2,d,1);},
  hum:(t,d)=>{tn(t,55,55,4,.03,'sine',d,1.5);tn(t,55.6,55.6,4,.025,'sine',d,1.5);},
  deep:(t,d,R)=>{tn(t,160+R()*60,90,2.5,.018,'sine',d,.6);},
  gears:(t,d,R)=>{for(let i=0;i<4;i++)tn(t+i*.18,1100+R()*300,1000,.02,.04,'square',d);},
  paper:(t,d,R)=>{nz(t,.35,.03,'bandpass',[3000+R()*2000],1.5,d,.08);},
  reeds:(t,d,R)=>{nz(t,2.5,.022,'bandpass',[2600+R()*800,3400],3,d,1);},
  rain:(t,d,R)=>{for(let i=0;i<10;i++)nz(t+R()*2,.012,.02,'highpass',[4000+R()*3000],1,d);}};

 /* ---------- 울림(리버브)·메아리 ---------- */
 const IRS={};
 function ir(sec){const k=Math.round(sec*4)/4;if(IRS[k]&&IRS[k].ctx===C)return IRS[k].b;const n=Math.floor(C.sampleRate*k),b=C.createBuffer(2,n,C.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.6);}IRS[k]={ctx:C,b};return b;}
 function graph(song,out){const g=C.createGain(),dry=C.createGain(),wet=C.createGain(),cv=C.createConvolver(),nodes=[g,dry,wet,cv];cv.buffer=ir(song.room);dry.gain.value=1;wet.gain.value=song.wet;g.connect(dry);dry.connect(out);g.connect(cv);cv.connect(wet);wet.connect(out);
  if(song.echo){const dl=C.createDelay(2),fb=C.createGain(),eg=C.createGain();dl.delayTime.value=60/song.bpm*(song.echoT||.75);fb.gain.value=song.echo;eg.gain.value=.45;g.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(eg);eg.connect(out);nodes.push(dl,fb,eg);}
  return {g,nodes};}

 /* ---------- 지금 맵에 맞는 곡 고르기 ---------- */
 const ctxHooks=[];/* (상태)→곡id 를 돌려주면 그걸 쓴다 (2탄 쪽이 덧붙인다) */
 function bossSong(){const e=(typeof enemies!=='undefined'?enemies:[]).find(o=>o.boss&&!o.gone),gb=e&&e.gb||{};
  if(gb.raid||S.raid)return 'boss_raid';if(gb.region||(e&&e.rboss))return 'boss_region';if(gb.field)return 'boss_field';
  const c=gb.ch||(M&&M.chap)||'';if(/^p3c1[12]$/.test(c))return 'boss_final';if(/^p3c/.test(c))return 'boss_p3';if(/^p2c/.test(c))return 'boss_p2';return 'boss_p1';}
 const TOWER=/^(as_s|kd_tw|hr_k|nx_s)(\d+)$/;
 function floorLvl(m){const mm=TOWER.exec(m.id||'');if(!mm)return null;const N=Object.keys(MAPS).filter(k=>{const x=TOWER.exec(k);return x&&x[1]===mm[1];}).length||12;return Math.min(3,1+Math.floor(2.99*(+mm[2])/N));}
 function songForMap(m){if(!m)return null;if(MAPSONG[m.id])return MAPSONG[m.id];for(const h of ctxHooks){const r=h(m);if(r&&SONGS[r])return r;}if(m.theme&&SONGS[m.theme])return m.theme;return m.safe?'fallback_town':'fallback_field';}
 function levelForMap(m){if(!m)return 0;const f=floorLvl(m);if(f!=null)return m.safe?Math.max(0,f-1):f;if(m.safe)return 0;const lv=/^hunt(\d+)/.exec(m.region||'');if(lv)return +lv[1]>=150?2:1;if(/^hd/.test(m.region||''))return 2;return 1;}
 const stateHooks=[];/* ()→[곡id,층] 을 돌려주면 맨 먼저 쓴다 (2탄 보스 등) */
 function pick(){if(typeof S==='undefined')return null;for(const h of stateHooks){const r=h();if(r&&SONGS[r[0]])return r;}if(S.state==='title')return [SONGS.title2&&BGM.sun2?'title2':'title',0];if(S.state==='credits')return [SONGS.credits2&&BGM.sun2?'credits2':'credits',0];
  if(S.state==='chcard')return [BGM.sun2&&SONGS.interlude2?'interlude2':'interlude',0];
  if(S.bossActive){for(const h of bossHooks){const r=h();if(r&&SONGS[r])return [r,3];}return [bossSong(),3];}
  const id=songForMap(typeof M!=='undefined'?M:null);return id?[id,levelForMap(M)]:null;}
 const bossHooks=[];

 /* ---------- 스케줄러 ---------- */
 let cur=null,old=[];
 const GAIN={};/* 곡별 음량 맞춤(tools/bgm-level.cjs 가 p9zzzzzd_bgm_gain.js 로 만든다) */
 function start(id,lvl,t,out,fade){const song=SONGS[id],gr=graph(song,out),gv=GAIN[id]||1;gr.g.gain.setValueAtTime(0,t);gr.g.gain.linearRampToValueAtTime(gv,t+(fade??.8));return {id,song,gr,step:0,next:t+.05,lvl,R:rng(id+t)};}
 function stop(c,t,fade){if(!c)return;c.gr.g.gain.cancelScheduledValues(t);c.gr.g.gain.setValueAtTime(c.gr.g.gain.value,t);c.gr.g.gain.setTargetAtTime(0,t,fade??.45);const nodes=c.gr.nodes;setTimeout(()=>{for(const n of nodes)try{n.disconnect();}catch(_){}},(fade??.45)*6000+2500);}
 function tick(){const h=GameAudio.music&&GameAudio.music();if(!h||!h.ctx||h.ctx.state!=='running')return;C=h.ctx;OUT=OUT&&OUT.ctx===C?OUT:mkOut(h.bus);
  const now=C.currentTime;if(!h.on()){if(cur)cur.next=null;return;}const want=pick();if(!want){return;}const [id,lvl]=want;
  if(!cur||cur.id!==id){const boss=/boss/.test(id);stop(cur,now,boss?.2:.6);cur=start(id,lvl,now+(boss?.05:.25),OUT.n,boss?.15:1.2);}
  if(cur.next==null||cur.next<now-.3)cur.next=now+.08;
  const st16=60/cur.song.bpm/4;let n=0;while(cur.next<now+.45&&n++<24){if(cur.step%cur.song.spb===0)cur.lvl=lvl;play(cur.song,cur,cur.step,cur.next,cur.gr.g);cur.step++;cur.next+=st16;}}
 function master(dest){const comp=C.createDynamicsCompressor();comp.threshold.value=-16;comp.knee.value=8;comp.ratio.value=6;comp.attack.value=.004;comp.release.value=.2;const g=C.createGain(),sh=C.createWaveShaper(),cv=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/511.5-1,a=Math.abs(x);cv[i]=Math.sign(x)*(a<.6?a:.6+.4*Math.tanh((a-.6)/.4));}sh.curve=cv;g.gain.value=1.4;g.connect(comp);comp.connect(sh);sh.connect(dest);return g;}/* 압축 뒤 부드러운 클리퍼: 순간 튀는 소리도 깨지지 않게 */
 function mkOut(bus){return {ctx:C,n:master(bus)};}
 /* 미리 듣기·시험용: 곡 하나를 주어진 오디오 문맥에 통째로 예약한다 */
 function render(ctx,dest,id,secs,lvl){C=ctx;NB=null;const mv=MAXV;MAXV=1e9;const g=master(dest);
  const c=start(id,lvl||0,C.currentTime,g,.05);const st16=60/c.song.bpm/4;let n=Math.ceil(secs/st16);for(let i=0;i<n;i++){play(c.song,c,c.step,c.next,c.gr.g);c.step++;c.next+=st16;}MAXV=mv;live=0;return c;}
 /* 미리 듣기 페이지용: 게임 밖에서 곡 하나를 실시간으로 튼다 */
 function stream(ctx,dest,id,lvl){C=ctx;NB=null;const g=master(dest);const c=start(id,lvl||0,C.currentTime+.05,g,.3);const st16=60/c.song.bpm/4;const iv=setInterval(()=>{const now=C.currentTime;if(c.next<now-.3)c.next=now+.05;while(c.next<now+.45){play(c.song,c,c.step,c.next,c.gr.g);c.step++;c.next+=st16;}},90);
  return {c,setLvl(v){c.lvl=v;},stop(){clearInterval(iv);stop(c,C.currentTime,.3);}};}
 function live_(){return live;}
 if(typeof GameAudio!=='undefined'&&GameAudio.extMusic){GameAudio.extMusic();setInterval(()=>{try{tick();}catch(e){if(!BGM.err)BGM.err=e;}},90);}
 return {SONGS,arrangement,cycleColor,colorName:()=>modes[mode],MAPSONG,GAIN,MODES,INST,DR,def,prep,pick,songForMap,levelForMap,bossSong,ctxHooks,bossHooks,stateHooks,render,stream,parseMel,live:live_,sun2:false,cur:()=>cur};
})();
