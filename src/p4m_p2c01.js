/* ===== 2부 「긴 밤」 1장 「두 번째 밤」 ===== */
defTheme('lusen_dusk',{sky:['#3a2a4a','#e88a5a'],far:['#4a3448','#6a4450'],shape:'waves',tiles:{top:'#8a7a6a',topLt:'#a8987e',body:'#4a4038',bodyLt:'#5a4e44',bodyDk:'#2a241e'},accent:'#ffc88a',part:{kind:'drift',col:'#ffe0c0',sp:0.1,size:1},lightCol:'rgba(255,200,140,A)',sun:'#ff9a4a'});
defTheme('lusen_tower',{sky:['#2a2030','#5a3a40'],far:['#3a2e36','#4a3a40'],shape:'cave',tiles:{top:'#6a5a4a',topLt:'#8a7a64',body:'#3a3028',bodyLt:'#4a3e34',bodyDk:'#201a14'},accent:'#ffd08a',lightCol:'rgba(255,200,130,A)'});
defTheme('lusen_night',{sky:['#04060e','#0c1424'],far:['#0e1626','#16203a'],shape:'ice',tiles:{top:'#c8dce8',topLt:'#eef6fa',body:'#3a4a5a',bodyLt:'#4a5a6a',bodyDk:'#1e2a36'},accent:'#ffb070',part:{kind:'fall',col:'#e8f0ff',sp:0.08,size:1},lightCol:'rgba(255,170,100,A)',stars:true,grass:'#8a7a4a'});
RAMPS.icen={base:'norm',ramp:['#0e1a2a','#5a8ab0','#e0f4ff']};RAMPS.frostbat={base:'bat',ramp:['#0e1420','#4a6a8a','#c8e8ff']};
const G9=gearSet(9,30,['얼음 깨는 갈고리','항구 닻 사슬','등대지기 모자','긴 밤 외투','방파제 장화','살구빛 반지'],['#e0e8f0','#7a90a8','#2a3a4e']);
defMob('icen',{name:'얼음 녹틸',lv:31,hp:3400,atk:140,xp:900,coin:[220,330],vk:'icen',s:1.25,spd:40,drops:[['heatst',0.4],['inkvial',0.08],[G9.coat,0.012],[G9.hat,0.012],[G9.chain,0.008]]});
defMob('frostbat',{name:'서리 박쥐',lv:31,hp:2500,atk:132,xp:820,coin:[210,320],vk:'frostbat',bw:22,bh:14,spd:100,fly:true,drops:[['inkvial',0.08],[G9.ring,0.01],[G9.boots,0.012],[G9.hook,0.008]]});
Object.assign(NPCNAME,{lusenfolk:'루센 사람'});
addEntry('c12hall',{c:4,r:16,to:'p2c1tower',label:'봄 · 루센에서 깨어나다',hidden:()=>!chDone('c12')});
const p2b=(id)=>bDone('p2c1',id);
chapter({id:'p2c1',num:'2부 「긴 밤」 · 1장',title:'두 번째 밤',short:'2부 1장',prev:'c12',home:'p2c1tower',
  party:st=>st.b.hands?[{id:'miru',sc:0.82,glow:st.b.sunset?'255,170,120':'255,190,140'}]:[],
  maps:[
    {id:'p2c1tower',name:'루센 등대 · 등실과 부엌',cols:50,rows:24,theme:'lusen_tower',bright:0.45,safe:true,ceil:2,ground:21,solids:[[2,12,40,12]],climbs:[[43,12,20,'H']],plats:[[41,46,12]],
      props:[[8,'shelf',11],[34,'lamp',11],[12,'fire'],[26,'stall']],start:{c:8,r:11},
      npcs:[{id:'miru',c:20,r:20,sc:0.82,glow:'255,190,140',showIf:()=>!p2b('hands')||p2b('reed3')}],portals:[{c:47,r:20,to:'p2c1port',label:'방파제로',need:'hands'},{c:3,r:20,to:'p2c1reed',label:'갈대밭으로',need:'sunset'}]},
    {id:'p2c1port',name:'루센 방파제 · 마지막 해',cols:90,rows:22,theme:'lusen_dusk',bright:0.7,safe:true,ground:18,props:[[10,'house'],[22,'house'],[34,'stall'],[60,'lamp'],[72,'lamp'],[84,'rock']],start:{c:3,r:17},
      portals:[{c:2,r:17,to:'p2c1tower',label:'등대로'}]},
    {id:'p2c1reed',name:'얼어붙는 루센 갈대밭',cols:130,rows:24,theme:'lusen_night',bright:0.08,ground:21,solids:[[30,19,36,20],[78,19,86,20]],plats:[[10,24,16],[44,60,15],[92,108,15],[62,74,11]],climbs:[[14,16,20],[50,15,20],[96,15,20],[66,11,14]],
      props:[[6,'fire'],[40,'rock'],[58,'fire'],[88,'rock'],[118,'fire']],start:{c:4,r:20},portals:[{c:2,r:20,to:'p2c1tower',label:'등대로'}],
      spawns:[[20,20,'icen'],[28,17,'frostbat'],[50,14,'icen'],[68,10,'frostbat'],[74,20,'icen'],[98,14,'frostbat'],[104,20,'icen'],[122,20,'frostbat']]}],
  beats:[
    {id:'start',when:{map:'p2c1tower'},card:true,cur:'seon',fn:()=>{P.cur='seon';},scene:[
      ['seon','세온','(세온이 제8조로 계약을 고친 뒤, 해는 반년은 녹스에, 반년은 아르타에 머물게 되었다. 해가 없는 동안 옅어져 사라지던 세온은 봄이 오자 루센 첫 등대에서 다시 눈을 떴다.)'],
      ['miru','미루','카논의 브란 아저씨한테 편지가 왔어요! 장부원이 무너져서 아저씨랑 레나 언니가 새 장부를 쓰고 있대요. 세라핀 언니는 지하 감옥에 있고, 두 번째 긴 밤은 추분에 온대요. 마지막 줄에… \'둘 다 남의 몸빛을 건드리지 마라\'고 적혔네요.']],hint:'등실의 큰 렌즈를 닦자 · ↑'},
    {id:'echo',when:{map:'p2c1tower',at:{c:34,r:11,label:'큰 렌즈'}},scene:[
      ['echo','에코','(렌즈 그늘에서 미루의 목소리를 똑같이 흉내 내며) 오늘도 걸게요. 내일도 걸게요. 그러니까 흩어지지 마세요… 미안해요, 오늘은 조금만이에요.']],hint:'부엌의 미루에게'},
    {id:'hands',when:{map:'p2c1tower',talk:'miru'},scene:[
      ['seon','세온','(부엌으로 내려가 미루의 양손을 붙잡는다) 미루, 손등 보여 줘! 처음 만났을 때 등잔처럼 빛나던 손등이 왜 이렇게 하얗고 투명해졌어?! 지난 겨울에 몇 번이나 네 몸빛을 나한테 건 거야?!'],
      ['miru','미루','…아흔 번이요. 동지부터 봄까지 매일 밤 한 번씩. 내가 안 걸어 주면 세온이 안개처럼 흩어지잖아요. 브란 아저씨 빛은 안 닿고 내 빛만 닿았어요. 할머니는 주면 반드시 받아야 한다고 했지만, 난 아무것도 안 받을 거예요. 이름 걸어 주는 건 빚이 아니니까.']],hint:'방파제로 · 오른쪽 아래 문'},
    {id:'sunset',when:{map:'p2c1port',x:[68,86]},fn:()=>{MAPS.p2c1port.bright=0.06;MAPS.p2c1port.theme='lusen_night';lvKey=-1;},scene:[
      ['seon','세온','(추분 저녁, 해가 바다 너머로 완전히 지며 반년의 밤이 다시 시작됐다. 해가 사라지자 세온의 손이 연기처럼 옅어졌다. 미루가 이를 악물고 제 몸빛을 걸자 겨우 형체가 돌아왔다.)'],
      ['seon','세온','제발 반만 걸어, 미루. 네 남은 빛으론 반년 못 버텨. 흩어지지만 않게 딱 반만…!'],
      ['miru','미루','알았어요. 대신 내가 없을 때 절대 흩어지지 마요. 사실 솔타르의 할머니한테 편지가 왔어요. 상회 빛을 나눠 줄 테니 오라고. 한 번도 공짜로 준 적 없는 분이 왜 그러는지 가서 확인해야 해요.']],
      toast:'두 번째 밤 · 등대의 기름이 떨어지면 갈대를 태운다',hint:'등대 아래층 왼쪽 문 → 얼어붙는 갈대밭에서 갈대를 베어 오자'},
    {id:'reed1',when:{map:'p2c1reed',at:{c:22,r:15,label:'갈대 묶음'}},scene:[]},
    {id:'reed2',when:{map:'p2c1reed',at:{c:70,r:10,label:'갈대 묶음'}},scene:[]},
    {id:'reed3',when:{map:'p2c1reed',at:{c:124,r:20,label:'갈대 묶음'}},scene:[],items:[['heatst',3]],hint:'갈대를 등대로 가져가자'},
    {id:'letter',when:{map:'p2c1tower',talk:'miru'},scene:[],hint:'에코가 창가로 간다 · 렌즈 앞으로'},
    {id:'ship',when:{map:'p2c1tower',at:{c:34,r:11,label:'남쪽 창'}},scene:[
      ['seon','세온','(그날 밤, 얼음 바다 너머로 반딧 상회의 살구꽃 돛을 단 배 한 척이 등불도 없이 미끄러져 항구에 닿았다. 갑판에는 사람도, 그림자도 없이 모자 하나와 상자 하나만 덩그러니 놓여 있었다.)']],finish:true}],
  finish:{xp:22000,coin:7000,items:[['inkvial',8]],sub:'불 꺼진 반딧 상회의 배가 루센에 닿았다. 아무도 내리지 않았다.',info:'2부 「긴 밤」 시작'},
  post(dt){const st=chs('p2c1');if(!st.done&&st.b.start&&!st.b.hands&&P.cur!=='seon')P.cur='seon';},
  things(cam){
    if(M.id==='p2c1tower'){const X=34*TS+8-cam.x,Y=12*TS-cam.y;g.fillStyle='#6a5a3a';g.fillRect(Math.round(X-14),Math.round(Y-30),28,30);g.fillStyle='rgba(255,230,170,0.8)';g.fillRect(Math.round(X-10),Math.round(Y-26),20,18);
      g.fillStyle='rgba(255,255,255,0.6)';g.fillRect(Math.round(X-8),Math.round(Y-24),3,10);
      if(!bDone('p2c1','echo')||bDone('p2c1','reed3')){const E=frames('echo');g.globalAlpha=0.85;draw(g,E.idle0,X+20-CGX,Y-CGY+1,true);g.globalAlpha=1;}}
    if(M.id==='p2c1port'){const st=chs('p2c1');for(let i=0;i<46;i++){const x=(8+h2(i,4)*62)*TS-cam.x,y=18*TS-cam.y,h=14+h2(i,6)*6;g.fillStyle=['#3a3040','#4a3a38','#2e3438'][i%3];g.fillRect(Math.round(x),Math.round(y-h),8,h);g.fillStyle='#c8a890';g.fillRect(Math.round(x+1),Math.round(y-h-5),6,5);
        if(st.b.sunset&&i%4===0){g.fillStyle='#ffb070';g.fillRect(Math.round(x+3),Math.round(y-h-12),2,4);}}}},
  lights(cam){if(M.id==='p2c1port'&&chs('p2c1').b.sunset){for(let i=0;i<46;i+=4)light((8+h2(i,4)*62)*TS-cam.x,16*TS-cam.y,30,'rgba(255,170,100,A)');light(84*TS-cam.x,4*TS-cam.y,120,'rgba(255,230,170,A)');}
    if(M.id==='p2c1tower')light(34*TS+8-cam.x,11*TS-cam.y,90,'rgba(255,220,160,A)');}
});
