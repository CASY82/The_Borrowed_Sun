/* ===== 2탄 1부 9~10장 (원고 09~10, 기획서 v1.5 5-1 · 7-8 ③ · 7-10 B02) =====
   9장 「다 건네고」: 미루 시점 + 이나·에코 · 브란의 마지막 밤 · 장례 의식(참석자에게 차례로 R 길게) · "다 건네고 가셨습니다" · 해가 깜빡이고 새벽이 사라졌다 돌아온다.
   10장 「고임의 겨울」: 테사 시점 + 손님 세라핀 · 양면 고임 — 세라핀에게 건네고 반대편 문에 대기(T) · 밤 셋(돈마의 마루 · 둘째 창고 · 케달 창고)
   B02 「금테 창고의 고임」: 두 면을 2초 안에 함께 풀 때마다 이름이 건네지고(HP −22%) 막이 다시 부푼다. 부푸는 소리 뒤 방울 셋. */
const G9_ATT=[{id:'yor',c:28,nm:'요르'},{id:'eiramourner',c:36,nm:'에이라 사람'},{id:'lena',c:44,nm:'레나'},{id:'dawn',c:54,nm:'새벽'}];
function g9Rit(){const f=chs('g1c9').flags;f.rit=f.rit||0;return f;}
function g9Next(){const st=chs('g1c9');if(M.id!=='g1c9lamp'||!st.b.funeral||st.b.buried)return null;const f=g9Rit();return G9_ATT[f.rit]||null;}
G2_HOLD.unshift({near:()=>{const a=g9Next();return !!a&&Math.abs(a.c*TS+8-(P.x+P.w/2))<34;},tick:()=>{const a=g9Next(),f=g9Rit();f.prog=(f.prog||0)+G2C.holdTick;S.g2.lastGive=S.time;
  g2fx.push({k:'beam',to:{x:a.c*TS+3,y:P.y,w:10},t:0.3,T:0.3});if(f.prog>=1.5){f.prog=0;f.rit++;floats.push({x:a.c*TS+8,y:P.y-30,t:'"미루가 '+a.nm+'에게 건넨다."',life:2,col:'#fff2c8'});burst(a.c*TS+8,P.y,'#ffe7a8',14,60);}}});
g2Chapter({id:'g1c9',num:'1부 「늦은 해」 · 9장',title:'다 건네고',short:'1부 9장',prev:'g1c8',pov:'miru',g2party:['ina'],
  maps:[{id:'g1c9lamp',name:'에이라 · 마지막 등',cols:80,rows:20,theme:'g_eira_hall',bright:0.32,ground:16,
    plats:[[60,70,13]],props:[[6,'pillar'],[16,'lamp'],[64,'lamp'],[74,'pillar']],start:{c:5,r:15},
    npcs:[{id:'bran',c:62,r:15,before:'funeral'},{id:'yor',c:28,r:15},{id:'eiramourner',c:36,r:15},{id:'lena',c:44,r:15},{id:'dawn',c:54,r:15,showIf:()=>!(chs('g1c9').flags.gone>S.time)}]}],
  beats:[
    {id:'start',when:{map:'g1c9lamp'},card:true,scene:[
      ['miru','미루','(브란은 그로부터 사흘을 더 살았다. 마을 사람들이 하나둘 언덕을 올라왔고, 브란은 한 사람 한 사람의 손을 잡았다. "브란이 요르에게 건넨다." 미루는 그 한마디에 모든 상황을 깨달았다.)'],
      ['dawn','새벽','다 건네고 가시려는 거죠.'],
      ['miru','미루','평생 남의 빛이 어디로 흐르는지 세며 살았던 추심관이니까. 자기 빛이 어디로 갈지 모르는 채로는 도저히 눈을 감을 수 없었을 거야.']],hint:'미루 시점 · 등 앞의 브란에게'},
    {id:'last',when:{map:'g1c9lamp',talk:'bran'},scene:[
      ['bran','브란','미루야. 마지막으로 딱 하나만 물어봐도 되겠니? …그 애가 마지막에 무슨 말을 남겼니?'],
      ['miru','미루','브란 아저씨한테… 고맙다고 전해 달래요. 끝까지 받으러 와 줘서 정말 고마웠다고요.'],
      ['bran','브란','바보 같은 녀석. 결국 받지도 못했는데.'],
      ['bran','브란','브란이 미루에게 건넨다.'],
      ['miru','미루','(브란이 길게 숨을 내쉬었다. 미루는 다음 숨이 이어지기를 숨죽여 기다렸다. 하지만 다음 숨은 끝내 돌아오지 않았다.)']],flash:0.6},
    {id:'funeral',when:{map:'g1c9lamp',x:[18,26]},scene:[
      ['lena','레나','(밤새 가슴 위에 심지를 올려 두었지만 불이 붙지 않았다.) 남은 빛이 하나도 없으니까 타지 않는 거야.']],
      hint:'참석자 앞에서 '+KT.repay+' 길게 — 요르 · 에이라 사람 · 레나 · 새벽 차례로'},
    {id:'buried',when:{map:'g1c9lamp',cond:()=>g9Rit().rit>=G9_ATT.length},scene:[
      ['yor','어부 요르','다 건네고 가셨습니다!'],
      ['miru','미루','(누군가 그 말을 따라 했고, 이어 모두가 따라 했다. 얼음 벌판 위로 그 말이 멀리 울려 퍼졌다.)'],
      ['lena','레나','이제 내가 첫 보증인이야. 꽃담이 돌아올 때까지 매일 아침 유리에 손을 올리고 등을 지킬 거야. 너는 가야 할 곳이 있잖아. 그러니까 내가 남는 거야.']]},
    {id:'blink',when:{map:'g1c9lamp'},shake:0.6,scene:[
      ['miru','미루','(해가 꺼졌다. 새벽이 앉아 있던 얼음 위에 털장갑 한 쌍만 남아 있었다. 숨 한 번 내쉴 만큼의 찰나였다.) 새벽!'],
      ['dawn','새벽','바다 밑에 있었어요. 아주 잠깐, 자꾸 제 이름을 부르던 그 어둠 속에….'],
      ['ina','이나','해는 서서히 꺼질지언정 저렇게 깜빡이지는 않아!'],
      ['echo','에코','누군가 해를 끌어당기고 있어요. 해가 끌려가지 않으려고 버티다가 깜빡이는 거예요.']],
      fn:()=>{chs('g1c9').flags.gone=S.time+1.2;S.flash=1;},finish:true}],
  finish:{coin:1800,items:[['hp2',6],['mp2',4]],sub:'다 건네고 가셨습니다.',info:'동료 신뢰 2단계 · 미루 시점'},
  guide(st){const a=g9Next();if(a)return {c:a.c,label:a.nm,hold:true};if(!st.b.last)return {c:62,label:'브란'};return null;},
  things(cam){if(M.id!=='g1c9lamp')return;const f=g9Rit(),st=chs('g1c9');if(!st.b.funeral)return;
    G9_ATT.forEach((a,i)=>{const X=Math.round(a.c*TS+8-cam.x),Y=Math.round(16*TS-cam.y-44);g.fillStyle=i<f.rit?'#ffe08a':i===f.rit?'rgba(255,226,140,'+(0.5+0.4*Math.sin(S.time*5))+')':'#4a4a5a';g.fillRect(X-1,Y,3,5);
      if(i===f.rit&&f.prog>0){g.fillStyle='#ffe08a';g.fillRect(X-9,Y-4,Math.round(18*f.prog/1.5),2);}});}});

/* ---------- 10장 · 테사 시점 ---------- */
const G10_DOOR={L:6,R:64};
function g10Ser(){return mates.find(m=>m.id==='serafin');}
function g10Two(){return live().find(e=>e.two&&e.mak>0)||null;}
/* 세라핀이 대기(T)로 고임 반대편에 서 있으면 그쪽 면에서 이름을 읽어 막을 깎는다 */
function g10Channel(dt){const m=g10Ser(),e=g10Two();if(!m||!e||m.down||!m.hold||m.stage<1)return;const ex=e.x+e.w/2,ms=Math.sign(m.x+m.w/2-ex),ps=Math.sign(P.x+P.w/2-ex);
  if(Math.abs(m.x+m.w/2-(e.x+e.w/2))>e.w/2+520)return;if(ms===ps&&ms!==0){if(S.time-(S.g2.chWarn||0)>3){S.g2.chWarn=S.time;toast('세라핀이 같은 쪽에 서 있다 — 반대편에 세워야 한다',1.8);}return;}
  m.decayT=Math.max(m.decayT,G2C.decay*0.5);g2MakHit(e,8*m.stage*dt,m);if(S.time-(m.chFx||0)>0.4){m.chFx=S.time;g2fx.push({k:'beam2',x0:m.x+m.w/2,y0:m.y+8,e,t:0.3,T:0.3});}}
{const _mh=g2MakHit;g2MakHit=function(e,amt,src){if(e&&e.kind==='g_goldheart'&&src==='dawn')amt*=4;return _mh(e,amt,src);};}
function g10Spawn(c){const e=mkMob('g_store20',c,17,null);e.temp=true;e.hpShow=3;e.onTwo=o=>{later(0.6,()=>{if(!o.gone){o.hp=0;defeatEnemy(o);}});};enemies.push(e);return e;}
g2Chapter({id:'g1c10',num:'1부 「늦은 해」 · 10장',title:'고임의 겨울',short:'1부 10장',prev:'g1c9',pov:'tesa',g2party:['serafin'],
  maps:[
    {id:'g1c10gold',name:'카논 · 금테 거리 (밤)',cols:130,rows:22,theme:'g_gold',bright:0.3,ground:18,
      plats:[[16,26,15],[50,60,15],[86,96,15]],props:[[6,'lamp'],[14,'house'],[30,'door'],[44,'house'],[68,'door'],[80,'house'],[100,'house'],[112,'door'],[124,'lamp']],start:{c:4,r:17},
      npcs:[{id:'donma',c:26,r:17},{id:'kedal',c:104,r:17,after:'n2done'},{id:'serafin',c:10,r:17,before:'start'}],
      portals:[{c:2,r:17,to:'g1c6kanon',label:'공동 등잔대로'},{c:116,r:17,to:'g1c10cellar',label:'케달 저택 창고',need:'kedal'},{c:127,r:17,to:'g2f_gold',label:'G04 · 금테 창고 골목',needCh:'g1c10'}]},
    {id:'g1c10cellar',name:'케달 저택 · 창고',cols:70,rows:20,theme:'g_cellar',bright:0.3,ground:16,
      plats:[[14,22,12],[48,56,12]],props:[[G10_DOOR.L,'door'],[20,'shelf'],[50,'shelf'],[G10_DOOR.R,'door']],start:{c:4,r:15},
      portals:[{c:2,r:15,to:'g1c10gold',label:'금테 거리로'}]}],
  beats:[
    {id:'start',when:{map:'g1c10gold'},card:true,scene:[
      ['tesa','테사','(테사는 숫자를 세었다. 그것이 테사가 가장 잘할 수 있는 일이었다. 여름이 끝날 무렵, 카논에 생겨난 고임은 모두 서른한 개에 달했다.)']],
      hint:'테사 시점 · 손님 세라핀 — '+KT.repay+' 건네기 · '+KT.cmdHold+' 대기(그 자리에 세워 둔다)'},
    {id:'n1',when:{map:'g1c10gold',x:[22,30]},scene:[
      ['serafin','세라핀','양쪽에서 잡아야 해. 나는 반대편에 설게. 네가 이름을 불러.']],fn:()=>{chs('g1c10').flags.n1=1;g10Spawn(36);},
      hint:'양면 고임 — 세라핀에게 빛을 건네고('+KT.repay+'), 고임 반대편으로 데려가 '+KT.cmdHold+' 대기 → 테사는 이쪽에서 '+KT.repay+' 길게. 두 면이 2초 안에 함께 풀려야 한다'},
    {id:'n1done',when:{map:'g1c10gold',cond:()=>chs('g1c10').flags.n1&&!live().some(e=>e.kind==='g_store20')},scene:[
      ['tesa','테사','(남에게 주려고 모은 빛조차 고여서 썩어 버렸다. 테사는 장부에 칸을 하나 더 그었다. \'건넨 빛.\')']],toast:'첫째 밤 · 돈마의 마루',hint:'둘째 밤 — 거리 가운데 창고'},
    {id:'n2',when:{map:'g1c10gold',x:[62,72]},card:false,scene:[
      ['tesa','테사','(미루의 편지가 왔다. \'새벽이 칸에 하나만 더 적어 줘. 브란 아저씨에게서 받았다고.\' 테사는 끝내 숫자를 적지 않았다.)']],fn:()=>{chs('g1c10').flags.n2=1;g10Spawn(76);}},
    {id:'n2done',when:{map:'g1c10gold',cond:()=>chs('g1c10').flags.n2&&!live().some(e=>e.kind==='g_store20')},scene:[
      ['tesa','테사','(그날 밤, 카논의 고임은 서른여섯 개로 불어났다. 그중 하나는 테사가 태어난 집 지하에 있었다.)']],hint:'오른쪽 · 케달에게'},
    {id:'kedal',when:{map:'g1c10gold',talk:'kedal'},scene:[
      ['kedal','케달','왔구나. 네 장부 칸에 내 이름을 올리러 왔느냐? 나는 감추지 않았어. 창고 문마다 정확한 숫자를 써 붙였고, 긴 밤이 오면 카논 전체에 내놓겠다고 적어 두었다.'],
      ['tesa','테사','누구에게요? 카논 전체에는 빛을 건넬 수 없어요. 카논에는 빛을 받을 손이 없으니까요. 주려고 모아 둔 빛도 실제로 건네기 전까지는 똑같이 고여 썩어 버려요.'],
      ['kedal','케달','(장갑을 벗자 손끝이 호박색으로 굳어 있었다) 맨손으로 떼어 보려다가 이렇게 됐다.'],
      ['tesa','테사','왜 진작 말씀하지 않으셨어요?'],
      ['kedal','케달','네가 우리 집 성씨를 말하지 않는 것과 같은 이유지.']],toast:'케달 저택 창고 (오른쪽)'},
    {id:'cellar',when:{map:'g1c10cellar',x:[8,20]},scene:[
      ['tesa','테사','(문 안쪽은 방 전체가 하나의 거대한 호박 덩어리였다. 문에는 숫자만 적혀 있었다. 1,359.) 오벌린, 장부청으로 뛰어가서 잉크골 사람들을 불러 주세요!']],hint:'B02 — 세라핀을 오른쪽 문 앞에 세워 두고('+KT.cmdHold+'), 테사는 왼쪽에서 '+KT.repay+' 길게. 문 숫자 대신 이름이 건네질 때마다 고임이 줄어든다'},
    {id:'boss',when:{map:'g1c10cellar',x:[4,66]},boss:{mob:'g_goldheart',c:35,r:15},
      after:[
      ['tesa','테사','(열두 번째 이름에서 무릎이 꺾였다. 그때, 딱딱한 손끝이 어깨에 닿았다.)'],
      ['kedal','케달','케달이…. 테사에게 건넨다.'],
      ['tesa','테사','(24년 만에 아버지가 딸에게 처음으로 무언가를 건네고 있었다.) 테사가… 겔다에게 건넨다.'],
      ['serafin','세라핀','세라핀이 케달에게 건넨다.'],
      ['tesa','테사','(스물일곱 계단을 따라 손과 손이 길게 이어졌다. 심장을 완전히 풀어내는 데는 꼬박 밤을 새워야 했다.)']],flash:0.8,toast:'금테 창고의 고임이 풀렸다'},
    {id:'ledger',when:{map:'g1c10cellar'},scene:[
      ['oberlin','오벌린','케달 님께서 창고 문의 숫자를 지우고 저희 이름을 적으셨습니다. 제 이름은 두 번이나 틀리셨습니다.'],
      ['serafin','세라핀','소리가 들린다. 글씨를 쓰는 소리.'],
      ['tesa','테사','(대원장이 깨어 있었다. 빛으로 된 새 장에 아직 마르지 않은 글자가 떠올라 있었다.) \'빌린 것: 해. 갚을 날…\' 비어 있어요. \'빌린 자… 란.\''],
      ['serafin','세라핀','대원장은 누군가 빌릴 때만 스스로 기록한다.']],finish:true}],
  finish:{coin:2400,items:[['hp3',4],['mp2',6]],sub:'빌린 자: 란 · 빌린 것: 해 · 갚을 날: (빈칸)',info:'양면 고임 · 대기('+KT.cmdHold+') · 사냥터 G04 · 이름 정표 「테사의 금테 단추」'},
  g2after(){g2Join('tesa');},
  post(dt){if(S.state!=='play')return;g10Channel(dt);if(M.id!=='g1c10cellar')return;const f=chs('g1c10').flags,e=enemies.find(o=>o.kind==='g_goldheart'&&!o.gone);if(!e)return;e.g2boss=true;if(e.gb){e.x=e.gb.home;e.vx=0;}
    if(!e.onTwo)e.onTwo=o=>{f.names=(f.names||0)+1;const NM=['테사가 오벌린에게 건넨다.','테사가 미아에게 건넨다.','테사가 바름에게 건넨다.','테사가 돈마에게 건넨다.','케달이…'];
      floats.push({x:o.x+o.w/2,y:o.y-40,t:'"'+NM[Math.min(f.names-1,4)]+'"',life:2.4,col:'#fff2c8'});g2Banner('이름이 건네졌다 · '+f.names+'/5');
      o.hp-=Math.round(o.hpMax*0.22);o.flash=0.3;if(o.hp<=0){o.hp=0;defeatEnemy(o);return;}later(3,()=>{if(!o.gone){g2TwoReset(o,450);g2Banner('창고가 다시 숨을 쉰다 · 막 450');}});};
    f.swell=(f.swell||0)+dt;if(f.swell>14&&live().filter(o=>o.kind==='g_drop20').length<6){f.swell=0;g2Banner('부푸는 소리…');later(2,()=>{if(e.gone)return;for(const dc of [-8,8,0]){const a=mkMob('g_drop20',Math.round((e.x+e.w/2)/TS)+dc,dc?15:11,null);a.temp=true;a.hpShow=3;enemies.push(a);}});}},
  guide(st){const m=g10Ser(),e=g10Two();if(!e||!m)return st.b.n1done&&!st.b.n2?{c:67,label:'둘째 창고'}:st.b.n2done&&!st.b.kedal?{c:104,label:'케달'}:null;
    const ec=Math.round((e.x+e.w/2)/TS),pc=Math.round((P.x+P.w/2)/TS),far=M.id==='g1c10cellar'?G10_DOOR.R:ec+7;
    const held=m.hold&&Math.abs(m.hold.x/TS-far)<5&&m.stage>=1;if(!held)return {c:far,label:'세라핀 대기 ('+KT.cmdHold+')',mate:{id:'serafin',c:far}};
    const T=e.two;return {c:ec-Math.ceil(e.w/TS/2)-2,label:'왼쪽에서 '+KT.repay+' 길게',hold:T.L>20||T.R<=0};},
  hud(){const e=g10Two();if(!e||!e.two)return;const T=e.two;const W=120;
    rr(480-W-6,60,W,10,3,'#262c38');rr(480-W-6,60,W*T.L/T.max,10,3,T.L>0?'#ffc860':'#5a5040');rr(486,60,W,10,3,'#262c38');rr(486,60,W*T.R/T.max,10,3,T.R>0?'#ffc860':'#5a5040');
    otxt('왼쪽 면 '+Math.ceil(T.L)+' · 오른쪽 면 '+Math.ceil(T.R)+(chs('g1c10').flags.names?' · 이름 '+chs('g1c10').flags.names+'/5':''),480,88,13,'#ffe2a6','#000000','center','800');}});
{const _dm=drawMates;drawMates=function(cam){_dm(cam);for(const f of g2fx)if(f.k==='beam2'&&f.e&&!f.e.gone){const a=f.t/f.T;g.strokeStyle='rgba(200,180,255,'+a+')';g.lineWidth=1;g.beginPath();g.moveTo(f.x0-cam.x,f.y0-cam.y);g.lineTo(f.e.x+f.e.w/2-cam.x,f.e.y+f.e.h/2-cam.y);g.stroke();}};}
