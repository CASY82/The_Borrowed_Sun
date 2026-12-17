/* ===== 3부 8장 「뼈배를 띄우다」 ===== */
defTheme('void',{sky:['#000000','#020204'],far:['#030306','#050508'],shape:'none',tiles:{top:'#e8e0d0',topLt:'#fffaf0',body:'#b8b0a0',bodyLt:'#c8c0b0',bodyDk:'#8a8274'},accent:'#ffd08a',lightCol:'rgba(255,210,140,A)'});
Object.assign(NPCNAME,{kkotdam:'꽃담'});LOOK.kkotdam=LOOK.ranw;
addEntry('p3c7hall',{c:4,r:16,to:'p3c8bay',label:'석 달 뒤 · 뼈배 만',hidden:()=>!chDone('p3c7')});
function boneShip(cam,X,Y,s){g.strokeStyle='#f4ecdc';g.lineWidth=3;for(let i=0;i<7;i++){const x=X-60*s+i*20*s;g.beginPath();g.moveTo(Math.round(x),Math.round(Y));g.quadraticCurveTo(Math.round(x-10*s),Math.round(Y-30*s),Math.round(x+4*s),Math.round(Y-48*s));g.stroke();}g.lineWidth=5;g.beginPath();g.moveTo(Math.round(X-70*s),Math.round(Y));g.lineTo(Math.round(X+70*s),Math.round(Y));g.stroke();g.lineWidth=1;}
chapter({id:'p3c8',num:'3부 「공허」 · 8장',title:'뼈배를 띄우다',short:'3부 8장',prev:'p3c7',home:'p3c8bay',
  party:st=>st.b.depart?[{id:'goram',sc:1.25,stone:true},{id:'ina',sc:0.88}]:[{id:'miru',sc:0.82,glow:'255,190,140'},{id:'ina',sc:0.88},{id:'lena'}],
  maps:[
    {id:'p3c8bay',name:'뼈배 만 · 석 달 뒤',cols:70,rows:20,theme:'eira_ice',bright:0.14,safe:true,ground:17,start:{c:4,r:16},npcs:[{id:'goram',c:40,r:16,sc:1.25},{id:'ukron',c:46,r:16},{id:'ukron',c:52,r:16}]},
    {id:'p3c8edge',name:'얼음의 끝 · 공허 앞',cols:60,rows:20,theme:'eira_ice',bright:0.2,safe:true,ground:17,start:{c:4,r:16},npcs:[{id:'bran',c:10,r:16},{id:'lena',c:13,r:16},{id:'nogi',c:16,r:16}]},
    {id:'p3c8void',name:'공허 · 뼈배 위',cols:60,rows:18,theme:'void',bright:0.25,safe:true,ground:14,start:{c:30,r:13},noWalls:false}],
  beats:[
    {id:'start',when:{map:'p3c8bay'},card:true,fn:()=>{P.cur='bran';},scene:[
      ['miru','미루','(얼음에 갇혀 있던 배가 물에 뜨기까지 석 달이 걸렸다. 두르마가 크론 열두 명을 보내 줬다. 칠번이 천 년 동안 자기 몫을 갚았으니 일곱 등지기의 배에는 빚이 없다고. 크론들은 얼음 위에 열술의 띠를 깔고 번갈아 손바닥으로 땅속 열을 이었다. 하루에 손바닥 너비만큼, 석 달을 그렇게 녹였다.)'],
      ['miru','미루','(고람은 부러진 갈비뼈를 다른 배에서 떼어 올 때마다 원래 배의 마지막 글 앞에 서서 크론의 말로 짧게 인사한다. 가져온 것을 언젠가 돌려주겠다는 약속 같다.)'],
      ['lena','레나',['(수첩 일곱 권을 채우고 묶어 하나의 지도를 만들었다. 빛을 빌려 간 섬과 빌려준 섬을 점으로 찍고 선으로 이었다.)','끝없이 긴 사슬이야. 아르타는 녹스에서, 녹스는 란에서, 란은 또 다른 섬에서 빌렸어. 그다음 선은 끊겨. 이름을 적은 배가 하나도 없어.']],
      ['bran','브란','(석 달 대부분을 얼음의 방에서 보냈다. 닷새마다 미루와 세온이 손을 대는 동안 흘러 들어가는 양을 잰다. 백에서 예순으로, 다시 서른으로. 등이 꺼지지 않으면서 다른 관을 녹이지 않을 만큼만. 등지기는 불을 키우는 법뿐 아니라 줄이는 법도 알아야 한다. 깨어난 여자는 늘 그 옆에 앉아 함께 관들을 지킨다.)'],
      ['ina','이나','(여자가 자기를 계속 \'열일곱\'이라 부를 거냐고 물었다. 브란은 손바닥의 꽃 모양을 오래 보더니 이름을 붙였다.) 꽃담. (여자는 그 이름을 여러 번 되뇌고, 천 년 만에 처음 울었다.)']],hint:'추분 열흘 전 · 고람의 배'},
    {id:'float',when:{map:'p3c8bay',talk:'goram'},fn:()=>{chs('p3c8').flags.float=1;},scene:[
      ['goram','고람','(추분을 열흘 남기고, 뼈를 손마디로 두드린다.) 뜬다.'],
      ['miru','미루','(크론들이 녹은 물을 붙잡는 동안 뼈배가 수로를 따라 북쪽으로 미끄러진다. 얼음 절벽이 배를 놓아주며 작별처럼 길고 낮게 운다. 만의 북쪽 끝에서 얼음도 바다도 끝난다. 그 너머는 위아래 구분도 가장자리도 없는 검은 공간. 공허다.)']],hint:'마지막 밤 · 불 옆 (↑)'},
    {id:'memory',when:{map:'p3c8bay',at:{c:24,r:16,label:'마지막 밤의 불'}},scene:[
      ['lena','레나','(떠나기 전날 밤. 꽃담이 관 안에 품고 있던 가죽 수첩을 편다. 공허에 들어가기 전에 기억을 적는 장부다.) 제일 오래된 기억을 하나씩 들려줘. 아르타 글과 녹스 글, 두 가지로 적어 둘게. 잊으면 옆 사람이 읽어 주면 돼.'],
      ['goram','고람','불. 할머니가 어릴 때 내 손을 열술 띠 위에 올려 줬어. 너무 뜨거워서 울었는데, 할머니는 웃으셨지.'],
      ['ina','이나','물. 산호. 머리카락을 빗어 주던 엄마의 손. (자기 그림자에게 묻는다.) 에코에겐 첫 기억이 없대. 들었던 목소리만 가지고 있대. (레나는 에코의 이름을 한 줄 쓰고 그 아래는 비워 둔다.)'],
      ['miru','미루','(기억이 흐려서가 아니라 너무 선명해서 말하기 어렵다. 누구에게도 들려준 적이 없다.) 겨울밤이었어요. 누군가 저를 업고 어두운 길을 걷고 있었어요. 얼굴은 안 보였고요. 길가의 등은 꺼져 있었는데, 한 사람이 긴 막대기를 들고 와 불을 켰어요. 그제야 길이 보였어요. 기억은 거기서 끝나요. 그다음엔 루센에 있었어요.'],
      ['bran','브란','(손에 쥔 뼈 조각을 내려다본다.) 루센 남쪽 길이야. 어느 겨울밤, 솔타르에서 온 배가 닿았어. 여자가 아이를 업고 내리며 루센에 친척이 있다고 했지. 남쪽 길 등은 바람에 꺼져 있었어. 내가 켰다. 그 아이는 울지도 않고 나를 보고 있었지. 열두 해 뒤 가위를 찾으러 왔을 때야 네가 그 아이라는 걸 알았어.'],
      ['miru','미루','그때 말해 주지 그랬어요.'],
      ['bran','브란','등지기는 자기가 켠 불을 자랑하지 않아. (처음으로 미루를 똑바로 본다.) 하지만 이번에는 적어 둬. 잊어버리면 레나가 읽어 줄 수 있게.'],
      ['bran','브란','(카논에서 가져온 열아홉 번째 장부의 새 장. 배가 돌아올 때까지 등을 켜고 관을 지키겠다는 약속.) "미루. 세온. 고람. 이나. 에코." (마지막 줄에 확인할 자리를 비워 둔다.) "지켜졌는가: 돌아오면 긋는다."']],go:{map:'p3c8edge',c:4,r:16}},
    {id:'depart',when:{map:'p3c8edge',at:{c:52,r:16,label:'뼈배의 이물'}},fn:()=>{P.cur='seon';chs('p3c8').flags.sun=1;},scene:[
      ['miru','미루','(지난해에는 하루 빨랐던 해가, 올해는 추분보다 사흘 먼저 길을 떠난다. 사흘 내내 저녁마다 세온을 어깨에 얹고 이물에서 해를 살폈다.)'],
      ['seon','세온','오늘이에요. (몸이 엷어진다. 그런데 아래로 사라지지 않고 배의 앞쪽, 북쪽으로 끌린다. 해가 저물지 않고 지평선을 따라 얼음이 끝나는 북쪽으로 움직인다. 해가 하늘을 건너는 대신 섬 밖으로 나간다.)'],
      ['bran','브란','(얼음 가장자리에 남는다. 세온이 떠나면 등은 다시 꺼질 터였다. 알면서 사흘 전에 말했다. 다시 켜는 방법은 내가 찾겠다고, 등을 지키는 사람이니까. 배를 떠나보내는 등지기처럼 등잔을 높이 든다.)'],
      ['lena','레나','(작별 인사 대신 수첩을 펼쳐 떠난 날짜와 사람들의 이름을 적는다.)'],
      ['miru','미루','(이물에 무릎을 꿇고 세온을 두 손에 올린다. 루센 등대에서 매일 그랬던 것처럼.) 배는 네가 가는 방향으로 움직일 거야. 해를 따라가되 너무 멀리 가지 마.'],
      ['seon','세온','미루가 이름을 걸어 주면 곁에 있을게요. …소리 내서 다시 불러 줘요.'],
      ['miru','미루','(숨을 들이쉬고 오래 지켜 온 약속을 말한다.) 오늘도 걸게, 세온.'],
      ['seon','세온','(해가 얼음의 끝을 넘어 검은 공허 위로 옮겨 간다. 손바닥의 세온이 금빛으로 밝아진다. 해 쪽으로 기운 몸은 더 흐려지지 않는다. 뼈배가 돛도 노도 쓰지 않고 얼음 가장자리를 넘는다. 아래로 떨어지지 않는다. 검은 공간 위에 떠서 해를 따라간다.)'],
      ['miru','미루','(한 번만 뒤돌아본다. 하얀 섬 가장자리의 브란 등잔이 작게 보인다. 더 안쪽, 얼음의 방에서 다시 켜 두었던 금빛이 잠시 흔들리더니 꺼진다.)']],go:{map:'p3c8void',c:30,r:13},hint:'공허 · 이름을 부르며 해를 따라가자'},
    {id:'void',when:{map:'p3c8void',x:[38,48]},scene:[
      ['miru','미루','(공허에서 말은 들리지만 곧 흔적을 잃는다. 고람이 뭔가 말했는데, 대답하려다 멈춘다. 방금 들은 내용조차 기억에서 미끄러진다.) 다시 말해 줘요.'],
      ['goram','고람','해가 보여. (미루는 그 말이 사라지기 전에 붙잡으려 애쓴다.)'],
      ['miru','미루','(낮과 밤의 구분도 사라졌다. 눈을 감았다 뜬 것과 실제로 잔 것조차 구분할 수 없다. 그래서 이름을 센다. 세온, 고람, 이나, 에코. 한 바퀴씩 부르고 백 바퀴가 되면 하루. 스스로 정한 규칙이다. 장부는 쓰는 사람이 규칙을 정한다.)']]},
    {id:'lost',when:{map:'p3c8void',at:{c:14,r:13,label:'다섯 번째 점 묶음'}},scene:[
      ['miru','미루',['루센에 처음 왔던 겨울. 누군가의 등에 업혀 어두운 길을 가는 데까지는 생각나. 그 뒤에 분명히 무언가 있었어. 그런데…','(그 자리가 처음부터 없었던 것처럼 매끄럽게 비어 있다. 공허가 미루의 첫 기억을 먹었다.)']],
      ['miru','미루','(떨리는 손으로 수첩을 편다. 겨울밤. 누군가의 등에 업힌 아이. 꺼진 길의 등. 긴 막대기로 불을 켜 준 사람. 그 아래 레나가 보탠 글. 등을 켠 사람: 브란. 글자는 읽을 수 있는데, 남이 들려준 이야기처럼 느껴진다.) 이나, 이거 읽어 줘. 내가 들을 수 있게 천천히.'],
      ['ina','이나','겨울밤. 누군가의 등에 업힌 아이. 꺼진 길의 등. 긴 막대기로 불을 켜 준 사람. 등을 켠 사람… 브란.'],
      ['miru','미루','(다른 사람의 목소리가 빈 기억 속으로 조금씩 들어온다. 불이 켜지고 길의 윤곽이 돌아온다. 막대기를 든 손도. 얼굴은 원래 보지 못했던 것이니 나타나지 않는다. 전부 돌아온 건 아니다. 그래도 이제 길이 다시 있다.)'],
      ['goram','고람','(노를 꽉 쥔 채 얼굴이 하얗게 질려 있다.) 나도 할머니 얼굴을 잊었어.'],
      ['seon','세온','(해 쪽으로 기울어 있다가 미루를 올려다본다. 뭔가를 찾으려는 눈.) 미루. 누군지 알아요. 내 이름을 걸어 주고, 내가 빛을 돌려주는 사람이라는 것도. 그런데… 처음 만났던 날이 생각나지 않아요.']],finish:true}],
  finish:{xp:90000,coin:25000,items:[['hp3',6],['inkvial',10]],sub:'"미루를 처음 본 날이 없어요." 공허가 처음 기억부터 먹기 시작했다.',info:'다음: 이름을 먹는 바다'},
  post(dt){const st=chs('p3c8');if(st.done)return;if(st.b.start&&!st.b.depart&&(M.id==='p3c8bay'||M.id==='p3c8edge')&&P.cur!=='bran')P.cur='bran';if(st.b.depart&&M.id==='p3c8void'&&P.cur!=='seon')P.cur='seon';
    if(M.id==='p3c8void'&&S.state==='play')for(const k of ['claim','sk1','sk2','sk3','sk4','repay'])pressed[k]=false;},
  hud(){if(M.id==='p3c8void'){const n=Math.floor(S.time*1.3)%100;otxt('이름을 부른 횟수 · '+n+' / 100',480,64,14,'#ffe0a0','#000','center','800');}},
  things(cam){if(M.id==='p3c8bay'){const f=chs('p3c8').flags.float||chs('p3c8').done;boneShip(cam,58*TS-cam.x,17*TS-cam.y-(f?4:0),1);if(!f){g.fillStyle='rgba(200,220,240,0.5)';g.fillRect(Math.round(50*TS-cam.x),Math.round(16*TS-cam.y),16*TS,TS);}
      const X=24*TS-cam.x,Y=17*TS-cam.y,fl=Math.floor(S.time*8)%3;g.fillStyle='#e8e0d0';g.fillRect(Math.round(X-6),Math.round(Y-3),16,3);g.fillStyle='#ffd08a';g.fillRect(Math.round(X-1),Math.round(Y-10-fl),6,7+fl);}
    if(M.id==='p3c8edge'){g.fillStyle='#000';g.fillRect(Math.round(56*TS-cam.x),0,W,H);boneShip(cam,52*TS-cam.x,17*TS-cam.y,0.9);const st=chs('p3c8');const sx=st.flags.sun||st.done?W*0.86:W*0.6;g.fillStyle='#ff8a4a';g.beginPath();g.arc(sx,H*0.6,10,0,7);g.fill();
      const X=10*TS+8-cam.x,Y=13*TS-cam.y;g.fillStyle='#ffb060';g.fillRect(Math.round(X),Math.round(Y),3,4);}
    if(M.id==='p3c8void'){boneShip(cam,30*TS-cam.x,14*TS-cam.y,2.4);g.fillStyle='#ff6a3a';g.beginPath();g.arc(W*0.9,H*0.3,5,0,7);g.fill();for(let i=0;i<20;i++){const t=(S.time*0.05+h2(i,3))%1;g.fillStyle='rgba(200,200,220,0.25)';g.fillRect(Math.round(h2(i,4)*W),Math.round(t*H),1,6);}}},
  lights(cam){if(M.id==='p3c8bay')light(24*TS-cam.x,15*TS-cam.y,110,'rgba(255,190,120,A)');if(M.id==='p3c8edge')light(10*TS+8-cam.x,13*TS-cam.y,70,'rgba(255,200,130,A)');if(M.id==='p3c8void')light(P.x+5-cam.x,P.y-cam.y,80,'rgba(255,210,110,A)');}
});
