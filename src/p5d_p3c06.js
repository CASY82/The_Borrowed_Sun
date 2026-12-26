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
      ['bran','브란','(뼈배 만에서 보낸 여섯째 밤이었다.) 관에도 글자가 있었지. 관마다 머리맡에. 그때는 못 읽었고. 지금은?'],
      ['lena','레나','절반쯤은 읽을 거야.']],hint:'불 옆의 고람'},
    {id:'decide',when:{map:'p3c6camp',talk:'goram'},scene:[
      ['goram','고람','두르마가 말했지. 깨우지 말라고.'],
      ['bran','브란','읽기만 할 거다. 금이 계속 가면 언젠가는 열려. 그날 저 사람들이 누군지도 모르는 채로 앞에 서 있게 된다면…….'],
      ['goram','고람','배는 내가 보지. 너희가 다녀올 동안 파낼 수 있는 데까지 파 놓겠다.'],
      ['seon','세온','등도 다시 봐 주실래요? 그 단에도 글자가 있을 것 같아요.']],go:{map:'p3c6road',c:4,r:20},hint:'얼음의 방으로 돌아가자'},
    {id:'enter',when:{map:'p3c6road',talk:'nogi'},scene:[
      ['nogi','녹이','금이 늘었습니다. 어제는 세 번 났습니다.']],hint:'얼음의 방으로'},
    {id:'read',when:{map:'p3c6hall',at:{c:12,r:18,label:'가장 가까운 관'}},scene:[
      ['lena','레나','배에 있던 거랑 같아. 빌린 자, 빌려준 자, 빌린 것, 만기. 그런데 한 줄이 더 있어. \'잠든 날.\' 그 옆이…… \'깨어날 날.\' 여기는 비었어.'],
      ['bran','브란','레나. 손바닥을 봐.'],
      ['lena','레나','장부문이야. 아니야. 장부문이 이거야. 이걸 보고 만든 거야. 배운 거야. 먼저 온 사람들한테서.']],hint:'방 안쪽 · 이나가 부른다'},
    {id:'small',when:{map:'p3c6hall',at:{c:56,r:18,label:'작은 관'}},scene:[
      ['ina','이나','여기 와 봐. 작은 관이야. 손등이…… 반딧불이야.'],
      ['lena','레나','\'우리는 빛을 빌렸다. 그러므로 우리의 손은 갚을 때까지 빛난다.\''],
      ['miru','미루','(미루는 제 손등을 내려다보았다.) 이걸 우리는 노래로만 알아요. 손이 밝은 건 미안해서라고. 뭐가 미안한지는 노래에 없어요.']],hint:'방의 끝 · 등의 단'},
    {id:'base',when:{map:'p3c6hall',at:{c:82,r:18,label:'등의 단 옆면'}},scene:[
      ['lena','레나','\'등이 켜져 있는 동안, 빌린 자는 빚을 갚는 중이다. 등이 꺼지면, 빌려준 자가 거두어 간다.\' 한 줄 더 있어. \'등은 내어 주는 빛만 받는다.\''],
      ['seon','세온','그럼 내가 주면 켜지겠네요.'],
      ['bran','브란','안 된다. 너는 그 사람보다 훨씬 작아. 그리고 너는 혼자가 아니야. 네가 닳으면…….'],
      ['seon','세온','혼자 아니에요. 그러니까 할 수 있어요.'],
      ['miru','미루','조금만요. 줄에서 넘치는 만큼만 줄게요. 나도 세온도 줄지 않게, 남는 것만.'],
      ['lena','레나','시간을 벌 수 있어. 갚는 중이면 안 거둬 가. 배를 고치고 띄울 때까지만이라도.'],
      ['bran','브란','조금만이다. 내가 그만하라고 하면 바로 떼는 거다. 왜냐고 묻지 말고. …나는 등을 안 볼 거다. 관을 볼 거야.']],hint:'등에 손을 대자 · '+KT.up},
    {id:'light',when:{map:'p3c6hall',at:{c:84,r:18,label:'마지막 등'}},fn:()=>{chs('p3c6').flags.lit=1;},scene:[
      ['bran','브란','(손가락 한 마디만 한 불꽃이었다. 흔들리지 않았다. 천 년 동안 서 있던 그 자리에 그 모양으로 꼿꼿이 섰다. 금빛이었다.)'],
      ['bran','브란','(브란은 켜진 등을 보지 않았다. 관들을 보고 있었다.) 조용하다.']]},
    {id:'wake',when:{map:'p3c6hall',at:{c:78,r:18,label:'녹고 있는 관'}},fn:()=>{chs('p3c6').flags.melt=1;},scene:[
      ['bran','브란','미루. 그만. 얼음이 녹는다.'],
      ['miru','미루','세온, 줄 멈춰!'],
      ['seon','세온','멈추는 법을 몰라요. 미루가 걸고 내가 돌려주는 건데…… 멈추면 나는…….'],
      ['bran','브란','(머리맡에 글자가 있었다. \'란.\' 얼음에 가느다란 금이 한 줄 갔다. 감겨 있던 두 눈이 떠졌다.)']],finish:true}],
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
