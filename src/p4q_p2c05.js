/* ===== 2부 5장 「세라핀의 감옥」 — 카논 (브란으로 진행) ===== */
defTheme('kanon_quiet',{sky:['#0a0a10','#16161e'],far:['#14141c','#1c1c26'],shape:'city',tiles:{top:'#5a5650',topLt:'#78746c',body:'#2e2c28',bodyLt:'#3a3834',bodyDk:'#1a1816'},accent:'#e8c878',part:{kind:'drift',col:'#c8c0a8',sp:0.05,size:1},lightCol:'rgba(255,210,150,A)'});
defTheme('cellstair',{sky:['#040404','#0a0a0c'],far:['#0a0a0c','#0e0e12'],shape:'cave',tiles:{top:'#3a3834',topLt:'#4e4a44',body:'#1a1816',bodyLt:'#22201e',bodyDk:'#0a0908'},accent:'#e8c878',lightCol:'rgba(255,200,130,A)'});
defTheme('tiel',{sky:['#5a5a5e','#8a8a88'],far:['#6a6a68','#7a7a76'],shape:'hills',tiles:{top:'#8a7a5a',topLt:'#a8987a',body:'#4a4434',bodyLt:'#5a5240',bodyDk:'#2a2620'},accent:'#c8b890',part:{kind:'fall',col:'#f0f0f0',sp:0.06,size:1},lightCol:'rgba(255,240,220,A)',grass:'#b8a070'});
defLook('bors',Object.assign({},LOOK.warden,{hs:'seon',kind:undefined}));Object.assign(NPCNAME,{bors:'보르스',lscribe:'잉크골 필경사',sera_young:'어린 세라핀'});defLook('lscribe',LOOK.scribe||{});if(LOOK.serafin)defLook('sera_young',Object.assign({},LOOK.serafin));addEntry('p2c4branch',{c:36,r:14,to:'p2c5hall',label:'같은 밤 · 카논에서',hidden:()=>!chDone('p2c4')});
chapter({id:'p2c5',num:'2부 「긴 밤」 · 5장',title:'세라핀의 감옥',short:'2부 5장',prev:'p2c4',home:'p2c5hall',
  party:st=>[{id:'lena'}],
  idle:{lscribe:'(누가 무엇을 빌렸는지가 아니라, 누가 무엇을 가지고 있는지 적는다.)',bors:'적힌 것은 사라지지 않는다. 선임이 그러셨죠.'},
  maps:[
    {id:'p2c5hall',name:'카논 · 대서고 (새 장부)',cols:80,rows:20,theme:'kanon_quiet',bright:0.35,safe:true,ceil:2,ground:17,props:[[6,'shelf'],[14,'shelf'],[30,'shelf'],[44,'shelf'],[58,'lamp'],[66,'shelf']],start:{c:4,r:16},
      npcs:[{id:'lscribe',c:20,r:16},{id:'lscribe',c:24,r:16},{id:'lscribe',c:36,r:16},{id:'lscribe',c:50,r:16}],portals:[{c:76,r:16,to:'p2c5stair',label:'원장실 뒷벽 · 감옥 계단',need:'letter'}]},
    {id:'p2c5stair',name:'서른다섯 칸',cols:60,rows:44,theme:'cellstair',bright:0.05,ceil:0,ground:41,solids:(()=>{const a=[];for(let i=0;i<35;i++)a.push([2+i,5+i,2+i,40]);return a;})(),start:{c:3,r:4},
      npcs:[{id:'bors',c:44,r:40}],portals:[{c:2,r:4,to:'p2c5hall',label:'원장실로'},{c:56,r:40,to:'p2c5cell',label:'마지막 방',need:'bors'}]},
    {id:'p2c5cell',name:'감옥 · 마지막 방',cols:34,rows:16,theme:'cellstair',bright:0.03,safe:true,ceil:2,ground:13,start:{c:4,r:12},
      npcs:[{id:'serafin',c:24,r:12}],portals:[{c:2,r:12,to:'p2c5stair',label:'복도로'}]},
    {id:'p2c5tiel',name:'티엘 · 갈대밭 (기억)',cols:90,rows:20,theme:'tiel',bright:0.7,safe:true,ground:17,props:[[70,'house'],[78,'house'],[84,'house']],start:{c:4,r:16}}],
  beats:[
    {id:'start',when:{map:'p2c5hall'},card:true,fn:()=>{P.cur='bran';},scene:[
      ['lena','레나','(카논은 조용해져 있었다. 붓이 종이를 긁는 소리, 인장 소리, 하루 열두 번의 종. 지금 그 종은 울리지 않는다. 칠 줄 아는 사람들은 일식궁의 사슬 아래에서 배를 타고 간 뒤 돌아오지 않았다.)'],
      ['lena','레나','(새 장부의 첫 장엔 레나가 직접 적었다. 카논에 남은 사람의 수. 새 장부는 빛을 적기 전에 사람을 먼저 적는다. 브란이 그렇게 하자고 했다.)'],
      ['lena','레나','(대서고는 불타지 않은 칸들만 남았다. 잉크골의 필경사 열여섯이 재를 치우고 새 책상을 놓았다. 누가 무엇을 빌렸는지가 아니라, 누가 무엇을 가지고 있는지. 누가 누구에게 기대고 있는지.)'],
      ['bran','브란','(새 장부의 가장 넓은 칸. 이름을 아직 정하지 못했다.) 아직 맞는 말이 없다.'],
      ['lena','레나','(원장실 바닥 아래, 한 층 더 내려가면 감옥이 있다. 레나는 매일 그 계단 앞을 지났다. 그리고 매일 내려가지 않았다. 봄, 여름. 한 번도.)']],hint:'구백구십 칸 앞 책상 · 미루의 편지'},
    {id:'letter',when:{map:'p2c5hall',at:{c:62,r:16,label:'구백구십 칸 책상'}},scene:[
      ['lena','레나','(두 번째 밤의 삼십일째. 루센에서 밤길을 걸어 온 편지. 살구등의 아이답게 숫자가 먼저. 등잔 하나에 열흘. 빈 배, 빈 빛병, 일지의 마지막 줄.) "등잔을 꺼라. 끌어당기는 것은 빛이다."'],
      ['lena','레나','(이렌의 물의 벽 앞에서 내가 한 말. 빌린 빛은 아래로 흐른다. 그런데 배는 속바다 위에 있었다. 이렌에서 멀리. 그러니까 끌어당긴 것은 아래가 아니었다. 다른 무언가였다.)'],
      ['bran','브란','(편지를 추심관이 서류를 읽는 방식으로 읽는다. 마지막 줄에서 멈춘다. 아저씨도 해 보셨잖아요. 안 닿았잖아요. 오래 본다.)'],
      ['bran','브란','일식궁에서 그것은 네 언니를 삼키지 않았다. 오르반은 삼켰다. 세라핀은 밀어냈다. 나는 그걸 반년 동안 생각했다.'],
      ['lena','레나','오늘 내려갈게.'],
      ['bran','브란','(고개를 들지 않고 붓을 든다. 쓰기 전에.) 보르스가 지키고 있다. 문을 열어 줄 거다.']],hint:'원장실 뒷벽 · 감옥 계단 (오른쪽 끝)'},
    {id:'bors',when:{map:'p2c5stair',talk:'bors'},scene:[
      ['lena','레나','(서른다섯 칸. 열여섯 칸에서 원장실의 빛이 끝났다. 스무 칸에서 벽이 차가워졌다. 서른 칸에서 등잔 불꽃이 아래로 기울었다. 그러나 끌려가지는 않았다. 불러내기는 하되 당기지는 않는.)'],
      ['bors','보르스','(가슴의 휘장은 없다. 놀라지 않는다.) 달마다 브란 선임이 오시면, 언젠가는 필경사님도 오실 거라고 하셨습니다. 그래서 의자를 하나 더 갖다 놓았는데. (먼지 하나 없는 빈 의자.)'],
      ['lena','레나','왜 여기 있어?'],
      ['bors','보르스','(오른손 손바닥. 등롱급 장부문. 가장자리가 손톱 하나 넓이만큼 거칠게 패여 있다.) 긁을 수가 없었습니다. 에른곶 다음 날 밤에. 여기까지만 했습니다. 그러고 나서 일식궁에 불려 올라갔고, 사슬 아래 링에서 저 사람을 끌어올렸습니다. 적힌 것은 사라지지 않는다. 선임이 그러셨죠.'],
      ['lena','레나','(에른곶에서 손을 내리지 못하던 사람. 언니를 끌어올린 사람.) 고마워.'],
      ['bors','보르스','(대답하지 않고 열쇠를 들고 복도 끝의 문으로 간다. 열두 방 가운데 지금은 하나뿐. 문을 열고, 들리지 않을 만큼 물러선다.)']],hint:'마지막 방'},
    {id:'cell',when:{map:'p2c5cell',talk:'serafin'},fn:()=>{chs('p2c5').flags.lit=1;MAPS.p2c5cell.bright=0.22;lvKey=-1;},scene:[
      ['lena','레나','(침상 하나, 물동이 하나. 벽의 등잔 고리는 비었고, 등잔은 바닥에. 꺼진 채, 기름이 가득 찬 채. 언니는 벽에 등을 기대고 앉아, 불빛이 닿자 눈을 감는다.)'],
      ['serafin','세라핀','꺼. 나는 빌린 빛 안 써. 알잖아. 보르스가 매일 기름을 채워 놓고 가. 나는 매일 안 켜. 우리 둘은 여기서 그런 놀이를 하고 있어. 반년째.'],
      ['lena','레나','기름불이야. 빌린 거 아니야. 루센에서는 다 이걸로 버텼어.'],
      ['serafin','세라핀','(눈을 뜬다. 레나의 얼굴을, 손을, 등잔을 살핀다.) 늦었네. 반년이나.'],
      ['lena','레나','(등잔을 고리에 걸고, 바닥의 언니 등잔에 불을 옮겨 붙인다. 두 개의 불. 언니는 막지 않는다. 다시 눈을 감지도 않는다.)'],
      ['lena','레나','(언니의 왼손. 끝까지 긁어낸 손바닥의 하얀 흉터. 그 위에 처음 보는 것. 손끝에서 두 번째 마디까지, 마른 잉크 같은 검은 자국.)'],
      ['serafin','세라핀','이거? 일식궁에서 그것이 나를 밀어낼 때 닿았어. 반년 동안 두 마디. 천천히 올라와.']],hint:'갈대 냄새 · 티엘의 기억 (방 안쪽 · ↑)'},
    {id:'memory',when:{map:'p2c5cell',at:{c:28,r:12,label:'갈대 냄새'}},go:{map:'p2c5tiel',c:4,r:16},scene:[
      ['lena','레나','티엘에는 갈대가 많았어. 겨울이면 누렇게 말라 바람에 서걱대던. 어른들은 등잔 기름이 비싸서 갈대를 태웠어. 그 불이 빛을 돌려주는 불이라는 건 아무도 몰랐지.']],hint:'(기억) 갈대 속으로 · 언니를 따라'},
    {id:'reeds',when:{map:'p2c5tiel',x:[50,62]},scene:[
      ['lena','레나','(구백팔십삼 년 겨울. 회색 외투 열 명. 광장에 단을 세우지는 않았다. 그럴 필요가 없었다. 보여줄 사람이 남지 않을 것이므로.)'],
      ['sera_young','어린 세라핀','(레나를 데리고 허리까지 오는 마른 갈대 속에 숨는다. 레나보다 네 살 많다. 그때는 아주 큰 차이였다. 입을 막고, 그다음엔 눈을 막는다.)'],
      ['lena','레나','(언니의 손이 떨렸다. 그래서 손가락 사이가 벌어졌다. 그래서 보았다. …갈대의 기억은 거기서 끝난다. 말라서 달콤한 냄새.)']],go:{map:'p2c5cell',c:22,r:12}},
    {id:'tiel',when:{map:'p2c5cell'},scene:[
      ['lena','레나','언니도 알지. 티엘이 왜 그랬는지. 대서기 회의록. 칠백팔십이 년. 환광형의 대상은 하층 거주자 가운데 연고가 적은 자를 우선한다. 그래서였어.'],
      ['lena','레나','그 뒤로 언니 손이 떨리는 걸 본 적이 없어. 한 번도. 손바닥을 긁을 때도. 일식궁에서 불을 던질 때도.'],
      ['serafin','세라핀','그때 다 떨었거든. 남은 게 없었어.'],
      ['lena','레나','아파?'],
      ['serafin','세라핀','아니. (등잔불에 비춘다. 반짝이지도, 빛을 먹지도 않는다. 종이 위의 잉크처럼.) 아무 느낌도 없어. 끝까지 긁어낸 손인데도 추우면 시리고 불을 대면 뜨겁거든. 이 두 마디는 아무것도 안 느껴. 내 것이 아닌 것처럼. …브란은 달마다 내려와서 이것만 보고 가. 몇 마디인지 세고. 추심관은 셈을 하지.'],
      ['lena','레나','미루가 편지를 보냈어. 루센에서. 읽어 줄게. (네가 있어서 나는 읽지 않아도 됐으니까. 언니는 눈을 감고, 한 번도 끊지 않고 듣는다. 마지막 줄까지.) "등잔을 꺼라. 끌어당기는 것은 빛이다. 빌린 빛."'],
      ['serafin','세라핀','빌린 빛이 아니야. 그 선장은 반만 맞았어. (반년 만에 처음 움직이는 사람처럼 몸을 기울인다.) 레나. 일식궁에서 그건 오르반을 삼켰어. 나는 밀어냈지. 왜인지 알아?'],
      ['serafin','세라핀','오르반에게는 읽을 게 있었어. 새벽급 장부문. 대서기의 인장. 그건 자기를 쓴 손을 알아봤어. 그리고 나한테는 읽을 게 없었어. 장부문이 없으니까. 그건 나를 못 읽었어. 그냥 길에 있는 돌처럼 밀어냈지.'],
      ['serafin','세라핀','(희년회 지하 서고에서 밤새 계획을 말하던 목소리.) 그건 장부를 따라가. 잉크로 된 빚이야. 적힌 것은 적힌 것을 찾아. 손바닥에 적힌 줄을. 그리고 그 줄에서 나오는 빛을. 그 배의 사람들이 들고 있던 건 상회의 장부에 적힌 빛이야. 그리고 그 사람들 손바닥에도 장부문이 있었지.'],
      ['lena','레나','장부문이 있는 사람은 모두 그것에게 보여.'],
      ['serafin','세라핀','아르타의 모든 사람. 희년회만 빼고. …나는 그걸 쓰러뜨릴 수 없어. 내 불은 장부를 태우는 불이야. 그건 장부에서 떨어져 나온 거지. 태울 데가 없어.'],
      ['serafin','세라핀','서류가 있을 거야. 그건 주인이 없어서 주인을 찾아. 누군가 그걸 자기 장부에 적어 주면 그리로 갈 거야. 빛을 빌려주는 척하면서. 그런 계약서가 어딘가 있을 거야. 등잔 하나에 열흘. 해가 없는데 빛병 삼백. 솔타르에.'],
      ['lena','레나','(숨이 멈춘다.) 미루는 지금 그리로 가고 있어.'],
      ['serafin','세라핀','그럼 그 아이는 찾을 거야. 그 아이는 셈을 알잖아. (반년 만에 침상에서 일어선다. 다리가 한 번 풀린다. 버틴다. 이번에는 손을 내밀지 않는다.)'],
      ['serafin','세라핀','레나. 그건 장부문을 보고 다가와. 그러니까 장부문이 있는 사람은 그것을 쫓을 수 없어. 보이는 순간 보이니까. 나는 그것에게 보이지 않아. 우리는 그것 바로 뒤까지 갈 수 있어. 삼키지 않고.'],
      ['serafin','세라핀','(검은 두 마디가 남은 손을 주먹 쥔다.) 그걸 쫓는 법을 알아. 나를 꺼내 줘.']],finish:true}],
  finish:{xp:30000,coin:10000,items:[['hp3',4],['inkvial',6]],sub:'"그걸 쫓는 법을 알아. 나를 꺼내 줘."',info:'다음: 검은 해안'},
  post(dt){const st=chs('p2c5');if(!st.done&&st.b.start&&['p2c5hall','p2c5stair','p2c5cell','p2c5tiel'].includes(M.id)&&P.cur!=='bran'){P.cur='bran';}},
  hud(){if(M.id==='p2c5stair'){const n=Math.max(0,Math.min(35,Math.floor(P.x/TS)-2));otxt('계단 '+n+' / 35',480,64,15,'#e8e0c8','#100808','center','800');}},
  things(cam){if(M.id==='p2c5tiel'){for(let i=0;i<300;i++){const X=(h2(i,2)*88+1)*TS-cam.x;if(X<-4||X>W+4)continue;const h=18+h2(i,3)*14,sw=Math.sin(S.time*1.2+i)*2;g.strokeStyle=i%3?'#c8b080':'#a89060';g.beginPath();g.moveTo(Math.round(X),17*TS-cam.y);g.lineTo(Math.round(X+sw),Math.round(17*TS-h-cam.y));g.stroke();}
      g.fillStyle='rgba(120,120,120,0.18)';g.fillRect(0,0,W,H);}
    if(M.id==='p2c5cell'){const X=22*TS-cam.x,Y=13*TS-cam.y;g.fillStyle='#2a2622';g.fillRect(Math.round(X-6),Math.round(Y-8),30,8);g.fillStyle='#3a3530';g.fillRect(Math.round(X+28),Math.round(Y-6),8,6);
      if(chs('p2c5').flags.lit||chs('p2c5').done){for(const x of [14,18]){const f=Math.floor(S.time*8)%2;g.fillStyle='#ffb060';g.fillRect(Math.round(x*TS-cam.x),Math.round(9*TS-cam.y-f),3,4);}}}},
  lights(cam){if(M.id==='p2c5cell'&&(chs('p2c5').flags.lit||chs('p2c5').done)){light(14*TS-cam.x,9*TS-cam.y,70,'rgba(255,190,120,A)');light(18*TS-cam.x,9*TS-cam.y,70,'rgba(255,190,120,A)');}
    if(M.id==='p2c5stair')light(P.x+5-cam.x,P.y-10-cam.y,50,'rgba(255,200,130,A)');}
});
