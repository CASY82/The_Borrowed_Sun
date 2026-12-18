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
      ['lena','레나',['(이라는 묻을 것도 남기지 않고 갔다.)','서기는 죽은 사람의 이름과 날짜, 남은 빚과 묻힌 곳을 적어. 그런데 할머니 줄에는 적을 게 없었어. 그래서 이름만 쓰고, 그 옆에 다른 서기라면 쓰지 않을 말을 보탰어. "이라. 다 갚았다."']],
      ['lena','레나','(솔타르는 사흘 동안 장례를 치렀다. 겹빚에 거둬진 사람들의 장례다. 몇 명인지는 아무도 몰랐다. 세는 일은 나중에 해도 됐다. 어쩌면 나중에도 세지 않아도 될 것이다.)']],hint:'마당 한가운데 · 등잔을 든 사람들'},
    {id:'song',when:{map:'p2c12yard',x:[26,34]},scene:[
      ['miru','미루','(첫 줄을 부른다.) 돌려드립니다…'],
      ['lena','레나','(미루가 루센의 장례 노래를 부른다. 솔타르에서는 원래 장례 때 노래 대신 고인에게 남은 빚을 읽었다. 그날 밤 솔타르 사람들이 처음으로 노래를 따라 부른다. 가사를 모르는 사람은 곡조만 흥얼거린다.)'],
      ['lena','레나','(등잔을 든 손마다 흰 줄이 있다. 살구꽃 표가 있던 자리다. 그늘계의 괘선, 아무것도 적히지 않은 칸. 솔타르 사람들은 손바닥에 빈 장부를 하나씩 갖게 되었다. 빚이 없는 장부를.)']],hint:'보르스 · 세라핀'},
    {id:'bors',when:{map:'p2c12yard',talk:'bors'},scene:[
      ['bors','보르스','(흰 줄을 오래 들여다보고, 반쯤 긁은 자기 손을 내려다본다.) 빈칸이라면 또 무언가 적힐 수도 있다는 뜻인데.'],
      ['serafin','세라핀','(장례 내내 혼자 성벽 위에 서서 세 손가락의 흰 줄을 들여다본다. 장부를 태우는 법이 아니라, 새기는 법을 쓴 손이다.)']]},
    {id:'down',when:{map:'p2c12yard',talk:'serafin'},scene:[
      ['miru','미루','(이라의 저녁빛을 받은 뒤로 세온은 손가락 세 마디만큼 커졌다.) 다시 내려가 볼게요.'],
      ['lena','레나','에코가 아주 없어진 건 아닐 거야. 빚을 다 갚으면 장부에서 그 줄이 지워지지. 하지만 갚은 빛까지 사라지는 건 아니잖아. 어딘가로 갔을 거야.'],
      ['miru','미루','그럼 어디예요?'],
      ['lena','레나','(서기는 갚은 빚을 더 따라가지 않는다. 장부는 거기서 끝난다. 그렇다면 직접 따라가 보면 된다.) 그래, 나도 갈게. (이라의 이름이 적힌 장을 덮는다.)']],hint:'바닥의 구멍으로 (오른쪽 끝)'},
    {id:'thin',when:{map:'p2c12down',x:[40,60]},scene:[
      ['lena','레나','(다시 구멍 아래를 내려다본다. 에코가 없어도 이제 길이 있다. 티끌들이 낸 길이다. 저녁빛이 섞인 비가 지나간 자리마다 괘선을 비스듬히 가로지르는 엷은 줄이 나 있다. 아래로만 가는 줄.)'],
      ['lena','레나',['(성문 장부 뒷면을 확인한다. 이름과 날짜만 남고 빛의 양이 텅 빈 줄이 많다. 예순둘의 줄들. 있지도 않은 빛을 적었던 자리가 지워진 것이다.)','빚을 갚으면 그늘계가 줄어든다. 서기들 사이에 오래 전해 온 말이야. 그걸 눈으로 본 서기는 내가 처음일 거야. 그리고 그 빛은 아래로, 녹스로 가.']]],go:{map:'p2c12nox',c:4,r:18}},
    {id:'field',when:{map:'p2c12nox'},scene:[
      ['lena','레나','(녹스로 내려오자 소리가 먼저 들린다. 낮은 목소리, 우는 소리, 웃는 소리. 씨앗들이 열려 있다. 끝없는 들판에 비하면 아주 적지만, 그 곁마다 천 년 동안 접혀 있던 몸을 아주 천천히 펴는 사람들이 있다. 솔타르에서 갚은 빛이 내려와 그들을 깨운 것이다.)'],
      ['seon','세온','(아우르가 그들 사이를 걷는다. 들판을 도는 길이 아니라 여기서 멈추고 저기서 멈추며. 이름을 부르면 그 사람이 아우르를 올려다보고 대답한다. 천 년 동안 아우르 혼자 부르던 이름에.)'],
      ['miru','미루','(미루가 작게 말한다.) 저 사람들을 깨운 빛… 저녁빛이에요. 할머니 빛.']],hint:'레나는 무언가를 찾고 있다 · 들판의 가장자리'},
    {id:'ina',when:{map:'p2c12nox',talk:'ina'},scene:[
      ['lena','레나','(그늘계 가장자리, 씨앗 안이 아니라 맨땅에 열두 살쯤 된 아이가 다리를 내리고 앉아 있다. 젖은 머리와 옷에서 이렌의 바닷물이 떨어진다. 산호 냄새. 이렌 바닥에 잠들어 있던 그 아이다.)'],
      ['lena','레나','(낮게 걸린 해가 아이의 그림자를 레나 발끝까지 길게 늘인다. 그림자의 얼굴 자리에 더 짙은 점이 두 개 있다.)'],
      ['ina','이나','(무언가를 기억해 내려는 눈으로 레나를 본다. 자기 가슴을 가리킨다.) 이나. (그리고 레나를 가리킨다. 이렌의 바닥에서 자기 이름을 부르던 그 목소리를 알아본 것이다.)'],
      ['ina','이나','(오래 쓰지 않아 갈라진 목소리.) 잘 때 누가 날 불렀어. 멀리서. 그리고 또 누가, 아주 가까이에서 내 이름을 불렀어. 여러 번. 내 목소리로.'],
      ['ina','이나','(이나에게는 이제 그림자가 있다. 이나가 자기 그림자를 내려다보고, 그림자에게 하듯 아주 작게 말한다. 에코가 늘 하던 말이다.) 이쪽.']],hint:'들판 한가운데 · 처음 눈을 뜬 장로'},
    {id:'elder',when:{map:'p2c12nox',talk:'elder'},scene:[
      ['aurg','아우르','(깨어난 늙은 여자를 장로라고 부른다. 녹스 말의 본래 뜻은) …서명한 자.'],
      ['aurg','아우르','(장로의 말을 한 문장씩 옮긴다.) 작은 해와 그 아이, 저녁빛을 보내 준 사람에게 고맙다고 하십니다. 천 년 동안 깨지 못한 건 빛이 차가워서만은 아니었다고 하십니다.'],
      ['lena','레나','(다음 말을 듣고 아우르가 입을 다문다. 장로가 더 천천히 되풀이한다. 늙은 해처럼 희미한 얼굴이지만, 그가 놀랐다는 걸 알 수 있다.)'],
      ['ina','이나','(장로의 말을 옮긴다. 사백 년도 더 전, 할머니의 할머니가 쓰던 옛말이다. 아우르도 옮기지 못하는 말을.) 우리도 이 해를 빌렸대.'],
      ['lena','레나','(녹스의 해도 녹스의 것이 아니었다. 공허 너머 다른 섬에서 빌려 온 것이다. 그 섬의 이름은 공허를 건너며 잊혔다. 너무 오래 썼고, 해는 늙었고, 만기가 다가왔다. 갚을 것이 없었다. 그래서 녹스 사람들은 남은 빛을 모두 모아 몸을 씨앗처럼 접고 잠들었다.)'],
      ['lena','레나','(그러니까 녹스는 아르타에 해를 빌려준 게 아니었다. 맡긴 것이었다. 살아 있는 사람들의 하루로 해를 데워 달라고. 장로는 녹스 쪽에서 그 첫 계약에 서명한 사람 가운데 하나였다. 아우르는 그걸 몰랐다.)'],
      ['aurg','아우르','(모두가 알아듣도록 아르타 말로) 왜 말하지 않았습니까?'],
      ['ina','이나','지키는 사람이 그게 남의 거라는 걸 알면, 끝까지 지키지 못한대요.'],
      ['miru','미루','만기는 언제예요?'],
      ['ina','이나','언제인지는 장로님도 모르신대요. 대신 표가 있대요. 빌려준 사람들이 남긴 표. 꺼지지 않는 등불. 그 등불이 꺼지면 그때가 만기래요. 그런데 녹스에는 없대요, 그 등불.'],
      ['miru','미루','그럼 어디 있는데요?'],
      ['lena','레나','(장로가 회색 하늘 위쪽, 아르타를 가리키며 한 단어를 말한다. 레나는 그 이름을 안다. 아르타의 모든 땅 이름을 장부에 적어 본 서기니까. 그 가운데 단 한 곳, 어떤 장부에도 빚이 적혀 있지 않은 땅. 눈과 얼음뿐인 북쪽 끝. 녹스에 해를 빌려준 자들의 표가 그 땅에 꺼지지 않는 등으로 남아 있다고 한다.) …에이라.']],go:{map:'p2c12eira',c:4,r:16}},
    {id:'eira',when:{map:'p2c12eira'},scene:[
      ['nogi','녹이',['(에이라의 등지기, 녹이.)','에이라에서 긴 밤은 낯설지 않아. 우리는 원래 밤에 살거든. 해가 있든 없든.']],
      ['nogi','녹이','(빙원 한가운데 얼음 언덕을 파고 들어가면 천장이 높은 얼음의 방이 나온다. 양쪽 벽에 얼음으로 깎은 관 수천 개. 침묵의 관이다. 방 끝에 심지도 기름도 없는 등이 하나. 천 년 동안 한 번도 흔들린 적 없는 불꽃이다.)'],
      ['nogi','녹이',['(관마다 등을 걸던 고리가 하나씩 있는데 모두 비었다. 끝의 하나, 마지막 등만 빼고.)','아버지도, 할아버지도 이 등을 지켰어. 하루에 한 번 등을 보러 와. 불이 있으면 나와. 그게 전부야.']],
      ['nogi','녹이','어릴 때 아버지한테 물었어. 불이 꺼지면 어떻게 해야 하느냐고. 아버지는 말했어. "모른다. 그런 날은 안 온다."']],hint:'방의 끝 · 마지막 등'},
    {id:'lamp',when:{map:'p2c12eira',at:{c:62,r:16,label:'마지막 등'}},fn:()=>{chs('p2c12').flags.out=1;MAPS.p2c12eira.bright=0.0;lvKey=-1;S.shake=4;},scene:[
      ['nogi','녹이','(불이 있다. 몸을 돌리려다 멈춘다. 무언가 다르다. 평생 같은 불을 본 눈이라 안다.) …불이 흔들렸다.'],
      ['nogi','녹이','(방에는 바람이 없다. 숨을 멈춘다. 불꽃이 또 흔들린다. 길게. 천 년 동안 똑같은 크기였는데 손가락 한 마디만큼 작아졌다가 숨처럼 다시 커진다. 어떤 남쪽 사람이 했던 말이 떠오른다. 등은 꺼지기 직전에 한 번 밝아진다고.)'],
      ['nogi','녹이','(그날, 등은 밝아지지 않았다. 얼음의 방이 어두워진다. 수천 개의 빈 고리도, 관들도, 자기 손조차 어둠 속으로 사라진다. 평생 드나든 방인데 처음 보는 어둠이다. 그리고 등 뒤에서 얼음이 갈라지는 소리가 난다. 한 곳이 아니다.)'],
      ['nogi','녹이','(에이라의 마지막 등이, 천 년 만에 처음으로 꺼졌다.)']],finish:true}],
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
