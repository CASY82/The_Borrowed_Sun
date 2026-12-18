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
      ['lena','레나','이건 대원장 정본이야! 지금 이 순간 빌려지는 빛이 실시간으로 적히고 있어. 평소엔 아무도 첫 장을 못 넘기지만… 세온, 네가 손을 대 봐!']],
      hint:'받침대의 책 앞에서 ↑'},
    {id:'page',when:{map:'c9origin',at:{c:11,r:10,label:'첫 장을 넘긴다'}},cur:'seon',scene:[
      ['seon','세온','(세온이 손을 얹자 천 년 치 책장이 한꺼번에 넘어가며 맨 첫 장이 드러났다. 천 년 전 녹스와 맺은 첫 계약서. 그 순간 문이 열리며 대서기장 오르반이 들어왔고, 반대쪽 창문에서는 세라핀의 희년회가 불을 질렀다.)'],
      ['orban','오르반','마침내 담보가 제 발로 걸어 들어왔군. 세온, 넌 만기에 바쳐져 다음 천 년의 빛을 열어야 할 존재다!'],
      ['serafin','세라핀','그럴 순 없지, 오르반! 장부가 전부 타 버리면 빚도 끝이야! 레나, 이리 와!'],
      ['lena','레나','(보전 장부를 품에 안은 채 외치며) 안 돼, 언니! 장부를 태우면 진실도 같이 타 버려! 먼저 빠져나가야 해!'],
      ['goram','고람','크론족은 불에 강해! 세온, 내 어깨에 타! 수로로 뛴다!']],
      go:{map:'c9arch',c:6,r:18},hint:'불타는 서고를 오른쪽 끝 975 쇠사다리까지 · 타는 장부를 거두면 묶여 있던 빛이 풀려난다'},
    {id:'arch2',when:{map:'c9arch',x:[86,99]},scene:[]},
    {id:'canal',when:{map:'c9canal'},scene:[],fn:()=>{chs('c9').fireX=-60;},hint:'뒤에서 불길이 따라온다 · 오른쪽(남쪽)으로'},
    {id:'pincer',when:{map:'c9canal',x:[110,129]},scene:[
      ['seon','세온','(가슴까지 차오른 뜨거운 먹물 수로. 앞에서는 오르반의 추심관들이, 뒤에서는 세라핀의 불길이 조여 왔다. 꼼짝없이 갇힌 순간, 물속에서 아이 키만 한 작은 녹틸이 나타나 벽의 숨겨진 구멍을 가리켰다.)'],
      ['bran','브란','녹틸이 우리를 안내한다고?! 함정일 수도 있어!'],
      ['echo','작은 녹틸','(오직 세온에게만 들릴 만큼 작은 목소리로) …주인님이 기다리는 사람. 이쪽.'],
      ['seon','세온','믿어도 돼요! 저 아이, 우리를 구해 주려는 거예요. 물속 구멍으로 들어가요!']],finish:true}],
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
