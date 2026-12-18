/* ===== 3부 9장 「이름을 먹는 바다」 — 셈틀 (세온으로 진행) ===== */
defTheme('semtl',{sky:['#000000','#06060a'],far:['#0a0a0e','#121218'],shape:'spires',tiles:{top:'#5a5a62',topLt:'#8a8a94',body:'#2a2a30',bodyLt:'#34343c',bodyDk:'#141418'},accent:'#c8b890',part:{kind:'drift',col:'#8a8a94',sp:0.03,size:1},lightCol:'rgba(255,210,150,A)'});
RAMPS.cogn={base:'norm',ramp:['#0e0e12','#5a5a64','#c8c8d4']};RAMPS.tallyw={base:'moth',ramp:['#0a0a0e','#6a6a76','#e0d8c0']};
const G14=gearSet(14,46,['톱니 갈고리','셈틀 쇠사슬','쇠붓 모자','태엽 외투','톱니 장화','아직 반지'],['#d8d8e0','#7a7a86','#2a2a32']);
defMob('cogn',{name:'톱니에 끼인 녹틸',lv:47,hp:8200,atk:226,xp:1900,coin:[360,520],vk:'cogn',s:1.4,spd:42,drops:[['heatst',0.4],[G14.coat,0.012],[G14.hat,0.012],[G14.chain,0.008]]});
defMob('tallyw',{name:'셈의 잔향',lv:47,hp:6800,atk:220,xp:1850,coin:[350,510],vk:'tallyw',bw:22,bh:16,spd:100,fly:true,drops:[['inkvial',0.1],[G14.ring,0.012],[G14.boots,0.012],[G14.hook,0.008]]});
addEntry('p3c8void',{c:50,r:13,to:'p3c9sea',label:'이름을 부르며 · 계속',hidden:()=>!chDone('p3c8')});
const C9G=[];for(let i=0;i<14;i++){const r=96-i*6,L=i%2?[6,18]:[22,34];C9G.push([L[0],L[1],r]);}C9G.push([12,28,6]);
chapter({id:'p3c9',num:'3부 「공허」 · 9장',title:'이름을 먹는 바다',short:'3부 9장',prev:'p3c8',home:'p3c9shore',
  party:st=>[{id:'miru',sc:0.82,glow:'255,190,140'},{id:'goram',sc:1.25,stone:true},{id:'ina',sc:0.88}],
  maps:[
    {id:'p3c9sea',name:'공허 · 딸깍 소리',cols:60,rows:18,theme:'void',bright:0.25,safe:true,ground:14,start:{c:10,r:13}},
    {id:'p3c9shore',name:'셈틀 · 쇠의 땅',cols:120,rows:22,theme:'semtl',bright:0.12,ground:19,solids:[[30,16,40,18],[70,15,82,18]],plats:[[48,62,14],[90,104,13]],climbs:[[52,14,18],[94,13,18]],start:{c:4,r:18},
      spawns:[[24,18,'cogn'],[44,15,'tallyw'],[56,13,'cogn'],[76,14,'cogn'],[98,12,'tallyw'],[110,18,'cogn']],portals:[{c:116,r:18,to:'p3c9tower',label:'산의 한가운데로'}]},
    {id:'p3c9tower',name:'셈틀 · 산 하나만 한 장부',cols:40,rows:100,theme:'semtl',bright:0.16,ground:97,plats:C9G,climbs:[[20,6,96]],start:{c:4,r:96},
      spawns:C9G.slice(1,13).map(([a,b,r],i)=>[a+4,r-1,i%3?'cogn':'tallyw'])}],
  beats:[
    {id:'start',when:{map:'p3c9sea'},card:true,fn:()=>{P.cur='seon';},scene:[
      ['echo','에코','(에코의 자리는 이나의 발끝, 불빛의 반대편이다. 공허에서 빛이라곤 먼 해와 세온뿐이라, 에코는 늘 세온의 반대쪽, 배의 고물 쪽으로 길게 누워 있다.)'],
      ['echo','에코','(공허는 먹는다. 사람들은 잃은 다음에야 안다. 에코는 잃는 동안 본다. 검은 것이 배 위로 올라와 물이 천에 스미듯 머리에서부터 번지고, 무언가를 가지고 내려간다. 막을 수 없다. 그런데 공허는 목소리를 먹지 못한다. 에코 안에는 가져갈 기억이 없다. 검은 것은 에코를 빈손으로 지나간다.)'],
      ['goram','고람','(노를 쥔 채 멈춰 있다. 눈이 비었다. 공허가 무언가를 먹어 갔다. 자기가 왜 노를 쥐고 있는지를 잊었다.)'],
      ['echo','에코','(예전에 고람에게서 들었던 목소리로 말한다.) 고르딘 사람은 손에 뭐라도 쥐고 있어야 해.'],
      ['goram','고람','(눈을 깜박이고 노를 다시 꽉 쥔다. 이나의 발끝을 내려다보고 고개를 한 번 끄덕인다. 고르딘 사람의 고마움은 그런 모양이다.)'],
      ['echo','에코','(에코도 돌려줄 수 없는 게 있다. 고람 할머니의 얼굴, 이나 엄마의 손. 에코는 주인의 처음을 모르는 빚이라서, 들은 적 없는 건 돌려주지 못한다. 그런 건 레나의 수첩이 돌려준다. 미루가 소리 내 읽으면 글자가 목소리가 되고, 에코는 그 목소리를 품는다.)'],
      ['seon','세온','에코, 나 기억나는 것 하나만 말해 줘요. 에코가 가진 것 중에서. 내 목소리로.'],
      ['echo','에코','(그늘계의 하얀 하늘 아래, 세온이 흩어지기 직전에 했던 말을 세온의 목소리로 돌려준다.) 고마웠어요.'],
      ['seon','세온','(오래 아무 말도 하지 않다가 웃는다. 에코는 그 웃음을 새로 품는다.)']],hint:'소리가 들린다 · 이물 쪽으로'},
    {id:'tick',when:{map:'p3c9sea',x:[46,56]},scene:[
      ['echo','에코','(공허에서 처음으로 사라지지 않는 소리가 들린다. 한 소리가 사라지기 전에 다음 소리가 온다. 똑같은 간격으로.) …딸깍. 딸깍.'],
      ['goram','고람','톱니바퀴야. 맞물린 두 톱니가 한 칸씩 넘어가는 소리. 고르딘의 깊은 갱에서 물을 퍼 올리는 기계가 그랬어. 그런데 이건 훨씬 커.'],
      ['echo','에코','(해와 배 사이에 섬이 하나 있다. 비탈이 들쭉날쭉하다. 크고 작은 둥근 것 수천 개가 맞물려 쌓였고, 아무도 돌리지 않는데 아주 천천히 돈다. 톱니바퀴다. 섬 전체가 기계다.)'],
      ['goram','고람','태엽이야. 섬 하나가 통째로 태엽이야.'],
      ['miru','미루','(레나가 베껴 준 장을 꺼낸다. 뼈배 만의 첫 번째 배에서, 읽을 수 없던 빌린 자의 이름을 도장의 말로 옮겨 둔 것이다.) 셈틀. 셈을 하는 틀. 빌린 것은 해. 빌려준 자는 란. 만기는 등이 꺼지는 날.'],
      ['echo','에코','(섬 위 어디에도 해도 등도 없다. 만기는 이미 왔다. 아주 오래전에. 그런데도 섬은 돌고 있다.)'],
      ['goram','고람','(처음으로 노를 내려놓고 망치를 든다.) 내리자. 기계는 자기가 어디로 가는지 알아. 멈추지 않고 도는 기계는 더더욱.'],
      ['seon','세온','해는 기다려 주지 않아요. 그런데 여기서는 해가 속도를 줄여요. 보여요? 딸깍하는 소리가 해를 세고 있는 것처럼.']],go:{map:'p3c9shore',c:4,r:18},hint:'톱니 사이로 난 길 · 산의 한가운데로'},
    {id:'shore',when:{map:'p3c9shore',x:[14,24]},scene:[
      ['echo','에코','(쇠로 된 땅이다. 고람이 망치로 두 번 두드려도 쇠는 울지 않는다. 딸깍 소리만 남는다. 미루는 세온을 배에 두지 않았다. 줄이 끊기면 안 되니까. 톱니바퀴 사이로, 수많은 발에 닳은 길이 안쪽으로 나 있다.)']]},
    {id:'hollow',when:{map:'p3c9tower'},scene:[
      ['echo','에코','(딸깍 소리가 거의 목소리처럼 커진다. 수천 명이 한 단어를 아주 오래 되뇌어서, 단어가 닳고 닳아 소리만 남은 것 같다. 에코는 그게 남은 것을 세는 말이라고 생각한다.) …하나.'],
      ['miru','미루','(산 한가운데가 넓고 높게 비어 있다. 벽을 따라 아래부터 위까지 크고 작은 톱니바퀴가 돌고, 바퀴마다 글자가 있다. 앞은 길고 뒤는 짧은 줄들. 산 하나만 한 장부다.)'],
      ['goram','고람','(톱니바퀴 사이 벽에 붙은 것들이 기계의 일부인 줄 알았다. 아니다. 쇠사슬에 묶인 채 남은 서기들의 유해다. 아직 가느다란 쇠붓을 쥔 것도 있다. 매듭을 본다.) 스스로 묶었어. 매듭이 안쪽에 있어.'],
      ['ina','이나','왜요?'],
      ['miru','미루','(살구등 상회의 장부를 세 해 동안 쓴 미루는 숫자의 모양을 읽는다.) 더하고 있어. 바퀴가 한 칸 돌 때마다 숫자 뒤에 숫자가 붙어. 덧빛 위에 덧빛. 겹빚처럼. …그래서 멈추지 못하는 거야. 갚으면 줄이 줄어들어야 하는데, 이건 늘기만 해.'],
      ['echo','에코',['(셈을 멈추면 "언젠가 갚는다"는 말도 없어진다. "갚는 중"이라는 말도.)','그래서 섬을 통째로 셈으로 만들고, 멈추지 않게 자기를 묶은 거야. 녹틸은 거두기라도 하지. 저 셈은 거두지도 않아. 셈만 해. 끝없이.']],
      ['goram','고람','멈출 수는 있어. 바퀴 하나에 쇠를 끼우면 돼. 그런데 저들은 멈추지 않으려고 자기를 묶었어. 묶인 사람의 매듭을 내가 풀 수는 없어.'],
      ['seon','세온','저기요. 제일 위에. 돌지 않는 게 있어요.']],hint:'톱니를 밟고 꼭대기까지 오르자 (가운데 사슬 ↑)'},
    {id:'top',when:{map:'p3c9tower',at:{c:20,r:5,label:'돌지 않는 바퀴'}},fn:()=>{chs('p3c9').flags.needle=1;},scene:[
      ['echo','에코','(가장 높은 곳에 톱니가 하나뿐인 작은 바퀴가 있다. 다른 바퀴가 모두 돌 때도 그 바퀴만 돌지 않는다. 그 하나뿐인 톱니가 산꼭대기 너머, 공허 쪽을 가리킨다.)'],
      ['goram','고람','글자가 있어. (손가락으로 더듬어, 미루가 볼 수 있게 쇠 바닥에 두 번 그린다.)'],
      ['miru','미루','(이나는 레나만큼 빨리 읽지 못한다. 그래도 읽는다.) 남은 것은… 빌려준 자에게 보낸다. 그게 다예요. 마지막 줄.'],
      ['ina','이나','남은 게 없는데요. 해도 없고 사람도 없는데.'],
      ['miru','미루','셈이 남았잖아. 떠난 해 대신에. 셈을 보내고 있는 거야. 여기서 저쪽으로, 딸깍 소리로. 우리는 아직 갚는 중이다. 우리는 아직 갚는 중이다.'],
      ['echo','에코','(에코가 틀렸다. 그건 남은 걸 세는 말이 아니었다. 서기들이 묶인 채 천 년 동안 되뇐 말은 이것이었다.) 아직. 아직. 아직.'],
      ['seon','세온','(톱니가 가리키는 쪽을 보고, 해를 본다. 얼굴이 하얗게 굳는다.) 같아요. 해가 가는 쪽이랑.'],
      ['goram','고람','(고르딘 사람은 뛰지 않는다. 그런데 뛴다. 배의 고물에 묶어 둔 둥근 뼈 나침반을 갑판 위에 내려놓는다. 뼈 바늘이 딸깍 소리에 맞춰 한 칸씩 돌다가 멈춘다.)'],
      ['echo','에코','(뼈 나침반의 바늘, 셈틀의 마지막 톱니, 멀어지는 붉은 해. 셋이 같은 쪽을 가리키고 있었다. 빌려준 자가 있는 쪽을.)']],finish:true}],
  finish:{xp:95000,coin:26000,items:[['hp3',6],['inkvial',10]],sub:'뼈 바늘, 셈틀의 톱니, 멀어지는 해. 셋이 빌려준 자의 쪽을 가리켰다.',info:'다음: 죽은 섬들'},
  post(dt){const st=chs('p3c9');if(!st.done&&st.b.start&&['p3c9sea','p3c9shore','p3c9tower'].includes(M.id)&&P.cur!=='seon')P.cur='seon';if(M.id==='p3c9sea'&&S.state==='play')for(const k of ['claim','sk1','sk2','sk3','sk4','repay'])pressed[k]=false;},
  hud(){if(M.id==='p3c9shore'||M.id==='p3c9tower'){const k=Math.floor(S.time*1.2)%2;if(k)otxt('딸깍',900,40,14,'#c8c8d4','#000','center','800');}},
  things(cam){if(M.id==='p3c9sea'){boneShip(cam,30*TS-cam.x,14*TS-cam.y,2.4);if(chs('p3c9').b.tick||true){const X=W*0.85,Y=H*0.4;for(let i=0;i<6;i++){g.strokeStyle='rgba(140,140,150,0.6)';g.beginPath();g.arc(Math.round(X+Math.cos(i)*30),Math.round(Y+Math.sin(i*1.3)*20),10+i*2,S.time*0.2+i,S.time*0.2+i+5);g.stroke();}}g.fillStyle='#ff6a3a';g.beginPath();g.arc(W*0.95,H*0.25,4,0,7);g.fill();}
    if(M.id==='p3c9shore'||M.id==='p3c9tower'){const step=Math.floor(S.time*1.2);for(let i=0;i<14;i++){const cx=(h2(i,1)*M.cols)*TS-cam.x,cy=(h2(i,2)*(M.rows-4))*TS-cam.y,rr=16+h2(i,3)*30;if(cx<-60||cx>W+60||cy<-60||cy>H+60)continue;g.strokeStyle='rgba(120,120,130,0.55)';g.lineWidth=3;g.beginPath();g.arc(Math.round(cx),Math.round(cy),Math.round(rr),0,7);g.stroke();g.lineWidth=1;
        for(let t=0;t<8;t++){const a=t/8*6.283+(step*(i%2?1:-1))*0.785/2;g.fillStyle='rgba(120,120,130,0.6)';g.fillRect(Math.round(cx+Math.cos(a)*rr-2),Math.round(cy+Math.sin(a)*rr-2),4,4);}}
      if(M.id==='p3c9tower'){for(let i=0;i<10;i++){const X=(i%2?2:37)*TS-cam.x,Y=(90-i*9)*TS-cam.y;if(Y<-30||Y>H+30)continue;g.fillStyle='rgba(220,210,190,0.35)';g.fillRect(Math.round(X),Math.round(Y-10),6,10);g.fillStyle='rgba(120,120,130,0.6)';g.fillRect(Math.round(X+3),Math.round(Y-20),1,10);}
        const X=20*TS+8-cam.x,Y=4*TS-cam.y;g.strokeStyle='#c8b890';g.lineWidth=3;g.beginPath();g.arc(Math.round(X),Math.round(Y),10,0,7);g.stroke();g.lineWidth=1;g.fillStyle='#c8b890';g.fillRect(Math.round(X+8),Math.round(Y-2),10,4);}}},
  lights(cam){if(M.id==='p3c9shore'||M.id==='p3c9tower'||M.id==='p3c9sea')light(P.x+5-cam.x,P.y-cam.y,90,'rgba(255,210,110,A)');}
});
