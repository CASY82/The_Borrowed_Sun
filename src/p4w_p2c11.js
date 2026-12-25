/* ===== 2부 11장 「연대보증」 (브란으로 진행) ===== */
defTheme('soltar_dark',{sky:['#020204','#0a0a10'],far:['#08080c','#0e0e14'],shape:'city',tiles:{top:'#4a3a2e',topLt:'#6a5440',body:'#241c16',bodyLt:'#2e241c',bodyDk:'#120e0a'},accent:'#ffcf8a',part:{kind:'fall',col:'#c8c8d0',sp:0.05,size:1},lightCol:'rgba(255,200,130,A)',stars:true});
addEntry('p2c10nox',{c:118,r:17,to:'p2c11up',label:'에코를 따라 · 위로',hidden:()=>!chDone('p2c10')});
chapter({id:'p2c11',num:'2부 「긴 밤」 · 11장',title:'연대보증',short:'2부 11장',prev:'p2c10',home:'p2c11room',
  party:st=>[{id:'miru',sc:0.82,glow:'255,190,140'},{id:'lena'},{id:'serafin'}].concat(st.b.gone?[]:[{id:'echo',sc:1.05}]),
  maps:[
    {id:'p2c11up',name:'그늘계 · 괘선을 가로질러',cols:90,rows:20,theme:'underside',bright:0.9,safe:true,ground:16,start:{c:4,r:15},extra:{noLamp:true}},
    {id:'p2c11room',name:'살구등 가문 · 엿새 뒤의 방',cols:40,rows:18,theme:'salgu_house',bright:0.06,safe:true,ceil:2,ground:15,props:[[6,'shelf'],[30,'pillar']],start:{c:24,r:14},
      npcs:[{id:'ira',c:10,r:14},{id:'bors',c:22,r:14}],portals:[{c:37,r:14,to:'p2c11roof',label:'지붕으로',need:'sign'}]},
    {id:'p2c11roof',name:'살구등 가문 · 솔타르에서 가장 높은 지붕',cols:60,rows:20,theme:'soltar_dark',bright:0.05,ground:15,start:{c:8,r:14},
      npcs:[{id:'ira',c:6,r:14,after:'weight',before:'ira'},{id:'kai',c:4,r:14,after:'weight'}]}],
  beats:[
    {id:'start',when:{map:'p2c11up'},card:true,fn:()=>{P.cur='bran';},scene:[
      ['serafin','세라핀','(올라가는 길은 내려올 때보다 훨씬 짧았다. 에코가 그렇게 만든 덕분이었다.) 서두르고 있어. 에코가 몹시 급해.']]},
    {id:'idea',when:{map:'p2c11up',x:[40,52]},scene:[
      ['serafin','세라핀','우리는 장부를 태우면 빚이 주인을 잃고 사라질 거라 믿었어. 하지만 사라지지 않았지. 결국 저 괴물이 되어 버렸어. 저것도 우리가 만들어 낸 셈이야.'],
      ['miru','미루','그럼 주인을 만들어 주면 되잖아요.'],
      ['lena','레나','그럼 그 사람이 통째로 먹혀 버려. 아르타 전체 빛의 62퍼센트야. 단 한 사람의 이름으로는 한순간도 버티지 못해.'],
      ['miru','미루','한 사람뿐이라면 그렇겠죠. 서로가 서로를 걸면 돼요. 나는 레나 언니를 걸고, 언니는 세라핀을 걸고, 세라핀은 브란 아저씨를 걸고. 그리고 다 같이 저 빚을 거는 거죠.'],
      ['lena','레나','장부원에서는 그걸 \'연대보증\'이라고 불러. 단 한 명이라도 무너지면 모두가 함께 무너지거든. 그래서 절대 가르치지 말라고 배웠어. …반대로 단 한 명만 버텨 줘도 모두가 버틸 수 있으니까.']],hint:'구멍을 나가자'},
    {id:'out',when:{map:'p2c11up',x:[84,88]},go:{map:'p2c11room',c:24,r:14},scene:[
      ['miru','미루','(땅속 구멍을 빠져나오자마자 매서운 한기가 온몸을 덮쳤다. 방 안은 어두웠고, 창밖의 기척이 심상치 않았다.)']]},
    {id:'bors',when:{map:'p2c11room',talk:'bors'},scene:[
      ['bors','보르스','엿새다. 너희가 아래로 내려간 지 꼬박 엿새가 지났어.'],
      ['ira','이라','기어이 데리고 돌아왔구나.'],
      ['miru','미루','금방 돌아온다고 약속했잖아요.'],
      ['ira','이라','금방은 아니었지.'],
      ['bors','보르스','고람이 사흘 전에 사엘 사람들을 이끌고 들어왔지. 장부문을 긁어낸 손은 저 괴물이 읽지 못하거든. 그 사람들이 주민들을 등에 업고 남문으로 실어 나르고 있어.'],
      ['lena','레나','저건 읽은 대로 빛을 거두어 가. 그렇다면 저게 읽을 만한 내용을 우리가 직접 써서 보여 주면 돼.']],hint:'방 구석의 오래된 책상 · '+KT.up},
    {id:'sign',when:{map:'p2c11room',at:{c:6,r:14,label:'이라의 책상'}},scene:[
      ['lena','레나','\'연대보증서. 우리는 서로의 빚 일체를 보증한다.\' …서명은 반드시 이름으로 해. 번호가 아니라.'],
      ['bors','보르스','(반쯤 긁힌 손으로 붓을 쥐고) 이러면 이제 내 이름도 온전히 다 읽히겠군.'],
      ['miru','미루','(레나, 미루, 세온, 세라핀, 브란, 보르스. 그리고 마지막으로 에코가 다가와 작은 그림자를 종이에 눌렀다. 에코.)'],
      ['bran','브란','저놈이 읽게 하려면 눈에 띄게 보여 줘야 한다. 등불은 본래 가장 높은 곳에 거는 법이지.']],hint:'지붕으로 · 빈 등 고리에 등잔을 걸자'},
    {id:'hang',when:{map:'p2c11roof',at:{c:30,r:14,label:'빈 등 고리'}},fn:()=>{const f=chs('p2c11').flags;f.def=45;f.spT=1;},scene:[
      ['serafin','세라핀','(종이 가장자리에 손가락을 대고) 평생 태우는 기술만 쓰고 살았지. 새기는 법은 두 번 다시 쓰지 않겠다고 맹세했는데.'],
      ['miru','미루','(그 순간, 거대한 겹빚이 멈춰 섰다. 장부가 문서를 읽고 있었다.)']],hint:'등잔을 지켜라! 겹빚이 다 읽을 때까지'},
    {id:'weight',when:{map:'p2c11roof',cond:()=>chs('p2c11').flags.defDone},scene:[
      ['lena','레나','주인이 생겼어. 이제 더 이상 불어나지 않아.'],
      ['miru','미루','(하지만 끔찍한 무게가 일행을 덮쳤다. 다행히 그 무게는 일곱에게 공평하게 나뉘어 있었다. 그들은 기어이 버텨 내고 있었다.)'],
      ['echo','에코','차갑다.'],
      ['serafin','세라핀','근본이 없어. 처음이 없는 거야. 원래 모든 빚에는 누군가 실제로 빌려 간 진짜 빛 한 줄이 있어. 그게 기둥이야. 하지만 저건 있지도 않은 빛을 적은 거라 기둥이 없어. 기둥이 없는 빚은 갚을 수가 없어.']],hint:'지붕 가장자리 · 카이가 누군가를 부축해 온다'},
    {id:'ira',when:{map:'p2c11roof',talk:'ira'},fn:()=>{chs('p2c11').flags.ira=1;},scene:[
      ['ira','이라','그 기둥이라면, 내가 있다.'],
      ['miru','미루','할머니!'],
      ['ira','이라','젊은 시절, 장부원에서 서기로 일할 때였지. 윗선에서 없는 빛을 적어 넣으라고 명령했고, 나는 내 붓으로 그걸 적었다. 저놈이 자기를 적어 낸 붓을 알아본 게야.'],
      ['miru','미루','할머니, 안 돼요. 그만하세요!'],
      ['ira','이라','비록 얼마 남지 않았지만 여든 해를 살아오며 내 몸으로 제대로 데워 낸 빛이야. 실재하는 빛, 단 한 줄이면 충분해. …돌려드립니다.'],
      ['miru','미루','(할머니의 검은 손바닥 아래에서 저녁노을 같은 빛이 흘러나왔다. 할머니의 몸이 서서히 투명해지기 시작했다.)'],
      ['ira','이라','이 할미 몫까지 걸지는 마라. 이건 내 빚이었단다. 이제 다 갚았다.'],
      ['miru','미루','(맞잡은 손이 점점 더 가벼워졌다. 손안에는 어느새 아무것도 남아 있지 않았다.)']],hint:'등잔 아래 · 겹빚이 풀린다'},
    {id:'gone',when:{map:'p2c11roof',at:{c:30,r:14,label:'등잔 아래의 에코'}},fn:()=>{chs('p2c11').flags.unr=1;},scene:[
      ['miru','미루','(겹빚은 요란하게 무너지지 않았다. 조용히 풀려 나가, 티끌이 되어 아래로 떨어졌다. 녹스를 향해. 그리고 에코의 형체가 점차 엷어지고 있었다.) 에코.'],
      ['lena','레나','에코도 서명했잖아. 에코는 이나의 빚이지. 우리가 함께 보증했으니, 에코도 이제 흘러가는 거야. 아래로……. 이나에게로.'],
      ['miru','미루','가지 마.'],
      ['echo','에코','미루.'],
      ['miru','미루','(등잔 불빛 아래에서 에코의 형체가 한 번 길게 흔들렸다. 에코가 사라졌다.)']],finish:true}],
  finish:{xp:48000,coin:15000,items:[['hp3',6],['inkvial',10]],sub:'겹빚이 풀렸다. 이라는 다 갚았고, 에코는 아래로 흘렀다.',info:'손등마다 하얀 줄이 남았다'},
  post(dt){const st=chs('p2c11'),f=st.flags;if(!st.done&&st.b.start&&['p2c11up','p2c11room','p2c11roof'].includes(M.id)&&P.cur!=='bran')P.cur='bran';
    if(M.id==='p2c11up'&&S.state==='play')for(const k of ['claim','sk1','sk2','sk3','sk4','repay'])pressed[k]=false;
    if(M.id==='p2c11roof'&&f.def>0&&S.state==='play'){f.def-=dt;f.spT-=dt;const live=enemies.filter(e=>!e.gone).length;if(f.spT<=0&&live<5){f.spT=2.4;for(const c of [2+Math.random()*6,52+Math.random()*6]){const e=mkMob('gyeopbit',Math.floor(c),13,null);e.temp=true;enemies.push(e);}}
      if(f.def<=0){f.def=0;f.defDone=1;for(const e of enemies)if(e.temp&&!e.gone){e.gone=true;e.dis=0.5;}S.flash=0.5;}}},
  hud(){const f=chs('p2c11').flags;if(M.id==='p2c11roof'&&f.def>0)otxt('등잔을 지켜라 · 겹빚이 읽는 중 '+Math.ceil(f.def)+'초',480,64,15,'#ffe0a0','#100808','center','800');},
  things(cam){if(M.id==='p2c11up'){g.strokeStyle='rgba(240,240,248,0.7)';for(let c=0;c<M.cols;c+=6){const X=Math.round(c*TS-cam.x)+0.5;g.beginPath();g.moveTo(X,16*TS-cam.y);g.lineTo(X,H);g.stroke();}}
    if(M.id==='p2c11room'){g.fillStyle='rgba(0,0,0,0.6)';g.fillRect(Math.round(24*TS-cam.x),Math.round(15*TS-1-cam.y),5,2);}
    if(M.id==='p2c11roof'){const st=chs('p2c11'),f=st.flags;const unr=f.unr||st.done;
      for(let i=0;i<14;i++){const X=(i*5)*TS-cam.x,Y=17*TS-cam.y;g.fillStyle='#0c0a08';g.fillRect(Math.round(X),Math.round(Y),60,40);}
      if(!unr){g.strokeStyle='rgba(0,0,0,0.95)';g.lineWidth=2;const by=40;for(let x=-20;x<W+20;x+=26){g.beginPath();g.moveTo(x-(cam.x*0.2)%26,by);g.lineTo(x-(cam.x*0.2)%26,H*0.6);g.stroke();}for(let y=by;y<H*0.6;y+=18){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}g.lineWidth=1;
        if(!st.b.weight)for(let i=0;i<30;i++){g.fillStyle='rgba(200,200,210,0.5)';g.fillRect(Math.round(h2(i,2)*W),Math.round(by+h2(i,3)*(H*0.5)),3,1);}}
      else{for(let i=0;i<80;i++){const t=(S.time*0.2+h2(i,1))%1;g.fillStyle=`rgba(255,${180+i%40},120,${0.7*(1-t)})`;g.fillRect(Math.round(h2(i,5)*W),Math.round(t*H),1,2);}}
      const X=30*TS+8-cam.x,Y=8*TS-cam.y;g.fillStyle='#3a2a1a';g.fillRect(Math.round(X-1),Math.round(Y),2,6*TS);g.fillRect(Math.round(X-8),Math.round(Y),16,2);
      if(st.b.hang||st.done){const fl=Math.floor(S.time*8)%2;g.fillStyle='#ffb060';g.fillRect(Math.round(X-2),Math.round(Y+2-fl),4,5);if(!st.b.weight){g.fillStyle='rgba(255,120,80,0.9)';g.fillRect(Math.round(X-10),Math.round(Y+10),20,12);g.fillStyle='#ffe0b0';for(let i=0;i<4;i++)g.fillRect(Math.round(X-8),Math.round(Y+12+i*2.5),12+(i%2)*4,1);}}
      if(st.b.ira&&!st.b.gone){g.globalAlpha=0.35+0.2*Math.sin(S.time*3);const E=frames('echo');draw(g,E.idle0,X+6-CGX,15*TS-cam.y-CGY+1,false);g.globalAlpha=1;}}},
  lights(cam){if(M.id==='p2c11roof'){const st=chs('p2c11');if(st.b.hang||st.done)light(30*TS+8-cam.x,9*TS-cam.y,110,'rgba(255,200,130,A)');if(st.flags.ira&&!st.b.gone)light(30*TS-cam.x,14*TS-cam.y,90,'rgba(255,170,110,A)');}
    if(M.id==='p2c11room')light(22*TS-cam.x,13*TS-cam.y,50,'rgba(255,200,130,A)');}
});
