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
      ['lena','레나','대원장 정본이야. 지금 빌려지고 있는 빛이 적히는 책. 세상 모든 손바닥에서, 누가 등잔 하나를 켤 때마다 여기에 한 줄이 새겨져.'],
      ['lena','레나','나는 못 넘겨. 희년회에서도 정본의 첫 장을 본 사람은 없어. 우리가 가진 판본은 첫 장이 다 찢겨 있었거든.']],
      hint:'받침대의 책 앞에서 '+KT.up},
    {id:'page',when:{map:'c9origin',at:{c:11,r:10,label:'첫 장을 넘긴다'}},cur:'seon',scene:[
      ['lena','레나','\'해 대여 원약. 빌리는 자, 아르타의 백성. 빌려주는 자, 녹스의 왕 아우르. 빌리는 것, 해 하나. 기한, 천 번째 셈날. 이 약속을 지키기 위하여 다음을 맡긴다.\''],
      ['seon','세온','(담보: 세온.) 아니에요. 하멜 할아버지가 지어 준 이름이에요. …그리고 이거, 제 글씨예요.'],
      ['orban','오르반','담보물이 제 발로 금고에 걸어 들어왔군. 덕분에 수고를 덜었다. 나는 너를 아주 오래 기다렸지.'],
      ['bran','브란','아버지는요.'],
      ['orban','오르반','오웬. 등잔 이천사백 개분. 그 빛으로 쪽마루 7번가가 겨울 한 철을 났지. 기록에는 그렇게 남지 않았지만, 네 아버지는 세상의 낮을 한 철 지킨 거야.'],
      ['serafin','세라핀','(벽 자체를 태우며 들어와) 비켜, 레나. 저 아이가 살아 있는 한, 우리 빚을 저 아이가 지게 되는 거야.'],
      ['lena','레나','손바닥에 장부문이 있는데 거기 아무것도 안 적혀 있어. 빌린 것도 없고 갚을 것도 없어. 이 아이를 걸고 빛을 빌린 건 우리지 이 아이가 아니야!'],
      ['goram','고람','(세온을 어깨에 들쳐 메며) 크론족은 불에 강해. 뛴다!']],
      go:{map:'c9arch',c:6,r:18},hint:'불타는 서고를 오른쪽 끝 975 쇠사다리까지 · 타는 장부를 거두면 묶여 있던 빛이 풀려난다'},
    {id:'arch2',when:{map:'c9arch',x:[86,99]},scene:[
      ['orban','오르반','(등 뒤의 불길을 뚫고 또렷한 목소리로) 서고의 수로를 막게. 양쪽 끝 모두.'],
      ['serafin','세라핀','레나!'],
      ['seon','세온','(레나의 발걸음이 딱 한 번 멈칫했다.)']]},
    {id:'canal',when:{map:'c9canal'},scene:[
      ['lena','레나','남쪽이야. 왔던 길로 돌아가자. 광장 덮개까지!']],fn:()=>{chs('c9').fireX=-60;},hint:'뒤에서 불길이 따라온다 · 오른쪽(남쪽)으로'},
    {id:'pincer',when:{map:'c9canal',x:[110,129]},scene:[
      ['seon','세온','(앞에는 등롱, 뒤에는 불길, 양옆은 매끈한 돌벽이었다. 두 걸음 앞의 검은 수면이 둥글게 부풀어 올랐다. 세온의 가슴에도 미치지 않는, 작은 녹틸이었다.)'],
      ['bran','브란','세온, 뒤로 물러나.'],
      ['lena','레나','구멍이 있어. 물 아래에, 사람 하나 지나갈 만한 구멍이 있어. 이 년 동안 나는…… 물 위만 찾았던 거야.'],
      ['bran','브란','녹틸은 길을 내지 않아. 그저 빛을 거둘 뿐이야.'],
      ['echo','작은 녹틸','이쪽. (고개를 살짝 기울이며, 오직 세온의 귀에만 들릴 만큼 작게) 주인님이 기다리는 사람.']],finish:true}],
  finish:{xp:11000,coin:4000,items:[['inkvial',8]],sub:'"주인님이 기다리는 사람."',info:'담보물 제1호를 보았다'},
  post(dt){const st=chs('c9');if(M.id==='c9canal'&&st.b.canal&&!st.b.pincer&&S.state==='play'){st.fireX=(st.fireX||-60)+26*dt;
      if(P.x<st.fireX+12){hurtPlayer(60,st.fireX-20,true);P.x=Math.max(P.x,st.fireX+14);}}},
  things(cam){const st=chs('c9');
    if(M.id==='c9origin'){const X=11*TS+8-cam.x,Y=11*TS-cam.y;StoryArt.lectern(X,Y,42,46);g.fillStyle='rgba(255,250,220,0.5)';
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
