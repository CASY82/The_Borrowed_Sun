/* ===== 3부 5장 「뼈배 만」 (브란으로 진행) ===== */
RAMPS.ribwind={base:'moth',ramp:['#1a1e24','#9aa0a8','#f4f0e8']};
defMob('ribwind',{name:'갈비뼈 사이의 바람',lv:44,hp:6400,atk:214,xp:1750,coin:[340,500],vk:'ribwind',bw:22,bh:16,spd:104,fly:true,drops:[['inkvial',0.1],[G13.ring,0.012],[G13.hook,0.01],[G13.boots,0.012]]});
const SHIPS=[[16,1.0],[34,0.8],[52,1.2],[70,0.9],[90,1.1],[112,0.85],[132,1.0],[150,2.0],[172,0.6]];
addEntry('p3c4fire',{c:40,r:14,to:'p3c5tunnel',label:'먼저 온 사람들의 길 · 서쪽',hidden:()=>!durmaPassed()});
chapter({id:'p3c5',num:'3부 「공허」 · 5장',title:'뼈배 만',short:'3부 5장',prev:'p3c4',home:'p3c5bay',
  party:st=>[{id:'miru',sc:0.82,glow:'255,190,140'},{id:'ina',sc:0.88},{id:'lena'},{id:'goram',sc:1.25,stone:true}],
  maps:[
    {id:'p3c5tunnel',name:'먼저 온 사람들의 길',cols:120,rows:18,theme:'underfire',bright:0.08,safe:true,ceil:3,ground:15,start:{c:4,r:14},npcs:[{id:'ukron',c:110,r:14}],
      // 첫 진행은 우크론의 이동 연출을 유지한다. 완료 세이브는 개별 대화 기록이 없어도 통과한다.
      portals:[{c:4,r:14,to:'p3c4fire',label:'아래불 · 두르마의 방',hidden:()=>!chDone('p3c5')&&!bDone('p3c5','guide')},
        {c:116,r:14,to:'p3c5bay',label:'뼈배 만',hidden:()=>!chDone('p3c5')&&!bDone('p3c5','guide')}]},
    {id:'p3c5bay',name:'뼈배 만',cols:190,rows:22,theme:'eira_ice',bright:0.18,ground:19,start:{c:4,r:18},
      spawns:[[26,15,'ribwind'],[60,14,'ribwind'],[98,15,'ribwind'],[124,14,'ribwind'],[160,13,'ribwind']]}],
  beats:[
    {id:'start',when:{map:'p3c5tunnel'},card:true,fn:()=>{P.cur='bran';},scene:[
      ['lena','레나','(크론족은 일행을 위해 얼음 아래로 숨겨진 길을 열어 주었다. 서쪽으로 뻗은 오래된 갱도였다.)']]},
    {id:'guide',when:{map:'p3c5tunnel',talk:'ukron'},scene:[
      ['ukron','아래불 크론','우리는 여기까지다. 배가 정박한 곳은 어디까지나 배 주인의 땅이지.']],go:{map:'p3c5bay',c:4,r:18}},
    {id:'bay',when:{map:'p3c5bay'},scene:[
      ['lena','레나','(만 전체가 거울처럼 얼어붙어 있었다. 숫자를 세는 것이 서기의 본분이었지만, 레나는 차마 배의 숫자를 세지 않았다.)'],
      ['ina','이나','마치 노래하는 것 같아.']],hint:'가장 가까운 배의 갈비뼈 · '+KT.up},
    {id:'ledger',when:{map:'p3c5bay',at:{c:16,r:18,label:'기울어진 배의 갈비뼈'}},scene:[
      ['lena','레나','(단 한 획도 읽어 낼 수 없었다. 하지만 줄의 형태만큼은 한눈에 알아보았다. 평생을 마주하며 살아온 형태였다.) 장부야.'],
      ['lena','레나','배들이 하나같이 전부 장부야. 그리고 마지막 한 줄은 모든 배에서 글자가 똑같아. 여섯 번째 돌에 새겨져 있던 바로 그 문자야.']],hint:'만의 동쪽 · 이나가 부른다'},
    {id:'nox',when:{map:'p3c5bay',at:{c:132,r:18,label:'갈비뼈가 반쯤 부러진 배'}},scene:[
      ['ina','이나','읽을 수 있어. 이건 녹스 글자야. 우리 할머니의 할머니가 쓰던 말. \'우리는 해를 따라간다. 해가 돌아올 때까지.\' …우리 집안 이름도 있어.'],
      ['lena','레나','이나, 옆에 있는 것도 읽어 봐.'],
      ['ina','이나','\'빌린 자: 녹스. 빌려준 자: 란. 빌린 것: 해. 만기: 등이 꺼지는 날.\'']],hint:'그날 밤 · 고람의 불 옆에서'},
    {id:'fire',when:{map:'p3c5bay',at:{c:100,r:18,label:'뼈 조각 불'}},fn:()=>{chs('p3c5').flags.fire=1;},scene:[
      ['lena','레나','모두 여덟 척을 읽었어. 빌려준 자는 하나같이 \'란\'이야. 그런데 이 만에서 가장 큰 배, 그 배의 빌린 자는…… \'란\'이야. 빌려준 자는 누군가 칼로 긁어냈고.'],
      ['bran','브란','희년회와 똑같군.'],
      ['goram','고람','빚을 진 자들이 배를 타고 도망쳐 왔다면, 저 거대한 배에 타고 있던 사람들은…….'],
      ['seon','세온','저기예요. 저쪽에서 누군가 나를 부르고 있어요. 저기에 내 것이 있어요.']],hint:'만의 서쪽 끝 · 절벽 팔꿈치 아래의 가장 작은 배'},
    {id:'seventh',when:{map:'p3c5bay',at:{c:174,r:18,label:'가장 작은 배'}},fn:()=>{chs('p3c5').flags.gold=1;},scene:[
      ['lena','레나','아르타의 글자야. 앞쪽 이름은 전부 먹혀 버렸어. \'일. 이. 삼, 사, 오, 육.\' 그리고…… \'칠. 남는다.\''],
      ['miru','미루','일곱 사람이 이 배를 타고 녹스로 건너갔구나.'],
      ['seon','세온','여기예요. 내 것이 여기 있어요.'],
      ['lena','레나','(일곱 줄 아래, 그 이름 앞에는 빈자리가 없었다. \'세온.\' 그리고 번호 대신 전혀 다른 단어가 적혀 있었다. \'담보.\')']],finish:true}],
  finish:{xp:78000,coin:22000,items:[['hp3',6],['inkvial',10]],sub:'가장 작은 배에서 일곱 등지기의 번호가 나왔다. 그리고 한 줄 더. 세온. 담보.',info:'다음: 침묵의 관'},
  post(dt){const st=chs('p3c5');if(!st.done&&st.b.start&&(M.id==='p3c5tunnel'||M.id==='p3c5bay')&&P.cur!=='bran')P.cur='bran';},
  things(cam){if(M.id!=='p3c5bay')return;const gy=19*TS-cam.y;
    for(const [c,s] of SHIPS){const X=c*TS-cam.x;if(X<-200||X>W+200)continue;const n=c===172?7:6,w=60*s,h=70*s;g.strokeStyle=c===172?'#f8f4ec':'#d8d0c0';g.lineWidth=Math.max(2,3*s);
      for(let i=0;i<n;i++){const x=X-w/2+i*(w/(n-1));g.beginPath();g.moveTo(Math.round(x),Math.round(gy));g.quadraticCurveTo(Math.round(x-12*s),Math.round(gy-h*0.6),Math.round(x+6*s),Math.round(gy-h));g.stroke();}
      g.lineWidth=Math.max(2,4*s);g.beginPath();g.moveTo(Math.round(X-w/2-10),Math.round(gy-4));g.lineTo(Math.round(X+w/2+10),Math.round(gy-4));g.stroke();g.lineWidth=1;}
    const st=chs('p3c5');if(st.flags.gold||st.done){const X=172*TS-cam.x;for(let i=0;i<8;i++){g.fillStyle=`rgba(255,210,110,${0.5+0.3*Math.sin(S.time*2+i)})`;g.fillRect(Math.round(X+14),Math.round(gy-50+i*6),6,1);}}
    if(st.flags.fire||st.done){const X=100*TS-cam.x,f=Math.floor(S.time*8)%3;StoryArt.fire(X,gy);}
    g.fillStyle='rgba(200,220,240,0.35)';g.fillRect(Math.round(180*TS-cam.x),0,W,H);},
  lights(cam){if(M.id==='p3c5bay'){light(P.x+5-cam.x,P.y-6-cam.y,90,'rgba(255,210,150,A)');const st=chs('p3c5');if(st.flags.fire||st.done)light(100*TS-cam.x,18*TS-cam.y,110,'rgba(255,190,120,A)');if(st.flags.gold||st.done)light(173*TS-cam.x,16*TS-cam.y,80,'rgba(255,210,110,A)');}
    if(M.id==='p3c5tunnel')light(P.x+5-cam.x,P.y-cam.y,70,'rgba(255,120,60,A)');}
});
