/* ===== 2부 2장 「속바다 항로」 ===== */
defTheme('innersea',{sky:['#020308','#070a12'],far:['#05070c','#0a0e16'],shape:'waves',tiles:{top:'#7a5a36',topLt:'#a07a4a',body:'#4a3420',bodyLt:'#5a4028',bodyDk:'#2a1c10'},accent:'#ffd08a',part:{kind:'drift',col:'#8aa0c0',sp:0.08,size:1},lightCol:'rgba(255,200,130,A)'});
RAMPS.gyeopbit={base:'norm',ramp:['#020203','#16161e','#4a4a5a']};
defLook('dag',{hs:'bart',hair:['#c8c8c0','#a0a098','#6a6a62'],coat:['#3a4a5a','#2a3644','#18202a'],scarf:['#8a6a4a','#6a4e34','#40301e'],skin:['#d8b090','#b08868','#7a5a44']});
defLook('kai',{hair:['#2a1e14','#1e140c','#0e0a06'],coat:['#6a5a3a','#4e422a','#2e2618'],skin:['#c89a74','#a07a58','#6a4e38']});
LOOK.kai2=LOOK.kai;defLook('lusenfolk',{hair:['#5a4a3a','#3e3228','#241c14'],coat:['#5a6a6a','#424e4e','#283030']});defLook('child',{hs:'bob',hair:['#4a3a2a','#32261c','#1e160e'],coat:['#8a6a5a','#6a4e42','#40302a']});
Object.assign(NPCNAME,{dag:'다그',kai:'카이',kai2:'카이',child:'아이'});
const G10=gearSet(10,33,['고래뼈 갈고리','닻줄 사슬','선원 모자','고래 기름 외투','갑판 장화','별빛 반지'],['#e8d8b0','#8a7a5a','#3a301e']);
defMob('gyeopbit',{name:'겹빚 부스러기',lv:33,hp:3800,atk:150,xp:980,coin:[240,350],vk:'gyeopbit',s:1.2,spd:46,drops:[['inkvial',0.12],[G10.coat,0.012],[G10.hat,0.012],[G10.ring,0.01],[G10.boots,0.012],[G10.hook,0.008],[G10.chain,0.008]]});
addEntry('p2c1tower',{c:45,r:11,to:'p2c2ship',label:'부두의 살구꽃 배',hidden:()=>!chDone('p2c1')});
chapter({id:'p2c2',num:'2부 「긴 밤」 · 2장',title:'속바다 항로',short:'2부 2장',prev:'p2c1',home:'p2c2ship',
  party:st=>[{id:'miru',sc:0.82,glow:'255,170,120'}],
  maps:[
    {id:'p2c2ship',name:'살구꽃 배',cols:92,rows:22,theme:'innersea',bright:0.14,ceil:0,ground:19,solids:[[4,12,38,12],[43,12,86,12],[2,6,3,18],[87,6,89,18],[76,8,76,11]],climbs:[[40,12,18,'H'],[41,12,18,'H']],plats:[[78,86,8]],
      props:[[30,'pillar',11],[60,'pillar',11],[82,'shelf',7],[20,'fire',18],[66,'fire',18]],start:{c:30,r:11},
      npcs:[{id:'dag',c:50,r:11},{id:'kai',c:62,r:18,after:'dag',before:'throw'},{id:'child',c:24,r:18,sc:0.7,after:'dag'},{id:'lusenfolk',c:16,r:18,after:'dag'},{id:'lusenfolk',c:54,r:18,after:'dag'},{id:'kai2',c:12,r:11,after:'throw'}]}],
  beats:[
    {id:'start',when:{map:'p2c2ship'},card:true,fn:()=>{P.cur='seon';},scene:[
      ['miru','미루','(미루는 이 배의 냄새를 잘 알고 있었다. 호박나무와 밀랍, 반딧 상회 특유의 향. 그런데 다른 냄새가 짙게 섞여 있었다. 빛이 꺼진 뒤에 남는 냄새였다.)']],hint:'갑판을 살펴보자 · 돛대 아래'},
    {id:'hat',when:{map:'p2c2ship',at:{c:32,r:11,label:'돛대 아래 모자'}},scene:[
      ['miru','미루','(소름 돋을 정도로 깨끗한 갑판에 모자 하나가 떨어져 있었다. 미루는 말없이 모자를 원래 있던 자리에 내려놓았다.)']],hint:'고물 쪽 선장실 · 항해 일지'},
    {id:'log',when:{map:'p2c2ship',at:{c:80,r:7,label:'항해 일지'}},scene:[
      ['miru','미루','\'5일째. 빛병 12개가 비었다. 깨진 흔적도 없는데. …7일째. 테리가 사라졌다. 그의 등잔도 함께 사라졌다. …8일째. 다섯 명 남았다. 모두 등잔을 손에 들고 있다.\''],
      ['miru','미루','\'이제야 알았다. 우리를 끌어당기는 것은 빛이다. 빌린 빛이다. 키를 묶고, 당장 등잔을 꺼라.\' …그다음 줄은 비어 있어요.'],
      ['seon','세온','그런데 미루, 이 사람들은 등잔을 끄고 나서 도대체 어디로 간 걸까?']],hint:'선장실 구석의 나무 상자'},
    {id:'boxes',when:{map:'p2c2ship',at:{c:85,r:7,label:'나무 상자'}},scene:[
      ['miru','미루','\'나는 지금 지급받은 등잔 하나의 빛을 내 몸빛 열흘 치로 갚는다.\' 등잔 하나에 열흘……. 예전에는 분명 사흘이었어요. 전부 할머니 인장이 찍혀 있어요.'],
      ['miru','미루','이 배를 타고 갈 거예요. 솔타르로. 같이 가야죠. 내가 없으면 흩어져 버리잖아요.'],
      ['seon','세온','알아. 그래서 안 가겠다고 고집부릴 수도 없어.']],hint:'키 앞의 늙은 선장'},
    {id:'dag',when:{map:'p2c2ship',talk:'dag'},scene:[
      ['dag','다그','남쪽 항로는 내가 훤히 안다. 젊었을 때 솔타르로 소금을 실어 나르던 길이야. 얼음을 깨고 나가면 열흘, 순풍이 도와주면 여드레면 닿는다.'],
      ['miru','미루','등잔은 절대 켤 수 없어요. 빌린 빛은 안 돼요.'],
      ['dag','다그','아가씨, 루센 어부가 언제 빌린 빛을 써 봤다고 그래. 고래 기름이야. 내 할아버지 때부터 우리는 이걸로 밤바다를 건넜어.']],hint:'고물(배 왼쪽 끝)에서 루센을 돌아보자'},
    {id:'depart',when:{map:'p2c2ship',at:{c:6,r:11,label:'고물'}},scene:[
      ['miru','미루','꼭 돌아갈 거예요.'],
      ['seon','세온','(세온은 말없이 손을 내밀었다. 미루는 그 손을 잡았다. 약속대로 딱 반만.)'],
      ['echo','에코','오늘도 걸게요.']],
      fn:()=>{chs('p2c2').flags.sail=1;},hint:'갑판에 기어오르는 겹빚 부스러기를 쳐내자 · 선창의 카이'},
    {id:'kai',when:{map:'p2c2ship',talk:'kai'},scene:[
      ['kai','카이','살구등. 네 할머니의 도시에서 왔어. 솔타르 성안으로 들어가려면 몸빛표를 써야 해. 등잔 하나에 열흘. 나는 석 달 동안 등잔 열일곱 개를 빌렸어.'],
      ['miru','미루','다 못 갚으면 어떻게 되나요?'],
      ['kai','카이','다음 밤에 더 얹어서 받지. (손바닥의 살구꽃 자국을 펴 보이며) 다섯 장. 전부 다 못 갚았어. 끝내 못 갚은 사람들은 검은 해안으로 가게 돼. 끌려가는 게 아니야. 그냥 제 발로 가는 거지.'],
      ['kai','카이','너한테 화를 낼 생각은 없어. 하지만 최소한 네가 어디로 가고 있는지는 똑바로 알고 가야지.']],hint:'고물 난간으로 · 에코가 계속 밑을 본다'},
    {id:'below',when:{map:'p2c2ship',at:{c:8,r:11,label:'고물 난간'}},scene:[
      ['seon','세온','배 밑에 무언가 있어. 사흘째부터 계속 따라오고 있어. 에코가 줄곧 바다 밑만 내려다봐.'],
      ['miru','미루','(선창 쪽에서 하얗고 고른 빛이 새어 나왔다. 고래 기름이 아니었다. 누군가 빛병을 연 것이었다. 그와 동시에 배가 천천히 한쪽으로 기울었다.)']],
      fn:()=>{const f=chs('p2c2').flags;f.carry=16;P.x=24*TS;P.y=19*TS-P.h;},hint:'빛병을 들고 뱃머리 난간(오른쪽 끝)까지 달려라! 빛이 끌려간다'},
    {id:'throw',when:{map:'p2c2ship',x:[84,88],cond:()=>chs('p2c2').flags.carry>0},fn:()=>{chs('p2c2').flags.carry=0;S.flash=0.4;},scene:[
      ['miru','미루','(빛병이 어둠 속으로 포물선을 그리며 날아갔다. 바다는 다시 완벽한 어둠으로 돌아왔다.) 방금 그거……. 일식궁에서 봤던 그 존재죠?'],
      ['echo','에코','아래.']],hint:'여드레째 밤 · 갑판 고물의 카이'},
    {id:'kai2',when:{map:'p2c2ship',talk:'kai2'},scene:[
      ['kai','카이','가 보니 루센도 똑같은 밤이더군. 밤이 없는 곳은 세상에 없어. 오직 솔타르뿐이지. 게다가 이건 어디로 도망쳐도 어차피 따라오더군.'],
      ['miru','미루','할머니는 철저하게 셈을 하는 분이에요. 셈이 딱 맞아떨어지면 그걸로 끝이에요. 누구한테도 더 뺏지 않아요.'],
      ['kai','카이','그렇다면 애초에 그 셈이 틀린 거겠지. 아니면 그 셈 속에 아예 들어가지 않는 무언가가 있거나.']],hint:'에코가 뱃머리로 간다'},
    {id:'south',when:{map:'p2c2ship',x:[82,88]},scene:[
      ['echo','에코','밝다.'],
      ['miru','미루','(여드레 만에 수평선이 보였다. 미루가 기억하는 솔타르의 밤은 금빛이었다. 하지만 지금 눈앞에 펼쳐진 것은 금빛이 아니었다.)'],
      ['kai','카이','솔타르……. 원래 저렇게까지 밝지는 않았는데.'],
      ['miru','미루','(붉은 빛이 갑판 위로 쏟아져 내렸다. 저 빛은 해가 아니었다.)']],finish:true}],
  finish:{xp:25000,coin:8000,items:[['inkvial',8]],sub:'남쪽 수평선이 홍로처럼 타고 있었다. 저 빛은 해가 아니었다.',info:'다음: 솔타르'},
  post(dt){const st=chs('p2c2'),f=st.flags;if(M.id!=='p2c2ship'||st.done)return;
    if(f.sail&&!st.b.south&&S.state==='play'){f.spT=(f.spT||4)-dt;const live=enemies.filter(e=>!e.gone).length;if(f.spT<=0&&live<3&&!(f.carry>0)){f.spT=7;const c=10+Math.floor(Math.random()*70);if(Math.abs(c*TS-P.x)>80){const e=mkMob('gyeopbit',c,11,null);e.temp=true;enemies.push(e);}}}
    if(f.carry>0&&S.state==='play'){f.carry-=dt;const ch=C[P.cur];ch.L=Math.max(0,ch.L-2*dt);if(f.carry<=0){f.carry=16;S.flash=0.5;toast('빛병의 빛이 바닥으로 끌려갔다… 다시!',2.4);P.x=24*TS;P.y=19*TS-P.h;ch.L=Math.max(ch.L,30);}}},
  hud(){const f=chs('p2c2').flags;if(M.id==='p2c2ship'&&f.carry>0)otxt('빛병이 끌려간다 · '+Math.ceil(f.carry)+'초 · 뱃머리 난간으로!',480,64,15,'#ffffff','#101018','center','800');},
  things(cam){if(M.id!=='p2c2ship')return;const st=chs('p2c2'),f=st.flags;
    g.fillStyle='rgba(10,14,24,0.85)';for(let x=0;x<W;x+=2){const y=H-12+Math.sin((x+cam.x*0.6)*0.05+S.time*1.4)*3;g.fillRect(x,Math.round(y-cam.y*0.0),2,20);}
    if(st.b.south){const gr=g.createLinearGradient(0,H*0.15,0,H*0.45);gr.addColorStop(0,'rgba(255,60,30,0)');gr.addColorStop(1,'rgba(255,80,40,0.45)');g.fillStyle=gr;g.fillRect(0,0,W,H*0.45);}
    if(st.b.boxes&&!st.b.throw&&st.b.below){const t=S.time;g.fillStyle='rgba(0,0,0,0.7)';for(let i=0;i<14;i++){g.fillRect(Math.round(i*40-((cam.x*0.5+t*12)%40)),Math.round(H-26+Math.sin(t+i)*4),46,30);}}
    if(f.carry>0){const X=P.x+P.w/2-cam.x,Y=P.y-8-cam.y;g.fillStyle='#e8f4ff';g.fillRect(Math.round(X-2),Math.round(Y-4),5,7);g.fillStyle='rgba(255,255,255,0.5)';g.fillRect(Math.round(X),Math.round(Y),1,Math.round(H-Y));}},
  lights(cam){if(M.id!=='p2c2ship')return;const f=chs('p2c2').flags;for(const c of [8,50,84])light(c*TS-cam.x,9*TS-cam.y,50,'rgba(255,200,120,A)');if(f.carry>0)light(P.x+5-cam.x,P.y-6-cam.y,60,'rgba(230,240,255,A)');
    if(chs('p2c2').b.south)light(W*0.8,H*0.35,200,'rgba(255,90,50,A)');}
});
