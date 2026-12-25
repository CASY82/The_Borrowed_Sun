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
    {id:'start',when:{map:'p3c6camp'},card:true,fn:()=>{P.cur='bran';},scene:[
      ['bran','브란','(뼈배 만에서 보낸 여섯째 밤이었다.) 관들에도 글자가 적혀 있었지. 그때는 읽지 못했잖아. 하지만 지금은 어때?'],
      ['lena','레나','절반쯤은 읽을 수 있을 거야.']],hint:'불 옆의 고람'},
    {id:'decide',when:{map:'p3c6camp',talk:'goram'},scene:[
      ['goram','고람','두르마께서 분명히 말씀하셨다. 절대 깨우지 말라고.'],
      ['bran','브란','읽기만 할 뿐이다. 관은 어차피 저절로 열리게 되어 있어. 그날이 왔을 때 우리가 그들이 누구인지도 모른다면…….'],
      ['goram','고람','내가 여기 남겠다. 너희가 돌아올 때까지 배를 파내고 고쳐 놓지.'],
      ['seon','세온','꺼진 등도 같이 봐 주실래요? 그 등에도 읽을 수 있는 글자가 있는지 확인하고 싶어요.']],go:{map:'p3c6road',c:4,r:20},hint:'얼음의 방으로 돌아가자'},
    {id:'enter',when:{map:'p3c6road',talk:'nogi'},scene:[
      ['nogi','녹이','금이 늘었습니다. 어제는 세 번 소리가 났습니다.']],hint:'얼음의 방으로'},
    {id:'read',when:{map:'p3c6hall',at:{c:12,r:18,label:'가장 가까운 관'}},scene:[
      ['lena','레나','빌린 자, 빌려준 자, 빌린 것, 만기. 그런데 한 줄이 더 붙어 있어. \'잠든 날\'. 그 옆에 \'깨어날 날\', 이건 빈칸이야.'],
      ['bran','브란','레나. 손바닥을 봐.'],
      ['lena','레나','장부문이야. 아니…… 장부문의 원형이야. 장부원이 만들어 낸 게 아니었어. 배워 온 거야. 먼저 온 사람들한테서.']],hint:'방 안쪽 · 이나가 부른다'},
    {id:'small',when:{map:'p3c6hall',at:{c:56,r:18,label:'작은 관'}},scene:[
      ['ina','이나','이것 좀 봐. 손등이…… 반딧불이야.'],
      ['lena','레나','\'우리는 빛을 빌렸다. 그러므로 우리의 손은 갚을 때까지 빛난다.\''],
      ['miru','미루','(반딧족의 빛나는 손은 축복이 아니라 영수증이었다. 미루는 자신의 손등을 말없이 내려다보았다.)']],hint:'방의 끝 · 등의 단'},
    {id:'base',when:{map:'p3c6hall',at:{c:82,r:18,label:'등의 단 옆면'}},scene:[
      ['lena','레나','\'등이 켜져 있는 동안 빌린 자는 빚을 갚는 중이다. 등이 꺼지면 빌려준 자가 거두어 간다.\' 한 줄이 더 있어. \'등은 내어 주는 빛만 받는다.\''],
      ['seon','세온','그렇다면 내가 빛을 주면 다시 켜진다는 뜻이네요.'],
      ['bran','브란','안 된다. 넌 칠번보다 훨씬 작고, 게다가 지금은 혼자가 아니냐.'],
      ['seon','세온','혼자 아니에요.'],
      ['miru','미루','딱 조금만요. 나랑 세온의 빛이 줄어들지 않을 만큼만요.'],
      ['lena','레나','시간을 얻을 수 있어. 우리가 공허를 건너는 동안 버틸 시간을.'],
      ['bran','브란','정말 조금만이다. 내가 멈추라고 하면 즉시 손을 떼야 한다.']],hint:'등에 손을 대자 · '+KT.up},
    {id:'light',when:{map:'p3c6hall',at:{c:84,r:18,label:'마지막 등'}},fn:()=>{chs('p3c6').flags.lit=1;},scene:[
      ['bran','브란','(처음에는 아무 일도 일어나지 않았다. 그러다 불꽃이 타올랐던 그 자리에서, 손가락 한 마디 남짓한 빛이 피어올랐다. 마지막 등이 다시 켜졌다.)'],
      ['bran','브란','(하지만 브란은 켜진 등을 보지 않고 곧장 관들을 주시했다. 등지기는 불을 켠 뒤 불꽃 자체를 보지 않는다.)']]},
    {id:'wake',when:{map:'p3c6hall',at:{c:78,r:18,label:'녹고 있는 관'}},fn:()=>{chs('p3c6').flags.melt=1;},scene:[
      ['bran','브란','미루. 지금 당장 멈춰라. 얼음이 녹고 있다.'],
      ['miru','미루','세온, 줄을 멈춰!'],
      ['seon','세온','멈추는 법을 몰라요. 여기서 멈추면 난…….'],
      ['bran','브란','(관의 머리맡에 글자가 새겨져 있었다. \'란.\' 얼음 표면에 가느다란 금이 한 줄 갔다. 감겨 있던 두 눈이 스르르 떠졌다.)']],finish:true}],
  finish:{xp:82000,coin:23000,items:[['hp3',6],['inkvial',10]],sub:'마지막 등이 다시 켜졌다. 그리고 란의 관에서, 눈이 떠졌다.',info:'다음: 먼저 온 사람들'},
  post(dt){const st=chs('p3c6');if(!st.done&&st.b.start&&['p3c6camp','p3c6road','p3c6hall'].includes(M.id)&&P.cur!=='bran')P.cur='bran';},
  things(cam){if(M.id==='p3c6camp'){const X=24*TS-cam.x,Y=15*TS-cam.y,f=Math.floor(S.time*8)%3;StoryArt.fire(X,Y);}
    if(M.id==='p3c6hall'){const st=chs('p3c6'),lit=st.flags.lit||st.done;for(let row=0;row<3;row++)for(let i=0;i<24;i++){const X=(6+i*3.1)*TS-cam.x,Y=(19-row*5)*TS-cam.y;if(X<-30||X>W+30)continue;StoryArt.ice(X+18,Y,40,20,lit?.98:.7);
        if(i===16&&row===0){g.fillStyle=`rgba(255,200,120,${0.3+0.4*Math.max(0,Math.sin(S.time))})`;g.fillRect(Math.round(X+12),Math.round(Y-8),3,2);}}
      const LX=84*TS+8-cam.x,LY=16*TS-cam.y;(lit?StoryArt.light:StoryArt.dark)(LX,LY+10,20,38);
      const CX=78*TS-cam.x,CY=19*TS-cam.y;StoryArt.ice(CX+8,CY,46,24,st.flags.melt||st.done?.35:1);if(st.flags.melt||st.done){g.fillStyle='#e8e8f0';g.fillRect(Math.round(CX+2),Math.round(CY-12),10,8);for(let i=0;i<4;i++){g.fillStyle='rgba(180,220,255,0.7)';g.fillRect(Math.round(CX-14+i*12),Math.round(CY+((S.time*20+i*7)%10)),1,2);}}
      g.fillStyle='#000';g.fillRect(Math.round(88*TS-cam.x),Math.round(19*TS-cam.y),W,H);}},
  lights(cam){if(M.id==='p3c6camp')light(24*TS-cam.x,13*TS-cam.y,110,'rgba(255,190,120,A)');if(M.id==='p3c6road')light(P.x+5-cam.x,P.y-6-cam.y,90,'rgba(255,210,150,A)');
    if(M.id==='p3c6hall'){light(P.x+5-cam.x,P.y-6-cam.y,80,'rgba(255,210,150,A)');const st=chs('p3c6');if(st.flags.lit||st.done)light(84*TS+8-cam.x,16*TS-cam.y,260,'rgba(255,220,140,A)');}}
});
