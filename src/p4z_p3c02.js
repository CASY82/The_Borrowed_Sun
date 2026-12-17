/* ===== 3부 2장 「북쪽 항로」 (브란으로 진행) ===== */
defTheme('northsea',{sky:['#0a1220','#3a4a60'],far:['#14203a','#1c2a44'],shape:'waves',tiles:{top:'#8a6a44',topLt:'#a8865a',body:'#4a3620',bodyLt:'#5a4228',bodyDk:'#2a1e10'},accent:'#ffd08a',part:{kind:'drift',col:'#c8d8f0',sp:0.08,size:1},lightCol:'rgba(255,200,130,A)',stars:true});
defTheme('eira_ice',{sky:['#06101c','#2a4058'],far:['#1a3048','#24405a'],shape:'ice',tiles:{top:'#c8e0f0',topLt:'#f0faff',body:'#4a6a88',bodyLt:'#5a7a98',bodyDk:'#2a4058'},accent:'#a8e0ff',part:{kind:'fall',col:'#ffffff',sp:0.1,size:1},lightCol:'rgba(255,220,170,A)',stars:true});
RAMPS.icewisp={base:'moth',ramp:['#1a2a3a','#7aa8d0','#f0faff']};RAMPS.frostkin={base:'norm',ramp:['#0e1a28','#5a88b0','#e0f4ff']};
defLook('captain',{hs:'braids',hair:['#e8d8b8','#c8b898','#988868'],coat:['#8a5a3a','#6a4428','#402816'],skin:['#e8c8a0','#c8a07a','#8a6a4e']});
defLook('eirafolk',{hs:'bart',hair:['#e8e8e8','#c0c0c0','#909090'],coat:['#c8c0b0','#a8a090','#787060']});
Object.assign(NPCNAME,{captain:'「미안한 셈」의 선장',eirafolk:'빙원 사람'});
const G13=gearSet(13,42,['빙원 갈고리','얼음 닻 사슬','모피 두건','빙원 모피','설피','셈노래 반지'],['#e8f4ff','#7aa0c0','#24384c']);
defMob('icewisp',{name:'빙원 도깨비불',lv:42,hp:5800,atk:196,xp:1500,coin:[320,460],vk:'icewisp',bw:22,bh:16,spd:100,fly:true,drops:[['inkvial',0.1],[G13.ring,0.01],[G13.boots,0.012],[G13.hook,0.008]]});
defMob('frostkin',{name:'서리 녹틸',lv:43,hp:7200,atk:208,xp:1650,coin:[330,480],vk:'frostkin',s:1.45,spd:40,drops:[['heatst',0.5],[G13.coat,0.012],[G13.hat,0.012],[G13.chain,0.008]]});
addEntry('p3c1lamp',{c:36,r:14,to:'p3c2ship',label:'「미안한 셈」에 오르다',hidden:()=>!chDone('p3c1')});
chapter({id:'p3c2',num:'3부 「공허」 · 2장',title:'북쪽 항로',short:'3부 2장',prev:'p3c1',home:'p3c2ice',
  party:st=>[{id:'miru',sc:0.82,glow:'255,190,140'},{id:'ina',sc:0.88},{id:'lena'},{id:'goram',sc:1.25,stone:true}].concat(st.b.nogi?[{id:'nogi'}]:[]),
  maps:[
    {id:'p3c2ship',name:'「미안한 셈」 · 북쪽 항로',cols:70,rows:20,theme:'northsea',bright:0.2,safe:true,ground:16,solids:[[2,8,3,15],[66,8,67,15]],start:{c:10,r:15},props:[[34,'pillar'],[50,'pillar']],
      npcs:[{id:'captain',c:56,r:15}]},
    {id:'p3c2ice',name:'에이라 · 빙원',cols:180,rows:24,theme:'eira_ice',bright:0.12,ground:21,solids:[[30,18,40,20],[86,17,96,20],[140,18,152,20]],plats:[[48,62,16],[104,120,15],[124,134,12]],climbs:[[52,16,20],[108,15,20],[126,12,14]],start:{c:4,r:20},
      props:[[10,'bone'],[22,'rock'],[70,'bone'],[160,'rock']],npcs:[{id:'nogi',c:12,r:20,before:'nogi'},{id:'eirafolk',c:16,r:20},{id:'eirafolk',c:8,r:20}],portals:[{c:176,r:20,to:'p3c2hall',label:'얼음 언덕의 구멍',need:'nogi'}],
      spawns:[[30,17,'icewisp'],[44,20,'frostkin'],[58,15,'icewisp'],[74,20,'frostkin'],[92,16,'frostkin'],[112,14,'icewisp'],[130,11,'icewisp'],[146,17,'frostkin'],[164,20,'frostkin']]},
    {id:'p3c2hall',name:'에이라 · 침묵의 관',cols:80,rows:22,theme:'eira_hall',bright:0.12,safe:true,ceil:2,ground:19,start:{c:4,r:18}}],
  beats:[
    {id:'start',when:{map:'p3c2ship'},card:true,fn:()=>{P.cur='bran';},scene:[
      ['miru','미루','(에이라로 향하는 배는 반딧 상회의 「미안한 셈」 한 척뿐이다. 무엇을 거래하느냐고 물으면 선원들은 대답 대신 셈노래를 부른다. 나이 든 반딧족 여선장은 미루 검지의 흰 자국 두 줄을 보고도 값을 묻지 않았다. 솔타르의 일은 이미 이 항구까지 퍼져 있었다.)'],
      ['miru','미루','(갑판에 오른 이는 미루, 세온, 이나, 레나, 브란, 고람, 그리고 이나의 그림자. 다른 이들은 그림자를 따로 세지 않았지만, 미루는 일곱이라고 셌다.)'],
      ['lena','레나','(세라핀은 카논에 남았다. 누군가는 새 장부에 약속을 기록하고, 지켜진 약속에 줄을 그어야 했다. 희년회 출신인 자신이 그 일을 맡겠다고 하자 세라핀은 웃지 않았지만 레나는 웃었다. 출항 전 두 자매는 대장부실 문 앞에 나란히 서 있었다.)']],hint:'뱃전 · 심연 쪽을 보는 이나'},
    {id:'abyss',when:{map:'p3c2ship',x:[20,30]},scene:[
      ['ina','이나','(이렌 심연의 서쪽 끝을 지나며 물속을 본다.) 저 아래 산호 속에 아직 자는 사람들이 있어. 우리 엄마랑 동생도. …레나가 그러는데, 너희가 내 이름을 보증해서 빚이 갚아졌대. 그래서 내가 깨어났고. 엄마랑 동생은 누가 깨워 줄까?'],
      ['miru','미루','(살구등의 매듭장부에는 그 두 사람의 이름이 없다. 이름을 모르면 누구도 보증인이 되어 줄 수 없다.) 두 분 이름, 기억해?'],
      ['ina','이나','(고개를 끄덕인다.)'],
      ['miru','미루','그럼 돌아가서 적자. 살구등 장부 첫 장에 두 분 이름부터.'],
      ['ina','이나','(익숙하지 않은 미소가 작게 번진다. 녹스의 들판에서 처음 깨어난 사람들이 짓던 표정과 닮았다.)']],hint:'엿새째 밤 · 돛대 옆 기름등'},
    {id:'shadow',when:{map:'p3c2ship',at:{c:34,r:15,label:'돛대 옆 기름등'}},scene:[
      ['ina','이나','(그림자는 이나가 갚지 못한 몫이었고, 그녀가 잠든 사백팔십 년 동안 홀로 돌아다니며 사람들의 목소리를 모았다. 이제 이나에게 돌아와 있다. 다만 돌아온 뒤로 한마디도 하지 않았다. 아우르는 녹틸이 주인에게 돌아오면 평범한 그림자처럼 조용해진다고 했다. 이나는 그 말을 믿고 싶지 않았다.)'],
      ['ina','이나','(출항 여섯째 밤. 사백팔십 년이나 잠들었던 사람에게 잠은 이제 쉬는 일이 아니다. 기름등 아래 앉아 있다. 배가 흔들리자 불도 그림자도 함께 움직인다. 그런데 불이 잠잠해진 다음에도 그림자는 멈추지 않는다. 갑판 위에서 북쪽으로, 에이라 방향으로 돌아선다.)'],
      ['echo','에코','(귀 바로 곁에서 어린 목소리. 열두 살 때 이나 자신의 목소리다.) 이나.'],
      ['ina','이나','(속삭인다.) 에코?'],
      ['echo','에코','(그림자가 북쪽을 가리킨 채 길어진다. 심지가 한 마디 줄어들 때까지 기다리자, 들었던 목소리를 이어 붙여 한 문장을 만든다. 낯선 노인의 목소리로) 누가. (미루의 목소리로) 이름을. (나중에야 이라의 것이었음을 알게 될 여자의 목소리로) 불러.'],
      ['ina','이나','어디서 부르는데? (그림자가 북쪽으로, 난간을 넘어 바다에 닿을 듯 더 길어진다.)'],
      ['ina','이나','(선실로 내려가 미루를 흔든다. 긴 밤 동안 자다 깨다 하던 버릇이 남은 미루는 바로 눈을 뜬다.) 에코가 말을 했어. 북쪽에서 누군가 이름을 부른대.'],
      ['seon','세온','(작은 몸을 일으킨다. 얼굴이 굳는다.) 나도 들었어요. 해가 사라졌던 나흘 동안.']],hint:'여드레째 아침 · 이물에서 에이라를 보자'},
    {id:'cliff',when:{map:'p3c2ship',x:[58,64]},scene:[
      ['lena','레나',['(장부원 지도의 맨 위, 빚도 인구도 빛의 양도 적혀 있지 않은 공백.)','어린 서기들은 그 칸을 건너뛰는 법부터 배웠어. …그 공백이 실제로 보여. 수평선의 회색 선이 두꺼워져서 얼음 절벽이 됐어. 장부에 적을 만한 색 이름이 없는 파랑.']],
      ['goram','고람','(바다에 탄 뒤 거의 말이 없던 고람이 난간을 붙잡는다. 발밑에 돌이 없는 곳에서 고르딘 사람은 편하지 않다.) 북방 갱도에서 본 색이야. 크론 북쪽으로 뻗은 가장 깊은 갱도. 끝에는 땅속인데도 얼음이 있었지. 노인들은 그걸 만지지 말랬어. 얼음 안에 불이 있다고.'],
      ['lena','레나','(서쪽 수평선에 가늘고 높은 것들이 솟아 있다. 처음엔 얼음 산인 줄 알았다. 하지만 수십 개의 뾰족한 선이 모두 바깥으로 휘었다가 안쪽으로 돌아온다. 커다란 짐승의 갈비뼈처럼.)'],
      ['captain','선장','뼈배야. 저 만 전체가 배로 차 있어. 얼음에 박힌 채로. (짧게 셈노래를 부른다.) 우리는 안 가. 저 배들은 우리보다 먼저 왔거든. 먼저 온 사람에게 셈부터 물으면 안 돼.'],
      ['lena','레나','뼈배마다 서로 다른 글자가 새겨져 있다는 기록을 읽었어. 그렇다면 눈앞에 읽지 않은 장부가 배의 수만큼 있는 거야.']],go:{map:'p3c2ice',c:4,r:20},hint:'말뚝의 늙은 남자'},
    {id:'nogi',when:{map:'p3c2ice',talk:'nogi'},scene:[
      ['nogi','녹이','(두꺼운 모피를 입은 노인. 긴 어둠 속에서 밤에도 길을 찾는 사람의 눈으로 내리는 사람을 차례로 살핀다. 미루 어깨의 세온에게서 눈이 조금 커지고, 이나의 발끝에 기운 그림자를 오래 본다.) 녹이라고 합니다. 마지막 등을 지켰던 사람입니다.'],
      ['lena','레나','(지켰던. 과거형을 놓치지 않는다. 그는 아직도 여기 있는데, 왜 지켰던 사람이라고 했을까.)'],
      ['nogi','녹이','(눈밭에 길이 보이지 않는데도 망설임 없이 앞장선다. 하루에 몇 마디씩만 한다.) 그 뒤 세 해 동안 침묵의 관이 있는 방에서 날마다 금 가는 소리가 났어요. 많으면 하루 두 번씩. 관을 덮은 얼음에만 금이 갔고, 관 자체는 아직 멀쩡해요. 사람들은 이제 그 방에 가지 않아요. 저만 하루 한 번씩 등을 살펴봅니다.'],
      ['miru','미루','이미 꺼졌는데도요? (녹이는 대답하지 않는다. 미루도 더 묻지 않는다. 하멜이라도 불이 꺼진 등대에 매일 올라갔을 것이다. 미루 역시 그랬을 테니까.)'],
      ['nogi','녹이','빙원에는 해가 없어도 사는 것들이 있습니다. 등이 꺼진 뒤로 그것들이 길로 나옵니다. 조심하십시오.']],hint:'사흘 길 · 얼음 언덕의 구멍 (동쪽 끝)'},
    {id:'hall',when:{map:'p3c2hall'},scene:[
      ['bran','브란','(얼음 언덕 옆면의 입구. 수많은 손과 발이 오간 듯 가장자리가 매끄럽다. 기름등을 켠다. 작은 불 하나가 벽 안으로 퍼졌다가 돌아와 방 전체를 밝힌다.)'],
      ['miru','미루','(양쪽 벽을 따라 관이 천장 가까이까지 층층이 쌓여 있다. 길 끝은 어둠에 가려 셀 수도 없다. 두꺼운 얼음 너머, 누군가 무릎을 가슴에 붙인 채 잠들어 있다.)'],
      ['ina','이나','(숨을 들이켠다. 녹스의 씨앗 속에서 본 바로 그 자세다.)'],
      ['miru','미루','(관마다 머리맡에 등을 걸 고리가 있지만 모두 비었다. 몇 관을 덮은 얼음에 하얀 금이 번져 있다. 자기 검지의 흰 줄 두 개를 떠올리고 시선을 돌린다. 백, 이백. 끝이 없어서 세기를 그만둔다.)']],hint:'방의 끝 · 낮은 단'},
    {id:'lamp',when:{map:'p3c2hall',at:{c:74,r:18,label:'꺼진 등'}},scene:[
      ['miru','미루','(방의 끝에는 벽 대신 아래로 꺼진 얼음 바닥. 그 가장자리 낮은 단 위에 둥근 물체가 놓여 있다. 유리보다 투명하고 돌보다 단단해 보인다. 바로 알아본다. 세 해 동안 봄마다 그 앞에서 세온을 기다렸던 첫 등대의 렌즈. 녹스에서 왔다는 전설이 붙은 그 렌즈와 같은 모양이다.)'],
      ['seon','세온','(미루의 어깨에서 몸을 일으킨다.)'],
      ['nogi','녹이','(단 앞에 멈춰 늘 하던 대로 등을 확인한다.) …불은 없습니다.'],
      ['bran','브란','(등잔이 둥근 표면을 비춘다. 첫 등대의 렌즈라면 불 하나를 모아 바다 멀리 보냈을 것이다. 이 등은 그 빛조차 삼키고 되돌려 주지 않는다. 천 년을 탔다던 불꽃의 중심에 검은 빈자리만 남아 있다.)'],
      ['miru','미루','(에이라의 마지막 등. 이미 꺼진 등불이었다.)']],finish:true}],
  finish:{xp:65000,coin:19000,items:[['hp3',6],['inkvial',10]],sub:'천 년 동안 서 있던 불꽃의 자리가 검게 비어 있었다.',info:'다음: 마지막 등'},
  post(dt){const st=chs('p3c2');if(!st.done&&st.b.start&&['p3c2ship','p3c2ice','p3c2hall'].includes(M.id)&&P.cur!=='bran')P.cur='bran';},
  things(cam){
    if(M.id==='p3c2ship'){g.fillStyle='rgba(8,14,26,0.9)';for(let x=0;x<W;x+=2){const y=H-14+Math.sin((x+cam.x*0.6)*0.05+S.time*1.2)*3;g.fillRect(x,Math.round(y),2,20);}
      if(chs('p3c2').b.abyss||chs('p3c2').done){}
      if(chs('p3c2').b.cliff||chs('p3c2').done){g.fillStyle='rgba(200,220,240,0.55)';g.fillRect(0,Math.round(H*0.55),W,6);for(let i=0;i<10;i++){const X=W*0.6+i*14;g.strokeStyle='rgba(230,230,220,0.6)';g.beginPath();g.arc(Math.round(X),Math.round(H*0.55),18,Math.PI,Math.PI*1.6);g.stroke();}}
      const X=34*TS+8-cam.x,Y=11*TS-cam.y;g.fillStyle='#ffb060';g.fillRect(Math.round(X-1),Math.round(Y),3,4);}
    if(M.id==='p3c2ice'){for(let i=0;i<6;i++){const X=(160+i*3)*TS-cam.x;if(X>W+40)continue;g.strokeStyle='rgba(230,230,220,0.7)';g.lineWidth=2;g.beginPath();g.arc(Math.round(X),Math.round(21*TS-cam.y),26,Math.PI,Math.PI*1.65);g.stroke();g.lineWidth=1;}
      const X=176*TS-cam.x,Y=21*TS-cam.y;g.fillStyle='#0a1420';g.beginPath();g.ellipse(Math.round(X),Math.round(Y),14,18,0,Math.PI,0);g.fill();}
    if(M.id==='p3c2hall'){for(let row=0;row<3;row++)for(let i=0;i<22;i++){const X=(6+i*3)*TS-cam.x,Y=(19-row*5)*TS-cam.y;if(X<-30||X>W+30)continue;g.fillStyle='rgba(170,200,230,0.32)';g.fillRect(Math.round(X),Math.round(Y-12),36,12);g.fillStyle='rgba(50,70,90,0.55)';g.fillRect(Math.round(X+8),Math.round(Y-9),18,6);g.fillStyle='#6a7a8a';g.fillRect(Math.round(X+17),Math.round(Y-20),1,6);
        if(h2(i,row)<0.2){g.strokeStyle='rgba(255,255,255,0.7)';g.beginPath();g.moveTo(Math.round(X+4),Math.round(Y-12));g.lineTo(Math.round(X+12),Math.round(Y-4));g.lineTo(Math.round(X+20),Math.round(Y-10));g.stroke();}}
      const LX=74*TS+8-cam.x,LY=16*TS-cam.y;g.fillStyle='#22303e';g.fillRect(Math.round(LX-10),Math.round(LY+6),20,4);g.fillStyle='rgba(200,220,240,0.35)';g.beginPath();g.arc(Math.round(LX),Math.round(LY),8,0,7);g.fill();g.fillStyle='#000';g.fillRect(Math.round(LX-1),Math.round(LY-3),3,6);
      g.fillStyle='#000';g.fillRect(Math.round(77*TS-cam.x),Math.round(19*TS-cam.y),W,H);}},
  lights(cam){if(M.id==='p3c2ship')light(34*TS+8-cam.x,11*TS-cam.y,70,'rgba(255,200,130,A)');if(M.id==='p3c2hall'||M.id==='p3c2ice')light(P.x+5-cam.x,P.y-6-cam.y,90,'rgba(255,210,150,A)');}
});
