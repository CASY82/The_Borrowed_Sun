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
      ['osa','상회 서기 오사','빛병을 배급하는 것이 제 일이지요. 운반 상자마다 서부 농원의 봉인이 찍혀 있습니다. 그런데 아가씨, 해가 없는 농원에서 대체 무엇이 자랄 수 있겠습니까?'],
      ['miru','미루','(기억 속 서부 농원은 온통 눈부신 초록빛이었다. 하지만 이끼밭은 새까맣게 죽어 있었다.) 직접 가 볼게요.']],hint:'언덕 뒤 골짜기의 이끼족 마을로 (왼쪽)'},
    {id:'black',when:{map:'p2c4farm',x:[30,40]},scene:[
      ['miru','미루','(미루는 그 그리운 초록을 찾았지만, 어디에도 남아 있지 않았다. 품에 안긴 모모가 조용히 떨었다.)']],hint:'루우 할머니의 집'},
    {id:'ruu',when:{map:'p2c4farm',talk:'ruu'},scene:[
      ['ruu','루우 할머니','살구등의 아이로구나. 메마른 모모를 데려왔네. 네가 처음 데려갔던 그때처럼. …해가 있구나. 저기에…… 아주 조금.'],
      ['miru','미루','안 돼요! 그러면 안 돼요. 세온은 지금…….'],
      ['ruu','루우 할머니','알고 있다. 먹지 않는다. 서른나흘 동안이나 해를 보지 못했거든. 바라보기만 하는 건…… 빚을 갚지 않아도 되는 일이니까.']],hint:'밤 · 마을 빈터에서 모모가 노래한다'},
    {id:'song',when:{map:'p2c4farm',at:{c:14,r:20,label:'마을 빈터'}},fn:()=>{chs('p2c4').flags.glow=1;},scene:[
      ['miru','미루','(이끼족의 노래에는 가사가 없었다. 모모의 뒤를 이어 하나씩 목소리를 보태자, 죽은 줄만 알았던 언덕이 대답했다. 아주 희미한 연둣빛이었다.)'],
      ['ruu','루우 할머니','빛병은 우리가 채운 것이 아니다. 이끼는 이미 다 죽었어. 그런데도 상회 사람들은 사흘마다 빈 병을 싣고 와서는, 가득 채워 돌아가지. 언덕 밑, 저장고에서.']],hint:'언덕을 넘어 동쪽 끝 · 저장고 문 (잉크 기는 것들을 조심)'},
    {id:'gate',when:{map:'p2c4farm',at:{c:150,r:20,label:'저장고 쇠문'}},scene:[
      ['miru','미루','(미루는 숨을 죽이고 기다렸다. 모모가 쇠문 앞에서 오랫동안 노래했지만, 문 너머에서는 아무런 대답도 돌아오지 않았다.)'],
      ['echo','에코','해가 아니야.']],hint:'상회 지점의 지점장 허랑'},
    {id:'herang',when:{map:'p2c4farm',talk:'herang'},scene:[
      ['miru','미루','(지점장 허랑은 미루를 보고도 전혀 놀라지 않았다. 그의 손등은 할머니의 손등처럼 환했다. 허랑의 방은 이층에 있고, 문은 굳게 잠겨 있었다.)']],hint:'지점 이층 · 허랑의 방'},
    {id:'box',when:{map:'p2c4branch',at:{c:12,r:14,label:'장 아래칸의 쇠함'}},scene:[
      ['miru','미루','(손등에 남아 있던 살구빛 한 줄이 뚜껑의 살구꽃 문양 속으로 스며들었다. 찰칵, 소리와 함께 쇠함이 열렸다. 미루는 자신의 손등을 확인하지 않았다.)'],
      ['miru','미루','계약서예요. \'만기 없음.\' 왼쪽은 할머니 인장. 그런데 오른쪽은…… 인장이 아니야. 그냥 새까만 원이에요. 지난봄 날짜인데 잉크가 아직도 젖어 있어요.'],
      ['miru','미루','(검은 원을 건드렸던 손끝이 새까맣게 물들어 있었다. 미루는 물든 손가락을 감추듯 주먹을 꽉 쥐었다.)']],finish:true}],
  finish:{xp:28000,coin:9500,items:[['hp3',4],['inkvial',6]],sub:'오른쪽 인장은 검은 원이었다. 아직 젖어 있었다. 만기 없음.',info:'미루의 손끝에 검은 자국'},
  things(cam){if(M.id!=='p2c4farm')return;const on=chs('p2c4').flags.glow||chs('p2c4').done;if(on){for(let i=0;i<140;i++){const c=2+h2(i,7)*100,X=c*TS-cam.x;if(X<-4||X>W+4)continue;let r=21;for(let rr=1;rr<24;rr++)if(M.grid[rr][Math.floor(c)]!=='.'){r=rr;break;}
      const a=0.4+0.4*Math.sin(S.time*2+i);g.fillStyle=`rgba(170,255,120,${a})`;g.fillRect(Math.round(X),Math.round(r*TS-2-h2(i,3)*6-cam.y),1,1);}}
  },
  lights(cam){if(M.id==='p2c4farm'&&(chs('p2c4').flags.glow||chs('p2c4').done))light(14*TS-cam.x,19*TS-cam.y,90,'rgba(170,255,130,A)');}
});
