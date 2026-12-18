/* ===== 1부 9장 「첫 장의 이름」 ===== */
defTheme('origin',{sky:['#0a0810','#16121e'],far:['#120e18','#1a1424'],shape:'cave',tiles:{top:'#4a3a2a',topLt:'#6a5238',body:'#2a2018',bodyLt:'#3a2c20',bodyDk:'#16100a'},accent:'#ffe8a0',lightCol:'rgba(255,240,200,A)'});
defTheme('burnarch',{sky:['#1a0a06','#3a1408'],far:['#2a1008','#40180c'],shape:'cave',tiles:{top:'#4a3a2a',topLt:'#6a5238',body:'#2a2018',bodyLt:'#3a2c20',bodyDk:'#16100a'},accent:'#ffb04a',part:{kind:'rise',col:'#ffb04a',sp:0.35,size:2},lightCol:'rgba(255,150,70,A)'});
defTheme('canalfire',{sky:['#08080c','#140c10'],far:['#101018','#181018'],shape:'cave',tiles:{top:'#2a2a3a',topLt:'#3a3a52',body:'#16161e',bodyLt:'#1e1e28',bodyDk:'#0a0a0e'},accent:'#ff9a4a',part:{kind:'drift',col:'#ffb07a',sp:0.2,size:1},lightCol:'rgba(255,140,70,A)'});
RAMPS.emberpg={base:'moth',ramp:['#3a0a0a','#e05a2a','#ffe0a0']};
RAMPS['npc:inkgirl']={base:'mia',ramp:['#020204','#0a0a12','#16161e']};
defMob('emberpg',{name:'타는 장부',lv:22,hp:1300,atk:90,xp:460,coin:[150,230],vk:'emberpg',bw:22,bh:16,spd:80,fly:true,drops:[['inkpg',0.4],['inkvial',0.08]]});
defLook('orban',{hs:'bart',skin:['#ecd2bc','#c8a68e','#8e6c58'],hair:['#f0f0f0','#c8c8c8','#8a8a8a'],coat:['#8a8a92','#6a6a72','#44444c'],scarf:['#a8a8b0','#86868e','#5a5a62'],pants:['#5a5a62','#44444c','#2a2a30']});
Object.assign(NPCNAME,{orban:'대서기장 오르반',inkgirl:'작은 녹틸'});
const G6=gearSet(6,22,['불티 갈고리','재 묻은 사슬','그을린 서기 모자','불 끈 외투','젖은 장화','재 반지'],['#ffb07a','#c86a3a','#5a2a10']);
MOBS.emberpg.drops.push([G6.hook,0.01],[G6.chain,0.01],[G6.coat,0.012],[G6.ring,0.01]);
defMob('c9ink',Object.assign({},MOBS.inkn,{lv:23,hp:1700,atk:96,xp:500,drops:[['inkpg',0.5],['inkvial',0.08],[G6.hat,0.012],[G6.boots,0.012]]}));
addEntry('council',{c:3,r:10,to:'c9origin',label:'금빛 줄이 끊긴 벽',hidden:()=>!chDone('c8')});
chapter({id:'c9',num:'1부 「만기」 · 9장',title:'첫 장의 이름',short:'9장',prev:'c8',
  party:st=>[{id:'miru',sc:0.82,glow:'255,190,140'},{id:'lena',sc:1},{id:'goram',sc:1.25,stone:true}],
  maps:[
    {id:'c9origin',name:'원장실',cols:24,rows:14,theme:'origin',bright:0.12,safe:true,ceil:2,ground:11,portals:[{c:21,r:10,to:'council',label:'회의실'}],start:{c:20,r:10}},
    {id:'c9arch',name:'불타는 서고',cols:100,rows:22,theme:'burnarch',bright:0.3,ceil:2,ground:19,plats:[[20,46,13],[56,84,13]],climbs:[[22,13,18,'H'],[82,13,18,'H']],
      props:[[10,'shelf'],[16,'fire'],[26,'shelf'],[32,'fire'],[38,'shelf'],[52,'fire'],[58,'shelf'],[64,'fire'],[70,'shelf'],[76,'fire'],[88,'shelf']],
      portals:[{c:92,r:18,to:'c9canal',label:'975 · 쇠사다리',need:'arch2'}],start:{c:6,r:18},
      spawns:[[30,18,'emberpg'],[44,12,'emberpg'],[60,18,'emberpg'],[70,12,'emberpg'],[80,18,'emberpg'],[50,18,'emberpg']]},
    {id:'c9canal',name:'잉크 수로 (불길)',cols:130,rows:22,theme:'canalfire',bright:0.08,ceil:2,ground:19,ink:15,solids:[[20,16,30,18],[46,16,58,18],[76,16,86,18]],plats:[[10,22,12],[34,48,13],[60,74,12],[90,104,13]],
      climbs:[[12,12,17],[40,13,17],[66,12,17,'H'],[94,13,17]],start:{c:4,r:18},portals:[],
      spawns:[[30,15,'c9ink'],[54,15,'c9ink'],[70,11,'emberpg'],[84,15,'c9ink'],[100,12,'emberpg']],extra:{years:[[6,975],[24,976],[44,978],[64,980],[82,981],[100,985],[118,990]]}}],
  home:'inkgol',
  beats:[
    {id:'start',when:{map:'c9origin'},card:true,scene:[
      ['lena','레나','가야 해. 밀랍이 깨진 순간 어디선가 알아챘을 거야. …원장실. 대원장 정본이 있는 방이야. 금빛 줄이 끊긴 저 벽 너머.'],
      ['goram','고람','정본은 봐서 뭐 하게? 우리가 찾던 건 찾았잖아.'],['lena','레나','브란이 찾던 건 찾았지. 이 아이가 찾던 건 아직이야.'],
      ['seon','세온','보고 싶어요.'],['bran','브란','(휘장에서 손을 뗀다.) 앞장서.'],
      ['seon','세온','(원장실은 생각보다 작았다. 창 하나 없는 둥근 방 한가운데, 돌 받침대 위에 책 한 권이 펼쳐진 채 빛나고 있다. 대원장의 정본이다. 빛으로 새긴 글자가 숨을 쉬듯 한 줄씩 위로 흘러간다. \'벨라 직조공 거리, 칠번가, 등잔 넷.\' 지금 이 순간 누군가 빌려 간 빛이 적히고 있는 것이다.)'],
      ['lena','레나',['지금 이 순간 빌려지는 빛이야. 누가 등잔 하나를 켜면 여기 한 줄이 생겨. …정본은 언제나 마지막 장이 펼쳐져 있어. 나는 못 넘겨. 희년회에서도 첫 장을 본 사람은 아무도 없어.']]],
      hint:'받침대의 책 앞에서 ↑'},
    {id:'page',when:{map:'c9origin',at:{c:11,r:10,label:'첫 장을 넘긴다'}},cur:'seon',scene:[
      ['seon','세온','(세온이 두꺼운 쪽에 손을 얹고 넘긴다. 천 년 치의 장이 한꺼번에 넘어가고, 맨 처음 장이 나온다. 오른쪽 면에 움직이지 않는 글 몇 줄이 있다.)'],
      ['lena','레나','차광 원약. 빌리는 자, 아르타의 백성. 빌려주는 자, 녹스의 왕 아우르. 빌린 것, 해 하나. 기한은 천 번째 셈날. …약속을 지키기 위해 다음을 담보로 맡긴다.'],
      ['seon','세온',['(그 아래에 한 줄이 더 있다.) / …이 글씨, 알아. \'ㅅ\'을 꺾어 쓰는 버릇. 하멜 할아버지 글씨야. / "담보물 제1호: 세온." / 말이 안 돼요. 하멜이 뼈배에서 저를 찾았을 때 제 이름도 적혀 있었다고 했어요. 등대 사람들 옛말로 \'아직 켜지지 않은 불\'이라고 가르쳐 줬는데.']],
      ['bran','브란','이건 기록이 아니야. 장부원의 기록에는 날짜가 붙어. 누가 적었는지, 누가 확인했는지가 붙고. 이건 누가 적은 게 아니야. 그냥 있는 거야.'],
      ['goram','고람','(벽 너머에서, 낮고 짧게.) 온다.'],
      ['orban','???','(회색 예복을 입은 노인이 들어온다. 오른손의 장부문이 새벽 직전의 하늘처럼 하얗다. 장부명성의 맨 꼭대기, 새벽급이다.) 담보물이 제 발로 금고에 들어왔군. 덕분에 수고를 덜었어.'],
      ['bran','브란','대서기장.'],
      ['orban','대서기장 오르반',['오르반이다. 나는 너를 오래 기다렸어. 동지 무렵 썰물 동굴에 서기를 보낸 것도 나야. 그런데 뼈배는 비어 있었지. 등대지기 하나가 먼저 다녀간 뒤였어. / 하멜. 등잔급 등대지기. 보증인 칸에 자기 이름을 걸고 너를 등록했더군. 열여덟 해 동안 아무도 그걸 들여다보지 않았어. 그게 우리 실수였지.']],
      ['bran','브란','예순둘.'],
      ['orban','대서기장 오르반',['작년에는 예순이었다. 재작년에는 쉰일곱. 그건 내 셈이 아니야. 세상의 셈이지. 그 틈을 아무도 메우지 않으면 천 번째 셈날에 해가 꺼진다. 모두의 해가. / 오웬. 이천사백 등잔분. 그 빛으로 쪽마루 칠번가가 겨울 한 철을 버텼어. 네 아버지는 세상의 낮을 한 철 지킨 거야. 기록은 그렇게 남지 않았지만. / 담보물은 보전되어야 해. 만기까지 여든세 날. 그동안 너는 이 방에서 안전할 거다.']],
      ['seon','세온','싫어요.'],
      ['orban','대서기장 오르반','그렇겠지. 담보물은 다치지 않게. 나머지는 장부대로. …(등 뒤 벽이 붉어진다. 종이 타는 냄새.) 세라핀.'],
      ['serafin','세라핀',['(세라핀이 벽을 태우고 들어온다. 장부문을 긁어 없앤 손바닥 위에서, 장부 없이 불이 타고 있다.) 첫 장을 넘기게 했구나. 보고 싶었어. 우리가 천 년 동안 못 본 장을.']],
      ['lena','레나','언니, 내가 연 게 아니야. 이 아이가 넘겼어. 이 아이가 담보라면, 이 아이를 걸고 빛을 빌린 건 우리야. 이 아이가 아니라.'],
      ['serafin','세라핀','그러니까, 레나. 우리 빚을 저 아이가 지는 거야. 저 아이가 있는 한. …비켜.'],
      ['seon','세온','(불이 책으로 날아간다. 물 위의 기름처럼 그냥 거기 떠 있다가 꺼진다. 책은 타지 않는다.)'],
      ['orban','대서기장 오르반','정본은 여기서 타지 않아. 이 책은 우리가 쓴 게 아니거든. 우리는 따라 쓸 뿐이지.'],
      ['bran','브란','(세라핀이 짧고 검은 칼을 뽑는 순간, 브란의 사슬이 그 손목을 감는다. 칼이 떨어진다.)'],
      ['goram','고람','(세온을 자루처럼 어깨에 얹고 불타는 벽의 틈으로 뛴다.) 크론족은 불에 강해.']],
      go:{map:'c9arch',c:6,r:18},hint:'불타는 서고를 오른쪽 끝 975 쇠사다리까지 · 타는 장부를 거두면 묶여 있던 빛이 풀려난다'},
    {id:'arch2',when:{map:'c9arch',x:[86,99]},scene:[
      ['seon','세온','(서가 몇 줄이 순식간에 불기둥이 되었다. 장부가 하나 탈 때마다 한숨 같은 소리가 나고, 빛 부스러기가 풀려나 천장으로 올라간다. 저 빛 하나하나가 누군가의 이름이었고, 누군가의 겨울이었다.)'],
      ['orban','대서기장 오르반','(오르반은 불길 너머에서도 여전히 온화하다.) 서고의 수로를 막아라. 양쪽 끝 모두.'],
      ['serafin','세라핀','레나!'],['lena','레나','(레나는 언니의 목소리에 한 번 멈췄다가, 다시 뛴다. 돌아보지 않는다. 품에는 검은 천으로 싼 보전 장부가 있다.)']]},
    {id:'canal',when:{map:'c9canal'},scene:[
      ['seon','세온','(물은 올 때보다 높다. 가슴까지 찬다. 불 위를 지나온 물이라 뜨뜻하다. 재 가루 사이로 빛을 품은 종이 조각이 먹물에 빨려 들어간다.)'],
      ['lena','레나','남쪽으로. 왔던 광장 덮개까지 가야 해.']],fn:()=>{chs('c9').fireX=-60;},hint:'뒤에서 불길이 따라온다 · 오른쪽(남쪽)으로'},
    {id:'pincer',when:{map:'c9canal',x:[110,129]},scene:[
      ['seon','세온','(981. 세온이 썰물 동굴에서 발견된 해. 그 칸에서 아주 조금 느려졌다가, 다시 걷는다. 990에서 빛이 보인다. 앞에는 추심관의 등롱 셋, 뒤에는 바닥을 기는 붉은 불.)'],
      ['bran','브란','다른 길은?'],['lena','레나','없어. 이 년 동안 찾았어. 이 수로에는 끝이 두 개뿐이야.'],
      ['seon','세온','(바로 앞의 검은 수면이 부풀어 오른다. 먹물보다 검은 것이 물 위로 올라온다. 열 살쯤 된 여자아이 모양의 녹틸이다. 얼굴이 있어야 할 자리는 매끈한 어둠뿐인데, 그 어둠이 세온을 보고 있다.)'],
      ['bran','브란','돌아가. 세온, 뒤로.'],
      ['seon','세온','(녹틸이 왼쪽 벽 아래, 물에 잠긴 곳을 본다. 세온을 보고, 다시 벽을 본다. 무언가를 가리키는 아이처럼.)'],
      ['lena','레나','구멍이 있어. 물 아래에. 사람 하나 지나갈 만한. 이 년 동안… 나는 수면 위만 찾았어.'],
      ['bran','브란','녹틸은 길을 내지 않아. 녹틸은 거둬. 그것뿐이야.'],
      ['inkgirl','작은 녹틸',['이쪽.','(세온만 들을 수 있을 만큼 작게) 주인님이 기다리는 사람.']]],finish:true}],
  finish:{xp:11000,coin:4000,items:[['inkvial',8]],sub:'"주인님이 기다리는 사람."',info:'담보물 제1호를 보았다'},
  post(dt){const st=chs('c9');if(M.id==='c9canal'&&st.b.canal&&!st.b.pincer&&S.state==='play'){st.fireX=(st.fireX||-60)+26*dt;
      if(P.x<st.fireX+12){hurtPlayer(60,st.fireX-20,true);P.x=Math.max(P.x,st.fireX+14);}}},
  things(cam){const st=chs('c9');
    if(M.id==='c9origin'){const X=11*TS+8-cam.x,Y=11*TS-cam.y;g.fillStyle='#3a3028';g.fillRect(X-10,Y-24,20,24);g.fillStyle='#fff8d8';g.fillRect(X-16,Y-32,32,8);g.fillStyle='rgba(255,250,220,0.5)';
      for(let i=0;i<4;i++)g.fillRect(Math.round(X-12+i*7),Math.round(Y-40-((S.time*10+i*7)%24)),5,1);}
    if(M.id==='c9canal'&&st.b.canal&&!st.b.pincer){const X=(st.fireX||0)-cam.x;const gr=g.createLinearGradient(X-60,0,X+14,0);gr.addColorStop(0,'rgba(255,90,30,0.9)');gr.addColorStop(1,'rgba(255,90,30,0)');g.fillStyle=gr;g.fillRect(X-60,0,74,H);
      for(let i=0;i<10;i++){g.fillStyle='#ffd07a';g.fillRect(Math.round(X-6+Math.sin(S.time*9+i)*5),Math.round(H-20-((S.time*60+i*23)%120)),2,3);}}
    if(M.id==='c9canal'&&st.b.pincer){const F2=frames('warden');for(const c of [124,126,128])draw(g,F2.idle0,c*TS-CGX-cam.x,19*TS-CGY+1-cam.y,true);
      const G2=frames('inkgirl');draw(g,G2.idle0,116*TS-CGX-cam.x,19*TS-CGY+1-cam.y+10,true);}
    if(M.years)for(const [c,yr] of M.years){g.fillStyle='#6a6a8a';g.font='bold 7px '+F;g.fillText(String(yr),Math.round(c*TS-cam.x),Math.round(8*TS-cam.y));}},
  lights(cam){const st=chs('c9');if(M.id==='c9origin')light(11*TS+8-cam.x,10*TS-20-cam.y,110,'rgba(255,248,220,A)');
    if(M.id==='c9canal'&&st.b.canal&&!st.b.pincer)light((st.fireX||0)-20-cam.x,14*TS-cam.y,140,'rgba(255,120,50,A)');
    if(M.id==='c9canal'&&st.b.pincer)light(126*TS-cam.x,17*TS-cam.y,80,'rgba(255,220,140,A)');}
});
