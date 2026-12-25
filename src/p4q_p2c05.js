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
      ['lena','레나','(카논은 낯설 만큼 조용해져 있었다. 원장실에서 한 층 더 내려가면 감옥이 있었다. 레나는 열 달째 그 계단을 피해 다녔다.)']],hint:'구백구십 칸 앞 책상 · 미루의 편지'},
    {id:'letter',when:{map:'p2c5hall',at:{c:62,r:16,label:'구백구십 칸 책상'}},scene:[
      ['lena','레나','미루의 편지야. \'등잔을 꺼라. 끌어당기는 것은 빛이다.\' …배를 끌어당긴 건 바다가 아니었어.'],
      ['bran','브란','일식궁에서 그건 네 언니를 삼키지 않았다. 오르반은 삼켰으면서 세라핀은 밀어냈지. 난 열 달 동안 그 이유를 생각했다.'],
      ['lena','레나','오늘 내려갈게.'],
      ['bran','브란','보르스가 지키고 있다. 문을 열어 줄 거다.']],hint:'원장실 뒷벽 · 감옥 계단 (오른쪽 끝)'},
    {id:'bors',when:{map:'p2c5stair',talk:'bors'},scene:[
      ['bors','보르스','브란 선임이 오실 때마다 그러셨습니다. 언젠가는 필경사님도 내려오실 거라고요. 그래서 의자를 하나 더 갖다 두었습니다.'],
      ['lena','레나','왜 여기 있어?'],
      ['bors','보르스','(절반만 긁다 만 왼손바닥을 펴 보이며) 끝까지 긁어낼 수가 없었습니다. 적힌 것은 사라지지 않으니까요. 네가 본 것도 적힌 거라고, 선임이 그러셨습니다.'],
      ['lena','레나','고마워.']],hint:'마지막 방'},
    {id:'cell',when:{map:'p2c5cell',talk:'serafin'},fn:()=>{chs('p2c5').flags.lit=1;MAPS.p2c5cell.bright=0.22;lvKey=-1;},scene:[
      ['serafin','세라핀','꺼. 나 빌린 빛 안 쓰는 거 알잖아.'],
      ['lena','레나','기름불이야. 빌린 빛이 아니라고. 루센 사람들은 다 이걸로 밤을 버텼어.'],
      ['serafin','세라핀','늦었네. 열 달이나 걸렸구나. (검게 물든 손가락을 내려다보며) 이거? 일식궁에서 그게 나를 밀어낼 때 스쳤어. 열 달 동안 두 마디. 아주 천천히 올라오고 있어.']],hint:'갈대 냄새 · 티엘의 기억 (방 안쪽 · '+KT.up+')'},
    {id:'memory',when:{map:'p2c5cell',at:{c:28,r:12,label:'갈대 냄새'}},go:{map:'p2c5tiel',c:4,r:16},scene:[
      ['lena','레나','(티엘에는 갈대가 많았다. 레나는 늘 다른 어떤 기억보다 그 풍경부터 먼저 떠올렸다.)']],hint:'(기억) 갈대 속으로 · 언니를 따라'},
    {id:'reeds',when:{map:'p2c5tiel',x:[50,62]},scene:[
      ['lena','레나','(추심관들은 983년 겨울, 갈대가 가장 바싹 말랐을 때 왔다. 언니는 레나를 데리고 엄마가 일하던 도장간 마루 밑에 숨었다. 레나의 눈을 가린 언니의 손이 심하게 떨리고 있었다. 널 틈으로 한 줄로 선 신발들이 보였다.)']],go:{map:'p2c5cell',c:22,r:12}},
    {id:'tiel',when:{map:'p2c5cell'},scene:[
      ['lena','레나','그 뒤로 언니 손이 떨리는 걸 본 적이 없어. 단 한 번도.'],
      ['serafin','세라핀','그때 다 떨었거든. 더 남아 있을 떨림이 없었어.'],
      ['serafin','세라핀','레나. 그 녀석은 장부를 따라 움직여. 적힌 것은 결국 적힌 것을 찾아가게 되어 있어. 오르반에게는 읽을 게 있었지. 나한테는 아무것도 없었고. 그래서 길가의 돌멩이처럼 밀어낸 거야.'],
      ['serafin','세라핀','주인이 없는 빚은 새 주인을 찾거든. 등잔 하나에 열흘. 해가 없는데 빛병이 삼백 개씩 나오는 곳. 솔타르야.'],
      ['lena','레나','미루가 지금쯤 거기 닿았을 거야.'],
      ['serafin','세라핀','그걸 쫓는 법을 알아. 나를 여기서 꺼내 줘.']],finish:true}],
  finish:{xp:30000,coin:10000,items:[['hp3',4],['inkvial',6]],sub:'"그걸 쫓는 법을 알아. 나를 꺼내 줘."',info:'다음: 검은 해안'},
  post(dt){const st=chs('p2c5');if(!st.done&&st.b.start&&['p2c5hall','p2c5stair','p2c5cell','p2c5tiel'].includes(M.id)&&P.cur!=='bran'){P.cur='bran';}},
  hud(){if(M.id==='p2c5stair'){const n=Math.max(0,Math.min(35,Math.floor(P.x/TS)-2));otxt('계단 '+n+' / 35',480,64,15,'#e8e0c8','#100808','center','800');}},
  things(cam){if(M.id==='p2c5tiel'){for(let i=0;i<300;i++){const X=(h2(i,2)*88+1)*TS-cam.x;if(X<-4||X>W+4)continue;const h=18+h2(i,3)*14,sw=Math.sin(S.time*1.2+i)*2;g.strokeStyle=i%3?'#c8b080':'#a89060';g.beginPath();g.moveTo(Math.round(X),17*TS-cam.y);g.lineTo(Math.round(X+sw),Math.round(17*TS-h-cam.y));g.stroke();}
      g.fillStyle='rgba(120,120,120,0.18)';g.fillRect(0,0,W,H);}
    if(M.id==='p2c5cell'){const X=22*TS-cam.x,Y=13*TS-cam.y;StoryArt.cot(X+8,Y,46,24);
      if(chs('p2c5').flags.lit||chs('p2c5').done){for(const x of [14,18]){const f=Math.floor(S.time*8)%2;g.fillStyle='#ffb060';g.fillRect(Math.round(x*TS-cam.x),Math.round(9*TS-cam.y-f),3,4);}}}},
  lights(cam){if(M.id==='p2c5cell'&&(chs('p2c5').flags.lit||chs('p2c5').done)){light(14*TS-cam.x,9*TS-cam.y,70,'rgba(255,190,120,A)');light(18*TS-cam.x,9*TS-cam.y,70,'rgba(255,190,120,A)');}
    if(M.id==='p2c5stair')light(P.x+5-cam.x,P.y-10-cam.y,50,'rgba(255,200,130,A)');}
});
