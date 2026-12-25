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
      ['serafin','세라핀','뿌리가 이어져 있어. 농원에 있던 검은 줄은 땅 아래로도 계속 뻗어 있어. 빚은 다 아래로 흐르거든.'],
      ['lena','레나','……그늘계.']],hint:'떠나기 전, 이라 할머니 곁에'},
    {id:'ira',when:{map:'p2c8room',talk:'ira'},scene:[
      ['ira','이라','어서 가거라. 내 빚은 내가 여기서 기다리마. 어디 도망가지 않는다.'],
      ['miru','미루','금방 올게요.'],
      ['ira','이라','루센을 떠날 때도 그 말을 했다더구나. …됐다. 어서 가.']],hint:'바닥의 구멍 · '+KT.up},
    {id:'down',when:{map:'p2c8room',at:{c:24,r:14,label:'바닥의 구멍'}},go:{map:'p2c8under',c:4,r:15},scene:[
      ['serafin','세라핀','이건 장부에 난 구멍이 아니야. 장부 밑에 원래 있던 틈이야. 그게 지나다니느라 바닥이 얇아진 거고.'],
      ['echo','에코','이쪽.'],
      ['miru','미루','(에코가 손을 대자 구멍이 스르르 넓어졌다.) 집이니까. 집으로 들어가는 문은 집 주인이 여는 법이잖아.']]},
    {id:'under',when:{map:'p2c8under'},scene:[
      ['echo','에코','(결국 여섯이 아래로 내려갔다. 하늘은 새하얗고, 발밑의 땅은 먹을 들이부은 것처럼 검었다. 에코의 윤곽이 선명하게 짙어졌다.)'],
      ['lena','레나','뒤집힌 장부야. 우리가 적어 온 모든 장부의 뒷면. 앞면만 있는 줄 알았는데.'],
      ['miru','미루','여기가 네 집이구나.'],
      ['serafin','세라핀','(검게 물든 손으로 바닥을 짚고) 줄이 지나가. 솔타르에서 내려와서 여기를 지나 계속 내려가. 그게 뿌리야. 아주 깊어.']],hint:'에코를 따라 검은 줄을 걷자 · 칸마다 녹틸이 웅크리고 있다'},
    {id:'nolight',when:{map:'p2c8under',x:[56,66]},scene:[
      ['echo','에코','(이곳에서는 아무도 빛나지 않았다. 문득 에코가 미루를 돌아보았다. 미루와 세온 사이를 잇던 빛줄이 보이지 않았다.)'],
      ['serafin','세라핀','여기서는 빛이 오가지 않아. 줄 수도 없고 받을 수도 없어. 뒷면이니까. 앞면에 적히는 건 전부 누가 누구한테 주고받은 거잖아. 뒷면에는 아무것도 안 적혀.'],
      ['lena','레나','미루, 이름 걸어. 지금.'],
      ['miru','미루','걸고 있어요. 계속 걸고 있었어요. 세온……!'],
      ['bran','브란','구멍으로 돌아가!'],
      ['echo','에코','(에코는 돌아가는 길을 알았다. 너무 멀다는 것도 알았다. 그런데 그것을 말할 말이 없었다. 에코는 태어나서 처음으로 자신이 가진 말들이 원망스러웠다.)']],hint:'미루 곁에서 · '+KT.up},
    {id:'seon',when:{map:'p2c8under',at:{c:84,r:15,label:'미루의 손바닥'}},fn:()=>{chs('p2c8').flags.gone=1;},scene:[
      ['seon','세온','아. 여기가 거기구나. …미루, 손 좀 펴 봐. 잠깐만. 보여 줄 게 있어.'],
      ['miru','미루','싫어요. 말하지 마요. 말하면 더 줄잖아요.'],
      ['seon','세온','알고 있었어. 네가 내 이름을 거는 동안 나도 너를 걸고 있었거든. 네 빛이 다 떨어졌을 때도. 하지 말라고 할까 봐 말 안 했어.'],
      ['miru','미루','……하지 마요.'],
      ['seon','세온','내가 먼저 끊으면, 남은 건 다 네 쪽에 남아. 빌린 게 아니라 돌려받은 거니까. 이건 거두는 게 아니야, 미루. 돌려드림이야.'],
      ['miru','미루','그럼 오빠는요? 넬한테 다녀온다고 했잖아요. 일지에 적어 놨잖아요. 그거 누가 지워요?'],
      ['seon','세온','그건…… 좀 늦는다고 해 줘.'],
      ['seon','세온','나는 담보였으니까. 다들 나를 걸고 빌리기만 했지, 나한테 뭘 걸어 준 사람은 없었어. 고마웠어. 잘 있어, 미루. 받은 빛은 다 돌려줄게.'],
      ['echo','에코','(에코는 태어나서 처음으로 제 목소리로 말했다.) 오늘도 걸게요.'],
      ['seon','세온','응. 그거면 돼.'],
      ['echo','에코','(그리고 줄이 끊어졌다. 아무 소리도 나지 않았다. 좁쌀만 한 금빛 하나가 미루의 손바닥에 남고, 나머지는 땅 아래로, 그 너머로 흘러갔다. 미루는 천천히 주먹을 쥐었다. 아무도 말하지 않았다.)']],finish:true}],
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
