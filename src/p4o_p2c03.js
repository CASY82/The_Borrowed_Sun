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
      props:[[8,'house'],[20,'house'],[30,'lamp'],[48,'stall',29],[53,'stall',29],[64,'lamp',29],[76,'lamp',21],[84,'house',21],[100,'pillar',13],[108,'pillar',13]],start:{c:4,r:36},
      npcs:[{id:'svend',c:52,r:29},{id:'porter',c:14,r:36},{id:'sguard',c:110,r:13}],portals:[{c:2,r:36,to:'p2c3gate',label:'부두로'},{c:116,r:13,to:'p2c3house',label:'살구등 가문의 집'}]},
    {id:'p2c3house',name:'살구등 가문의 집',cols:60,rows:20,theme:'salgu_house',bright:0.8,safe:true,ceil:2,ground:17,props:[[8,'shelf'],[22,'pillar'],[38,'pillar'],[50,'lamp']],start:{c:4,r:16},
      npcs:[{id:'ira',c:46,r:16,glow:'255,200,120'},{id:'sguard',c:40,r:16,after:'bell'}],portals:[{c:2,r:16,to:'p2c3city',label:'계단의 도시로'}]}],
  beats:[
    {id:'start',when:{map:'p2c3gate'},card:true,fn:()=>{P.cur='seon';},scene:[],hint:'줄을 따라 성문의 서기에게'},
    {id:'gate',when:{map:'p2c3gate',talk:'tclerk'},scene:[
      ['osa','상회 서기 오사','아가씨, 오셨군요. 이라 님께서 기다리십니다. 동행한 루센 분들은 일단 제 이름으로 표 없이 대기소에 모시겠습니다.']],hint:'성문 안으로 · 계단의 도시'},
    {id:'market',when:{map:'p2c3city',x:[42,66],cond:()=>P.y/TS<31},scene:[],hint:'시장 한가운데의 시세판'},
    {id:'board',when:{map:'p2c3city',at:{c:60,r:29,label:'시세판'}},scene:[
      ['miru','미루','(광장 시세판을 보며) \'등잔 하나 — 몸빛 열하루\'… 계속 오르고 있어! 게다가 사람들은 다 잿빛이 됐는데 도시에는 등잔이 넘쳐나. 해가 없는데 이 빛들은 대체 어디서 오는 거지?'],
      ['seon','세온','미루, 에코가 성문 들어온 뒤부터 계속 떨고 있어. 저 등잔 빛을 무서워해.']],hint:'언덕 꼭대기 · 살구등 가문의 집'},
    {id:'ira',when:{map:'p2c3house',talk:'ira'},scene:[
      ['ira','이라','(도시 사람들이 다 잿빛인데 홀로 눈부시게 빛나며) 왔구나, 미루. 네 몸빛을 그 아이한테 다 쏟았더구나. 여기 빛병을 줄 테니 이걸로 그 아이를 붙들어 두거라. 상회가 직접 찾은 빛이라 빌린 빛이 아니야. 어디서 왔는지는 묻지 마라.']],hint:'미루의 방 · 왼쪽 서가 옆'},
    {id:'room',when:{map:'p2c3house',at:{c:10,r:16,label:'미루의 방'}},scene:[
      ['echo','에코','(구석에서 떨며 자기 목소리로) …아무도 안 빌렸어.'],
      ['miru','미루','(충격받으며) \'아무도 빌리지 않은 빚\'… 그건 겹빚이잖아! 설마 할머니가…!']]},
    {id:'bell',when:{map:'p2c3house'},scene:[],hint:'할머니의 방으로!'},
    {id:'east',when:{map:'p2c3house',talk:'sguard'},scene:[
      ['sguard','호위병','(경종이 울리며 뛰어 들어온다) 이라 님! 동쪽 성벽입니다! 표를 못 갚고 사라졌던 \'검은 해안\'의 그늘이 성벽 바로 아래까지 밀려왔습니다!']],finish:true}],
  finish:{xp:26000,coin:9000,items:[['hp3',5],['inkvial',6]],sub:'동쪽 성벽의 경종이 울렸다. 검은 해안의 그늘이 성벽 아래까지 왔다.',info:'솔타르 시장 상인에게서 물건을 살 수 있다'},
  things(cam){
    if(M.id==='p2c3gate')VillageDetails.queue(cam);
    if(M.id==='p2c3house'){const X=46*TS-cam.x,Y=17*TS-cam.y;g.fillStyle='#3a2a1a';g.fillRect(Math.round(X+14),Math.round(Y-14),18,3);g.fillStyle='rgba(255,255,255,0.85)';g.fillRect(Math.round(X+20),Math.round(Y-20),5,6);
      g.fillStyle='#4a3020';g.fillRect(Math.round(10*TS-cam.x-10),Math.round(Y-8),26,8);g.fillStyle='#5a3a24';g.fillRect(Math.round(10*TS-cam.x+22),Math.round(Y-14),8,14);g.fillStyle='#3a2a1a';g.fillRect(Math.round(10*TS-cam.x+24),Math.round(Y-22),1,8);g.fillRect(Math.round(10*TS-cam.x+22),Math.round(Y-20),5,1);}},
  lights(cam){if(M.id==='p2c3gate'||M.id==='p2c3city'){for(let i=0;i<14;i++){const c=6+i*(M.cols/14);light(c*TS-cam.x,(M.id==='p2c3city'?(c>96?12:c>70?20:c>40?28:34):15)*TS-cam.y,50,'rgba(255,110,60,A)');}}
    if(M.id==='p2c3house')light(46*TS+20-cam.x,16*TS-cam.y,60,'rgba(255,240,210,A)');}
});
