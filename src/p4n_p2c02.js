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
    {id:'start',when:{map:'p2c2ship'},card:true,fn:()=>{P.cur='seon';},scene:[],hint:'갑판을 살펴보자 · 돛대 아래'},
    {id:'hat',when:{map:'p2c2ship',at:{c:32,r:11,label:'돛대 아래 모자'}},scene:[],hint:'고물 쪽 선장실 · 항해 일지'},
    {id:'log',when:{map:'p2c2ship',at:{c:80,r:7,label:'항해 일지'}},scene:[
      ['miru','미루','(항해 일지를 읽으며) \'빛병이 저절로 비더니, 선원들이 하나씩 사라졌다. 알았다. 등잔을 꺼야 한다. 바다 밑에서 끌어당기는 건 빌린 빛이다. 키를 묶고 등잔을 꺼라.\' …게다가 상자 속 \'몸빛표\' 좀 봐요! 등잔 하나 빌리는 데 몸빛 열흘 치를 갚으래요. 원래 사흘 치였는데! 할머니 인장이 찍혀 있어요.']],hint:'선장실 구석의 나무 상자'},
    {id:'boxes',when:{map:'p2c2ship',at:{c:85,r:7,label:'나무 상자'}},scene:[],hint:'키 앞의 늙은 선장'},
    {id:'dag',when:{map:'p2c2ship',talk:'dag'},scene:[
      ['dag','다그','남쪽 솔타르 항로는 내가 잘 알아. 빌린 빛만 안 켜면 된다며? 걱정 마, 우리 어부들은 원래 공짜 고래 기름 등만 써.']],hint:'고물(배 왼쪽 끝)에서 루센을 돌아보자'},
    {id:'depart',when:{map:'p2c2ship',at:{c:6,r:11,label:'고물'}},scene:[],
      fn:()=>{chs('p2c2').flags.sail=1;},hint:'갑판에 기어오르는 겹빚 부스러기를 쳐내자 · 선창의 카이'},
    {id:'kai',when:{map:'p2c2ship',talk:'kai'},scene:[
      ['kai','카이','(솔타르에서 도망쳐 온 남자, 손등의 살구꽃 자국 다섯을 보이며) 아가씨, 알고 가야 해. 솔타르에선 밤을 버티려 표를 쓰다가 못 갚으면 어느 날 \'검은 해안\'으로 사라져 버려. 네 할머니의 도시야.']],hint:'고물 난간으로 · 에코가 계속 밑을 본다'},
    {id:'below',when:{map:'p2c2ship',at:{c:8,r:11,label:'고물 난간'}},scene:[
      ['miru','미루','(항해 도중 무서워진 아이가 빛병 뚜껑을 열자, 바다 밑에서 배보다 거대한 검은 괴물이 솟구쳐 빛과 아이를 끌어당겼다. 미루가 빛병을 빼앗아 바다 멀리 던지자 괴물이 빛병을 따라 가라앉았다.)']],
      fn:()=>{const f=chs('p2c2').flags;f.carry=16;P.x=24*TS;P.y=19*TS-P.h;},hint:'빛병을 들고 뱃머리 난간(오른쪽 끝)까지 달려라! 빛이 끌려간다'},
    {id:'throw',when:{map:'p2c2ship',x:[84,88],cond:()=>chs('p2c2').flags.carry>0},fn:()=>{chs('p2c2').flags.carry=0;S.flash=0.4;},scene:[
      ['miru','미루','방금 그거… 일식궁에서 아르타로 떨어졌던 괴물, \'겹빚\'이에요!']],hint:'여드레째 밤 · 갑판 고물의 카이'},
    {id:'kai2',when:{map:'p2c2ship',talk:'kai2'},scene:[],hint:'에코가 뱃머리로 간다'},
    {id:'south',when:{map:'p2c2ship',x:[82,88]},scene:[
      ['echo','에코','(남쪽 수평선을 가리키며) 밝다.'],
      ['miru','미루','이상해요… 어릴 때 솔타르는 따뜻한 금빛이었는데, 저건 화로처럼 너무 붉고 뜨거워요. 해가 없는데 대체 어디서 저렇게 많은 빛이 나오는 걸까요?']],finish:true}],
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
