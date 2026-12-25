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
      ['seon','세온','(차광력 1001년, 여름의 끝이었다. 해는 딱 반년만 머물다 녹스로 돌아간다. 세온은 매일 저녁 등대 난간에 해가 수평선에 닿는 자리를 표시하며 금을 하나씩 그었다.)'],
      ['miru','미루','편지예요. 카논에서 왔어요. 아저씨한테서. 그리고 이건……. (다른 봉투 하나를 얼른 품속에 넣으며) 이건 제 거예요.'],
      ['bran','브란','(브란의 편지) 카논에는 이제 장부원이 없다. 남은 사람들이 나에게 새 장부를 쓰라고 한다. 세라핀은 지하 감옥에 있다. 레나는 아직 그곳으로 내려가지 않았다.'],
      ['bran','브란','(브란의 편지) 두 번째 밤은 추분에 시작된다. 다만 두 사람 다, 절대 다른 사람의 몸빛을 건드리지 마라.'],
      ['seon','세온','(세온은 마지막 문장을 두 번이나 다시 읽었다. 그리고 조용히 편지를 접었다. 아무 말도 꺼내지 않았다. 아직은.)']],hint:'등실의 큰 렌즈를 닦자 · '+KT.up},
    {id:'echo',when:{map:'p2c1tower',at:{c:34,r:11,label:'큰 렌즈'}},scene:[
      ['echo','에코','(미루의 목소리로) 오늘도 걸게요. 내일도 걸게요. 그러니까 흩어지지 마세요. …오늘은 조금만이에요. 미안해요. 내일은 더 걸게요.'],
      ['seon','세온','언제 들은 거야?'],
      ['echo','에코','긴 밤에. 매일.']],hint:'부엌의 미루에게'},
    {id:'hands',when:{map:'p2c1tower',talk:'miru'},scene:[
      ['seon','세온','손 보여 줘.'],
      ['miru','미루','에코죠? 걔 진짜 별걸 다 따라 한다니까.'],
      ['seon','세온','(반딧족의 손등은 원래 등잔처럼 은은하게 빛났다. 하지만 지금 눈앞에 있는 것은 그저 평범한 손이었다.) 몇 번이었어?'],
      ['miru','미루','아흔 번이요. 동지부터 봄 해가 나올 때까지 매일 밤 한 번씩. 어둠 속에 두니까 자꾸 안개처럼 엷어지더라고요. 그래서 제가 이름을 걸었어요. 그랬더니 더는 안 엷어졌어요.'],
      ['seon','세온','왜 말 안 했어?'],
      ['miru','미루','말하면 못 하게 막을 거잖아요. 할머니는 빛을 주면 반드시 대가를 받아야 한대요. 근데 저는 할머니가 아니에요. 이름을 걸어 주는 건 빚이 아니에요.']],hint:'방파제로 · 오른쪽 아래 문'},
    {id:'sunset',when:{map:'p2c1port',x:[68,86]},fn:()=>{MAPS.p2c1port.bright=0.06;MAPS.p2c1port.theme='lusen_night';lvKey=-1;},scene:[
      ['seon','세온','(해의 마지막 가장자리가 수평선 아래로 사라졌다. 세온의 손이 보이지 않게 되었다. 단순히 날이 어두워져서가 아니었다. 그 순간, 따뜻한 온기가 그의 손을 꽉 잡았다.)'],
      ['seon','세온','놓아. 미루. 이번엔 반년이야. 지금 너한테 남은 걸 다 쏟아부어도 반년은 못 버텨.'],
      ['miru','미루','알아요. 그러니까 방법을 찾아야죠. 제가 다 쓰기 전에.'],
      ['seon','세온','반만. 꼭 필요한 만큼만 걸어. 엷어져도 돼. 그냥 흩어지지만 않게.'],
      ['miru','미루','알았어요. 반만. 대신 약속해요. 내가 옆에 없을 때 절대 흩어지지 마요.']],
      toast:'두 번째 밤 · 등대의 기름이 떨어지면 갈대를 태운다',hint:'등대 아래층 왼쪽 문 → 얼어붙는 갈대밭에서 갈대를 베어 오자'},
    {id:'reed1',when:{map:'p2c1reed',at:{c:22,r:15,label:'갈대 묶음'}},scene:[
      ['seon','세온','(밤이 시작된 지 열여드레째, 바다가 얼어붙기 시작했다. 아침이라고 부르는 시간마다 얼음의 테두리가 조금씩 넓어졌다.)']]},
    {id:'reed2',when:{map:'p2c1reed',at:{c:70,r:10,label:'갈대 묶음'}},scene:[
      ['seon','세온','(빌린 빛 없이 밤을 버티려면 갈대를 태워야 했다. 넌 빌리는 법만 알지, 갚는 법은 몰라. 오르마에서 사르가 했던 말이 떠올랐다.)']]},
    {id:'reed3',when:{map:'p2c1reed',at:{c:124,r:20,label:'갈대 묶음'}},scene:[
      ['seon','세온','(세온의 몸은 갈수록 엷어졌다. 갈대 다발이 어제보다 무거웠다.)']],items:[['heatst',3]],hint:'갈대를 등대로 가져가자'},
    {id:'letter',when:{map:'p2c1tower',talk:'miru'},scene:[
      ['miru','미루','할머니예요. 솔타르로 오라고 하셨어요. 가면 반딧 상회의 빛을 나눠 주겠대요. 세온한테도.'],
      ['seon','세온','가지 마.'],
      ['miru','미루','할머니는 평생 단 한 번도 무언가를 그냥 나눠 준 적이 없는 분이에요. 그런 할머니가 나눠 주겠다면, 나중에 누가 갚아야 할지까지 어딘가에 분명히 적혀 있다는 뜻이에요.'],
      ['miru','미루','그러니까 직접 가서 확인해야 해요. 도대체 뭐가 적혀 있는지.']],hint:'에코가 창가로 간다 · 렌즈 앞으로'},
    {id:'ship',when:{map:'p2c1tower',at:{c:34,r:11,label:'남쪽 창'}},scene:[
      ['seon','세온','(등대의 빛이 캄캄한 바다를 훑고 지나갔다. 배였다. 루센의 고깃배와는 비교도 안 될 만큼 거대한 범선, 돛에는 살구꽃 무늬. 그런데 배에는 불빛이 단 하나도 없었다.)'],
      ['seon','세온','(이윽고 커다란 배가 부두에 닿았다. 그리고 배에서는 끝내 아무도 내리지 않았다.)']],finish:true}],
  finish:{xp:22000,coin:7000,items:[['inkvial',8]],sub:'불 꺼진 반딧 상회의 배가 루센에 닿았다. 아무도 내리지 않았다.',info:'2부 「긴 밤」 시작'},
  post(dt){const st=chs('p2c1');if(!st.done&&st.b.start&&!st.b.hands&&P.cur!=='seon')P.cur='seon';},
  things(cam){
    if(M.id==='p2c1tower'){const X=34*TS+8-cam.x,Y=12*TS-cam.y;StoryArt.lens(X,Y,33,44);

      if(!bDone('p2c1','echo')||bDone('p2c1','reed3')){const E=frames('echo');g.globalAlpha=0.85;draw(g,E.idle0,X+20-CGX,Y-CGY+1,true);g.globalAlpha=1;}}
    if(M.id==='p2c1port'){const st=chs('p2c1');for(let i=0;i<46;i++){const x=(8+h2(i,4)*62)*TS-cam.x,y=18*TS-cam.y,h=14+h2(i,6)*6;StoryArt.person(i,x,y,h+9);
        if(st.b.sunset&&i%4===0){g.fillStyle='#ffb070';g.fillRect(Math.round(x+3),Math.round(y-h-12),2,4);}}}},
  lights(cam){if(M.id==='p2c1port'&&chs('p2c1').b.sunset){for(let i=0;i<46;i+=4)light((8+h2(i,4)*62)*TS-cam.x,16*TS-cam.y,30,'rgba(255,170,100,A)');light(84*TS-cam.x,4*TS-cam.y,120,'rgba(255,230,170,A)');}
    if(M.id==='p2c1tower')light(34*TS+8-cam.x,11*TS-cam.y,90,'rgba(255,220,160,A)');}
});
