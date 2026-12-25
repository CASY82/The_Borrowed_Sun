/* ===== 3부 4장 「얼음 아래의 불」 (브란으로 진행) ===== */
defTheme('underfire',{sky:['#140604','#2a0e08'],far:['#200a06','#2a0e08'],shape:'cave',tiles:{top:'#4a2a1e',topLt:'#6a3e2a',body:'#22120c',bodyLt:'#2a1610',bodyDk:'#100806'},accent:'#ff7a3a',lightCol:'rgba(255,130,70,A)'});
defLook('ukron',{hs:'bart',hair:['#f0f0f0','#d0d0d0','#a0a0a0'],coat:['#5a4a3a','#44382c','#2a221a'],skin:['#c89a74','#a07a58','#6a4e38']});
defLook('durma',{hs:'nel',hair:['#ffffff','#e8e8e8','#c8c8c8'],coat:['#6a3a2a','#4e2a1e','#2e1812'],skin:['#c89a74','#a07a58','#6a4e38']});
Object.assign(NPCNAME,{ukron:'아래불 크론',durma:'두르마'});
// 후속 장까지 진행한 저장에는 이전 장의 개별 이벤트가 없을 수도 있다.
function durmaPassed(){return chDone('p3c4')||chDone('p3c5')||!!S.ch?.p3c5?.b?.start;}
addEntry('p3c3cave',{c:6,r:12,to:'p3c4north',label:'나침반을 지고 · 북쪽으로',hidden:()=>!chDone('p3c3')&&!durmaPassed()});
chapter({id:'p3c4',num:'3부 「공허」 · 4장',title:'얼음 아래의 불',short:'3부 4장',prev:'p3c3',home:'p3c4fire',
  party:st=>[{id:'miru',sc:0.82,glow:'255,190,140'},{id:'ina',sc:0.88},{id:'lena'},{id:'goram',sc:1.25,stone:true}].concat(st.b.door?[]:[{id:'nogi'}]),
  maps:[
    {id:'p3c4north',name:'에이라 · 얼음의 산 쪽으로',cols:170,rows:24,theme:'eira_ice',bright:0.12,ground:21,solids:[[36,18,46,20],[96,17,108,20]],plats:[[60,76,16],[120,136,15]],climbs:[[64,16,20],[124,15,20]],start:{c:4,r:20},
      spawns:[[24,17,'icewisp'],[40,17,'frostkin'],[66,15,'icewisp'],[84,20,'frostkin'],[100,16,'frostkin'],[128,14,'icewisp'],[148,20,'frostkin']],
      npcs:[{id:'ukron',c:162,r:20,after:'door'},{id:'ukron',c:165,r:20,after:'door'}],portals:[{c:166,r:20,to:'p3c4stair',label:'계단 아래로',hidden:()=>!durmaPassed()&&!bDone('p3c4','door')},
        {c:4,r:20,to:'p3c3cave',label:'썰물 굴',hidden:()=>!durmaPassed()}]},
    {id:'p3c4stair',name:'아래불 · 따뜻한 계단',cols:60,rows:44,theme:'underfire',bright:0.12,safe:true,ceil:0,ground:41,solids:(()=>{const a=[];for(let i=0;i<34;i++)a.push([2+i,6+i,2+i,40]);return a;})(),start:{c:3,r:5},
      portals:[{c:10,r:13,to:'p3c4north',label:'에이라 · 얼음의 산 쪽으로',hidden:()=>!durmaPassed()&&bDone('p3c4','door')},
        {c:56,r:40,to:'p3c4fire',label:'두르마의 방'}]},
    {id:'p3c4fire',name:'아래불 · 두르마의 방',cols:44,rows:18,theme:'underfire',bright:0.2,safe:true,ceil:2,ground:15,start:{c:4,r:14},npcs:[{id:'durma',c:26,r:14}],
      portals:[{c:4,r:14,to:'p3c4stair',label:'아래불 · 따뜻한 계단'}]}],
  beats:[
    {id:'start',when:{map:'p3c4north'},card:true,fn:()=>{P.cur='bran';},scene:[
      ['goram','고람','(나침반은 고람이 짊어졌다. 누가 시킨 일은 아니었다. 생각보다 훨씬 무거웠다.)'],
      ['nogi','녹이','얼음 산은 절대 넘을 수 없습니다. 하지만 산 밑에 사는 사람들이 있습니다. \'아래불 사람\'이라고 부르지요. …당신과 똑같은 사람들입니다.']],hint:'얼음의 산 밑동까지'},
    {id:'warm',when:{map:'p3c4north',x:[150,158]},scene:[
      ['goram','고람','(눈으로 보기도 전에 발끝으로 먼저 느꼈다. 틀림없는 열기였다.) 이 아래에 불이 있다. 그리고 불 옆에는 반드시 길이 있지.']],hint:'얼음의 금 · 숨구멍 ('+KT.up+')'},
    {id:'door',when:{map:'p3c4north',at:{c:164,r:20,label:'얼음의 금'}},scene:[
      ['goram','고람','불을 나누자.'],
      ['ukron','아래불 크론','누구의 불이냐.'],
      ['goram','고람','아무에게도 빌리지 않은 불이다.'],
      ['ukron','아래불 크론','남쪽에 남았던 사람들. 아직도 살아 있구나. 두르마께 가자. 단, 불을 들고 내려오지는 마라. 아래로는 빌린 불을 들이지 않는다.']],hint:'계단 아래로'},
    {id:'stair',when:{map:'p3c4stair',x:[20,30]},scene:[
      ['goram','고람','(브란은 망설임 없이 등잔불을 끄고 바닥에 내려놓았다. 하지만 세온의 빛은 꺼지지 않았다.)'],
      ['ukron','아래불 크론','그건 빌린 불이 아니다. 그건…… 나눠 준 불이야.']]},
    {id:'durma',when:{map:'p3c4fire',talk:'durma'},scene:[
      ['durma','두르마','남쪽 아이구나. 구리와 재의 냄새야. 작은 해도 왔구나. 칠번이 그토록 기다리던 아이. 우리가 그에게 열을 나누어 주었지.'],
      ['goram','고람','크론족은 빛을 빌리지 않습니다. 그런데 왜 도운 겁니까?'],
      ['durma','두르마','우리가 왜 빛을 빌리지 않는지 그 이유마저 잊었구나. 애초에 빌릴 해가 없었기 때문이다. 이 땅에는 원래 해가 없었다.'],
      ['durma','두르마','그러던 어느 날, 공허 너머에서 뼈로 만든 배들이 몰려왔다. 해가 꺼졌거나, 빚에 팔려 가게 되어 도망쳐 나온 사람들이었다. 너희의 조상, 반딧족의 조상들이지.'],
      ['durma','두르마','결국 그중 일곱 사람이 가장 가까운 섬으로 건너갔다. 해를 빌려 오기 위해서.'],
      ['miru','미루','그럼 일곱 등지기보다 먼저 온 사람들은 어떻게 됐나요?'],
      ['durma','두르마','(두르마는 대답하지 않았다.)']],hint:'그날 밤 · 다시 두르마에게'},
    {id:'night',when:{map:'p3c4fire',talk:'durma'},scene:[
      ['goram','고람','아까 \'대부분\' 죽었다고 하셨죠. 전부는 아니라는 뜻 아닙니까.'],
      ['durma','두르마','고르딘은 여전히 셈이 정확하구나. 살아남은 자들은 스스로 몸을 접어 잠들었다. 그들은 막대한 빚을 지고 왔어. 공허가 이름은 삼킬지언정 빚만큼은 삼키지 못한다. 빚은 배에 업혀 끝까지 따라오거든.'],
      ['goram','고람','침묵의 관이군요. …그 관에 금이 가고 있습니다.'],
      ['miru','미루','우리에겐 공허를 건널 배가 없어요.'],
      ['durma','두르마','배는 있다. 서쪽 만에 수십 척이나 얼음에 박혀 있지. 하지만 딱 한 가지만 명심해라. 얼음 속에 잠든 이들을 절대 깨우지 마라.']],finish:true}],
  finish:{xp:74000,coin:21000,items:[['hp3',6],['inkvial',10]],sub:'"얼음 속에 잠든 이들을 깨우지 마라."',info:'다음: 뼈배 만'},
  post(dt){const st=chs('p3c4');if(!st.done&&st.b.start&&['p3c4north','p3c4stair','p3c4fire'].includes(M.id)&&P.cur!=='bran')P.cur='bran';},
  things(cam){if(M.id==='p3c4north'){const X=164*TS+8-cam.x,Y=21*TS-cam.y;g.strokeStyle='#0a1420';g.lineWidth=2;g.beginPath();g.moveTo(Math.round(X),Math.round(Y-40));g.lineTo(Math.round(X+3),Math.round(Y));g.stroke();g.lineWidth=1;
      for(let i=0;i<4;i++){const t=(S.time*0.5+i/4)%1;g.fillStyle=`rgba(255,240,230,${0.5*(1-t)})`;g.fillRect(Math.round(X+Math.sin(t*6)*3),Math.round(Y-10-t*30),2,2);}}
    if(M.id==='p3c4fire'){const X=22*TS-cam.x,Y=15*TS-cam.y,b=Math.sin(S.time*1.2);g.fillStyle='#ff5a2a';g.beginPath();g.ellipse(Math.round(X),Math.round(Y),16+b*2,8+b,0,Math.PI,0);g.fill();g.fillStyle='#ffb070';g.beginPath();g.ellipse(Math.round(X),Math.round(Y),8,4+b,0,Math.PI,0);g.fill();}},
  lights(cam){if(M.id==='p3c4fire')light(22*TS-cam.x,14*TS-cam.y,130,'rgba(255,120,60,A)');if(M.id==='p3c4stair')light(P.x+5-cam.x,P.y-cam.y,60,'rgba(255,120,60,A)');if(M.id==='p3c4north')light(P.x+5-cam.x,P.y-6-cam.y,90,'rgba(255,210,150,A)');}
});
