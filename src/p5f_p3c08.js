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
      ['miru','미루','(배는 석 달 만에 얼음에서 나왔다. 두르마가 크론 열두 명을 보내 줬다. 일곱 등지기의 배는 다르다고 했다. 칠번이 천 년을 갚았으니, 그 배는 이제 누구에게도 진 것이 없다고. 크론들이 얼음 위에 열석의 띠를 깔고 배를 끌어냈다.)'],
      ['miru','미루','(고람은 다른 배에서 부러진 갈비뼈를 가져올 때마다 그 배의 마지막 줄 앞에 서서 크론의 말로 오래 무언가를 말했다. 돌려드림의 말일 것이다.)'],
      ['lena','레나',['(레나의 수첩은 일곱 권이 되었다. 녹스 글과 란의 도장을 맞춰 가며, 빌린 섬과 빌려준 섬의 이름을 한 장에 정리했다.)','점과 선. 이건 사슬이야. 아르타가 녹스에게, 녹스가 란에게, 란이 또 어느 섬에게 빌렸어. 그리고 그 섬에서 선이 끝나. 그 너머는 아무도 몰라.']],
      ['bran','브란','(석 달 내내 얼음의 방. 미루와 세온은 닷새에 한 번 등에 손을 댄다. 백에서 예순으로, 예순에서 서른으로, 넘치지 않을 만큼만. 등지기는 심지를 줄이는 법을 안다. 깨어난 여자와 나란히 등 아래 앉아 관들을 마주 보고 지킨다.)'],
      ['ina','이나','(여자가 물었다. 너희는 나를 뭐라고 부를 거냐고. 관 번호대로 열일곱이라고 부를 거냐고. 브란이 꽃 모양의 무늬를 보고 이름을 지었다.) 꽃담. (여자는 그 이름을 여러 번 따라 하더니, 천 년 만에 처음으로 울었다.)']],hint:'추분 열흘 전 · 고람의 배'},
    {id:'float',when:{map:'p3c8bay',talk:'goram'},fn:()=>{chs('p3c8').flags.float=1;},scene:[
      ['goram','고람','(뼈를 손마디로 두드린다.) 뜬다.'],
      ['miru','미루','(크론들이 배 한 척이 지날 만한 수로를 내 주었다. 얼음 절벽이 두 팔로 안고 있던 자리를 빠져나올 때 길고 낮은 소리가 난다. 작별 같다. 만의 북쪽 끝에서 얼음이 그냥 끝난다. 그 너머는 아래도 위도 끝도 없이 검다. 공허다.)']],hint:'마지막 밤 · 불 옆 (↑)'},
    {id:'memory',when:{map:'p3c8bay',at:{c:24,r:16,label:'마지막 밤의 불'}},scene:[
      ['lena','레나','(꽃담이 관 안에 품고 있던 가죽 책을 내민다. 공허를 건널 때 쓰는 장부다. 먹히기 전에 적어 두는.) 처음 기억을 말해. 한 사람씩. 내가 적을게. 공허가 먹으면 다른 사람이 이걸 읽어 주면 돼.'],
      ['goram','고람','불이다. 할머니가 내 손을 열석 띠에 얹어 줬어. 뜨거웠지. 울었어. 할머니가 웃었고.'],
      ['ina','이나','물. 산호. 엄마가 내 머리를 빗어 주던 손. (그림자를 내려다본다.) 에코는 처음 기억이 없대. 있는 건 목소리뿐이래. (레나는 에코의 이름만 적고 빈칸을 둔다.)'],
      ['miru','미루','(미루의 처음 기억은 너무 분명해서 한 번도 말해 본 적이 없다.) 불이요. 어두운 길이었어요. 겨울. 누가 나를 업고 있었어요. 얼굴은 안 보였어요. 길에 등이 꺼져 있었는데, 누가 와서 긴 막대기로 그 등을 켰어요. 불이 켜지자 길이 보였어요. 그게 다예요. 그다음은 루센이에요.'],
      ['bran','브란','(불을 보며, 미루를 보지 않고 말한다.) 루센 남쪽 길이야. 겨울밤에 솔타르에서 배가 들어왔지. 한 여자가 아이를 업고 내렸어. 남쪽 길의 등이 바람에 꺼져 있었지. 그때 장부원 등지기 일을 하던 내가 켰다. 아이가 울지도 않고 나를 보고 있었어. 그 아이가 너였구나.'],
      ['miru','미루','그럼 말해 주지 그랬어요.'],
      ['bran','브란','등지기는 자기가 켠 등을 말하지 않아. (처음으로 미루를 본다.) 이번엔 말한다. 먹히면 레나 수첩을 읽어. 그 등을 켠 게 누구였는지도.'],
      ['bran','브란','(열아홉 번째 장부의 새 장에 약속을 적는다.) "브란은 돌아오는 일행의 보증인이 된다. 돌아올 때까지 등을 켜고 관을 지킨다. 미루. 세온. 고람. 이나. 에코." (그 아래.) "지켜졌는가: 돌아오면 긋는다."']],go:{map:'p3c8edge',c:4,r:16}},
    {id:'depart',when:{map:'p3c8edge',at:{c:52,r:16,label:'뼈배의 이물'}},fn:()=>{P.cur='seon';chs('p3c8').flags.sun=1;},scene:[
      ['miru','미루','(해는 추분보다 사흘 일찍 떠났다. 세온을 어깨에 얹고 이물에 선다.)'],
      ['seon','세온','오늘이에요. (몸이 엷어진다. 그런데 이번에는 물이 아래로 빠지지 않고 앞으로, 북쪽으로 빠진다. 해가 지지 않고 지평선을 따라 북쪽으로 움직인다.)'],
      ['bran','브란','(얼음 가장자리에 브란이 남는다. 사흘 전에 말했었다. 등을 다시 켜는 법은 자기가 찾겠다고. 그게 등지기 일이라고. 배를 내보내는 등대처럼 등잔을 높이 든다.)'],
      ['lena','레나','(손을 흔들지 않는다. 수첩을 펼친 채로, 떠나는 날짜와 떠난 사람의 이름을 적는다.)'],
      ['miru','미루','(뱃머리에 무릎을 꿇고 세온을 두 손바닥에 올린다. 등대에서처럼.) 너는 여기 있어. 해를 따라가. 배는 너를 따라갈게. 너무 멀리 가지 마.'],
      ['seon','세온','미루가 걸고 있으면 안 가요. …걸어 줘요. 소리 내서요.'],
      ['miru','미루','(루센의 겨울부터 지금까지.) 오늘도 걸게.'],
      ['seon','세온','(해가 얼음 끝을 넘어 공허 위에 뜬다. 세온이 엷어지지 않고 금빛으로 빛난다. 바람을 맞는 불꽃처럼 해 쪽으로 기운다. 뼈배가 노도 돛도 없이 미끄러져 얼음 끝을 넘는다. 떨어지지 않는다. 검은 것 위에 떠서 나아간다. 공허에 사는 것의 뼈라서 가라앉지 않는다.)'],
      ['miru','미루','(마지막으로 돌아본다. 하얀 얼음의 섬, 가장자리에 브란의 등잔. 그리고 섬 한가운데 어딘가에서 금빛 하나가 흔들리다가… 꺼졌다. 얼음 방의 등이다. 세온이 떠나서 꺼진 것이다.)']],go:{map:'p3c8void',c:30,r:13},hint:'공허 · 이름을 부르며 해를 따라가자'},
    {id:'void',when:{map:'p3c8void',x:[38,48]},scene:[
      ['miru','미루','(공허에는 소리가 없다. 말은 나오고 들리는데, 들리고 나면 메아리도 없이 어딘가로 사라진다. 고람이 무슨 말을 했는데, 방금 들었는데 생각나지 않는다.) 다시 말해 줘요.'],
      ['goram','고람','해가 보여. (이번엔 남는다. 남아 있는 동안 꼭 쥔다.)'],
      ['miru','미루','(공허에는 낮도 밤도 없다. 잠든 건지 눈을 감았다 뜬 건지도 알 수 없다. 그래서 이름을 부른 횟수를 센다. 세온, 고람, 이나, 에코. 백 바퀴가 되면 하루. 아무도 정해 주지 않았다. 미루가 정했다. 장부는 정하는 사람이 쓰는 것이니까.)']]},
    {id:'lost',when:{map:'p3c8void',at:{c:14,r:13,label:'다섯 번째 점 묶음'}},scene:[
      ['miru','미루',['나는 루센을 생각하고 있었어. 처음 루센에 온 날. 어두운 길. 누군가의 등에 업혀서. 그리고… 그리고.','(생각이 멈췄다. 무언가 있었다는 건 안다. 그런데 그 자리가 비어 있다. 뼈배의 이름 자리처럼 매끄럽게. 공허가 미루의 처음 기억을 먹었다.)']],
      ['miru','미루','(손이 떨린다. 꽃담의 가죽 책에 적어 둔 레나의 글씨. "어두운 길. 누가 등을 켰다." 그 아래 한 줄. "등을 켠 사람: 브란." 글자도 알고 뜻도 아는데 남의 이야기 같다. 숨을 쉴 수가 없다.) 이나, 이거 읽어 줘. 소리 내서.'],
      ['ina','이나','(천천히 읽는다.) 어두운 길. 겨울. 누가 업고 있었다. 길에 꺼진 등이 있었다. 누가 와서 긴 막대기로 등을 켰다. 불이 켜지자 길이 보였다. 등을 켠 사람… 브란.'],
      ['miru','미루','(이나의 목소리가 빈자리에 아주 조금 스민다. 불빛, 길, 누군가의 손, 긴 막대기. 돌아왔다. 다는 아니지만. 다른 사람의 목소리로 다시 채워진 채로.)'],
      ['goram','고람','(노를 쥔 채 얼굴이 하얗게 굳어 있다.) 나도야. 할머니 얼굴이 없어.'],
      ['seon','세온','(해를 향해 기운 채 미루를 오래 올려다본다. 무언가를 찾는 눈으로.) 미루. 나 미루를 알아요. 미루가 나를 걸고, 나는 돌려주고. 그건 알아요. 그런데… 미루를 처음 본 날이 없어요.']],finish:true}],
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
