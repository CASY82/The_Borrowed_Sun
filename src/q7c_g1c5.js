/* ===== 2탄 1부 5장 「고인 빛」 (원고 05, 기획서 v1.5 5-1 · 7-8 · 7-10 B01) =====
   테사 합류(편성 2칸). 포리 구하기("미루가 포리에게 건넨다" — 받는 사람이 있는 빛만 고임을 푼다), 집중(F)·모여(G),
   보스 B01 「창고 심장」: 갇힌 세 사람 — 테사가 이름을 읽어야(고유 기술) 길게 건네기가 통하고, 풀려난 사람이 건넴 줄에 서서 막을 깎는다.
   HP 60%에 방울, 50%에 막이 다시 부풀고, 40%에 새벽이 엷어지는 위기(미루가 이름을 부른다). */
const G5_TRAP=[{c:22,name:'로트',home:'잉크골 아랫길 셋째 집'},{c:34,name:'하우든',home:'아랫길 넷째 집'},{c:46,name:'포리',home:'잉크골 문간 집'}];
function g5Traps(){const f=chs('g1c5').flags;if(!f.traps)f.traps=G5_TRAP.map(t=>({c:t.c,name:t.name,home:t.home,known:false,freed:false,prog:0}));return f.traps;}
function g5Arena(){return M.id==='g1c5stack'&&chs('g1c5').bossOn;}
function g5Boss(){return enemies.find(e=>e.kind==='g_heart'&&!e.gone);}
/* 테사의 「이름 읽기」가 보스 방에서는 갇힌 사람의 이름을 읽는다 */
{const _ms=mateSkill;mateSkill=function(m,forced){const ok=_ms(m,forced);if(ok&&m.id==='tesa'&&g5Arena()){const t=g5Traps().filter(t=>!t.known).sort((a,b)=>Math.abs(a.c*TS-m.x)-Math.abs(b.c*TS-m.x))[0];
    if(t){t.known=true;mateSay(m,t.home+', '+t.name+'.',2.6);g2Banner('테사가 이름을 읽었다 · '+t.name);}}return ok;};}
G2_HOLD.unshift({near:()=>!!g5TrapNear(),tick:()=>{const t=g5TrapNear();if(!t.known){if(S.time-(t.warn||0)>1.2){t.warn=S.time;toast('이름을 모른다 · 받는 사람이 없으면 그냥 쏟는 것 — 테사가 읽어야 한다 (테사에게 2단 + W)',2.4);}return;}
  const ch=C.seon,c=Lmx(ch)*G2C.holdCost*g2GiveCostMul();if(ch.L>=c)ch.L-=c;else S.g2.fade=Math.min(100,S.g2.fade+G2C.fadeHold);S.g2.lastGive=S.time;
  t.prog+=G2C.holdTick;burst(t.c*TS+8,18*TS-10,'#ffe7a8',6,50);if(t.prog>=2){t.freed=true;floats.push({x:t.c*TS+8,y:18*TS-40,t:'"새벽이 '+t.name+'에게 건넨다."',life:2,col:'#fff2c8'});g2Banner(t.name+'이(가) 풀려나 건넴 줄에 선다');}}});
function g5TrapNear(){if(!g5Arena())return null;return g5Traps().find(t=>!t.freed&&Math.abs(t.c*TS+8-(P.x+P.w/2))<34)||null;}
g2Chapter({id:'g1c5',num:'1부 「늦은 해」 · 5장',title:'고인 빛',short:'1부 5장',prev:'g1c4',g2party:st=>st.b.tesa?['miru','tesa']:['miru'],
  maps:[
    {id:'g1c5deep',name:'잉크골 지하',cols:140,rows:26,theme:'g_goim',bright:0.3,ground:23,
      plats:[[16,30,19],[40,56,19],[70,84,19],[96,110,19],[26,40,15],[58,72,15],[86,100,15]],climbs:[[18,19,22],[54,19,22],[82,19,22],[108,19,22],[38,15,18],[70,15,18],[98,15,18]],
      props:[[10,'shelf'],[34,'lamp'],[64,'shelf'],[92,'lamp'],[126,'shelf']],start:{c:4,r:22},
      npcs:[{id:'pori',c:26,r:22,after:'pori'},{id:'gelda',c:46,r:22,after:'tesa'}],
      spawns:[[34,22,'g_drop'],[50,22,'g_drop'],[62,22,'g_drop8'],[76,22,'g_drop'],[90,22,'g_drop8'],[48,18,'g_moth7'],[76,18,'g_drop'],[102,18,'g_moth7'],[64,14,'g_drop8'],[92,14,'g_moth7'],[122,22,'g_store']],
      portals:[{c:2,r:22,to:'g1c3hall',label:'회의장으로'},{c:137,r:22,to:'g1c5stack',label:'대서고 계단으로',need:'elitedone'}]},
    {id:'g1c5stack',name:'대서고 계단 · 창고 심장',cols:72,rows:22,theme:'g_goim',bright:0.34,ground:18,
      plats:[[8,18,14],[54,64,14]],props:[[4,'shelf'],[66,'shelf']],start:{c:5,r:17},
      portals:[{c:2,r:17,to:'g1c5deep',label:'잉크골 지하로'}]}],
  beats:[
    {id:'start',when:{map:'g1c5deep'},card:true,scene:[
      ['miru','미루','(방 전체가 진동하고 창틀이 덜컹거린다. 어깨를 급하게 흔든다.) 일어나. 밖으로 나가야 해. …뛰어!'],
      ['dawn','새벽','(창문마다 아래층에서 끈적하게 차오르는 호박빛이 들이친다. 골목 바닥 전체가 부풀었다 가라앉기를 반복하며 조금씩 앞으로 넓어진다. 환광대에서 덮개를 벗긴 흰빛이 계단을 타고 쏟아져 내려왔지만, 고임은 그 빛을 튕겨내지 않았다. 받아 쥐고 놓지 않았다. 이름도 갈 곳도 없는 빛이라서, 고인 빛 위에 그대로 쌓였다.)'],
      ['miru','미루','(계단을 거슬러 내려가는 새벽의 옷자락을 잡는다. 그러면서도 놓지 않고 따라 내려온다.) 안 돼!']],hint:'고임 방울을 풀며 앞으로 · 길게 건네기(R 길게) · 미루에게 건네기(R)'},
    {id:'pori',when:{map:'g1c5deep',x:[20,32]},scene:[
      ['dawn','새벽','(호박빛 속에 열 살쯤 된 여자아이가 허리까지 잠겨 있다. 울지 않고, 새벽의 빛을 가만히 바라본다. 빛이 와 주기를 간절히 기다리는 눈이다.)'],
      ['miru','미루','맨손으로 건드리지 마. 창고에서 봤잖아. 닿으면 그대로 굳어 버려. (아이 옆에 무릎을 꿇고, 연대 장부 앞에서처럼 아이를 찬찬히 본다.) …이름이 뭐니?'],['pori','아이','포리요.'],
      ['miru','미루','포리. (둥근 고리의 새 계약 각인이 새겨진 손바닥을 위로 해서 내민다.) 내 손 잡을 수 있겠어? …미루가 포리에게 건넨다.'],
      ['dawn','새벽','(미루의 손에서 등잔 심지 하나 밝힐 만큼의 빛이 아이에게 스며든다. 빛은 머뭇거리지 않는다. 가야 할 곳을 안다. 그 빛이 허리에 닿자 호박빛이 물러난다. 녹는 게 아니라 다시 흐르기 시작한다. 받는 사람을 찾은 것처럼.)'],
      ['miru','미루','(계약 각인이 아주 조금 흐려진 손바닥을 내려다본다.) 건네면 풀려. 그냥 쏟아부으면 고이지만, 건네면 풀리는 거야.'],['dawn','새벽','둘의 차이가 뭔데요?'],
      ['miru','미루','이름. …아니, 받는 사람이 있다는 거야.']],fn:()=>{S.g2.knotMax=Math.max(S.g2.knotMax,3);S.g2.knots=S.g2.knotMax;},toast:'매듭 +1 (3)'},
    {id:'tesa',when:{map:'g1c5deep',x:[40,52]},scene:[
      ['tesa','테사','(남색 소매 끝까지 푸르게 물든 손이 먼저 내려온다. 머리가 잔뜩 풀린 테사가 나이 든 여자의 손을 잡고 잠깐 멈춘다. 입술이 소리 없이 무언가를 센다.) 할머니, 성함이 어떻게 되세요?'],
      ['gelda','할머니','겔다란다.'],
      ['tesa','테사','(목소리가 메마르게 갈라진다. 숨을 고르고 또박또박) 테사가… 테사가 겔다에게 건넨다.'],
      ['serafin','세라핀','(흉터가 깊은 손이 남은 남자의 손목을 붙잡는다. 아무것도 계산하지 않는다. 이름을 모르니 이름 대신) 세라핀이 너에게 건넨다.'],
      ['tesa','테사','(계단 위 사람들이 하나둘 옆 사람의 손을 마주 잡는다. 잿빛 손등이 줄지어 이어지자 호박빛이 한 단, 또 한 단 물러난다. 손끝에 호박빛이 남은 채 새벽을 본다.) 우리 집 창고야. 내가 같이 가.']],
      hint:'테사 합류 · 편성 2칸 · Q 또는 3·4로 고르기 · 테사 고유 기술 「이름 읽기」(빛 2단)'},
    {id:'cmd',when:{map:'g1c5deep',x:[60,70]},scene:[
      ['tesa','테사','둘이 따로 싸우면 셈이 안 맞아. 하나를 정해.'],
      ['miru','미루','새벽이 가리키면 우리가 거기로 갈게. 그리고 부르면 모일게.']],
      hint:'F 집중 — 앞의 적 하나에 둘 다 붙는다 · G 모여 — 새벽 곁으로(길게: 곁에 있어 켜기/끄기) · 명령이 없어도 알아서 싸운다'},
    {id:'elitedone',when:{map:'g1c5deep',cond:()=>(G2_KILLS().g_store||0)>=1},scene:[
      ['tesa','테사','(사람들이 만든 줄이 골목 깊숙이 이어진다. 터진 창고 자리, 금테 표식이 찍힌 상자 조각.) …우리 집 거야. 저기 아직 남았어. 계단 쪽으로 번지고 있어.']],
      hint:'오른쪽 끝 → 대서고 계단'},
    {id:'trap',when:{map:'g1c5stack',x:[6,14]},scene:[
      ['dawn','새벽','(지붕이 날아간 창고 폐허 한가운데에 집 한 채만 한 덩어리가 숨을 쉰다. 부풀 때마다 반쯤 남은 벽이 삐걱거린다. 이 모든 고임의 심장이다. 그 둘레에 미처 빠져나오지 못한 사람 셋이 갇혀 있다.)'],
      ['dawn','새벽','(줄 맨 앞사람이 손을 내밀다 입을 다문다. 누구에게 건넨다고 말해야 할지 모른다. 이름 없이 떠난 빛이 닿자 그대로 고이고, 심장이 다시 크게 부풀어 오른다.)'],
      ['tesa','테사','안 돼요! 받는 사람이 없으면 그냥 쏟아붓는 것과 같아요. 아까 환광대에서 그랬던 것처럼요! …이름을 알아야 해.']],
      hint:'갇힌 세 사람 — 테사의 「이름 읽기」(빛 2단 · W 지금 써)로 이름을 읽고, 그 사람 앞에서 R 길게 → 풀려난 사람이 건넴 줄에 서서 심장의 막을 깎는다'},
    {id:'boss',when:{map:'g1c5stack',x:[12,64]},boss:{mob:'g_heart',c:58,r:17},fn:()=>{},
      after:[
        ['tesa','테사','(줄 선 사람들의 손등은 더 짙은 잿빛이 되었다. 가장 덜 가진 사람들이 빛을 쪼개 건네는 중이다. 금테 쪽은 칠흑같이 어둡다. 새벽이 심장 앞에 서서 양손을 댄다. 그때 테사가 두꺼운 남색 장부를 펼쳐 차분하게 읽는다.) 잉크골 아랫길 셋째 집, 로트. 등잔 자리 두 개, 올봄에 받은 빛 하나.'],
        ['dawn','새벽','(빛을 덜 받은 사람들의 이름. 받은 것은 다시 건넬 수 있다.) 새벽이 로트에게 건넨다.'],
        ['tesa','테사','아랫길 넷째 집, 하우든과 아이 둘.'],['dawn','새벽','새벽이 하우든에게 건넨다.'],
        ['dawn','새벽','(이름 하나에 한 번씩. 저 아래 처마 끝에서 꺼져 있던 등불 하나가 켜진다. 심장이 작아진다. 그런데 새벽도 엷어진다. 손가락이 보이지 않고, 테사의 목소리가 물속처럼 멀어진다. 그보다 깊은 아래에서 바다의 목소리가 두 글자를 부른다. 입술이 저절로 열리려는 순간)'],
        ['miru','미루','(등 뒤에서, 낮고 고른 목소리. 미루의 발목이 호박색으로 물들어 가는데 아래를 보지도 않는다.) 새벽. …오늘도 걸게. 미루가 새벽에게 건넨다.'],
        ['tesa','테사','마지막 줄이야. 잉크골 문간 집, 포리.'],
        ['dawn','새벽','새벽이 포리에게 건넨다.'],
        ['dawn','새벽','(심장이 마지막으로 크게 부풀었다가 가라앉고, 다시는 부풀지 않는다. 골목 구석구석에 고여 있던 호박빛이 흐름을 되찾아 잉크골의 등불마다 쏟아져 들어간다. 넘어지는 새벽을 미루가 받아 안는다. 너무 가볍게.)']],
      flash:0.8,toast:'창고 심장이 풀렸다'},
    {id:'wake',when:{map:'g1c5stack'},scene:[
      ['serafin','세라핀','(외투도 없이 창가에 기대 서 있다.) 깼구나.'],['dawn','새벽','제가 얼마나 잤나요?'],
      ['serafin','세라핀','하룻밤 하고도 반나절. 미루는 방금 전까지 한숨도 안 자고 네 곁을 지켰지. …발목은 굳지는 않았어. 색만 물들었을 뿐이야. 의원 말로는 평생 빠지지 않을 거라더군. 흉터처럼.'],
      ['serafin','세라핀','(허공에 떠 있는 잉크 한 방울이 글자를 그린다. 해가 덜 왔다. 세라핀이 창문을 연다.) 환광대에서는 매일 아침 해의 양을 재. 올봄 해는 작년의 여든아홉 푼이었어. 그런데 오늘 아침에는 여든여덟 푼으로 줄었더군.'],
      ['dawn','새벽','불과 하루 만에요?'],['serafin','세라핀','그래, 하루 만에.'],
      ['tesa','테사','(밤을 새운 얼굴로 남색 장부를 펼친다. 새로 그은 칸에 같은 두 글자가 끝없이 적혀 있다. 새벽. 새벽. 새벽.) 삼백사십일. 어젯밤 네가 빛을 건넨 이름의 수야. 빠짐없이 다 적어 뒀어. 누가 얼마나 건넸는지 아무도 세어 두지 않으면, 다음에도 결국 너 혼자서만 건네게 되거든.'],
      ['g2scribe','서기','(빛을 튕겨내는 녹스의 검은 봉투를 든다.) 녹스에서 전갈이 왔습니다. 사자보다 편지가 먼저 왔습니다. 사자도 지금 이쪽으로 오고 있다고 합니다.'],
      ['dawn','새벽','(세라핀이 두 번 읽고 건넨 편지. 검은 종이에 흰 글씨 두 줄.) "이나가 간다. 녹스의 해도 늦었다." …이나 이모가 와요.']]},
    {id:'ai',when:{map:'g1c5stack'},scene:[
      ['miru','미루','(호박빛 멍이 든 발목을 덮으며) 우리 둘이 너무 앞에 나가면 네가 다쳐. 너무 붙어 있으면 늦고. 어떻게 싸울지 정해 줘. 공격적으로, 균형 있게, 아니면 네 곁에서.']],
      fn:()=>g2AiMenu(),finish:true}],
  finish:{coin:1200,items:[['hp2',5],['mp1',6]],sub:'해는 작년의 여든여덟 푼. 하루 만에.',info:'테사 합류 · 편성 2칸 · 매듭 3 · 동료 성향(균형·공격적·방어적)'},
  g2after(){S.g2.party=['miru','tesa'];S.g2.knotMax=Math.max(S.g2.knotMax,3);},
  post(dt){if(M.id!=='g1c5stack'||S.state!=='play')return;const st=chs('g1c5'),f=st.flags,e=g5Boss();if(!e)return;e.g2boss=true;
    /* 다시 불러오거나 다시 나온 심장은 체력이 가득 — 지난번에 넘긴 50%·40% 고비 표시를 그 체력에 맞게 되돌려 연출이 다시 나오게 */
    if(!e.g5seen){e.g5seen=1;if(e.hp>=e.hpMax*0.5)f.re50=0;if(e.hp>=e.hpMax*0.4)f.fade40=0;}
    const traps=g5Traps(),line=traps.filter(t=>t.freed);
    if(e.mak>0&&line.length)g2MakHit(e,3*line.length*dt,'line');
    f.lineT=(f.lineT||0)+dt;if(f.lineT>=7&&line.length){f.lineT=0;for(let i=0;i<line.length;i++){const m=mates.filter(o=>!o.down&&o.stage<2).sort((a,b)=>a.stage-b.stage)[0];if(!m)break;m.stage++;m.decayT=G2C.decay;g2fx.push({k:'orbF',x:traps[traps.indexOf(line[i])].c*TS+8,y:16*TS,to:m,t:0.6,T:0.6});floats.push({x:m.x+5,y:m.y-20,t:line[i].name+' → 빛 '+m.stage+'단',life:1,col:'#ffe08a'});}}
    if(!f.re50&&e.hp<e.hpMax*0.5){f.re50=1;e.mak=150;e.makMax=300;g2Banner('심장이 다시 부푼다 · 막 150');}
    if(!f.fade40&&e.hp<e.hpMax*0.4){f.fade40=1;S.g2.fade=100;S.g2.called=0;S.g2.fadeOn=false;g2FadeIn();}},
  things(cam){if(M.id!=='g1c5stack')return;const st=chs('g1c5');if(st.done)return;
    g.fillStyle='rgba(255,160,50,0.25)';g.fillRect(Math.round(12*TS-cam.x),Math.round(16*TS-cam.y),Math.round(52*TS),Math.round(2*TS));
    for(const t of g5Traps()){const X=t.c*TS+8-cam.x,Y=18*TS-cam.y;if(!t.freed){g.fillStyle='rgba(255,170,60,0.7)';g.fillRect(Math.round(X-9),Math.round(Y-30),18,30);g.fillStyle='rgba(255,230,160,0.6)';g.fillRect(Math.round(X-5),Math.round(Y-26),4,12);
        const FR2=frames('lusenfolk');g.globalAlpha=0.55;draw(g,FR2.idle0,X-CGX,Y-CGY+1,false);g.globalAlpha=1;
        g.fillStyle=t.known?'#fff2c8':'#c8a070';g.font='bold 8px '+F;g.textAlign='center';g.fillText(t.known?t.name:'???',Math.round(X),Math.round(Y-36));g.textAlign='left';
        if(t.prog>0){g.fillStyle='#ffe08a';g.fillRect(Math.round(X-9),Math.round(Y-33),Math.round(18*t.prog/2),2);}}
      else{const FR2=frames('lusenfolk');draw(g,FR2['idle'+(Math.floor(S.time*3)%4)],X-CGX,Y-CGY+1,false);g.fillStyle='rgba(255,226,140,0.9)';g.fillRect(Math.round(X-1),Math.round(Y-38),3,3);}}
    for(const f2 of g2fx)if(f2.k==='orbF'){const a=1-f2.t/f2.T,x=f2.x+(f2.to.x-f2.x)*a-cam.x,y=f2.y+(f2.to.y-f2.y)*a-cam.y-Math.sin(a*Math.PI)*20;g.fillStyle='#ffe08a';g.fillRect(Math.round(x)-2,Math.round(y)-2,4,4);}},
  hud(){if(M.id!=='g1c5stack'||!chs('g1c5').bossOn)return;const e=g5Boss();if(!e)return;const L=g5Traps();
    otxt('건넴 줄 '+L.filter(t=>t.freed).length+'/3 · 이름 '+L.filter(t=>t.known).length+'/3'+(e.mak>0?' · 막 '+Math.ceil(e.mak):''),480,64,14,'#ffe2a6','#000000','center','800');},
  lights(cam){if(M.id==='g1c5stack'){const e=g5Boss();if(e)light(e.x+e.w/2-cam.x,e.y+e.h/2-cam.y,90,'rgba(255,170,70,A)');}}
});
