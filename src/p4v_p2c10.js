/* ===== 2부 10장 「녹스」 (세온으로 진행) ===== */
defTheme('nox',{sky:['#7a7a7e','#a8a6a0'],far:['#8a8884','#96948e'],shape:'hills',tiles:{top:'#b8b2a4',topLt:'#d0cabc',body:'#8a8478',bodyLt:'#968f82',bodyDk:'#6a645a'},accent:'#ffcf8a',part:{kind:'drift',col:'#f0e8d8',sp:0.05,size:1},lightCol:'rgba(255,210,150,A)',sun:'#e88a5a'});
defLook('aurg',{hs:'bart',hair:['#c8c8c4','#a8a8a4','#7a7a76'],coat:['#9a9a96','#7a7a76','#4e4e4a'],scarf:['#b0b0aa','#8e8e88','#5e5e58'],skin:['#d8d0c4','#b8ae9e','#827868'],pants:['#7a7a76','#5e5e5a','#3a3a36']});
Object.assign(NPCNAME,{aurg:'파수꾼 아우르',noxw:'녹스의 여자'});defLook('noxw',{hs:'nel',hair:['#f4f4f0','#d8d8d2','#a8a8a0'],coat:['#b8b0a0','#988e7e','#685e50']});
addEntry('p2c9deep',{c:192,r:25,to:'p2c10nox',label:'잿빛 하늘 · 그 너머로',hidden:()=>!chDone('p2c9')});
const SEEDS=[];for(let i=0;i<60;i++)SEEDS.push(4+i*2.6+h2(i,4)*1.4);
chapter({id:'p2c10',num:'2부 「긴 밤」 · 10장',title:'녹스',short:'2부 10장',prev:'p2c9',home:'p2c10nox',
  party:st=>st.b.five?[{id:'miru',sc:0.82,glow:'255,190,140'},{id:'lena'},{id:'serafin'},{id:'bran'},{id:'echo',sc:1.1}]:[],
  maps:[{id:'p2c10nox',name:'녹스 · 씨앗의 들판',cols:170,rows:22,theme:'nox',bright:0.75,safe:true,ground:19,solids:[[30,18,40,18],[70,17,84,18],[118,18,128,18]],start:{c:6,r:18},
    npcs:[{id:'aurg',c:20,r:18,sc:2.2,before:'alone'},{id:'aurg',c:96,r:18,sc:2.2,after:'alone'},{id:'noxw',c:110,r:18,after:'wake'}]}],
  beats:[
    {id:'start',when:{map:'p2c10nox'},card:true,fn:()=>{P.cur='seon';},scene:[
      ['seon','세온','(따뜻했다. 눈을 뜨기 전에 가장 먼저 느낀 것은 온기였다. 본 적이 없는데도 그것이 무엇인지 알았다. 해였다. 지난 추분에 아르타를 떠난 바로 그 해였다.)'],
      ['seon','세온','(분명 흩어졌었다. 그런데 어둠 속에서 같은 말이 울려 퍼졌다. 오늘도 걸게요. 그 말이 흩어진 것들을 하나로 모았다.)']],hint:'둔덕의 돌 같은 것을 살펴보자'},
    {id:'seed',when:{map:'p2c10nox',at:{c:12,r:18,label:'둔덕의 씨앗'}},scene:[
      ['seon','세온','(돌이 아니었다. 거대한 씨앗이었다. 그 안에 사람이 무릎을 꼭 감싼 채 접혀 있었다.) 녹스……. 여기가 녹스구나.']],hint:'긴 그림자 하나가 드리운다'},
    {id:'aur',when:{map:'p2c10nox',talk:'aurg'},scene:[
      ['aurg','아우르','생각했던 것보다…… 훨씬 작구나.'],
      ['seon','세온','이렌에서 들은 목소리예요. 아우르.'],
      ['aurg','아우르','그래. 나는 파수꾼이다. 저 해를, 이 들판을 지켜보는 자지. 나도 너를 안다. 두 권의 장부에 모두 이름이 있는 아이. 어서 오너라, 작은 해야.'],
      ['seon','세온','이 사람들 이름을 다 아세요?'],
      ['aurg','아우르','다 안다. 파수꾼이 이름을 잊으면 씨앗은 돌이 된다. 그러면 다시는 눈을 뜨지 못해.']],hint:'하늘에서 무언가 떨어진다 · 그 자리로'},
    {id:'fall',when:{map:'p2c10nox',at:{c:48,r:18,label:'깜박인 씨앗'}},scene:[
      ['aurg','아우르','저것이 아르타에서 내려오는 빛이다. 아주 옛날에는 봄비처럼 내렸는데, 지금은 저 정도뿐이다.'],
      ['seon','세온','왜 깨어나지 못해요? 저렇게 한 번 깜박이기만 하고.'],
      ['aurg','아우르','차갑기 때문이다. 녹틸이 뜯어 온 것은 못 갚아서 빼앗긴 빛이지. 빼앗긴 것은 차갑다. 눈꺼풀을 한 번 떨리게는 해도…… 눈을 뜨게 하지는 못한다.'],
      ['seon','세온','그럼 천 년 동안 깨어난 사람이…….'],
      ['aurg','아우르','단 한 사람도 없다.']],hint:'이틀째 · 들판의 가장자리'},
    {id:'void',when:{map:'p2c10nox',at:{c:164,r:18,label:'들판의 가장자리'}},scene:[
      ['aurg','아우르','저것이 공허다. 천 년 전에 일곱 사람이 저 어둠을 건너왔다. 나는 빌려준 것만 돌아오면 되었다. 고마우면 주고 싶을 때 주는 것이고, 그건 빚이 아니다.'],
      ['seon','세온','알아요. 지상의 계약서에서는 그 문장이 지워져 있었어요.'],
      ['aurg','아우르','그런데 너는 차갑지 않구나. 누군가의 살아 있는 몸을 거쳤구나. 아주 오랫동안, 여러 번. 누구냐.'],
      ['seon','세온','미루예요.']],hint:'사흘째 · 혼자 걷자'},
    {id:'alone',when:{map:'p2c10nox',at:{c:90,r:18,label:'엄지를 문 아이의 씨앗'}},scene:[
      ['seon','세온','(엄지를 문 아이의 씨앗에 작은 손바닥을 대자, 아이의 빛이 조금 밝아졌다. 세온은 본능적으로 깨달았다.) 깨울 수 있어요. 딱 하나는.'],
      ['aurg','아우르','그 대가로 너는 사라지겠지. 그 빛은 네 것만이 아니다. 너와 미루, 두 사람이 함께 만든 것이다. 네가 혼자 정해서 써 버려도 되는 빛이 아니야.'],
      ['seon','세온','(높은 회색 하늘에서 다섯 개의 점이 내려오고 있었다. 그중 하나는 주먹을 꼭 쥐고 있었다. 세온은 생각할 틈도 없이 달리기 시작했다.)']],hint:'뛰어라! 다섯 점이 내려오는 쪽으로'},
    {id:'five',when:{map:'p2c10nox',x:[104,116]},scene:[
      ['seon','세온','(지난가을까지만 해도 거의 눈높이가 맞던 아이였다. 지금은 고개를 끝까지 젖혀야 얼굴이 보였다.) 걸었어요. 여기까지 걸었어요. 미루도 걸어왔죠?'],
      ['seon','세온','(말하고 나서야 말을 높였다는 것을 알았다. 올려다보고 있으니 저절로 그렇게 되었다. 고쳐 말하지 않았다. 그쪽이 맞는 것 같았다.)'],
      ['miru','미루','(대답하지 못했다. 무릎을 꿇고 두 손을 땅에 가져다 대었다. 손바닥을 펴고, 세온이 오르기 쉽게 낮게.) 너. 너, 다시 그러기만 해 봐.'],
      ['miru','미루','(한 번도 놓은 적 없는 말이 그렇게 놓였다. 그 뒤로 미루는 다시 말을 높이지 않았다. 세온도 다시 낮추지 않았다. 누가 정한 것은 아니었다.)']],fn:()=>{chs('p2c10').flags.line=1;}},
    {id:'wake',when:{map:'p2c10nox',at:{c:112,r:18,label:'금이 간 씨앗'}},scene:[
      ['miru','미루','너 지금 나한테 주고 있어? 돌려주지 마! 그러다 네가 또 사라지면…….'],
      ['seon','세온','안 줄어들어요. 봐요. 둘이 같이 늘어나고 있어요.'],
      ['lena','레나','주변을 봐. 씨앗들이 밝아지고 있어.'],
      ['aurg','아우르','거둔 빛은 차갑다. 천 년 동안 나는 거두는 법밖에 몰랐다. 그런데 저것은…….'],
      ['seon','세온','(가장 가까이에 있던 씨앗에서 맑은 소리가 울렸다. 껍질이 꽃잎처럼 피어나고, 늙은 여자의 감겨 있던 두 눈이 천천히 떠졌다. 천 년 만에 처음이었다.)']],finish:true}],
  finish:{xp:42000,coin:13000,items:[['hp3',5],['inkvial',10]],sub:'천 년 만에 처음으로, 녹스의 사람이 눈을 떴다.',info:'세온이 돌아왔다'},
  post(dt){const st=chs('p2c10');if(!st.done&&st.b.start&&M.id==='p2c10nox'&&P.cur!=='seon')P.cur='seon';},
  things(cam){if(M.id!=='p2c10nox')return;const st=chs('p2c10');
    for(let i=0;i<SEEDS.length;i++){const c=SEEDS[i],X=c*TS-cam.x;if(X<-20||X>W+20)continue;let r=19;for(let rr=1;rr<22;rr++)if(M.grid[rr][Math.floor(c)]!=='.'){r=rr;break;}const Y=r*TS-cam.y,s=0.7+h2(i,2)*0.6;
      const lit=(st.b.wake||st.done)&&Math.abs(c-112)<14,a=lit?0.85:0.15+0.25*Math.max(0,Math.sin(S.time*0.6+i));
      StoryArt.bud(X,Y,18*s,24*s,.5+a*.55);}
    if(st.b.aur&&!st.b.fall){const t=(S.time*0.25)%1;g.fillStyle='#fff6d8';g.fillRect(Math.round(48*TS-cam.x),Math.round(t*17*TS-cam.y),1,2);}
    if(st.b.alone&&!st.b.five){for(let i=0;i<5;i++){const X=(108+i*1.5)*TS-cam.x,Y=20+i*6+((S.time*6)%40);g.fillStyle=i===0?'#3a3a40':'#5a5a5e';g.fillRect(Math.round(X),Math.round(Y),2,3);if(i===4){g.fillStyle='#ffd070';g.fillRect(Math.round(X+2),Math.round(Y+1),1,1);}}}
    if(st.flags.line||st.done){const X=P.x+P.w/2-cam.x,Y=P.y-6-cam.y;for(let i=0;i<10;i++){const a=S.time*3+i*0.63;g.fillStyle='rgba(255,210,110,0.9)';g.fillRect(Math.round(X+Math.cos(a)*10),Math.round(Y+Math.sin(a)*4),1,1);}}
    const ex=166*TS-cam.x;if(ex<W){g.fillStyle='#141416';g.fillRect(Math.round(ex),Math.round(19*TS-cam.y),W,H);}},
  lights(cam){if(M.id!=='p2c10nox')return;light(W*0.2,50,160,'rgba(255,190,140,A)');const st=chs('p2c10');if(st.b.wake||st.done)light(112*TS-cam.x,17*TS-cam.y,120,'rgba(255,210,120,A)');}
});
