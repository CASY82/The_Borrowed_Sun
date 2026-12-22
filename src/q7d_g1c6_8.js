/* ===== 2탄 1부 6~8장 (원고 06~08, 기획서 v1.5 5-1) =====
   6장 「녹스의 늦봄」: 이나·에코 합류(로스터 3, 편성 2칸 자유) · 공동 등잔대에서 동료 관리 창 · 녹스 서기의 해 양 표 대조 · 에코의 소리 조각 3개 · G03 · 첫 동료 장비.
   7장 「침묵의 관에서 깬 사람」: 꽃담 시점 + 손님 하제 · 얼음벽의 얼굴들 · 뼈배 세 척 깨우기 · 쪽지. 렌즈 박자 미리보기.
   8장 「마지막 등의 보증인」: 에이라 남단 추위 장판(미루 덮개) · 마지막 등 장부 · 브란의 세온 이야기(흑백 회상) · 브란이 꽃담에게 건넨다. */
const g6f=()=>chs('g1c6').flags;
function g2KillSum(kinds){const k=G2_KILLS();return kinds.reduce((a,id)=>a+(k[id]||0),0);}
/* 해 양 표 대조 (녹스 서기 12명의 셈) */
function g6Table(){talk('ina','이나',['녹스에 닿은 해는 작년의 아흔하나 푼. 아르타에 닿은 해는 여든아홉 푼이었고, 오늘 아침은 여든여덟. \'처음\'에서 떠날 때를 백 푼이라고 하자. 가장 많이 사라진 곳은 어디일까?'],[
  {label:'녹스와 아르타 사이 (두 푼)',fn:()=>talk('tesa','테사',['아니요. 그 두 푼은 지난 열두 해 동안 해마다 똑같이 줄어들던 몫이에요. 녹스에서 여기까지 오는 길 위에서 늘 그만큼이 덜어지거든요.'],null,g6Table)},
  {label:'아르타에서 하루 만에 (한 푼)',fn:()=>talk('tesa','테사',['그건 우리 아르타 안의 셈이에요. 무섭지만, 가장 큰 구멍은 아니에요.'],null,g6Table)},
  {label:'처음과 녹스 사이 (아홉 푼)',good:true,fn:()=>{g6f().table=1;talk('tesa','테사',['녹스 서기들이 잡아낸 이상은 그보다 훨씬 앞이에요. \'처음\'에서 출발한 해가 녹스에 닿기도 전에, 이미 아홉 푼이 사라져 있었어요.']);}}]);}
/* 에코의 소리 조각 셋 — 해가 지나간 길에서 담아 온 소리를 들은 차례대로 */
const G6_SND=['삐걱이며 크게 도는 소리','유리가 우는 높은 소리','젊고 지친 목소리'];
function g6Sound(){const f=g6f(),n=f.snd||0;if(n>=3){f.sound=1;return;}const order=[2,0,1].map(i=>i).filter(i=>i>=n);
  talk('echo','에코',[n===0?'(에코가 바닥에서 세 소리를 번갈아 낸다.) 들은 차례가 섞였어요. 처음 들은 것부터 골라 줘요.':'그다음은요.'],order.map(i=>({label:'「'+G6_SND[i]+'」',good:i===n,
    fn:()=>{if(i===n){f.snd=n+1;floats.push({x:P.x+5,y:P.y-20,t:'소리 조각 '+(n+1)+'/3',life:1,col:'#c8d8ff'});g6Sound();}else{f.snd=0;talk('echo','에코',['아니에요. 그 소리는 나중에 들렸어요. …처음부터 다시 들어 봐요.'],null,g6Sound);}}})));}
g2Chapter({id:'g1c6',num:'1부 「늦은 해」 · 6장',title:'녹스의 늦봄',short:'1부 6장',prev:'g1c5',
  maps:[
    {id:'g1c6kanon',name:'카논 · 공동 등잔대',cols:96,rows:22,theme:'g_plaza',bright:0.36,ground:18,safe:true,
      plats:[[22,34,15],[58,70,15]],props:[[6,'lamp'],[16,'house'],[30,'lamp'],[48,'house'],[76,'lamp'],[88,'house']],start:{c:5,r:17},
      npcs:[{id:'ina',c:42,r:17,before:'tableok'},{id:'echo',c:64,r:17,after:'lamp',before:'echo'},{id:'g2vend2',c:12,r:17}],
      portals:[{c:2,r:17,to:'g1c3hall',label:'회의장으로'},{c:93,r:17,to:'g1c6irene',label:'이렌 · 잠긴 돔으로 (배)',need:'soundok'}]},
    {id:'g1c6irene',name:'이렌 · 잠긴 돔',cols:100,rows:24,theme:'g_irene',bright:0.34,ground:20,
      plats:[[14,26,17],[36,48,17],[60,72,17],[80,92,17],[24,36,13],[66,78,13]],climbs:[[16,17,19],[70,17,19],[34,13,16],[76,13,16]],props:[[8,'pillar'],[30,'crystal'],[52,'pillar'],[74,'crystal'],[94,'pillar']],start:{c:4,r:19},
      npcs:[{id:'g2scribe',c:52,r:19,after:'gear'}],
      spawns:[[24,19,'g_dropd'],[40,19,'g_seamoth'],[64,19,'g_dropd'],[84,19,'g_seamoth'],[42,16,'g_dropd'],[86,16,'g_seamoth'],[30,12,'g_dropd'],[72,12,'g_seamoth']],
      portals:[{c:2,r:19,to:'g1c6kanon',label:'카논으로 (배)'},{c:97,r:19,to:'g2f_irene',label:'G03 · 이렌 앞바다 웅덩이'}]}],
  beats:[
    {id:'start',when:{map:'g1c6kanon'},card:true,scene:[],hint:'이나에게 말 걸기'},
    {id:'table',when:{map:'g1c6kanon',talk:'ina'},scene:[],
      fn:()=>g6Table(),hint:'녹스 서기의 표와 테사의 장부를 맞대 보자 — 해가 가장 많이 사라진 곳은?'},
    {id:'tableok',when:{map:'g1c6kanon',cond:()=>!!g6f().table},scene:[
      ['ina','이나','녹스 서기들이 잰 결과야. \'처음\'을 떠날 때 100이라면, 녹스에 닿을 땐 91, 아르타엔 88로 줄었어. \'처음\'과 녹스 사이 어딘가에서 누군가 빛을 빼가고 있어!']],
      fn:()=>{g2Join('ina');g2Banner('이나·에코 합류 · 로스터 3명');},toast:'이나·에코 합류 — 동료 셋, 편성 칸 둘',hint:'공동 등잔대(왼쪽)에서 누구와 갈지 고른다 · '+KT.g2Mates+' 동료 관리 창'},
    {id:'lamp',when:{map:'g1c6kanon',at:{c:30,r:17,label:'공동 등잔대 · 편성'}},scene:[],
      fn:()=>{S.win='g2mates';S.g2.mwTab=0;},hint:'편성 칸 1~2에 넣고 빼기 · 「장비」 탭에서 동료 장비 · 「행동 설정」 탭에서 성향'},
    {id:'echo',when:{map:'g1c6kanon',talk:'echo'},scene:[
      ['echo','에코','(해가 지나간 길에서 주워 온 소리를 들려준다 — 거대한 유리가 웅웅 울며 돌아가는 소리) …누가 기다리고 있어.']],fn:()=>g6Sound()},
    {id:'soundok',when:{map:'g1c6kanon',cond:()=>!!g6f().sound},scene:[],
      toast:'오른쪽 부두 → 이렌 · 잠긴 돔'},
    {id:'irene',when:{map:'g1c6irene',x:[6,20]},scene:[],hint:'돔 안과 앞바다(G03)의 고임 · 나방을 정리하자 (8)'},
    {id:'gear',when:{map:'g1c6irene',cond:()=>g2KillSum(['g_dropd','g_dropd16','g_seamoth','g_seamoth17','g_store15'])>=8},scene:[],
      fn:()=>{addItem('g2m_lcoat_02',1);addItem('g2m_tidebow_02',1);},toast:'동료 장비 2개 — '+KT.g2Mates+' 「장비」 탭',hint:'동료 장비는 새벽이 입지 못한다 · 무기는 그 동료만, 옷은 무게가 맞아야'},
    {id:'letter',when:{map:'g1c6irene',talk:'g2scribe'},scene:[
      ['g2scribe','녹스 서기','(이렌 돔에서 편지를 건네며) 에이라의 레나 님께서 보내신 급한 편지입니다. \'꽃담이 침묵의 관에서 깨어난 사람들과 함께 사라졌다\'고 합니다!']],finish:true}],
  finish:{coin:1600,items:[['hp2',6],['mp2',3]],sub:'해는 처음과 녹스 사이에서 이미 아홉 푼이 없었다.',info:'이나·에코 합류 · 동료 관리 창('+KT.g2Mates+') · 동료 장비 · 사냥터 G03'},
  guide(st){if(!st.b.lamp&&st.b.tableok)return {c:30,label:'등잔대'};if(!st.b.echo&&st.b.lamp)return {c:64,label:'에코'};if(!st.b.irene&&st.b.soundok&&M.id==='g1c6kanon')return {c:93,label:'부두'};return null;}});

/* ---------- 7장 · 꽃담 시점 ---------- */
g2Chapter({id:'g1c7',num:'1부 「늦은 해」 · 7장',title:'침묵의 관에서 깬 사람',short:'1부 7장',prev:'g1c6',pov:'kkotdam',g2party:st=>st.b.wake?['haze']:[],
  maps:[
    {id:'g1c7coffin',name:'에이라 · 침묵의 관',cols:100,rows:22,theme:'g_eira_hall',bright:0.28,ground:18,
      plats:[[20,30,15],[64,74,15]],props:[[10,'pillar'],[24,'bone'],[38,'pillar'],[46,'bone'],[60,'pillar'],[82,'bone'],[90,'pillar']],start:{c:5,r:17},
      npcs:[{id:'lena',c:9,r:17,before:'wake'},{id:'haze',c:56,r:17,before:'wake'}],
      portals:[{c:97,r:17,to:'g1c7bay',label:'뼈배 만으로',need:'faces'}]},
    {id:'g1c7bay',name:'에이라 · 뼈배 만',cols:122,rows:22,theme:'g_eira_ice',bright:0.5,ground:18,
      plats:[[14,26,15],[40,52,15],[60,70,15]],props:[[8,'rock'],[34,'bone'],[56,'rock'],[80,'ship'],[92,'ship'],[104,'ship'],[116,'lamp']],start:{c:4,r:17},
      npcs:[{id:'lena',c:116,r:17,after:'boat3'}],
      spawns:[[20,17,'g_icemoth'],[32,17,'g_icemoth'],[46,17,'g_icemoth'],[58,17,'g_icemoth'],[44,14,'g_icemoth'],[66,14,'g_icemoth'],[24,14,'g_icemoth']],
      portals:[{c:2,r:17,to:'g1c7coffin',label:'침묵의 관으로'}]}],
  beats:[
    {id:'start',when:{map:'g1c7coffin'},card:true,scene:[],hint:'꽃담 시점 · 관 사이를 지나 안쪽으로'},
    {id:'wake',when:{map:'g1c7coffin',x:[50,60]},flash:0.5,scene:[
      ['haze','하제','(관 뚜껑을 열고 맨발로 앉은 젊은 란 남자) 네가 먼저 깼구나. 내 이름은 하제, 란의 마지막 셈지기다. 우리 고향 란의 탑마다 백만 명이 아직 씨앗으로 접혀 잠들어 있어. 해가 우리 위를 그냥 스쳐 지나가기만 하니 아무도 못 깨어나지.']],
      hint:'하제 · 손님 동료 — 렌즈 박자(위 고리)를 따라 돈다. 고리가 가장 작아지는 순간에 치면 2.5배',toast:'손님 동료 하제'},
    {id:'faces',when:{map:'g1c7coffin',at:{c:76,r:17,label:'얼음벽의 얼굴들'}},scene:[
      ['kkotdam','꽃담','하지만 브란 씨랑 아르타 사람들은 저한테 이름도 지어 주고 따뜻하게 대해 줬어요…']],toast:'오른쪽 → 뼈배 만'},
    {id:'ice',when:{map:'g1c7bay',cond:()=>(G2_KILLS().g_icemoth||0)>=6},scene:[],hint:'뼈배 세 척 — 하나씩 손바닥을 댄다'},
    {id:'boat1',when:{map:'g1c7bay',at:{c:80,r:17,label:'작은 뼈배 · 하나'}},scene:[]},
    {id:'boat2',when:{map:'g1c7bay',at:{c:92,r:17,label:'작은 뼈배 · 둘'}},scene:[
      ['haze','하제','뼈배 세 척을 깨웠다. 이 뼈들은 란의 큰 렌즈로 돌아가는 길을 스스로 기억해. 네 가족도 란의 탑에 잠들어 있잖아. 같이 가자.']]},
    {id:'boat3',when:{map:'g1c7bay',at:{c:104,r:17,label:'작은 뼈배 · 셋'}},scene:[
      ['kkotdam','꽃담','(브란에게 짧은 쪽지를 남기며) …죄송해요, 브란 씨. 꼭 다시 돌아올게요.']],flash:0.4,toast:'뼈배 세 척이 깨어났다'},
    {id:'note',when:{map:'g1c7bay',x:[108,120]},scene:[],finish:true}],
  finish:{coin:1600,items:[['hp2',5]],sub:'뼈배 세 척이 공허로. 둘은 빈 배였다.',info:'손님 하제 · 렌즈 박자 미리보기'},
  guide(st){if(M.id==='g1c7bay'&&st.b.ice){if(!st.b.boat1)return {c:80,label:'뼈배'};if(!st.b.boat2)return {c:92,label:'뼈배'};if(!st.b.boat3)return {c:104,label:'뼈배'};}if(M.id==='g1c7coffin'&&st.b.wake&&!st.b.faces)return {c:76,label:'얼음벽'};return null;}});

/* ---------- 8장 · 마지막 등의 보증인 ---------- */
{const _dw=drawWorldThings;drawWorldThings=function(cam){_dw(cam);if(!g2On()||!S.g2.recall)return;g.save();g.globalCompositeOperation='saturation';g.fillStyle='#808080';g.fillRect(0,0,g.canvas.width,g.canvas.height);g.restore();
  g.fillStyle='rgba(30,26,20,0.18)';g.fillRect(0,0,g.canvas.width,g.canvas.height);};}
g2Chapter({id:'g1c8',num:'1부 「늦은 해」 · 8장',title:'마지막 등의 보증인',short:'1부 8장',prev:'g1c7',
  g2party:()=>['miru',(S.g2.party||[]).find(x=>x!=='miru'&&MATES[x])||'tesa'],
  maps:[
    {id:'g1c8south',name:'에이라 남단 · 빙원',cols:140,rows:22,theme:'g_eira_ice',bright:0.5,ground:18,extra:{cold:true},
      plats:[[18,30,15],[44,56,15],[86,98,15],[108,120,15],[30,40,12],[96,106,12]],climbs:[[20,15,17],[54,15,17],[88,15,17],[118,15,17]],props:[[5,'fire'],[36,'rock'],[70,'fire'],[100,'rock'],[134,'fire']],start:{c:3,r:17},
      npcs:[{id:'lena',c:8,r:17,before:'cross'}],
      spawns:[[24,17,'g_icemoth18'],[40,17,'g_dropice17'],[52,17,'g_icemoth18'],[62,17,'g_dropice17'],[80,17,'g_icemoth18'],[92,17,'g_dropice17'],[112,17,'g_icemoth18'],[124,17,'g_dropice17'],[50,14,'g_icemoth18'],[114,14,'g_icemoth18']],
      portals:[{c:137,r:17,to:'g1c8hall',label:'마지막 등의 홀',need:'cross'}]},
    {id:'g1c8hall',name:'에이라 · 마지막 등의 홀',cols:70,rows:20,theme:'g_eira_hall',bright:0.36,ground:16,
      plats:[[24,34,13]],props:[[6,'pillar'],[18,'lamp'],[52,'lamp'],[64,'pillar']],start:{c:4,r:15},
      npcs:[{id:'bran',c:46,r:15,before:'fall'},{id:'lena',c:38,r:15}],
      portals:[{c:2,r:15,to:'g1c8south',label:'빙원으로'}]}],
  beats:[
    {id:'start',when:{map:'g1c8south'},card:true,scene:[],hint:'추위 장판 — 미루 「몸빛 덮개」(빛 2단, '+KT.cmdOrder+') 또는 화롯불 곁 · 오른쪽 끝 마지막 등으로'},
    {id:'cross',when:{map:'g1c8south',cond:()=>g2KillsIn('g1c8south')>=8},scene:[]},
    {id:'bran',when:{map:'g1c8hall',x:[28,40]},scene:[],hint:'등 옆의 장부'},
    {id:'ledger',when:{map:'g1c8hall',at:{c:50,r:15,label:'마지막 등 장부'}},scene:[]},
    {id:'seon',when:{map:'g1c8hall',talk:'bran'},scene:[
      ['bran','브란','(길게 기침하며 새벽을 본다) 많이 컸구나, 새벽. 의자가 있어도 꼭 바닥에 앉는 버릇까지… 15년 전 그 애랑 똑같아.'],
      ['dawn','새벽','그 애… 혹시 바다에서 날 부르던 \'세온\'이라는 사람인가요?']],
      fn:()=>{S.g2.recall=0;}},
    {id:'fall',when:{map:'g1c8hall',x:[40,52]},flash:0.9,scene:[
      ['bran','브란','그래. 빚에 묶인 이 세상을 풀어 주려고 \'처음\'의 기둥에 자기 이름을 내놓은 아이지. 그리고 네가 그 다음이야. 난 다음 봄까진 여기 없을 것 같구나. 이제 내 남은 빛을 에이라 사람들한테 다 건네야겠다.']],finish:true}],
  finish:{coin:1800,items:[['hp2',6],['mp2',4]],sub:'"너는 세온이 아니다. 대답할지 말지는 네 스스로 정해라."',info:'추위 장판 · 흑백 회상'},
  post(){S.g2.recall=chs('g1c8').running==='seon'?1:0;},
  guide(st){if(M.id==='g1c8hall'&&st.b.bran&&!st.b.ledger)return {c:50,label:'장부'};if(M.id==='g1c8hall'&&st.b.ledger&&!st.b.seon)return {c:46,label:'브란'};return null;}});
