/* ===== 3부 12장 「돌아가는 장부」 (마지막 장 · 이름을 건넨 뒤의 작은 빛으로 진행) ===== */
addEntry('p3c11first',{c:84,r:16,to:'p3c12first',label:'빛의 기둥 아래',hidden:()=>!chDone('p3c11')});
chapter({id:'p3c12',num:'3부 「공허」 · 12장',title:'돌아가는 장부',short:'3부 12장',prev:'p3c11',home:'p3c12first',
  party:st=>[{id:'miru',sc:0.82,glow:'255,170,120'},{id:'ina',sc:0.88},{id:'goram',sc:1.25,stone:true}],
  maps:[
    {id:'p3c12first',name:'처음 · 빛의 기둥',cols:80,rows:20,theme:'firstisle',bright:0.8,safe:true,ground:17,props:[[4,'ruin'],[76,'ruin']],start:{c:40,r:16}},
    {id:'p3c12eira',name:'에이라 남쪽 끝 · 마지막 등',cols:80,rows:20,theme:'eira_ice',bright:0.75,safe:true,ground:17,props:[[60,'lamp'],[70,'rock']],
      portals:[{c:72,r:16,to:'p3c12hall',label:'얼음의 방 · 브란에게'}],start:{c:6,r:16}},
    {id:'p3c12hall',name:'에이라 · 마지막 얼음의 방',cols:46,rows:20,theme:'eira_hall',bright:0.72,safe:true,ceil:2,ground:17,props:[[36,'lamp']],
      npcs:[{id:'bran',c:24,r:16},{id:'lena',c:28,r:16},{id:'kkotdam',c:33,r:16}],portals:[{c:2,r:16,to:'p3c12eira',label:'에이라 남쪽 끝으로'}],start:{c:4,r:16}},
    {id:'p3c12lusen',name:'루센 · 첫 등대',cols:70,rows:24,theme:'lusen_dawn',bright:0.5,safe:true,ground:21,
      plats:[[44,60,9]],climbs:[[46,9,20,'H']],props:[[10,'house'],[24,'house'],[56,'lamp',8]],start:{c:4,r:20},extra:{noLamp:true}}],
  beats:[
    {id:'start',when:{map:'p3c12first'},card:true,fn:()=>{P.cur='seon';S.flash=0.5;},scene:[
      ['miru','미루','(끝이 조금 올라간 글자 둘이 기둥 밑동으로 들어갔다. 발자국이 끝난 자리에 작은 빛 하나가 남아 있었다. 미루는 이름을 부르지 않고 손바닥을 내밀었다. 일곱 단이 빛나고 있었다.)']],hint:'일곱 개의 단이 빛난다 · 기둥으로'},
    {id:'pillar',when:{map:'p3c12first',at:{c:40,r:16,label:'빛의 기둥'}},fn:()=>{chs('p3c12').flags.turn=1;},scene:[
      ['goram','고람','(누워 있던 흰 기둥이 일어섰다. 해가 움직였다. 떠난 데로 돌아왔다가 다시 떠났다.) 돈다. 해가 돌고 있어.'],
      ['miru','미루','(장부에 원을 옮겨 그렸다. 처음. 녹스. 아르타. 바깥의 점은 옮기지 않았다.) \'빌린 자: 없음. 빌려준 자: 없음. 건넨 것: 해. 돌아오는 날: 늘. 보증: 서로가 서로를. 첫 보증인, 브란.\'']],hint:'뼈배로 돌아가는 길 · 오른쪽'},
    {id:'voyage',when:{map:'p3c12first',at:{c:72,r:16,label:'뼈배 · 돌아가는 길'}},go:{map:'p3c12eira',c:6,r:16},scene:[
      ['goram','고람','(돌아가는 길에 공허는 아무것도 먹지 않았다. 할머니가 있었다. 앞니가 하나 빠진 입으로 웃고 있었다. 건넨 것은 돌아오지 않았다. 뺏긴 것이 아니니까.)']],hint:'오른쪽 끝 · 얼음의 방 입구로'},
    {id:'bran',when:{map:'p3c12hall',talk:'bran'},scene:[
      ['bran','브란','(배에서 내린 사람을 세었다. 한 번 더 세었다. 미루가 손을 폈다. 작은 빛이 있었다.) 나를 모르는구나.'],
      ['bran','브란','(얼음 위에 장부를 폈다. 미루, 고람, 이나, 에코에 줄을 그었다. 붓이 세온의 이름 위에서 멈췄다. 긋지 않고 장부를 덮었다.) 이건 열어 두겠다.'],
      ['miru','미루','아저씨. (전할 말이 있었다. 입술이 움직였다가 멈췄다.) …나중에 할게요.'],
      ['bran','브란','그래라. 보증인은 뒤에 남는 사람이다. 해가 다음에 올 때까지는 여기 있을 거다. 그다음 해에도 아마.'],
      ['lena','레나','(장부의 원을 오래 보았다. 평생 한쪽으로 가는 줄만 베껴 온 사람이었다. 옆에 적힌 일곱 이름을 보고 손으로 입을 막았다.)']],go:{map:'p3c12lusen',c:4,r:20},hint:'루센의 첫 등대 · 꼭대기로'},
    {id:'stair',when:{map:'p3c12lusen',at:{c:44,r:20,label:'등대 계단 아래'}},scene:[
      ['goram','고람','(백 칸쯤 올라갔을 때 이나의 그림자에서 소리가 났다. 끝이 조금 올라가는 목소리로, 두 글자. 모두 멈춰 섰다.)'],
      ['ina','이나','(발밑에 대고 작게) 그건 넣어 두자. 우리 게 아니니까.']],go:{map:'p3c12lusen',c:50,r:8},hint:'꼭대기 방 · 등 앞에 앉는다'},
    {id:'top',when:{map:'p3c12lusen',at:{c:56,r:8,label:'꼭대기 방의 등'}},scene:[
      ['miru','미루','(등실에서 겨울을 났다. 부를 이름이 없어서 밤마다 이름을 빼고 말했다.) 오늘도 걸게.'],
      ['miru','미루','(정월의 어느 밤, 깜박 졸다 눈을 떴다. 손바닥이 비어 있었다. 줄은 끊어진 것 같지 않았다. 스르르 풀려서 어디로 간 것 같았다. 손금이 갈라지는 자리의 온기가, 식었다.)']],go:{map:'p3c12lusen',c:30,r:20},hint:'춘분 새벽 · 물 빠진 썰물 동굴 앞으로 (왼쪽)'},
    {id:'cave',when:{map:'p3c12lusen',at:{c:6,r:20,label:'썰물 동굴 앞'}},fn:()=>{chs('p3c12').flags.dawn=1;S.brightT=1;},scene:[
      ['miru','미루','(차광력 천칠 년 춘분, 해 뜨기 두 시간 전. 바다가 멀리 물러나 있었다. 썰물 동굴 앞에 작은 아이가 맨발로 서 있었다. 아는 얼굴이 아니었다. 아이가 손을 내밀었다.)'],
      ['miru','미루','(그 사람은 오지 않는다. 이 아이는 그 사람이 아니다. 미루는 그걸 알았다. 알고 나서, 무릎을 꿇고 그 손을 잡았다.) 왔구나.'],
      ['miru','미루','새벽. …새벽. 네 이름이야. 빌린 거 아니야. 그냥 네 거야.'],
      ['seon','새벽','(아이가 웃었다. 말끝이 올라가듯이, 입꼬리가 한쪽만 조금 올라갔다. 하늘 끝이 갈라지고, 방파제에서 넬이 수첩에 적었다. \'제날에 떴다.\')'],
      ['miru','미루','(칠월이 끝나 가던 저녁, 해가 떠나는 날이었다. 사람들이 문을 열어 두고 방파제로 나왔다. 떠나는 해한테 무슨 말을 해야 할지 아무도 몰랐다.)'],
      ['seon','새벽','(고람의 목말 위에서 손을 폈다가 오므렸다.) 또 와.'],
      ['miru','미루','(옆 사람이 따라 했다. 그 옆 사람이 따라 했다. 말이 방파제를 끝까지 갔다가 돌아왔다.) 또 와.']],finish:true}],
  finish:{xp:150000,coin:50000,items:[['hp3',10],['inkvial',10]],sub:'또 와. — 3부 「공허」 끝 · The Borrowed Sun 끝',info:'모든 장을 마쳤습니다. 감사합니다.'},
  post(dt){const st=chs('p3c12');if(!st.done&&st.b.start&&P.cur!=='seon')P.cur='seon';},
  things(cam){const st=chs('p3c12');
    if(M.id==='p3c12first'){const cx=40*TS-cam.x,gy=17*TS-cam.y;g.fillStyle='rgba(255,230,170,0.35)';g.fillRect(Math.round(cx-3),0,8,Math.round(gy));g.fillStyle='rgba(255,245,210,0.8)';g.fillRect(Math.round(cx-1),0,3,Math.round(gy));
      for(let i=0;i<7;i++){const X=(16+i*8+(i>2?8:0))*TS-cam.x;StoryArt.altar(X+2,gy,28,36);g.fillStyle='rgba(255,220,140,0.95)';g.fillRect(Math.round(X-4),Math.round(gy-26),12,2);g.fillRect(Math.round(X-2),Math.round(gy-20),8,2);}
      const a=st.flags.turn||st.done?S.time*0.8:0;g.fillStyle='#ffb070';g.beginPath();g.arc(Math.round(cx+Math.cos(a)*70),Math.round(4*TS-cam.y+Math.sin(a)*14),15,0,7);g.fill();}
    if(M.id==='p3c12eira'){boneShip(cam,4*TS-cam.x,17*TS-cam.y,1.6);}
    if(M.id==='p3c12hall'){const X=36*TS-cam.x,Y=17*TS-cam.y;StoryArt.light(X,Y,35,62);}
    if(M.id==='p3c12lusen'){const X=44*TS-cam.x;StoryArt.tower(X+8*TS,21*TS-cam.y,135,201);
      if(st.flags.dawn||st.done){g.fillStyle='rgba(255,190,120,0.9)';g.beginPath();g.arc(Math.round(W*0.12),Math.round(H*0.55),26,Math.PI,0);g.fill();}}},
  lights(cam){if(M.id==='p3c12first')light(40*TS-cam.x,8*TS-cam.y,300,'rgba(255,210,150,A)');
    if(M.id==='p3c12eira')light(60*TS-cam.x,16*TS-cam.y,160,'rgba(255,200,130,A)');
    if(M.id==='p3c12hall')light(36*TS-cam.x,12*TS-cam.y,220,'rgba(255,210,140,A)');
    if(M.id==='p3c12lusen'){light(56*TS-cam.x,8*TS-cam.y,140,'rgba(255,200,120,A)');light(P.x+5-cam.x,P.y-cam.y,60,'rgba(255,220,140,A)');}}
});
