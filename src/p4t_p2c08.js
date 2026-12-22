/* ===== 2부 8장 「한 사람의 빚」 — 그늘계 (브란으로 진행) ===== */
defTheme('underside',{sky:['#ececf0','#d4d4dc'],far:['#dcdce2','#c8c8d0'],shape:'none',tiles:{top:'#050506',topLt:'#f4f4f8',body:'#020203',bodyLt:'#08080a',bodyDk:'#000000'},accent:'#f4f4f8',lightCol:'rgba(255,220,150,A)'});
addEntry('p2c7house',{c:28,r:16,to:'p2c8room',label:'바닥의 구멍 앞',hidden:()=>!chDone('p2c7')});
chapter({id:'p2c8',num:'2부 「긴 밤」 · 8장',title:'한 사람의 빚',short:'2부 8장',prev:'p2c7',home:'p2c8room',
  party:st=>[{id:'miru',sc:0.82},{id:'lena'},{id:'goram',sc:1.25,stone:true},{id:'serafin'}].concat(st.b.down&&!st.done?[{id:'echo',sc:1.05}]:[]),
  maps:[
    {id:'p2c8room',name:'살구등 가문 · 꺼진 방',cols:40,rows:18,theme:'salgu_house',bright:0.05,safe:true,ceil:2,ground:15,props:[[6,'shelf'],[30,'pillar']],start:{c:4,r:14},
      npcs:[{id:'ira',c:10,r:14},{id:'bors',c:13,r:14}]},
    {id:'p2c8under',name:'그늘계 · 장부의 뒷면',cols:150,rows:20,theme:'underside',bright:0.9,safe:true,ground:16,start:{c:4,r:15},extra:{noLamp:true}}],
  beats:[
    {id:'start',when:{map:'p2c8room'},card:true,fn:()=>{P.cur='bran';},scene:[],hint:'떠나기 전, 이라 할머니 곁에'},
    {id:'ira',when:{map:'p2c8room',talk:'ira'},scene:[
      ['ira','이라','(잿빛으로 누운 채) 가거라, 미루. 내 빚은 내가 여기서 기다리마.']],hint:'바닥의 구멍 · '+KT.up},
    {id:'down',when:{map:'p2c8room',at:{c:24,r:14,label:'바닥의 구멍'}},go:{map:'p2c8under',c:4,r:15},scene:[
      ['serafin','세라핀','바닥에 뚫린 이 구멍은 겹빚이 제 길을 내려고 얇게 만든 틈이야. 저 아래에 겹빚의 뿌리가 있어.']]},
    {id:'under',when:{map:'p2c8under'},scene:[
      ['echo','에코','(여섯 명(미루·세온·레나·세라핀·브란·고람)은 에코의 안내로 그늘계로 내려갔다. 하얀 하늘과 검은 장부 괘선이 끝없이 펼쳐진 곳이었다.)']],hint:'에코를 따라 검은 줄을 걷자 · 칸마다 녹틸이 웅크리고 있다'},
    {id:'nolight',when:{map:'p2c8under',x:[56,66]},scene:[],hint:'미루 곁에서 · '+KT.up},
    {id:'seon',when:{map:'p2c8under',at:{c:84,r:15,label:'미루의 손바닥'}},fn:()=>{chs('p2c8').flags.gone=1;},scene:[
      ['echo','에코','(그늘계 깊숙이 들어가자 돌아가는 구멍마저 사라졌다. 빛이 차단된 이곳에서 세온을 붙들던 빛의 줄이 오히려 미루의 생명을 갉아먹고 있었다. 손가락 한 마디 크기로 줄어든 세온이 미루의 손바닥 위에서 눈을 떴다.)'],
      ['seon','세온','미루… 이대로 가면 네가 죽어. 그동안 날 붙잡아 줘서 정말 고마웠어.'],
      ['miru','미루','안 돼, 세온! 무슨 짓 하려는 거야?! 절대 놓지 마!!'],
      ['seon','세온','괜찮아. 내가 미루한테 받은 빛은 돌려줄게. …잘 있어, 미루.'],
      ['echo','에코','(세온은 스스로 미루와의 빛의 줄을 끊었다. 작은 금빛 티끌들이 미루의 손바닥에 스며들고, 세온은 그늘계 바닥 아래로 흩어져 사라졌다.)']],finish:true}],
  finish:{xp:36000,coin:12000,items:[['hp3',5],['inkvial',8]],sub:'미루의 빛이 끊기고, 세온이 흩어졌다. 금빛 티끌은 아래로, 그 너머로.',info:'다음: 아래로 흐르는 빛'},
  post(dt){const st=chs('p2c8');if(!st.done&&st.b.start&&(M.id==='p2c8room'||M.id==='p2c8under')&&P.cur!=='bran')P.cur='bran';
    if(M.id==='p2c8under'&&S.state==='play'){for(const k of ['claim','sk1','sk2','sk3','sk4','repay'])pressed[k]=false;}},
  hud(){if(M.id!=='p2c8under')return;const st=chs('p2c8');if(st.flags.gone||st.done)return;const k=Math.max(0.05,1-(P.x/TS)/90);otxt('미루의 손 안의 세온',480,58,13,'#3a3a44','#f4f4f8','center','800');
    u.fillStyle='rgba(40,40,50,0.25)';u.fillRect(400,66,160,8);u.fillStyle=`rgba(255,200,90,${0.4+k*0.6})`;u.fillRect(400,66,Math.round(160*k),8);},
  things(cam){if(M.id==='p2c8under'){g.strokeStyle='rgba(240,240,248,0.75)';g.lineWidth=1;for(let c=0;c<M.cols;c+=6){const X=Math.round(c*TS-cam.x)+0.5;if(X<-2||X>W+2)continue;g.beginPath();g.moveTo(X,16*TS-cam.y);g.lineTo(X,H);g.stroke();}
      for(let y=16*TS+6;y<20*TS;y+=10){g.beginPath();g.moveTo(0,Math.round(y-cam.y)+0.5);g.lineTo(W,Math.round(y-cam.y)+0.5);g.stroke();}
      for(let i=0;i<40;i++){const c=3+i*3.6,X=c*TS-cam.x;if(X<-12||X>W+12)continue;const up=Math.abs(P.x-c*TS)<60;g.fillStyle='#0a0a0e';g.beginPath();g.ellipse(Math.round(X),Math.round(16*TS-5-cam.y-(up?3:0)),7,up?7:5,0,Math.PI,0);g.fill();if(up){g.fillStyle='#e8e8f0';g.fillRect(Math.round(X-3),Math.round(16*TS-10-cam.y),1,1);g.fillRect(Math.round(X+2),Math.round(16*TS-10-cam.y),1,1);}}
      g.strokeStyle='rgba(0,0,0,0.0)';const st=chs('p2c8');if(!st.flags.gone&&!st.done){const X=P.x+P.w/2-cam.x-30,Y=P.y-4-cam.y,k=Math.max(0.05,1-(P.x/TS)/90);g.fillStyle=`rgba(255,200,90,${0.3+0.6*k})`;g.fillRect(Math.round(X),Math.round(Y),2,2);}
      if(st.flags.gone||st.done){for(let i=0;i<40;i++){const t=(S.time*0.3+i/40)%1,X=84*TS-cam.x+Math.sin(i*1.7)*30,Y=14*TS-cam.y+t*80;g.fillStyle=`rgba(255,210,100,${1-t})`;g.fillRect(Math.round(X),Math.round(Y),1,1);}}}
    if(M.id==='p2c8room'){const X=24*TS+8-cam.x,Y=15*TS-cam.y;g.fillStyle='#000';g.fillRect(Math.round(X-(chs('p2c8').b.down?10:2)),Math.round(Y-1),chs('p2c8').b.down?20:5,2);}},
  lights(cam){if(M.id==='p2c8room')light(8*TS-cam.x,13*TS-cam.y,60,'rgba(255,220,140,A)');}
});
