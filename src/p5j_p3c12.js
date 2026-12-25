/* ===== 3부 12장 「돌아가는 장부」 (마지막 장 · 이름 없는 아이로 진행) ===== */
addEntry('p3c11first',{c:84,r:16,to:'p3c12first',label:'빛의 기둥 아래',hidden:()=>!chDone('p3c11')});
chapter({id:'p3c12',num:'3부 「공허」 · 12장',title:'돌아가는 장부',short:'3부 12장',prev:'p3c11',home:'p3c12first',
  party:st=>[{id:'miru',sc:0.82,glow:'255,170,120'},{id:'ina',sc:0.88},{id:'goram',sc:1.25,stone:true}],
  maps:[
    {id:'p3c12first',name:'처음 · 빛의 기둥',cols:80,rows:20,theme:'firstisle',bright:0.8,safe:true,ground:17,props:[[4,'ruin'],[76,'ruin']],start:{c:40,r:16}},
    {id:'p3c12eira',name:'에이라 남쪽 끝 · 마지막 등',cols:80,rows:20,theme:'eira_ice',bright:0.75,safe:true,ground:17,props:[[60,'lamp'],[70,'rock']],
      portals:[{c:72,r:16,to:'p3c12hall',label:'등의 홀 · 브란에게'}],start:{c:6,r:16}},
    {id:'p3c12hall',name:'에이라 · 마지막 등의 홀',cols:46,rows:20,theme:'eira_hall',bright:0.72,safe:true,ceil:2,ground:17,props:[[36,'lamp']],
      npcs:[{id:'bran',c:24,r:16},{id:'lena',c:28,r:16},{id:'kkotdam',c:33,r:16}],portals:[{c:2,r:16,to:'p3c12eira',label:'에이라 남쪽 끝으로'}],start:{c:4,r:16}},
    {id:'p3c12lusen',name:'루센 · 첫 등대',cols:70,rows:24,theme:'lusen_dawn',bright:0.5,safe:true,ground:21,
      plats:[[44,60,9]],climbs:[[46,9,20,'H']],props:[[10,'house'],[24,'house'],[56,'lamp',8]],start:{c:4,r:20},extra:{noLamp:true}}],
  beats:[
    {id:'start',when:{map:'p3c12first'},card:true,fn:()=>{P.cur='seon';S.flash=0.5;},scene:[
      ['miru','미루','(이름이 텅 빈 중앙 자리로 스며들었다. 가운데 서 있던 아이가 천천히 몸을 돌렸다. 미루를 알아보지 못하는 눈이었다. 바로 그 순간, 일곱 개의 돌단이 눈부시게 빛나기 시작했다.)']],hint:'일곱 개의 단이 빛난다 · 기둥으로'},
    {id:'pillar',when:{map:'p3c12first',at:{c:40,r:16,label:'빛의 기둥'}},fn:()=>{chs('p3c12').flags.turn=1;},scene:[
      ['goram','고람','돈다……. 해가 돌고 있어.'],
      ['miru','미루','(수첩 맨 뒷장에 원 세 개를 그리고 선으로 이었다. 처음. 녹스. 아르타.) \'빌린 자: 없음. 빌려준 자: 없음. 건넨 것: 해. 돌아오는 날: 늘. 보증: 서로가 서로를. 첫 보증인: 브란.\'']],hint:'뼈배로 돌아가는 길 · 오른쪽'},
    {id:'voyage',when:{map:'p3c12first',at:{c:72,r:16,label:'뼈배 · 돌아가는 길'}},go:{map:'p3c12eira',c:6,r:16},scene:[
      ['goram','고람','(돌아가는 길에서 공허는 더 이상 아무것도 먹지 않았다. 할머니의 얼굴이 돌아와 있었다. 하지만 아이가 스스로 내놓은 이름은 돌아오지 않았다.)']],hint:'오른쪽 끝 · 등의 홀 입구로'},
    {id:'bran',when:{map:'p3c12hall',talk:'bran'},scene:[
      ['bran','브란','나를 기억하지 못하는구나.'],
      ['miru','미루','(아이는 낯선 노인을 빤히 쳐다보다가, 문득 브란의 품속을 향해 몸을 살짝 기울였다. 브란이 천천히 미소를 지었다.) 두 분은 이곳에 남으실 거예요?'],
      ['bran','브란','보증인이란 모름지기 돌아가는 사람들의 등 뒤에 남는 법이다. 누군가는 이 등을 지켜야 하니까. 해가 다시 돌아올 때까지. 다음 해에도, 그다음 해에도.'],
      ['lena','레나','(레나는 말없이 브란의 팔을 한층 더 꼭 붙잡았다.)']],go:{map:'p3c12lusen',c:4,r:20},hint:'루센의 첫 등대 · 꼭대기로'},
    {id:'stair',when:{map:'p3c12lusen',at:{c:44,r:20,label:'등대 계단 아래'}},scene:[
      ['goram','고람','저 위는 너희 둘만의 자리다.'],
      ['ina','이나','에코가 옛 이름을 간직하고 있대요. 꺼내 쓰지는 않고, 그저 소중하게 품고만 있겠다고 해요.']],go:{map:'p3c12lusen',c:50,r:8},hint:'꼭대기 방 · 등 앞에 앉는다'},
    {id:'top',when:{map:'p3c12lusen',at:{c:56,r:8,label:'꼭대기 방의 등'}},fn:()=>{chs('p3c12').flags.dawn=1;S.brightT=1;},scene:[
      ['miru','미루','(검푸른 수평선 끝자락이 아주 옅은 푸른빛으로 밝아지고 있었다. 미루는 깊게 숨을 들이켰다.) 새벽.'],
      ['miru','미루','새벽. …새벽.'],
      ['seon','새벽','(아이가 화들짝 고개를 들었다. 그리고 한참 동안 미루의 눈을 깊이 들여다보았다.)'],
      ['miru','미루','(수첩에 적는다) \'새벽 — 첫 등대. 미루가 불러 준 이름.\''],
      ['miru','미루','(그해 춘분, 해는 정확히 제날짜에 떠올랐다. 처음에서 녹스로, 녹스에서 아르타로, 세 세계를 돌았다.) 저거 봐. 새벽이야.'],
      ['seon','새벽','(자기 이름을 부른 줄 알고 고개를 갸웃하며 돌아보았다. 그리고 지는 해를 향해) 또 와.']],finish:true}],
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
