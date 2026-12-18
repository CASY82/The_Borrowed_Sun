/* ===== 3부 9장 「이름을 먹는 바다」 — 셈틀 (세온으로 진행) ===== */
defTheme('semtl',{sky:['#000000','#06060a'],far:['#0a0a0e','#121218'],shape:'spires',tiles:{top:'#5a5a62',topLt:'#8a8a94',body:'#2a2a30',bodyLt:'#34343c',bodyDk:'#141418'},accent:'#c8b890',part:{kind:'drift',col:'#8a8a94',sp:0.03,size:1},lightCol:'rgba(255,210,150,A)'});
RAMPS.cogn={base:'norm',ramp:['#0e0e12','#5a5a64','#c8c8d4']};RAMPS.tallyw={base:'moth',ramp:['#0a0a0e','#6a6a76','#e0d8c0']};
const G14=gearSet(14,46,['톱니 갈고리','셈틀 쇠사슬','쇠붓 모자','태엽 외투','톱니 장화','아직 반지'],['#d8d8e0','#7a7a86','#2a2a32']);
defMob('cogn',{name:'톱니에 끼인 녹틸',lv:47,hp:8200,atk:226,xp:1900,coin:[360,520],vk:'cogn',s:1.4,spd:42,drops:[['heatst',0.4],[G14.coat,0.012],[G14.hat,0.012],[G14.chain,0.008]]});
defMob('tallyw',{name:'셈의 잔향',lv:47,hp:6800,atk:220,xp:1850,coin:[350,510],vk:'tallyw',bw:22,bh:16,spd:100,fly:true,drops:[['inkvial',0.1],[G14.ring,0.012],[G14.boots,0.012],[G14.hook,0.008]]});
addEntry('p3c8void',{c:50,r:13,to:'p3c9sea',label:'이름을 부르며 · 계속',hidden:()=>!chDone('p3c8')});
const C9G=[];for(let i=0;i<14;i++){const r=96-i*6,L=i%2?[6,18]:[22,34];C9G.push([L[0],L[1],r]);}C9G.push([12,28,6]);
chapter({id:'p3c9',num:'3부 「공허」 · 9장',title:'이름을 먹는 바다',short:'3부 9장',prev:'p3c8',home:'p3c9shore',
  party:st=>[{id:'miru',sc:0.82,glow:'255,190,140'},{id:'goram',sc:1.25,stone:true},{id:'ina',sc:0.88}],
  maps:[
    {id:'p3c9sea',name:'공허 · 딸깍 소리',cols:60,rows:18,theme:'void',bright:0.25,safe:true,ground:14,start:{c:10,r:13}},
    {id:'p3c9shore',name:'셈틀 · 쇠의 땅',cols:120,rows:22,theme:'semtl',bright:0.12,ground:19,solids:[[30,16,40,18],[70,15,82,18]],plats:[[48,62,14],[90,104,13]],climbs:[[52,14,18],[94,13,18]],start:{c:4,r:18},
      spawns:[[24,18,'cogn'],[44,15,'tallyw'],[56,13,'cogn'],[76,14,'cogn'],[98,12,'tallyw'],[110,18,'cogn']],portals:[{c:116,r:18,to:'p3c9tower',label:'산의 한가운데로'}]},
    {id:'p3c9tower',name:'셈틀 · 산 하나만 한 장부',cols:40,rows:100,theme:'semtl',bright:0.16,ground:97,plats:C9G,climbs:[[20,6,96]],start:{c:4,r:96},
      spawns:C9G.slice(1,13).map(([a,b,r],i)=>[a+4,r-1,i%3?'cogn':'tallyw'])}],
  beats:[
    {id:'start',when:{map:'p3c9sea'},card:true,fn:()=>{P.cur='seon';},scene:[],hint:'소리가 들린다 · 이물 쪽으로'},
    {id:'tick',when:{map:'p3c9sea',x:[46,56]},scene:[
      ['echo','에코','(공허에서 사라지지 않는 소리를 들으며) 딸깍… 딸깍… 저 섬은 쇠로 만든 거대한 장부야. 누군가 해를 세려고 만든 기계가 주인 없이 아직도 돌고 있어.']],go:{map:'p3c9shore',c:4,r:18},hint:'톱니 사이로 난 길 · 산의 한가운데로'},
    {id:'shore',when:{map:'p3c9shore',x:[14,24]},scene:[]},
    {id:'hollow',when:{map:'p3c9tower'},scene:[],hint:'톱니를 밟고 꼭대기까지 오르자 (가운데 사슬 ↑)'},
    {id:'top',when:{map:'p3c9tower',at:{c:20,r:5,label:'돌지 않는 바퀴'}},fn:()=>{chs('p3c9').flags.needle=1;},scene:[
      ['seon','세온','제일 위에 돌지 않는 톱니바퀴 하나가 있어요! 저 톱니랑 뼈 나침반, 그리고 멀어지는 해가 전부 똑같은 곳을 가리키고 있어요. 해를 처음 빌려준 곳이 저기예요!']],finish:true}],
  finish:{xp:95000,coin:26000,items:[['hp3',6],['inkvial',10]],sub:'뼈 바늘, 셈틀의 톱니, 멀어지는 해. 셋이 빌려준 자의 쪽을 가리켰다.',info:'다음: 죽은 섬들'},
  post(dt){const st=chs('p3c9');if(!st.done&&st.b.start&&['p3c9sea','p3c9shore','p3c9tower'].includes(M.id)&&P.cur!=='seon')P.cur='seon';if(M.id==='p3c9sea'&&S.state==='play')for(const k of ['claim','sk1','sk2','sk3','sk4','repay'])pressed[k]=false;},
  hud(){if(M.id==='p3c9shore'||M.id==='p3c9tower'){const k=Math.floor(S.time*1.2)%2;if(k)otxt('딸깍',900,40,14,'#c8c8d4','#000','center','800');}},
  things(cam){if(M.id==='p3c9sea'){boneShip(cam,30*TS-cam.x,14*TS-cam.y,2.4);if(chs('p3c9').b.tick||true){const X=W*0.85,Y=H*0.4;for(let i=0;i<6;i++){g.strokeStyle='rgba(140,140,150,0.6)';g.beginPath();g.arc(Math.round(X+Math.cos(i)*30),Math.round(Y+Math.sin(i*1.3)*20),10+i*2,S.time*0.2+i,S.time*0.2+i+5);g.stroke();}}g.fillStyle='#ff6a3a';g.beginPath();g.arc(W*0.95,H*0.25,4,0,7);g.fill();}
    if(M.id==='p3c9shore'||M.id==='p3c9tower'){const step=Math.floor(S.time*1.2);for(let i=0;i<14;i++){const cx=(h2(i,1)*M.cols)*TS-cam.x,cy=(h2(i,2)*(M.rows-4))*TS-cam.y,rr=16+h2(i,3)*30;if(cx<-60||cx>W+60||cy<-60||cy>H+60)continue;g.strokeStyle='rgba(120,120,130,0.55)';g.lineWidth=3;g.beginPath();g.arc(Math.round(cx),Math.round(cy),Math.round(rr),0,7);g.stroke();g.lineWidth=1;
        for(let t=0;t<8;t++){const a=t/8*6.283+(step*(i%2?1:-1))*0.785/2;g.fillStyle='rgba(120,120,130,0.6)';g.fillRect(Math.round(cx+Math.cos(a)*rr-2),Math.round(cy+Math.sin(a)*rr-2),4,4);}}
      if(M.id==='p3c9tower'){for(let i=0;i<10;i++){const X=(i%2?2:37)*TS-cam.x,Y=(90-i*9)*TS-cam.y;if(Y<-30||Y>H+30)continue;g.fillStyle='rgba(220,210,190,0.35)';g.fillRect(Math.round(X),Math.round(Y-10),6,10);g.fillStyle='rgba(120,120,130,0.6)';g.fillRect(Math.round(X+3),Math.round(Y-20),1,10);}
        const X=20*TS+8-cam.x,Y=4*TS-cam.y;g.strokeStyle='#c8b890';g.lineWidth=3;g.beginPath();g.arc(Math.round(X),Math.round(Y),10,0,7);g.stroke();g.lineWidth=1;g.fillStyle='#c8b890';g.fillRect(Math.round(X+8),Math.round(Y-2),10,4);}}},
  lights(cam){if(M.id==='p3c9shore'||M.id==='p3c9tower'||M.id==='p3c9sea')light(P.x+5-cam.x,P.y-cam.y,90,'rgba(255,210,110,A)');}
});
