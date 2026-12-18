/* ===== 1부 12장 「여덟 번째 조항」 — 1부 끝 ===== */
defTheme('eclhall',{sky:['#c8ccd6','#7a828e'],far:['#e8ecf2','#b8c0cc'],shape:'hills',tiles:{top:'#dfe4ea',topLt:'#f4f6fa',body:'#9aa2ae',bodyLt:'#aab2be',bodyDk:'#6a727e'},accent:'#1a1a22',part:{kind:'drift',col:'#ffffff',sp:0.12,size:2},lightCol:'rgba(255,240,210,A)'});
RAMPS.gyeopv={base:'norm',ramp:['#020203','#121218','#3a3a48']};
defMob('gyeop',Object.assign({},MOBS.inkn,{name:'겹빚',lv:34,hp:52000,atk:150,xp:9000,coin:[2000,3000],vk:'gyeopv',s:2.6,spd:44,charge:240,summon:'c9ink',drops:[['inkvial',1]]}));
addEntry('c11yard',{c:72,r:16,to:'c12hall',label:'열린 문',hidden:()=>!chDone('c11')});
chapter({id:'c12',num:'1부 「만기」 · 12장',title:'여덟 번째 조항',short:'12장',prev:'c11',home:'c11yard',
  party:st=>st.b.fade?[]:[{id:'miru',sc:0.82,glow:'255,190,140'},{id:'lena'},{id:'goram',sc:1.25,stone:true}].concat(st.b.gyeop?[]:[{id:'echo',sc:0.85}]),
  maps:[
    {id:'c12hall',name:'일식궁 · 장부의 방',cols:70,rows:20,theme:'eclhall',bright:0.75,safe:true,ground:17,props:[[4,'door'],[14,'pillar'],[56,'pillar']],start:{c:6,r:16},
      npcs:[{id:'serafin',c:29,r:16,before:'gyeop'},{id:'orban',c:20,r:16,after:'orban',before:'gyeop'},{id:'warden',c:10,r:16,after:'orban'},{id:'warden',c:13,r:16,after:'orban'}]}],
  beats:[
    {id:'start',when:{map:'c12hall'},card:true,scene:[],hint:'뒤에서 발소리가 들린다'},
    {id:'orban',when:{map:'c12hall',x:[16,26]},scene:[],hint:'아우르의 장부 앞으로 · ↑'},
    {id:'read',when:{map:'c12hall',at:{c:38,r:16,label:'아우르의 장부'}},scene:[
      ['orban','오르반','(추심관 여섯과 함께 들어오며) 늦지 않았군. 두 장부가 맞대어지면 담보인 저 아이를 바쳐 다음 천 년을 연장하겠다!'],
      ['seon','세온','(허공에 펼쳐진 원장 마지막 줄을 보고 멈춘다) 잠깐만요… 여기 제 글씨로 적혀 있어요! \'제8조. 담보가 스스로 서명하면, 이 약속은 다시 쓰일 수 있다.\''],
      ['aurg','아우르','그렇다! 천 년 전 일곱 등지기가 널 담보로 만들었을 때, 혹시 모를 미래를 위해 남겨 둔 유일한 문이다. 빚을 진 적이 없는 네 손으로만 다시 쓸 수 있어. 네가 원하는 세상을 적고 서명해라!'],
      ['seon','세온','(빈칸에 왼손을 대며) 빌린 것만 갚아요. 이자(덧빛)는 없애 주세요. 그리고… 녹스 사람들도 깨어나야 하니까, 해는 반년은 녹스에, 반년은 아르타에 머물게 해 주세요!'],
      ['seon','세온','(해가 완전히 가려지며 두 장부가 맞대어졌다. 세온의 새 계약이 새겨지는 순간, 오르반이 수백 년간 조작해 온 가짜 빚과 이자들이 주인을 잃고 한꺼번에 뭉쳐 거대한 검은 괴물로 폭주했다!)']],hint:'장부에 손바닥을 대자 · ↑'},
    {id:'sign',when:{map:'c12hall',at:{c:38,r:16,label:'손바닥을 대기'}},scene:[],fn:()=>{chs('c12').flags.mark=1;toast('세온의 손바닥에 작은 불꽃 무늬가 새겨졌다',3);}},
    {id:'gyeop',when:{map:'c12hall'},scene:[
      ['lena','레나','저건… 아무도 빌리지 않았는데 모두가 갚아야 하는 빚… 빚이 빚을 낳는 괴물, \'겹빚\'이야!']],
      boss:{mob:'gyeop',c:52,r:16},
      after:[
      ['seon','세온','(세라핀이 불길을 던지자 에코가 몸으로 막아 새 장부를 지켰다. 폭주한 겹빚은 오르반을 삼키고, 길목에 서 있던 세라핀을 구름 아래로 밀어 떨어뜨린 뒤 아르타를 향해 쏟아져 내렸다.)'],
      ['lena','레나','(손끝이 미끄러지며 울부짖는다) 언니—!!'],
      ['bran','브란','(아래를 살피며) 살아 있어! 아래쪽 사슬 고리에 걸렸어. 추심관들이 그쪽으로 가고 있으니 일단 진정해.']]},
    {id:'edge',when:{map:'c12hall',at:{c:66,r:16,label:'방의 가장자리'}},scene:[
      ['seon','세온','(찢어진 벽 너머로 해가 녹스의 회색 하늘로 천천히 멀어졌다. 그러자 세온의 몸도 안개처럼 옅어지기 시작했다.)'],
      ['miru','미루','세온! 손이 투명해지고 있어요! 왜 이래요?!']]},
    {id:'fade',when:{map:'c12hall'},scene:[
      ['aurg','아우르','이 아이는 이제 양쪽 장부에 모두 이름을 걸었다. 그래서 해가 있는 곳에 함께 있게 되지. 해가 떠나면 여기서는 옅어져 사라진다.'],
      ['bran','브란','(품에서 깨진 거울을 꺼내 세온의 손에 쥐여 주며) 하멜 어르신의 빚은 사실 다 못 갚았어. 그날 내가 거짓말했지. 나머지는 내가 들고 있을 테니, 꼭 돌아와서 찾아가라.'],
      ['seon','세온','(웃으며) 이자는 안 붙이실 거죠? …다녀올게요.'],
      ['seon','세온','(일식궁의 고리가 닫히며 세온이 흩어졌다. 차광력 1000년 동지, 해가 떠난 아르타에 역사상 첫 번째 \'긴 밤\'이 찾아왔다.)']],fn:()=>{P.cur='bran';MAPS.c12hall.bright=0.06;lvKey=-1;},finish:true}],
  finish:{xp:30000,coin:12000,items:[['inkvial',12]],sub:'제1부 「만기」 끝 — 아르타의 첫 번째 긴 밤이 시작되었다.',info:'세온의 손바닥에 불꽃 무늬'},
  post(dt){const st=chs('c12');if(M.id==='c12hall'&&st.b.fade)P.cur='bran';},
  things(cam){if(M.id!=='c12hall')return;const st=chs('c12');const X=38*TS+8-cam.x,Y=12*TS-cam.y+Math.sin(S.time*1.2)*2;
    for(let i=0;i<40;i++){const gx=(i*37)%(70*TS)-cam.x,gy=3*TS+((i*53)%(9*TS))-cam.y;g.fillStyle='rgba(30,30,40,0.18)';g.fillRect(Math.round(gx),Math.round(gy),3+(i%3),1);}
    if(!st.b.fade){g.fillStyle='#2a2a34';g.fillRect(Math.round(X-18),Math.round(Y-12),36,24);g.fillStyle='#f4ecd8';g.fillRect(Math.round(X-16),Math.round(Y-10),15,20);g.fillRect(Math.round(X+1),Math.round(Y-10),15,20);
      for(let i=0;i<6;i++){const t=(S.time*0.4+i/6)%1;g.fillStyle='rgba(40,30,30,0.7)';g.fillRect(Math.round(X-14+(i%2)*17),Math.round(Y-9+t*18),11,1);}
      if(st.b.sign){g.fillStyle='rgba(255,170,90,0.9)';g.fillRect(Math.round(X+6),Math.round(Y+4),5,5);}
      const n=st.b.gyeop?0:st.b.read?40:st.b.orban?22:12;for(let i=0;i<n;i++){const a=S.time*(0.6+(i%5)*0.1)+i*2.4,rr=26+(i%7)*4;g.fillStyle=i%2?'#ffb070':'#ff7a3a';g.fillRect(Math.round(X+Math.cos(a)*rr),Math.round(Y+Math.sin(a)*rr*0.5),2,2);}
      if(st.b.sign&&!st.b.gyeop){g.strokeStyle='rgba(200,230,255,0.6)';g.strokeRect(Math.round(X-18),Math.round(Y-48),36,24);for(let i=0;i<5;i++){const t=1-(S.time*0.4+i/5)%1;g.fillStyle='rgba(200,230,255,0.6)';g.fillRect(Math.round(X-15+(i%2)*16),Math.round(Y-46+t*20),12,1);}}}
    else{g.fillStyle='#2a2a34';g.fillRect(Math.round(X-18),17*TS-6-cam.y,36,6);g.fillStyle=`rgba(255,170,90,${0.5+0.3*Math.sin(S.time*2)})`;g.fillRect(Math.round(X-1),17*TS-8-cam.y,3,2);
      g.fillStyle='#8a9aa8';g.fillRect(Math.round(30*TS-cam.x),17*TS-3-cam.y,5,3);g.fillStyle='rgba(0,0,0,0.6)';g.fillRect(Math.round(32*TS-cam.x),17*TS-2-cam.y,12,2);}
    if(st.b.gyeop){g.fillStyle='#08080c';g.fillRect(Math.round(64*TS-cam.x),Math.round(6*TS-cam.y),26,11*TS);g.fillStyle='#d8dce4';g.fillRect(Math.round(64*TS+6-cam.x),Math.round(8*TS-cam.y),10,6*TS);}
    const sx=W*0.82,sy=36;g.fillStyle=st.b.gyeop?'rgba(255,255,255,0.0)':'#ff9a4a';if(!st.b.gyeop){g.beginPath();g.arc(sx,sy,10,0,7);g.fill();}g.fillStyle='#000';g.beginPath();g.arc(sx+(st.b.sign?0:6),sy,10,0,7);g.fill();
    if(st.b.gyeop&&!st.b.fade){g.strokeStyle='rgba(255,255,255,0.7)';g.beginPath();g.arc(sx,sy,12,0,7);g.stroke();}},
  lights(cam){if(M.id!=='c12hall')return;const st=chs('c12');light(38*TS+8-cam.x,(st.b.fade?17*TS-8:12*TS)-cam.y,st.b.fade?40:110,st.b.fade?'rgba(255,170,90,A)':'rgba(255,230,190,A)');}
});
