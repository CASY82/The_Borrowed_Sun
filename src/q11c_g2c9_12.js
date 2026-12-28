/* ===== 2탄 2부 「바깥」 9~12장 (원고 21~24, 기획서 v1.5 5-2 · 7-3 · 7-10) — 2부 끝 =====
   9장 「꽃담의 선택」: 꽃담 시점 · 렌즈 꼭대기 박자 밸브(올라가는 쪽 여섯 음) · 하제와 마주침 · B04 「렌즈 넘침」 탈출.
   10장 「묵은해」: B05 — 박자 당김(매듭 없는 동료 빛 −1 · 끌려감) · 부두 사람 여덟 이름 부르기(막 −10%) · 미루의 매듭 · 하제가 삼켜진다 · 겹건넴(W 길게).
   11장 「넓어지는 원」: 묵은해 속 하제의 기억 방 넷(렌즈 · 떠난 뼈배 · 요람섬 · 빈 요람) · B06 · 원을 넓히는 의식 · 열두 음 · 하제가 잠든다.
   12장 「바깥의 바깥」: 란과 작별 · 공허 귀로 아흐레 · 썰물 동굴의 넓은 원 · 요람섬 · 바다가 "세온"을 부른다. */
/* ---------- 박자 누르기 자리 (9장 밸브 · 3부 의식 공용): ch.beatKeys(st) → [{id,c,r,n,label}] — 가까이서 R을 박자에 맞춰 누른다 ---------- */
let G2_BEATWIN=0.18;/* 넉넉하게 옵션이면 넓힌다 */
function g2BeatHit(){const p=g2BeatPh();return p<G2_BEATWIN||p>1-G2_BEATWIN;}
function g2BeatKeyNear(){const ch=chOf(M.id);if(!ch||!ch.g2||!ch.beatKeys||chDone(ch.id))return null;const st=chs(ch.id),f=st.flags;let L=[];try{L=ch.beatKeys(st)||[];}catch(e){}
  return L.find(k=>!(f.bk&&f.bk[k.id]>=k.n)&&Math.abs(k.c*TS+8-(P.x+P.w/2))<34&&(k.r==null||Math.abs((k.r+1)*TS-(P.y+P.h))<34))||null;}
{const _up=updatePlayer;updatePlayer=function(dt){const k=g2On()&&S.state==='play'&&pressed.repay?g2BeatKeyNear():null;if(k)pressed.repay=false;_up(dt);if(!k)return;const ch=chOf(M.id),f=chs(ch.id).flags;f.bk=f.bk||{};
  if(g2BeatHit()){f.bk[k.id]=(f.bk[k.id]||0)+1;burst(k.c*TS+8,(k.r!=null?(k.r+1)*TS:P.y+P.h)-16,'#ffe08a',10,60);floats.push({x:k.c*TS+8,y:P.y-24,t:(k.notes?k.notes[f.bk[k.id]-1]:'')||('음 '+f.bk[k.id]+'/'+k.n),life:0.9,col:'#ffe08a'});
    if(f.bk[k.id]>=k.n&&k.done)k.done(f);}
  else{f.bk[k.id]=Math.max(0,(f.bk[k.id]||0)-1);floats.push({x:P.x+5,y:P.y-24,t:'박자가 아니다',life:0.7,col:'#ffb0a0'});}};}
{const _dw=drawWorldThings;drawWorldThings=function(cam){_dw(cam);if(!g2On())return;const ch=chOf(M.id);if(!ch||!ch.g2||!ch.beatKeys||chDone(ch.id))return;const st=chs(ch.id),f=st.flags;let L=[];try{L=ch.beatKeys(st)||[];}catch(e){}
  const on=g2BeatHit();for(const k of L){const n=(f.bk&&f.bk[k.id])||0;if(n>=k.n)continue;const X=Math.round(k.c*TS+8-cam.x),Y=Math.round((k.r!=null?(k.r+1)*TS:(MAPS[M.id].ground||18)*TS)-18-cam.y);
    g.strokeStyle=on?'#ffe08a':'rgba(255,224,138,0.35)';g.lineWidth=on?2:1;g.beginPath();g.arc(X,Y,on?11:8,0,7);g.stroke();
    for(let i=0;i<k.n;i++){g.fillStyle=i<n?'#ffe08a':'rgba(255,255,255,0.25)';g.fillRect(X-k.n*3+i*6,Y+14,4,3);}
    if(k.label){g.font='bold 8px '+F;g.textAlign='center';g.fillStyle='#000';g.fillText(k.label,X+1,Y-14);g.fillStyle='#ffe08a';g.fillText(k.label,X,Y-15);}}};}
function g2BeatGuide(st){const ch=chOf(M.id);if(!ch||!ch.beatKeys)return null;const f=st.flags;const k=(ch.beatKeys(st)||[]).find(k=>!(f.bk&&f.bk[k.id]>=k.n));return k?{c:k.c,r:k.r,beatPress:true,label:k.label||'박자에 '+KT.repay}:null;}

/* ---------- 9장 · 꽃담의 선택 (꽃담 시점) ---------- */
const G29_NOTES=['도','레','미','파','솔','라'];
const G29F={beat:2.4};/* 렌즈 넘침: 호박 물줄기가 박자 셋마다 쏟아진다 */
function g29Fall(){const st=chs('g2c9');return M.id==='g2c9fall'&&st.b.flee&&!st.b.out;}
function g29Pour(){return (S.time%G29F.beat)<0.9;}
const G29_COL=[14,24,34,46,58,70,82,96,108,120];
g2Chapter({id:'g2c9',num:'2부 「바깥」 · 9장',title:'꽃담의 선택',short:'2부 9장',prev:'g2c8',pov:'kkotdam',g2party:[],
  maps:[
    {id:'g2c9lens',name:'란 · 렌즈 탑',cols:60,rows:44,theme:'g_lenstop',bright:0.5,ground:41,
      plats:[[4,20,37],[24,40,37],[40,56,33],[22,38,29],[4,20,25],[24,40,21],[40,56,17],[22,38,13],[14,46,9]],
      climbs:[[18,37,40],[38,33,36],[42,29,32],[24,25,28],[18,21,24],[38,17,20],[42,13,16],[30,9,12]],
      props:[[6,'pillar'],[54,'pillar']],start:{c:5,r:40},
      npcs:[{id:'kkotmom',c:10,r:36},{id:'lenskeeper',c:48,r:32}],
      spawns:[[30,40,'g_lensshard'],[46,40,'g_lensshard'],[12,36,'g_lensshard'],[48,32,'g_lensshard'],[30,28,'g_lensshard'],[12,24,'g_lensshard'],[32,20,'g_lensshard']]},
    {id:'g2c9fall',name:'렌즈 탑 → 항구 (렌즈 넘침)',cols:132,rows:22,theme:'g_harbor',bright:0.4,ground:18,
      plats:[[20,30,15],[50,60,15],[80,90,15],[104,114,15]],props:[[4,'pillar'],[40,'lamp'],[76,'pillar'],[126,'lamp']],start:{c:4,r:17}}],
  beats:[
    {id:'start',when:{map:'g2c9lens'},card:true,scene:[
      ['kkotdam','꽃담','(서른한 층, 열두 번째 칸이었다. 종이처럼, 꽃처럼 씨앗이 펴지며 한 여자가 나왔다.)'],
      ['kkotmom','꽃담 어머니','…돌아왔구나.'],
      ['kkotdam','꽃담','엄마.'],
      ['kkotmom','꽃담 어머니','너를 접지 않았지. 우리는 물가에 서는 사람들이야. 다들 접힐 때도 한 사람은 바깥을 봐야 해. 너는 젊었고, 눈이 밝았어. 그래서 네가 배를 탔어. 내가 태웠어. …바깥에서 뭘 봤니?'],
      ['kkotdam','꽃담','건네는 사람들이요.'],
      ['tesa','테사','섬이 서른여섯 개야. 맨 앞의 매듭섬이 항구에 닿기까지 사흘이야. 그런데 하제는 오늘 밤에 렌즈를 닫는대!']],
      fn:()=>{S.g2.dayN=Math.max(S.g2.dayN,30);},hint:'꽃담 시점 — 렌즈 꼭대기로. 렌즈 넘침 조각은 박자에 맞춰 치면 잘 깨진다'},
    {id:'top',when:{map:'g2c9lens',y:8},scene:[
      ['kkotmom','꽃담 어머니','자장가거든. 내려가는 쪽으로 부르면 껍질이 닫히고, 올라가는 쪽으로 부르면 열린대. 란에는 노래가 이것 하나뿐인데, 우리는 그걸 반만 부르고 살았네.'],
      ['kkotdam','꽃담','(꼭대기에서 해가 숨을 참고 있었다. 에이라의 얼음 끝에서 등불을 든 레나가 떠올랐다. \'돌려주러 올게요. 봄이 오면.\')'],
      ['kkotdam','꽃담','(다 닫지도, 다 열지도 않은 채였다. 꽃담은 올라가는 쪽으로 부르기 시작했다.)']],hint:'박자 밸브 — 박자(빛나는 원)에 맞춰 '+KT.repay+'을 눌러 여섯 음'},
    {id:'valve',when:{map:'g2c9lens',cond:()=>{const f=chs('g2c9').flags;return ((f.bk||{}).valve||0)>=6;}},flash:0.8,scene:[
      ['kkotdam','꽃담','(여섯 번째 음에서 멈췄다. 벌어진 틈으로 빛이 한 줄기 새어 나왔다.) 물가에 서는 사람이, 처음에게 건넨다.'],
      ['haze','하제','그 노래는 여는 노래가 아니야. 그건 재우는 노래야.'],
      ['kkotdam','꽃담','재우는 노래를 거꾸로 부르면 깨우는 노래예요.'],
      ['haze','하제','겨우 한 줄이야. 그걸로 기둥은 못 세워. 그런데 그 한 줄이 나가면 탑 하나가 늦어져. 거기 몇 명이 접혀 있는지 알아?'],
      ['kkotdam','꽃담','몰라요. 우리 아버지도 서른세 층에 있어요. 나도 세고 있어요, 하제. 그런데 저 빛은 받는 사람을 불렀어요. 나는…….']],go:{map:'g2c9fall',c:4,r:17}},
    {id:'flee',when:{map:'g2c9fall'},scene:[
      ['tesa','테사','물러나! 렌즈 박자가 바뀌었어. 저건 렌즈 박자로 넘친 빛이야. 박자를 잃은 거야. 저러면…….'],
      ['ina','이나','터져.']],
      hint:'B04 렌즈 넘침 — 물줄기가 쏟아지기 직전(주황 표시)엔 서지 말 것 · 오른쪽 끝 항구까지'},
    {id:'out',when:{map:'g2c9fall',x:[124,130]},scene:[
      ['kkotdam','꽃담','(호박빛 기둥이 항구 위로 솟구쳤다. 솟은 고임은 떨어지지 않고 하얀 빛줄기 쪽으로 흘렀다. 받는 사람 없는 빛이, 받는 사람 있는 빛을 알아본 것 같았다.)']],finish:true}],
  finish:{coin:7200,items:[['hp4',6],['mp3',10]],sub:'물가에 서는 사람이 처음에게 건넨다.',info:'꽃담 시점 · 박자 밸브 · B04 렌즈 넘침'},
  beatKeys(st){if(M.id!=='g2c9lens'||!st.b.top)return [];return [{id:'valve',c:30,r:8,n:6,label:'렌즈 밸브',notes:G29_NOTES}];},
  post(dt){if(!g29Fall()||S.state!=='play')return;const f=chs('g2c9').flags;if(!g29Pour()){f.hitT=0;return;}const cx=(P.x+P.w/2)/TS;
    for(const c of G29_COL)if(Math.abs(cx-c)<1.6&&S.time-(f.hitT||0)>0.9){f.hitT=S.time;const ch=C.seon;ch.hp=Math.max(1,ch.hp-Math.round(ch.st.hpMax*0.12));ch.L=Math.max(0,ch.L-Lmx(ch)*0.05);P.vx=-120;S.shake=4;floats.push({x:P.x+5,y:P.y-20,t:'호박 물줄기',life:0.8,col:'#ffb040'});}},
  things(cam){if(M.id!=='g2c9fall')return;const ph=S.time%G29F.beat,pour=ph<0.9,warn=ph>G29F.beat-0.6;for(const c of G29_COL){const X=Math.round(c*TS+8-cam.x);if(X<-30||X>UW+30)continue;
    if(pour){g.fillStyle='rgba(255,170,50,0.75)';g.fillRect(X-12,0,24,18*TS-cam.y);g.fillStyle='rgba(255,230,160,0.9)';for(let y=0;y<18*TS-cam.y;y+=9)g.fillRect(X-10+((S.time*40+y)%20|0),y,2,5);}
    else if(warn){g.fillStyle='rgba(255,140,40,0.35)';g.fillRect(X-12,18*TS-cam.y-6,24,6);}}},
  guide(st){if(M.id==='g2c9lens'){if(!st.b.top)return {c:30,r:8,label:'렌즈 꼭대기'};return g2BeatGuide(st);}if(g29Fall())return {c:127,label:'항구'};return null;}});

/* ---------- 겹건넴 (W 길게, 기획서 7-3) — 10장에서 열린다: 곁의 동료 전원에게 한 단씩, 하나당 비용 80% ---------- */
{const _pt=g2PartyTick;g2PartyTick=function(dt){_pt(dt);if(!g2On()||!S.g2||S.state!=='play')return;const G=S.g2;
  if(!keys.cmdOrder){G.dblT=0;G.dblUsed=false;return;}if(!G.dbl||G.dblUsed)return;G.dblT=(G.dblT||0)+dt;if(G.dblT<0.6)return;G.dblUsed=true;
  let n=0;for(const m of mates)if(!m.down&&m.stage<3&&g2GiveShort({target:m,free:true,quiet:true,costMul:0.8}))n++;if(n){g2Banner('겹건넴 · '+n+'명에게 한 단씩');g2SkFx(P.x+P.w/2,P.y+P.h/2,'255,236,180',120);}};}

/* ---------- 10장 · 묵은해 (B05) ---------- */
const G210_NAMES=[['어머니',8],['부두의 늙은 어부',18],['그릇 나르는 아이',28],['홈통지기',38],['젊은 렌즈지기',62],['탑 사람 둘',72],['접힌 층 (대답 없음)',84],['케달의 등잔',94]];
function g210Boss(){return enemies.find(e=>e.kind==='g_oldsun'&&!e.gone);}
function g210On(){return M.id==='g2c10harbor'&&!!chs('g2c10').bossOn&&!!g210Boss();}
function g210Knot(){const L=mates.filter(m=>!m.d.guest&&!g2Knotted(m.id));if(!L.length)return null;g2TieKnot(L[0].id);return L[0];}
g2Chapter({id:'g2c10',num:'2부 「바깥」 · 10장',title:'묵은해',short:'2부 10장',prev:'g2c9',
  g2party:()=>['kkotdam'].concat((S.g2.party||[]).filter(x=>x!=='kkotdam'&&MATES[x]&&!MATES[x].guest)).slice(0,3),
  maps:[
    {id:'g2c10harbor',name:'란 · 항구 바닥',cols:104,rows:24,theme:'g_harbor',bright:0.32,ground:20,
      plats:[[20,32,17],[70,82,17]],props:[[4,'ship'],[14,'lamp'],[46,'pillar'],[58,'pillar'],[90,'lamp'],[100,'ship']],start:{c:10,r:19},
      npcs:[{id:'miru',c:12,r:19,after:'start',before:'knot'},...G210_NAMES.map(([n,c],i)=>({id:i%2?'ranp':'ranchild',c,r:19,showIf:()=>!chDone('g2c10')}))]}],
  beats:[
    {id:'start',when:{map:'g2c10harbor'},card:true,scene:[
      ['kkotmom','꽃담 어머니','해야. …해가 하나 더 떴어.'],
      ['tesa','테사','묵은해……. 우리 집 지하 창고 맨 안쪽에, 해를 넘기고 또 넘기면서 아무도 안 쓴 등잔이 하나 있었거든. 오래되면 무거워져. 옆 등잔의 빛까지 끌어당기고. 저건 그게 저만큼 커진 거야.'],
      ['dawn','새벽','저게 당겨. 꽃담 누나 빛도, 나도.'],
      ['tesa','테사','(\'빌린 자: 란. 빌린 것: 묵은해.\' 적자마자 줄이 하나 더 묶이며 더 무거워졌다.) …빌렸다고 적으면 묶이는 거야.'],
      ['kkotdam','꽃담','그만해요! 저건 재울 수가 없어요! 한 번도 깨어 있었던 적이 없잖아요!']],hint:'미루에게 — 매듭'},
    {id:'knot',when:{map:'g2c10harbor',talk:'miru'},scene:[
      ['echo','에코','저건 아무도 안 불러. 저 안에 부르는 소리가 없어. 하나도.'],
      ['miru','미루','이름을 불러! 빛을 붓지 말고, 재우지도 말고, 누구한테 주는지 이름을 부르라고요! 불러서 건네라고요!'],
      ['kkotmom','꽃담 어머니','물가에 서는 사람이 딸에게 건넨다.'],
      ['ina','이나','이나가 에코에게 건넨다.'],
      ['miru','미루','미루가 새벽에게 건넨다. …고람, 매듭을 부탁해!']],
      fn:()=>{g210Knot();g210Knot();},toast:'매듭 둘 — 매듭 있는 동료를 앞에, 없는 동료는 뒤로('+KT.cmdRally+' 모여)',hint:'B05 묵은해 — 2초마다 매듭 없는 동료의 빛을 당긴다 · 부두 사람 앞에서 '+KT.repay+' 길게 = 이름 부르기(막 −10%)'},
    {id:'boss',when:{map:'g2c10harbor',x:[2,100]},boss:{mob:'g_oldsun',c:52,r:12},
      after:[
      ['tesa','테사','줄고 있어!'],
      ['haze','하제','저건 나를 보고 오는 거야. 렌즈는 내 박자로 돌아. 넘친 건 저를 넘치게 한 쪽을 찾아가. …너는 물가에 서는 사람이잖아. 물가에 서 있어. 물에 들어오지 말고.'],
      ['miru','미루','(하제가 묵은해를 제 쪽으로 끌어당겼다. 탁한 호박빛이 하제를 덮쳤다. 천 년 만에 처음으로 렌즈가 멈췄다.)'],
      ['dawn','새벽','아무도 안 불렀어. 하제는. 아무도.'],
      ['miru','미루','…그럼 내가 부를게. 너를. 계속 부를게. 안 쉬고 부를게. 그러니까…….'],
      ['dawn','새벽','응. 계속 불러 줘. 그럼 돌아올게.']],finish:true}],
  finish:{coin:9000,items:[['hp4',8],['mp3',12]],sub:'"계속 불러 줘. 그럼 돌아올게."',info:'B05 묵은해 · 매듭 칸 5 · 겹건넴 ('+KT.cmdOrder+' 길게)'},
  g2after(){for(const id of S.g2.rost||[])if(MATES[id]&&!MATES[id].guest){S.g2.mknot=S.g2.mknot||{};S.g2.mknot[id]=1;}S.g2.knotMax=Math.max(S.g2.knotMax,5);S.g2.dbl=1;},
  spots(st){if(!g210On())return [];return G210_NAMES.map(([n,c],i)=>({id:'nm'+i,c,sec:1,label:n,col:'#ffe2a6',say:i===6?'(대답이 없다. 그래도 씨앗이 따뜻해진다)':'"'+n+'에게 건넨다"',
    done:()=>{const e=g210Boss();if(e&&e.makMax){e.mak=Math.max(0,e.mak-e.makMax*0.1);e.makT=S.time;}const m=g210Knot();g2Banner('실이 끊겼다 · 막 −10%'+(m?' · '+m.d.name+' 매듭':''));}}));},
  post(dt){if(!g210On()||S.state!=='play')return;const f=chs('g2c10').flags,e=g210Boss();e.g2boss=true;if(e.gb){e.x=e.gb.home;e.vx=0;e.vy=0;e.y=20*TS-e.h-4+Math.sin(S.time*1.2)*3;}
    f.pullT=(f.pullT||0)+dt;f.songT=(f.songT||0)+dt;
    if(f.songT>=6){f.songT=0;f.grow=Math.min(10,(f.grow||0)+1);g2Banner('렌즈지기 노래 — 묵은해가 박자를 따라 커진다');}
    if(f.pullT>=2){f.pullT=0;const kk=mates.find(m=>m.id==='kkotdam'&&m.pullImm>0&&S.g2.beatT>S.time);
      if(S.g2.pullImm>S.time||kk){if(kk)kk.pullImm--;floats.push({x:e.x+e.w/2,y:e.y+e.h+6,t:'당김 무효',life:0.8,col:'#ffe08a'});return;}
      const ex=e.x+e.w/2;let n=0;for(const m of mates){if(m.down||g2Knotted(m.id))continue;if(m.stage>0){m.stage--;n++;}const d=Math.sign(ex-(m.x+m.w/2));m.x+=d*40;g2fx.push({k:'pull',m,t:0.5,T:0.5,x:ex,y:e.y+e.h/2});}
      const c=C.seon;c.L=Math.max(0,c.L-Lmx(c)*0.05*(1+(f.grow||0)*0.05));if(n)floats.push({x:ex,y:e.y+e.h+6,t:'당김 · 빛 −'+n,life:0.8,col:'#ffb070'});}
    /* 60% · 40%: 묵은해가 다시 감긴다 — 막이 30% 돌아오고, 매듭 둘이 미지근해진다(6초 뒤 미루가 다시 맨다) */
    for(const th of [0.6,0.4])if(e.hp<=e.hpMax*th&&!(f.wrap||{})[th]){f.wrap=f.wrap||{};f.wrap[th]=1;e.mak=Math.round(e.makMax*0.3);e.makT=S.time;S.shake=6;
      const L=mates.filter(m=>g2Knotted(m.id)&&m.id!=='kkotdam').slice(0,2);for(const m of L){delete S.g2.mknot[m.id];m.reknotT=6;}g2Banner('묵은해가 다시 감긴다 — 막 30% · 매듭이 미지근해졌다 (6초 뒤 미루가 다시 맨다)');}
    for(const m of mates)if(m.reknotT>0){m.reknotT-=dt;if(m.reknotT<=0)g2TieKnot(m.id);}
    if(e.hp<=e.hpMax*0.2&&!e.gone){e.hp=0;harvest(e,true);}},
  things(cam){if(!g210On())return;const e=g210Boss();const ex=e.x+e.w/2-cam.x,ey=e.y+e.h/2-cam.y;g.lineWidth=1;
    for(const m of mates){if(m.down)continue;const k=g2Knotted(m.id);g.strokeStyle=k?'rgba(255,242,200,0.25)':'rgba(255,170,60,'+(0.35+0.3*Math.sin(S.time*6))+')';g.beginPath();g.moveTo(ex,ey);g.quadraticCurveTo((ex+m.x-cam.x)/2,ey+40,m.x+m.w/2-cam.x,m.y-cam.y);g.stroke();
      if(k){g.fillStyle='#fff2c8';g.fillRect(Math.round(m.x+m.w/2-cam.x-2),Math.round(m.y-cam.y-14),4,4);}}
    const R=e.w*0.6*(1+(chs('g2c10').flags.grow||0)*0.03);g.strokeStyle='rgba(232,192,112,0.35)';g.beginPath();g.arc(ex,ey,R,S.time%6.28,S.time%6.28+5);g.stroke();},
  hud(){if(!g210On())return;const f=chs('g2c10').flags,n=Object.keys(f.hd||{}).length,k=mates.filter(m=>g2Knotted(m.id)).length,t=2-(f.pullT||0);
    otxt('이름 '+n+'/8 · 매듭 '+k+'/'+mates.filter(m=>!m.d.guest).length+' · 당김까지 '+t.toFixed(1)+'초',480,88,13,'#ffe2a6','#000000','center','800');},
  guide(st){if(M.id!=='g2c10harbor')return null;if(!st.b.knot)return {c:12,label:'미루'};if(g210On()){const s=g2Spots()[0];if(s&&C.seon.L>Lmx(C.seon)*0.25)return {c:s.c,hold:true,label:s.label};}return null;}});
{const _um=updateMob;updateMob=function(e,dt){if(e.kind==='g_oldsun'&&e.gb){e.vx=0;e.vy=0;e.flash=Math.max(0,(e.flash||0)-dt);elStatusTick(e,dt,e.x);return;}return _um(e,dt);};}
/* 묵은해는 고정(공중) — 동료 공격이 닿도록 아래로 넓은 몸 */
defMob('g_oldsun',Object.assign({},MOBS.g_oldsun,{bw:34,bh:30,fly:true,summon:'g_harbordrop'}));

/* ---------- 11장 · 넓어지는 원 (B06 묵은해 · 안) ---------- */
const G211_ROOMS=[{c:16,nm:'렌즈',say:'(란은 캄캄했다. 열두 살 난 마른 아이가 맨발로 렌즈에 올라 뼈 잔에 빛 한 줌을 떴다. 천 년 만에 지나간 해가 흘리고 간 빛이었다.)'},
  {c:42,nm:'누나의 방',say:'(접힌 지 얼마 안 된 쌍둥이 누나의 씨앗에 빛을 부었다. 작은 손, 동그란 이마, 한쪽 눈. 그 눈이 하제를 알아보고 웃으려고 했다. 거기서 잔이 비었다.)'},
  {c:68,nm:'요람섬',say:'(\'반만 펴진 것은 란에 둘 수 없다.\' 하제는 작은 뼈배에 누나를 안고 바다를 건넜다. 빈 요람 수천 개가 바람도 없는데 흔들리고 있었다.)'},
  {c:94,nm:'빈 요람',say:'(반쪽 손이 하제의 손가락을 잡았다. 하제는 누나의 이름을 부르고, 요람 끈의 매듭에 그 이름을 묶어 두고 왔다. 그날 뒤로 누구에게도 건네지 않았다.)'}];
function g211Ritual(){const f=chs('g2c11').flags,n=f.rt||0;const Q=[
  ['dawn','새벽','(하제 앞에 원을 그리고 점을 찍었다. 처음, 녹스, 아르타.) 란은 어디에 놓을까?',[['원 밖, 그대로',0],['원 위, 녹스와 아르타 사이',1]],'그럼 또 바깥의 점이야. 열다섯 해 전처럼.'],
  ['haze','하제','원이 넓어지면 해가 엷어져. 몇 해가 걸릴지 몰라. 테사는 두 해라고 셌지만, 열 해일 수도 있어.',[['그래도 넓힌다. 매해 석 달, 엷어도 안 끊기게',1],['란을 다 깨울 때까지 해를 둔다',0]],'그건 내가 그리던 원이야. 닫힌 원.'],
  ['dawn','새벽','그럼 원의 끝은?',[['잇는다',0],['손가락 한 마디만큼 벌려 둔다',1]],'루센의 아이들이 그랬어. 원이 닫혀 버리면 안 돌아올 것 같다고.'],
  ['haze','하제','처음 받은 사람은 사흘을 못 자고 나흘째에 틈을 막았어. 무서워서. …나도 무서워.',[['"하제는 내가 부를게."',1],['"무서워하지 마."',0]],'(하제의 가슴 빛이 다시 멈추었다. 누구도 그 이름을 부르지 않았으니까.)']];
  if(n>=Q.length){f.ritual=1;return;}const [who,nm,q,ops,bad]=Q[n];
  talk(who,nm,[q],ops.map(([l,ok])=>({label:l,good:!!ok,fn:()=>{if(ok){f.rt=n+1;floats.push({x:P.x+5,y:P.y-20,t:'원 '+(n+1)+'/4',life:1,col:'#fff2c8'});g211Ritual();}else talk(who,nm,[bad],null,g211Ritual);}})));}
g2Chapter({id:'g2c11',num:'2부 「바깥」 · 11장',title:'넓어지는 원',short:'2부 11장',prev:'g2c10',
  maps:[
    {id:'g2c11inside',name:'묵은해 속 · 하제의 기억',cols:112,rows:22,theme:'g_inside',bright:0.4,ground:18,
      plats:[[8,22,15],[34,48,15],[60,74,15],[86,100,15]],props:[[4,'pillar'],[28,'ship'],[54,'bone'],[80,'bone'],[106,'pillar']],pools:[[24,28],[50,54],[76,80]],start:{c:4,r:17},
      npcs:[{id:'haze',c:104,r:17}],
      spawns:[[20,17,'g_harbordrop'],[44,17,'g_harbordrop'],[70,17,'g_harbordrop'],[96,17,'g_harbordrop']]},
    {id:'g2c11lens',name:'란 · 렌즈 꼭대기 (열두 음)',cols:70,rows:22,theme:'g_lenstop',bright:0.6,ground:18,safe:true,
      props:[[10,'pillar'],[35,'lamp'],[60,'pillar']],start:{c:6,r:17}}],
  beats:[
    {id:'start',when:{map:'g2c11inside'},card:true,scene:[
      ['dawn','새벽','(안은 조용하고 미지근했다. 빛이 탁해서 손을 뻗으면 손끝이 흐릿했다.)'],
      ['miru','미루','새벽. …새벽.'],
      ['dawn','새벽','(두꺼운 벽 너머에서 들리는 것 같았다. 한 번 부르고, 숨을 쉬고, 또 불렀다. 돌아갈 길은 걱정하지 않았다.)'],
      ['haze','하제','오지 마. 셈이 틀려.'],
      ['dawn','새벽','벌써 왔어.']],
      hint:'방마다 하제의 기억 거품을 줍고('+KT.repay+' 길게) — 웅덩이는 무겁다, 동료를 앞세워 건너자'},
    {id:'rooms',when:{map:'g2c11inside',cond:()=>(chs('g2c11').flags.hdN||0)>=4},flash:0.4,scene:[
      ['dawn','새벽','(열두 살의 하제가 접혀 있는 쌍둥이 누나에게 몰래 빛을 부었다. 작은 손과 동그란 이마, 한쪽 눈이 나왔다. 웃으려고 했다. 그때 잔이 비었다.)'],
      ['dawn','새벽','(\'반만 펴진 것은 란에 둘 수 없다.\' 하제는 혼자 배를 저어 누나를 요람섬의 요람에 눕혔다. 반쪽 손이 하제의 손가락을 잡았다.)'],
      ['dawn','새벽','(돌아오는 배 안에서 하제는 뼈 판에 한 줄을 새겼다. \'엷은 해로는 아무도 깨울 수 없다.\')'],
      ['haze','하제','…봤구나. 그래서 닫으려는 거야. 요람이 그만큼 없어.']],hint:'하제에게 (오른쪽 끝)'},
    {id:'ritual',when:{map:'g2c11inside',talk:'haze'},fn:()=>g211Ritual()},
    {id:'widen',when:{map:'g2c11inside',cond:()=>!!chs('g2c11').flags.ritual},flash:1,scene:[
      ['dawn','새벽','요람섬이 오고 있어. 누나가 거기 있지?'],
      ['haze','하제','몰라. 세 번 가 봤어. 네 번째로 갔을 때는 섬이 없었어. 해가 돌기 시작하고 나서 떠내려간 거야. 그 뒤로 열다섯 해를 렌즈 앞에서 셈만 했지.'],
      ['dawn','새벽','하제. 그거, 엷어서 그런 게 아니야. 잔이 비었어. 끊겨서 멈춘 거야. 엷어도 안 끊기면 끝까지 펴져. 느리게라도. 해가 매해 오면 돼. 란이 원 안에 있으면.'],
      ['dawn','새벽','란도 기둥에 매달리게 돼. 볼모 말고, 그냥 매달리는 거. 그러면 누가 떨어져도 다 같이 안 떨어진대. …하제도 무서워?'],
      ['haze','하제','응.'],
      ['dawn','새벽','나도 무서워. 그런데 미루가 계속 불러 주잖아. 들려? 하제는 내가 부를게. 아무도 안 부르면 내가 부를게.'],
      ['haze','하제','(벌어진 원 위에 손바닥을 얹고) …란이, 처음에게 건넨다.']],go:{map:'g2c11lens',c:6,r:17}},
    {id:'song',when:{map:'g2c11lens'},scene:[
      ['tesa','테사','네가 써. 우리 아버지가 등잔을 주면서 세지 말랬어. 가지려고 세지 말라는 말이었어. 네 걸 내가 가져다 세면 그것도 가지는 거잖아.'],
      ['haze','하제','\'란이 처음에게 건넨다 — 처음 받은 것을.\''],
      ['haze','하제','(멈춘 렌즈 앞에 서서 꽃담을 보며) 일곱 번째부터야. 여섯 번째까지 네가 불렀으니까.']],
      hint:'열두 음 — 꽃담·하제·렌즈지기와 함께, 박자에 맞춰 '+KT.repay+' (일곱째 음부터)'},
    {id:'open',when:{map:'g2c11lens',cond:()=>((chs('g2c11').flags.bk||{}).song||0)>=6},flash:1.2,scene:[
      ['dawn','새벽','(열두 번째는 새벽도 불렀다. 노래를 모르는데도 부를 수 있었다. 마지막 음은 숨을 내쉬는 소리였다. 해가 움직이기 시작했다. 아르타 쪽으로, 원을 따라.)'],
      ['haze','하제','잠깐만….'],
      ['dawn','새벽','(하제는 뜨거운 뼈 바닥에 누워 눈을 감았다. 이름을 불러도 깨지 않았다. 가슴의 빛만 대답하듯 한 번 돌았다. 새벽의 약손가락과 새끼손가락은 돌아오지 않았다.)'],
      ['dawn','새벽','(공허 가장자리의 가장 높은 섬도 그 빛을 보았다. 수천 개의 요람 가운데 하나에서 반쪽 손이 나와 끈을 쥐었다. 섬이 움직이기 시작했다.)']],
      fn:()=>{S.g2.unravel=0;S.g2.tilt=0;calc(C.seon);},finish:true}],
  finish:{coin:9600,items:[['hp4',8],['mp4',4]],sub:'란이 처음에게 건넨다 — 처음 받은 것을.',info:'B06 묵은해 · 안 · 몸 풀림이 멈췄다 · 해가 다시 돈다'},
  spots(st){if(M.id!=='g2c11inside')return [];const n=(st.flags.hdN||0);const r=G211_ROOMS[n];return r?[{id:'rm'+n,c:r.c,sec:1.5,label:'기억 · '+r.nm,col:'#fff0c8',say:r.say}]:[];},
  beatKeys(st){if(M.id!=='g2c11lens')return [];return [{id:'song',c:35,n:6,label:'열두 음 (7~12)',notes:['일곱','여덟','아홉','열','열하나','열둘 — 숨']}];},
  guide(st){if(M.id==='g2c11inside'){if(!st.b.rooms)return g2SpotGuide(st);if(!st.b.ritual)return {c:104,label:'하제'};}if(M.id==='g2c11lens')return g2BeatGuide(st);return null;}});
{const _md=mateDmg;mateDmg=function(m,mult,e){/* 11장 웅덩이: 무거운 호박빛 — 웅덩이 위 동료는 힘이 빠진다 */let v=_md(m,mult,e);if(M.id==='g2c11inside'&&m&&g2PoolAt(m.x+m.w/2))v*=0.6;return v;};}

/* ---------- 12장 · 바깥의 바깥 (2부 끝) ---------- */
function g212Draw(){const f=chs('g2c12').flags,n=f.dr||0;const Q=[
  ['miru','미루','(물방울이 떨어지는 자리도, 고운 모래 바닥도 열다섯 해 전과 똑같았다.) 점부터 찍자. 순서대로.',[['처음 → 녹스 → 아르타',0],['처음 → 녹스 → 란 → 아르타',1]],'란이 빠졌어. 이제 원 위에 있어.'],
  ['miru','미루','가운데에는?',[['비워 둔다',0],['기둥 점 하나, 그리고 바퀴살',1]],'매듭섬에서 그렸잖아. 다른 모든 것이 거기에 매달려 있어.'],
  ['dawn','새벽','(원의 두 끝이 아직 이어지지 않은 틈 위에 손바닥을 얹었다.)',[['"이제 닫자."',0],['"닫지 마. 바깥이 아직 있어."',1]],'(미루의 손가락이 멈췄다.) …잠깐. 매듭섬도, 요람섬도, 공허 바닥에 가라앉은 것들도 아직 바깥에 있잖아.']];
  if(n>=Q.length){f.drawn=1;return;}const [who,nm,q,ops,bad]=Q[n];
  talk(who,nm,[q],ops.map(([l,ok])=>({label:l,good:!!ok,fn:()=>{if(ok){f.dr=n+1;floats.push({x:P.x+5,y:P.y-20,t:'수첩 '+(n+1)+'/3',life:1,col:'#ffe08a'});g212Draw();}else talk(who,nm,[bad],null,g212Draw);}})));}
g2Chapter({id:'g2c12',num:'2부 「바깥」 · 12장',title:'바깥의 바깥',short:'2부 12장',prev:'g2c11',
  maps:[
    {id:'g2c12ran',name:'란 · 해 떠난 항구',cols:96,rows:22,theme:'g_ranport',bright:0.45,ground:18,safe:true,
      props:[[4,'ship'],[20,'stall'],[40,'pillar'],[60,'lamp'],[80,'stall']],start:{c:8,r:17},
      npcs:[{id:'kkotdam',c:44,r:17},{id:'haze',c:70,r:17,after:'kkot'},{id:'goram',c:24,r:17},{id:'ranchild',c:30,r:17}],
      portals:[{c:94,r:17,to:'g2c12void',label:'뼈배 — 귀로',need:'haze'}]},
    {id:'g2c12void',name:'공허 귀로 (아흐레)',cols:110,rows:22,theme:'g_voiddeck',bright:0.32,ground:18,
      plats:[[24,34,15],[56,66,15],[84,94,15]],props:[[6,'ship'],[50,'lamp'],[104,'ship']],start:{c:6,r:17},
      spawns:[[30,17,'g_harbordrop'],[48,17,'g_deckdrop'],[70,17,'g_harbordrop'],[88,17,'g_deckdrop']]},
    {id:'g2c12home',name:'루센 · 썰물 동굴',cols:80,rows:22,theme:'lusen_dusk',bright:0.36,ground:18,safe:true,
      props:[[8,'rock'],[30,'lamp'],[56,'rock'],[72,'bone']],start:{c:6,r:17},npcs:[{id:'nel',c:16,r:17}]}],
  beats:[
    {id:'start',when:{map:'g2c12ran'},card:true,scene:[
      ['goram','고람','(사흘 만에 일어나 다시 그물 바늘을 잡았다.) 떠날 채비는 끝났다. 인사할 사람이 있으면 하고 와라.']],hint:'꽃담에게'},
    {id:'kkot',when:{map:'g2c12ran',talk:'kkotdam'},scene:[
      ['kkotdam','꽃담','저는 남을게요. 아버지가 아직 서른세 층에 있어요. 그리고 렌즈지기들이 올라가는 쪽 노래를 배우고 싶대요. 가르쳐 줄 사람이 엄마하고 저밖에 없거든요.'],
      ['miru','미루','레나 언니한테는 뭐라고 해요?'],
      ['kkotdam','꽃담','두 번째 쪽지예요. 첫 번째는 계속 가지고 있어 줘요. 그건 아직 안 끝났으니까. 이건 레나한테 전해 주고요.'],
      ['dawn','새벽','(한 줄이었다.) \'봄은 매해 와요. 이제는.\'']],toast:'꽃담은 란에 남는다 — 동료로는 계속 부를 수 있다 ('+KT.g2Mates+' 편성)',hint:'하제에게'},
    {id:'haze',when:{map:'g2c12ran',talk:'haze'},scene:[
      ['haze','하제','요람섬은 해를 따라갔어. 나는 못 가. 탑도 봐야 하고, 해가 얼마나 진한지도 매해 재야 하니까. …누나를 만나면…….'],
      ['dawn','새벽','불러 줄게. 이름은 네가 거기 묶어 뒀으니까 나는 몰라. 그럼 \'하제의 누나\'라고 부를게.'],
      ['haze','하제','(미루를 보며) 그 줄 말이야. 이어졌어. 늦었지만.']],hint:'뼈배로 (오른쪽 끝) — 귀로'},
    {id:'void',when:{map:'g2c12void',x:[40,70]},scene:[
      ['ina','이나','기다리는 것 같아. 먹지도 않고 내쉬지도 않고. 말을 걸어 놓고 대답을 기다리는 것처럼.'],
      ['tesa','테사','길이 짧아졌어. 섬들이 빠져나온 만큼 공허가 오그라든 거야.'],
      ['dawn','새벽','(엿새째 밤, 새벽이 하늘을 가리켰다.) 네 개야.'],
      ['tesa','테사','\'해의 진하기 — 엷어짐. 얼마인지는 녹스 서기들에게 물을 것.\' …그래도 네 개.']]},
    {id:'land',when:{map:'g2c12void',x:[100,108]},go:{map:'g2c12home',c:6,r:17},scene:[
      ['nelkid','셋','빈손 아니어도 돌아오라고 했잖아!'],
      ['dawn','새벽','빈손 아니야. 이거 다 누가 준 거야. 이건 고람이 준 거. 이건 미루. 이건……. 스물두 개야.'],
      ['miru','미루','(미루는 혼자 썰물 동굴로 들어갔다. 열다섯 해의 물이 지워 버린 모래 위에, 전보다 넓게 원을 그리려고. 이번에는 점을 빼지 않았다.)']]},
    {id:'cave',when:{map:'g2c12home',at:{c:40,r:17,label:'썰물 동굴의 원'}},fn:()=>g212Draw()},
    {id:'drawn',when:{map:'g2c12home',cond:()=>!!chs('g2c12').flags.drawn},flash:0.6,shake:0.6,scene:[
      ['dawn','새벽','닫지 마. 여기는 남겨 두자. 바깥이 아직 있잖아. 닫아 버리면 또 누가 바깥에서 천 년 기다릴 거야.'],
      ['ina','이나','미루, 나와 봐. 바다가……. 에코한테서 뭘 가져가고 있어!'],
      ['miru','미루','(바다 위 하늘에 커다란 섬이 걸려 있었다. 파도도 바람도 등대의 불꽃도 멎었다. 바다가 숨을 들이마셨다. 그리고 에코의 목소리로 불렀다.)'],
      ['','바다','바다: 세온.'],
      ['miru','미루','(손안에서 새벽의 팔이 조금 움직였다. 새벽이 천천히 고개를 돌려 바다를 보았다. 대답하려는 사람처럼.)']],finish:true}],
  finish:{coin:12000,items:[['hp4',10],['mp4',6]],sub:'2부 「바깥」 끝 — 바다가 "세온"을 불렀다.',info:'2부 끝 · 란 · 공허 · 죽은 섬 자유 출입 · 3부 「메아리」로'},
  g2after(){S.g2.dayN=0;S.g2.tilt=0;},
  guide(st){if(M.id==='g2c12ran'){if(!st.b.kkot)return {c:44,label:'꽃담'};if(!st.b.haze)return {c:70,label:'하제'};return {c:94,label:'뼈배'};}if(M.id==='g2c12void')return st.b.void?{c:104,label:'루센'}:{c:55,label:'귀로'};
    if(M.id==='g2c12home'&&!st.b.cave)return {c:40,label:'썰물 동굴'};return null;}});
