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
    {id:'start',when:{map:'p3c8bay'},card:true,fn:()=>{P.cur='bran';},scene:[],hint:'추분 열흘 전 · 고람의 배'},
    {id:'float',when:{map:'p3c8bay',talk:'goram'},fn:()=>{chs('p3c8').flags.float=1;},scene:[],hint:'마지막 밤 · 불 옆 (↑)'},
    {id:'memory',when:{map:'p3c8bay',at:{c:24,r:16,label:'마지막 밤의 불'}},scene:[
      ['bran','브란','(란의 여자에게 꽃 무늬를 보고) 번호 말고 이름으로 부르자. \'꽃담\' 어때? (새 장부에 적으며) 내가 일행의 보증인이 되어 돌아올 때까지 여기 등을 지키겠다.'],
      ['lena','레나','공허는 기억을 먹어. 출발하기 전에 다들 첫 기억을 이 가죽 책에 적어 둬. 잊으면 서로 읽어 주는 거야.']],go:{map:'p3c8edge',c:4,r:16}},
    {id:'depart',when:{map:'p3c8edge',at:{c:52,r:16,label:'뼈배의 이물'}},fn:()=>{P.cur='seon';chs('p3c8').flags.sun=1;},scene:[
      ['miru','미루','(뼈배가 얼음 끝을 벗어나 끝없는 어둠 \'공허\'로 들어섰다. 며칠이 지나자 세온이 미루를 불안하게 올려다보았다.)']],go:{map:'p3c8void',c:30,r:13},hint:'공허 · 이름을 부르며 해를 따라가자'},
    {id:'void',when:{map:'p3c8void',x:[38,48]},scene:[]},
    {id:'lost',when:{map:'p3c8void',at:{c:14,r:13,label:'다섯 번째 점 묶음'}},scene:[
      ['seon','세온','미루… 내가 미루를 알고, 미루가 날 걸어 준 것도 아는데… 미루를 처음 본 날이 기억이 안 나요. 공허가 벌써 먹고 있어요.']],finish:true}],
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
