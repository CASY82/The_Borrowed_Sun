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
    {id:'start',when:{map:'c12hall'},card:true,scene:[
      ['lena','레나','이름이야. 빛을 잃고 그늘이 된 사람들의 이름을 한 명씩 읽고 있어. 무려 오백 년 치를.'],
      ['lena','레나','언니! …때를 기다리는 거야. 두 장부가 맞대어지는 바로 그 순간, 모든 불을 한꺼번에 집어넣으려는 거야.']],hint:'뒤에서 발소리가 들린다'},
    {id:'orban',when:{map:'c12hall',x:[16,26]},scene:[
      ['orban','오르반','육십 년……. 육십 년 동안 저 책의 절반만 바라보며 살았구나. 멈추거라, 아가씨. 그 불이 대체 무엇을 태워 없애려는지 너는 모른다.'],
      ['serafin','세라핀','알아. 당신이 그토록 필사적으로 지키는 것.']],hint:'아우르의 장부 앞으로 · '+KT.up},
    {id:'read',when:{map:'c12hall',at:{c:38,r:16,label:'아우르의 장부'}},scene:[
      ['seon','세온','(빈칸 위로 글자가 떠올랐다. 다른 누구에게도 보이지 않는 글자였다. \'제8조. 담보가 스스로 서명하면, 이 약속은 다시 쓰일 수 있다.\')'],
      ['aurg','아우르','마침내 읽었구나. 서명하면 너는 더 이상 담보가 아니게 된다. 물건이 아니라 한 명의 인간으로서, 이름을 건 자가 되는 것이지.'],
      ['seon','세온','그래도 태양은 돌아가나요?'],
      ['aurg','아우르','그렇다. 하지만 새로 쓰인 약속 아래에서라면, 돌아간 태양을 너희에게 다시 빌려줄 수 있다. 너희가 감당하고 갚아 나갈 수 있는 방식으로.'],
      ['orban','오르반','담보는 서명할 자격이 없다. 저 아이는 장부원의 어떤 기록에도 인간으로 올라 있지 않다.'],
      ['seon','세온','하멜 할아버지가 등록해 주셨어요. 십팔 년 동안 아무도 안 본 등록서라고, 당신이 직접 말했잖아요. 적힌 것은 사라지지 않는다면서요.'],
      ['orban','오르반','…나는 육십 년 동안 등불을 지키며 살았다. 너 역시 등대지기의 아들이니 잘 알 테지. 꺼져 가는 불을 지키는 일이 얼마나 고된 것인지.'],
      ['seon','세온','하멜 할아버지는 등대에 자기 빛을 부었어요. 다른 사람을 태워 붓지는 않았어요.']],hint:'장부에 손바닥을 대자 · '+KT.up},
    {id:'sign',when:{map:'c12hall',at:{c:38,r:16,label:'손바닥을 대기'}},scene:[
      ['aurg','아우르','빚을 진 적 없는 깨끗한 손으로, 장부 위에 손바닥을 대거라. 그리고 네가 진정으로 바라는 것을 원해라. 루센의 그 밤에 그랬던 것처럼.'],
      ['seon','세온','(모두가 감당하고 갚을 수 있는 약속. 더 이상 그 누구도 빛을 빼앗겨 그늘이 되지 않아도 되는 세상. 세온은 온 마음을 다해 그것을 원했다.)'],
      ['lena','레나','보여……. 이제 보여.'],
      ['seon','세온','(바깥의 태양이 완전히 먹히고, 두 권의 장부가 정면으로 맞대어졌다. 끝내 짝을 찾지 못한 시커먼 줄들이 서로를 찾아 엉겨 붙기 시작했다.)']],fn:()=>{chs('c12').flags.mark=1;toast('세온의 손바닥에 작은 불꽃 무늬가 새겨졌다',3);}},
    {id:'gyeop',when:{map:'c12hall'},scene:[
      ['orban','오르반','안 된다! 그것은 장부원의 자산이다! 대서기 회의의 정식 의결로 적힌 기록이란 말이다! 당장 장부 안으로 돌아가!'],
      ['seon','세온','(검은 덩어리가 오르반의 몸을 천천히 감싸 안았다. 그리고 순식간에 두 배 크기로 부풀어 올랐다.)']],
      boss:{mob:'gyeop',c:52,r:16},
      after:[
      ['seon','세온','(세라핀이 두 팔을 힘껏 내뻗자 수천 개의 불똥이 날아갔다. 하지만 불꽃은 장부에 닿기 직전 멈춰 섰다. 에코였다. 작은 그림자가 온몸으로 장부를 감싸고 있었다.)'],
      ['seon','세온','(검은 덩어리가 벽을 찢고 뚫고 나가는 길목에 세라핀이 있었다. 레나가 몸을 날렸다. 두 자매의 손끝이 간신히 스쳤다. 그리고 허무하게 미끄러졌다.)'],
      ['lena','레나','아무도 빌린 적이 없는데, 결국 모두가 갚아야만 하는 것. 빚이 또 다른 빚을 낳고, 겹에 겹을 쌓아 올린 괴물……. 겹빚이야.'],
      ['bran','브란','살아 있다. 아래쪽 사슬 고리에 걸렸어. 아직 움직이고 있다.']]},
    {id:'edge',when:{map:'c12hall',at:{c:66,r:16,label:'방의 가장자리'}},scene:[
      ['seon','세온','(마침내 검은 원반이 비켜 지나갔다. 하지만 그 뒤에 태양은 없었다. 고리 안쪽에는 전혀 다른 하늘, 녹스의 하늘이 펼쳐져 있었다.)'],
      ['aurg','아우르','제자리로 돌아가는 것이다. 빌려 간 빛이 돌아가야만 잠든 이들을 깨울 수 있다.'],
      ['miru','미루','그럼 우리는 어떡하라고요! …세온? 세온, 손이…….']]},
    {id:'fade',when:{map:'c12hall'},scene:[
      ['aurg','아우르','이 아이는 이제 두 장부에 모두 이름이 적혔다. 그러니 태양이 있는 곳에 머물게 되지. 태양이 이곳에 없다면…… 이 아이 역시 이곳에 남을 수 없다.'],
      ['bran','브란','하멜 어르신의 빚은 사실 다 갚지 못했다. 다 갚았다고 했던 건 거짓말이었다. (깨진 거울을 쥐여 주며) 남은 빚은 내가 쥐고 있겠다. 그러니 반드시 돌아와서 이걸 되찾아 가거라.'],
      ['seon','세온','이자는 안 붙이실 거죠?'],
      ['bran','브란','이자는 없다. 이제부터는.'],
      ['seon','세온','다녀올게요.'],
      ['miru','미루','(미루의 두 손이 텅 빈 허공을 움켜쥐었다. 해가 저물어 찾아오는 저녁도, 내일 아침을 기약하는 밤도 아니었다. 아르타의 첫 번째 긴 밤이 그렇게 시작되었다.)']],fn:()=>{P.cur='bran';MAPS.c12hall.bright=0.06;lvKey=-1;},finish:true}],
  finish:{xp:30000,coin:12000,items:[['inkvial',12]],sub:'제1부 「만기」 끝 — 아르타의 첫 번째 긴 밤이 시작되었다.',info:'세온의 손바닥에 불꽃 무늬'},
  post(dt){const st=chs('c12');if(M.id==='c12hall'&&st.b.fade&&!st.done)P.cur='bran';},
  things(cam){if(M.id!=='c12hall')return;const st=chs('c12');const X=38*TS+8-cam.x,Y=12*TS-cam.y+Math.sin(S.time*1.2)*2;
    for(let i=0;i<40;i++){const gx=(i*37)%(70*TS)-cam.x,gy=3*TS+((i*53)%(9*TS))-cam.y;g.fillStyle='rgba(30,30,40,0.18)';g.fillRect(Math.round(gx),Math.round(gy),3+(i%3),1);}
    if(!st.b.fade){StoryArt.book(X,Y+13,40,28);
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
