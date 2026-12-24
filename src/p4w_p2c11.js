/* ===== 2부 11장 「연대보증」 (브란으로 진행) ===== */
defTheme('soltar_dark',{sky:['#020204','#0a0a10'],far:['#08080c','#0e0e14'],shape:'city',tiles:{top:'#4a3a2e',topLt:'#6a5440',body:'#241c16',bodyLt:'#2e241c',bodyDk:'#120e0a'},accent:'#ffcf8a',part:{kind:'fall',col:'#c8c8d0',sp:0.05,size:1},lightCol:'rgba(255,200,130,A)',stars:true});
addEntry('p2c10nox',{c:118,r:17,to:'p2c11up',label:'에코를 따라 · 위로',hidden:()=>!chDone('p2c10')});
chapter({id:'p2c11',num:'2부 「긴 밤」 · 11장',title:'연대보증',short:'2부 11장',prev:'p2c10',home:'p2c11room',
  party:st=>[{id:'miru',sc:0.82,glow:'255,190,140'},{id:'lena'},{id:'serafin'}].concat(st.b.gone?[]:[{id:'echo',sc:1.05}]),
  maps:[
    {id:'p2c11up',name:'그늘계 · 괘선을 가로질러',cols:90,rows:20,theme:'underside',bright:0.9,safe:true,ground:16,start:{c:4,r:15},extra:{noLamp:true}},
    {id:'p2c11room',name:'살구등 가문 · 엿새 뒤의 방',cols:40,rows:18,theme:'salgu_house',bright:0.06,safe:true,ceil:2,ground:15,props:[[6,'shelf'],[30,'pillar']],start:{c:24,r:14},
      npcs:[{id:'ira',c:10,r:14},{id:'bors',c:22,r:14}],portals:[{c:37,r:14,to:'p2c11roof',label:'지붕으로',need:'sign'}]},
    {id:'p2c11roof',name:'살구등 가문 · 솔타르에서 가장 높은 지붕',cols:60,rows:20,theme:'soltar_dark',bright:0.05,ground:15,start:{c:8,r:14},
      npcs:[{id:'ira',c:6,r:14,after:'weight',before:'ira'},{id:'kai',c:4,r:14,after:'weight'}]}],
  beats:[
    {id:'start',when:{map:'p2c11up'},card:true,fn:()=>{P.cur='bran';},scene:[]},
    {id:'idea',when:{map:'p2c11up',x:[40,52]},scene:[
      ['serafin','세라핀','희년회는 이름을 지우고 장부를 태우면 빚이 끝날 줄 알았어. 아니었어. 주인을 잃은 빚이 바로 저 괴물, 겹빚이 된 거야.']],hint:'구멍을 나가자'},
    {id:'out',when:{map:'p2c11up',x:[84,88]},go:{map:'p2c11room',c:24,r:14},scene:[]},
    {id:'bors',when:{map:'p2c11room',talk:'bors'},scene:[
      ['lena','레나','그렇다면 겹빚이 읽을 수 있는 장부를 우리가 직접 써 주면 돼! \'솔타르 모든 사람의 빚을 우리 모두가 서로 연대보증한다.\' 한 명이 버티면 모두가 버티는 장부야. 지붕 꼭대기 등불 아래서 겹빚에게 읽히자!']],hint:'방 구석의 오래된 책상 · '+KT.up},
    {id:'sign',when:{map:'p2c11room',at:{c:6,r:14,label:'이라의 책상'}},scene:[],hint:'지붕으로 · 빈 등 고리에 등잔을 걸자'},
    {id:'hang',when:{map:'p2c11roof',at:{c:30,r:14,label:'빈 등 고리'}},fn:()=>{const f=chs('p2c11').flags;f.def=45;f.spT=1;},scene:[],hint:'등잔을 지켜라! 겹빚이 다 읽을 때까지'},
    {id:'weight',when:{map:'p2c11roof',cond:()=>chs('p2c11').flags.defDone},scene:[
      ['lena','레나','(겹빚이 풀리지 않자 외치며) 안 돼! 겹빚은 처음부터 없는 빛을 적은 거라 빚을 받쳐 줄 \'진짜 빛의 기둥\'이 없어! 누군가 진짜 빛을 기둥으로 박아 넣지 않으면 풀리지 않아!']],hint:'지붕 가장자리 · 카이가 누군가를 부축해 온다'},
    {id:'ira',when:{map:'p2c11roof',talk:'ira'},fn:()=>{chs('p2c11').flags.ira=1;},scene:[
      ['ira','이라','(카이의 부축을 받으며 지붕 위로 걸어 올라온다) 내가 있다. 이 가짜 셈을 시작한 것도 나니, 기둥도 내가 서마. 미루야… 이제 셈이 맞았다.'],
      ['miru','미루','(이라가 마지막 남은 몸빛 전부를 저녁빛 기둥으로 꽂아 넣자, 거대한 겹빚이 무너지지 않고 부드럽게 \'풀려\' 수만 개의 따뜻한 저녁빛 티끌로 흩어졌다. 이라는 미루의 손안에서 가볍게 미소 지으며 떠났다.)']],hint:'등잔 아래 · 겹빚이 풀린다'},
    {id:'gone',when:{map:'p2c11roof',at:{c:30,r:14,label:'등잔 아래의 에코'}},fn:()=>{chs('p2c11').flags.unr=1;},scene:[
      ['miru','미루','할머니…! 그리고 어, 에코도 저녁빛 티끌을 따라 아래로 흘러가 버렸어요!']],finish:true}],
  finish:{xp:48000,coin:15000,items:[['hp3',6],['inkvial',10]],sub:'겹빚이 풀렸다. 이라는 다 갚았고, 에코는 아래로 흘렀다.',info:'손등마다 하얀 줄이 남았다'},
  post(dt){const st=chs('p2c11'),f=st.flags;if(!st.done&&st.b.start&&['p2c11up','p2c11room','p2c11roof'].includes(M.id)&&P.cur!=='bran')P.cur='bran';
    if(M.id==='p2c11up'&&S.state==='play')for(const k of ['claim','sk1','sk2','sk3','sk4','repay'])pressed[k]=false;
    if(M.id==='p2c11roof'&&f.def>0&&S.state==='play'){f.def-=dt;f.spT-=dt;const live=enemies.filter(e=>!e.gone).length;if(f.spT<=0&&live<5){f.spT=2.4;for(const c of [2+Math.random()*6,52+Math.random()*6]){const e=mkMob('gyeopbit',Math.floor(c),13,null);e.temp=true;enemies.push(e);}}
      if(f.def<=0){f.def=0;f.defDone=1;for(const e of enemies)if(e.temp&&!e.gone){e.gone=true;e.dis=0.5;}S.flash=0.5;}}},
  hud(){const f=chs('p2c11').flags;if(M.id==='p2c11roof'&&f.def>0)otxt('등잔을 지켜라 · 겹빚이 읽는 중 '+Math.ceil(f.def)+'초',480,64,15,'#ffe0a0','#100808','center','800');},
  things(cam){if(M.id==='p2c11up'){g.strokeStyle='rgba(240,240,248,0.7)';for(let c=0;c<M.cols;c+=6){const X=Math.round(c*TS-cam.x)+0.5;g.beginPath();g.moveTo(X,16*TS-cam.y);g.lineTo(X,H);g.stroke();}}
    if(M.id==='p2c11room'){g.fillStyle='rgba(0,0,0,0.6)';g.fillRect(Math.round(24*TS-cam.x),Math.round(15*TS-1-cam.y),5,2);}
    if(M.id==='p2c11roof'){const st=chs('p2c11'),f=st.flags;const unr=f.unr||st.done;
      for(let i=0;i<14;i++){const X=(i*5)*TS-cam.x,Y=17*TS-cam.y;g.fillStyle='#0c0a08';g.fillRect(Math.round(X),Math.round(Y),60,40);}
      if(!unr){g.strokeStyle='rgba(0,0,0,0.95)';g.lineWidth=2;const by=40;for(let x=-20;x<W+20;x+=26){g.beginPath();g.moveTo(x-(cam.x*0.2)%26,by);g.lineTo(x-(cam.x*0.2)%26,H*0.6);g.stroke();}for(let y=by;y<H*0.6;y+=18){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}g.lineWidth=1;
        if(!st.b.weight)for(let i=0;i<30;i++){g.fillStyle='rgba(200,200,210,0.5)';g.fillRect(Math.round(h2(i,2)*W),Math.round(by+h2(i,3)*(H*0.5)),3,1);}}
      else{for(let i=0;i<80;i++){const t=(S.time*0.2+h2(i,1))%1;g.fillStyle=`rgba(255,${180+i%40},120,${0.7*(1-t)})`;g.fillRect(Math.round(h2(i,5)*W),Math.round(t*H),1,2);}}
      const X=30*TS+8-cam.x,Y=8*TS-cam.y;g.fillStyle='#3a2a1a';g.fillRect(Math.round(X-1),Math.round(Y),2,6*TS);g.fillRect(Math.round(X-8),Math.round(Y),16,2);
      if(st.b.hang||st.done){const fl=Math.floor(S.time*8)%2;g.fillStyle='#ffb060';g.fillRect(Math.round(X-2),Math.round(Y+2-fl),4,5);if(!st.b.weight){g.fillStyle='rgba(255,120,80,0.9)';g.fillRect(Math.round(X-10),Math.round(Y+10),20,12);g.fillStyle='#ffe0b0';for(let i=0;i<4;i++)g.fillRect(Math.round(X-8),Math.round(Y+12+i*2.5),12+(i%2)*4,1);}}
      if(st.b.ira&&!st.b.gone){g.globalAlpha=0.35+0.2*Math.sin(S.time*3);const E=frames('echo');draw(g,E.idle0,X+6-CGX,15*TS-cam.y-CGY+1,false);g.globalAlpha=1;}}},
  lights(cam){if(M.id==='p2c11roof'){const st=chs('p2c11');if(st.b.hang||st.done)light(30*TS+8-cam.x,9*TS-cam.y,110,'rgba(255,200,130,A)');if(st.flags.ira&&!st.b.gone)light(30*TS-cam.x,14*TS-cam.y,90,'rgba(255,170,110,A)');}
    if(M.id==='p2c11room')light(22*TS-cam.x,13*TS-cam.y,50,'rgba(255,200,130,A)');}
});
