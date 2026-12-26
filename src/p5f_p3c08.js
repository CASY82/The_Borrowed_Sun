/* ===== 3부 8장 「뼈배를 띄우다」 ===== */
defTheme('void',{sky:['#000000','#020204'],far:['#030306','#050508'],shape:'none',tiles:{top:'#e8e0d0',topLt:'#fffaf0',body:'#b8b0a0',bodyLt:'#c8c0b0',bodyDk:'#8a8274'},accent:'#ffd08a',lightCol:'rgba(255,210,140,A)'});
Object.assign(NPCNAME,{kkotdam:'꽃담'});LOOK.kkotdam=LOOK.ranw;
addEntry('p3c7hall',{c:4,r:16,to:'p3c8bay',label:'석 달 뒤 · 뼈배 만',hidden:()=>!chDone('p3c7')});
function boneShip(cam,X,Y,s){StoryArt.boat(X,Y+2,146*s,47*s);}
chapter({id:'p3c8',num:'3부 「공허」 · 8장',title:'뼈배를 띄우다',short:'3부 8장',prev:'p3c7',home:'p3c8bay',
  party:st=>st.b.depart?[{id:'goram',sc:1.25,stone:true},{id:'ina',sc:0.88}]:[{id:'miru',sc:0.82,glow:'255,190,140'},{id:'ina',sc:0.88},{id:'lena'}],
  maps:[
    {id:'p3c8bay',name:'뼈배 만 · 석 달 뒤',cols:70,rows:20,theme:'eira_ice',bright:0.14,safe:true,ground:17,start:{c:4,r:16},npcs:[{id:'goram',c:40,r:16,sc:1.25},{id:'ukron',c:46,r:16},{id:'ukron',c:52,r:16}]},
    {id:'p3c8edge',name:'얼음의 끝 · 공허 앞',cols:60,rows:20,theme:'eira_ice',bright:0.2,safe:true,ground:17,start:{c:4,r:16},npcs:[{id:'bran',c:10,r:16},{id:'lena',c:13,r:16},{id:'nogi',c:16,r:16}]},
    {id:'p3c8void',name:'공허 · 뼈배 위',cols:60,rows:18,theme:'void',bright:0.25,safe:true,ground:14,start:{c:30,r:13},noWalls:false}],
  beats:[
    {id:'start',when:{map:'p3c8bay'},card:true,fn:()=>{P.cur='bran';},scene:[
      ['miru','미루','(뼈배는 석 달 만에 얼음에서 나왔다. 그동안 브란은 얼음의 방을 지켰고, 깨어난 여자에게 이름을 지어 주었다. 꽃담. 여자는 그 이름을 여러 번 소리 내어 불러 보았다고 했다.)']],hint:'추분 열흘 전 · 고람의 배'},
    {id:'float',when:{map:'p3c8bay',talk:'goram'},fn:()=>{chs('p3c8').flags.float=1;},scene:[
      ['goram','고람','뜬다. (북쪽을 바라보며) 저 앞에서 얼음이 끊어져. 그 너머가 공허다.']],hint:'마지막 밤 · 불 옆 ('+KT.up+')'},
    {id:'memory',when:{map:'p3c8bay',at:{c:24,r:16,label:'마지막 밤의 불'}},scene:[
      ['lena','레나','공허에서 쓰는 장부야. 먹히기 전에 적어 두는 책. 첫 기억을 말해 줘. 먹히면 다른 사람이 소리 내서 읽어 주는 거야.'],
      ['goram','고람','불이지. 할머니가 내 손을 열술 띠에 얹어 주셨다. 뜨거워서 울었더니 할머니가 웃으셨지.'],
      ['miru','미루','불빛이에요. 깜깜한 길이었어요. 겨울이었던 것 같고, 누가 나를 업고 있었어요. 길가에 등이 하나 꺼져 있었는데, 누가 와서 긴 막대기로 그 등을 켰어요. 켜지니까 길이 보였어요.'],
      ['bran','브란','솔타르다. 부두 뒷길이야. 추심관이 되고 첫해 겨울이었다. 켰더니 노인이 고맙다고 하더라. 등에 업힌 아이는 울지도 않고 나를 빤히 봤다. 그 눈은 기억이 났다. 가끔.'],
      ['miru','미루','왜 말 안 했어요?'],
      ['bran','브란','추심관이 등을 하나 켰다고 어디 가서 말하겠나. 먹히거든 읽어라. (제 장부에) \'브란은 돌아오는 사람들의 보증인이 된다. 지켜졌는가: 돌아오면 긋는다.\''],
      ['seon','세온','(등을 켠 사람을 적는 장부의 첫 장에 이름 둘을 적었다. 글자 끝이 조금 올라갔다.) 이제 나도 적었어요.'],
      ['miru','미루','글씨도 너처럼 들떠 있다.']],go:{map:'p3c8edge',c:4,r:16}},
    {id:'depart',when:{map:'p3c8edge',at:{c:52,r:16,label:'뼈배의 이물'}},fn:()=>{P.cur='seon';chs('p3c8').flags.sun=1;},scene:[
      ['seon','세온','오늘이에요. …걸어 주세요. 소리 내서요.'],
      ['miru','미루','오늘도 걸게.'],
      ['miru','미루','(해가 얼음 끝에 닿았다. 배가 미끄러지듯 얼음을 넘어섰다. 꽃담이 얼음 끝까지 나와 서 있었다. 브란이 높이 든 등이 멀어지다가, 보이지 않게 되었다.)']],go:{map:'p3c8void',c:30,r:13},hint:'공허 · 이름을 부르며 해를 따라가자'},
    {id:'void',when:{map:'p3c8void',x:[38,48]},scene:[
      ['miru','미루','(공허에는 소리가 없었다. 미루는 쉬지 않고 이름을 불렀다. 세온. 고람. 이나. 에코. 한 바퀴, 두 바퀴. 그러다 생각이 뚝 끊겼다.)'],
      ['miru','미루','이나야. 이거 읽어 줘. 소리 내서.'],
      ['ina','이나','\'깜깜한 길. 겨울. 누가 업고 있었다. …등을 켠 사람, 브란.\''],
      ['goram','고람','나도 그렇다. 할머니 얼굴이…… 없다.']]},
    {id:'lost',when:{map:'p3c8void',at:{c:14,r:13,label:'다섯 번째 점 묶음'}},scene:[
      ['seon','세온','미루. 나, 미루 알아요. 미루가 걸고 내가 돌려주는 것도 다 알아요. 그런데요.'],
      ['seon','세온','미루를 처음 본 날이 없어요.']],finish:true}],
  finish:{xp:90000,coin:25000,items:[['hp3',6],['inkvial',10]],sub:'"미루를 처음 본 날이 없어요." 공허가 처음 기억부터 먹기 시작했다.',info:'다음: 이름을 먹는 바다'},
  post(dt){const st=chs('p3c8');if(st.done)return;if(st.b.start&&!st.b.depart&&(M.id==='p3c8bay'||M.id==='p3c8edge')&&P.cur!=='bran')P.cur='bran';if(st.b.depart&&M.id==='p3c8void'&&P.cur!=='seon')P.cur='seon';
    if(M.id==='p3c8void'&&S.state==='play')for(const k of ['claim','sk1','sk2','sk3','sk4','repay'])pressed[k]=false;},
  hud(){if(M.id==='p3c8void'){const n=Math.floor(S.time*1.3)%100;otxt('이름을 부른 횟수 · '+n+' / 100',480,64,14,'#ffe0a0','#000','center','800');}},
  things(cam){if(M.id==='p3c8bay'){const f=chs('p3c8').flags.float||chs('p3c8').done;boneShip(cam,58*TS-cam.x,17*TS-cam.y-(f?4:0),1);if(!f){g.fillStyle='rgba(200,220,240,0.5)';g.fillRect(Math.round(50*TS-cam.x),Math.round(16*TS-cam.y),16*TS,TS);}
      const X=24*TS-cam.x,Y=17*TS-cam.y,fl=Math.floor(S.time*8)%3;StoryArt.fire(X,Y);}
    if(M.id==='p3c8edge'){g.fillStyle='#000';g.fillRect(Math.round(56*TS-cam.x),0,W,H);boneShip(cam,52*TS-cam.x,17*TS-cam.y,0.9);const st=chs('p3c8');const sx=st.flags.sun||st.done?W*0.86:W*0.6;g.fillStyle='#ff8a4a';g.beginPath();g.arc(sx,H*0.6,10,0,7);g.fill();
      const X=10*TS+8-cam.x,Y=13*TS-cam.y;g.fillStyle='#ffb060';g.fillRect(Math.round(X),Math.round(Y),3,4);}
    if(M.id==='p3c8void'){boneShip(cam,30*TS-cam.x,14*TS-cam.y,2.4);g.fillStyle='#ff6a3a';g.beginPath();g.arc(W*0.9,H*0.3,5,0,7);g.fill();for(let i=0;i<20;i++){const t=(S.time*0.05+h2(i,3))%1;g.fillStyle='rgba(200,200,220,0.25)';g.fillRect(Math.round(h2(i,4)*W),Math.round(t*H),1,6);}}},
  lights(cam){if(M.id==='p3c8bay')light(24*TS-cam.x,15*TS-cam.y,110,'rgba(255,190,120,A)');if(M.id==='p3c8edge')light(10*TS+8-cam.x,13*TS-cam.y,70,'rgba(255,200,130,A)');if(M.id==='p3c8void')light(P.x+5-cam.x,P.y-cam.y,80,'rgba(255,210,110,A)');}
});
