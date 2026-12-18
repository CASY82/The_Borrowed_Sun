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
      ['seon','세온','내가 흩어졌을 때… \'오늘도 걸게요\'라는 미루 목소리가 나를 다시 모아 줬어. 여기가 바로 녹스구나. 발밑의 돌들이 전부 씨앗처럼 몸을 접고 잠든 사람들이야!']],hint:'둔덕의 돌 같은 것을 살펴보자'},
    {id:'seed',when:{map:'p2c10nox',at:{c:12,r:18,label:'둔덕의 씨앗'}},scene:[],hint:'긴 그림자 하나가 드리운다'},
    {id:'aur',when:{map:'p2c10nox',talk:'aurg'},scene:[
      ['aurg','아우르','그렇다. 아르타가 천 년 동안 갚은 빛이 이 하늘로 떨어져 내 백성을 깨워야 했지. 하지만 아르타의 장부가 커질수록 이리로 오는 빛은 줄어들었고… 천 년 동안 단 한 사람도 깨어나지 못했다.']],hint:'하늘에서 무언가 떨어진다 · 그 자리로'},
    {id:'fall',when:{map:'p2c10nox',at:{c:48,r:18,label:'깜박인 씨앗'}},scene:[],hint:'이틀째 · 들판의 가장자리'},
    {id:'void',when:{map:'p2c10nox',at:{c:164,r:18,label:'들판의 가장자리'}},scene:[],hint:'사흘째 · 혼자 걷자'},
    {id:'alone',when:{map:'p2c10nox',at:{c:90,r:18,label:'엄지를 문 아이의 씨앗'}},scene:[
      ['seon','세온','(하늘을 올려다보며) 저기! 미루가 내려오고 있어요!']],hint:'뛰어라! 다섯 점이 내려오는 쪽으로'},
    {id:'five',when:{map:'p2c10nox',x:[104,116]},scene:[],fn:()=>{chs('p2c10').flags.line=1;}},
    {id:'wake',when:{map:'p2c10nox',at:{c:112,r:18,label:'금이 간 씨앗'}},scene:[
      ['seon','세온','(세온이 걸어가 미루의 손바닥 위 금빛에 닿자, 끊어졌던 빛의 줄이 다시 이어졌다. 녹스의 늙은 해 아래에서 세온이 빛을 받아 미루에게 주고, 미루가 제 온기로 데워 돌려주자 줄이 따뜻하게 굵어졌다.)'],
      ['miru','미루','세온…! 다시 찾았어요! 제 손등에도 살구빛이 돌아오고 있어요!'],
      ['seon','세온','(그 따뜻한 빛이 옆에 있던 씨앗 하나에 닿자, 천 년 만에 처음으로 녹스 사람 한 명이 씨앗을 열고 눈을 떴다. 빚을 갚는 차가운 빛이 아니라, 서로를 위해 데워 건넨 빛이 사람을 깨운 것이다.)']],finish:true}],
  finish:{xp:42000,coin:13000,items:[['hp3',5],['inkvial',10]],sub:'천 년 만에 처음으로, 녹스의 사람이 눈을 떴다.',info:'세온이 돌아왔다'},
  post(dt){const st=chs('p2c10');if(!st.done&&st.b.start&&M.id==='p2c10nox'&&P.cur!=='seon')P.cur='seon';},
  things(cam){if(M.id!=='p2c10nox')return;const st=chs('p2c10');
    for(let i=0;i<SEEDS.length;i++){const c=SEEDS[i],X=c*TS-cam.x;if(X<-20||X>W+20)continue;let r=19;for(let rr=1;rr<22;rr++)if(M.grid[rr][Math.floor(c)]!=='.'){r=rr;break;}const Y=r*TS-cam.y,s=0.7+h2(i,2)*0.6;
      const lit=(st.b.wake||st.done)&&Math.abs(c-112)<14,a=lit?0.85:0.15+0.25*Math.max(0,Math.sin(S.time*0.6+i));
      g.fillStyle='rgba(230,226,214,0.55)';g.beginPath();g.ellipse(Math.round(X),Math.round(Y-9*s),Math.round(9*s),Math.round(9*s),0,0,7);g.fill();g.fillStyle=`rgba(255,${lit?200:220},${lit?110:180},${a})`;g.fillRect(Math.round(X-2*s),Math.round(Y-12*s),Math.round(4*s),Math.round(6*s));}
    if(st.b.aur&&!st.b.fall){const t=(S.time*0.25)%1;g.fillStyle='#fff6d8';g.fillRect(Math.round(48*TS-cam.x),Math.round(t*17*TS-cam.y),1,2);}
    if(st.b.alone&&!st.b.five){for(let i=0;i<5;i++){const X=(108+i*1.5)*TS-cam.x,Y=20+i*6+((S.time*6)%40);g.fillStyle=i===0?'#3a3a40':'#5a5a5e';g.fillRect(Math.round(X),Math.round(Y),2,3);if(i===4){g.fillStyle='#ffd070';g.fillRect(Math.round(X+2),Math.round(Y+1),1,1);}}}
    if(st.flags.line||st.done){const X=P.x+P.w/2-cam.x,Y=P.y-6-cam.y;for(let i=0;i<10;i++){const a=S.time*3+i*0.63;g.fillStyle='rgba(255,210,110,0.9)';g.fillRect(Math.round(X+Math.cos(a)*10),Math.round(Y+Math.sin(a)*4),1,1);}}
    const ex=166*TS-cam.x;if(ex<W){g.fillStyle='#141416';g.fillRect(Math.round(ex),Math.round(19*TS-cam.y),W,H);}},
  lights(cam){if(M.id!=='p2c10nox')return;light(W*0.2,50,160,'rgba(255,190,140,A)');const st=chs('p2c10');if(st.b.wake||st.done)light(112*TS-cam.x,17*TS-cam.y,120,'rgba(255,210,120,A)');}
});
