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
      ['miru','미루','(에이라로 가는 배는 반딧 상회의 「미안한 셈」 한 척뿐이다. 늙은 선장은 미루 검지에 남은 흰 줄 두 개를 보고 말없이 태워 주었다. 삯도 받지 않았다. 솔타르의 흰 줄 이야기는 북쪽 항구까지 퍼져 있었다.)'],
      ['miru','미루','(배에 오른 건 일곱. 미루, 세온, 이나, 레나, 브란, 고람, 그리고 이나의 그림자. 다른 사람들은 그림자를 세지 않는다. 미루는 셌다.)'],
      ['lena','레나','(세라핀은 카논에 남았다. 누군가는 새 장부를 써야 했다. 희년회의 손으로 장부를 쓰겠다고 했을 때 세라핀은 웃지 않았다. 레나는 웃었다. 그리고 두 자매는 대장부실 문간에 오래 서 있었다.)']],hint:'뱃전 · 심연 쪽을 보는 이나'},
    {id:'abyss',when:{map:'p3c2ship',x:[20,30]},scene:[
      ['ina','이나','저 아래 산호 속에 아직 자는 사람들이 있어. 나랑 같이 잠든 사람들. 우리 엄마랑 동생. …나는 빚이 갚아져서 깨어났대. 너희가 나를 보증해서. 엄마랑 동생은 누가 보증해?'],
      ['miru','미루','(솔타르의 누구도 이렌의 산호 속에 잠든 사람을 걸어 본 적이 없다. 이름을 모르니까.) 이름 알아?'],
      ['ina','이나','(고개를 끄덕인다.)'],
      ['miru','미루','그럼 돌아가서 적자. 살구등 장부에. 첫 장에.'],
      ['ina','이나','(녹스에서 사람들이 웃던 것처럼, 오래 쓰지 않은 얼굴로 웃는다.)']],hint:'엿새째 밤 · 돛대 옆 기름등'},
    {id:'shadow',when:{map:'p3c2ship',at:{c:34,r:15,label:'돛대 옆 기름등'}},scene:[
      ['ina','이나','(그림자는 이나의 것이고, 이나는 그림자의 것이다. 오래전 이나가 갚지 못한 빚, 이나가 자는 동안 혼자 걸어 다니며 사람들의 목소리를 모으던 에코. 이제는 주인에게 돌아왔다. 그런데 세 해 동안 한 번도 말을 하지 않았다.)'],
      ['ina','이나','(사백팔십 년을 잔 이나는 잠이 무섭다. 그래서 밤새 등을 본다. 배가 흔들리자 등이 흔들린다. 그런데 등이 멈췄는데도 그림자는 멈추지 않는다. 등과 상관없이 북쪽으로, 에이라 쪽으로 기운다.)'],
      ['echo','에코','(이나의 귀 안쪽, 아주 가까이서 열두 살 이나의 목소리가 들린다. 에코가 세 해 만에 말을 한다.) 이나.'],
      ['ina','이나','(속삭인다.) 에코?'],
      ['echo','에코','(모아 둔 목소리들로 말을 잇는다. 늙고 낮은 낯선 목소리로) 누가. (미루의 목소리로) 이름을. (이라의 목소리로) 불러.'],
      ['ina','이나','어디서? (그림자가 북쪽으로, 갑판 끝까지, 난간을 넘어 바다 위로 길어진다.)'],
      ['ina','이나','(선실로 내려가 미루를 흔들어 깨운다.) 에코가 말을 했어. 북쪽에서 누가 이름을 부른대.'],
      ['seon','세온','(미루의 어깨에서 몸을 일으킨다. 작은 얼굴이 하얗게 굳어 있다.) 나도 들었어요. 녹스에서 오던 그 나흘 동안.']],hint:'여드레째 아침 · 이물에서 에이라를 보자'},
    {id:'cliff',when:{map:'p3c2ship',x:[58,64]},scene:[
      ['lena','레나',['(장부원 지도의 맨 위는 하얀 땅이다. 빛도 빚도 사람 수도 적혀 있지 않은 곳.)','서기들은 그 칸을 건너뛰는 법부터 배웠어. …저기 수평선, 실낱 같은 회색 줄이 두꺼워지고 있어. 얼음 절벽이야. 장부에 적을 말이 없는 색.']],
      ['goram','고람','(난간을 잡고 오래 본다.) 북쪽 갱도에서 본 색이야. 크론의 가장 깊은 갱도. 그 끝에 땅속 얼음이 있었지. 노인들은 그걸 만지지 말랬어. 얼음 안에 불이 있다고.'],
      ['lena','레나','(서쪽 수평선에 가늘고 날카로운 산들이 보인다. 모두 같은 모양으로 휘었다. 바깥으로, 위로, 그리고 안으로. 갈비뼈처럼. 산이 아니라 얼음에 박힌 거대한 뼈배들이다.)'],
      ['captain','선장','뼈배야. 저 만 전체가 그거야. 얼음에 박혀서. 우리 배는 그쪽으로 안 가. (셈노래를 몇 줄 흥얼거리다 그만둔다.) 셈이 안 맞아. 저 배들은 우리보다 먼저 왔거든. 먼저 온 것한테 셈을 묻는 게 아니야.'],
      ['lena','레나','배마다 다른 글자가 새겨져 있다고 했어. 그렇다면 저기엔 아무도 읽지 않은 장부가 수십 개 있는 거야.']],go:{map:'p3c2ice',c:4,r:20},hint:'말뚝의 늙은 남자'},
    {id:'nogi',when:{map:'p3c2ice',talk:'nogi'},scene:[
      ['nogi','녹이','(내리는 사람들을 하나씩 본다. 미루 어깨 위의 세온에게서 눈이 아주 조금 커지고, 이나의 발끝을 오래 본다.) 녹이입니다. 등을 지켰던 사람입니다.'],
      ['lena','레나','(지켰던. 레나는 과거형을 놓치지 않는다. 서기는 말의 때를 듣는다. 등은 이미 꺼진 것이다.)'],
      ['nogi','녹이','(길도 없는 얼음 위에서 정확히 길을 찾아 앞장선다.) 등이 꺼진 뒤로 세 해. 얼음이 갈라지는 소리가 멈추지 않습니다. 하루에 한 번, 어떤 날은 두 번. 침묵의 관에서요. 깨지지는 않았습니다. 아직은. 사람들은 이제 그 방에 들어가지 않습니다. 저만 들어갑니다. 하루에 한 번, 등을 보러.'],
      ['miru','미루','이미 꺼졌는데도요? (등지기가 꺼진 등을 보러 가는 이유는 미루도 알았다. 하멜이었다면 그랬을 것이다.)'],
      ['nogi','녹이','빙원에는 해가 없어도 사는 것들이 있습니다. 등이 꺼진 뒤로 그것들이 길로 나옵니다. 조심하십시오.']],hint:'사흘 길 · 얼음 언덕의 구멍 (동쪽 끝)'},
    {id:'hall',when:{map:'p3c2hall'},scene:[
      ['bran','브란','(등잔을 켠다. 불빛이 얼음 벽에 번진다. 얼음이 불을 먹었다가 다시 내놓는다. 작은 등잔 하나가 방 하나를 다 밝힌다.)'],
      ['miru','미루','(얼음의 방. 양쪽 벽을 따라 천장까지 층층이, 끝이 보이지 않는 안쪽까지 얼음으로 깎은 관이 있다. 관마다 사람 모양이 들어 있다. 무릎을 가슴에 붙이고 팔로 무릎을 감은 모양.)'],
      ['ina','이나','(미루가 숨을 들이켠다. 녹스의 씨앗을 본 사람이라면 알아볼 수 있다. 녹스 사람들이 잠든 모습과 똑같다.)'],
      ['miru','미루','(관마다 머리맡에 빈 고리가 있다. 몇몇 관에는 금이 갔다. 얼음 속 하얀 금이 자기 검지의 두 줄처럼 보인다. 백, 이백… 세기를 그만둔다.)']],hint:'방의 끝 · 낮은 단'},
    {id:'lamp',when:{map:'p3c2hall',at:{c:74,r:18,label:'꺼진 등'}},scene:[
      ['miru','미루','(방 끝에는 벽이 없다. 얼음이 아래로 꺼져 있다. 그 가장자리 낮은 단 위에 등이 있다. 유리인지 돌인지 모를 둥근 것. 세온은 그 모양을 안다. 세 해 동안 봄마다 그 앞에서 새벽을 기다렸으니까. 루센 첫 등대의 렌즈와 같은 것이다. 녹스에서 가져왔다던 그 렌즈.)'],
      ['seon','세온','(미루의 어깨에서 몸을 일으킨다.)'],
      ['nogi','녹이','(평생 해 온 일을 한다. 등을 보고, 불이 있는지 본다.) …불은 없습니다.'],
      ['bran','브란','(등잔 불이 그 둥근 것에 비친다. 그런데 비치지 않는다. 첫 등대의 렌즈는 불 하나를 바다 끝까지 보냈다. 이것은 아무것도 모으지 않고 아무것도 내보내지 않는다. 빛을 먹기만 한다. 천 년 동안 서 있었다는 불꽃의 자리가 검게 비어 있다.)'],
      ['miru','미루','(꺼진 마지막 등이었다.)']],finish:true}],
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
