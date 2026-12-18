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
      ['seon','세온','(셈틀 다음 섬은 조용하다. 회색이고 작다. 평평한 땅 위에 사람 모양 수백이 원을 그리며 서 있다. 원 안에 또 원. 손을 잡지도 않고 나란히, 모두 한가운데를 본다.)'],
      ['seon','세온','(해가 멀어서 그림자가 생길 수 없는데도 발끝마다 진한 그림자가 있다. 그림자들이 서로 닿아 있다. 닿은 자리마다 검은 실로 묶은 매듭이 있다.)'],
      ['miru','미루','(얼굴이 잿빛이 된다.) 매듭장부야. 솔타르 사람들이 내 장부를 그렇게 불러. 줄과 줄이 매듭처럼 이어져 있어서. 누가 누구를 걸었는지만 적는 장부.']],hint:'가장 바깥 원의 사람 앞으로'},
    {id:'knot',when:{map:'p3c10knot',x:[20,28]},scene:[
      ['seon','세온','(가까이 가 보니 돌이 아니다. 재다. 사람 모양대로 남은 재. 소리만 내도 무너질 것 같다. 얼굴은 없는데 알 수 있다. 무언가를 버티고 있었다. 끝까지.)'],
      ['echo','에코','(이나의 그림자, 에코가 재의 그림자들 옆에 길게 누웠다가 물러난다. 그림자들 안에는 목소리도 없다. 그런데 다 이어져 있다. 다 같이.)'],
      ['goram','고람','(배 위에서, 내리지 않고) 한 사람이 무너지면 모두가 무너진다. 장부원에서는 그걸 가르치지 말라고 배운다고 했지.'],
      ['miru','미루','(목소리가 갈라진다.) 한 사람이 버티면 모두가 버틴다고도 했어요.'],
      ['goram','고람','그런데 여기선 아무도 버티지 못했어.']],hint:'원의 한가운데'},
    {id:'center',when:{map:'p3c10knot',at:{c:40,r:16,label:'원의 한가운데'}},scene:[
      ['seon','세온','(원 한가운데는 비어 있다. 사람 하나가 서 있을 만한 자리. 모든 그림자의 실이 거기서 시작된다. 누군가 서 있었다. 모두가 그 사람을 걸고, 그 사람은 모두를 걸었다. 그리고 그 사람이 먼저 무너졌다. 재도 남기지 않고.)'],
      ['seon','세온','(작은 팔로 미루의 손가락을 잡는다.) 우리 장부에는 기둥이 있었어요. 이라 할머니. 저녁빛. 있는 빛 한 줄. 여긴 없었어요. 다 걸기만 했어요. 아무도 내주지 않고. 매듭만 있고 빛은 없었어요.'],
      ['miru','미루','(오래 대답하지 않다가, 돌아보지 않고 배로 돌아간다.)']],hint:'다음 섬'},
    {id:'cradle',when:{map:'p3c10cradle',x:[10,18]},scene:[
      ['seon','세온','(다음은 하얀 섬이다. 눈도 뼈도 아니다. 똑같은 모양의 작은 것들이 밭이랑처럼 섬을 덮고 있다. 작고 우묵하고, 가장자리가 둥글게 올라갔다. 요람이다. 수천 개. 모두 비어 있다.)'],
      ['miru','미루','(미루는 내리지 않으려 했다. 줄도 멈추려 했다. 그런데 세온이 내리고 싶어 했다. 미루는 그걸 줄로 느끼고 내렸다. 요람마다 머리맡에 도장의 말이 있다.) 담보. …담보. …담보. 다 그래. 이름이 있고, 그 뒤에 담보.'],
      ['seon','세온','아이들은 어디 갔어요?']],hint:'다른 것보다 조금 더 깊은 요람 (섬 안쪽)'},
    {id:'seed',when:{map:'p3c10cradle',at:{c:100,r:16,label:'깊은 요람'}},scene:[
      ['ina','이나','(요람 안에 손을 넣었다 꺼낸다. 좁쌀만 한, 둥글고 맑은 것이 있다. 안에는 아주 희미하게, 아무것도 없다.)'],
      ['seon','세온','(아무것도 없는데 세온은 안다. 칠번의 가슴 속에서 거의 다 타 버렸던 작은 해. 그것과 같은 모양이다. 다만 이건 오래전에 완전히 꺼졌다. 작은 해였다. 세온 같은.)'],
      ['goram','고람','아이들을 걸었구나. 아니. 아이들에게서 떼어 낸 것을.'],
      ['seon','세온',['(일곱 등지기는 각자의 첫 아이에게서 혼을 한 조각씩 떼어 하나로 엮었다. 그게 담보물 제1호, 세온이다. 그 방법은 일곱이 처음 생각해 낸 게 아니었다. 여기서 배운 것이었다.)','가진 게 아무것도 없을 때 걸 수 있는 마지막 것. …아이.']],
      ['seon','세온',['담보는 걸리는 거지, 걸어 주는 게 아니야. 이 작은 해들한테는 이름을 불러 주는 사람이 없었어. 매일 밤, 등대에서, "오늘도 걸게요" 하고.','…나도 이랬을 거예요. 미루가 없었으면.']],
      ['miru','미루','(뒤에서 무릎을 꿇는다. 공허는 그 소리를 먹는다. 그런데 줄은 먹지 못한다. 줄이 더 따뜻해진다.) 내가 있었잖아.'],
      ['miru','미루','(이나가 맑은 것을 아주 조심스럽게 요람에 다시 넣는다. 미루는 머리맡의 읽을 수 없는 이름을 모양이라도 수첩에 베낀다.) 누군가는 불러 줘야 하니까.']],hint:'다음 섬'},
    {id:'ran',when:{map:'p3c10pass',x:[40,50]},scene:[
      ['seon','세온','(란이 보인다. 섬이 하늘을 반쯤 가릴 만큼 크다. 산과 강이 흘렀던 자리, 카논보다 크고 솔타르보다 높은 도시. 거리마다, 탑마다, 다리마다 등이 너무 많다. 모두 꺼져 있다.)'],
      ['seon','세온',['(해가 란 위를 지나간다. 해를 빌려준 주인의 하늘이다.)','멈출 줄 알았어요. 란의 등들을 다시 켤 줄 알았어요. 보고 싶었어요. …그런데 해는 멈추지 않았어요. 느려지지도 않았어요. 가장 높은 탑 꼭대기에 아주 잠깐 빛을 내리고 그냥 지나갔어요.']],
      ['miru','미루','나도 봤어.'],
      ['seon','세온','따라가야 해요. 멈추면 놓쳐요.'],
      ['ina','이나','(항구에서 가장 큰 등의 렌즈는 탑 하나만 하다. 에이라의 마지막 등과 같은 모양을 크게 만든 것이다. 오래전에 꺼졌다. 그 아래 돌벽에 두 줄이 새겨져 있다. 미루가 읽는다.) 빌린 자: 란. 빌려준 자: …아무것도. 적혀 있는데, 그게 이름이 아니야.'],
      ['miru','미루','만기는? 뭐였어?'],
      ['echo','에코','(이나가 입은 움직이지 않고 눈으로만 읽은 것을, 에코가 이나의 목소리로 말한다.) 없음.'],
      ['seon','세온','(란도 빌렸다. 그리고 란에게 빌려준 자의 이름은, 처음이었다.)']],go:{map:'p3c10end',c:4,r:16}},
    {id:'end',when:{map:'p3c10end',x:[20,30]},scene:[
      ['seon','세온','(열흘이 지났다. 세온은 손가락 두 마디에서 한 마디 반으로 줄었다. 공허가 줄에서도 조금씩 먹어 간다. 미루는 더 많이 준다. 손등의 살구빛이 옅어진다. 세온은 여러 가지를 잊었다. 에코가 돌려주고, 수첩이 돌려준다.)'],
      ['seon','세온','(잊지 않은 것도 있다. 이름. 미루가 매일 불러 주는 이름. 그리고 해가 멈췄다. 열흘 동안 한 번도 가까워지지 않던 해가 가깝다. 크지는 않은데 멈춰 있다. 그 아래에 란의 항구 하나만 한 섬이 있다. 공허에 나온 뒤 처음 보는, 해가 멈춘 곳이다.)']],hint:'섬의 한가운데 · 빈 자리'},
    {id:'first',when:{map:'p3c10end',at:{c:40,r:16,label:'빈 한가운데'}},scene:[
      ['seon','세온','(폐허다. 무너진 벽, 기둥, 바닥에 새긴 길. 섬 가장자리를 따라 작은 돌 단들이 둘러서 있다. 몇 개인지 알 수 없다. 모두 한가운데를 본다. 매듭섬의 재 사람들처럼. 한가운데는 둥글고 넓게 비어 있다. 해가 그 위에 멈춰 있다.)'],
      ['seon','세온','(이제 해를 향해 기울지 않는다. 있어야 할 곳에 있는 것처럼.) 여기예요. 해가 여기서 더 안 가요.'],
      ['ina','이나','(에코가 처음으로 어느 쪽으로도 기울지 않는다. 더 갈 데가 없다는 듯 발끝에 웅크린다.)'],
      ['miru','미루','(레나가 그려 준 점과 선. 아르타가 녹스에게, 녹스가 란에게, 란이 어느 섬에게. 레나가 더 그리지 못했던 그 선의 끝에 붓으로 점을 하나 찍는다. 그리고 그 옆에 적는다.) 처음.'],
      ['seon','세온','(멈춘 해 아래의 작은 폐허, 둘러선 단들, 비어 있는 한가운데. 빌리고 빌려준 사슬의 끝이었다.)']],finish:true}],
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
