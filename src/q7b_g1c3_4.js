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
    {id:'start',when:{map:'g1c3hall'},card:true,scene:[],hint:'회의장 가운데 테사에게'},
    {id:'speech',when:{map:'g1c3hall',talk:'tesa'},scene:[
      ['tesa','테사','(24세, 되셈회 대표) 반갑습니다, 매듭장부의 미루 님. 전 옛 대서기장 오르반의 손녀 테사예요. 다들 제가 빚의 시대로 돌아가려 한다고 욕하지만, 아니에요! 안 세니까 부자들이 빛을 몰래 쌓아 둬도 약한 사람은 자기가 덜 받았다는 증명조차 못 하잖아요!']],
      fn:()=>talk('dawn','새벽',['(회의장의 눈이 새벽에게 모인다. 무슨 말을 할까.)'],[
        {label:'"세어야 보이는 사람도 있어요."',fn:()=>talk('tesa','테사',['…고마워요. 그래도 세는 건 무서운 일이에요. 저도 알아요. 할아버지는 숫자로 사람을 구하려다 결국 사람을 숫자로 만들어 버린 분이에요.'])},
        {label:'"건넬 사람 이름을 알면 되잖아요."',fn:()=>talk('tesa','테사',['이름이요. (장부를 덮는다.) 그 이름을 적어 두는 게 장부예요. 저도 다 읽었어요. 티엘의 일도, 오웬의 일도요. 그래서 하는 거예요.'])}]),
      toast:'잉크골 창고로 · 회의장 오른쪽 끝',hint:'잉크골 아래 창고에서 이상한 냄새가 난다'},
    {id:'store',when:{map:'g1c3store',x:[4,14]},scene:[
      ['dawn','새벽','(창고 문틈에서 끈적한 호박빛 덩어리가 부풀어 오르는 걸 보고) 미루, 저거예요! 루센 골목에서 맡았던 썩은 살구 냄새! 남한테 안 건네고 쌓아 둔 빛이 썩어서 움직이고 있어요!']],
      hint:'고임 방울: 호박빛 막이 있는 동안 맨 공격은 튕긴다 — 빛 1단 이상 동료의 공격, 또는 가까이에서 R 길게(길게 건네기)로 막을 깎자'},
    {id:'clear',when:{map:'g1c3store',cond:()=>(G2_KILLS().g_drop||0)>=4},scene:[],
      hint:'회의장의 테사에게 다시'},
    {id:'night',when:{map:'g1c3hall',talk:'tesa'},scene:[
      ['tesa','테사','(회의실로 돌아와 새벽을 보며) 새벽이라고 했죠? 이상한 게 있어요. 당신은 어느 장부에도 없는데, 봉인을 푼 옛 대원장 맨 마지막 장에… 당신 자리가 빈칸으로 남아 있더군요.']],finish:true}],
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
    {id:'start',when:{map:'g1c4lamp'},card:true,scene:[],
      hint:'이번 장은 세라핀으로 움직인다 · 동료 없음'},
    {id:'tesa',when:{map:'g1c4lamp',talk:'tesa'},scene:[
      ['serafin','세라핀','(되셈회 비밀 장부를 펼치며) 테사, 이게 뭐지? \'흘림꾼\' 명단? 받기만 하고 안 건네는 사람 이름을 몰래 적어 두고 있었군. 옛 장부원도 처음엔 공정하게 센다며 시작했어. 그러다 결국 힘없는 사람들을 희생 계좌로 몰아넣었지!'],
      ['tesa','테사','전 할아버지처럼 사람을 짜내려는 게 아니에요! 정말로 누가 쌓아 두는지 확인하려던 것뿐인데…']],hint:'대서고로 · 되셈회의 방은 정오에 비어 있다'},
    {id:'stackgo',when:{map:'g1c4stack',x:[3,10]},fn:()=>g4InitGuards(),scene:[],
      hint:'서기의 등불 시야에 들키지 말 것 — 들키면 입구에서 다시 · ↓ 웅크리면 시야에 덜 걸린다 · 맨 끝 열두 번째 책상'},
    {id:'desk',when:{map:'g1c4stack',at:{c:104,r:17,label:'열두 번째 책상'}},scene:[],
      toast:'흘림 명부를 품에 넣었다',hint:'환광대로 돌아가자'},
    {id:'burst',when:{map:'g1c4lamp',cond:()=>bDone('g1c4','desk')},scene:[
      ['serafin','세라핀','(그날 밤, 잉크골의 금테 창고들이 굉음과 함께 터져 버렸다. 사람들이 불안해서 숨겨 두었던 빛이 썩어 거대한 호박빛 파도(\'고임\')가 되어 계단을 타고 올라오기 시작했다.)']],shake:6,go:{map:'g1c4stair',c:18,r:76},fn:()=>{const f=chs('g1c4').flags;f.chase=1;f.lv=79*TS;f.t0=S.time;},
      hint:'600단 위로! 차오르는 호박빛에 닿으면 아래에서 다시'},
    {id:'top',when:{map:'g1c4stair',y:6},scene:[],
      fn:()=>{chs('g1c4').flags.chase=0;},finish:true}],
  finish:{coin:700,items:[['hp1',6],['mp1',4]],sub:'이름이 숫자보다 먼저 왔다.',info:'흘림 명부 · 잉크골 지하 창고가 터졌다'},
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
