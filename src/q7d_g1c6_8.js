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
    {id:'start',when:{map:'g1c6kanon'},card:true,scene:[
      ['ina','이나','나는 이나야. 녹스에서 왔어. 네가 새벽이구나. 해가 처음으로 데려온 아이.'],
      ['echo','에코','주인님이 기다리던 사람…. 아니구나. 참 비슷한데, 아니구나.'],
      ['ina','이나','올해 해는 가벼웠어. 바로 그 이야기를 하러 온 거야.']],hint:'이나에게 말 걸기'},
    {id:'table',when:{map:'g1c6kanon',talk:'ina'},scene:[
      ['ina','이나','녹스에도 서기들이 생겼어. 씨앗의 들판에 빛이 얼마나 깊이 스며드는지, 해마다 똑같은 씨앗으로 측정해 왔지. 이게 그 표야.'],
      ['tesa','테사','제 장부와 맞대 보죠.']],
      fn:()=>g6Table(),hint:'녹스 서기의 표와 테사의 장부를 맞대 보자 — 해가 가장 많이 사라진 곳은?'},
    {id:'tableok',when:{map:'g1c6kanon',cond:()=>!!g6f().table},scene:[
      ['tesa','테사','올봄 녹스에 도착한 해는 작년의 91퍼센트. 아르타에서는 89퍼센트, 지금은 88퍼센트입니다. 처음에서 출발한 해가 녹스에 닿기도 전에 이미 9퍼센트가 사라져 있었어요.'],
      ['ina','이나','해가 바로 이 지점에서 살짝 기울었어. 누군가 억지로 끌어당기기라도 한 것처럼.'],
      ['miru','미루','란. …하지만 란은 죽은 섬이에요.'],
      ['serafin','세라핀','죽은 섬이 해를 끌어당길 수는 없지.']],
      fn:()=>{g2Join('ina');g2Banner('이나·에코 합류 · 로스터 3명');},toast:'이나·에코 합류 — 동료 셋, 편성 칸 둘',hint:'공동 등잔대(왼쪽)에서 누구와 갈지 고른다 · '+KT.g2Mates+' 동료 관리 창'},
    {id:'lamp',when:{map:'g1c6kanon',at:{c:30,r:17,label:'공동 등잔대 · 편성'}},scene:[
      ['miru','미루','받아도 괜찮아, 새벽. 그 사람들이 평생 처음으로 누군가에게 줄 것이 생긴 거니까.']],
      fn:()=>{S.win='g2mates';S.g2.mwTab=0;},hint:'편성 칸 1~2에 넣고 빼기 · 「장비」 탭에서 동료 장비 · 「행동 설정」 탭에서 성향'},
    {id:'echo',when:{map:'g1c6kanon',talk:'echo'},scene:[
      ['echo','에코','이나는 잠들었어요. 이나가 자는 동안에는 저도 잠깐 돌아다닐 수 있거든요. 회의장에서 다 말하지 않은 게 있어요. 제가 들은 소리예요.'],
      ['echo','에코','지난 12년 동안 해는 늘 바람 같은 소리를 냈어요. 그런데 올해는 달랐어요. 이 소리가 섞여 있었거든요.']],fn:()=>g6Sound()},
    {id:'soundok',when:{map:'g1c6kanon',cond:()=>!!g6f().sound},scene:[
      ['dawn','새벽','(커다란 유리가 도는 소리였다. 루센 첫 등대에서 렌즈를 돌릴 때 나던 소리.) 그만해요. …지금 누가 해를 붙잡고 있는 거예요?'],
      ['echo','에코','그건 저도 몰라요. (전혀 다른, 지친 목소리로) …누군가 기다리고 있어.']],
      toast:'오른쪽 부두 → 이렌 · 잠긴 돔'},
    {id:'irene',when:{map:'g1c6irene',x:[6,20]},scene:[
      ['ina','이나','여기가 이렌이야. 내가 잠들었던 곳. 물 밑에 아직 우리 엄마랑 동생이 있어.']],hint:'돔 안과 앞바다(G03)의 고임 · 나방을 정리하자 (8)'},
    {id:'gear',when:{map:'g1c6irene',cond:()=>g2KillSum(['g_dropd','g_dropd16','g_seamoth','g_seamoth17','g_store15'])>=8},scene:[
      ['miru','미루','빛이 늦어지니 나방까지 몰려드는구나. 다들 조심해.']],
      fn:()=>{addItem('g2m_lcoat_02',1);addItem('g2m_tidebow_02',1);},toast:'동료 장비 2개 — '+KT.g2Mates+' 「장비」 탭',hint:'동료 장비는 새벽이 입지 못한다 · 무기는 그 동료만, 옷은 무게가 맞아야'},
    {id:'letter',when:{map:'g1c6irene',talk:'g2scribe'},scene:[
      ['g2scribe','카논 전령','에이라에서 온 배가 미루 님 앞으로 맡기고 간 편지입니다. 레나 님께서 보내셨습니다.'],
      ['miru','미루','네가 대신 읽어 줘. 나는 차마 못 읽겠어.'],
      ['dawn','새벽','\'미루에게. 꽃담이 사라졌다. 천 년 동안 굳게 닫혀 있던 관 중 하나가 텅 비어 있었다. 그리고 작은 뼈배 세 척이 사라졌다. 브란은 요즘 부쩍 기침이 심해졌다. 이름을 걸며, 레나.\''],
      ['miru','미루','천 년 동안 단 한 사람도 깨어난 적이 없었는데. 하필 해가 늦어진 바로 올해에. …에이라로 가자.']],finish:true}],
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
    {id:'start',when:{map:'g1c7coffin'},card:true,scene:[
      ['kkotdam','꽃담','(해가 늦었다는 사실을 가장 먼저 알아차린 사람은 꽃담이었다. 해가 떠야 할 날 아침, 가슴 한가운데에서 거대한 무언가가 서서히 돌기 시작했다.)'],
      ['kkotdam','꽃담','(꽃담은 밤마다 침묵의 관으로 걸었다. 브란은 딱 한 번 물었다. "거기 가는 거지? 다녀와도 괜찮아. 다시 돌아오기만 한다면.")']],hint:'꽃담 시점 · 관 사이를 지나 안쪽으로'},
    {id:'wake',when:{map:'g1c7coffin',x:[50,60]},flash:0.5,scene:[
      ['haze','하제','해가 왔어?'],
      ['kkotdam','꽃담','늦게 왔어요. (란의 말을 내뱉는 자신의 목소리가 낯설었다.)'],
      ['haze','하제','그럼 돌기 시작했구나. 렌즈가. …(모르는 두 글자로 꽃담을 부른다)'],
      ['kkotdam','꽃담','꽃담이에요. 내 이름은 꽃담이에요.'],
      ['haze','하제','하제.']],
      hint:'하제 · 손님 동료 — 렌즈 박자(위 고리)를 따라 돈다. 고리가 가장 작아지는 순간에 치면 2.5배',toast:'손님 동료 하제'},
    {id:'faces',when:{map:'g1c7coffin',at:{c:76,r:17,label:'얼음벽의 얼굴들'}},scene:[
      ['haze','하제','공허가 먹어 치웠구나. 너도.'],
      ['kkotdam','꽃담','나도, 가 아니에요. 나는 꽃담이에요.'],
      ['haze','하제','란에는 렌즈를 지키는 사람들이 있었어. 천 년 만에 해의 고리가 란 가까이를 스쳐 지나갔고, 그래서 렌즈가 해를 붙잡으려고 다시 돌기 시작했어.'],
      ['kkotdam','꽃담','해를 붙잡으면… 다른 섬 사람들은 어떻게 돼요?'],
      ['haze','하제','그들은 해를 빌려 간 섬들이야. 그리고 란은 해를 빌려준 섬이고. …나는 란으로 돌아간다. 렌즈 혼자서는 해를 온전히 붙잡을 수 없어.']],toast:'오른쪽 → 뼈배 만'},
    {id:'ice',when:{map:'g1c7bay',cond:()=>(G2_KILLS().g_icemoth||0)>=6},scene:[
      ['haze','하제','몸집이 작은 배가 좋아. 공허의 눈에 잘 띄지 않거든. 렌즈지기들이 타던 배야.']],hint:'뼈배 세 척 — 하나씩 손바닥을 댄다'},
    {id:'boat1',when:{map:'g1c7bay',at:{c:80,r:17,label:'작은 뼈배 · 하나'}},scene:[
      ['haze','하제','뼈에 긁힌 이 자국들은, 공허가 먹어 치운 이름들이야. 누군가를 잊을 때마다 그 자리를 손톱으로 긁었어. 적어도 잊어버렸다는 사실만은 잊지 않으려고.']]},
    {id:'boat2',when:{map:'g1c7bay',at:{c:92,r:17,label:'작은 뼈배 · 둘'}},scene:[
      ['haze','하제','뼈는 기억력이 좋아서 렌즈로 돌아가는 길을 스스로 찾아가.'],
      ['kkotdam','꽃담','우리는 둘인데 왜 배를 세 척이나 띄우세요?']]},
    {id:'boat3',when:{map:'g1c7bay',at:{c:104,r:17,label:'작은 뼈배 · 셋'}},scene:[
      ['haze','하제','빈 배는 돌아올 때 데려올 사람들 몫이야. 해를 붙잡아 란이 다시 따뜻해지면, 저 얼음 속에 잠든 사람들을 모조리 데리러 올 거거든.']],flash:0.4,toast:'뼈배 세 척이 깨어났다'},
    {id:'note',when:{map:'g1c7bay',x:[108,120]},scene:[
      ['kkotdam','꽃담','(꽃담은 브란에게 쪽지를 남겼다. \'당신이 지어 준 이름은 두고 가지 않아요. 꼭 가지고 갈게요. 봄이 오면 돌려주러 돌아올게요. 꽃담.\')'],
      ['kkotdam','꽃담','(언덕 위에서 작은 등불 하나가 한 번 크게 치켜올려졌다가 내려왔다. 레나였다. 꽃담도 등을 한 번 높이 들었다가 조용히 내렸다.)']],finish:true}],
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
    {id:'start',when:{map:'g1c8south'},card:true,scene:[
      ['dawn','새벽','(루센에서 스물사흘이 걸려 에이라에 닿았다. 해가 낮아지자 대낮에도 손끝이 투명해졌다.)'],
      ['lena','레나','잘 왔다. (털장갑을 벗어 새벽의 손에 끼워 준다) 브란은 마지막 등에 있어. 누워 있으라고 해도 영 말을 안 듣는구나.']],hint:'추위 장판 — 미루 「몸빛 덮개」(빛 2단, '+KT.cmdOrder+') 또는 화롯불 곁 · 오른쪽 끝 마지막 등으로'},
    {id:'cross',when:{map:'g1c8south',cond:()=>g2KillsIn('g1c8south')>=8},scene:[
      ['dawn','새벽','(레나는 새벽의 얼굴에서 다른 누군가를 찾지 않았다. 오직 새벽을 똑바로 보았다.)']]},
    {id:'bran',when:{map:'g1c8hall',x:[28,40]},scene:[
      ['bran','브란','늦었구나.'],
      ['miru','미루','해처럼요.'],
      ['bran','브란','이리 들어와. 너희에게 보여 줄 게 있다.']],hint:'등 옆의 장부'},
    {id:'ledger',when:{map:'g1c8hall',at:{c:50,r:15,label:'마지막 등 장부'}},scene:[
      ['lena','레나','첫 등지기들은 공허를 건너오면서 이름을 다 잃어버려, 번호로 서명한 거야. 그리고 마지막 장이 보증인들이지.'],
      ['dawn','새벽','(맨 아래에 \'세온\'이라는 두 글자가 있었다. 그 옆에 레나와 꽃담. 꽃담의 이름만 기이할 만큼 옅어져 있었다.)'],
      ['bran','브란','그 애는 처음의 기둥에 자기 이름을 내놓았지. 하지만 이 장부는 그 이름을 놓아주지 않았어. 등이 아직 켜져 있으니, 그 애도 여전히 보증인인 셈이야.']]},
    {id:'seon',when:{map:'g1c8hall',talk:'bran'},scene:[
      ['bran','브란','너는 바닥에 앉거라. 그 애도 늘 의자를 두고 바닥에 앉았지. 22년 전 가을, 나는 빚을 받아 내려고 루센에 갔었다. 하지만 끝내 받아 내지 않았지. 대신 그 애와 함께 도망쳤어.'],
      ['bran','브란','바다가 자꾸 부르지? 너는 세온이 아니다. 너는 그 애가 남기고 간 빈자리에 해가 데려다준 아이야. 바다가 부르는 건 그 빈자리지, 너를 부르는 게 아니다.'],
      ['bran','브란','나는 세온에게 아무것도 선택할 기회를 주지 못했어. 그러니 대답할지 말지는 온전히 네가 결정해라. 그게 이 늙은이가 너에게 줄 수 있는 전부다.'],
      ['bran','브란','(꽃담의 쪽지를 건네며) 꽃담을 만나면 전해 줘라. 돌려줄 건 내 이름이 아니라 온전히 네 이름이라고. 내가 그냥 준 게 아니라 내 마음을 걸어 준 거라고.']],
      fn:()=>{S.g2.recall=0;}},
    {id:'fall',when:{map:'g1c8hall',x:[40,52]},flash:0.9,scene:[
      ['dawn','새벽','(회색빛 새벽. 하룻밤 사이에 꽃담의 이름이 가라앉고, 마지막 등은 절반 아래로 줄어 있었다.)'],
      ['bran','브란','아주 멀리 가 버렸구나. 어젯밤에 끝내 공허를 건넌 모양이야.'],
      ['dawn','새벽','아저씨, 받는 사람이 그렇게 멀리 있으면…!'],
      ['bran','브란','이름을 알고 있으니까 괜찮아. 내가 직접 지어 준 이름이잖아. …브란이, 꽃담에게 건넨다.'],
      ['bran','브란','잘 받았구나.'],
      ['dawn','새벽','(브란의 손이 유리등에서 힘없이 미끄러졌다.) 레나 이모!!']],finish:true}],
  finish:{coin:1800,items:[['hp2',6],['mp2',4]],sub:'"너는 세온이 아니다. 대답할지 말지는 네 스스로 정해라."',info:'추위 장판 · 흑백 회상'},
  post(){S.g2.recall=chs('g1c8').running==='seon'?1:0;},
  guide(st){if(M.id==='g1c8hall'&&st.b.bran&&!st.b.ledger)return {c:50,label:'장부'};if(M.id==='g1c8hall'&&st.b.ledger&&!st.b.seon)return {c:46,label:'브란'};return null;}});
