/* ===== 2부 6장 「검은 해안」 ===== */
defTheme('shadeworld',{sky:['#000000','#06060a'],far:['#0a0a0e','#101016'],shape:'spires',tiles:{top:'#121216',topLt:'#d8d8e0',body:'#08080a',bodyLt:'#101014',bodyDk:'#000000'},accent:'#e8e8f0',part:{kind:'drift',col:'#e8e8f0',sp:0.04,size:2},lightCol:'rgba(255,200,130,A)'});
RAMPS.shadeink={base:'norm',ramp:['#000000','#0e0e14','#e0e0ea']};RAMPS.paperw={base:'moth',ramp:['#0a0a0e','#6a6a78','#f0f0f8']};
const G12=gearSet(12,38,['괘선 끊는 갈고리','그늘계 사슬','여백 두건','잿빛 망토','종이땅 장화','하얀 줄 반지'],['#f0f0f8','#6a6a78','#16161c']);
defMob('shadeink',{name:'괘선의 잉크',lv:38,hp:5400,atk:182,xp:1300,coin:[290,420],vk:'shadeink',s:1.3,spd:48,drops:[['inkvial',0.14],[G12.coat,0.012],[G12.hat,0.012],[G12.chain,0.008]]});
defMob('paperw',{name:'여백 나방',lv:38,hp:4200,atk:176,xp:1220,coin:[280,410],vk:'paperw',bw:22,bh:16,spd:96,fly:true,drops:[['inkvial',0.1],[G12.ring,0.01],[G12.boots,0.012],[G12.hook,0.008]]});
addEntry('p2c5cell',{c:30,r:12,to:'p2c6dock',label:'열엿새 뒤 · 솔타르 부두',hidden:()=>!chDone('p2c5')});
chapter({id:'p2c6',num:'2부 「긴 밤」 · 6장',title:'검은 해안',short:'2부 6장',prev:'p2c5',home:'p2c6dock',
  party:st=>[{id:'miru',sc:0.82,glow:st.b.lost?undefined:'255,150,100'},{id:'lena'},{id:'goram',sc:1.25,stone:true}].concat(st.b.dock?[{id:'serafin'}]:[]).filter(f=>!(f.id==='serafin'&&st.flags.scout&&!st.b.lost)),
  maps:[
    {id:'p2c6dock',name:'솔타르 부두 · 열엿새 뒤',cols:70,rows:22,theme:'soltar',bright:0.8,safe:true,ground:18,props:[[6,'ship'],[18,'lamp'],[30,'lamp'],[42,'house'],[54,'lamp'],[64,'banner']],start:{c:44,r:17},
      npcs:[{id:'bors',c:12,r:17,after:'dock'}],portals:[{c:67,r:17,to:'p2c6shade',label:'동쪽 문 · 그늘 속으로',need:'read'}]},
    {id:'p2c6shade',name:'그늘계 · 동쪽 길',cols:170,rows:24,theme:'shadeworld',bright:0.06,ground:21,solids:[[40,19,46,20],[96,18,104,20]],plats:[[56,70,16],[110,126,15],[140,150,17]],climbs:[[60,16,20],[114,15,20],[144,17,20]],
      props:[[20,'ruin'],[50,'ruin'],[84,'ruin'],[130,'ruin'],[160,'ruin']],start:{c:4,r:20},
      spawns:[[24,20,'shadeink'],[36,17,'paperw'],[64,15,'shadeink'],[78,20,'shadeink'],[90,16,'paperw'],[118,14,'shadeink'],[134,20,'paperw'],[152,20,'shadeink']]},
    {id:'p2c6city',name:'검은 해안 · 무너진 도시',cols:110,rows:22,theme:'shadeworld',bright:0.05,ground:18,props:[[10,'ruin'],[24,'ruin'],[40,'ruin'],[86,'ruin'],[100,'ruin']],start:{c:6,r:17}}],
  beats:[
    {id:'start',when:{map:'p2c6dock'},card:true,fn:()=>{P.cur='seon';},scene:[
      ['miru','미루','(배는 스무 날 만에 도착했다. 돛에 아무 무늬도 없는 루센의 고깃배였다.)']],hint:'부두 끝으로 · 배에서 내리는 사람들'},
    {id:'dock',when:{map:'p2c6dock',x:[8,16]},scene:[
      ['goram','고람','네가 솔타르로 간다고 하길래. 크론족은 편지를 받아 본 적이 별로 없어서, 답장을 어떻게 쓰는지 모르겠더군. 그래서 왔지.'],
      ['serafin','세라핀','(묶인 두 손으로 미루의 검은 손끝을 가리키며) 그걸 만졌구나. 나는 열한 달 전이었는데 세 마디야. 너는 스무 날 만에 두 마디구나.'],
      ['miru','미루','왜요?'],
      ['serafin','세라핀','나한테는 읽을 게 없는데, 너한테는 아직 있거든.']],hint:'문을 잠그고 · 창고 이층에서 계약서를 읽자 ('+KT.up+')'},
    {id:'read',when:{map:'p2c6dock',at:{c:42,r:17,label:'창고 이층 · 등 하나'}},scene:[
      ['lena','레나','빛을 빌리는 계약서야. 빌리는 쪽은 반딧 상회. 빌리는 건 긴 밤 동안 솔타르를 밝힐 만큼의 빛. 빌려주는 쪽은…… 비어 있어. 이 검은 원이 그 존재의 서명이야.'],
      ['miru','미루','그럼 담보는요?'],
      ['lena','레나','상회가 거둬들인 모든 몸빛표. 게다가 표를 쓴 사람들은 서로를 연대보증하게 되어 있어. 솔타르의 모든 사람이 자기도 모르는 사이에 서로에게 이름을 걸어 버린 거야.'],
      ['bran','브란','만기 없음.'],
      ['serafin','세라핀','갚을 사람이 없으니까, 갚을 사람을 새로 만든 거야. 도시 하나를 통째로. …직접 보러 가자. 검은 해안에 있어. 나는 보이지 않으니까 가까이 다가갈 수 있어.']],hint:'동쪽 문으로 · 그늘 속으로'},
    {id:'lines',when:{map:'p2c6shade',x:[14,24]},scene:[
      ['lena','레나','그늘계야. 장부의 뒷면. 빛이 없는 데서는 세상이 뒤집힌다고 했는데…… 이건 뒤집힌 게 아니야. 이쪽으로 스며 나온 거야.'],
      ['serafin','세라핀','차광력 704년. 개척 도시 세 곳이 하룻밤에 꺼졌지. 상회는 이쪽 장부를 닫고 지도에서 지워 버렸어. 지운다고 없어지나. 적힌 것은 사라지지 않는데.']]},
    {id:'shades',when:{map:'p2c6shade',x:[80,92]},scene:[
      ['miru','미루','(길가에 그늘이 서 있었다. 그중 하나가 손바닥을 펴고 있었다. 빛을 다 잃은 손인데도 자국은 남아 있었다. 살구꽃 다섯 송이였다. 미루는 걸음을 멈추지 않았다.)'],
      ['goram','고람','세지 마라, 꼬마. 돌아가는 길에 내가 세지.']]},
    {id:'arrive',when:{map:'p2c6shade',x:[162,168]},go:{map:'p2c6city',c:6,r:17},scene:[
      ['miru','미루','(넷째 날 아침, 일행은 마침내 도시에 도착했다. 아니, 도시라고 부르기엔 무리가 있었다. 에코가 갑자기 걸음을 멈추고 도시 한가운데를 바라보았다.)']]},
    {id:'hill',when:{map:'p2c6city',x:[14,24]},fn:()=>{chs('p2c6').flags.scout=1;},scene:[
      ['miru','미루','(처음에는 검은 언덕인 줄 알았다. 그런데 언덕이 숨을 쉬고 있었다. 그 안으로 가느다란 검은 줄들이 이어져 있었다. 솔타르 쪽, 정확히는 농원 쪽이었다.)'],
      ['serafin','세라핀','나 혼자 들어간다. 여기서 기다려.']],hint:'돌벽 틈으로 지켜보자 ('+KT.up+')'},
    {id:'turn',when:{map:'p2c6city',at:{c:30,r:17,label:'돌벽 틈'}},scene:[
      ['lena','레나','저 안에 떠 있는 이름들을…… 하나씩 읽고 있어.'],
      ['miru','미루','(그 순간 오른손 검지가 얼음을 댄 것처럼 시려 왔다. 숨을 쉬던 언덕이 돌연 멈춰 섰다. 그리고 천천히 이쪽을 향해 돌아섰다.)'],
      ['bran','브란','물러서!'],
      ['miru','미루','(브란이 까만 줄을 맨 왼손으로 잡았다. 세온이 미루의 손을 놓고 그 사이로 뛰어들었다. 검은 줄이 끊어지고, 아침 바다 색의 빛이 꺼졌다.) 세온!'],
      ['goram','고람','뒤돌아보지 마라. 뛴다!']],
      fn:()=>{const f=chs('p2c6').flags;f.chase=1;f.mx=46*TS;S.shake=6;},hint:'왼쪽으로 달려라! 검은 것에 닿으면 처음부터'},
    {id:'lost',when:{map:'p2c6city',x:[1,4],cond:()=>chs('p2c6').flags.chase},fn:()=>{chs('p2c6').flags.chase=0;},scene:[
      ['miru','미루','(무너진 마을의 돌집. 미루는 구석에 앉아 있었다. 잿빛이 된 두 손을 무릎 위에 모으고, 그 안에 아주 작은 온기를 쥐고 있었다.)'],
      ['echo','에코','진 거야.']],finish:true}],
  finish:{xp:33000,coin:11000,items:[['hp3',5],['inkvial',8]],sub:'미루의 손등이 잿빛이 되었다. 브란의 장부문은 등잔급으로. "진 거야."',info:'다음: 아무도 빌리지 않은 빚'},
  post(dt){const st=chs('p2c6'),f=st.flags;if(M.id!=='p2c6city'||!f.chase||S.state!=='play')return;f.mx-=(P.x<30*TS?62:48)*dt;
    if(P.x+P.w>f.mx){S.flash=0.6;toast('검은 것에 닿았다… 돌벽 틈에서 다시',2.4);f.mx=46*TS;P.x=30*TS;P.y=18*TS-P.h;P.vx=0;}},
  hud(){const f=chs('p2c6').flags;if(M.id==='p2c6city'&&f.chase)otxt('← 달려라! 그늘을 지나 서쪽으로',480,64,15,'#ffffff','#000000','center','800');},
  things(cam){if(M.id!=='p2c6shade'&&M.id!=='p2c6city')return;
    g.fillStyle='rgba(230,230,240,0.35)';for(let c=0;c<M.cols;c+=3){const X=c*TS-cam.x;if(X<-2||X>W)continue;let r=M.rows-3;for(let rr=1;rr<M.rows;rr++)if(M.grid[rr][c]==='#'&&M.grid[rr-1][c]!=='#'){r=rr;break;}g.fillRect(Math.round(X),Math.round(r*TS-cam.y),1,TS*3);}
    for(let i=0;i<5;i++){const X=(h2(i,9)*W*1.4-cam.x*0.05)%W,Y=20+h2(i,8)*60;g.fillStyle='rgba(240,240,248,0.5)';g.fillRect(Math.round(X),Math.round(Y),10+h2(i,4)*14,6+h2(i,5)*8);}
    if(M.id==='p2c6shade'){for(let i=0;i<14;i++){const c=70+i*7,X=c*TS-cam.x;if(X<-10||X>W+10)continue;let r=21;for(let rr=1;rr<24;rr++)if(M.grid[rr][c]==='#'){r=rr;break;}StoryArt.person(i,X,r*TS-cam.y,28,.25);}}
    if(M.id==='p2c6city'){const st=chs('p2c6'),f=st.flags;const X0=(f.chase?f.mx:60*TS)-cam.x,br=1+Math.sin(S.time*0.8)*0.08,sz=f.chase?1.6:(st.b.turn?1.4:1);
      g.fillStyle='#000';g.beginPath();g.ellipse(Math.round(X0+(f.chase?40:0)),Math.round(18*TS-cam.y),Math.round(60*sz*br),Math.round(46*sz*br),0,Math.PI,0);g.fill();
      for(let i=0;i<24;i++){const a=S.time*0.4+i;g.fillStyle='rgba(220,220,230,0.55)';g.fillRect(Math.round(X0+(f.chase?40:0)+Math.cos(a)*40*sz),Math.round(18*TS-20-Math.abs(Math.sin(a*1.3))*30*sz-cam.y),3,1);}
      if(!f.chase&&!st.b.lost){g.strokeStyle='#000';g.lineWidth=2;g.beginPath();g.moveTo(Math.round(X0-50),Math.round(18*TS-3-cam.y));g.lineTo(-10,Math.round(18*TS-3-cam.y));g.stroke();g.lineWidth=1;}
      if(f.scout&&!st.b.turn){const S2=frames('serafin');draw(g,S2.idle0,56*TS-cam.x-CGX,18*TS-cam.y-CGY+1,true);}}},
  lights(cam){if(M.id==='p2c6dock')for(let i=0;i<8;i++)light((4+i*9)*TS-cam.x,14*TS-cam.y,50,'rgba(255,110,60,A)');}
});
