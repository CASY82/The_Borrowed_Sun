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
      ['echo','에코','(에코는 언제나 이나의 발끝에 붙어 있다. 공허에는 제대로 된 등불이 없다. 먼 해와 미루 손바닥의 세온이 내는 빛뿐이라, 에코의 그림자는 늘 빛 반대편, 배의 고물 쪽으로 길게 뻗는다.)'],
      ['echo','에코','(사람들은 뭔가를 잊고 나서야 눈치챈다. 에코는 잊는 순간을 본다. 검은 기운이 뱃전으로 기어올라 젖은 천에 물이 스미듯 머리에서부터 번지고, 기억 하나를 품고 다시 바다로 내려간다. 에코는 그걸 막을 힘이 없다. 하지만 공허는 목소리를 먹지 못한다. 에코 안에는 가져갈 어린 시절이 없어서, 공허는 매번 빈손으로 돌아간다.)'],
      ['goram','고람','(고람이 노를 든 채 멈춰 섰다. 조금 전까지 왜 그걸 붙잡고 있었는지 잊은 눈이다. 이런 작은 망각은 하루에도 몇 차례씩 찾아온다.)'],
      ['echo','에코','(에코가 전에 들었던 고람의 목소리를 꺼낸다.) 고르딘 사람은 손에 뭐라도 쥐고 있어야 해.'],
      ['goram','고람','(눈을 깜박이고 노를 다시 꽉 잡는다. 이나의 발치에 고개를 끄덕인다. 말보다 익숙한 고르딘식 인사다.)'],
      ['echo','에코','(에코가 돌려줄 수 없는 것도 있다. 한 번도 본 적 없는 고람의 할머니 얼굴, 이나 어머니의 손. 에코는 주인의 첫 기억을 알 수 없는 빚이다. 그런 이야기는 레나가 적은 수첩에서 찾는다. 미루가 소리 내어 읽으면 에코가 그 목소리를 간직한다. 그래도 얼굴까지 돌아오지는 않는다.)'],
      ['seon','세온','에코, 제 목소리로 했던 말 하나만 들려줄래요?'],
      ['echo','에코','(에코가 세온이 흩어지기 직전, 하얀 하늘 아래에서 했던 말을 고른다.) 고마웠어요.'],
      ['seon','세온','(한참 침묵하다 웃는다. 에코는 처음 듣는 그 웃음도 새롭게 품는다.)']],hint:'소리가 들린다 · 이물 쪽으로'},
    {id:'tick',when:{map:'p3c9sea',x:[46,56]},scene:[
      ['echo','에코','(배 밖에서 같은 소리가 계속 들린다. 공허에서는 소리가 흔적 없이 사라지는데, 이 소리는 사라지기 전에 다음 소리가 이어진다.) …딸깍. 딸깍.'],
      ['goram','고람','톱니 소리야. 고르딘의 깊은 갱에서 물을 퍼 올리는 기계가 이런 소리를 냈어. 이건 훨씬 크지만.'],
      ['echo','에코','(해와 배 사이에 딸깍거리는 섬이 놓여 있다. 비탈에는 수천 개의 크고 작은 둥근 이가 맞물려 아주 느리게 돈다. 아무도 손대지 않았는데 산 전체가 돌아간다.)'],
      ['goram','고람','(망치를 쥔 채) 섬 하나가 통째로 기계야.'],
      ['miru','미루','(레나가 베낀 뼈배의 기록을 꺼낸다. 빌린 섬 이름 옆에 도장의 언어로 옮긴 뜻이 적혀 있다.) 셈틀. 숫자를 세는 기계라는 뜻이야. …빌린 건 해, 빌려준 사람은 란. 등불이 꺼지는 날 갚기로 했어.'],
      ['echo','에코','(섬 어디에도 등불이나 해는 없다. 갚을 날짜는 오래전에 지났다. 그런데 바퀴는 아직도 돈다.)'],
      ['goram','고람','(노를 내려놓고 망치를 든다.) 내려가 보자. 기계가 멈추지 않고 돌고 있다면 뭔가 계속 세는 거야. 어디로 보내는지도 알 거고.'],
      ['seon','세온','해가 기다려 주진 않아요. 하지만 저 섬 옆을 지나며 조금 느려져요. 안 보여요?']],go:{map:'p3c9shore',c:4,r:18},hint:'톱니 사이로 난 길 · 산의 한가운데로'},
    {id:'shore',when:{map:'p3c9shore',x:[14,24]},scene:[
      ['echo','에코','(배가 닿은 땅은 쇠다. 고람이 망치로 두 번 두드려도 공허가 울림을 먹어 버린다. 딸깍 소리만 남는다. 세온은 미루 손바닥에 앉아 함께 내린다. 빛줄기가 끊기면 안 되니까. 맞물린 톱니 사이로 오래 닳은 길이 산 속으로 이어진다.)']]},
    {id:'hollow',when:{map:'p3c9tower'},scene:[
      ['echo','에코','(중심으로 들어갈수록 소리가 커진다. 수천 사람이 같은 말을 너무 오래 반복해서 뜻이 닳아 없어진 소리. 에코는 처음에 그걸 남은 것을 세는 말이라고 생각한다.) …하나.'],
      ['miru','미루','(산 한가운데는 거대한 빈 공간이다. 벽을 따라 바닥에서 천장까지 톱니가 돌고, 바퀴마다 글자와 숫자가 줄지어 새겨져 있다. 섬 전체가 장부다.)'],
      ['goram','고람','(바퀴 사이마다 사람의 뼈가 매달려 있다. 쇠사슬이 톱니에 이어졌고, 아직 가느다란 쇠붓을 쥔 손도 있다. 섬의 서기들이다.) 매듭이 안쪽을 향해 있어. 다른 사람이 묶은 게 아니야. 스스로 몸을 묶었어.'],
      ['ina','이나','왜 그랬을까요?'],
      ['miru','미루','(세 해 동안 상회 장부를 쓴 미루는 숫자가 이어지는 방식을 읽는다.) 돌 때마다 뒤에 숫자를 더하고 있어. 빚에 이자를 붙이고, 그 이자에도 또 이자를 붙여. 솔타르의 겹빚처럼. 아무도 갚지 못하니까 아직 갚는 중이라는 숫자만 자라.'],
      ['echo','에코',['(그들은 등불이 꺼진 뒤에도 언젠가는 갚을 수 있다는 말을 남기고 싶었을 것이다. 멈추면 언젠가라는 시간도 끝날 테니까.)','녹틸은 빛을 거두기라도 하지. 이 기계는 아무것도 거두지 않고 셈만 해. 그게 더 무서워.']],
      ['goram','고람','한 바퀴에 쇠막대를 끼우면 전체가 멈춰. 하지만 이 사람들은 스스로 매듭을 묶었어. 내가 멋대로 그 선택을 풀 수는 없어.'],
      ['seon','세온','저 위에 하나만 돌지 않아요. 보이죠?']],hint:'톱니를 밟고 꼭대기까지 오르자 (가운데 사슬 ↑)'},
    {id:'top',when:{map:'p3c9tower',at:{c:20,r:5,label:'돌지 않는 바퀴'}},fn:()=>{chs('p3c9').flags.needle=1;},scene:[
      ['echo','에코','(고람이 움직이는 톱니를 한 칸씩 밟고 올라간다. 꼭대기에 톱니가 하나뿐인 작은 바퀴가 있다. 다른 바퀴들이 돌 때에도 제자리에 멈춰 있고, 톱니 끝은 산 너머 공허를 가리킨다.)'],
      ['goram','고람','여기에 글자가 있어! (손끝으로 더듬어 기억한 뒤 내려와, 쇠 바닥 위에 손가락으로 두 번 그린다.)'],
      ['miru','미루','(고람이 그린 모양을 수첩에 옮겨 레나의 기록과 란의 도장 글씨에 맞춰 본다.) 남은 것은 빌려준 사람에게 보낸다. …마지막 줄은 이것뿐이야.'],
      ['ina','이나','남은 게 뭐가 있어요? 해도 사람도 없는데.'],
      ['miru','미루','갚지 못한 숫자는 남아. 해를 돌려줄 수 없으니까 바퀴가 돌 때마다 숫자를 보내고 있어. 우리는 아직 갚는 중이라고 알리면서.'],
      ['echo','에코','(에코는 딸깍 소리의 뜻을 잘못 들었다. 하나가 아니었다. 수천의 서기가 되풀이한 단어가 기계 소리 안에 닳아 남은 것이다.) 아직. 아직. 아직.'],
      ['seon','세온','(멈춘 톱니가 가리킨 곳을 보고, 멀어지는 해를 본다. 얼굴이 하얗게 굳는다.) 해가 가는 방향이랑 같아요.'],
      ['goram','고람','(고르딘 사람은 보통 뛰지 않는다. 고람이 배로 뛰어가 고물에 묶인 에이라의 뼈 나침반을 갑판 위에 내려놓는다. 바늘이 딸깍 소리에 맞춰 한 칸씩 돌다가, 마침내 멈춘다.)'],
      ['echo','에코','(뼈 바늘과 셈틀의 마지막 톱니, 멀어지는 붉은 해. 셋이 똑같은 쪽을 가리킨다. 빛을 빌려준 사람이 있는 쪽이다.)']],finish:true}],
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
