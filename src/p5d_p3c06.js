/* ===== 3부 6장 「침묵의 관」 (브란으로 진행) ===== */
addEntry('p3c5bay',{c:184,r:18,to:'p3c6camp',label:'엿새째 밤 · 뼈 불 옆',hidden:()=>!chDone('p3c5')});
chapter({id:'p3c6',num:'3부 「공허」 · 6장',title:'침묵의 관',short:'3부 6장',prev:'p3c5',home:'p3c6camp',
  party:st=>[{id:'miru',sc:0.82,glow:'255,190,140'},{id:'ina',sc:0.88},{id:'lena'}].concat(st.b.decide?[]:[{id:'goram',sc:1.25,stone:true}]),
  maps:[
    {id:'p3c6camp',name:'뼈배 만 · 엿새째 밤',cols:50,rows:18,theme:'eira_ice',bright:0.1,safe:true,ground:15,start:{c:6,r:14},npcs:[{id:'goram',c:30,r:14,sc:1.25}],portals:[{c:46,r:14,to:'p3c6road',label:'에이라 · 얼음의 방으로',need:'decide'}]},
    {id:'p3c6road',name:'에이라 · 얼음의 방으로 돌아가는 길',cols:150,rows:24,theme:'eira_ice',bright:0.12,ground:21,solids:[[30,18,40,20],[88,17,100,20]],plats:[[56,70,16],[110,126,15]],climbs:[[60,16,20],[114,15,20]],start:{c:4,r:20},
      spawns:[[22,17,'icewisp'],[44,20,'frostkin'],[62,15,'ribwind'],[80,20,'frostkin'],[104,20,'frostkin'],[118,14,'icewisp'],[138,20,'frostkin']],npcs:[{id:'nogi',c:140,r:20}],portals:[{c:2,r:20,to:'p3c6camp',label:'뼈배 만 · 고람의 불 옆'},{c:146,r:20,to:'p3c6hall',label:'얼음의 방'}]},
    {id:'p3c6hall',name:'에이라 · 침묵의 관 (금이 늘어난)',cols:90,rows:22,theme:'eira_hall',bright:0.12,safe:true,ceil:2,ground:19,start:{c:4,r:18},portals:[{c:2,r:18,to:'p3c6road',label:'에이라 · 얼음의 방 밖으로'}]}],
  beats:[
    {id:'start',when:{map:'p3c6camp'},card:true,fn:()=>{P.cur='bran';},scene:[],hint:'불 옆의 고람'},
    {id:'decide',when:{map:'p3c6camp',talk:'goram'},scene:[],go:{map:'p3c6road',c:4,r:20},hint:'얼음의 방으로 돌아가자'},
    {id:'enter',when:{map:'p3c6road',talk:'nogi'},scene:[],hint:'얼음의 방으로'},
    {id:'read',when:{map:'p3c6hall',at:{c:12,r:18,label:'가장 가까운 관'}},scene:[],hint:'방 안쪽 · 이나가 부른다'},
    {id:'small',when:{map:'p3c6hall',at:{c:56,r:18,label:'작은 관'}},scene:[],hint:'방의 끝 · 등의 단'},
    {id:'base',when:{map:'p3c6hall',at:{c:82,r:18,label:'등의 단 옆면'}},scene:[
      ['lena','레나','등 받침에 란의 글자로 적혀 있어! \'등이 켜져 있는 동안 빌린 자는 갚는 중이다. 등이 꺼지면 빌려준 자가 거둔다.\' 지금 우리가 이 등을 조금만 다시 켜 두면 해가 사라지는 걸 늦출 수 있어!']],hint:'등에 손을 대자 · ↑'},
    {id:'light',when:{map:'p3c6hall',at:{c:84,r:18,label:'마지막 등'}},fn:()=>{chs('p3c6').flags.lit=1;},scene:[
      ['bran','브란','(미루와 세온이 둥근 등에 손을 대고 빛을 불어넣자, 천 년 만에 마지막 등에 다시 작은 불꽃이 켜졌다. 그러나 그 빛의 온기에 바로 옆의 가장 오래된 얼음 관이 녹아내렸다.)']]},
    {id:'wake',when:{map:'p3c6hall',at:{c:78,r:18,label:'녹고 있는 관'}},fn:()=>{chs('p3c6').flags.melt=1;},scene:[
      ['bran','브란','미루, 멈춰! 얼음이 녹고 있어! …관 속 여자가 눈을 떴다!']],finish:true}],
  finish:{xp:82000,coin:23000,items:[['hp3',6],['inkvial',10]],sub:'마지막 등이 다시 켜졌다. 그리고 란의 관에서, 눈이 떠졌다.',info:'다음: 먼저 온 사람들'},
  post(dt){const st=chs('p3c6');if(!st.done&&st.b.start&&['p3c6camp','p3c6road','p3c6hall'].includes(M.id)&&P.cur!=='bran')P.cur='bran';},
  things(cam){if(M.id==='p3c6camp'){const X=24*TS-cam.x,Y=15*TS-cam.y,f=Math.floor(S.time*8)%3;g.fillStyle='#e8e0d0';g.fillRect(Math.round(X-6),Math.round(Y-3),16,3);g.fillStyle='#ffd08a';g.fillRect(Math.round(X-1),Math.round(Y-10-f),6,7+f);}
    if(M.id==='p3c6hall'){const st=chs('p3c6'),lit=st.flags.lit||st.done;for(let row=0;row<3;row++)for(let i=0;i<24;i++){const X=(6+i*3.1)*TS-cam.x,Y=(19-row*5)*TS-cam.y;if(X<-30||X>W+30)continue;g.fillStyle=lit?'rgba(230,210,160,0.32)':'rgba(170,200,230,0.32)';g.fillRect(Math.round(X),Math.round(Y-12),36,12);g.fillStyle='rgba(50,70,90,0.55)';g.fillRect(Math.round(X+8),Math.round(Y-9),18,6);
        if(i===16&&row===0){g.fillStyle=`rgba(255,200,120,${0.3+0.4*Math.max(0,Math.sin(S.time))})`;g.fillRect(Math.round(X+12),Math.round(Y-8),3,2);}}
      const LX=84*TS+8-cam.x,LY=16*TS-cam.y;g.fillStyle='#22303e';g.fillRect(Math.round(LX-10),Math.round(LY+6),20,4);g.fillStyle='rgba(200,220,240,0.35)';g.beginPath();g.arc(Math.round(LX),Math.round(LY),8,0,7);g.fill();g.fillStyle=lit?'#ffd070':'#000';g.fillRect(Math.round(LX-1),Math.round(LY-3),3,6);
      const CX=78*TS-cam.x,CY=19*TS-cam.y;g.fillStyle=st.flags.melt||st.done?'rgba(200,230,255,0.25)':'rgba(170,200,230,0.45)';g.fillRect(Math.round(CX-14),Math.round(CY-16),44,16);if(st.flags.melt||st.done){g.fillStyle='#e8e8f0';g.fillRect(Math.round(CX+2),Math.round(CY-12),10,8);for(let i=0;i<4;i++){g.fillStyle='rgba(180,220,255,0.7)';g.fillRect(Math.round(CX-14+i*12),Math.round(CY+((S.time*20+i*7)%10)),1,2);}}
      g.fillStyle='#000';g.fillRect(Math.round(88*TS-cam.x),Math.round(19*TS-cam.y),W,H);}},
  lights(cam){if(M.id==='p3c6camp')light(24*TS-cam.x,13*TS-cam.y,110,'rgba(255,190,120,A)');if(M.id==='p3c6road')light(P.x+5-cam.x,P.y-6-cam.y,90,'rgba(255,210,150,A)');
    if(M.id==='p3c6hall'){light(P.x+5-cam.x,P.y-6-cam.y,80,'rgba(255,210,150,A)');const st=chs('p3c6');if(st.flags.lit||st.done)light(84*TS+8-cam.x,16*TS-cam.y,260,'rgba(255,220,140,A)');}}
});
