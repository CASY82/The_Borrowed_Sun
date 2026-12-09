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
      ['bran','브란','(고람은 낮마다 일곱 등지기의 배를 손마디로 두드린다. 뼈의 결을 듣는다고. 띄울 수 있다고. 얼음에서 꺼내는 데 한 달, 고치는 데 한 달. 레나는 도장의 글자를 하나씩 녹스 글에 맞춘다. 열쇠를 깎는 사람처럼.)'],
      ['bran','브란','(브란은 할 일이 없다. 등지기는 등이 있으면 할 일이 있는 사람이다. 등잔을 켜서 불 옆에 놓아 두는 것은 일이 아니다.)'],
      ['bran','브란','관들에도 글자가 있었지. 얼음의 방에서. 관마다 머리맡에. 그때는 못 읽었지. 지금은.'],
      ['lena','레나','(사흘째 제대로 자지 못한 붉은 눈.) 반은. 반은 읽을 수 있을 거야.']],hint:'불 옆의 고람'},
    {id:'decide',when:{map:'p3c6camp',talk:'goram'},scene:[
      ['goram','고람','(불에 뼈를 넣다가 멈춘다.) 두르마가 말했다. 깨우지 마라고.'],
      ['bran','브란','읽는 것뿐이다. 깨우지 않는다. 두드리지도 않는다.'],
      ['goram','고람','관은 이미 금이 가고 있다. 우리가 두드리지 않아도.'],
      ['bran','브란','그러니까 가야 한다. 관은 저절로 열릴 거다. 등이 꺼졌으니까. 칠번이 없으니까. 그때 우리가 그 사람들이 누군지 모르면. 무엇을 지고 왔는지 모르면.'],
      ['goram','고람','(고르딘 사람은 말의 끝을 재지 않는다. 뼈를 불에 넣는다.) 배는 여기 둔다. 내가 남는다. 돌아와서 고친다.'],
      ['bran','브란','(미루는 세온을 무릎에 올려놓고 작은 등을 손가락 하나로 천천히 쓸고 있다. 담보. 세 해 전 대원장에서 그 말을 읽었을 때 미루는 화를 냈다. 지금은 울지도 화를 내지도 않는다.) 미루.'],
      ['miru','미루','갈 거예요. 나도. 세온도.'],
      ['seon','세온','(레나를 본다.) 등을 같이 봐 줄래요? 꺼진 등. 그것도 읽을 수 있는지.'],
      ['bran','브란','(그 물음이 왜 불편한지 그때는 몰랐다.)']],go:{map:'p3c6road',c:4,r:20},hint:'얼음의 방으로 돌아가자'},
    {id:'enter',when:{map:'p3c6road',talk:'nogi'},scene:[
      ['nogi','녹이','(입구에서 멈춘다.) 에이라 사람은 이제 그 방에 들어가지 않습니다. 저도. 등이 꺼진 뒤로는. (등을 기다리는 사람처럼 방 안쪽을 본다.)']],hint:'얼음의 방으로'},
    {id:'read',when:{map:'p3c6hall',at:{c:12,r:18,label:'가장 가까운 관'}},scene:[
      ['lena','레나','(머리맡의 얼음을 닦는다. 다섯 줄.) 배와 같아. 빌린 자. 빌려준 자. 빌린 것. 만기. 그리고 하나가 더 있어. …잠든 날. 그리고 깨어날 날. 빈칸이야.'],
      ['bran','브란','(등잔을 내린다. 무릎을 감은 팔. 그 끝의 손바닥. 얼음을 지나 희미하게, 무늬. 태어난 지 이레 만에 장부원의 서기가 아이의 손바닥에 새기는 무늬. 장부문.) …레나.'],
      ['lena','레나','(입술이 하얗게 굳는다.) 장부문이야. 아니. 장부문의 어머니.'],
      ['bran','브란','(다음 관. 다음. 다음. 둥글고, 각지고, 꽃처럼 펼쳐진. 다섯 잎. 살구꽃 자국. 살구등 가문의 표.) 장부원이 만든 게 아니었구나.'],
      ['lena','레나','배운 거야. 먼저 온 사람들한테. 그들은 자기 섬에서 빚을 그렇게 적었어. 몸에. 손바닥에. 도망쳐도 지워지지 않게. 여섯 등지기의 아이들이 장부원을 열 때, 이 방에 왔었나 봐. 빚을 적는 법을 배우러.']],hint:'방 안쪽 · 이나가 부른다'},
    {id:'small',when:{map:'p3c6hall',at:{c:56,r:18,label:'작은 관'}},scene:[
      ['ina','이나','봐. (그림자가 북쪽이 아니라 그 관을 향해 있다.)'],
      ['bran','브란','(사람의 관이라기엔 너무 작고, 아이의 관이라기엔 어깨가 너무 넓은. 손등이 바깥을 향해 있다. 그 손등에서, 얼음을 지나, 숨처럼 느리게 켜졌다 꺼졌다. 반딧불이었다.)'],
      ['miru','미루','(반딧족은 알고 있었다. 알고 있었기에 뼈배 만으로 가지 않았다. 먼저 온 것한테는 셈을 물어보는 게 아니라고.)'],
      ['lena','레나','(오래 읽고, 입을 닫고, 수첩에 한 줄만 적는다.) "빌린 것: 빛. 우리는 빛을 빌렸다. 그래서 우리의 손은 빛난다. 갚을 때까지."']],hint:'방의 끝 · 등의 단'},
    {id:'base',when:{map:'p3c6hall',at:{c:82,r:18,label:'등의 단 옆면'}},scene:[
      ['lena','레나','(무릎을 바닥에 대고 얼굴을 얼음 가까이 내리고서야 찾는다. 도장의 글자. 란의 글자. 두 줄.) 등이 켜져 있는 동안 빌린 자는 갚는 중이다. 등이 꺼지면 빌려준 자가 거둔다. …그리고. 등은 주는 빛만 받는다.'],
      ['seon','세온','(단 위, 둥근 것 앞에서 알고 있었던 것처럼 고개를 끄덕인다.) 그러니까 내가 주면 켜져요.'],
      ['bran','브란','(등지기는 꺼진 등 앞에서 무엇을 생각하는지 안다.) 안 된다. 칠번은 천 년을 앉아 있었다. 그 굴에서. 혼자. 크론이 열을 나눠 주지 않았으면 첫해에 얼어 죽었을 거다. 너는 그보다 작다.'],
      ['seon','세온','혼자 아니에요.'],
      ['miru','미루','(열두 살에 처음 가위를 쥐었을 때의 얼굴. 심지를 자르기 전에 숨을 참던.) 조금만요. 줄이 넘치는 만큼만. 녹스에서처럼. 나랑 세온이 줄어들지 않는 만큼.'],
      ['bran','브란','그럼 무엇을 얻는다.'],
      ['lena','레나','시간이요. 등이 켜져 있는 동안은 갚는 중이야. 란은 거두지 않아. 해는 더 줄지 않아. 우리가 뼈배를 고치는 동안. 공허를 건너는 동안. 카논에서 눈으로 봤잖아. 두 배씩 줄어.'],
      ['bran','브란','(사흘. 엿새. 열이틀. 뒤의 관들. 금이 간 것들. 등과 관은 같은 방에 있다. 우연이 아니다.) 등이 켜지면 관은 어떻게 되냐.'],
      ['seon','세온','칠번이 켜고 있을 때는 관이 모두 잠들어 있었어요. 천 년 동안. 그러니까 켜면, 다시 잠들어요. 금이 멈춰요.'],
      ['bran','브란','(그럴듯한 말이다. 서른 해 동안 한 번도 등을 켜지 말아야 할 이유를 찾아본 적이 없었다.) …조금만. 내가 말하면 멈춰라.']],hint:'등에 손을 대자 · ↑'},
    {id:'light',when:{map:'p3c6hall',at:{c:84,r:18,label:'마지막 등'}},fn:()=>{chs('p3c6').flags.lit=1;},scene:[
      ['miru','미루','(단 위로 손을 올리고, 세온이 그 손바닥 위에. 둥근 것에 손을 댄다. 세온도 작은 손을. …차가운 것을 만진 것처럼 숨을 들이켠다. 손등의 살구빛이 아주 조금 더 엷어진다.)'],
      ['bran','브란','(천 년 동안 불꽃이 서 있던 자리에 불이 선다. 손가락 한 마디만 한. 흔들리지 않는. 금빛. 해의 빛. 입구에서 녹이가 말이 아닌 소리를 낸다. 돌아보지 않는다. 등이 켜지는 것을 볼 때 어떤 얼굴을 하는지 안다.)'],
      ['bran','브란','(마지막 등이 다시 켜졌다. 등지기는 불을 켠 다음에 불을 보지 않는다. 불이 비추는 곳을 본다. 렌즈처럼 넓어진 빛이 얼음의 방 전체를 금빛으로 물들인다. 관들은 조용하다. 금은 더 가지 않는다.)'],
      ['miru','미루','됐어요?'],['bran','브란','조용하다.']]},
    {id:'wake',when:{map:'p3c6hall',at:{c:78,r:18,label:'녹고 있는 관'}},fn:()=>{chs('p3c6').flags.melt=1;},scene:[
      ['bran','브란','(단 바로 옆의, 다른 관들보다 크고 오래된 관. 얼음이 젖어 있다. 녹고 있다.) 미루. 멈춰라.'],
      ['miru','미루','(즉시 손을 뗀다. 그런데 줄은 손을 뗐다고 멈추지 않는다. 녹스에서처럼. 돌 때마다 조금씩 넘친다. 등은 이제 받은 빛으로 스스로 탄다. 그리고 남는 빛이 관들 위에 내려앉는다. 할머니의 저녁빛이 씨앗들 위에 내려앉았던 것처럼.)'],
      ['bran','브란','(칠번의 빛은 혼자였다. 넘칠 것이 없었다. 이 빛은 넘친다.)'],
      ['miru','미루','세온. 줄을 멈춰.'],
      ['seon','세온','(작은 목소리가 떨린다.) 멈추는 법을 몰라요. 이건 멈추는 게 아니에요. 멈추면 나는. (모두 그늘계를 기억한다.)'],
      ['bran','브란','(등잔을 내려놓고 녹고 있는 관 앞으로 간다. 등지기는 불이 닿는 곳으로 간다. 머리맡의 번진 글자 가운데 한 단어. 도장의 글자.) …란.'],
      ['bran','브란','(얼음이 물이 되어 흐른다. 무릎을 가슴에 붙인 사람. 하얀 얼굴에 하얀 머리칼. 손바닥에 살구꽃과 닮은, 더 많은 잎을 가진 무늬. 손가락이 움직인다. 물러서지 않는다. 얼음에 금이 간다. 한 줄. 인사처럼 작은 소리로.)'],
      ['bran','브란','(고개가 아주 천천히 들린다. 눈이 떠졌다.)']],finish:true}],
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
