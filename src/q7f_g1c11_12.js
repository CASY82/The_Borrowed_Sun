/* ===== 2탄 1부 11~12장 (원고 11~12, 기획서 v1.5 5-1) — 1부 끝 =====
   11장 「원 밖의 점」: 미루 수첩에 열다섯 해 전 원과 바깥 점을 다시 그리기 · 등지기 1번의 지도 · 고람의 돛 없는 뼈배 · 얼음 끝에서 "기다려. 가고 있어."
   12장 「늦은 해」: 고람 합류(편성 3칸) · 진수 90초 방어(실패 없음, 뼈배 등잔으로 몰려드는 방울) · 루센 · 카논 · 원 밖 · 해가 란 위에서 멈춘다. */
function g11Draw(){const f=chs('g1c11').flags,n=f.dr||0;const Q=[
  ['(종이 옆에 수첩을 펴고 숯을 쥐여 주었다.) 내 수첩에도 그려 줘. 해가 도는 길. 원부터.',[['끝을 이어 닫는다',0],['끝을 조금 벌려 둔다',1]],'닫으면 안 돌아올 것 같아서. 끝은 조금 벌려 둬.'],
  ['여기가 처음, 여기가 녹스, 여기가 아르타. 나는 거기까지만 그렸어. 그 사람이 하나 더 찍은 건 어디였지?',[['원 안, 처음 옆에',0],['원 밖, 녹스와 아르타 사이로 한 마디쯤',1]],'아니. 안이 아니었어. 밖이었어. 아무도 없는 데.'],
  ['그 사람이 그랬어. 저기에도 누가 있을 것 같아서요. 그러고는—',[['점을 지웠다',0],['원에서 점까지 짧게 줄을 그었다',1]],'아니. 그 사람은 안 지웠어. 옮겨 그릴 때 뺀 건 나야.']];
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
    {id:'start',when:{map:'g1c11eira'},card:true,scene:[
      ['dawn','새벽','(장례를 치르고 이레 뒤, 해가 또 깜빡 꺼졌다. 손가락 끝까지 흐려졌다가 돌아왔다.)'],
      ['miru','미루','또 들렸지? 뭐라고 해?'],
      ['dawn','새벽','대답해 달래.']],hint:'미루의 수첩 (왼쪽)'},
    {id:'note',when:{map:'g1c11eira',at:{c:22,r:15,label:'미루의 수첩'}},scene:[
      ['miru','미루','\'처음\'에서도 이렇게 그렸어. 마지막 밤에, 하얀 돌바닥에 숯으로. 처음, 녹스, 아르타. 나는 거기까지만 그렸어.'],
      ['dawn','새벽','바깥에 있는 그건 뭐야?'],
      ['miru','미루','이건 내가 찍은 게 아니야. 그 사람이 찍었어. 저기에도 누가 있을 것 같아서요, 하면서. 그러고는 원에서 거기까지 줄을 하나 그었어.']],fn:()=>g11Draw()},
    {id:'drawn',when:{map:'g1c11eira',cond:()=>!!chs('g1c11').flags.drawn},scene:[
      ['miru','미루','(새벽이 숯을 집어 원에서 바깥의 점까지 짧은 줄을 그었다. 끝이 조금 올라갔다.) 똑같이 긋네.'],
      ['dawn','새벽','몰라. 손이 그냥 그렇게 가.']],hint:'레나의 지도 상자'},
    {id:'map',when:{map:'g1c11eira',at:{c:40,r:15,label:'등지기 1번의 지도 상자'}},scene:[
      ['lena','레나','첫 등지기들이 등을 세우면서 남긴 지도야. 장부 맨 밑에 깔려 있었어.'],
      ['miru','미루','거의 똑같아. 그 사람이 찍은 점이 아주 조금 더 멀 뿐이야. …나중에 옮겨 그릴 때, 나는 그 점을 안 그렸어. 란은 죽은 섬이라고 생각했으니까.'],
      ['echo','에코','(지도 위의 글자를 덮고, 꽃담의 목소리로 두 음절을 냈다.) 바다에서 들었어. 누가 그렇게 불렀어. 그 사람이 따라 해 봤어. 자꾸 따라 해 봤어.'],
      ['dawn','새벽','란.']],toast:'점 = 란 (녹스와 아르타 사이)'},
    {id:'letters',when:{map:'g1c11eira',talk:'goram'},scene:[
      ['goram','고람','동굴의 뼈가 아직도 따뜻하더군. 누가 방금까지 누워 있었던 것처럼. 그 옆의 뼈로 깎았지. 돛이 필요 없는 배야. 갈 데를 제가 알아.'],
      ['nel','넬','테사 편지예요. 그리고 이건 우리 셋이가 쓴 거고요.'],
      ['dawn','새벽','\'새벽 오빠. 빈손 아니어도 돌아와. 셋.\''],
      ['ina','이나','달마다 한 번씩 늘어. 꺼져 있는 시간도 길어지고. 봄이 되면 해가 그 앞을 지나야 해. 그때 제일 세게 당겨질 거야. 그러면 새벽도 같이…….'],
      ['lena','레나','이걸 가져가. 나는 남는 사람이에요. 꽃담이 돌아왔을 때 불이 켜져 있어야 집을 찾아오죠.']],toast:'얼음 끝으로 (오른쪽)'},
    {id:'edge',when:{map:'g1c11ice',x:[66,78]},fn:()=>g11Answer()},
    {id:'answer',when:{map:'g1c11ice',cond:()=>!!chs('g1c11').flags.ans},flash:0.5,scene:[
      ['dawn','새벽','기다려. 지금 가고 있어. 내 이름은 못 줘. 그래도 내가 갈게.'],
      ['miru','미루','대답했어? …이름은?'],
      ['dawn','새벽','안 줬어.'],
      ['echo','에코','들었어요.'],
      ['dawn','새벽','(바다가 끝나는 데서 등불 하나가 켜졌다.)']],finish:true}],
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
      ['goram','고람','(고람이 손바닥으로 용골을 툭툭 두드렸다.) 들를 데가 있다고 일러 뒀더니 알아듣는군. …얼음 밑에서 고임이 올라온다! 등잔을 지켜라!']],
      fn:()=>{g2Join('goram',{cap:3,party:true});chs('g1c12').flags.lamp=100;chs('g1c12').flags.defT=0;g2Banner('고람 합류 · 편성 3칸');},
      toast:'고람 합류 — 편성 3칸',hint:'진수 90초 방어 — 고람을 등잔 앞에 대기(고르기 → '+KT.cmdHold+'), 딜러는 양옆. 실패는 없다'},
    {id:'defend',when:{map:'g1c12dock',cond:()=>(chs('g1c12').flags.defT||0)>=G12D.dur},scene:[
      ['goram','고람','좋아, 떴다!']],flash:0.4},
    {id:'lusen',when:{map:'g1c12dock'},scene:[
      ['nelkid','셋','오빠, 또 가지? 어디로?'],
      ['dawn','새벽','원 밖으로.'],
      ['nelkid','셋','손 줘 봐. 빈손 쪽. (숯으로 둥근 고리를 그린다) 됐다. 일부러 벌린 거야. 닫아 버리면 오빠가 안 돌아올 것 같아서.'],
      ['goram','고람','넬, 너는 여기 있어야 할 다리야. 루센에 네가 서 있어야 우리가 돌아올 데가 생기지.']]},
    {id:'kanon',when:{map:'g1c12dock'},scene:[
      ['kedal','케달','돛도 없는 배에 딸을 태워 보내다니. 창고의 등잔은 하나도 남기지 않고 내놓았다. 이건 거기서 꺼낸 게 아니야. 사흘 밤 걸려서 내가 만들었다. 그러니 장부에 세지 마라.'],
      ['serafin','세라핀','카논은 내가 지킨다. 고임도, 등잔도, 사람도 내가 셀 거야. 해가 안 오면 안 오는 날수도. 너는 이 자리만 기억해라. 여기로 나갔으니 여기로 들어오면 돼.']],go:{map:'g1c12sea',c:20,r:15}},
    {id:'edge',when:{map:'g1c12sea',x:[30,50]},shake:0.5,scene:[
      ['ina','이나','(수평선 위에 희미한 빛 세 개가 떨어져 떠 있었다.) 처음, 녹스, 아르타. 우리가 원 바깥에 나와 있는 거야.'],
      ['dawn','새벽','(해가 깜빡일 때마다 왼손이 통째로 없어졌다. 없어진 자리에, 셋이 그려 준 숯 원만 떠 있었다.)'],
      ['miru','미루','셋이 참 잘 그렸네. …무섭지?'],
      ['dawn','새벽','그런데 진짜 무서운 건 그 소리가 아니야. 내가 주고 싶어질까 봐. 이름을 내주면 안 아플 것 같았어. 그 생각이 너무 금방 났어.'],
      ['miru','미루','그 사람은 돌단 앞에서 이름을 건넸어. 하나도 안 무서운 목소리로. 그런데 너는 기다리라고 했잖아. 이름은 못 준다고. 나는 네가 달라서 좋아.']]},
    {id:'stop',when:{map:'g1c12sea',x:[50,72]},flash:1,scene:[
      ['ina','이나','안 움직여. 세 번째 조각부터 빛이 드는 자리가 그대로야. 해가 멈췄어.'],
      ['goram','고람','렌즈군.'],
      ['tesa','테사','오늘입니다. 아르타에 봄이 오는 날이에요. (장부의 빈 자리에) \'아르타, 봄. 오지 않음.\''],
      ['dawn','새벽','(어제까지 해는 늦고 있었다. 오늘 해는 늦은 것이 아니었다. 멈춰 있었다.)']],finish:true}],
  finish:{coin:3000,items:[['hp3',6],['mp3',4],['g2m_ex_goram1',1]],sub:'1부 「늦은 해」 끝 — 란 — 해. 아르타, 봄. 오지 않음.',info:'고람 합류 · 편성 3칸 · 사냥터 G05'},
  g2after(){S.g2.party=['goram'].concat((S.g2.party||[]).filter(x=>x!=='goram')).slice(0,3);if(S.g2.party.length<3)for(const id of S.g2.rost)if(!S.g2.party.includes(id)&&S.g2.party.length<3)S.g2.party.push(id);},
  post(dt){if(!g12Def()||S.state!=='play')return;const f=chs('g1c12').flags;f.defT=(f.defT||0)+dt;f.spT=(f.spT||0)+dt;
    if(f.spT>=3&&f.defT<G12D.dur-4&&live().filter(e=>e.kind==='g_lampdrop').length<14){f.spT=0;for(const c of [3,92]){const e=mkMob('g_lampdrop',c,17,null);e.temp=true;e.hpShow=3;enemies.push(e);}}
    if(f.defT>=G12D.dur)for(const e of live())if(e.kind==='g_lampdrop'){e.gone=true;burst(e.x+e.w/2,e.y,'#cfe6ff',8,50);}},
  things(cam){if(M.id!=='g1c12dock')return;const f=chs('g1c12').flags,X=Math.round(G12D.lamp*TS+8-cam.x),Y=Math.round(18*TS-cam.y);
    StoryArt.dark(X,Y,22,43);StoryArt.light(X,Y,22,43,Math.min(1,Math.max(0,(f.lamp??100)/100)));},
  lights(cam){if(M.id==='g1c12dock'){const f=chs('g1c12').flags;light(G12D.lamp*TS+8-cam.x,18*TS-34-cam.y,60+60*((f.lamp==null?100:f.lamp)/100),'rgba(255,200,120,A)');}},
  hud(){if(!g12Def())return;const f=chs('g1c12').flags,left=Math.max(0,Math.ceil(G12D.dur-(f.defT||0)));rr(400,56,160,12,4,'#262c38');rr(400,56,160*(f.lamp==null?100:f.lamp)/100,12,4,'#ffc860');
    otxt('진수 '+left+'초 · 뼈배 등잔 '+Math.round(f.lamp==null?100:f.lamp),480,88,14,'#ffe2a6','#000000','center','800');},
  guide(st){if(g12Def()){const gm=mates.find(m=>m.id==='goram');if(gm&&!(gm.hold&&Math.abs(gm.hold.x/TS-G12D.lamp)<4))return {c:G12D.lamp,label:'고람 대기 ('+KT.cmdHold+')',mate:{id:'goram',c:G12D.lamp}};}return null;}});
/* 상점 상인 (8-6): 카논 = 잉크골(M2) · 에이라 = 긴 밤(M3) */
defLook('g2vend2',{hs:'bob',hair:['#4a3a32','#32261e','#1e1612'],coat:['#5a6a9a','#3e4c7a','#28304e'],scarf:['#e0b850','#b08a30','#6a5018']});
defLook('g2vend3',{hs:'braids',hair:['#e8e4dc','#c0bab0','#8a847a'],coat:['#4a5a6a','#36424e','#222a32'],scarf:['#ffcf8a','#d8a060','#8a6030']});
Object.assign(NPCNAME,{g2vend2:'잉크골 재봉사',g2vend3:'에이라 뼈 장인'});
{const V={g2vend2:2,g2vend3:3};const _nt=npcTalk;npcTalk=function(id){if(g2On()&&V[id]){g2MateShop(V[id],id);return;}
  /* 2탄 장의 말 걸기 박자가 먼저 — 1탄 허브·퀘스트 래퍼(예: 에코)가 가로채지 않게 */const ch=chOf(M.id);if(g2On()&&ch&&ch.g2&&!chDone(ch.id))for(const b of ch.beats){const w=b.when||{};if(w.talk===id&&(!w.map||w.map===M.id)&&beatReady(ch,b)){runBeat(ch,b);return;}}_nt(id);};}
