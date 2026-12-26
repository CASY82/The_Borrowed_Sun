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
      ['dawn','새벽','(카논은 하늘을 향해 층층이 쌓아 올린 도시였다. 루센에서 꼬박 열여드레가 걸렸다.)'],
      ['miru','미루','열다섯 해 전에는 저 위만 밤새 꺼지지 않았지. 지금은 위나 아래나 골고루 어두워. 그게 우리가 한 일이거든.'],
      ['serafin','세라핀','사흘이나 늦었군.'],
      ['miru','미루','해처럼.'],
      ['serafin','세라핀','그 아이들이 잠든 대원장을 열었어. 왜 열었는지는 직접 물어봐. 오르반의 손녀한테.']],hint:'회의장 가운데 테사에게'},
    {id:'speech',when:{map:'g1c3hall',talk:'tesa'},scene:[
      ['tesa','테사','매듭장부의 주인이시죠. 되셈회의 테사입니다. 올봄 이레 동안 금테가 받아 둔 빛과 잉크골이 받아 둔 빛입니다. 매듭장부는 아름다운 장부예요. 하지만 이 숫자는 거기 없습니다.'],
      ['miru','미루','적을 필요가 없으니까요. 빛은 서로 건네는 거지 저울에 다는 게 아니에요.'],
      ['tesa','테사','세지 않으면 약한 사람은 자기가 덜 받았다는 것조차 말할 수가 없습니다. 뭘 들고 가서 따집니까. 기분을요?'],
      ['miru','미루','다시 숫자를 세려고요? 그 장부가 무엇을 셌는지 알면서요? 당신 할아버지가…….'],
      ['tesa','테사','압니다. 할아버지는 숫자로 사람을 구하려다가 사람을 숫자로 만든 분입니다. 하지만 사람을 죽인 건 숫자가 아니에요. 숫자를 감춘 사람들입니다.']],
      fn:()=>talk('dawn','새벽',['(회의장의 눈이 새벽에게 모인다. 무슨 말을 할까.)'],[
        {label:'"세어야 보이는 사람도 있어요."',fn:()=>talk('tesa','테사',['…고마워요. 그래도 세는 건 무서운 일이에요. 저도 알아요. 할아버지는 숫자로 사람을 구하려다 결국 사람을 숫자로 만들어 버린 분이에요.'])},
        {label:'"건넬 사람 이름을 알면 되잖아요."',fn:()=>talk('tesa','테사',['이름이요. (장부를 덮는다.) 그 이름을 적어 두는 게 장부예요. 저도 다 읽었어요. 티엘의 일도, 오웬의 일도요. 그래서 하는 거예요.'])}]),
      toast:'잉크골 창고로 · 회의장 오른쪽 끝',hint:'잉크골 아래 창고에서 이상한 냄새가 난다'},
    {id:'store',when:{map:'g1c3store',x:[4,14]},scene:[
      ['dawn','새벽','(금테의 봉랍이 찍힌 문 안쪽은 눈이 부실 만큼 밝았다. 그런데 그 빛은 움직이지 않았다.) 저 냄새야. 루센 골목에서 났던.'],
      ['miru','미루','녹틸이에요?'],
      ['serafin','세라핀','아니. 녹틸은 그림자고, 늘 누군가를 찾아다니지. 이건 빛이야. 아무도 찾지 않고. 잉크골 사람들은 \'고임\'이라고 해. 빛이 흐르지 않고 고여서 썩은 거라고.']],
      hint:'고임 방울: 호박빛 막이 있는 동안 맨 공격은 튕긴다 — 새벽의 빛 스킬, 빛 1단 이상 동료의 공격, 또는 가까이에서 '+KT.repay+' 길게(길게 건네기)로 막을 깎자'},
    {id:'clear',when:{map:'g1c3store',cond:()=>(G2_KILLS().g_drop||0)>=4},scene:[
      ['serafin','세라핀','문 닫아! …올봄에 처음 나타났는데 카논에만 벌써 여덟 개째야.']],
      hint:'회의장의 테사에게 다시'},
    {id:'night',when:{map:'g1c3hall',talk:'tesa'},scene:[
      ['dawn','새벽','아까 창고에서요. 그 봉랍 문양, 아시는 거였죠?'],
      ['tesa','테사','우리 집 문양이에요. 말했어요, 숫자로. 왼쪽 줄 세 번째 칸이 우리 집이에요. 숫자는 거짓말을 안 해요. 거짓말은 늘 사람이 하죠.'],
      ['tesa','테사','당신은 뭐예요? …손바닥 좀 보여 줄래요?'],
      ['tesa','테사','당신 이름은 이 세상 어느 장부에도 없어요. 그런데 옛 대원장 마지막 장에, 당신 자리가 비어 있어요.']],finish:true}],
  finish:{coin:600,items:[['hp1',6],['mp1',4]],sub:'어느 장부에도 없는 아이의 자리가, 마지막 장에 비어 있었다.',info:'사냥터 G02 · 잉크골 뒷수로 열림'},
  idle:{serafin:'환광대에서 매일 아침 해를 잰다. 오늘은 88퍼센트.',g2scribe:'되셈회는 열두 명입니다. 책상도 열두 개.'}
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
    {id:'g1c4stair',name:'환광대 벼랑길 · 아홉 굽이',cols:36,rows:80,theme:'cellstair',bright:0.3,ceil:2,ground:77,
      plats:Array.from({length:23},(_,i)=>i%2?[14,32,74-i*3]:[4,22,74-i*3]).concat([[4,32,5]]),start:{c:18,r:76}}],
  beats:[
    {id:'start',when:{map:'g1c4lamp'},card:true,scene:[
      ['serafin','세라핀','(환광대는 쑤마루 벼랑 위의 둥근 돌마당이었다. 세라핀은 그날도 해가 뜨기 전에 올라왔다. 왼손의 흉터를 유리등에 얹고, 속으로 숫자를 세었다. 하나, 둘, 셋. …삼백열둘.)']],
      hint:'이번 장은 세라핀으로 움직인다 · 동료 없음'},
    {id:'tesa',when:{map:'g1c4lamp',talk:'tesa'},scene:[
      ['tesa','테사','열두 살 때 밤에 혼자 온 적이 있어요. 장부님이 소리 없이 숫자를 세시는 걸 봤어요. 그날부터 저도 세기 시작했습니다. 모두 삼백쉰아홉이에요. 마흔일곱은 \'그 밖\'이라고만 적혀 있었어요.'],
      ['serafin','세라핀','옛 장부원도 공평하게 나누자고 셈을 시작했어. 네가 하는 말과 토씨 하나 다르지 않아.'],
      ['tesa','테사','장부님처럼 지켜보기만 할 수는 없잖아요. 세지 않는다고 하셨죠. 그러면서 혼자서는 날마다 여기서 세시잖아요. 소리도 못 내고.']],hint:'대서고로 · 되셈회의 방은 정오에 비어 있다'},
    {id:'stackgo',when:{map:'g1c4stack',x:[3,10]},fn:()=>g4InitGuards(),scene:[
      ['serafin','세라핀','(정오의 되셈회 방은 비어 있었다. 세라핀은 자신이 무엇을 찾으러 내려가는지 이미 알고 있었다.)']],
      hint:'서기의 등불 시야에 들키지 말 것 — 들키면 입구에서 다시 · '+KT.down+' 웅크리면 시야에 덜 걸린다 · 맨 끝 열두 번째 책상'},
    {id:'desk',when:{map:'g1c4stack',at:{c:104,r:17,label:'열두 번째 책상'}},scene:[
      ['serafin','세라핀','\'올해 건넴 없음.\' \'덧창을 닫음.\' …\'흘림 명부.\' 누가 적은 거지?'],
      ['tesa','테사','되셈회에서 썼습니다. 그리고 제가 되셈회의 책임자고요. 이건 실제로 있었던 일을 적어 둔 기록일 뿐이에요.'],
      ['serafin','세라핀','티엘도 처음에는 기록일 뿐이었어.']],
      toast:'흘림 명부를 품에 넣었다',hint:'환광대로 돌아가자'},
    {id:'burst',when:{map:'g1c4lamp',cond:()=>bDone('g1c4','desk')},scene:[
      ['serafin','세라핀','(그날 밤, 이백오십까지 세었을 때 발밑의 돌바닥이 흔들렸다. 잉크골에서 가장 큰 지붕이 부풀어 오르더니, 꿀처럼 끈적한 호박빛이 쏟아져 나왔다.)'],
      ['serafin','세라핀','(스물두 해 만에 처음으로 셈을 놓쳤다. 호박빛이 벼랑길을 올라오고 있었다.) 사람들을 위로 올려 보내.']],shake:6,go:{map:'g1c4stair',c:18,r:76},fn:()=>{const f=chs('g1c4').flags;f.chase=1;f.lv=79*TS;f.t0=S.time;},
      hint:'600단 위로! 차오르는 호박빛에 닿으면 아래에서 다시'},
    {id:'top',when:{map:'g1c4stair',y:6},scene:[
      ['serafin','세라핀','등을 열어라. 덮개를 전부 벗겨. 환광대 등의 빛을 길 아래로 다 쏟아부어.'],
      ['serafin','세라핀','(세라핀은 다시 세기 시작했다. 이번에는 입을 열고, 소리 내어.) 하나.']],
      fn:()=>{chs('g1c4').flags.chase=0;},finish:true}],
  finish:{coin:700,items:[['hp1',6],['mp1',4]],sub:'이름이 숫자보다 먼저 왔다.',info:'흘림 명부 · 잉크골 지하 창고가 터졌다'},
  post(dt){const st=chs('g1c4'),f=st.flags;if(S.state!=='play')return;
    if(M.id==='g1c4stack'&&!st.done&&st.b.stackgo&&!st.b.desk){if(!g4g)g4InitGuards();const crouch=keys.down;
      for(const gd of g4g){if(gd.wait>0){gd.wait-=dt;if(gd.wait<=0)gd.f*=-1;}else{gd.x+=gd.f*30*dt;if(gd.x>gd.c2||gd.x<gd.c1){gd.x=clamp(gd.x,gd.c1,gd.c2);gd.wait=1.8;}}
        const dx=(P.x+P.w/2-gd.x)*gd.f,dy=Math.abs(P.y+P.h-gd.y);if(dx>0&&dx<(crouch?44:92)&&dy<20){toast('서기의 등불에 들켰다 · 입구에서 다시',2);P.x=4*TS;P.y=18*TS-P.h;P.inv=1;S.shake=3;}}}
    if(M.id==='g1c4stair'&&f.chase){if(S.time-f.t0>2.2)f.lv-=TS*0.7*dt;if(P.y+P.h>f.lv+4){toast('호박빛에 닿았다 · 아래에서 다시',1.6);P.x=18*TS;P.y=77*TS-P.h;f.lv=79*TS;f.t0=S.time;P.inv=1;}}},
  hud(){const f=chs('g1c4').flags;if(M.id==='g1c4stair'&&f.chase)otxt(KT.up+' 위로! 호박빛이 차오른다',480,64,15,'#ffffff','#000000','center','800');},
  things(cam){if(M.id==='g1c4stack'&&g4g&&!bDone('g1c4','desk')){for(const gd of g4g){const X=gd.x-cam.x,Y=gd.y-cam.y;const gr=g.createLinearGradient(X,0,X+gd.f*92,0);gr.addColorStop(0,'rgba(255,220,140,0.35)');gr.addColorStop(1,'rgba(255,220,140,0)');
      g.fillStyle=gr;g.beginPath();g.moveTo(X,Y-14);g.lineTo(X+gd.f*92,Y-30);g.lineTo(X+gd.f*92,Y);g.closePath();g.fill();const F=frames('g2scribe');draw(g,F['idle'+(Math.floor(S.time*3)%4)],X-CGX,Y-CGY+1,gd.f<0);}}
    if(M.id==='g1c4stair'){const f=chs('g1c4').flags;const y=(f.chase?f.lv:79*TS)-cam.y;if(y<270){g.fillStyle='rgba(255,160,50,0.55)';g.fillRect(0,Math.round(y),480,270);g.fillStyle='rgba(255,230,150,0.8)';for(let x=0;x<480;x+=6)g.fillRect(x,Math.round(y+Math.sin(S.time*3+x*0.1)*2),4,2);}}
    if(M.id==='g1c4lamp'){const X=36*TS-cam.x,Y=18*TS-cam.y;StoryArt.light(X,Y,22,44);}},
  lights(cam){if(M.id==='g1c4lamp')light(36*TS-cam.x,16*TS-cam.y,90,'rgba(255,230,170,A)');if(M.id==='g1c4stack'&&g4g)for(const gd of g4g)light(gd.x-cam.x,gd.y-20-cam.y,40,'rgba(255,220,140,A)');}
});
