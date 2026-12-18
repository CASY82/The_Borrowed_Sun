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
    {id:'start',when:{map:'p3c12first'},card:true,fn:()=>{P.cur='seon';S.flash=0.5;},scene:[],hint:'일곱 개의 단이 빛난다 · 기둥으로'},
    {id:'pillar',when:{map:'p3c12first',at:{c:40,r:16,label:'빛의 기둥'}},fn:()=>{chs('p3c12').flags.turn=1;},scene:[],hint:'뼈배로 돌아가는 길 · 오른쪽'},
    {id:'voyage',when:{map:'p3c12first',at:{c:72,r:16,label:'뼈배 · 돌아가는 길'}},go:{map:'p3c12eira',c:6,r:16},scene:[],hint:'오른쪽 끝 · 등의 홀 입구로'},
    {id:'bran',when:{map:'p3c12hall',talk:'bran'},scene:[],go:{map:'p3c12lusen',c:4,r:20},hint:'루센의 첫 등대 · 꼭대기로'},
    {id:'stair',when:{map:'p3c12lusen',at:{c:44,r:20,label:'등대 계단 아래'}},scene:[],go:{map:'p3c12lusen',c:50,r:8},hint:'꼭대기 방 · 등 앞에 앉는다'},
    {id:'top',when:{map:'p3c12lusen',at:{c:56,r:8,label:'꼭대기 방의 등'}},fn:()=>{chs('p3c12').flags.dawn=1;S.brightT=1;},scene:[
      ['miru','미루','(세온이 이름을 바치자 일곱 돌단에 하람·소리·다온·누리·가람·별이·온새의 이름이 떠올랐다. 미루가 끝까지 빛의 줄을 놓지 않은 덕분에, 이름은 사라졌지만 빛의 아이는 흩어지지 않고 미루의 손바닥 위로 돌아왔다.)'],
      ['miru','미루','(울며 웃는다) 이제 빚을 갚는 장부는 끝났어요. 해가 [처음 → 녹스 → 아르타]를 돌며 서로 건네는 \'돌아가는 장부\'가 열렸어요.'],
      ['miru','미루','(돌아오는 길, 공허는 아무것도 먹지 않았다. 에이라의 마지막 등은 아무도 지키지 않아도 해가 지나가며 스스로 빛을 나눠 주어 켜져 있었다. 브란, 레나, 꽃담과 재회한 일행은 마침내 모든 것이 시작된 루센 첫 등대로 돌아왔다.)'],
      ['echo','에코','(세온의 이름 두 글자를 차마 버리지 못하고 속으로 품은 채, 쓰지 않고 갖고만 있다.)'],
      ['miru','미루','(루센 등대 꼭대기에서 이름을 잊은 빛의 아이에게) 네 옛 이름은 기둥에 잘 있어. 이제 새 이름을 지어 줄게. 긴 밤이 끝나고 제일 먼저 오는 빛… \'새벽\'이야.'],
      ['seon','새벽','(바다 너머로 지는 해를 배웅하며, 루센에서 처음 생긴 인사를 건넨다) …또 와.']],finish:true}],
  finish:{xp:150000,coin:50000,items:[['hp3',10],['inkvial',10]],sub:'또 와. — 3부 「공허」 끝 · The Borrowed Sun 끝',info:'모든 장을 마쳤습니다. 감사합니다.'},
  post(dt){const st=chs('p3c12');if(!st.done&&st.b.start&&P.cur!=='seon')P.cur='seon';},
  things(cam){const st=chs('p3c12');
    if(M.id==='p3c12first'){const cx=40*TS-cam.x,gy=17*TS-cam.y;g.fillStyle='rgba(255,230,170,0.35)';g.fillRect(Math.round(cx-3),0,8,Math.round(gy));g.fillStyle='rgba(255,245,210,0.8)';g.fillRect(Math.round(cx-1),0,3,Math.round(gy));
      for(let i=0;i<7;i++){const X=(16+i*8+(i>2?8:0))*TS-cam.x;g.fillStyle='#5a4a3a';g.fillRect(Math.round(X-8),Math.round(gy-34),20,34);g.fillStyle='rgba(255,220,140,0.95)';g.fillRect(Math.round(X-4),Math.round(gy-26),12,2);g.fillRect(Math.round(X-2),Math.round(gy-20),8,2);}
      const a=st.flags.turn||st.done?S.time*0.8:0;g.fillStyle='#ffb070';g.beginPath();g.arc(Math.round(cx+Math.cos(a)*70),Math.round(4*TS-cam.y+Math.sin(a)*14),15,0,7);g.fill();}
    if(M.id==='p3c12eira'){boneShip(cam,4*TS-cam.x,17*TS-cam.y,1.6);}
    if(M.id==='p3c12hall'){const X=36*TS-cam.x,Y=17*TS-cam.y;g.fillStyle='#596677';g.fillRect(Math.round(X-22),Math.round(Y-48),44,48);g.fillStyle='#e1cf9b';g.fillRect(Math.round(X-6),Math.round(Y-37),12,25);g.fillStyle='#ffdc8a';g.fillRect(Math.round(X-3),Math.round(Y-34),6,18);}
    if(M.id==='p3c12lusen'){const X=44*TS-cam.x;g.fillStyle='#6a6470';g.fillRect(Math.round(X),Math.round(9*TS-cam.y),16*TS,12*TS);g.fillStyle='#4a4450';for(let r=10;r<21;r+=2)g.fillRect(Math.round(X+TS*3),Math.round(r*TS-cam.y),TS*2,2);
      if(st.flags.dawn||st.done){g.fillStyle='rgba(255,190,120,0.9)';g.beginPath();g.arc(Math.round(W*0.12),Math.round(H*0.55),26,Math.PI,0);g.fill();}}},
  lights(cam){if(M.id==='p3c12first')light(40*TS-cam.x,8*TS-cam.y,300,'rgba(255,210,150,A)');
    if(M.id==='p3c12eira')light(60*TS-cam.x,16*TS-cam.y,160,'rgba(255,200,130,A)');
    if(M.id==='p3c12hall')light(36*TS-cam.x,12*TS-cam.y,220,'rgba(255,210,140,A)');
    if(M.id==='p3c12lusen'){light(56*TS-cam.x,8*TS-cam.y,140,'rgba(255,200,120,A)');light(P.x+5-cam.x,P.y-cam.y,60,'rgba(255,220,140,A)');}}
});
