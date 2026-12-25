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
    {id:'start',when:{map:'p2c8room'},card:true,fn:()=>{P.cur='bran';},scene:[
      ['echo','에코','(에코는 이름을 가지고 있었다. 그것은 에코가 소유한 거의 유일한 것이었다. 솔타르는 이제 어두웠고, 성벽 밖에서는 그것이 빚을 거두어 가고 있었다. 한 사람씩, 차례대로.)'],
      ['serafin','세라핀','뿌리가 연결되어 있어. 농원에 있던 검은 줄은 땅 아래로도 계속 뻗어 있어. 모든 빚은 결국 아래로 흐르거든.'],
      ['lena','레나','……그늘계.']],hint:'떠나기 전, 이라 할머니 곁에'},
    {id:'ira',when:{map:'p2c8room',talk:'ira'},scene:[
      ['ira','이라','어서 가거라. 내 빚은 내가 여기서 기다리마. 어디 도망가지 않을 테니.'],
      ['miru','미루','금방 돌아올게요.'],
      ['ira','이라','그 말은 루센을 떠날 때도 했다더구나. …됐다. 어서 가.']],hint:'바닥의 구멍 · '+KT.up},
    {id:'down',when:{map:'p2c8room',at:{c:24,r:14,label:'바닥의 구멍'}},go:{map:'p2c8under',c:4,r:15},scene:[
      ['serafin','세라핀','이건 장부에 뚫린 구멍이 아니야. 장부 아래에 원래부터 존재하던 틈이지. 겹빚이 자기 길을 내려고 바닥을 얇게 깎아 놓았을 뿐이야.'],
      ['echo','에코','이쪽.'],
      ['miru','미루','(에코가 손을 대자 구멍이 스르르 넓어졌다.) 집이니까. 집으로 들어가는 문은 집 주인이 여는 법이잖아.']]},
    {id:'under',when:{map:'p2c8under'},scene:[
      ['echo','에코','(결국 여섯이 아래로 내려갔다. 하늘은 새하얗고, 발밑의 땅은 먹을 들이부은 것처럼 검었다. 에코의 윤곽이 선명하게 짙어졌다.)'],
      ['lena','레나','뒤집힌 장부야. 우리가 써 온 모든 장부의 뒷면이야. 기록에는 앞면만 있는 줄 알았는데.'],
      ['miru','미루','여기가 네 고향이구나.'],
      ['serafin','세라핀','(검게 물든 손으로 바닥을 짚고) 줄이 지나가고 있어. 솔타르에서 내려와서 계속 아래로 뻗어 있어. 겹빚의 뿌리야. 아주 깊어.']],hint:'에코를 따라 검은 줄을 걷자 · 칸마다 녹틸이 웅크리고 있다'},
    {id:'nolight',when:{map:'p2c8under',x:[56,66]},scene:[
      ['echo','에코','(이곳에서는 아무도 빛나지 않았다. 문득 에코가 미루를 돌아보았다. 미루와 세온 사이를 잇던 빛줄이 보이지 않았다.)'],
      ['serafin','세라핀','이곳에서는 빛이 오가지 않아. 빌려줄 수도, 빌릴 수도 없지. 여긴 장부의 뒷면이니까.'],
      ['lena','레나','미루! 어서 이름을 걸어 봐!'],
      ['miru','미루','걸고 있어요. 계속 걸고 있었다고요! 세온……!'],
      ['bran','브란','지금 당장 구멍으로 돌아가!'],
      ['echo','에코','(에코는 돌아가는 길을 알았다. 너무 멀다는 것도 알았다. 그런데 그것을 말할 말이 없었다. 에코는 태어나서 처음으로 자신이 가진 말들이 원망스러웠다.)']],hint:'미루 곁에서 · '+KT.up},
    {id:'seon',when:{map:'p2c8under',at:{c:84,r:15,label:'미루의 손바닥'}},fn:()=>{chs('p2c8').flags.gone=1;},scene:[
      ['seon','세온','아. 여기가 그곳이구나. …미루, 손 좀 펴 봐요. 보여 줄 게 있어요.'],
      ['miru','미루','싫어. 말하지 마. 말하면 네가 더 줄어들잖아.'],
      ['seon','세온','나, 사실 알고 있었어요. 미루가 내 이름을 걸고 있는 동안, 나도 미루를 걸고 있었거든요. 미루가 하지 말라고 할까 봐 일부러 말 안 했어요.'],
      ['seon','세온','내가 스스로 줄을 끊으면, 남은 빛은 전부 미루 쪽에 남아요. 빌린 게 아니에요. 내가 돌려주는 거니까. 이건 거둬 가는 게 아니라, 돌려드림이에요.'],
      ['miru','미루','하지 마. 제발…….'],
      ['seon','세온','나는 해였으니까요. 해를 걸어 주는 사람은 아무도 없었어요. 다들 해에게서 빌려 가기만 했지. …정말 고마웠어요. 잘 있어, 미루. 받은 빛은 전부 돌려줄게.'],
      ['echo','에코','오늘도 걸게요.'],
      ['seon','세온','응. 그거면 돼.'],
      ['echo','에코','(그리고 줄이 끊어졌다. 아무 소리도 나지 않았다. 좁쌀만 한 금빛 하나가 미루의 손바닥에 남고, 나머지는 땅 아래로, 그 너머로 흘러갔다. 미루는 소리 없이 천천히 주먹을 쥐었다. 아주 오랫동안.)']],finish:true}],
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
