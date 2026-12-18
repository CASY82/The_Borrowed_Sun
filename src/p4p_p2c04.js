/* ===== 2부 4장 「빛 농원」 ===== */
defTheme('deadmoss',{sky:['#05060a','#0e1210'],far:['#0c100c','#141a12'],shape:'hills',tiles:{top:'#2a2a22',topLt:'#3a3a2e',body:'#1a1a14',bodyLt:'#22221a',bodyDk:'#0c0c08'},accent:'#a8ff7a',part:{kind:'drift',col:'#8a9a7a',sp:0.06,size:1},lightCol:'rgba(255,190,120,A)',stars:true,grass:'#2e3424'});
defTheme('branch',{sky:['#1a0c08','#2a140e'],far:['#22100a','#2a140e'],shape:'cave',tiles:{top:'#8a6a4a',topLt:'#a8865e',body:'#4a3826',bodyLt:'#5a4430',bodyDk:'#2a2016'},accent:'#ff9a5a',lightCol:'rgba(255,140,80,A)'});
RAMPS.drymoss={base:'norm',ramp:['#0e100a','#4a5040','#9aa08a']};RAMPS.inkcrawl={base:'norm',ramp:['#020203','#14141a','#3e3e4c']};
RAMPS['npc:ruu']={base:'moss',ramp:['#1a1a18','#5a5a52','#a8a89a']};RAMPS['npc:mossg']=RAMPS['npc:ruu'];
defLook('osa',LOOK.tclerk);defLook('herang',{hair:['#4a2a1a','#32190e','#1e0e06'],coat:['#c09a4a','#9a7a32','#5e4a1a'],skin:['#f8d8a8','#e0b480','#a87a50']});
defLook('carter',{hair:['#3a3a3a','#262626','#141414'],coat:['#6a5a4a','#4e4234','#302820'],skin:['#9a9690','#7a7670','#4e4a46']});
Object.assign(NPCNAME,{ruu:'루우 할머니',mossg:'이끼족',osa:'오사',herang:'지점장 허랑',carter:'수레꾼'});
const G11=gearSet(11,35,['마른 이끼 갈고리','저장고 쇠사슬','이끼 엮은 모자','농원 작업복','언덕 장화','연두 점 반지'],['#b8e8a0','#5a7a4a','#1e2a18']);
defMob('drymoss',{name:'마른 이끼 녹틸',lv:35,hp:4300,atk:162,xp:1080,coin:[260,380],vk:'drymoss',s:1.3,spd:40,drops:[['heatst',0.4],['inkvial',0.08],[G11.coat,0.012],[G11.hat,0.012],[G11.ring,0.01]]});
defMob('inkcrawl',{name:'잉크 기는 것',lv:36,hp:4800,atk:172,xp:1180,coin:[270,400],vk:'inkcrawl',s:1.15,spd:52,drops:[['inkvial',0.14],[G11.boots,0.012],[G11.hook,0.008],[G11.chain,0.008]]});
addEntry('p2c3house',{c:52,r:16,to:'p2c4farm',label:'빈 수레 · 서쪽 문',hidden:()=>!chDone('p2c3')});
chapter({id:'p2c4',num:'2부 「긴 밤」 · 4장',title:'빛 농원',short:'2부 4장',prev:'p2c3',home:'p2c4farm',
  party:st=>[{id:'miru',sc:0.82,glow:'255,160,110'}],
  idle:{mossg:'(회색 눈이 세온이 있는 곳을 본다. 먹지 않는다. 보기만 한다.)',carter:'사흘 뒤에 돌아갑니다. 채워서.'},
  maps:[
    {id:'p2c4farm',name:'서부 이끼 농원',cols:160,rows:24,theme:'deadmoss',bright:0.1,ground:21,solids:[[56,18,64,20],[120,17,136,20]],plats:[[70,84,16],[90,104,14],[140,152,15],[114,119,19],[50,55,19]],climbs:[[74,16,20],[94,14,20],[144,15,20]],
      props:[[6,'house'],[16,'house'],[26,'house'],[60,'house'],[58,'lamp'],[66,'lamp'],[150,'door'],[146,'lamp'],[156,'lamp']],start:{c:44,r:20},
      npcs:[{id:'ruu',c:20,r:20,sc:0.9},{id:'mossg',c:10,r:20,sc:0.8},{id:'mossg',c:30,r:20,sc:0.85},{id:'carter',c:52,r:20},{id:'herang',c:64,r:17,after:'gate'}],
      portals:[{c:62,r:17,to:'p2c4branch',label:'상회 지점 이층',need:'herang'}],
      spawns:[[78,15,'drymoss'],[86,20,'drymoss'],[98,13,'drymoss'],[108,20,'drymoss'],[128,16,'inkcrawl'],[138,20,'inkcrawl'],[148,14,'inkcrawl']]},
    {id:'p2c4branch',name:'상회 지점 · 허랑의 방',cols:40,rows:18,theme:'branch',bright:0.6,safe:true,ceil:2,ground:15,props:[[8,'shelf'],[30,'lamp']],start:{c:4,r:14},portals:[{c:2,r:14,to:'p2c4farm',label:'농원으로'}]}],
  beats:[
    {id:'start',when:{map:'p2c4farm'},card:true,fn:()=>{P.cur='seon';},scene:[
      ['osa','오사','아가씨, 상회 빛병은 전부 서부 이끼 농원에서 옵니다. 그런데 해가 없는 밤에 농원에서 대체 무슨 빛이 자라겠어요? 직접 보셔야 합니다.']],hint:'언덕 뒤 골짜기의 이끼족 마을로 (왼쪽)'},
    {id:'black',when:{map:'p2c4farm',x:[30,40]},scene:[],hint:'루우 할머니의 집'},
    {id:'ruu',when:{map:'p2c4farm',talk:'ruu'},scene:[
      ['ruu','루우 할머니','(해가 없어 눈이 회색으로 변한 이끼족 노인) 살구등의 아이… 모모를 데려왔구나. 그리고 네 옆에 있는 저 작은 존재, 아주 조금이지만 진짜 \'해\'구나. 우린 서른나흘 동안 해를 못 봤어. 보기만 하는 건 갚지 않아도 되지.']],hint:'밤 · 마을 빈터에서 모모가 노래한다'},
    {id:'song',when:{map:'p2c4farm',at:{c:14,r:20,label:'마을 빈터'}},fn:()=>{chs('p2c4').flags.glow=1;},scene:[
      ['miru','미루','(세온이 손바닥을 펴자 이끼족들의 눈빛이 아주 조금 연둣빛을 되찾았다. 그날 밤 모모가 해의 노래를 부르는 사이, 미루와 세온은 에코가 가리키는 동쪽 비밀 저장고로 향했다.)']],hint:'언덕을 넘어 동쪽 끝 · 저장고 문 (잉크 기는 것들을 조심)'},
    {id:'gate',when:{map:'p2c4farm',at:{c:150,r:20,label:'저장고 쇠문'}},scene:[],hint:'상회 지점의 지점장 허랑'},
    {id:'herang',when:{map:'p2c4farm',talk:'herang'},scene:[],hint:'지점 이층 · 허랑의 방'},
    {id:'box',when:{map:'p2c4branch',at:{c:12,r:14,label:'장 아래칸의 쇠함'}},scene:[
      ['miru','미루','이끼밭은 다 말라 죽었는데, 저장고 안엔 빛병이 산더미처럼 쌓여 있어! …잠깐, 이 쇠함 속 계약서 두 장은 뭐지?'],
      ['miru','미루','(계약서를 여는 순간 미루의 오른손 검지에 검은 먹물 같은 자국이 번졌다. 이라는 이끼 농원이 아니라, 1부 끝에서 추락한 괴물 \'겹빚\'이 만든 빈 장부에서 가짜 빛을 뽑아내 솔타르를 밝히고 있었던 것이다.)'],
      ['miru','미루','할머니가 솔타르를 살리려고 겹빚하고 거래한 거야… 이 빛을 쓴 사람들은 전부 겹빚의 먹이가 될 텐데! 카논의 레나 언니랑 브란 아저씨한테 당장 알려야 해!']],finish:true}],
  finish:{xp:28000,coin:9500,items:[['hp3',4],['inkvial',6]],sub:'오른쪽 인장은 검은 원이었다. 아직 젖어 있었다. 만기 없음.',info:'미루의 손끝에 검은 자국'},
  things(cam){if(M.id!=='p2c4farm')return;const on=chs('p2c4').flags.glow||chs('p2c4').done;if(on){for(let i=0;i<140;i++){const c=2+h2(i,7)*100,X=c*TS-cam.x;if(X<-4||X>W+4)continue;let r=21;for(let rr=1;rr<24;rr++)if(M.grid[rr][Math.floor(c)]!=='.'){r=rr;break;}
      const a=0.4+0.4*Math.sin(S.time*2+i);g.fillStyle=`rgba(170,255,120,${a})`;g.fillRect(Math.round(X),Math.round(r*TS-2-h2(i,3)*6-cam.y),1,1);}}
  },
  lights(cam){if(M.id==='p2c4farm'&&(chs('p2c4').flags.glow||chs('p2c4').done))light(14*TS-cam.x,19*TS-cam.y,90,'rgba(170,255,130,A)');}
});
