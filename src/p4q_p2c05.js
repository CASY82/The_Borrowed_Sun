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
    {id:'start',when:{map:'p2c5hall'},card:true,fn:()=>{P.cur='bran';},scene:[],hint:'구백구십 칸 앞 책상 · 미루의 편지'},
    {id:'letter',when:{map:'p2c5hall',at:{c:62,r:16,label:'구백구십 칸 책상'}},scene:[
      ['lena','레나','브란 선배, 미루한테 편지가 왔어요. 솔타르에 겹빚이 나타났대요. 겹빚을 어떻게 쫓아야 할지 아는 사람은… 지하 감옥에 있는 언니뿐이에요.']],hint:'원장실 뒷벽 · 감옥 계단 (오른쪽 끝)'},
    {id:'bors',when:{map:'p2c5stair',talk:'bors'},scene:[],hint:'마지막 방'},
    {id:'cell',when:{map:'p2c5cell',talk:'serafin'},fn:()=>{chs('p2c5').flags.lit=1;MAPS.p2c5cell.bright=0.22;lvKey=-1;},scene:[
      ['serafin','세라핀','(검은 자국이 두 마디까지 번진 손을 보이며) 오랜만이네, 레나. 이 검은 자국? 일식궁에서 겹빚이 날 밀어낼 때 묻은 거야. 아주 천천히 올라오고 있어.']],hint:'갈대 냄새 · 티엘의 기억 (방 안쪽 · ↑)'},
    {id:'memory',when:{map:'p2c5cell',at:{c:28,r:12,label:'갈대 냄새'}},go:{map:'p2c5tiel',c:4,r:16},scene:[],hint:'(기억) 갈대 속으로 · 언니를 따라'},
    {id:'reeds',when:{map:'p2c5tiel',x:[50,62]},scene:[],go:{map:'p2c5cell',c:22,r:12}},
    {id:'tiel',when:{map:'p2c5cell'},scene:[
      ['lena','레나','언니, 983년 겨울 고향 티엘에서… 추심관들이 우리 마을을 환광형으로 쓸어 버렸을 때, 갈대밭에 숨어서 내 눈을 가려 줬잖아. 나 다 기억해. 언니가 왜 장부를 태우려 했는지도 이제 알아.'],
      ['serafin','세라핀','그래… 겹빚은 그냥 불로 태운다고 없어지지 않아. 대신 그 녀석을 쫓아가는 법은 내가 알아. 날 꺼내 줘, 레나. 솔타르로 가자.']],finish:true}],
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
