/* ===== 2부 12장 「우리도 빌렸다」 — 2부 끝 ===== */
defTheme('eira_hall',{sky:['#02060c','#081420'],far:['#0a1828','#102030'],shape:'ice',tiles:{top:'#a8c8e0',topLt:'#e0f0ff',body:'#2a4058',bodyLt:'#36506a',bodyDk:'#14202e'},accent:'#ffe8b0',part:{kind:'drift',col:'#e0f0ff',sp:0.04,size:1},lightCol:'rgba(255,240,200,A)'});
defLook('nogi',{hs:'bart',hair:['#d8d8d8','#b0b0b0','#808080'],coat:['#5a6a7a','#44525e','#2a343e'],scarf:['#a87a5a','#86603e','#5a3e26']});
defLook('noxf',{hs:'nel',hair:['#c8c0b0','#a8a090','#787060'],coat:['#a8a090','#888070','#585040']});
Object.assign(NPCNAME,{ina:'이나',elder:'장로',nogi:'녹이',noxf:'녹스 사람'});defLook('elder',Object.assign({},LOOK.noxw||{},{kind:undefined}));
addEntry('p2c11roof',{c:56,r:14,to:'p2c12yard',label:'사흘 뒤 · 살구등 가문의 마당',hidden:()=>!chDone('p2c11')});
chapter({id:'p2c12',num:'2부 「긴 밤」 · 12장',title:'우리도 빌렸다',short:'2부 12장',prev:'p2c11',home:'p2c12yard',
  party:st=>[{id:'miru',sc:0.82,glow:'255,190,140'},{id:'lena'}].concat(st.b.ina?[{id:'ina',sc:0.8}]:[]),
  maps:[
    {id:'p2c12yard',name:'살구등 가문의 마당 · 장례',cols:60,rows:20,theme:'soltar_dark',bright:0.1,safe:true,ground:17,props:[[6,'house'],[50,'house'],[30,'pillar']],start:{c:4,r:16},
      npcs:[{id:'bors',c:14,r:16},{id:'serafin',c:44,r:16},{id:'porter',c:22,r:16},{id:'tclerk',c:26,r:16},{id:'kai',c:34,r:16}],portals:[{c:57,r:16,to:'p2c12down',label:'바닥의 구멍 · 아래로',need:'down'}]},
    {id:'p2c12down',name:'그늘계 · 엷어진 장부',cols:110,rows:20,theme:'underside',bright:0.92,safe:true,ground:16,start:{c:4,r:15},extra:{noLamp:true}},
    {id:'p2c12nox',name:'녹스 · 웅성거리는 들판',cols:120,rows:22,theme:'nox',bright:0.8,safe:true,ground:19,start:{c:4,r:18},
      npcs:[{id:'aurg',c:30,r:18,sc:2.2},{id:'noxf',c:20,r:18},{id:'noxf',c:44,r:18},{id:'noxf',c:52,r:18,sc:0.9},{id:'elder',c:60,r:18},{id:'ina',c:112,r:18,sc:0.8,before:'ina'}]},
    {id:'p2c12eira',name:'에이라 · 침묵의 관',cols:70,rows:20,theme:'eira_hall',bright:0.18,safe:true,ceil:2,ground:17,start:{c:4,r:16},npcs:[{id:'nogi',c:50,r:16}]}],
  beats:[
    {id:'start',when:{map:'p2c12yard'},card:true,fn:()=>{P.cur='seon';},scene:[
      ['lena','레나',['(이라는 묻을 유해도 남기지 않고 갔다. 그가 진 빚도 없다. 마지막 남은 빛까지 기둥으로 내놓고 모두 갚았으니까.)','서기는 죽은 사람의 이름과 날짜, 남은 빚과 묻힌 곳을 적어. 그런데 할머니 줄에는 적을 게 없었어. 그래서 빈칸 옆에, 다른 서기라면 쓰지 않을 말을 보탰어. "이라. 다 갚았다."']],
      ['lena','레나','(솔타르는 사흘 동안 장례를 치렀다. 이라만을 위한 자리는 아니었다. 성벽 밖과 사엘, 빛 농원에서 겹빚에 거둬진 사람들을 함께 애도했다. 숫자를 정확히 아는 사람은 없었다. 세는 일은 나중에도 할 수 있었다.)']],hint:'마당 한가운데 · 등잔을 든 사람들'},
    {id:'song',when:{map:'p2c12yard',x:[26,34]},scene:[
      ['miru','미루','(기름과 갈대로 켠 등잔을 든 사람들이 살구등 저택 마당에 모였다. 첫 줄을 부른다.) 돌려드립니다…'],
      ['lena','레나','(솔타르에서는 장례 때 남은 빚을 읽었지 노래를 부르지 않았다. 가사를 아는 사람은 따라 부르고, 모르는 사람은 곡조만 흥얼거린다.)'],
      ['lena','레나','(노래에 끼지 않고 사람들의 손을 살핀다. 살구꽃 표가 있던 피부에 가는 흰 줄들. 한 줄인 사람도, 두 줄인 사람도 있다. 그늘계에서 본 장부의 괘선과 닮았다. 빈칸을 하나씩 손에 받은 것 같다.)']],hint:'보르스 · 세라핀'},
    {id:'bors',when:{map:'p2c12yard',talk:'bors'},scene:[
      ['bors','보르스','(자기 손과 다른 사람들의 손을 번갈아 본다. 마음에 들지 않는 얼굴이다.) 빈칸이라면 또 무언가 적힐 수도 있다는 뜻인데.'],
      ['serafin','세라핀','(장례 내내 혼자 성벽에 서서 세 손가락의 줄을 들여다본다. 평생 장부를 태우는 법을 쓴 손이다. 얼마 전 처음으로, 그 손으로 새기는 법을 썼다.)']]},
    {id:'down',when:{map:'p2c12yard',talk:'serafin'},scene:[
      ['miru','미루','(이라의 저녁빛을 받은 뒤 세온은 손가락 세 마디만큼 자랐다. 그 일을 두 사람 모두 사흘 동안 입에 올리지 않았다.) 다시 내려가 볼게요.'],
      ['lena','레나','에코가 아주 없어진 건 아닐 거야. 빚을 다 갚으면 장부에서 그 줄이 지워지지. 하지만 갚은 빛까지 사라지는 건 아니잖아. 어딘가로 갔을 거야.'],
      ['miru','미루','그럼 어디 있는지 찾아봐요.'],
      ['lena','레나','(장부는 갚은 자리에서 기록을 멈춘다. 그다음은 직접 따라가야 한다.) 그래, 나도 갈게. (이라의 이름이 적힌 장을 덮는다.)']],hint:'바닥의 구멍으로 (오른쪽 끝)'},
    {id:'thin',when:{map:'p2c12down',x:[40,60]},scene:[
      ['lena','레나','(에코가 없어도 갈 길이 보인다. 흰 괘선들 사이로 가느다란 빛의 흔적이 비스듬히 이어진다. 저녁빛이 섞인 금빛 티끌이 비처럼 지나간 자리에 남은 줄. 계속 아래를 향한다.)'],
      ['lena','레나',['(칸마다 새겨진 글자를 확인한다. 이름과 날짜만 남고 빛의 양이 텅 빈 줄이 훨씬 많다. 장부원이 적어 넣었던 가짜 빛, 예순둘의 자리가 비워진 것이다.)','빚을 갚으면 그늘계가 줄어든다. 서기들 사이에 오래 전해졌지만 누구도 확인하지 못한 말이야. 직접 본 첫 서기가 나야.']]],go:{map:'p2c12nox',c:4,r:18}},
    {id:'field',when:{map:'p2c12nox'},scene:[
      ['lena','레나','(녹스로 내려오자 소리가 먼저 들린다. 우는 소리, 웃는 소리, 아직 알아듣지 못하는 말. 끝없는 씨앗에 비하면 몇 개 되지 않지만, 여기엔 하나, 저기엔 셋이 열려 있다. 천 년 동안 접혀 있던 사람들이 팔다리를 편다. 일어나려다 넘어지면 곁의 사람이 붙든다.)'],
      ['seon','세온','(아우르가 한 사람 앞에 무릎을 꿇고 이름을 부르면, 그 사람이 고개를 들어 대답한다. 천 년 동안 혼자만 기억하고 불렀던 이름들이 이제 주인의 목소리를 되찾았다.)'],
      ['miru','미루','(열린 껍질에 해 질 무렵 같은 따뜻한 색이 남아 있다.) 할머니 빛이에요.']],hint:'레나는 무언가를 찾고 있다 · 들판의 가장자리'},
    {id:'ina',when:{map:'p2c12nox',talk:'ina'},scene:[
      ['lena','레나','(들판 가장자리, 회색 하늘이 아래로 이어지는 끝에 아이 하나가 맨땅에 다리를 내리고 앉아 있다. 열두 살쯤. 젖은 머리와 옷에서 이렌의 바닷물이 떨어진다. 레나가 아는 산호 냄새.)'],
      ['lena','레나','(낮게 걸린 해가 아이의 그림자를 레나 발끝까지 길게 늘인다. 그림자의 얼굴 자리에 더 짙은 점이 두 개 있다.)'],
      ['ina','이나','(오래 들었던 목소리의 얼굴을 맞춰 보려는 듯 레나를 바라본다. 자기 가슴을 가리키며, 이렌의 바닥에서 레나가 불렀던 소리를 그대로) 이나.'],
      ['ina','이나','잘 때 누가 날 불렀어. 멀리서 한 번, 아주 가까이에서 또 여러 번. (오래 쓰지 않아 갈라진 목소리.) 가까이 있던 건 내 목소리였어.'],
      ['ina','이나','(레나가 그림자 옆에 무릎을 꿇는다. 이나가 그림자를 보며 아주 조용히 말한다.) 이쪽.']],hint:'들판 한가운데 · 처음 눈을 뜬 장로'},
    {id:'elder',when:{map:'p2c12nox',talk:'elder'},scene:[
      ['aurg','아우르','(처음 깨어난 늙은 여자를 장로라고 소개한다. 녹스 말의 본래 뜻을 묻자 잠시 생각하다) …계약에 서명한 사람.'],
      ['aurg','아우르','(장로의 말을 한 문장씩 옮긴다.) 작은 해와 그 아이, 저녁빛을 보내 준 사람에게 감사하다고 하십니다. 우리가 깨지 못했던 이유가 차가운 빛뿐은 아니었다고……'],
      ['lena','레나','(다음 말을 듣고 아우르가 입을 다문다. 장로가 더 천천히 되풀이한다. 늙은 해처럼 희미한 얼굴이지만, 그가 놀랐다는 걸 알 수 있다.)'],
      ['ina','이나','(레나의 옷자락을 당긴다. 이렌에서 할머니의 할머니가 쓰던 말과 비슷해서 조금 알아듣는다.) 내가 말할게. …우리도 이 해를 다른 누군가에게서 빌렸대.'],
      ['lena','레나','(녹스의 해는 공허 너머 다른 섬에서 왔다. 얼마나 오래전인지, 그 섬이 뭐라고 불렸는지는 장로조차 모른다. 녹스 사람들은 오래 그 해를 썼고 해는 늙었다. 만기가 다가왔을 때 돌려줄 빛은 남지 않았다. 그래서 마지막 빛을 모아 몸을 씨앗처럼 접었다. 해를 다시 데워 줄 누군가를 기다리기 위해서. 그때 공허를 건너 일곱 사람이 찾아왔다.)'],
      ['lena','레나','(녹스가 아르타에 해를 건넨 건 소유권까지 넘긴 게 아니었다. 살아 있는 사람들의 하루를 빌려 해를 데워 달라는 부탁이었다. 장로는 녹스가 그 해를 빌리던 계약에 서명한 사람 중 하나였다. 아우르는 천 년 동안 그걸 몰랐다. 자기 백성의 해라고 믿고 지켰다.)'],
      ['aurg','아우르','(모두가 알아듣도록 아르타 말로) 왜 이제 말하셨습니까?'],
      ['ina','이나','지키는 사람이 남의 것임을 알면, 마지막까지 지키지 못할 거라고 생각했대요.'],
      ['miru','미루','그럼 원래 주인에게 돌려줄 날은 언제예요?'],
      ['ina','이나','정확한 날짜는 모르신대요. 대신 빌려준 사람들이 남긴 표가 있어요. 꺼지지 않는 등불 하나. 그 등이 꺼지면 만기가 온다고 했대요. …여기에는 없대요.'],
      ['miru','미루','그럼 어디 있는데요?'],
      ['lena','레나','(장로가 회색 하늘 너머, 아르타 쪽을 가리키며 낯선 땅 이름을 말한다. 레나는 아르타의 모든 지역을 장부에 적어 본 서기다. 그 가운데 유일하게 장부원 기록에 빚 한 줄 없는 땅. 얼음과 눈으로 덮여 누구도 빌리지 않는 곳. 천 년 동안 꺼지지 않은 등 이야기도 들은 적이 있다.) …에이라.']],go:{map:'p2c12eira',c:4,r:16}},
    {id:'eira',when:{map:'p2c12eira'},scene:[
      ['nogi','녹이',['(에이라의 등지기, 녹이.)','에이라에서 긴 밤은 낯설지 않아. 얼음 대륙의 겨울엔 원래 해가 뜨지 않거든. 해가 있든 없든 겨울밤은 원래 길어.']],
      ['nogi','녹이','(빙원 한가운데 얼음 언덕을 파고 들어가면 천장이 높은 방이 나온다. 양쪽 벽에 얼음으로 깎은 관 수천 개. 사람인지조차 알 수 없어 \'침묵의 관\'이라 부른다. 방 가장 깊은 곳에 심지도 기름도 없는 등이 하나. 천 년 동안 한 번도 흔들린 적 없는 불꽃이다.)'],
      ['nogi','녹이',['(벽에 남은 수천 개의 걸쇠는 전부 비었다. 그래서 그 불을 마지막 등이라 부른다.)','아버지도, 할아버지도 이 등을 지켰어. 매일 들어와 불이 있는지 보고 나가. 언제나 불이 있었으니 그걸로 충분했지.']],
      ['nogi','녹이','어릴 때 아버지한테 물었어. 불이 꺼지면 어떻게 해야 하느냐고. 아버지는 한참 생각하더니 "그런 날은 오지 않을 거다"라고만 했어.']],hint:'방의 끝 · 마지막 등'},
    {id:'lamp',when:{map:'p2c12eira',at:{c:62,r:16,label:'마지막 등'}},fn:()=>{chs('p2c12').flags.out=1;MAPS.p2c12eira.bright=0.0;lvKey=-1;S.shake=4;},scene:[
      ['nogi','녹이','(켜져 있다. 몸을 돌리려다 멈춘다. 평생 같은 불을 본 눈이라 작은 차이도 알아챈다.) …불꽃이 기울었다.'],
      ['nogi','녹이','(방에는 바람이 없다. 혹시 자기 숨이 닿았을까 숨까지 참는다. 불꽃이 또 흔들린다. 천 년 동안 똑같은 크기였는데 손가락 한 마디만큼 작아졌다가 다시 커진다. 어떤 남쪽 사람이 했던 말이 떠오른다. 등은 꺼지기 직전에 밝아진다고.)'],
      ['nogi','녹이','(하지만 등은 밝아지지 않는다. 방이 어두워진다. 빈 걸쇠도, 수천 개의 관도, 자기 손조차 보이지 않는다. 매일 드나들던 방에서 처음 보는 완전한 어둠. 그때 뒤에서 얼음이 갈라지는 소리가 난다. 한 곳이 아니다. 방 곳곳에서 연달아 균열이 뻗어 나간다.)'],
      ['nogi','녹이','(에이라의 마지막 등이 꺼졌다. 천 년 동안 한 번도 없었던 일이었다.)']],finish:true}],
  finish:{xp:55000,coin:18000,items:[['hp3',8],['inkvial',12]],sub:'제2부 「긴 밤」 끝 — 에이라의 마지막 등이, 천 년 만에 처음으로 꺼졌다.',info:'다음: 3부 「돌아가는 장부」'},
  post(dt){const st=chs('p2c12');if(!st.done&&st.b.start&&P.cur!=='seon'&&['p2c12yard','p2c12down','p2c12nox','p2c12eira'].includes(M.id))P.cur='seon';if(M.id==='p2c12down'&&S.state==='play')for(const k of ['claim','sk1','sk2','sk3','sk4','repay'])pressed[k]=false;},
  things(cam){
    if(M.id==='p2c12yard'){for(let i=0;i<40;i++){const x=(10+i*1.1)*TS-cam.x+h2(i,5)*6,y=17*TS-cam.y,h=14+h2(i,6)*6;g.fillStyle=['#3a3040','#4a3a38','#2e3438'][i%3];g.fillRect(Math.round(x),Math.round(y-h),8,h);g.fillStyle='#9a9690';g.fillRect(Math.round(x+1),Math.round(y-h-5),6,5);g.fillStyle='#ffb060';g.fillRect(Math.round(x+3),Math.round(y-h-12+Math.sin(S.time*3+i)),2,4);}}
    if(M.id==='p2c12down'){g.strokeStyle='rgba(240,240,248,0.45)';for(let c=0;c<M.cols;c+=6){const X=Math.round(c*TS-cam.x)+0.5;g.beginPath();g.moveTo(X,16*TS-cam.y);g.lineTo(X,H);g.stroke();}g.strokeStyle='rgba(255,190,120,0.6)';g.beginPath();g.moveTo(-cam.x,16*TS-cam.y+2);g.lineTo(110*TS-cam.x,16*TS-cam.y+30);g.stroke();}
    if(M.id==='p2c12nox'){for(let i=0;i<46;i++){const c=3+i*2.5,X=c*TS-cam.x;if(X<-20||X>W+20)continue;const Y=19*TS-cam.y,open=h2(i,8)<0.3;g.fillStyle='rgba(230,226,214,0.55)';if(open){g.beginPath();g.ellipse(Math.round(X-5),Math.round(Y-6),5,7,-0.6,0,7);g.ellipse(Math.round(X+5),Math.round(Y-6),5,7,0.6,0,7);g.fill();g.fillStyle='rgba(255,170,110,0.6)';g.fillRect(Math.round(X-1),Math.round(Y-4),2,2);}else{g.beginPath();g.ellipse(Math.round(X),Math.round(Y-9),9,9,0,0,7);g.fill();}}
      const ex=116*TS-cam.x;if(ex<W){g.fillStyle='#141416';g.fillRect(Math.round(ex),Math.round(19*TS-cam.y),W,H);}}
    if(M.id==='p2c12eira'){const out=chs('p2c12').flags.out||chs('p2c12').done;for(let i=0;i<16;i++){const X=(8+i*3.4)*TS-cam.x,Y=17*TS-cam.y;g.fillStyle='rgba(180,210,240,0.35)';g.fillRect(Math.round(X),Math.round(Y-10),30,10);g.fillStyle='rgba(60,80,100,0.6)';g.fillRect(Math.round(X+6),Math.round(Y-8),18,5);g.fillStyle='#6a7a8a';g.fillRect(Math.round(X+14),Math.round(Y-40),1,8);g.fillRect(Math.round(X+12),Math.round(Y-32),5,1);}
      const LX=62*TS+8-cam.x,LY=12*TS-cam.y;g.fillStyle='rgba(200,220,240,0.5)';g.beginPath();g.arc(Math.round(LX),Math.round(LY),8,0,7);g.fill();if(!out){g.fillStyle='#ffe8a0';g.fillRect(Math.round(LX-1),Math.round(LY-4),3,6);}}},
  lights(cam){if(M.id==='p2c12yard'){for(let i=0;i<40;i+=3)light((10+i*1.1)*TS-cam.x,15*TS-cam.y,28,'rgba(255,170,100,A)');}
    if(M.id==='p2c12eira'&&!(chs('p2c12').flags.out||chs('p2c12').done))light(62*TS+8-cam.x,12*TS-cam.y,140,'rgba(255,240,200,A)');
    if(M.id==='p2c12nox')light(W*0.2,50,160,'rgba(255,190,140,A)');}
});
