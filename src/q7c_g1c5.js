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
    {id:'start',when:{map:'g1c5deep'},card:true,scene:[],hint:'고임 방울을 풀며 앞으로 · 길게 건네기(R 길게) · 미루에게 건네기(R)'},
    {id:'pori',when:{map:'g1c5deep',x:[20,32]},scene:[],fn:()=>{S.g2.knotMax=Math.max(S.g2.knotMax,3);S.g2.knots=S.g2.knotMax;},toast:'매듭 +1 (3)'},
    {id:'tesa',when:{map:'g1c5deep',x:[40,52]},scene:[],
      hint:'테사 합류 · 편성 2칸 · Q 또는 3·4로 고르기 · 테사 고유 기술 「이름 읽기」(빛 2단)'},
    {id:'cmd',when:{map:'g1c5deep',x:[60,70]},scene:[],
      hint:'F 집중 — 앞의 적 하나에 둘 다 붙는다 · G 모여 — 새벽 곁으로(길게: 곁에 있어 켜기/끄기) · 명령이 없어도 알아서 싸운다'},
    {id:'elitedone',when:{map:'g1c5deep',cond:()=>(G2_KILLS().g_store||0)>=1},scene:[
      ['tesa','테사','(터진 창고 상자의 금테 표식을 보고 굳어지며) …우리 집 창고야. 대서고 계단까지 올라가고 있어! 계단 아래 사람 셋이 갇혔어요!']],
      hint:'오른쪽 끝 → 대서고 계단'},
    {id:'trap',when:{map:'g1c5stack',x:[6,14]},scene:[],
      hint:'갇힌 세 사람 — 테사의 「이름 읽기」(빛 2단 · W 지금 써)로 이름을 읽고, 그 사람 앞에서 R 길게 → 풀려난 사람이 건넴 줄에 서서 심장의 막을 깎는다'},
    {id:'boss',when:{map:'g1c5stack',x:[12,64]},boss:{mob:'g_heart',c:58,r:17},fn:()=>{},
      after:[],
      flash:0.8,toast:'창고 심장이 풀렸다'},
    {id:'wake',when:{map:'g1c5stack'},scene:[
      ['miru','미루','고임은 빚이 아니야! 때려도 안 풀려. 누군가한테 진심으로 빛을 \'건네야\' 녹아내려!'],
      ['dawn','새벽','(몸이 거의 투명해질 때까지 빛을 건네어 고임 심장을 풀어낸 뒤 쓰러진다) …다들 무사해요?'],
      ['serafin','세라핀','(허공에 잉크 정령이 쓴 글씨를 읽으며) \'해가 덜 왔다.\' 사람들이 겁먹고 빛을 쌓아 둔 건, 진짜로 올해 해가 덜 왔기 때문이었어.'],
      ['ina','이나','(문밖에서 급히 들어오며) 미루! 새벽! 큰일이야. 녹스에서도 올해 해가 늦게 왔어!']]},
    {id:'ai',when:{map:'g1c5stack'},scene:[],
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
