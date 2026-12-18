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
    {id:'start',when:{map:'p2c6dock'},card:true,fn:()=>{P.cur='seon';},scene:[],hint:'부두 끝으로 · 배에서 내리는 사람들'},
    {id:'dock',when:{map:'p2c6dock',x:[8,16]},scene:[],hint:'문을 잠그고 · 창고 이층에서 계약서를 읽자 (↑)'},
    {id:'read',when:{map:'p2c6dock',at:{c:42,r:17,label:'창고 이층 · 등 하나'}},scene:[
      ['miru','미루','다들 와 줬군요! 이게 할머니 저장고에서 찾은 계약서예요.'],
      ['lena','레나','(계약서를 세 번 읽고 굳어지며) 이건 704년 대소등 때 망한 동쪽 도시들—\'검은 해안\'의 닫힌 장부를 겹빚이 다시 연 거야! 당장 가서 본체를 확인해야 해.'],
      ['serafin','세라핀','난 장부문을 긁어내서 겹빚 눈에 안 띄어. 내가 앞장설게. 브란, 내 끈 놓지 마.']],hint:'동쪽 문으로 · 그늘 속으로'},
    {id:'lines',when:{map:'p2c6shade',x:[14,24]},scene:[]},
    {id:'shades',when:{map:'p2c6shade',x:[80,92]},scene:[
      ['miru','미루','(무너진 도시를 지나며) 저기… 배에서 만났던 카이 아저씨처럼 몸빛표 다섯 장을 못 갚은 사람들이 그늘이 되어 여기까지 흘러온 거예요…']]},
    {id:'arrive',when:{map:'p2c6shade',x:[162,168]},go:{map:'p2c6city',c:6,r:17},scene:[]},
    {id:'hill',when:{map:'p2c6city',x:[14,24]},fn:()=>{chs('p2c6').flags.scout=1;},scene:[
      ['serafin','세라핀','저 거대한 검은 언덕이 겹빚 본체야! 안에서 솔타르 사람들의 이름을 읽고 있어!']],hint:'돌벽 틈으로 지켜보자 (↑)'},
    {id:'turn',when:{map:'p2c6city',at:{c:30,r:17,label:'돌벽 틈'}},scene:[
      ['miru','미루','(그 순간 계약서를 만졌던 미루의 검지가 얼음처럼 시려지며 겹빚이 일행을 덮쳤다. 세온이 흩어질 위기에 처하자 미루가 마지막 남은 몸빛까지 전부 걸어 세온을 붙들었고, 브란은 검은 줄에 빛을 빨려 등급이 떨어졌다.)'],
      ['goram','고람','(미루와 브란을 양팔에 들쳐 업고 뛰며) 뒤돌아보지 마! 일단 솔타르로 빠져나가자!']],
      fn:()=>{const f=chs('p2c6').flags;f.chase=1;f.mx=46*TS;S.shake=6;},hint:'왼쪽으로 달려라! 검은 것에 닿으면 처음부터'},
    {id:'lost',when:{map:'p2c6city',x:[1,4],cond:()=>chs('p2c6').flags.chase},fn:()=>{chs('p2c6').flags.chase=0;},scene:[
      ['echo','에코','(낮게 읊조리며) …진 거야.']],finish:true}],
  finish:{xp:33000,coin:11000,items:[['hp3',5],['inkvial',8]],sub:'미루의 손등이 잿빛이 되었다. 브란의 장부문은 등잔급으로. "진 거야."',info:'다음: 아무도 빌리지 않은 빚'},
  post(dt){const st=chs('p2c6'),f=st.flags;if(M.id!=='p2c6city'||!f.chase||S.state!=='play')return;f.mx-=(P.x<30*TS?62:48)*dt;
    if(P.x+P.w>f.mx){S.flash=0.6;toast('검은 것에 닿았다… 돌벽 틈에서 다시',2.4);f.mx=46*TS;P.x=30*TS;P.y=18*TS-P.h;P.vx=0;}},
  hud(){const f=chs('p2c6').flags;if(M.id==='p2c6city'&&f.chase)otxt('← 달려라! 그늘을 지나 서쪽으로',480,64,15,'#ffffff','#000000','center','800');},
  things(cam){if(M.id!=='p2c6shade'&&M.id!=='p2c6city')return;
    g.fillStyle='rgba(230,230,240,0.35)';for(let c=0;c<M.cols;c+=3){const X=c*TS-cam.x;if(X<-2||X>W)continue;let r=M.rows-3;for(let rr=1;rr<M.rows;rr++)if(M.grid[rr][c]==='#'&&M.grid[rr-1][c]!=='#'){r=rr;break;}g.fillRect(Math.round(X),Math.round(r*TS-cam.y),1,TS*3);}
    for(let i=0;i<5;i++){const X=(h2(i,9)*W*1.4-cam.x*0.05)%W,Y=20+h2(i,8)*60;g.fillStyle='rgba(240,240,248,0.5)';g.fillRect(Math.round(X),Math.round(Y),10+h2(i,4)*14,6+h2(i,5)*8);}
    if(M.id==='p2c6shade'){for(let i=0;i<14;i++){const c=70+i*7,X=c*TS-cam.x;if(X<-10||X>W+10)continue;let r=21;for(let rr=1;rr<24;rr++)if(M.grid[rr][c]==='#'){r=rr;break;}g.fillStyle='rgba(200,200,210,0.16)';g.fillRect(Math.round(X),Math.round(r*TS-22-cam.y),8,22);g.fillRect(Math.round(X+1),Math.round(r*TS-28-cam.y),6,6);}}
    if(M.id==='p2c6city'){const st=chs('p2c6'),f=st.flags;const X0=(f.chase?f.mx:60*TS)-cam.x,br=1+Math.sin(S.time*0.8)*0.08,sz=f.chase?1.6:(st.b.turn?1.4:1);
      g.fillStyle='#000';g.beginPath();g.ellipse(Math.round(X0+(f.chase?40:0)),Math.round(18*TS-cam.y),Math.round(60*sz*br),Math.round(46*sz*br),0,Math.PI,0);g.fill();
      for(let i=0;i<24;i++){const a=S.time*0.4+i;g.fillStyle='rgba(220,220,230,0.55)';g.fillRect(Math.round(X0+(f.chase?40:0)+Math.cos(a)*40*sz),Math.round(18*TS-20-Math.abs(Math.sin(a*1.3))*30*sz-cam.y),3,1);}
      if(!f.chase&&!st.b.lost){g.strokeStyle='#000';g.lineWidth=2;g.beginPath();g.moveTo(Math.round(X0-50),Math.round(18*TS-3-cam.y));g.lineTo(-10,Math.round(18*TS-3-cam.y));g.stroke();g.lineWidth=1;}
      if(f.scout&&!st.b.turn){const S2=frames('serafin');draw(g,S2.idle0,56*TS-cam.x-CGX,18*TS-cam.y-CGY+1,true);}}},
  lights(cam){if(M.id==='p2c6dock')for(let i=0;i<8;i++)light((4+i*9)*TS-cam.x,14*TS-cam.y,50,'rgba(255,110,60,A)');}
});
