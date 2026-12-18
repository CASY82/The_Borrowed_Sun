/* ===== 1부 10장 「등불을 끄면」 ===== */
defTheme('kron_old',{sky:['#06060a','#10100c'],far:['#0e0e10','#16140e'],shape:'cave',tiles:{top:'#3a3630',topLt:'#55504a',body:'#1e1c18',bodyLt:'#2a2620',bodyDk:'#0e0c0a'},accent:'#6a4a3a',part:{kind:'drift',col:'#c8d8d0',sp:0.1,size:1},lightCol:'rgba(255,150,90,A)'});
defTheme('deepsea',{sky:['#020814','#04101e'],far:['#06142a','#081a30'],shape:'waves',tiles:{top:'#c8b890',topLt:'#e8d8b0',body:'#3a3428',bodyLt:'#4a4234',bodyDk:'#1e1a14'},accent:'#8ad0ff',part:{kind:'drift',col:'#6ab0e0',sp:0.15,size:1},lightCol:'rgba(255,230,180,A)'});
defTheme('irene',{sky:['#020206','#06060c'],far:['#08080e','#0c0c14'],shape:'cave',tiles:{top:'#1a1a22',topLt:'#2a2a34',body:'#0e0e14',bodyLt:'#16161e',bodyDk:'#06060a'},accent:'#c8d0ff',lightCol:'rgba(200,210,255,A)'});
RAMPS.tbat={base:'bat',ramp:['#0e1a1a','#3a6a6a','#a8e0d8']};RAMPS.coldn={base:'norm',ramp:['#101014','#3a3a44','#8a8a98']};
RAMPS['npc:echo']={base:'mia',ramp:['#020204','#0a0a12','#16161e']};
const G7=gearSet(7,24,['옛길 갈고리','열석 굳은 사슬','크론 옛 투구','소금기 외투','모래 장화','메아리 반지'],['#a8c8c0','#5a8a80','#1e3a34']);
defMob('tbat',{name:'옛길 박쥐',lv:24,hp:1500,atk:100,xp:560,coin:[160,250],vk:'tbat',bw:22,bh:14,spd:95,fly:true,drops:[['inkvial',0.08],[G7.ring,0.01],[G7.boots,0.012],[G7.hook,0.008]]});
defMob('coldn',{name:'식은 열석 녹틸',lv:25,hp:2100,atk:108,xp:620,coin:[170,260],vk:'coldn',s:1.4,spd:40,drops:[['heatst',0.5],['inkvial',0.08],[G7.coat,0.012],[G7.hat,0.012],[G7.chain,0.008]]});
defLook('ina',{hs:'bob',hair:['#2a2a3a','#1a1a26','#0e0e16'],coat:['#6a7a9a','#4a5a7a','#2a3a52'],skin:['#e8dcd4','#c8b8ac','#8e7e74']});
Object.assign(NPCNAME,{echo:'에코',aur:'아우르'});RAMPS['npc:aur']=RAMPS['npc:echo'];
addEntry('c9canal',{c:116,r:18,to:'c10tun',label:'물 아래 구멍',hidden:()=>!chDone('c9')});
chapter({id:'c10',num:'1부 「만기」 · 10장',title:'등불을 끄면',short:'10장',prev:'c9',home:'inkgol',
  party:st=>[{id:'miru',sc:0.82,glow:'255,190,140'},{id:'lena'},{id:'goram',sc:1.25,stone:true},{id:'echo',sc:0.85}],
  maps:[
    {id:'c10tun',name:'크론족의 옛길',cols:130,rows:24,theme:'kron_old',bright:0.1,ceil:2,ground:21,solids:[[30,19,40,20],[70,18,82,20]],plats:[[10,26,16],[44,62,15],[86,104,15],[56,70,10]],climbs:[[14,16,20],[50,15,20,'H'],[92,15,20],[60,10,14]],
      props:[[8,'rock'],[24,'crystal'],[48,'rock'],[66,'crystal'],[96,'rock'],[112,'crystal']],start:{c:4,r:20},
      spawns:[[20,20,'coldn'],[36,17,'tbat'],[54,14,'coldn'],[64,9,'tbat'],[78,17,'coldn'],[94,14,'tbat'],[100,20,'coldn'],[116,20,'tbat']]},
    {id:'c10sea',name:'속바다 밑바닥',cols:110,rows:20,theme:'deepsea',bright:0.02,ground:17,solids:[[30,16,34,16],[64,16,70,16]],start:{c:4,r:16},extra:{bigLamp:true}},
    {id:'c10irene',name:'이렌',cols:90,rows:22,theme:'irene',bright:0.07,safe:true,ground:19,plats:[[20,36,14],[54,70,14]],climbs:[[22,14,18,'H'],[68,14,18,'H']],props:[[12,'ruin'],[30,'ruin'],[46,'pillar'],[60,'ruin'],[80,'ruin']],start:{c:4,r:18},extra:{noLamp:true}}],
  beats:[
    {id:'start',when:{map:'c10tun'},card:true,scene:[
      ['lena','레나','보전 장부 구석에 날짜를 셌어. 만기인 천 번째 셈날까지 이제 여든세 날 남았어.']],hint:'작은 녹틸을 따라 옛길을 내려가자'},
    {id:'name',when:{map:'c10tun',x:[60,80]},scene:[
      ['miru','미루','(작은 녹틸에게 반딧족처럼 손등을 내밀며) 넌 이름이 뭐야? 난 미루야. 남의 목소리를 메아리처럼 따라 하니까… \'에코\'라고 부를까?'],
      ['echo','에코','(잠시 멈췄다가 처음으로 자기 의지로) …에코.']]},
    {id:'wall',when:{map:'c10tun',x:[118,128]},scene:[
      ['seon','세온','(옛길 끝에는 속바다의 거대한 물벽이 막고 있었다. 레나가 빌린 등잔을 끄고 세온이 진짜 햇빛을 손바닥에 띄우자, 물벽이 길을 열어 주며 바다 밑 깨진 유리 돔 도시 \'이렌\'이 나타났다.)']],
      go:{map:'c10sea',c:4,r:16},cur:'seon',hint:'세온의 빛으로 바다를 밀어내며 걷자 · 광이 다 닳으면 처음부터 · 멈추지 말고'},
    {id:'sea',when:{map:'c10sea',x:[100,109]},scene:[],go:{map:'c10irene',c:4,r:18}},
    {id:'sleep',when:{map:'c10irene',x:[14,40]},scene:[],hint:'돔의 서 있는 벽에 새겨진 글자 앞에서 ↑'},
    {id:'list',when:{map:'c10irene',at:{c:46,r:18,label:'벽의 글자'}},scene:[],hint:'에코가 서 있는 돌더미 앞에서 ↑'},
    {id:'ina',when:{map:'c10irene',at:{c:76,r:18,label:'돌더미'}},scene:[
      ['lena','레나','세상에… 여기 잠든 사람들은 다 천 년 전 해를 따라 녹스에서 건너온 사람들이야! 500년째 검은 산호 속에서 잠들어 있어.'],
      ['seon','세온','저기 봐요, 산호 속에 열두 살쯤 된 여자아이가 잠들어 있는데… 그림자가 없어요. 그리고 에코가 그 아이 머리맡에 똑같은 모양으로 서 있어요!'],
      ['seon','세온','(그때 돔 한가운데에 늙은 해처럼 흐릿한 거인, 녹스의 파수꾼 \'아우르\'가 나타났다.)'],
      ['aurg','아우르','기다렸다, 담보의 아이여. 만기의 날, 하늘의 \'일식궁\'에서 빌린 쪽(아르타)과 빌려준 쪽(녹스)의 두 장부가 맞대어진다.'],
      ['aurg','아우르','그런데 불을 든 여자(세라핀)가 불씨 장부를 들고 일식궁으로 오르고 있다. 경고하노니, 두 장부 중 하나라도 불에 타면… 해의 약속도, 두 세계도 함께 타 버린다. 어서 일식궁으로 올라가라!']],finish:true}],
  finish:{xp:13000,coin:4500,items:[['inkvial',8]],sub:'먼 북쪽 하늘에서, 불씨 장부를 진 세라핀은 일식궁을 향해 한 칸 더 올랐다.',info:'에코가 동행한다'},
  post(dt){const st=chs('c10');if(M.id==='c10sea'&&S.state==='play'&&!st.b.sea){P.cur='seon';pressed.tag=false;const ch=C.seon;ch.L=Math.max(0,ch.L-2.4*dt);if(ch.D>0)ch.D=Math.max(0,ch.D-ch.D);
      for(const k of ['claim','sk1','sk2','sk3','sk4'])pressed[k]=false;if(ch.L<=0){S.flash=0.6;toast('빛이 꺼졌다… 물의 벽 앞으로 돌아왔다',2.6);ch.L=60;P.x=4*TS;P.y=17*TS-P.h;}}
    if(M.id==='c10sea'&&S.state==='play')C.seon.out=0;},
  things(cam){if(M.id==='c10sea'){const X=P.x+P.w/2-cam.x,Y=P.y+P.h/2-cam.y,r=26+C.seon.L*0.9;g.strokeStyle='rgba(140,210,255,0.55)';g.lineWidth=2;g.beginPath();g.arc(Math.round(X),Math.round(Y),r,0,7);g.stroke();g.lineWidth=1;
      for(let i=0;i<8;i++){const t=(S.time*0.3+i*0.13)%1;g.fillStyle='rgba(150,210,255,0.6)';g.fillRect(Math.round(X+Math.cos(i)*r*0.8),Math.round(Y+r-t*r*2),1,2);}
      const ex=P.x+P.face*90-cam.x;const E=frames('echo');g.globalAlpha=0.8;draw(g,E.idle0,ex-CGX,Y-20,P.face<0);g.globalAlpha=1;}
    if(M.id==='c10irene'){for(let i=0;i<120;i++){const c=2+h2(i,1)*86,X=c*TS-cam.x,gr=19*TS;const Y=(h2(i,3)<0.25&&c>20&&c<36?14*TS:h2(i,3)<0.45&&c>54&&c<70?14*TS:gr)-cam.y;const a=0.35+0.25*Math.sin(S.time*0.8+i);
      g.fillStyle='#16161e';g.fillRect(Math.round(X-6),Math.round(Y-6),12,6);g.fillStyle=`rgba(200,210,255,${a})`;g.fillRect(Math.round(X-2),Math.round(Y-5),4,3);}
      const X=76*TS-cam.x,Y=19*TS-cam.y;g.fillStyle='#1e1e26';g.fillRect(X-14,Y-10,28,10);g.fillStyle='rgba(220,230,255,0.7)';g.fillRect(X-4,Y-8,8,4);
      if(chs('c10').b.list){const E=frames('echo');draw(g,E.idle0,X+8-CGX,Y-CGY+1,true);}}},
  lights(cam){if(M.id==='c10irene'){for(let i=0;i<120;i+=3){const c=2+h2(i,1)*86;light(c*TS-cam.x,19*TS-6-cam.y,20,'rgba(190,200,255,A)');}}}
});
