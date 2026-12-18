/* ===== 2탄 1부 11~12장 (원고 11~12, 기획서 v1.5 5-1) — 1부 끝 =====
   11장 「원 밖의 점」: 미루 수첩에 열다섯 해 전 원과 바깥 점을 다시 그리기 · 등지기 1번의 지도 · 고람의 돛 없는 뼈배 · 얼음 끝에서 "기다려. 가고 있어."
   12장 「늦은 해」: 고람 합류(편성 3칸) · 진수 90초 방어(실패 없음, 뼈배 등잔으로 몰려드는 방울) · 루센 · 카논 · 원 밖 · 해가 란 위에서 멈춘다. */
function g11Draw(){const f=chs('g1c11').flags,n=f.dr||0;const Q=[
  ['(미루가 수첩을 펴고 숯을 쥐여 준다.) 해가 도는 길. 원부터.',[['끝을 이어 닫는다',0],['끝을 조금 벌려 둔다',1]],'닫으면 안 돌아올 것 같아서… 그렇게 그렸어. 끝은 벌려.'],
  ['여기가 처음. 여기가 녹스. 여기가 아르타. …그리고 하나 더 찍었어.',[['원 안, 처음 옆에',0],['원 밖, 손가락 한 마디쯤',1]],'아니. 안이 아니었어. 밖이었어. 아무도 없는 데.'],
  ['세온이 깨서 내 옆에 왔어. 이건 뭐냐고 물었어. 그리고—',[['점을 지웠다',0],['원에서 점까지 짧게 줄을 그었다',1]],'아니. 세온은 아무것도 안 지웠어.']];
  if(n>=Q.length){f.drawn=1;return;}const [q,ops,bad]=Q[n];
  talk('miru','미루',[q],ops.map(([l,ok])=>({label:l,good:!!ok,fn:()=>{if(ok){f.dr=n+1;floats.push({x:P.x+5,y:P.y-20,t:'수첩 '+(n+1)+'/3',life:1,col:'#ffe08a'});g11Draw();}else talk('miru','미루',[bad],null,g11Draw);}})));}
function g11Answer(){talk('dawn','새벽',['(얼음 끝. 바다가 부른다. "세온." 다시. "세온.") 뭐라고 대답할까.'],[
  {label:'"세온은 여기 없어. …내 이름을 가져가."',fn:()=>talk('miru','미루',['(해안에서 단숨에 달려와 새벽의 손목을 잡는다.) 안 돼. 그건 세온이 한 대답이야.'],null,g11Answer)},
  {label:'(아무 말도 하지 않는다)',fn:()=>talk('miru','미루',['그것도 대답이야. …정말 그거야?'],null,g11Answer)},
  {label:'"기다려. 가고 있어."',good:true,fn:()=>{chs('g1c11').flags.ans=1;}}]);}
g2Chapter({id:'g1c11',num:'1부 「늦은 해」 · 11장',title:'원 밖의 점',short:'1부 11장',prev:'g1c10',
  maps:[
    {id:'g1c11eira',name:'에이라 · 마지막 등 (아침)',cols:84,rows:20,theme:'g_eira_hall',bright:0.38,ground:16,safe:true,
      plats:[[50,60,13]],props:[[6,'pillar'],[16,'lamp'],[34,'shelf'],[66,'lamp'],[78,'pillar']],start:{c:5,r:15},
      npcs:[{id:'lena',c:44,r:15},{id:'g2vend3',c:10,r:15},{id:'goram',c:70,r:15,after:'map'},{id:'nel',c:74,r:15,after:'map'}],
      portals:[{c:81,r:15,to:'g1c11ice',label:'얼음 끝으로',need:'letters'}]},
    {id:'g1c11ice',name:'에이라 · 얼음 끝',cols:80,rows:20,theme:'g_dock',bright:0.42,ground:16,
      props:[[10,'rock'],[30,'bone'],[52,'rock'],[74,'lamp']],start:{c:4,r:15},portals:[{c:2,r:15,to:'g1c11eira',label:'마지막 등으로'}]}],
  beats:[
    {id:'start',when:{map:'g1c11eira'},card:true,scene:[],hint:'미루의 수첩 (왼쪽)'},
    {id:'note',when:{map:'g1c11eira',at:{c:22,r:15,label:'미루의 수첩'}},scene:[
      ['miru','미루','(장부 뒷면에 숯으로 큰 원을 그리며) 내가 잘못했어… 15년 전 처음에서 돌아가는 원을 그릴 때 [처음 → 녹스 → 아르타]만 넣고, \'란\'은 원 바깥에 작은 점으로 빼놓았거든. 원래 란이 처음에게 해를 제일 먼저 받았던 세계인데…']],fn:()=>g11Draw()},
    {id:'drawn',when:{map:'g1c11eira',cond:()=>!!chs('g1c11').flags.drawn},scene:[],hint:'레나의 지도 상자'},
    {id:'map',when:{map:'g1c11eira',at:{c:40,r:15,label:'등지기 1번의 지도 상자'}},scene:[],toast:'점 = 란 (처음과 녹스 사이)'},
    {id:'letters',when:{map:'g1c11eira',talk:'goram'},scene:[
      ['goram','고람','(83세의 노장이 되어 넬과 함께 도착하며) 썰물 동굴의 요람 자리 뼈로 새 뼈배를 깎아 왔다! 나도 간다.']],toast:'얼음 끝으로 (오른쪽)'},
    {id:'edge',when:{map:'g1c11ice',x:[66,78]},fn:()=>g11Answer()},
    {id:'answer',when:{map:'g1c11ice',cond:()=>!!chs('g1c11').flags.ans},flash:0.5,scene:[
      ['dawn','새벽','(얼음 끝에 손을 대고 바다의 부름에 처음으로 대답하며) 기다려. 지금 가고 있어. 내 이름은 안 줘. 그래도 갈게.']],finish:true}],
  finish:{coin:2000,items:[['hp3',4],['mp2',4]],sub:'"기다려. 지금 가고 있어."',info:'2부 항해 준비'},
  guide(st){if(M.id!=='g1c11eira')return M.id==='g1c11ice'&&!st.b.edge?{c:72,label:'얼음 끝'}:null;if(!st.b.note)return {c:22,label:'수첩'};if(st.b.drawn&&!st.b.map)return {c:40,label:'지도 상자'};if(st.b.map&&!st.b.letters)return {c:70,label:'고람'};if(st.b.letters)return {c:81,label:'얼음 끝'};return null;}});

/* ---------- 12장 · 늦은 해 ---------- */
const G12D={lamp:48,dur:90};
function g12Def(){const st=chs('g1c12');return M.id==='g1c12dock'&&st.b.start&&!st.b.defend;}
{const _um=updateMob;updateMob=function(e,dt){if(e.kind!=='g_lampdrop'||e.gone)return _um(e,dt);const f=chs('g1c12').flags,lx=G12D.lamp*TS+8,ex=e.x+e.w/2,dir=Math.sign(lx-ex);
  const block=mates.find(m=>!m.down&&m.d.role==='tank'&&Math.abs(m.x+m.w/2-ex)<24&&Math.sign(lx-(m.x+m.w/2))===dir);
  e.vx=block?0:dir*MOBS.g_lampdrop.spd;e.face=dir;e.vy=Math.min((e.vy||0)+900*dt,400);moveX(e,e.vx*dt);moveY(e,e.vy*dt);e.flash=Math.max(0,(e.flash||0)-dt);
  if(block&&S.time-(block.blkFt||0)>1.2){block.blkFt=S.time;floats.push({x:block.x+5,y:block.y-16,t:'막음',life:0.6,col:'#ffb070'});}
  if(Math.abs(lx-ex)<14){e.gone=true;f.lamp=Math.max(0,(f.lamp==null?100:f.lamp)-6);burst(lx,e.y,'#ffc860',10,70);if(f.lamp<=0){f.lamp=50;g2Banner('고람이 불을 나눠 등잔을 다시 켠다');}}};}
g2Chapter({id:'g1c12',num:'1부 「늦은 해」 · 12장',title:'늦은 해',short:'1부 12장',prev:'g1c11',
  g2party:()=>['goram'].concat((S.g2.party||[]).filter(x=>x!=='goram'&&MATES[x]&&!MATES[x].guest)).slice(0,3),
  maps:[
    {id:'g1c12dock',name:'에이라 · 뼈배 진수대',cols:96,rows:22,theme:'g_dock',bright:0.46,ground:18,
      plats:[[20,30,15],[66,76,15]],props:[[6,'fire'],[30,'bone'],[44,'ship'],[60,'bone'],[90,'fire']],start:{c:40,r:17},
      npcs:[{id:'lena',c:10,r:17},{id:'g2vend3',c:16,r:17}],
      portals:[{c:93,r:17,to:'g2f_dock',label:'G05 · 진수대 얼음 만',needCh:'g1c12'}]},
    {id:'g1c12sea',name:'공허 입구 · 원 밖',cols:80,rows:20,theme:'g_voidedge',bright:0.3,ground:16,
      props:[[8,'bone'],[40,'lamp'],[72,'bone']],start:{c:20,r:15}}],
  beats:[
    {id:'start',when:{map:'g1c12dock'},card:true,scene:[
      ['goram','고람','진수대 얼음 밑에서 큰 고임이 솟았다! 등잔을 지켜라! …좋아, 배가 떴다!']],
      fn:()=>{g2Join('goram',{cap:3,party:true});chs('g1c12').flags.lamp=100;chs('g1c12').flags.defT=0;g2Banner('고람 합류 · 편성 3칸');},
      toast:'고람 합류 — 편성 3칸',hint:'진수 90초 방어 — 고람을 등잔 앞에 대기(고르기 → T), 딜러는 양옆. 실패는 없다'},
    {id:'defend',when:{map:'g1c12dock',cond:()=>(chs('g1c12').flags.defT||0)>=G12D.dur},scene:[],flash:0.4},
    {id:'lusen',when:{map:'g1c12dock'},scene:[]},
    {id:'kanon',when:{map:'g1c12dock'},scene:[],go:{map:'g1c12sea',c:20,r:15}},
    {id:'edge',when:{map:'g1c12sea',x:[30,50]},shake:0.5,scene:[
      ['dawn','새벽','(레나는 에이라에, 세라핀은 카논에 남았다. 새벽·미루·이나·에코·고람·테사가 탄 뼈배가 원 바깥 공허로 들어선 아흐레째 날.)']]},
    {id:'stop',when:{map:'g1c12sea',x:[50,72]},flash:1,scene:[
      ['ina','이나','(먼 하늘을 가리키며 숨을 멈춘다) …안 움직여.'],
      ['tesa','테사','해가 란 위에 완전히 멈춰 버렸어…! 이대로면 아르타엔 봄이 안 와!']],finish:true}],
  finish:{coin:3000,items:[['hp3',6],['mp3',4],['g2m_ex_goram1',1]],sub:'1부 「늦은 해」 끝 — 란 — 해. 아르타, 봄. 오지 않음.',info:'고람 합류 · 편성 3칸 · 사냥터 G05'},
  g2after(){S.g2.party=['goram'].concat((S.g2.party||[]).filter(x=>x!=='goram')).slice(0,3);if(S.g2.party.length<3)for(const id of S.g2.rost)if(!S.g2.party.includes(id)&&S.g2.party.length<3)S.g2.party.push(id);},
  post(dt){if(!g12Def()||S.state!=='play')return;const f=chs('g1c12').flags;f.defT=(f.defT||0)+dt;f.spT=(f.spT||0)+dt;
    if(f.spT>=3&&f.defT<G12D.dur-4&&live().filter(e=>e.kind==='g_lampdrop').length<14){f.spT=0;for(const c of [3,92]){const e=mkMob('g_lampdrop',c,17,null);e.temp=true;e.hpShow=3;enemies.push(e);}}
    if(f.defT>=G12D.dur)for(const e of live())if(e.kind==='g_lampdrop'){e.gone=true;burst(e.x+e.w/2,e.y,'#cfe6ff',8,50);}},
  things(cam){if(M.id!=='g1c12dock')return;const f=chs('g1c12').flags,X=Math.round(G12D.lamp*TS+8-cam.x),Y=Math.round(18*TS-cam.y);
    g.fillStyle='#5a4a32';g.fillRect(X-2,Y-30,4,30);g.fillStyle='rgba(255,200,110,'+(0.4+0.5*(f.lamp==null?1:f.lamp/100))+')';g.fillRect(X-5,Y-38,10,8);},
  lights(cam){if(M.id==='g1c12dock'){const f=chs('g1c12').flags;light(G12D.lamp*TS+8-cam.x,18*TS-34-cam.y,60+60*((f.lamp==null?100:f.lamp)/100),'rgba(255,200,120,A)');}},
  hud(){if(!g12Def())return;const f=chs('g1c12').flags,left=Math.max(0,Math.ceil(G12D.dur-(f.defT||0)));rr(400,56,160,12,4,'#262c38');rr(400,56,160*(f.lamp==null?100:f.lamp)/100,12,4,'#ffc860');
    otxt('진수 '+left+'초 · 뼈배 등잔 '+Math.round(f.lamp==null?100:f.lamp),480,88,14,'#ffe2a6','#000000','center','800');},
  guide(st){if(g12Def()){const gm=mates.find(m=>m.id==='goram');if(gm&&!(gm.hold&&Math.abs(gm.hold.x/TS-G12D.lamp)<4))return {c:G12D.lamp,label:'고람 대기 (T)',mate:{id:'goram',c:G12D.lamp}};}return null;}});
/* 상점 상인 (8-6): 카논 = 잉크골(M2) · 에이라 = 긴 밤(M3) */
defLook('g2vend2',{hs:'bob',hair:['#4a3a32','#32261e','#1e1612'],coat:['#5a6a9a','#3e4c7a','#28304e'],scarf:['#e0b850','#b08a30','#6a5018']});
defLook('g2vend3',{hs:'braids',hair:['#e8e4dc','#c0bab0','#8a847a'],coat:['#4a5a6a','#36424e','#222a32'],scarf:['#ffcf8a','#d8a060','#8a6030']});
Object.assign(NPCNAME,{g2vend2:'잉크골 재봉사',g2vend3:'에이라 뼈 장인'});
{const V={g2vend2:2,g2vend3:3};const _nt=npcTalk;npcTalk=function(id){if(g2On()&&V[id]){g2MateShop(V[id],id);return;}
  /* 2탄 장의 말 걸기 박자가 먼저 — 1탄 허브·퀘스트 래퍼(예: 에코)가 가로채지 않게 */const ch=chOf(M.id);if(g2On()&&ch&&ch.g2&&!chDone(ch.id))for(const b of ch.beats){const w=b.when||{};if(w.talk===id&&(!w.map||w.map===M.id)&&beatReady(ch,b)){runBeat(ch,b);return;}}_nt(id);};}
