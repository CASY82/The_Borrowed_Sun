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
function g2BeatGuide(st){const ch=chOf(M.id);if(!ch||!ch.beatKeys)return null;const f=st.flags;const k=(ch.beatKeys(st)||[]).find(k=>!(f.bk&&f.bk[k.id]>=k.n));return k?{c:k.c,r:k.r,beatPress:true,label:k.label||'박자에 R'}:null;}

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
      ['kkotdam','꽃담','(꽃담의 눈으로. 닷새를 계단참에서 잤다.) 서른한 층 열두 번째 칸. 가장자리에 어릴 때 손톱으로 낸 흠이 있어요. 기억은 안 나는데, 손끝이 알아요.'],
      ['kkotmom','꽃담 어머니','(첫 숨, 기침, 해 쪽으로 빈 손바닥. 그리고 문 앞의 꽃담을 오래 본다. 란 이름을 부른다. 천 년 동안 안 쓴 혀로 더듬더듬.) …많이 컸구나.'],['kkotdam','꽃담','(무릎이 꺾인다. 저도 모르게 에이라 말이 나온다.) 엄마.'],
      ['kkotmom','꽃담 어머니','너만은 접지 않았단다. 우리 가문은 물가에 서는 사람들이니까. 모두 씨앗으로 잠들 때, 한 사람은 깨어 바깥을 봐야 했어. 해가 돌아오는지, 누가 찾아오는지. 그래서 너를 배에 태워 보냈지. 작지만 눈이 밝은 아이였거든.'],
      ['kkotdam','꽃담','(바깥에서 무엇을 보았느냐는 물음에.) 서로에게 빛을 건네는 사람들이요. …(섬들이 온다는 외침. 부두에서 하제가 렌즈지기들에게 말한다.) 하제가 오늘 밤 렌즈를 완전히 닫겠대요. 닫는 노래를 한 겹 더 불러서요.'],
      ['kkotdam','꽃담','(부두 끝에서 어머니가 열두 음 자장가를 흥얼거린다. 앞의 네 음은 에이라에서 혼자 흥얼거리던 그 음이다.) 아이를 재울 땐 음을 내리고, 렌즈도 내리면 닫히고 올리면 열린대요. 란에 노래는 이거 하나뿐이래요. …먼저 올라갈 거예요.']],
      fn:()=>{S.g2.dayN=Math.max(S.g2.dayN,30);},hint:'꽃담 시점 — 렌즈 꼭대기로. 렌즈 넘침 조각은 박자에 맞춰 치면 잘 깨진다'},
    {id:'top',when:{map:'g2c9lens',y:8},scene:[
      ['kkotdam','꽃담','(렌즈 꼭대기. 맨발에 뼈 계단이 뜨겁다. 아버지는 이틀 뒤에 깬다. 레나는 봄이 와야 만난다. "돌려주러 올게요. 봄이 오면.") 다 닫을 수도, 다 열 수도 없어요. 저는 물가에 서는 사람이니까.'],
      ['kkotdam','꽃담','(렌즈 가장자리에 손바닥을 얹고, 음을 위로 올리며 부른다.) 첫 음, 둘, 셋, 넷… 여섯 음까지만. 절반만요.']],hint:'박자 밸브 — 박자(빛나는 원)에 맞춰 R을 눌러 여섯 음'},
    {id:'valve',when:{map:'g2c9lens',cond:()=>{const f=chs('g2c9').flags;return ((f.bk||{}).valve||0)>=6;}},flash:0.8,scene:[
      ['kkotdam','꽃담','(렌즈 껍질에 가느다란 금이 갔다. 틈으로 하얀 빛 줄기 하나가 처음 쪽으로 곧게 뻗는다. 눈물이 난다. 빛이 너무 눈부셔서라고 생각한다.)'],['kkotdam','꽃담','(란 말로, 그리고 에이라 말로.) 물가에 서는 사람이 처음에게 건넨다.'],
      ['haze','하제','(가슴 빛이 렌즈와 박자를 놓쳤다. 맨발로 바깥 계단을 내달려 올라온다.) 그 노래는 여는 노래가 아니다. 천 년 동안 렌즈를 재우던 노래다. …고작 한 줄이다. 한 줄로는 기둥이 못 선다. 그만큼 탑 하나가 늦게 깬다. 그 탑에 몇 명이 접혀 있는지 아느냐?'],
      ['kkotdam','꽃담','몰라요. 셈지기님은 아시겠죠. 우리 아빠는 서른세 층이에요. 이틀 더. 저도 그걸 세고 있어요. 하지만 저 빛엔 받는 사람이 있어요. 제가 이름을 불렀으니까요.'],
      ['haze','하제','(그때 바다가 꺼진다. 항구의 고임이 한 점으로 가라앉았다가, 기둥처럼 하늘로 솟는다. 처음으로 셈할 수 없는 얼굴.) …렌즈 박자가 바뀌어서 넘친다. 내려가라. 지금.']],go:{map:'g2c9fall',c:4,r:17}},
    {id:'flee',when:{map:'g2c9fall'},scene:[['kkotdam','꽃담','(솟은 고임이 하얀 줄기를 향해 탑 쪽으로 쏟아진다. 주인을 잃은 빛이 주인 있는 빛을 알아본 것처럼.) 쏟아지는 틈을 읽어야 해요.']],
      hint:'B04 렌즈 넘침 — 물줄기가 쏟아지기 직전(주황 표시)엔 서지 말 것 · 오른쪽 끝 항구까지'},
    {id:'out',when:{map:'g2c9fall',x:[124,130]},scene:[
      ['kkotdam','꽃담','(항구. 숨을 쉰다. 뒤에서 렌즈 탑의 하얀 줄기가 아직 서 있다.)'],
      ['miru','미루','(달려와 꽃담을 붙잡는다.) 새벽 실이 하나 느슨해졌어. 하얀 쪽 실. 누가 옆에 줄 하나를 덧대 맨 것처럼.'],
      ['kkotdam','꽃담','아빠는 서른세 층이에요. 이틀 더.']],finish:true}],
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
      ['dawn','새벽','(솟은 고임이 렌즈 탑 절반 높이에서 멈추더니, 스스로를 감아 탑 사이 하늘 한복판에 구체를 이룬다. 빛이 안으로만 감겨, 빛나면서도 주변을 더 어둡게 한다. 탁하고 무겁다. 오래 둔 등잔 기름 같다. 속에 뼈 그릇 조각과, 동쪽 탑에서 비어 버린 씨앗들이 떠 있다.)'],
      ['tesa','테사','(까진 무릎으로 장부를 끌어안는다.) 묵은해… 카논에서는 저걸 묵은해라고 불렀어요. 우리 집 창고 맨 안쪽, 아무도 안 쓰던 등잔. 빛은 썩지는 않아도 오래 고이면 무거워져요. 어느 무게를 넘으면 옆 등잔 빛까지 끌어당기고요. 그게 저만큼 자란 거예요.'],
      ['dawn','새벽','(창마다 호박빛 실로 빛이 빨려 간다. 새벽의 실은 세 갈래가 됐다. 하얀 쪽, 섬들 쪽, 그리고 머리 위 묵은해. 셋째가 가장 굵다.) 당겨요… 저게 끌어당겨요. 꽃담 누나 빛도, 나도.'],
      ['tesa','테사','(추심관에게 배운 대로 장부에 적는다.) "빌린 자: 란. 빌린 것: 묵은해." —(줄이 이어지자 묵은해가 오히려 부풀고, 테사의 손끝에서 빛이 빨려 간다. 이나가 손목을 쳐낸다. 적은 줄 둘레에 저절로 묶음 표시가 생겼다.) …고인 빛을 빌렸다고 적으면 묶는 줄만 하나 늘어요.'],
      ['kkotdam','꽃담','(렌즈지기 셋이 닫는 노래를 부르자, 묵은해가 빛의 박동으로 그 가락을 따라 한다. 렌즈지기 하나가 가슴을 움켜쥐고 쓰러진다.) 그만해요! 저건 재울 수 없어요! 한 번도 깨어 있던 적이 없으니까요!'],
      ['echo','에코','(따라 하려다 입을 다문다.) 저건… 아무도 부르지 않아.']],hint:'미루에게 — 매듭'},
    {id:'knot',when:{map:'g2c10harbor',talk:'miru'},scene:[
      ['miru','미루','(매듭에 든 빛은 끌려가지 않는다. 주인 없이 풀린 실만 당겨진다.) 고람 손은 이제 안 돼. 매듭은 내가 맬게. …서로의 이름을 불러! 꽃담아, 통역해 줘! 빛을 그냥 내놓지 말고, 누구한테 주는지 이름을 불러서 건네라고!'],
      ['miru','미루','(새벽의 매듭투성이 손을 꽉 잡는다.) 미루가 새벽에게 건넨다. …실이 아직 둘 남았어. 이름을 불러서 끊을 때마다 하나씩 더 맬게.']],
      fn:()=>{g210Knot();g210Knot();},toast:'매듭 둘 — 매듭 있는 동료를 앞에, 없는 동료는 뒤로(G 모여)',hint:'B05 묵은해 — 2초마다 매듭 없는 동료의 빛을 당긴다 · 부두 사람 앞에서 R 길게 = 이름 부르기(막 −10%)'},
    {id:'boss',when:{map:'g2c10harbor',x:[2,100]},boss:{mob:'g_oldsun',c:52,r:12},
      after:[
        ['dawn','새벽','(어머니가 탑 꼭대기의 딸을 향해 빈 손바닥을 든다. "물가에 서는 사람이, 내 딸에게 건넨다." 부두와 탑에서 천 년 동안 불리지 못한 이름들이 불린다. 테사는 렌즈지기의 이름을 배워 아버지의 등잔을 건넸고, 이나는 에코에게 건넸다. 묵은해가 줄었다. 그래도 탑 열 층만 하다. 건넬 수 있는 빛에도 끝이 있었다.)'],
        ['haze','하제','(셈만 하던 입술을 멈춘다.) 저건 하얀 줄기를 보고 오는 게 아니다. 나를 보고 오는 거다. 넘친 빛은 자기를 넘치게 한 박자를 찾아온다. 렌즈는 열다섯 살 때부터 내 박자를 따라 돌았다.'],
        ['haze','하제','(처음으로 란 이름 대신 그 호칭으로 부른다.) 너는 물가에 서는 사람이다. 물가에 서 있어라. 물속으로 들어가지 말고.'],
        ['haze','하제','(렌즈 가장자리에서 두 팔을 뻗는다. 가슴 빛을 묵은해보다 한 박자 먼저 돌려, 하얀 줄기에서 떼어 낸다.) 하제가—'],
        ['dawn','새벽','(누구에게, 그 뒤의 이름이 끝내 나오지 않았다. 부를 사람이 없는 얼굴. 묵은해가 하제를 삼키고 항구 바닥에 내려앉았다.)'],
        ['dawn','새벽','(렌즈가 천 년 만에 멈췄다. 하얀 줄기는 한 번 깜빡였지만 꺼지지 않았다.)'],
        ['dawn','새벽','(미루의 품을 빠져나온다. 이제 붙잡을 실체도 거의 없다.) 아무도 안 불렀어. 하제 형을… 아무도 불러 주지 않았어.'],['miru','미루','(목이 멘다.) 그럼 내가 부를게. 네 이름을 내가 계속 부를게! 그러니까 꼭—'],['dawn','새벽','(희미하게 웃는다.) 응. 계속 불러 줘. 그럼 반드시 돌아올게.'],
        ['dawn','새벽','(맨발 자국마다 넬의 딸들이 그려 준 끝이 열린 숯 원이 찍힌다. 에코가 그 위에 끝을 얹어 돌아오는 길을 표시한다. 묵은해는 생각보다 뜨겁지 않다. 미지근하고 묵직하다. 새벽이 걸어 들어간다.)']],finish:true}],
  finish:{coin:9000,items:[['hp4',8],['mp3',12]],sub:'"계속 불러 줘. 그럼 반드시 돌아올게."',info:'B05 묵은해 · 매듭 칸 5 · 겹건넴 (W 길게)'},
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
{const _um=updateMob;updateMob=function(e,dt){if(e.kind==='g_oldsun'&&e.gb){e.vx=0;e.vy=0;e.flash=Math.max(0,(e.flash||0)-dt);return;}return _um(e,dt);};}
/* 묵은해는 고정(공중) — 동료 공격이 닿도록 아래로 넓은 몸 */
defMob('g_oldsun',Object.assign({},MOBS.g_oldsun,{bw:34,bh:30,fly:true,summon:'g_harbordrop'}));

/* ---------- 11장 · 넓어지는 원 (B06 묵은해 · 안) ---------- */
const G211_ROOMS=[{c:16,nm:'렌즈',say:'천 년 동안 렌즈가 먼 해의 가장자리 빛을 바늘 끝만큼 모았다. 렌즈지기와 그 아이들만 안 접혔다.'},
  {c:42,nm:'떠난 뼈배',say:'열두 살 하제가 뼈 잔 하나의 빛을 누이 씨앗에 부었다. 반만 펼쳐졌다. 한쪽 눈, 반쪽 손. 숨을 내쉬지 못했다.'},
  {c:68,nm:'요람섬',say:'"반만 펼쳐진 것은 란에 둘 수 없다." 렌즈지기 배로 공허 가장자리 요람섬에. 뼈 요람 수천. 여기도 저기도 아닌 것을 담는 곳.'},
  {c:94,nm:'빈 요람',say:'반쪽 손이 손가락을 잡았다. 누이 이름 두 음절을 요람 끈에 매듭으로 매었다. 그 뒤로 누구에게도 「건넨다」를 붙이지 않았다. 셈만 했다.'}];
function g211Ritual(){const f=chs('g2c11').flags,n=f.rt||0;const Q=[
  ['dawn','새벽','(하제 앞에 원을 그린다. 처음, 녹스, 아르타.) 란은 어디에.',[['원 밖, 그대로',0],['원 위, 처음과 녹스 사이',1]],'그럼 또 바깥의 점이야. 열다섯 해 전처럼.'],
  ['haze','하제','넓히면 길어진다. 해가 엷어진다. 테사 셈보다 오래. 몇 해일지 모른다.',[['그래도 넓힌다 — 란은 매해 석 달, 진한 해를 짧게',1],['란을 다 깨울 때까지 해를 둔다',0]],'(하제가 판을 본다.) 그건 내 원이다. 닫힌 원.'],
  ['dawn','새벽','원의 끝은.',[['잇는다',0],['손가락 한 마디만큼 벌려 둔다',1]],'닫으면 안 돌아올 것 같아서. 루센 아이들이 그랬어.'],
  ['haze','하제','…무섭다.',[['"하제는 내가 부를게."',1],['"무서워하지 마."',0]],'(하제의 가슴 빛이 멈춘다.) 그건 셈이다.']];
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
      ['dawn','새벽','(묵은해 안은 미지근하다. 매듭 바깥으로 나온 실 끝을, 아프지도 않게 녹여 간다. 바깥에서 미루가 자기만의 박자로 계속 부른다. "새벽." "새벽." 부를 때마다 매듭이 하나씩 따뜻해진다.)'],
      ['dawn','새벽','(가장 깊은 바닥에 하제가 무릎을 끌어안고 웅크려 있다. 가슴 빛은 어떤 박자도 따르지 않는다. 몸에서 거품이 밀려 나온다. 기억이다. "이곳에 오지 마라. 셈이 틀어진다." "이미 와 버렸어.")']],
      hint:'방마다 하제의 기억 거품을 줍고(R 길게) — 웅덩이는 무겁다, 동료를 앞세워 건너자'},
    {id:'rooms',when:{map:'g2c11inside',cond:()=>(chs('g2c11').flags.hdN||0)>=4},flash:0.4,scene:[
      ['dawn','새벽','(거품 속. 열두 살 하제가 렌즈에서 몰래 뜬 뼈 잔 하나의 빛을 누이의 씨앗에 붓는다. 씨앗은 반만 펼쳐진 채 멈췄다. 첫 숨이 가슴에 걸린 채. 반만 펼쳐진 것은 란에 둘 수 없다. 하제는 누이를 작은 배에 싣고, 빈 요람 수천 개가 매달린 섬으로 갔다.)'],
      ['dawn','새벽','(요람에 누이를 눕히고, 그 이름을 요람 끈에 매듭지었다. 다시는 부르지 않으려고. 그 뒤로 하제는 이름 뒤에 \'건넨다\'를 붙인 적이 없다. 매해 섬에 갔지만 열다섯 해 전 섬은 공허 안쪽으로 떠내려갔고, 올해 하제는 에이라로 꽃담을 데리러 갔다.)'],['dawn','새벽','(돌아오는 배에서 열두 살 하제가 뼈 판에 긁어 새긴 문장. "엷은 해로는 아무도 깨울 수 없다.")']],hint:'하제에게 (오른쪽 끝)'},
    {id:'ritual',when:{map:'g2c11inside',talk:'haze'},fn:()=>g211Ritual()},
    {id:'widen',when:{map:'g2c11inside',cond:()=>!!chs('g2c11').flags.ritual},flash:1,scene:[
      ['dawn','새벽','요람섬이 이쪽으로 오고 있어. 렌즈를 닫으면 섬은 갈 곳을 잃어. …해를 엷게 반 바퀴만 보내지 말고, 원을 넓히자. 란까지 넣어서 매년 돌게. 짧아도 온전한 해를 받으면 씨앗은 반만 펼쳐지지 않아. 란이 원 안에 들어가면 볼모가 아니라 기둥을 받치는 한 축이 되는 거야.'],
      ['dawn','새벽','(하제가 무섭다고 했다. 새벽도 무섭다고 했다. "아무도 네 이름을 안 불러 주면 내가 불러 줄게." 하제의 가슴 빛이 미루 목소리와 같은 박자로 돈다. 탁한 바닥에 끝이 벌어진 원을 그리고 손바닥을 얹는다.)'],
      ['haze','하제','란이 처음에게 건넨다.'],
      ['dawn','새벽','(묵은해가 하얀 줄기를 따라 처음 쪽으로 빨려 나가며 걷힌다. 하얀 쪽이 대답하듯 크게 일렁인다. 새벽 가슴뼈의 실이 한 번 울린다. 항구 바닥, 숯 원들 한가운데. "새벽!" "응! 나 여기 있어!")'],
      ['haze','하제','(테사가 판을 받지 않자, 테사 장부 「건넬 빛」 칸에 동그라미를 그리다 끝을 열어 둔다. 란 글자로 적은 줄을 꽃담이 읽는다.) "란이 처음에게 건넨다 — 처음 받았던 것을."'],
      ['tesa','테사','(하제가 내민 뼈 판은 받지 않는다.) 난 세지 않을 거야. 가지려고 세는 건 그만둘래. 내가 네 판을 받아 세기 시작하면, 또 누가 그걸 독차지하는 거잖아.']],go:{map:'g2c11lens',c:6,r:17}},
    {id:'song',when:{map:'g2c11lens'},scene:[
      ['haze','하제','일곱째 음부터 시작하자. 너는 여섯째까지 불렀다고 했지.'],['kkotdam','꽃담','(물가에서 빈 손바닥을 든 어머니를 내려다본다. 지금 해를 보내면 아빠는 이틀이 아니라 여덟 달을 기다려야 한다. 숨을 들이쉬고 일곱째 음을 부른다.)']],
      hint:'열두 음 — 꽃담·하제·렌즈지기와 함께, 박자에 맞춰 R (일곱째 음부터)'},
    {id:'open',when:{map:'g2c11lens',cond:()=>((chs('g2c11').flags.bk||{}).song||0)>=6},flash:1.2,scene:[
      ['dawn','새벽','(렌즈지기들이 함께 부른다. 렌즈 껍질이 꽃잎처럼 한 겹씩 열린다. 열두째 음. 오래 참았던 숨을 길게 내쉬는 소리. 미루 등에 업힌 새벽도 함께 냈다.)'],
      ['dawn','새벽','(렌즈 껍질이 다 열렸다. 모든 창이 밝아지고, 접힌 층마다 뼈 관으로 빛이 흘러든다. 씨앗들이 다음 빛의 길을 안다. 해가 원을 따라 녹스 쪽으로 움직였다.)'],
      ['dawn','새벽','(하얀 줄기는 남아, 해가 한 바퀴 돌아올 때까지 처음의 기둥을 받쳤다.)'],
      ['kkotdam','꽃담','아빠는… 해가 한 바퀴 돌아올 때까지 접힌 채예요. 이틀이면 될 걸, 여덟 달.'],
      ['dawn','새벽','(실이 더는 풀리지 않는다. 손가락은 돌아오지 않았지만, 끌고 가던 당김이 기다려 주는 힘으로 바뀌었다.)'],
      ['haze','하제','(렌즈지기 자리, 뜨거운 뼈 바닥에 눕는다.) 잠깐만…… (열두 살 이후 처음으로 셈을 내려놓고 잠이 든다.)'],['dawn','새벽','하제.'],['haze','하제','(가슴 빛이 한 번 돈다.)'],
      ['dawn','새벽','(매듭섬도, 다른 섬들도 해가 가는 길 쪽으로 돌아섰다. 요람섬의 요람 수천 개가 흔들림을 멈추고 해 쪽으로 기울었다. 한가운데 작은 요람에서, 반쯤 펼쳐진 손이 이름의 매듭을 꼭 쥔 채 나왔다. 섬이 움직이기 시작했다.)']],
      fn:()=>{S.g2.unravel=0;S.g2.tilt=0;calc(C.seon);},finish:true}],
  finish:{coin:9600,items:[['hp4',8],['mp4',4]],sub:'란이 처음에게 건넨다 — 처음 받았던 것을.',info:'B06 묵은해 · 안 · 몸 풀림이 멈췄다 · 해가 다시 돈다'},
  spots(st){if(M.id!=='g2c11inside')return [];const n=(st.flags.hdN||0);const r=G211_ROOMS[n];return r?[{id:'rm'+n,c:r.c,sec:1.5,label:'기억 · '+r.nm,col:'#fff0c8',say:r.say}]:[];},
  beatKeys(st){if(M.id!=='g2c11lens')return [];return [{id:'song',c:35,n:6,label:'열두 음 (7~12)',notes:['일곱','여덟','아홉','열','열하나','열둘 — 숨']}];},
  guide(st){if(M.id==='g2c11inside'){if(!st.b.rooms)return g2SpotGuide(st);if(!st.b.ritual)return {c:104,label:'하제'};}if(M.id==='g2c11lens')return g2BeatGuide(st);return null;}});
{const _md=mateDmg;mateDmg=function(m,mult,e){/* 11장 웅덩이: 무거운 호박빛 — 웅덩이 위 동료는 힘이 빠진다 */let v=_md(m,mult,e);if(M.id==='g2c11inside'&&m&&g2PoolAt(m.x+m.w/2))v*=0.6;return v;};}

/* ---------- 12장 · 바깥의 바깥 (2부 끝) ---------- */
function g212Draw(){const f=chs('g2c12').flags,n=f.dr||0;const Q=[
  ['miru','미루','(썰물 동굴. 열다섯 해 전 아기를 부르고 원을 그린 자리. 숯을 쥔다.) 점부터. 순서대로.',[['처음 → 녹스 → 아르타',0],['처음 → 란 → 녹스 → 아르타',1]],'란이 빠졌어. 이제 원 위에 있어.'],
  ['miru','미루','가운데는.',[['비워 둔다',0],['기둥 점 하나, 그리고 바퀴살',1]],'매듭섬에서 그렸잖아. 다 거기 매달려.'],
  ['dawn','새벽','(처음 점 앞의 틈에 손바닥을 댄다.)',[['"이제 닫자."',0],['"닫지 마. 바깥이 아직 있어."',1]],'(미루가 숯을 멈춘다.) …매듭섬. 요람섬. 공허 바닥.']];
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
      ['miru','미루','(미루의 눈으로. 해가 떠난 란. 렌즈는 열린 채, 녹스 쪽으로 멀어지는 해의 끝빛을 받아 도시에 나눈다. 낮은 늦은 저녁처럼 붉고, 밤은 동트기 전처럼 푸르다.)'],
      ['miru','미루','탑은 더 안 깨. 그래도 무너지지도 않아. 사람들이 고임을 붓는 대신 서로 이름을 부르며 빛을 나눠. 항구엔 그냥 따뜻한 물이 찼어.'],
      ['goram','고람','(사흘째 일어났다. 손등은 잿빛, 손끝만 조금 호박빛을 되찾았다.) 서른한 층에서 옆 칸이 비어 있던 그 란 아이가 매일 와서 내 이름을 란 소리로 잘못 부른다. 이쪽 발음이 낫구나. 여기 말로 내 이름이 하나 더 생겼다.']],hint:'꽃담에게'},
    {id:'kkot',when:{map:'g2c12ran',talk:'kkotdam'},scene:[
      ['kkotdam','꽃담','저는 남아요. 아빠가 아직 서른세 층에 계세요. 해가 돌아오면 이틀. 그리고 렌즈지기들이 올라가는 노래를 배우고 싶대요. 가르칠 수 있는 사람은 엄마랑 저뿐이에요.'],
      ['kkotdam','꽃담','(한 면은 란 글자, 한 면은 에이라 말인 뼈 조각을 새벽에게 건넨다.) 두 번째 편지예요. "봄은 매해 와요. 이제는." 첫 번째 쪽지도 계속 맡아 줘요. 나중에 둘 다 레나 언니한테 꼭 전해 주세요.'],
      ['kkotdam','꽃담','부르면 갈게요. 렌즈지기 배는 빨라요.']],toast:'꽃담은 란에 남는다 — 동료로는 계속 부를 수 있다 (H 편성)',hint:'하제에게'},
    {id:'haze',when:{map:'g2c12ran',talk:'haze'},scene:[
      ['haze','하제','(사흘을 내리 잤다. 깬 뒤로는 탑 위에서 올라가는 노래를 음정이 엇나가게 배웠다. 가슴 빛은 이제 렌즈와 같은 박자다. 해가 아니라 눈앞의 새벽을 향해 빈 손바닥을 든다. 란의 인사.)'],
      ['haze','하제','요람섬은 이제 해를 따라갈 거다. 나는 못 간다. 여기 남아서 깨어나는 탑과, 돌아오는 해의 진하기를 해마다 다시 센다. …만약 내 누이를 보게 되면…'],
      ['dawn','새벽','내가 불러 줄게. 모르는 이름이면 \'하제의 누나\'라고 불러 줄게.']],hint:'뼈배로 (오른쪽 끝) — 귀로'},
    {id:'void',when:{map:'g2c12void',x:[40,70]},scene:[
      ['dawn','새벽','(돌아가는 공허는 고요하다. 거품이 하나도 안 올라온다. 규칙적으로 숨만 쉰다.)'],['ina','이나','뭔가를 기다리는 것 같아. 삼키지도, 토해 내지도 않고… 누군가의 대답을 기다리는 것처럼.'],
      ['echo','에코','(이나에게서 빛을 받은 뒤로 남의 목소리를 덜 낸다. 가끔 혼자 떤다. 하고 싶은 말을 삼키는 것처럼.)'],
      ['tesa','테사','올 때는 열엿새였는데, 엿새 만에 절반을 넘었어요. 배가 빨라진 게 아니라 길이 짧아진 거래요. 가장자리 섬들이 원 쪽으로 끌려간 만큼 공허가 좁아졌어요. 요람섬이 가장 빨라요.'],
      ['dawn','새벽','(엿새째 밤. "저기 봐, 빛이 네 개야." 하늘 곡선 위에 처음은 희고, 녹스는 검붉고 해가 그 위를 지난다. 아르타는 엷다. 처음과 녹스 사이엔 새 빛 하나 — 푸른빛과 호박빛이 섞인 새벽 하늘 같은 란. 거기서 처음 쪽으로 하얀 줄기가 뻗어 있다.)'],
      ['tesa','테사','(장부. "란 — 해" 옆에 「놓음」. "아르타, 봄. 오지 않음" 옆에 「오는 중」. 빈 등잔 속 얼룩은 엷은 해에 반짝이지 않는다. "해의 진하기 — 아직 세지 않음" 아래에.) "엷어짐. 얼마나인지는 녹스 서기들에게 물어야 함. 씨앗 들판을 보면 알 것. / 그래도 이제 네 개."']]},
    {id:'land',when:{map:'g2c12void',x:[100,108]},go:{map:'g2c12home',c:6,r:17},scene:[['dawn','새벽','(아흐레째, 루센 썰물 동굴 앞. 아르타는 아직 긴 밤이다. 넬의 딸 셋이 바다로 뛰어든다. 가운데 아이가 손바닥 숯 원을 쓸어 본다. "빈손으로라도 꼭 돌아오라고 했잖아." "나 빈손 아냐. 이거 전부 받은 거야." 테사의 카논 배는 사흘 뒤.)']]},
    {id:'cave',when:{map:'g2c12home',at:{c:40,r:17,label:'썰물 동굴의 원'}},fn:()=>g212Draw()},
    {id:'drawn',when:{map:'g2c12home',cond:()=>!!chs('g2c12').flags.drawn},flash:0.6,shake:0.6,scene:[
      ['miru','미루','(썰물 동굴 모래에 예전보다 큰 원을 그린다. 처음 · 란 · 녹스 · 아르타. 가운데 기둥 점과 바퀴살. 처음 바로 앞에서 손가락이 멈춘다. 새벽이 그 틈에 숯 원 손바닥을 얹는다. "닫지 마. 아직 바깥이 남아 있잖아." 원은 손가락 한 마디만큼 끝이 벌어진 채 남는다.)'],
      ['dawn','새벽','(요람섬이 루센 바다 위 밤하늘에 멈췄다. 해는 아직 녹스 위인데, 섬만 먼저 왔다. 요람 수천 개가 해가 아니라 썰물 동굴 쪽으로 기울었다.)'],
      ['dawn','새벽','(뼈배 바닥을 짚은 고람이 중얼거린다. "배 바닥이 뜨겁구나." 새벽 가슴뼈의 실이 처음의 기둥과 요람섬 사이에서 양쪽으로 당겨진다.)'],
      ['echo','에코','(바다 쪽으로 끝없이 끌려 늘어난다. 이나가 엎드려 그림자를 누른다.) 무언가가 가져가고 있어. 한 번 들은 소리를.'],
      ['dawn','새벽','(파도도 바람도 멎었다. 그리고 바다 전체가, 여러 소리를 섞은 에코의 목소리로 부른다. "세온." 묵은해 앞에서 미루가 새벽을 부르던 그 박자로. 에코는 입을 꾹 다물고 있었다.)'],
      ['dawn','새벽','(새벽이, 대답하는 사람처럼 고개를 돌렸다.)']],finish:true}],
  finish:{coin:12000,items:[['hp4',10],['mp4',6]],sub:'2부 「바깥」 끝 — 바다가 "세온"을 불렀다.',info:'2부 끝 · 란 · 공허 · 죽은 섬 자유 출입 · 3부 「메아리」로'},
  g2after(){S.g2.dayN=0;S.g2.tilt=0;},
  guide(st){if(M.id==='g2c12ran'){if(!st.b.kkot)return {c:44,label:'꽃담'};if(!st.b.haze)return {c:70,label:'하제'};return {c:94,label:'뼈배'};}if(M.id==='g2c12void')return st.b.void?{c:104,label:'루센'}:{c:55,label:'귀로'};
    if(M.id==='g2c12home'&&!st.b.cave)return {c:40,label:'썰물 동굴'};return null;}});
