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
      ['miru','미루','(브란은 그날로부터 사흘을 더 살았다. 첫째 날 오후부터 언덕 위 등의 집 앞에 사람들이 조용히 줄을 섰다. 무언가를 받으러 온 줄이 아니었다. 가장 먼저 들어온 건 손가락이 세 개뿐인 나이 든 어부였다. 브란이 손바닥을 위로 해서 내민다.)'],
      ['bran','브란','브란이 요르에게 건넨다.'],['lena','레나','(말리려는 미루의 팔을 붙잡는다. 손끝이 미세하게 떨린다.) 본인이 직접 정한 거야. 어젯밤에. 너희가 도착하기도 전부터 이미 마음먹어 둔 일이야.'],
      ['dawn','새벽','(언덕 위, 레나의 장갑을 낀 채 바다를 보며. 묻는 말이 아니다.) 다 주려는 거예요.'],['miru','미루','응. 추심관이었잖아. 남의 빛이 어디로 흘러가는지 평생 세며 살던 사람이야. 자기 빛이 어디로 가는지도 모른 채로는 눈을 감을 수 없었을 거야. 받는 사람이 없는 빛은 고이니까.']],hint:'미루 시점 · 등 앞의 브란에게'},
    {id:'last',when:{map:'g1c9lamp',talk:'bran'},scene:[
      ['lena','레나','(둘째 날 저녁에야 줄이 끊겼다. 에이라 사람들이 모두 한 번씩 다녀갔다.) 이제 나랑 너, 새벽이, 그리고 이나만 남았어.'],
      ['bran','브란','(셋째 날 밤, 한 사람씩 부른다. 이나의 손을 잡고 녹스의 말이 아닌 자기 말로) 브란이 이나에게 건넨다. 나는 너희에게 받을 빚이 있다고 평생 생각하며 살았다. 하지만 거꾸로였어.'],
      ['dawn','새벽','(짧게 머물다 나온다. 장갑을 벗은 맨손의 손끝이 에이라에 온 뒤 처음으로 또렷하다. 젖은 목소리로) 아저씨가 제 이름을 불러 주셨어요. \'새벽\'이라고. 처음으로 제 눈을 똑바로 보면서요.'],
      ['bran','브란','(등 하나만 고요히 밝은 방. 눈을 뜬다.) 미루. 마지막으로 하나만 물어도 되겠냐. …마지막에 뭐라고 했냐. 세온이 무슨 말을 남겼어.'],
      ['miru','미루','(목울대가 뜨겁게 차오른다. 세온의 목소리를 흉내 내지 않으려 애쓰며, 자기 목소리로) 브란한테… 고맙다고 전해 달라고 했어요. 받으러 와 줘서 정말 고마웠다고.'],['bran','브란','(한동안 말이 없다. 눈을 감은 채) 바보 같은 놈. …끝내 받지도 못했는데.'],
      ['bran','브란','(입가가 천천히 움직인다. 미소다. 열두 해 동안 참아 온 미루의 눈물이 한꺼번에 쏟아진다. 둥근 고리만 남은 손바닥을 위로 해서 내민다.) 브란이 미루에게 건넨다.']],flash:0.6},
    {id:'funeral',when:{map:'g1c9lamp',x:[18,26]},scene:[
      ['miru','미루','(다음 숨은 오지 않았다. 손의 온기는 천천히 식어 미루의 손과 같은 온도가 되었다. 그 안에는 고인 빛이 단 한 점도 남아 있지 않았다. 에이라에서는 죽은 사람을 얼음 속에 묻고, 가슴 위에 하룻밤 올려 두었던 심지를 돌무더기 위에 얹는다. 몸에 남은 생명빛이 옮겨 붙어 며칠 동안 탄다. \'남은 불\'이다.)'],
      ['lena','레나','남은 사람이 차례로 불을 건네. 받는 사람 이름을 부르면서. …미루, 네가 해.']],
      hint:'참석자 앞에서 R 길게 — 요르 · 에이라 사람 · 레나 · 새벽 차례로'},
    {id:'buried',when:{map:'g1c9lamp',cond:()=>g9Rit().rit>=G9_ATT.length},scene:[
      ['miru','미루','(그런데 밤새 브란의 가슴 위에 올려 두었던 심지에는 불이 붙지 않았다. 레나는 울지 않았다. 사람들 사이에 수군거림이 번진다. 남은 불이 전혀 없는 사람은 대체 어떤 사람인가. 에이라의 말에는 그런 사람을 가리키는 말이 없었다.)'],
      ['yor','요르','(모자를 벗고, 사흘 전 브란이 맞잡아 준 세 손가락의 손바닥을 사람들에게 들어 보인다.) 다 건네고 가셨습니다.'],
      ['lena','레나','(그 말이 사람에게서 사람으로 건너간다. 아이 하나가 어설프게 따라 하고, 어른들은 웃으면서 눈물을 훔친다. 그날 오후, 레나가 장부 보증인 줄의 자기 이름 옆에 작게 쓴다.) 남는 사람.'],['dawn','새벽','뭐라고 쓰신 거예요?'],
      ['lena','레나','세온은 여기 없고, 꽃담도 떠났어. 보증인이 셋인데 등 곁을 지키는 사람이 하나뿐이라면, 그 하나가 처음부터 다시 지키는 수밖에 없지. 내가 남아서 이 등을 볼 거야. 꽃담이 돌아올 때까지 매일 아침 유리 위에 손을 올리면서.'],
      ['miru','미루','저도—'],['lena','레나','너는 가야 할 곳이 있잖아. 그러니까 내가 남는 거야. (등지기 명단 맨 끝에 브란의 이름을 적고, 그 옆에 작은 그림을 그린다. 낮은 담장 하나와, 그 위로 뻗은 세 줄기 끝의 작은 동그라미.)'],
      ['miru','미루','(지지 않는 에이라의 여름 해, \'긴 낮\'. 언덕 위에 새벽과 나란히 앉아) 어제 고람 할아버지께 편지를 썼어. 루센으로 가는 배편에 부쳤거든. 열두 해 동안 뼈배를 고치고 계셨으니까—']]},
    {id:'blink',when:{map:'g1c9lamp'},shake:0.6,scene:[
      ['miru','미루','(해가 꺼졌다. 눈을 깜빡인 게 아니다. 하늘도 바다도 일순간 칠흑에 잠기고, 등 뒤의 마지막 등만 남았다. 바닥의 그림자는 하나뿐이다. 새벽이 앉아 있던 자리에는 레나의 장갑 한 쌍만 손이 쑥 빠져나간 모양 그대로 놓여 있다. 숨 한 번 들이마실 찰나, 해가 돌아온다. 미루의 손에 새벽의 맨 손목이 잡힌다.)'],
      ['dawn','새벽','(창백하게 질린 얼굴로, 먼 곳에서 돌아오는 듯한 목소리) …바다 밑에 있었어요. 아주 잠깐이었지만… 저를 부르는 쪽에 있었어요.'],
      ['ina','이나','(숨을 몰아쉬며 언덕을 뛰어 올라온다.) 녹스는 천 년 동안 해를 지켜봐 왔어. 해가 서서히 죽어가는 모습도 봤지. 하지만 이런 건 본 적이 없어. 해는 어두워질 수는 있어도, 절대 저렇게 깜빡이지는 않아!'],
      ['echo','에코','(그림자 속에서 웅— 하는 진동음. 열두 해 전 란의 하늘 아래 멈춰 서 있던 거대한 유리 산의 소리가, 이제 돌고 있다.) 당기고 있어요. 누군가 해를 끌어당기고 있어요. 해가 가지 않으려고 버티니까 저렇게 깜빡이는 거예요.']],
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
      ['tesa','테사','(여름이 저물 무렵, 카논의 고임은 서른하나가 되었다. 해가 깜빡이던 날 금테의 창문 덮개가 높이 순서대로 검게 닫혔다. 보름 뒤에는 잉크골에서도 하나가 숨을 쉬었다. 잉크골의 느린 장인 돈마가 다가올 긴 밤에 아이들에게 나눠 주려고 등잔 열여섯 개를 마루 밑에 모아 두었던 것이다. 주려고 모아 둔 빛마저 고였다.)'],
      ['serafin','세라핀','매일 밤 같은 창고에 같이 내려가자. 고임이 두 겹이면 한 사람으론 안 풀려. 내가 반대쪽 문에 설게. 네가 세워 둬.'],
      ['tesa','테사','세워 둬요?'],['serafin','세라핀','네가 정하라는 거야. 내가 어디 서 있을지. 장부지기 둘이 같은 쪽에 서면 셈이 한쪽으로만 맞으니까.']],
      hint:'테사 시점 · 손님 세라핀 — R 건네기 · T 대기(그 자리에 세워 둔다)'},
    {id:'n1',when:{map:'g1c10gold',x:[22,30]},scene:[
      ['donma','돈마','(마루 밑을 연다. 호박빛이 두 겹으로 굳어 있다.) 해가 깜빡일 때부터 무서워서… 애들 몰래 하나씩, 열여섯 개.'],
      ['tesa','테사','(두 겹이다. 앞에서 깎으면 뒤에서 다시 차오른다.)']],fn:()=>{chs('g1c10').flags.n1=1;g10Spawn(36);},
      hint:'양면 고임 — 세라핀에게 빛을 건네고(R), 고임 반대편으로 데려가 T 대기 → 테사는 이쪽에서 R 길게. 두 면이 2초 안에 함께 풀려야 한다'},
    {id:'n1done',when:{map:'g1c10gold',cond:()=>chs('g1c10').flags.n1&&!live().some(e=>e.kind==='g_store20')},scene:[
      ['tesa','테사','(마루 밑에 엎드려 돈마의 아이들 이름을 하나씩 부른다. 테사가 건네고, 세라핀이 건네고, 마지막으로 돈마가 떨리는 손으로 건넨다.)'],
      ['donma','돈마','(울면서) 돈마가… 우리 애들에게 건넨다. 바로 위 마루에 서 있는 애들한테.'],
      ['tesa','테사','(호박빛이 풀렸다. 그날 밤 아이들은 유난히 따뜻하게 잠들었지만, 긴 밤에 꺼내 쓸 빛은 한 점도 남지 않았다. 테사는 장부에 네 번째 칸을 그었다. 주려고 잠시 모아 둔 빛을, 욕심으로 쌓아 둔 \'두는 빛\'과 같은 칸에 적을 수는 없었다. 하지만 고임은 그 차이를 구분해 주지 않았다.)']],toast:'첫째 밤 · 돈마의 마루',hint:'둘째 밤 — 거리 가운데 창고'},
    {id:'n2',when:{map:'g1c10gold',x:[62,72]},card:false,scene:[
      ['tesa','테사','(가을 첫날, 미루의 편지. 마지막 줄: "새벽 칸에 하나 더 적어 줘. 브란에게서 받았어. 받은 칸에." 테사는 \'받은 빛\' 칸에 새벽, 그 옆에 브란이라고 쓰다 붓을 멈춘다. 누가 누구에게 걸었는지 적는 것. 연대 장부다. 숫자는 적지 않았다. \'다\'라는 말은 숫자로 바꿀 수 없으니까. 그날 밤 카논의 고임은 서른여섯이 되었다.)']],fn:()=>{chs('g1c10').flags.n2=1;g10Spawn(76);}},
    {id:'n2done',when:{map:'g1c10gold',cond:()=>chs('g1c10').flags.n2&&!live().some(e=>e.kind==='g_store20')},scene:[
      ['serafin','세라핀','(숨을 고르며) 다음은 네 집이야. 케달이 기다리고 있어.']],hint:'오른쪽 · 케달에게'},
    {id:'kedal',when:{map:'g1c10gold',talk:'kedal'},scene:[
      ['kedal','케달','(금테 꼭대기 저택. 바깥에서는 덮개 때문에 검은데, 안은 빈방까지 모든 등이 켜져 있다. 서재에서 고개도 들지 않고. 여전히 장갑을 꼈다.) 왔구나. 네 장부 칸에 내 이름이라도 적으러 온 것이냐.'],
      ['tesa','테사','제가 왜 여기까지 왔는지 이미 아시잖아요. 이 집 아래 창고가 지금 숨을 쉬고 있어요.'],['kedal','케달','(장부를 딸 쪽으로 돌려 놓는다. 테사가 새벽에게 장부를 보여 주던 방식과 똑같다.) 알고 있다. 해가 깜빡이고 있다. 여든여덟 푼, 여든일곱 푼. 곧 긴 밤이 온다. 어쩌면 영영 끝나지 않을지도 모르지. 그때 카논의 빛은 잉크골 마루 밑에 열여섯 개씩 흩어져 있어야 하느냐, 한곳에 모여 있어야 하느냐.'],
      ['tesa','테사','한곳에 가둬 두면 고여요.'],['kedal','케달','흩어져 있어도 고이더구나. 돈마의 마루 밑처럼. …네 장부에 그렇게 적혀 있었지.'],
      ['kedal','케달','너는 숫자를 믿지. 나 역시 그렇다. 나는 아무것도 감추지 않는다. 창고 문마다 숫자를 적어 두었어. 긴 밤이 오면 카논 전체에 내놓겠다고.'],['tesa','테사','누구에게요? 받는 사람의 이름을 적으셨나요? (목소리를 높이지 않는 법도 아버지에게서 배웠다.) 카논이라는 도시에는 손이 없어요. 주려고 모아 둔 빛도, 실제로 건네기 전까지는 쌓아 둔 빛과 똑같이 고여요.'],
      ['kedal','케달','(손가락 하나씩 장갑을 벗는다. 열 손가락 끝 마디가 모두 호박색으로 굳어 등불처럼 빛난다.) 매일 밤 내려갔다. 숫자가 맞는지 확인하려고. 그런데 어느 날부터 등잔들이 서로 녹아 붙어 셀 수가 없더구나. 그래서 맨손으로 떼어 보려고 했다.'],
      ['tesa','테사','…왜 진작 말하지 않으셨어요?'],['kedal','케달','(훨씬 늙고 지친 웃음) 네가 늘 아무 말도 하지 않는 것과 같은 이유지.'],
      ['kedal','케달','우리는 남에게 약한 모습을 보이지 않는 집안이다. 그건 네 할아버지에게서 물려받은 성미지. (발밑에서 둔탁한 울림. 거대한 호박 덩어리가 숨을 들이마시는 소리다.)']],toast:'케달 저택 창고 (오른쪽)'},
    {id:'cellar',when:{map:'g1c10cellar',x:[8,20]},scene:[
      ['tesa','테사','(일곱 살 때 숨바꼭질하다 열어 본 부엌 뒤 계단. 어머니가 일러 줬다. 별은 하늘에 떠 있어야 별이지, 방 안에 가두면 구슬일 뿐이라고.) 지금 당장 새 장부청으로 뛰어가요. 세라핀을 부르고, 잉크골 사람들을 최대한 많이 데려오라고. 테사가 부른다고 하면 다들 올 거예요.'],
      ['tesa','테사','오벌린.'],['oberlin','오벌린','(열두 해 만에 이름이 불리자 눈을 크게 뜬다. 케달이 고개를 끄덕인다.) 예, 아가씨.'],
      ['serafin','세라핀','반대쪽 문은 내가 맡을게. 데려다 놔.']],hint:'B02 — 세라핀을 오른쪽 문 앞에 세워 두고(T), 테사는 왼쪽에서 R 길게. 문 숫자 대신 이름이 건네질 때마다 고임이 줄어든다'},
    {id:'boss',when:{map:'g1c10cellar',x:[4,66]},boss:{mob:'g_goldheart',c:35,r:15},
      after:[['kedal','케달','(스물일곱 단 아래 방 전체가 한 덩어리의 호박이다. 테사는 저택 사람들의 이름을 부르고, 잉크골 이름을 부르다가 열두 번째에서 무릎이 꺾인다. 손등이 잿빛이 되었다. 그때 장갑을 벗은 손, 끝이 돌처럼 굳은 손이 딸의 어깨를 짚는다. 난생처음 해 보는 말처럼 서툴게) 케달이.'],['kedal','케달','…테사에게 건넨다.'],
        ['tesa','테사','(스물네 해 만에 처음으로 아버지에게서 받은 빛. 오래 묵어 조금 끈적하지만 흐른다. 다시 일어선다.) 테사가… 겔다에게 건넨다.'],['serafin','세라핀','(계단을 따라 손에 손을 잡은 줄이 내려온다. 그 끝, 흉터 손이 케달의 다른 쪽 어깨에 얹힌다.) 세라핀이 케달에게 건넨다.'],
        ['oberlin','오벌린','(긴 밤은 제날짜에 왔다. 첫날 밤, 금테의 하인이 처음으로 새 장부청 문을 두드린다. 모자를 쥔 채 문간에서) 나리께서… 아니, 케달 님께서 창고 문에 적혀 있던 숫자를 모두 지우셨습니다. 그리고 새로 적으셨습니다.'],['tesa','테사','뭐라고 적으셨는데요?'],
        ['oberlin','오벌린','(잔잔한 미소) 이름을요. 저희 하인들의 이름을 한 명씩 직접 물어보시면서요. 제 이름은 두 번이나 틀리셨더군요.']],flash:0.8,toast:'금테 창고의 고임이 풀렸다'},
    {id:'ledger',when:{map:'g1c10cellar'},scene:[
      ['serafin','세라핀','(자정이 지나 문간에 선다. 평생 누구에게도 내주지 않던 원장실의 낡은 쇠 열쇠를 들고) 소리가 난다.'],['tesa','테사','무슨 소리요?'],['serafin','세라핀','글씨를 쓰는 소리.'],
      ['tesa','테사','(사각, 사각. 붓을 쥔 사람이 없는데 대원장이 혼자 책장을 넘긴다. 마지막 장 다음, 뒤표지만 있어야 할 자리에 순수한 빛으로 된 새 장이 돋아났다. 빌린 것: 해. 갚을 날: 비어 있음. 떨리는 숨을 고르고 읽는다.) 빌린 자… 란.'],['serafin','세라핀','(문간에서, 낮게 가라앉은 목소리로) 대원장은… 누군가 빛을 빌려 갈 때만 기록을 남긴다.']],finish:true}],
  finish:{coin:2400,items:[['hp3',4],['mp2',6]],sub:'빌린 자: 란 · 빌린 것: 해 · 갚을 날: (빈칸)',info:'양면 고임 · 대기(T) · 사냥터 G04 · 이름 정표 「테사의 금테 단추」'},
  g2after(){g2Join('tesa');},
  post(dt){if(S.state!=='play')return;g10Channel(dt);if(M.id!=='g1c10cellar')return;const f=chs('g1c10').flags,e=enemies.find(o=>o.kind==='g_goldheart'&&!o.gone);if(!e)return;e.g2boss=true;if(e.gb){e.x=e.gb.home;e.vx=0;}
    if(!e.onTwo)e.onTwo=o=>{f.names=(f.names||0)+1;const NM=['테사가 오벌린에게 건넨다.','테사가 미아에게 건넨다.','테사가 바름에게 건넨다.','테사가 돈마에게 건넨다.','케달이…'];
      floats.push({x:o.x+o.w/2,y:o.y-40,t:'"'+NM[Math.min(f.names-1,4)]+'"',life:2.4,col:'#fff2c8'});g2Banner('이름이 건네졌다 · '+f.names+'/5');
      o.hp-=Math.round(o.hpMax*0.22);o.flash=0.3;if(o.hp<=0){o.hp=0;defeatEnemy(o);return;}later(3,()=>{if(!o.gone){g2TwoReset(o,450);g2Banner('창고가 다시 숨을 쉰다 · 막 450');}});};
    f.swell=(f.swell||0)+dt;if(f.swell>14&&live().filter(o=>o.kind==='g_drop20').length<6){f.swell=0;g2Banner('부푸는 소리…');later(2,()=>{if(e.gone)return;for(const dc of [-8,8,0]){const a=mkMob('g_drop20',Math.round((e.x+e.w/2)/TS)+dc,dc?15:11,null);a.temp=true;a.hpShow=3;enemies.push(a);}});}},
  guide(st){const m=g10Ser(),e=g10Two();if(!e||!m)return st.b.n1done&&!st.b.n2?{c:67,label:'둘째 창고'}:st.b.n2done&&!st.b.kedal?{c:104,label:'케달'}:null;
    const ec=Math.round((e.x+e.w/2)/TS),pc=Math.round((P.x+P.w/2)/TS),far=M.id==='g1c10cellar'?G10_DOOR.R:ec+7;
    const held=m.hold&&Math.abs(m.hold.x/TS-far)<5&&m.stage>=1;if(!held)return {c:far,label:'세라핀 대기 (T)',mate:{id:'serafin',c:far}};
    const T=e.two;return {c:ec-Math.ceil(e.w/TS/2)-2,label:'왼쪽에서 R 길게',hold:T.L>20||T.R<=0};},
  hud(){const e=g10Two();if(!e||!e.two)return;const T=e.two;const W=120;
    rr(480-W-6,60,W,10,3,'#262c38');rr(480-W-6,60,W*T.L/T.max,10,3,T.L>0?'#ffc860':'#5a5040');rr(486,60,W,10,3,'#262c38');rr(486,60,W*T.R/T.max,10,3,T.R>0?'#ffc860':'#5a5040');
    otxt('왼쪽 면 '+Math.ceil(T.L)+' · 오른쪽 면 '+Math.ceil(T.R)+(chs('g1c10').flags.names?' · 이름 '+chs('g1c10').flags.names+'/5':''),480,88,13,'#ffe2a6','#000000','center','800');}});
{const _dm=drawMates;drawMates=function(cam){_dm(cam);for(const f of g2fx)if(f.k==='beam2'&&f.e&&!f.e.gone){const a=f.t/f.T;g.strokeStyle='rgba(200,180,255,'+a+')';g.lineWidth=1;g.beginPath();g.moveTo(f.x0-cam.x,f.y0-cam.y);g.lineTo(f.e.x+f.e.w/2-cam.x,f.e.y+f.e.h/2-cam.y);g.stroke();}};}
