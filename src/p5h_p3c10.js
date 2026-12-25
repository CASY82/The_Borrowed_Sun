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
      ['seon','세온','(다음 섬은 조용했다. 사람 모양을 한 재들이 둥글게 서 있었고, 손과 손이 까만 끈으로 이어져 있었다. 한가운데는 비어 있었다.)']],hint:'가장 바깥 원의 사람 앞으로'},
    {id:'knot',when:{map:'p3c10knot',x:[20,28]},scene:[
      ['miru','미루','매듭장부야. 솔타르에서 쓰는 내 장부랑 똑같아. 누가 누구를 걸었는지만 적어서, 줄이 다 이어져서. …만기는, 모두가 함께 꺼지는 날.'],
      ['goram','고람','한 사람이 무너지면 다 무너진다. …여기서는 아무도 못 버텼군.']],hint:'원의 한가운데'},
    {id:'center',when:{map:'p3c10knot',at:{c:40,r:16,label:'원의 한가운데'}},scene:[
      ['seon','세온','우리한테는 기둥이 있었어요. 이라 할머니요. 진짜로 있는 빛 한 줄이요.'],
      ['seon','세온','여기는 그게 없었던 거예요. 서로를 걸기만 했어요. 정작 빛을 내주는 사람은 아무도 없었어요. 매듭만 남고 빛은 없었던 거예요.'],
      ['miru','미루','다들 가운데를 보고 있네. 누가 서 주기를 기다렸나 봐. 나 말고 누가.']],hint:'다음 섬'},
    {id:'cradle',when:{map:'p3c10cradle',x:[10,18]},scene:[
      ['miru','미루','(요람섬은 온통 희었다. 요람이 수천 개였고, 다 비어 있었다.) \'담보.\' 앞에는 이름 자리야. 만기는…… 아이들이 자라는 날.'],
      ['seon','세온','아이들은 다 어디로 갔어요?']],hint:'다른 것보다 조금 더 깊은 요람 (섬 안쪽)'},
    {id:'seed',when:{map:'p3c10cradle',at:{c:100,r:16,label:'깊은 요람'}},scene:[
      ['ina','이나','(깊은 요람에서 좁쌀만 한 맑은 구슬을 집어 들었다. 꺼진 작은 해였다.)'],
      ['goram','고람','아이들을 걸었구나. …아니군. 아이들한테서 떼어 낸 걸 걸었어.'],
      ['seon','세온','나도 이렇게 됐을 거예요. 미루가 없었으면요.'],
      ['miru','미루','내가 있었잖아.'],
      ['miru','미루','(이나가 작은 해를 요람에 도로 뉘었다. 미루는 머리맡의 글자를 수첩에 옮겨 적었다.) 읽을 줄 아는 사람이 어딘가 있겠지. 그 사람이 불러 주면 되니까.']],hint:'다음 섬'},
    {id:'ran',when:{map:'p3c10pass',x:[40,50]},scene:[
      ['seon','세온','(란은 컸다. 거리마다, 탑마다, 다리마다 등이 서 있었다. 다 꺼져 있었다. 해는 멈추지 않았다.)'],
      ['ina','이나','(항구의 돌벽을 읽으며) \'빌린 자, 란. 빌려준 자…….\' 이름이 아니야. 맨 앞. 맨 먼저……. \'처음\'이라고 돼 있어. \'빌린 것, 해. 만기…….\''],
      ['echo','에코','없음.']],go:{map:'p3c10end',c:4,r:16}},
    {id:'end',when:{map:'p3c10end',x:[20,30]},scene:[
      ['seon','세온','(열흘 동안 세온은 작아졌고, 많은 것을 잊어버렸다. 하나만 남았다. 미루가 날마다 불러 준 이름이었다. 해가 멈췄다.)']],hint:'섬의 한가운데 · 빈 자리'},
    {id:'first',when:{map:'p3c10end',at:{c:40,r:16,label:'빈 한가운데'}},scene:[
      ['seon','세온','여기예요. 더 안 가요. 여기가 끝이에요.'],
      ['miru','미루','(수첩에 두 글자를 적었다. \'처음.\' 천 년도 넘게 이어져 온 빚의 맨 끝이었다.)']],finish:true}],
  finish:{xp:100000,coin:28000,items:[['hp3',6],['inkvial',10]],sub:'해가 멈춘 작은 폐허의 섬. 빌려준 자의 이름은 「처음」. 사슬의 끝이었다.',info:'다음: 첫 세계'},
  post(dt){const st=chs('p3c10');if(!st.done&&st.b.start&&['p3c10knot','p3c10cradle','p3c10pass','p3c10end'].includes(M.id)&&P.cur!=='seon')P.cur='seon';if((M.id==='p3c10knot'||M.id==='p3c10pass')&&S.state==='play')for(const k of ['claim','sk1','sk2','sk3','sk4','repay'])pressed[k]=false;},
  things(cam){
    if(M.id==='p3c10knot'){const cx=40*TS-cam.x,cy=17*TS-cam.y;for(let ring=1;ring<=3;ring++){const n=6+ring*4;for(let i=0;i<n;i++){const a=i/n*Math.PI-0.0,x=cx+Math.cos(a)*ring*90*(i%2?1:-1)*0.5+((i%2)?ring*40:-ring*40),X=cx+(i-(n-1)/2)*(ring*14);StoryArt.person(i,X,cy-ring,26,.65);}}}
    if(M.id==='p3c10cradle'){for(let i=0;i<70;i++){const X=(3+i*1.65)*TS-cam.x,Y=17*TS-cam.y;if(X<-10||X>W+10)continue;g.fillStyle='#f4f0e8';g.beginPath();g.ellipse(Math.round(X),Math.round(Y-3),9,5,0,0,Math.PI);g.fill();g.strokeStyle='#bab4aa';g.beginPath();g.ellipse(Math.round(X),Math.round(Y-4),9,4,0,0,7);g.stroke();}}
    if(M.id==='p3c10pass'){boneShip(cam,30*TS-cam.x,14*TS-cam.y,2.4);StoryArt.city(W*.35,H*.55,W*.88,H*.53,.75);
      g.strokeStyle='rgba(200,200,210,0.3)';g.beginPath();g.arc(W*0.12,H*0.55,30,0,7);g.stroke();g.fillStyle='#ff6a3a';g.beginPath();g.arc(W*0.8,H*0.2,5,0,7);g.fill();}
    if(M.id==='p3c10end'){const X=40*TS-cam.x,Y=17*TS-cam.y;g.strokeStyle='rgba(255,200,140,0.5)';g.beginPath();g.ellipse(Math.round(X),Math.round(Y-2),80,8,0,0,7);g.stroke();for(let i=0;i<9;i++){const a=i/9*6.283,x=X+Math.cos(a)*200;if(Math.abs(Math.sin(a))<0.2)continue;StoryArt.altar(x,Y,14,18);}
      g.fillStyle='#ff9a5a';g.beginPath();g.arc(Math.round(X),Math.round(4*TS-cam.y),14,0,7);g.fill();}},
  lights(cam){if(M.id==='p3c10end')light(40*TS-cam.x,4*TS-cam.y,240,'rgba(255,170,100,A)');if(['p3c10knot','p3c10cradle','p3c10pass'].includes(M.id))light(P.x+5-cam.x,P.y-cam.y,90,'rgba(255,210,110,A)');}
});
