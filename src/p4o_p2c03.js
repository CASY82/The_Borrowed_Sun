/* ===== 2부 3장 「빛의 시세」 — 솔타르 ===== */
defTheme('soltar',{sky:['#1a0606','#5a1a10'],far:['#2a0e0a','#3a140e'],shape:'city',tiles:{top:'#b8906a',topLt:'#d8b08a',body:'#6a4a34',bodyLt:'#7a5840',bodyDk:'#3a281c'},accent:'#ff7a3a',part:{kind:'rise',col:'#ffb070',sp:0.12,size:1},lightCol:'rgba(255,120,60,A)'});
defTheme('salgu_house',{sky:['#2a140e','#4a2418'],far:['#3a1c14','#4a2418'],shape:'cave',tiles:{top:'#c89a6a',topLt:'#e8be8a',body:'#7a5434',bodyLt:'#8a6040',bodyDk:'#4a321e'},accent:'#ffc07a',lightCol:'rgba(255,170,90,A)'});
defLook('ira',{hs:'nel',hair:['#f4f0ea','#d8d2c8','#a8a298'],coat:['#e8c060','#c09a3a','#7a5e1e'],scarf:['#f0d890','#d0b468','#9a823a'],skin:['#f8d8a8','#e0b480','#a87a50']});
defLook('tclerk',{hs:'braids',hair:['#5a3a2a','#3e281c','#241810'],coat:['#c08a5a','#9a6a40','#5e3e24'],skin:['#eac8a0','#c8a07a','#8a6a4e']});
defLook('porter',{hs:'bart',hair:['#3a3030','#262020','#141010'],coat:['#6a6a6a','#4e4e4e','#303030'],skin:['#9a9a96','#7a7a76','#4e4e4a']});
defLook('sguard',{hair:['#3a2a20','#261c14','#140e08'],coat:['#a06a3a','#7a4e28','#4a2e16'],skin:['#9a9690','#7a7670','#4e4a46']});
defLook('svend',{hs:'scarf',hair:['#6a4a2a','#4a321c','#2a1c0e'],coat:['#8a3a2a','#6a2a1e','#401812'],skin:['#d8b088','#b08a66','#7a5e44']});
Object.assign(NPCNAME,{ira:'살구등의 이라',tclerk:'상회 서기',porter:'등짐꾼',sguard:'호위병',svend:'시장 상인'});
ITEMS.hp3={name:'솔타르 꿀약',type:'use',icon:'potion',color:['#ffc070','#e08a30','#8a4a10'],heal:{hp:900},price:420,desc:'HP를 900 회복한다'};
ITEMS.mp3={name:'홍로 빛병',type:'use',icon:'potion',color:['#ffd0b0','#ff7a4a','#a83a1a'],heal:{L:60},price:380,desc:'광을 60 채운다 · 어딘가 무거운 빛'};
addEntry('p2c2ship',{c:86,r:11,to:'p2c3gate',label:'솔타르 부두에 내리다',hidden:()=>!chDone('p2c2')});
const P3=id=>bDone('p2c3',id);
chapter({id:'p2c3',num:'2부 「긴 밤」 · 3장',title:'빛의 시세',short:'2부 3장',prev:'p2c2',home:'p2c3city',
  party:st=>[{id:'miru',sc:0.82,glow:'255,170,120'}],
  shops:{svend:{line:'손등을 내밀면 인장을… 아, 광닢을 쓰시는군요. 북쪽 분이시네.',list:['hp2','hp3','mp2','mp3',G10.hook,G10.chain,G10.coat]}},
  idle:{porter:'(잿빛 손등에 살구꽃 자국이 스무 개. 상자를 다시 짊어진다.)',sguard:'아가씨, 언덕 위로 가시죠.',tclerk:'대기소의 루센 분들은 제가 맡겠습니다.'},
  maps:[
    {id:'p2c3gate',name:'솔타르 부두 · 성문',cols:110,rows:22,theme:'soltar',bright:0.85,safe:true,ground:18,props:[[6,'ship'],[20,'lamp'],[28,'lamp'],[36,'lamp'],[44,'lamp'],[58,'stall'],[70,'lamp'],[84,'banner'],[100,'banner']],start:{c:6,r:17},
      npcs:[{id:'porter',c:16,r:17},{id:'porter',c:24,r:17},{id:'tclerk',c:92,r:17},{id:'sguard',c:96,r:17}],portals:[{c:106,r:17,to:'p2c3city',label:'성문 안으로',need:'gate'}]},
    {id:'p2c3city',name:'솔타르 · 계단의 도시',cols:120,rows:40,theme:'soltar',bright:0.9,safe:true,ground:37,solids:[[40,30,119,36],[70,22,119,29],[96,14,119,21]],climbs:[[38,29,36,'H'],[68,21,29,'H'],[94,13,21,'H']],
      props:[[8,'house'],[20,'house'],[30,'lamp'],[48,'stall',29],[58,'stall',29],[64,'lamp',29],[76,'lamp',21],[84,'house',21],[100,'pillar',13],[108,'pillar',13]],start:{c:4,r:36},
      npcs:[{id:'svend',c:52,r:29},{id:'porter',c:14,r:36},{id:'sguard',c:110,r:13}],portals:[{c:2,r:36,to:'p2c3gate',label:'부두로'},{c:116,r:13,to:'p2c3house',label:'살구등 가문의 집'}]},
    {id:'p2c3house',name:'살구등 가문의 집',cols:60,rows:20,theme:'salgu_house',bright:0.8,safe:true,ceil:2,ground:17,props:[[8,'shelf'],[22,'pillar'],[38,'pillar'],[50,'lamp']],start:{c:4,r:16},
      npcs:[{id:'ira',c:46,r:16,glow:'255,200,120'},{id:'sguard',c:40,r:16,after:'bell'}],portals:[{c:2,r:16,to:'p2c3city',label:'계단의 도시로'}]}],
  beats:[
    {id:'start',when:{map:'p2c3gate'},card:true,fn:()=>{P.cur='seon';},scene:[
      ['miru','미루','(솔타르는 뜨겁다. 바람에서 타는 기름과 달궈진 돌의 냄새. 그리고 그 밑에, 반딧불이 꺼진 뒤의 냄새. 도시 전체에서.)'],
      ['miru','미루','(어릴 때 부두는 살구빛이었다. 지금은 붉다. 등잔이 기둥마다, 처마마다, 밧줄마다. 너무 많아서 겹친 불빛이 붉게 탄다. 그림자가 없다. 그리고 등짐꾼들은 빛나지 않는다. 잿빛 손등에 살구꽃 자국이 열 개, 스무 개.)'],
      ['seon','세온','미루. (붉은 빛 아래에서도 거의 보이지 않는다. 빌린 빛은 그를 비추지 못한다.)'],
      ['miru','미루','알아요. (성문 앞 긴 탁자 셋. 그리고 항구 반대쪽 끝까지 이어진 줄. 배에서 내린 서른둘이 아무도 시키지 않았는데 그 줄의 끝에 선다.)']],hint:'줄을 따라 성문의 서기에게'},
    {id:'gate',when:{map:'p2c3gate',talk:'tclerk'},scene:[
      ['tclerk','상회 서기','(중년의 반딧족 여자. 손등은 아직 희미하게 살구빛. 펜을 내려놓고 일어선다.) 아가씨. 오신다는 기별 받았습니다. 이라 님께서 기다리십니다. (거의 아무것도 없는 자리를 잠깐 본다.) 동행분도요.'],
      ['miru','미루','저 사람들도요. 제 배로 같이 왔어요. 서른둘. 루센 사람들.'],
      ['tclerk','상회 서기','루센 분들도 표를 쓰시면 들어오실 수 있습니다. 오늘 시세로 등잔 하나에 열흘입니다. 도착 기념으로 첫 표는 아흐레로 해 드리죠.'],
      ['miru','미루','제가 이름 걸게요. 살구등의 미루가. 서른둘 모두.'],
      ['tclerk','상회 서기','(미루의 손등을 오래 본다. 상회의 서기는 몸빛을 셈할 줄 안다.) 아가씨의 이름은 지금 서른둘을 담기에는… 이라 님께 여쭤보시죠. 그동안 루센 분들은 성문 안 대기소에 모시겠습니다. 표 없이. 제 이름으로.'],
      ['miru','미루','(어릴 때 부두 사무실에서 사탕을 주던 여자. 테리의 아내. 선원의 모자에 대해선 말하지 않았다. 아직은.)']],hint:'성문 안으로 · 계단의 도시'},
    {id:'market',when:{map:'p2c3city',x:[42,66],cond:()=>P.y/TS<31},scene:[
      ['seon','세온','(시장은 열려 있다. 밤인데도. 아니, 솔타르에는 밤이 없다. 그리고 아무도 돈을 내지 않는다. 손등을 내밀면 상인이 작은 인장을 댄다. 살구꽃 자국이 하나 더. 생선을 들고 간다.) 돈은요?'],
      ['miru','미루','없어요. 돈은 빛을 살 수 없으니까요. 여기서는 모든 게 빛으로 셈해져요. 생선 한 마리가 몸빛 반나절. 빵 한 덩이가 반나절. …우리 집이 그렇게 만들었어요.']],hint:'시장 한가운데의 시세판'},
    {id:'board',when:{map:'p2c3city',at:{c:60,r:29,label:'시세판'}},scene:[
      ['miru','미루','(사람 키의 세 배쯤 되는 검은 판자. 어릴 때 이 글자들로 숫자를 배웠다. 등잔 하나에 몸빛 사흘. 할머니가 말했다. 움직이지 않는 것이 좋은 시세다.)'],
      ['miru','미루','(사다리 위의 서기가 숫자 하나를 지우고 다른 숫자를 쓴다.) "등잔 하나 — 몸빛 열하루." (그 아래 지워진 자국들. 열흘. 아흐레. 여드레. 이레. 너무 여러 번 지워져 나무가 하얗게 닳았다.)'],
      ['seon','세온','왜 오르는 거예요? 등잔 값이.'],
      ['miru','미루','빛이 줄어드니까요. 해가 없으면 몸빛도 안 차요. 그런데 이상해요. 등잔이 너무 많아요. 해가 없는데 빛이 이렇게 많아요. 우리 집 창고에 이만큼의 빛이 있었던 적은 없어요. 빌려줄 장부원도, 해도 없는데. 어디서 오는 거예요.'],
      ['seon','세온','(에코가 성문을 지난 뒤로 계속 발밑에 바짝 붙어 있다. 엎드린 아이처럼.) 에코가 무서워해.'],
      ['miru','미루','무서운 빛이에요? (에코는 대답하지 않는다. 얼굴 없는 머리가 아주 천천히, 등잔에서 멀어지는 쪽으로 돌아간다.)'],
      ['sguard','호위병','(언덕 위에서 오등 회의의 종이 다섯 번.) 기다리십니다, 아가씨.']],hint:'언덕 꼭대기 · 살구등 가문의 집'},
    {id:'ira',when:{map:'p2c3house',talk:'ira'},scene:[
      ['miru','미루','(창가의 작은 사람. 하얀 머리를 단단히 틀어 올리고, 오등 회의의 금빛 외투. 그리고 그녀는 빛난다. 손등이, 목이, 얼굴이. 등짐꾼들은 잿빛인데. 할머니는 등잔 같다.)'],
      ['ira','이라','(돌아보지 않고) 왔구나. 배를 가져왔더구나. 테리의 배. 선원이 얼마나 남아 있더냐.'],
      ['miru','미루','아무도요. (할머니의 어깨가 아주 조금 움직인다. 그것만이다.) 빛병은 비었어요. 전부. 몸빛표는 그대로예요. 열두 묶음. 할머니 인장 찍힌 거.'],
      ['ira','이라','(돌아선다. 눈이 미루의 손등에서 멈춘다. 오래.) 이리 와라. (작은 발걸음으로 와서 손을 뒤집어 본다. 너무 따뜻한 손.) 누구냐. 누가 네 빛을 이렇게 가져갔느냐.'],
      ['miru','미루','아무도 안 가져갔어요. 제가 줬어요.'],
      ['ira','이라','(거의 아무것도 없는 문턱을 정확히 본다.) 등대지기의 아이. 일식궁에서 서명했다는.'],
      ['seon','세온','어떻게 아세요.'],
      ['ira','이라','셈을 하니까. 해는 반년만 있다. 떠나는 날과 돌아오는 날이 정확하다. 약속이 다시 쓰였다는 뜻이다. 그리고 해가 떠나자 사라지는 아이가 있다는 것도. 반딧족의 몸빛으로만 붙잡을 수 있다는 것도. 루센의 점방 주인은 말이 많더구나.'],
      ['ira','이라','(창가의 탁자에서 빛병 하나를 든다. 하얀 빛이 나비처럼 떤다.) 상회가 그 아이를 붙잡겠다. 매일 밤 빛병 하나. 반년 동안. 네 몸빛은 더 쓰지 않아도 된다.'],
      ['miru','미루','안 돼요. 빌린 빛은 안 닿아요. 루센에서 다 해 봤어요.'],
      ['ira','이라','이건 누구에게서도 빌리지 않은 빛이다. 장부원을 거치지 않았고, 녹스에서 온 것도 아니다. 상회가 찾아낸 빛이다. 그 아이에게도 닿을 것이다.'],
      ['miru','미루','어디서요.'],
      ['ira','이라','(대답하지 않는다. 만지면 무언가가 번질 것 같은 손짓으로 빛병을 내려놓는다.) 미루. 가문의 아이는 셈을 안다. 그런데 너는 주기만 했구나. 그건 셈이 아니다. 그건 여기서 내 손녀가 빛을 다 잃는 일이다. 물어보지 마라. 어디서 오는 빛인지. 받아라. 그것이 내가 할머니로서 네게 바라는 유일한 것이다.'],
      ['seon','세온','(발밑에 에코가 없다. 방의 가장 먼 구석. 빛병에서 가장 먼 곳. 벽에 등을 붙이고 모든 빛에서 얼굴을 돌린 채, 떨고 있다.)'],
      ['ira','이라','생각해 보라. 네 방은 그대로다. (등을 돌린 채로) 루센 사람들은 내일 아침 표 없이 들여보내라고 일렀다. 테리의 아내가 오늘 밤을 대기소에서 같이 지내겠다는구나. …테리는, 알고 있다. 일지를 가져오렴. 내일.']],hint:'미루의 방 · 왼쪽 서가 옆'},
    {id:'room',when:{map:'p2c3house',at:{c:10,r:16,label:'미루의 방'}},scene:[
      ['miru','미루','(작은 침대, 책상, 창틀의 살구나무 화분. 나무는 죽어 있다. 해가 없으니까. 다른 모든 것은 붉은 빛 아래 살아 있는 것처럼 보인다. 나무만 죽어 있다. 그것이 이상하게 위로가 된다.)'],
      ['miru','미루','모모도 안 먹네요. (모모가 등잔 빛을 향해 움직이다 멈춘다. 열흘 넘게 못 먹었는데도.)'],
      ['seon','세온','에코한테 물어봤어. 복도에서. …다시 말해 줘.'],
      ['echo','에코','(창밖의 붉은 도시를 향해, 자기 말로, 아주 작게) 아무도 안 빌렸어.'],
      ['miru','미루','(아무도 빌리지 않았는데 모두가 갚아야 하는 것. 일식궁에서 레나가 한 말.) 안 돼. 할머니는 그런 사람 아니에요. 할머니는 셈을 해요. 셈이 안 맞는 건 절대—'],
      ['miru','미루','(시세판의 숫자. 해가 없는데 너무 많은 빛. 모두의 몸빛은 줄어드는데 살구빛으로 빛나는 할머니. 셈이 틀린 거겠지. 아니면 셈에 들어가지 않는 게 있는 거고.) …알아요. 내일 가서 볼게요. 할머니 장부. 제가 어디 있는지 알아요.']]},
    {id:'bell',when:{map:'p2c3house'},scene:[
      ['miru','미루','(종이 울린다. 도시 동쪽 끝에서. 낮고 급한 소리가 멈추지 않는다. 동쪽 성벽의 경종. 칠백사 년 이후로 울린 적이 없는. 검은 해안이 무너진 해 이후로.)']],hint:'할머니의 방으로!'},
    {id:'east',when:{map:'p2c3house',talk:'sguard'},scene:[
      ['sguard','호위병','(무릎을 꿇고 숨을 몰아쉰다. 피부는 완전히 잿빛.) 동쪽 성벽입니다. 성벽 밖 마을들에서 사람들이 올라오고 있습니다. 등잔을 들었는데 빛이 안 보입니다. 그들 뒤로… 검은 해안의 그늘이 있습니다. 어제는 감나무 마을 너머였습니다. 지금은… 성벽 아래까지 왔습니다.'],
      ['miru','미루','(할머니는 창가에서 동쪽을 본다. 얼굴은 변하지 않는다. 그러나 손등에서, 목에서, 얼굴에서 빛나던 살구빛이 아주 잠깐, 등잔불처럼 흔들린다. 그리고 다시 가만히 빛난다.)']],finish:true}],
  finish:{xp:26000,coin:9000,items:[['hp3',5],['inkvial',6]],sub:'동쪽 성벽의 경종이 울렸다. 검은 해안의 그늘이 성벽 아래까지 왔다.',info:'솔타르 시장 상인에게서 물건을 살 수 있다'},
  things(cam){
    if(M.id==='p2c3gate'){for(let i=0;i<60;i++){const x=(30+i*0.95)*TS-cam.x+h2(i,5)*6,y=18*TS-cam.y,h=14+h2(i,6)*6;if(x<-10||x>W+10)continue;g.fillStyle=['#5a4038','#4a3a30','#3e3430'][i%3];g.fillRect(Math.round(x),Math.round(y-h),8,h);g.fillStyle=i%4?'#c8a890':'#9a9690';g.fillRect(Math.round(x+1),Math.round(y-h-5),6,5);}
      const X=88*TS-cam.x,Y=18*TS-cam.y;g.fillStyle='#4a2a1a';for(let i=0;i<3;i++)g.fillRect(Math.round(X+i*20-10),Math.round(Y-10),16,3);}
    if(M.id==='p2c3city'){const X=60*TS-cam.x,Y=30*TS-cam.y;g.fillStyle='#16100c';g.fillRect(Math.round(X-16),Math.round(Y-56),32,56);g.fillStyle='#f0e8d8';
      for(let i=0;i<6;i++)g.fillRect(Math.round(X-12),Math.round(Y-50+i*8),i===2?24:14+((i*7)%10),2);g.fillStyle='#6a4a30';g.fillRect(Math.round(X+18),Math.round(Y-48),2,48);for(let i=0;i<6;i++)g.fillRect(Math.round(X+16),Math.round(Y-44+i*8),6,1);}
    if(M.id==='p2c3house'){const X=46*TS-cam.x,Y=17*TS-cam.y;g.fillStyle='#3a2a1a';g.fillRect(Math.round(X+14),Math.round(Y-14),18,3);g.fillStyle='rgba(255,255,255,0.85)';g.fillRect(Math.round(X+20),Math.round(Y-20),5,6);
      g.fillStyle='#4a3020';g.fillRect(Math.round(10*TS-cam.x-10),Math.round(Y-8),26,8);g.fillStyle='#5a3a24';g.fillRect(Math.round(10*TS-cam.x+22),Math.round(Y-14),8,14);g.fillStyle='#3a2a1a';g.fillRect(Math.round(10*TS-cam.x+24),Math.round(Y-22),1,8);g.fillRect(Math.round(10*TS-cam.x+22),Math.round(Y-20),5,1);}},
  lights(cam){if(M.id==='p2c3gate'||M.id==='p2c3city'){for(let i=0;i<14;i++){const c=6+i*(M.cols/14);light(c*TS-cam.x,(M.id==='p2c3city'?(c>96?12:c>70?20:c>40?28:34):15)*TS-cam.y,50,'rgba(255,110,60,A)');}}
    if(M.id==='p2c3house')light(46*TS+20-cam.x,16*TS-cam.y,60,'rgba(255,240,210,A)');}
});
