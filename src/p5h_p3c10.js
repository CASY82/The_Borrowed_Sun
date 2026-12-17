/* ===== 3부 10장 「죽은 섬들」 (세온으로 진행) ===== */
defTheme('ashisle',{sky:['#000000','#08080a'],far:['#101012','#161618'],shape:'hills',tiles:{top:'#6a6a6a',topLt:'#8a8a8a',body:'#3a3a3a',bodyLt:'#444444',bodyDk:'#202020'},accent:'#c8c8c8',part:{kind:'drift',col:'#9a9a9a',sp:0.04,size:1},lightCol:'rgba(255,210,150,A)'});
defTheme('cradle',{sky:['#000000','#0a0a0e'],far:['#141418','#1a1a20'],shape:'hills',tiles:{top:'#d8d4cc',topLt:'#f4f0e8',body:'#8a8680',bodyLt:'#9a968e',bodyDk:'#5a5650'},accent:'#f0e8d8',lightCol:'rgba(255,210,150,A)'});
defTheme('firstisle',{sky:['#1a0c06','#4a2410'],far:['#2a140a','#3a1c0e'],shape:'spires',tiles:{top:'#8a7a6a',topLt:'#a89886',body:'#4a4038',bodyLt:'#564a40',bodyDk:'#2a241e'},accent:'#ffb070',lightCol:'rgba(255,180,110,A)',sun:'#ff8a4a'});
RAMPS.hollowl={base:'moth',ramp:['#0a0a0e','#8a8680','#f4f0e8']};
defMob('hollowl',{name:'빈 요람의 그늘',lv:49,hp:7600,atk:234,xp:2000,coin:[380,540],vk:'hollowl',bw:22,bh:16,spd:96,fly:true,drops:[['inkvial',0.1],[G14.ring,0.012],[G14.boots,0.012],[G14.hook,0.01]]});
addEntry('p3c9tower',{c:6,r:96,to:'p3c10knot',label:'해를 따라 · 다음 섬',hidden:()=>!chDone('p3c9')});
chapter({id:'p3c10',num:'3부 「공허」 · 10장',title:'죽은 섬들',short:'3부 10장',prev:'p3c9',home:'p3c10end',
  party:st=>[{id:'miru',sc:0.82,glow:'255,170,120'},{id:'ina',sc:0.88}].concat(st.b.knot?[]:[]),
  maps:[
    {id:'p3c10knot',name:'매듭섬',cols:70,rows:20,theme:'ashisle',bright:0.12,safe:true,ground:17,start:{c:4,r:16},portals:[{c:66,r:16,to:'p3c10cradle',label:'다음 섬',need:'center'}]},
    {id:'p3c10cradle',name:'요람섬',cols:120,rows:20,theme:'cradle',bright:0.14,ground:17,start:{c:4,r:16},spawns:[[24,13,'hollowl'],[48,12,'hollowl'],[72,13,'hollowl'],[96,12,'hollowl']],portals:[{c:116,r:16,to:'p3c10pass',label:'다음 섬',need:'seed'}]},
    {id:'p3c10pass',name:'공허 · 란을 지나며',cols:60,rows:18,theme:'void',bright:0.25,safe:true,ground:14,start:{c:30,r:13}},
    {id:'p3c10end',name:'멈춘 해 아래의 섬',cols:80,rows:20,theme:'firstisle',bright:0.55,safe:true,ground:17,props:[[10,'ruin'],[18,'pillar'],[60,'pillar'],[70,'ruin']],start:{c:4,r:16}}],
  beats:[
    {id:'start',when:{map:'p3c10knot'},card:true,fn:()=>{P.cur='seon';},scene:[
      ['seon','세온','(셈틀을 지나 처음 만난 섬에는 바람 소리조차 없다. 산도 톱니도 없는 평평한 회색 땅 위에 사람을 닮은 것들이 수백 개 서 있다. 바깥 원 안에 또 원, 그 안에 다시 원. 서로 손을 잡지도 않고, 모두 한가운데를 향해 나란히 섰다.)'],
      ['seon','세온','(그런데 발밑의 그림자들은 다르다. 해는 그림자를 만들 만큼 가깝지 않은데, 그림자는 지나치게 짙다. 옆사람 그림자와 닿아 있고, 닿은 자리마다 검은 실로 묶여 있다.)'],
      ['miru','미루','(미루가 숨을 멈춘다. 둘을 잇는 빛의 줄이 잠깐 멈춘다.) 매듭장부와 똑같아. 솔타르 사람들은 내가 만든 장부를 그렇게 불러. 빚을 더하지 않고, 누가 누구의 이름을 걸어 줬는지만 이어 놓은 장부야.']],hint:'가장 바깥 원의 사람 앞으로'},
    {id:'knot',when:{map:'p3c10knot',x:[20,28]},scene:[
      ['seon','세온','(가장 바깥쪽 사람 앞에 서니 돌 조각이 아니다. 재가 사람 모양으로 남아 있다. 말만 크게 해도 무너질 듯 가볍다. 얼굴은 지워졌지만, 마지막까지 무언가를 견딘 몸짓만은 남았다.)'],
      ['echo','에코','(이나도 다가오지만, 에코는 다른 그림자에 닿기 직전에 뒤로 물러난다. 이 섬에는 에코가 받아 줄 목소리가 없다. 그런데 죽은 이들의 그림자는 아직 연결돼 있다. 살아 있을 때 한 맹세가 사람들보다 오래 남았다.)'],
      ['goram','고람','(배에 남은 채) 네가 솔타르에서 그랬지. 한 명이 무너지면 모두 무너진다고. 그래서 장부원에서는 연대보증을 가르치지 말라고 했다고.'],
      ['miru','미루','(목소리가 갈라진다.) 한 사람이 버티면 나머지도 버틸 수 있다고도 했어요.'],
      ['goram','고람','여기선 그 한 사람도 못 버텼어.']],hint:'원의 한가운데'},
    {id:'center',when:{map:'p3c10knot',at:{c:40,r:16,label:'원의 한가운데'}},scene:[
      ['seon','세온','(원 한가운데에는 사람 하나가 서 있었을 만큼만 빈자리가 있다. 모든 그림자의 실이 그곳에서 시작한다. 그 사람이 모두의 이름을 걸고, 모두가 그 사람의 이름을 걸었다. 맨 가운데가 먼저 무너졌고, 재조차 남기지 않았다.)'],
      ['seon','세온','(세온은 그 자리를 알아본다. 장부 사이에 놓였을 때 자신이 서 있던 자리다. 작은 두 팔로 미루의 손가락을 잡는다.) 솔타르 장부에는 기둥이 있었어요. 이라 할머니가 자기 저녁빛을 내줬잖아요. …여기에는 이름만 걸려 있어요. 실제로 빛을 내준 사람이 없어요. 서로 이어져 있어도 붙잡을 힘이 없었던 거예요.'],
      ['miru','미루','(오래 말이 없다. 그늘을 만지지 않고 배로 돌아간다.)']],hint:'다음 섬'},
    {id:'cradle',when:{map:'p3c10cradle',x:[10,18]},scene:[
      ['seon','세온','(다음 섬은 온통 흰색이다. 눈이나 뼈가 아니라, 같은 모양의 작은 물건들이 밭이랑처럼 놓여 있다. 가장자리가 둥글게 올라간 빈 요람이다. 수천 개를 세다가 세온은 숫자를 잃는다.)'],
      ['miru','미루','(미루는 내리고 싶어 하지 않았다. 그러나 세온의 마음이 줄을 따라 닿았고, 둘은 함께 내렸다. 요람 머리맡마다 짧은 글이 새겨져 있다. 미루가 레나의 수첩을 꺼내 하나씩 읽는다.) 담보. 이것도 담보. 다음 것도. …아이 이름 뒤에 다 같은 말이 붙어 있어.'],
      ['seon','세온','그럼 아이들은 어디에 있어요?']],hint:'다른 것보다 조금 더 깊은 요람 (섬 안쪽)'},
    {id:'seed',when:{map:'p3c10cradle',at:{c:100,r:16,label:'깊은 요람'}},scene:[
      ['ina','이나','(이나가 조금 깊은 요람에 손을 넣었다 꺼낸다. 손바닥 위에 좁쌀만 한 맑은 유리알 같은 것이 놓여 있다. 빛은 없다.)'],
      ['seon','세온','(안에 아무것도 보이지 않는데도 세온은 그 모양을 알아본다. 에이라의 굴에서 칠번의 가슴 속에 있던 작은 해. 거의 다 타 버린 첫 모형. 이 요람의 것은 오래전에 완전히 꺼져 있다.)'],
      ['goram','고람','(사방의 요람을 둘러본다.) 아이들을 보증으로 건 게 아니라, 아이 안에서 이걸 떼어 낸 거군.'],
      ['seon','세온',['(일곱 등지기는 각자 첫 아이의 혼 한 조각을 떼어 세온을 엮었다. 카논의 대원장에는 \'담보물 제1호: 세온\'이라고 적혔다. 그들이 처음 생각해 낸 방법이 아니었다. 먼저 온 사람들에게서 배운 것이다. 세온이 장부에 없는 이유는, 그를 사람보다 먼저 담보로 만들어 버렸기 때문일지도 모른다.)','마지막으로 남은 것을 담보로 거는 사람들.']],
      ['seon','세온',['(담보는 누군가의 이름을 걸어 주지 않는다. 빚을 거두러 올 때까지 기다릴 뿐이다. 이 작은 해들에게는 밤마다 "오늘도 걸게요"라고 불러 줄 사람이 없었다. 세온이 유리알에 손을 댄다. 온기도 냉기도 없다.)','미루가 없었다면 나도 이랬겠죠.']],
      ['miru','미루','(이나 곁에 무릎을 꿇는다. 공허가 옷 스치는 소리는 먹었지만, 줄의 온기는 먹지 못한다.) 내가 있었잖아. 지금도 있고.'],
      ['miru','미루','(이나가 알을 원래 요람에 조심히 돌려놓는다. 미루는 머리맡의 읽을 수 없는 이름을 수첩에 베낀다.) 언젠가 누군가는 이 글자를 읽고 아이를 불러야 하니까.']],hint:'다음 섬'},
    {id:'ran',when:{map:'p3c10pass',x:[40,50]},scene:[
      ['seon','세온','(란은 지금까지 본 섬 중 가장 크다. 검은 산이 하늘의 절반을 가리고, 강이 흘렀던 자국을 따라 도시가 끝없이 이어진다. 카논보다 큰 길, 솔타르보다 높은 탑, 다리마다 매달린 등. 어느 것도 켜져 있지 않다.)'],
      ['seon','세온',['(란은 녹스에 해를 빌려준 곳이다. 해가 돌아갈 주인이라면 란 위에서 멈춰야 했다. 세온은 어디서 첫 불이 붙을지 기다렸다. 그러나 해는 꺼진 거리 위를 그대로 지나간다. 가장 높은 탑에 잠깐 빛을 얹고, 느려지지도 않는다.)','안 멈춰요.']],
      ['miru','미루','나도 봤어. 해를 놓치면 안 돼.'],
      ['seon','세온','(빛의 줄이 아프다. 미루도 같은 장면을 기다렸다는 걸 세온은 그것으로 안다.) 따라가요.'],
      ['ina','이나','(항구 앞, 란에서 가장 큰 등대. 렌즈는 탑만 하고 에이라의 마지막 등과 같은 모양이다. 아래 돌벽에 큰 계약이 두 줄 새겨져 있다. 이나가 도장의 말을 읽는다.) 빌린 자, 란. 빌려준 자는… 이름이 아니에요. 글자는 있는데 \'처음\'이라고 써 있어요. 빌린 것은 해. 만기는…'],
      ['miru','미루','(배가 항구를 지나쳐 돌벽이 멀어진다.) 마지막 줄은 뭐였어?'],
      ['echo','에코','(이나는 못 봤다는 듯 고개를 젓는다. 하지만 에코는 이나가 눈으로 본 문장을 품었다. 에코가 이나의 목소리로 대답한다.) 없음.'],
      ['seon','세온','(만기가 없었다. 란도 해를 빌린 쪽이었다. 그리고 란에게 빌려준 자는 \'처음\'이었다.)']],go:{map:'p3c10end',c:4,r:16}},
    {id:'end',when:{map:'p3c10end',x:[20,30]},scene:[
      ['seon','세온','(란을 지난 뒤 열흘. 세온은 손가락 세 마디에서 한 마디 반으로 줄었다. 공허가 줄 안의 빛을 조금씩 먹는다. 미루는 더 많은 몸빛을 건네고, 손등의 살구색은 옅어진다. 기억도 새어 나간다. 에코가 들은 말을 돌려주고 미루가 수첩을 읽어 준다. 완전히 돌려받지 못하더라도 잃어버리지는 않는 방법이다.)'],
      ['seon','세온','(그래도 자기 이름만은 잊지 않았다. 미루가 밤마다 불러 줬으니까. 그러다 해가 멈춘다. 검은 땅 위 낮은 자리에 걸려 더 나아가지 않는다. 아래에는 란의 항구보다도 작은 섬이 있다.)']],hint:'섬의 한가운데 · 빈 자리'},
    {id:'first',when:{map:'p3c10end',at:{c:40,r:16,label:'빈 한가운데'}},scene:[
      ['seon','세온','(공허에 나온 뒤 처음으로 땅의 모양이 똑바로 보인다. 무너진 돌벽, 기둥, 바닥에 새긴 길. 가장자리에 작은 돌 제단들이 원을 그리며 서서 모두 중앙을 향한다. 가운데는 넓고 둥글게 비어 있고, 해가 정확히 그 위에 멈췄다.)'],
      ['seon','세온','(몸이 더는 해 쪽으로 기울지 않는다.) 여기예요. 해가 더는 앞으로 가지 않아요.'],
      ['ina','이나','(고람이 노를 내려놓고도 망치는 들지 않는다. 에코도 어느 방향으로도 늘어나지 않고 발끝에 웅크린다. 앞으로 길이 없다는 걸 안 듯이.)'],
      ['miru','미루','(레나가 그린 점과 선. 아르타에서 녹스로, 녹스에서 란으로. 레나가 끝을 찾지 못했던 마지막 선에 미루가 새 점을 찍고, 란 항구에서 읽은 말을 적는다.) 처음.'],
      ['seon','세온','(원을 그린 돌 제단, 비어 있는 한가운데, 멈춘 해. 이곳이 사슬의 끝이었다.)']],finish:true}],
  finish:{xp:100000,coin:28000,items:[['hp3',6],['inkvial',10]],sub:'해가 멈춘 작은 폐허의 섬. 빌려준 자의 이름은 「처음」. 사슬의 끝이었다.',info:'다음: 첫 세계'},
  post(dt){const st=chs('p3c10');if(!st.done&&st.b.start&&['p3c10knot','p3c10cradle','p3c10pass','p3c10end'].includes(M.id)&&P.cur!=='seon')P.cur='seon';if((M.id==='p3c10knot'||M.id==='p3c10pass')&&S.state==='play')for(const k of ['claim','sk1','sk2','sk3','sk4','repay'])pressed[k]=false;},
  things(cam){
    if(M.id==='p3c10knot'){const cx=40*TS-cam.x,cy=17*TS-cam.y;for(let ring=1;ring<=3;ring++){const n=6+ring*4;for(let i=0;i<n;i++){const a=i/n*Math.PI-0.0,x=cx+Math.cos(a)*ring*90*(i%2?1:-1)*0.5+((i%2)?ring*40:-ring*40),X=cx+(i-(n-1)/2)*(ring*14);g.fillStyle='rgba(150,150,150,0.75)';g.fillRect(Math.round(X),Math.round(cy-20-ring),6,20);g.fillRect(Math.round(X+1),Math.round(cy-26-ring),4,5);g.fillStyle='#000';g.fillRect(Math.round(X-4),Math.round(cy-1),14,2);}}}
    if(M.id==='p3c10cradle'){for(let i=0;i<70;i++){const X=(3+i*1.65)*TS-cam.x,Y=17*TS-cam.y;if(X<-10||X>W+10)continue;g.fillStyle='#f4f0e8';g.beginPath();g.ellipse(Math.round(X),Math.round(Y-3),9,5,0,0,Math.PI);g.fill();g.strokeStyle='#bab4aa';g.beginPath();g.ellipse(Math.round(X),Math.round(Y-4),9,4,0,0,7);g.stroke();}}
    if(M.id==='p3c10pass'){boneShip(cam,30*TS-cam.x,14*TS-cam.y,2.4);g.fillStyle='#08080c';g.beginPath();g.ellipse(W*0.3,H*0.45,W*0.4,H*0.3,0,0,7);g.fill();for(let i=0;i<30;i++){g.fillStyle='#1a1a22';g.fillRect(Math.round(W*0.0+i*14),Math.round(H*0.25+h2(i,3)*40),6,30+h2(i,4)*30);}
      g.strokeStyle='rgba(200,200,210,0.3)';g.beginPath();g.arc(W*0.12,H*0.55,30,0,7);g.stroke();g.fillStyle='#ff6a3a';g.beginPath();g.arc(W*0.8,H*0.2,5,0,7);g.fill();}
    if(M.id==='p3c10end'){const X=40*TS-cam.x,Y=17*TS-cam.y;g.strokeStyle='rgba(255,200,140,0.5)';g.beginPath();g.ellipse(Math.round(X),Math.round(Y-2),80,8,0,0,7);g.stroke();for(let i=0;i<9;i++){const a=i/9*6.283,x=X+Math.cos(a)*200;if(Math.abs(Math.sin(a))<0.2)continue;g.fillStyle='#5a4a3a';g.fillRect(Math.round(x-6),Math.round(Y-10),12,10);}
      g.fillStyle='#ff9a5a';g.beginPath();g.arc(Math.round(X),Math.round(4*TS-cam.y),14,0,7);g.fill();}},
  lights(cam){if(M.id==='p3c10end')light(40*TS-cam.x,4*TS-cam.y,240,'rgba(255,170,100,A)');if(['p3c10knot','p3c10cradle','p3c10pass'].includes(M.id))light(P.x+5-cam.x,P.y-cam.y,90,'rgba(255,210,110,A)');}
});
