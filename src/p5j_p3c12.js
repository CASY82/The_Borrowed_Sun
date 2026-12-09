/* ===== 3부 12장 「돌아가는 장부」 (마지막 장 · 이름 없는 아이로 진행) ===== */
addEntry('p3c11first',{c:84,r:16,to:'p3c12first',label:'빛의 기둥 아래',hidden:()=>!chDone('p3c11')});
chapter({id:'p3c12',num:'3부 「공허」 · 12장',title:'돌아가는 장부',short:'3부 12장',prev:'p3c11',home:'p3c12first',
  party:st=>[{id:'miru',sc:0.82,glow:'255,170,120'},{id:'ina',sc:0.88},{id:'goram',sc:1.25,stone:true}],
  maps:[
    {id:'p3c12first',name:'처음 · 빛의 기둥',cols:80,rows:20,theme:'firstisle',bright:0.8,safe:true,ground:17,props:[[4,'ruin'],[76,'ruin']],start:{c:40,r:16}},
    {id:'p3c12eira',name:'에이라 남쪽 끝 · 마지막 등',cols:80,rows:20,theme:'eira_ice',bright:0.75,safe:true,ground:17,props:[[60,'lamp'],[70,'rock']],
      portals:[{c:72,r:16,to:'p3c12hall',label:'등의 홀 · 브란에게'}],start:{c:6,r:16}},
    {id:'p3c12hall',name:'에이라 · 마지막 등의 홀',cols:46,rows:20,theme:'eira_hall',bright:0.72,safe:true,ceil:2,ground:17,props:[[36,'lamp']],
      npcs:[{id:'bran',c:24,r:16},{id:'lena',c:28,r:16},{id:'kkotdam',c:33,r:16}],portals:[{c:2,r:16,to:'p3c12eira',label:'에이라 남쪽 끝으로'}],start:{c:4,r:16}},
    {id:'p3c12lusen',name:'루센 · 첫 등대',cols:70,rows:24,theme:'lusen_dawn',bright:0.5,safe:true,ground:21,
      plats:[[44,60,9]],climbs:[[46,9,20,'H']],props:[[10,'house'],[24,'house'],[56,'lamp',8]],start:{c:4,r:20},extra:{noLamp:true}}],
  beats:[
    {id:'start',when:{map:'p3c12first'},card:true,fn:()=>{P.cur='seon';S.flash=0.5;},scene:[
      ['miru','미루','(이름이 빈 자리로 들어갔다. 손목의 줄이 한 번 아주 세게 떨렸다. 그리고 가벼워졌다. 끊어지지는 않았다.)'],
      ['seon','아이','(돌아선다. 손바닥 하나만 한 빛. 눈이 있을 자리에 두 점. 미루를 오래 본다. 고개를 조금 기울인다. 처음 보는 것을 볼 때처럼.)'],
      ['miru','미루','(첫 등대에서, 바람 속에서, 처음 나를 보았을 때의 얼굴. 부를 이름이 없다. 손을 내민다.) …'],
      ['seon','아이','(손바닥 위로 올라온다. 이유는 모른다. 그냥 따뜻하다.)']],hint:'일곱 개의 단이 빛난다 · 기둥으로'},
    {id:'pillar',when:{map:'p3c12first',at:{c:40,r:16,label:'빛의 기둥'}},fn:()=>{chs('p3c12').flags.turn=1;},scene:[
      ['miru','미루','(매끄럽던 자리에 글씨가 떠오른다. 새긴 것이 아니다. 돌 안에서, 물 밑에서 떠오르듯. 하람. 소리. 다온. 누리. 가람. 별이. 온새.)'],
      ['goram','고람','(빈 자리의 한가운데, 가늘고 곧은 빛의 기둥. 재의 사람들이 비워 두었던 그 자리. 해가 그 위에서 천천히 움직인다. 앞으로가 아니라. 기둥을 한 바퀴. 그리고 다시 한 바퀴.) 돈다. (목소리가 갈라진다.) 해가 돈다.'],
      ['miru','미루','(레나의 수첩, 맨 뒷장. 장부문으로. 그런데 이번엔 줄이 한쪽으로 가지 않는다. 원 셋. 처음. 녹스. 아르타. 그리고 아르타에서 다시 처음으로. 닫혔다. 매듭이 아니라 고리.)'],
      ['miru','미루','빌린 자: 없음. 빌려준 자: 없음. 건넨 것: 해. 돌아오는 날: 늘. 보증: 서로가 서로를. 첫 보증인: 브란.'],
      ['miru','미루','(고리 바깥에 작은 점 하나. 란. 해가 이제 머물지 않는 곳. 그래도 잊히지 않도록. 장부에서 이름을 빼는 법은 없으니까.)'],
      ['seon','아이','(수첩을 들여다본다. 읽을 줄 모르는 얼굴. 그런데 고리를 작은 손가락으로 따라 그린다. 끝이 없다. 돌고, 돌고, 돈다.)'],
      ['miru','미루','(웃는다. 울면서.)']],hint:'뼈배로 돌아가는 길 · 오른쪽'},
    {id:'voyage',when:{map:'p3c12first',at:{c:72,r:16,label:'뼈배 · 돌아가는 길'}},go:{map:'p3c12eira',c:6,r:16},scene:[
      ['goram','고람','(돌아가는 길에서, 공허는 먹지 않았다. 사흘째, 노를 저으며 할머니를 두드려 본다. 두드릴 필요가 없다. 열띠를 감는 손. 손등의 주름. 그리고 잊은 줄도 몰랐던 것. 할머니의 노래.) …(흥얼거린다. 음이 맞는지는 모른다. 상관없다.)'],
      ['ina','이나','(산호의 색을 다시 말할 수 있다.) 공허가 돌려주고 있어요. 다는 아니지만.'],
      ['miru','미루','(루센의 골목 이름을 하나씩 되찾는다. 아이의 것은 돌아오지 않는다. 아이는 내놓았으니까.)'],
      ['goram','고람','(해는 이제 앞서지도, 뒤에서 오지도 않는다. 뼈배 옆에서, 낮게, 같이 간다. 란을 지날 때 항구의 글자 위로 빛을 한 번 스쳐 보낸다. 요람섬의 빈 요람들 안에서 무언가 작게 반짝인다.) 잘못 봤나.'],
      ['ina','이나','아니요.'],
      ['goram','고람','(스무날째. 에이라의 남쪽 끝. 얼음이 아래에서부터 빛난다. 온새가 천 년을 지킨 마지막 등. 아무도 지키지 않아도 켜져 있다. 해가 지나가며 불을 나눠 주고 있다.)']],hint:'오른쪽 끝 · 등의 홀 입구로'},
    {id:'bran',when:{map:'p3c12hall',talk:'bran'},scene:[
      ['goram','고람','(브란은 더 늙어 보였다. 레나가 그 팔을 잡고 있다. 그 뒤에 꽃담. 브란이 이름을 붙여준. 이제 혼자 서 있다.)'],
      ['bran','브란','(미루를 본다. 미루의 손바닥 위의 아이를 본다. 오래.) 나를 모르는구나.'],
      ['seon','아이','(어떻게인지, 브란이 가슴에 품은 낡은 장부 쪽으로 몸을 기울인다. 그 안의 보증인의 이름 쪽으로.)'],
      ['bran','브란','(웃는다. 오랜만에.)'],
      ['lena','레나','(미루가 내민 수첩의 맨 뒷장. 그 고리를 오래 본다. 그리고 브란에게 보여 준다.) 첫 보증인: 브란.'],
      ['miru','미루','여기 남을 거예요?'],
      ['bran','브란','보증인은 돌아가는 사람 뒤에 남는 법이다. 누군가는 등을 지켜야 하고. 해가 다시 돌아올 때까지. 다음 해에도, 그다음 해에도.'],
      ['lena','레나','(대답 대신 브란의 팔을 더 꼭 잡는다. 그것이 대답이다.)'],
      ['kkotdam','꽃담','(장부의 맨 아래 줄을 본다. 보증인의 이름 옆, 빈자리를.)'],
      ['goram','고람','(모자를 벗는다. 이번엔 불을 끄기 전이 아니라, 불을 맡기기 전. 아르타의 대장장이들은 그럴 때도 모자를 벗는다.)']],go:{map:'p3c12lusen',c:4,r:20},hint:'루센의 첫 등대 · 꼭대기로'},
    {id:'stair',when:{map:'p3c12lusen',at:{c:44,r:20,label:'등대 계단 아래'}},scene:[
      ['miru','미루','(첫 등대는 그대로다. 세계가 두 번 뒤집혔는데. 낡은 돌계단, 비린 내 나는 문, 깨진 창. 바람도 그대로.)'],
      ['goram','고람','(계단 아래에 남는다. 이나와 에코도.) 너희 둘의 자리다.'],
      ['miru','미루','(혼자, 아니, 둘이서 오른다. 아이는 손바닥보다 조금 커졌다. 해가 지나갈 때마다 당겨지지 않고 조금씩 따뜻해진다. 줄은 아직 이어져 있다. 이제 무언가를 주고받지 않아도 된다. 그냥 이어져 있다.)']],go:{map:'p3c12lusen',c:50,r:8},hint:'꼭대기 방 · 등 앞에 앉는다'},
    {id:'top',when:{map:'p3c12lusen',at:{c:56,r:8,label:'꼭대기 방의 등'}},fn:()=>{chs('p3c12').flags.dawn=1;S.brightT=1;},scene:[
      ['miru','미루','(꼭대기 방의 등. 브란이 켜 둔, 끝내 꺼지지 않았던 등. 어두운 길을 걸어와서 처음 본 불. 그 앞에 앉는다. 저 바다에서, 그 겨울 밤에, 작은 빛이 바람에 떠밀려 왔었다. 그때 나는 어렸다. 그때 처음 그 빛을 이름으로 불러 주었다.)'],
      ['miru','미루','(그 이름은 아직 기억한다. 입에 담지는 않는다. 그 이름은 이제 처음의 빈 자리에 있다. 해의 이름으로. 건넨 것을 도로 가져오는 법은 없다.)'],
      ['echo','에코','(계단 아래에서, 아주 작게. 두 글자. 미루의 목소리로. 처음 불렀던 그대로. 그리고 멈춘다. 더 틀지 않는다.)'],
      ['ina','이나','(계단을 타고 올라오는 목소리.) 에코가 갖고 있대요. 먹히지 않는 데에. 쓰진 않고, 갖고만.'],
      ['miru','미루','(눈을 감는다. 그것으로 되었다. 그 이름은 어딘가에 적혀 있다. 아이를 무릎에 내려놓는다. 바다 끝이 엷게 밝아진다. 루센의 밤은 길었다. 이번엔 끝이 있다. 해가 오고 있다. 빌려주러가 아니라, 건네주러. 제때에.)'],
      ['miru','미루','(숨을 들이켠다. 처음처럼. 처음이 아니라는 것을 알면서.) 새벽.'],
      ['seon','아이','(고개를 든다.)'],
      ['miru','미루','새벽. (그리고 한 번 더. 잊지 않도록. 이제는 잊지 않을 테지만.) 새벽.'],
      ['seon','새벽','(미루를 오래 본다. 그리고, 처음으로, 미루를 향해 기운다. 해가 아니라. 미루를 향해.)'],
      ['miru','미루','(레나의 수첩, 첫 기억의 장. 세온의 줄 아래 비워 두었던 한 줄에.) 새벽 — 첫 등대. 미루가 불러 준 이름.'],
      ['','에필로그','그해 춘분, 해는 제날에 왔다. 녹스의 서기들은 세 번 확인했다. 해마다 두 배로 줄던 줄이 줄지 않았다. 가장 나이 많은 서기는 그 칸에 쓸 말이 없었다. 장부문에는 돌아오는 것을 적는 글자가 없었다. 그래서 그는 원을 하나 그렸다.'],
      ['','에필로그','해는 세 세계를 돌았다. 처음에서 녹스로, 녹스에서 아르타로, 아르타에서 다시 처음으로. 처음의 기둥 밑동에는 아무도 읽을 수 없는 두 글자가 있었다. 해는 그 위를 지날 때마다 아주 조금 느려졌다. 자기 이름을 들으려는 것처럼.'],
      ['','에필로그','에이라의 등 옆 장부, 보증인의 이름 옆에 다른 글씨로 두 이름이 더. 레나. 꽃담. 보증인은 늘어날 수 있었다. 아르타에서는 고람이 화덕에 불을 넣었고, 이나는 바다로 돌아갔다. 에코는 두 글자를 갖고만 있었다.'],
      ['miru','큰 빛','(첫 등대의 꼭대기 창가에 두 빛.) 저거 봐. 새벽이야.'],
      ['seon','작은 빛','(돌아본다. 자기 이름인 줄 알고.)'],
      ['','루센 사람들','(해를 배웅하는 대신, 처음으로 루센에서 생긴 인사.) 또 와.']],finish:true}],
  finish:{xp:150000,coin:50000,items:[['hp3',10],['inkvial',10]],sub:'또 와. — 3부 「공허」 끝 · The Borrowed Sun 끝',info:'모든 장을 마쳤습니다. 감사합니다.'},
  post(dt){const st=chs('p3c12');if(!st.done&&st.b.start&&P.cur!=='seon')P.cur='seon';},
  things(cam){const st=chs('p3c12');
    if(M.id==='p3c12first'){const cx=40*TS-cam.x,gy=17*TS-cam.y;g.fillStyle='rgba(255,230,170,0.35)';g.fillRect(Math.round(cx-3),0,8,Math.round(gy));g.fillStyle='rgba(255,245,210,0.8)';g.fillRect(Math.round(cx-1),0,3,Math.round(gy));
      for(let i=0;i<7;i++){const X=(16+i*8+(i>2?8:0))*TS-cam.x;g.fillStyle='#5a4a3a';g.fillRect(Math.round(X-8),Math.round(gy-34),20,34);g.fillStyle='rgba(255,220,140,0.95)';g.fillRect(Math.round(X-4),Math.round(gy-26),12,2);g.fillRect(Math.round(X-2),Math.round(gy-20),8,2);}
      const a=st.flags.turn||st.done?S.time*0.8:0;g.fillStyle='#ffb070';g.beginPath();g.arc(Math.round(cx+Math.cos(a)*70),Math.round(4*TS-cam.y+Math.sin(a)*14),15,0,7);g.fill();}
    if(M.id==='p3c12eira'){boneShip(cam,4*TS-cam.x,17*TS-cam.y,1.6);}
    if(M.id==='p3c12hall'){const X=36*TS-cam.x,Y=17*TS-cam.y;g.fillStyle='#596677';g.fillRect(Math.round(X-22),Math.round(Y-48),44,48);g.fillStyle='#e1cf9b';g.fillRect(Math.round(X-6),Math.round(Y-37),12,25);g.fillStyle='#ffdc8a';g.fillRect(Math.round(X-3),Math.round(Y-34),6,18);}
    if(M.id==='p3c12lusen'){const X=44*TS-cam.x;g.fillStyle='#6a6470';g.fillRect(Math.round(X),Math.round(9*TS-cam.y),16*TS,12*TS);g.fillStyle='#4a4450';for(let r=10;r<21;r+=2)g.fillRect(Math.round(X+TS*3),Math.round(r*TS-cam.y),TS*2,2);
      if(st.flags.dawn||st.done){g.fillStyle='rgba(255,190,120,0.9)';g.beginPath();g.arc(Math.round(W*0.12),Math.round(H*0.55),26,Math.PI,0);g.fill();}}},
  lights(cam){if(M.id==='p3c12first')light(40*TS-cam.x,8*TS-cam.y,300,'rgba(255,210,150,A)');
    if(M.id==='p3c12eira')light(60*TS-cam.x,16*TS-cam.y,160,'rgba(255,200,130,A)');
    if(M.id==='p3c12hall')light(36*TS-cam.x,12*TS-cam.y,220,'rgba(255,210,140,A)');
    if(M.id==='p3c12lusen'){light(56*TS-cam.x,8*TS-cam.y,140,'rgba(255,200,120,A)');light(P.x+5-cam.x,P.y-cam.y,60,'rgba(255,220,140,A)');}}
});
