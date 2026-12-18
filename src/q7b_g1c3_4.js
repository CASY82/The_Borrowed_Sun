/* ===== 2탄 1부 3장 · 4장 (원고 03 · 04) =====
   3장: 카논 회의장 · 테사의 연설(고르는 말 2개, 결과 같음) · 잉크골 창고 — 고임 막 학습 전투, 사냥터 G02.
   4장: 세라핀 시점(동료 없음). 환광대 · 대서고 잠입(서기 등불 시야 피하기) · 600단 추격(실패 없음, 닿으면 아래에서 다시). */
g2Chapter({id:'g1c3',num:'1부 「늦은 해」 · 3장',title:'되셈회',short:'1부 3장',prev:'g1c2',g2party:['miru'],
  maps:[
    {id:'g1c3hall',name:'카논 · 새 장부청 회의장',cols:92,rows:22,theme:'kanon_open',bright:0.7,safe:true,ground:18,
      props:[[10,'pillar'],[24,'banner'],[38,'pillar'],[52,'shelf'],[66,'pillar'],[78,'banner']],start:{c:6,r:17},
      npcs:[{id:'serafin',c:30,r:17},{id:'tesa',c:56,r:17},{id:'g2scribe',c:64,r:17},{id:'g2scribe',c:46,r:17}],
      portals:[{c:3,r:17,to:'g1c2square',label:'루센으로 (마차)'},{c:88,r:17,to:'g1c3store',label:'잉크골 창고로',need:'speech'},{c:80,r:17,to:'g2f_canal',label:'G02 · 잉크골 뒷수로',needCh:'g1c3'},
        {c:72,r:17,to:'g1c4lamp',label:'환광대로',needCh:'g1c3'},{c:16,r:17,to:'g1c5deep',label:'잉크골 아래로',needCh:'g1c4'}]},
    {id:'g1c3store',name:'잉크골 · 금테 창고',cols:110,rows:24,theme:'g_inkcanal',bright:0.22,ground:21,
      plats:[[18,32,17],[44,60,17],[72,88,17],[30,44,13],[62,76,13]],climbs:[[20,17,20],[58,17,20],[86,17,20],[42,13,16],[64,13,16]],
      props:[[12,'shelf'],[36,'lamp'],[52,'shelf'],[80,'lamp'],[100,'shelf']],start:{c:4,r:20},
      spawns:[[26,20,'g_drop'],[48,20,'g_drop'],[66,20,'g_drop'],[92,20,'g_drop'],[52,16,'g_moth4'],[78,16,'g_moth4'],[36,12,'g_drop'],[70,12,'g_moth4']],
      portals:[{c:2,r:20,to:'g1c3hall',label:'회의장으로'}]}],
  beats:[
    {id:'start',when:{map:'g1c3hall'},card:true,scene:[
      ['miru','미루','(마차 위에서 카논의 꼭대기를 올려다본다.) 열다섯 해 전에는 밤에도 저랬어. 꼭대기만 환하고, 아래는 전부 캄캄했지. 지금은 골고루 어두워. …그게 우리가 한 일이야.'],
      ['serafin','세라핀','사흘 늦었군.'],['miru','미루','해처럼요.'],
      ['serafin','세라핀','(새벽을 한참 들여다본다.) 세라핀이다. 너는 날 처음 보겠지만.'],['dawn','새벽','새벽이에요.'],
      ['serafin','세라핀','알아. 대원장은 열다섯 해 동안 한 줄도 안 썼어. 적을 게 없었으니까. …뭘 읽었는지는 직접 물어봐. 오르반의 손녀한테.']],hint:'회의장 가운데 테사에게'},
    {id:'speech',when:{map:'g1c3hall',talk:'tesa'},scene:[
      ['tesa','테사','루센에서 오셨군요. 매듭장부의 주인님. 되셈회의 테사입니다.'],
      ['miru','미루','왜 대원장을 열었어요?'],
      ['tesa','테사','(장부를 탁자 한가운데에 펼친다. 왼쪽 줄은 금테, 오른쪽 줄은 잉크골.) 올봄 해가 뜬 뒤 이레 동안 받아 둔 빛입니다. 해가 사흘 늦게 뜨자 금테는 창고를 채웠습니다. 잉크골에는 채울 창고가 없었고요.'],
      ['miru','미루','빛은 서로 건네는 것이지, 세는 게 아니에요.'],
      ['tesa','테사','그럼 잉크골 사람들은 무엇으로 말해야 합니까? 세지 않으면 약한 사람은 자기가 덜 받았다는 것조차 증명할 수 없어요.']],
      fn:()=>talk('dawn','새벽',['(회의장의 눈이 새벽에게 모인다. 무슨 말을 할까.)'],[
        {label:'"세어야 보이는 사람도 있어요."',fn:()=>talk('tesa','테사',['…고마워요. 그래도 세는 건 무서운 일이에요. 저도 알아요. 할아버지는 숫자로 사람을 구하려다 결국 사람을 숫자로 만들어 버린 분이에요.'])},
        {label:'"건넬 사람 이름을 알면 되잖아요."',fn:()=>talk('tesa','테사',['이름이요. (장부를 덮는다.) 그 이름을 적어 두는 게 장부예요. 저도 다 읽었어요. 티엘의 일도, 오웬의 일도요. 그래서 하는 거예요.'])}]),
      toast:'잉크골 창고로 · 회의장 오른쪽 끝',hint:'잉크골 아래 창고에서 이상한 냄새가 난다'},
    {id:'store',when:{map:'g1c3store',x:[4,14]},scene:[
      ['dawn','새벽','아래쪽 창고에서 냄새가 나요. 그 골목에서 맡은 거랑 같아요.'],
      ['tesa','테사','(뒤따라 내려와서) 등잔을 안 들고 오셨네요.'],['dawn','새벽','필요 없어요.'],
      ['miru','미루','(창고 한가운데 호박빛 덩어리를 보고 속삭인다.) 녹틸인가요?'],
      ['serafin','세라핀','아니. 녹틸은 그림자야. 새까맣고, 누군가를 찾아가지. 저건 빛이야. 그리고 아무 데도 가지 않아. …잉크골 사람들은 \'고임\'이라고 불러. 고여 있다고. 올봄에 처음 생겼어.'],
      ['miru','미루','새벽, 맨손으로 건드리지 마. 저건 막이 있어. 그냥 때리면 튕겨.']],
      hint:'고임 방울: 호박빛 막이 있는 동안 맨 공격은 튕긴다 — 빛 1단 이상 동료의 공격, 또는 가까이에서 R 길게(길게 건네기)로 막을 깎자'},
    {id:'clear',when:{map:'g1c3store',cond:()=>(G2_KILLS().g_drop||0)>=4},scene:[
      ['','잉크 정령','(허공에 글자가 모였다가 흩어진다.) 요즘 생겼어요.'],
      ['serafin','세라핀','(창고 벽의 금테 표식을 본다.) 금테 창고가 왜 잉크골 밑에 있지.'],
      ['tesa','테사','…여기가 도시에서 가장 서늘하니까요. 빛은 서늘한 곳에 두어야 덜 새어 나가거든요.'],
      ['dawn','새벽','(테사는 그 표식을 오래 보지 않았다. 그런데 새벽은 보았다. 테사의 손이 한 번 멈추는 것을.)']],
      hint:'회의장의 테사에게 다시'},
    {id:'night',when:{map:'g1c3hall',talk:'tesa'},scene:[
      ['tesa','테사','들어와요. 복도가 환해져서 누구인지 알았어요.'],
      ['dawn','새벽','아까 창고에서요. 알고 있었죠? 그 금테 표식.'],
      ['tesa','테사','우리 집 표식이에요. …말했어요. 숫자로요. 왼쪽 줄 세 번째 칸이 바로 우리 집이에요. 숫자는 거짓말을 하지 않아요.'],
      ['tesa','테사','(처음으로 말을 놓는다.) 너는 대체 뭐야? …손바닥 좀 보여 줄래?'],
      ['tesa','테사','어젯밤에 나는 원장실에 있었어. 잠든 대원장을 끝까지 넘겨 봤지. 열다섯 해 동안 아무것도 쓰여 있지 않더라. 그런데—'],
      ['tesa','테사','너는 이 세상 어느 장부에도 올라 있지 않아. 그런데 옛 대원장 마지막 장에, 네가 들어갈 자리가 비어 있어.']],finish:true}],
  finish:{coin:600,items:[['hp1',6],['mp1',4]],sub:'어느 장부에도 없는 아이의 자리가, 마지막 장에 비어 있었다.',info:'사냥터 G02 · 잉크골 뒷수로 열림'},
  idle:{serafin:'환광대에서 매일 아침 해를 잰다. 오늘은 여든아홉 푼.',g2scribe:'되셈회는 열두 명입니다. 책상도 열두 개.'}
});
/* ---------- 4장: 세라핀 시점 ---------- */
const G4_GUARDS=[{c1:24,c2:44,r:17},{c1:52,c2:74,r:17},{c1:40,c2:58,r:13},{c1:80,c2:100,r:17}];let g4g=null;
function g4InitGuards(){g4g=G4_GUARDS.map(o=>({x:(o.c1+o.c2)/2*TS,y:(o.r+1)*TS,c1:o.c1*TS,c2:o.c2*TS,f:1,wait:0}));}
g2Chapter({id:'g1c4',num:'1부 「늦은 해」 · 4장',title:'환광대의 등',short:'1부 4장',prev:'g1c3',g2party:[],pov:'serafin',
  maps:[
    {id:'g1c4lamp',name:'카논 · 환광대',cols:72,rows:22,theme:'g_plaza',bright:0.22,safe:true,ground:18,
      props:[[12,'pillar'],[26,'lamp'],[46,'lamp'],[60,'pillar']],start:{c:6,r:17},
      npcs:[{id:'tesa',c:44,r:17,before:'stackgo'}],
      portals:[{c:69,r:17,to:'g1c4stack',label:'대서고로',need:'tesa'},{c:3,r:17,to:'g1c3hall',label:'회의장으로',needCh:'g1c4'}]},
    {id:'g1c4stack',name:'대서고 · 되셈회의 방',cols:112,rows:22,theme:'g_stack',bright:0.2,ground:18,
      plats:[[38,60,14],[64,78,11]],climbs:[[40,14,17],[66,11,13]],props:[[8,'shelf'],[20,'shelf'],[32,'shelf'],[48,'shelf'],[62,'shelf'],[76,'shelf'],[88,'shelf'],[104,'shelf']],start:{c:4,r:17},
      portals:[{c:2,r:17,to:'g1c4lamp',label:'환광대로',need:'desk'}]},
    {id:'g1c4stair',name:'환광대 600단',cols:36,rows:80,theme:'cellstair',bright:0.3,ceil:2,ground:77,
      plats:Array.from({length:23},(_,i)=>i%2?[14,32,74-i*3]:[4,22,74-i*3]).concat([[4,32,5]]),start:{c:18,r:76}}],
  beats:[
    {id:'start',when:{map:'g1c4lamp'},card:true,scene:[
      ['serafin','세라핀','(해가 뜨기 전, 환광대. 열다섯 해 동안 하루도 거르지 않았다. 검은 바닥 위에 더 검은 사람 모양들. 새 장부청이 가장 먼저 한 일은 이 광장을 닦지 않기로 한 것이었다.)'],
      ['serafin','세라핀','(흉터 난 손을 등의 차가운 유리에 댄다. 소리 없이 센다. 하나, 둘, 셋… 삼백열둘. 어느 해부터 이름이 따라오지 않는 숫자가 생겼다. 예순일곱, 백열셋, 이백다섯.)'],
      ['serafin','세라핀','(그 아이, 새벽. 알아서는 안 되는 얼굴이었다. 스물두 해 전, 벨라 숲의 살구등 아래에서 세라핀은 한 소년에게 말했다. 너는 존재해서는 안 되는 사람이다.)']],
      hint:'이번 장은 세라핀으로 움직인다 · 동료 없음'},
    {id:'tesa',when:{map:'g1c4lamp',talk:'tesa'},scene:[
      ['tesa','테사','(바닥의 검은 형상을 밟지 않으려고 한 걸음씩 골라 디디며 다가온다.) 감독관님.'],['serafin','세라핀','오르반의 손녀가 이 자리에 서는 건 처음이군.'],
      ['tesa','테사','처음은 아니에요. 열두 살 때 밤에 혼자 왔어요. 저 기둥 뒤에 숨어서 감독관님이 숫자를 세는 걸 들었어요.'],
      ['tesa','테사','우리 집 창고를 열어 잉크골에 나눠 주자고 아버지께 말씀드렸어요. 아버지가 물으시더군요. 다음 해에 해가 또 늦으면 우리는 뭘 먹고 사느냐고. 대답하지 못했어요. 그래서 세자는 거예요.'],
      ['serafin','세라핀','장부원도 처음에는 공평하려고 셌어.'],
      ['tesa','테사','(목소리에 날이 선다.) 그래서 감독관님은 감시만 하고 계시잖아요. 열다섯 해 동안.'],
      ['serafin','세라핀','(둘 사이에 누운 검은 형상 셋을, 어느 쪽도 넘어서지 않는다.) …가 봐. 해가 떴어.']],hint:'대서고로 · 되셈회의 방은 정오에 비어 있다'},
    {id:'stackgo',when:{map:'g1c4stack',x:[3,10]},fn:()=>g4InitGuards(),scene:[
      ['','잉크 정령','(대서고 입구, 공중을 떠다니던 글자들이 모여 한 줄이 된다.) 오랜만이군요.'],
      ['serafin','세라핀','읽을 장부가 없어서 꽤 심심하겠군.'],['','잉크 정령','요즘 새로 생겼어요. (글자들이 흩어졌다 모여, 아래층을 가리키는 화살표가 된다.)']],
      hint:'서기의 등불 시야에 들키지 말 것 — 들키면 입구에서 다시 · ↓ 웅크리면 시야에 덜 걸린다 · 맨 끝 열두 번째 책상'},
    {id:'desk',when:{map:'g1c4stack',at:{c:104,r:17,label:'열두 번째 책상'}},scene:[
      ['serafin','세라핀','(장부 하나가 덮여 있다. 작고 두껍고, 표지에 아무것도 없다. 펼치니 숫자가 아니라 이름이다. 이름, 지역, 짧은 메모. "올봄 이레 동안 등잔 열두 개를 받음. 건넨 기록 없음.")'],
      ['serafin','세라핀','(루센, 배급소 앞집 두르난. 표지 안쪽에 연필로 작게: 「흘림 명부」. 스물두 해 전, 같은 양식의 장부를 원장실에서 읽은 적이 있다. 그 표지 안쪽에는 「희생 계좌 후보」라고 적혀 있었다.)'],
      ['tesa','테사','(문이 열린다. 젊은 서기 둘과 함께.) …'],
      ['serafin','세라핀','누가 쓴 거지?'],
      ['tesa','테사','되셈회가 썼어요. 제가 되셈회고요.'],['serafin','세라핀','너는 몰랐잖아.'],
      ['tesa','테사','몰랐어요. 그래도 제가 되셈회예요. 그리고 그건 기록이에요. 실제로 일어난 일을 그대로 적어 둔.'],
      ['serafin','세라핀','(장부를 책상 위에 천천히 내려놓는다. 떨어뜨리면 바닥을 태워 버릴 물건처럼.) 티엘도 처음에는 그저 기록이었어.']],
      toast:'흘림 명부를 품에 넣었다',hint:'환광대로 돌아가자'},
    {id:'burst',when:{map:'g1c4lamp',cond:()=>bDone('g1c4','desk')},scene:[
      ['serafin','세라핀','(밤, 환광대 꼭대기. 처마 등이 잉크골까지 이어지던 빛의 줄이 오늘 밤 끊겨 있다. 덮개로 가린 집들이 이가 빠진 것처럼 검다.)'],
      ['serafin','세라핀','(그때 아래에서 소리가 올라온다. 잉크골 지하 창고가 터지는 소리. 호박빛이 꿀처럼 흘러넘쳐 계단을 타고 올라온다.)'],
      ['serafin','세라핀','…위로.']],shake:6,go:{map:'g1c4stair',c:18,r:76},fn:()=>{const f=chs('g1c4').flags;f.chase=1;f.lv=79*TS;f.t0=S.time;},
      hint:'600단 위로! 차오르는 호박빛에 닿으면 아래에서 다시'},
    {id:'top',when:{map:'g1c4stair',y:6},scene:[
      ['serafin','세라핀','(삼백 단쯤에서 호박빛이 멈췄다. 내려다보니 잉크골 쪽이 온통 따뜻한 색이었다. 아름다웠다. 그래서 더 무서웠다.)'],
      ['serafin','세라핀','(숫자를 센다. 소리 없이. 이번에는 이름이 먼저 왔다. 포리. 겔다. 로트. 하우든. 처음 듣는 이름들인데, 세라핀은 왜인지 알았다.)']],
      fn:()=>{chs('g1c4').flags.chase=0;},finish:true}],
  finish:{coin:700,items:[['hp1',6],['mp1',4]],sub:'세라핀이 소리 내어 세기 시작했다.',info:'흘림 명부 · 잉크골 지하 창고가 터졌다'},
  post(dt){const st=chs('g1c4'),f=st.flags;if(S.state!=='play')return;
    if(M.id==='g1c4stack'&&!st.done&&st.b.stackgo&&!st.b.desk){if(!g4g)g4InitGuards();const crouch=keys.down;
      for(const gd of g4g){if(gd.wait>0){gd.wait-=dt;if(gd.wait<=0)gd.f*=-1;}else{gd.x+=gd.f*30*dt;if(gd.x>gd.c2||gd.x<gd.c1){gd.x=clamp(gd.x,gd.c1,gd.c2);gd.wait=1.8;}}
        const dx=(P.x+P.w/2-gd.x)*gd.f,dy=Math.abs(P.y+P.h-gd.y);if(dx>0&&dx<(crouch?44:92)&&dy<20){toast('서기의 등불에 들켰다 · 입구에서 다시',2);P.x=4*TS;P.y=18*TS-P.h;P.inv=1;S.shake=3;}}}
    if(M.id==='g1c4stair'&&f.chase){if(S.time-f.t0>2.2)f.lv-=TS*0.7*dt;if(P.y+P.h>f.lv+4){toast('호박빛에 닿았다 · 아래에서 다시',1.6);P.x=18*TS;P.y=77*TS-P.h;f.lv=79*TS;f.t0=S.time;P.inv=1;}}},
  hud(){const f=chs('g1c4').flags;if(M.id==='g1c4stair'&&f.chase)otxt('↑ 위로! 호박빛이 차오른다',480,64,15,'#ffffff','#000000','center','800');},
  things(cam){if(M.id==='g1c4stack'&&g4g&&!bDone('g1c4','desk')){for(const gd of g4g){const X=gd.x-cam.x,Y=gd.y-cam.y;const gr=g.createLinearGradient(X,0,X+gd.f*92,0);gr.addColorStop(0,'rgba(255,220,140,0.35)');gr.addColorStop(1,'rgba(255,220,140,0)');
      g.fillStyle=gr;g.beginPath();g.moveTo(X,Y-14);g.lineTo(X+gd.f*92,Y-30);g.lineTo(X+gd.f*92,Y);g.closePath();g.fill();const F=frames('g2scribe');draw(g,F['idle'+(Math.floor(S.time*3)%4)],X-CGX,Y-CGY+1,gd.f<0);}}
    if(M.id==='g1c4stair'){const f=chs('g1c4').flags;const y=(f.chase?f.lv:79*TS)-cam.y;if(y<270){g.fillStyle='rgba(255,160,50,0.55)';g.fillRect(0,Math.round(y),480,270);g.fillStyle='rgba(255,230,150,0.8)';for(let x=0;x<480;x+=6)g.fillRect(x,Math.round(y+Math.sin(S.time*3+x*0.1)*2),4,2);}}
    if(M.id==='g1c4lamp'){const X=36*TS-cam.x,Y=18*TS-cam.y;g.fillStyle='#3a3630';g.fillRect(Math.round(X-4),Math.round(Y-26),8,26);g.fillStyle='rgba(255,236,190,0.9)';g.fillRect(Math.round(X-6),Math.round(Y-36),12,10);}},
  lights(cam){if(M.id==='g1c4lamp')light(36*TS-cam.x,16*TS-cam.y,90,'rgba(255,230,170,A)');if(M.id==='g1c4stack'&&g4g)for(const gd of g4g)light(gd.x-cam.x,gd.y-20-cam.y,40,'rgba(255,220,140,A)');}
});
