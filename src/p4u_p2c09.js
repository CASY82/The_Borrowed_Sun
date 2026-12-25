/* ===== 2부 9장 「아래로 흐르는 빛」 — 그늘계 깊은 곳 (브란으로 진행) ===== */
addEntry('p2c8under',{c:146,r:15,to:'p2c9deep',label:'에코를 따라 · 아래로',hidden:()=>!chDone('p2c8')});
const C9S=[];for(let i=0;i<10;i++)C9S.push([i*20+1,8+i*2,i*20+20,33]);
chapter({id:'p2c9',num:'2부 「긴 밤」 · 9장',title:'아래로 흐르는 빛',short:'2부 9장',prev:'p2c8',home:'p2c9deep',
  party:st=>[{id:'miru',sc:0.82},{id:'lena'},{id:'serafin'},{id:'echo',sc:1.1}].concat(st.b.letters?[]:[{id:'goram',sc:1.25,stone:true}]),
  maps:[{id:'p2c9deep',name:'그늘계 · 아래로',cols:200,rows:36,theme:'underside',bright:0.9,safe:true,ground:34,solids:C9S,start:{c:3,r:7},extra:{noLamp:true}}],
  beats:[
    {id:'start',when:{map:'p2c9deep'},card:true,fn:()=>{P.cur='bran';},scene:[
      ['miru','미루','(손을 펼치면 그 빛이 거기 있었다. 아무도 세온의 이름을 입에 올리지 않았다. 새하얀 하늘 아래에는 낮도 밤도 존재하지 않았다.)']],hint:'에코를 따라 아래로'},
    {id:'tilt',when:{map:'p2c9deep',x:[24,34]},scene:[
      ['miru','미루','세라핀! 이것 좀 봐요. 빛이… 기울어 있어요.'],
      ['serafin','세라핀','같은 방향이야. 겹빚의 뿌리가 뻗어 가는 방향과 똑같아. 빚이 흐르는 길을 따라 빛도 똑같이 아래로 흘러가고 있어. 애초에 처음부터 같은 길이었던 거야.'],
      ['miru','미루','가요. 에코, 앞장서.']]},
    {id:'letters',when:{map:'p2c9deep',x:[64,74]},scene:[
      ['lena','레나','사람들의 이름이야. 이름과 날짜, 빛의 양. 우린 지금 도시 사엘의 바로 아래에 있어. …글자가 지워지고 있어.'],
      ['serafin','세라핀','위에서 거두고 있어. 사엘에서. 그 괴물은 여기까지는 못 내려와. 하지만 지상에선 장부에 적힌 무엇이든 읽어 내.'],
      ['goram','고람','나는 위로 올라가야겠다. 저 괴물은 손바닥에 표식이 없는 놈은 못 읽어 낸다. 내 손으로 사람들을 성 밖으로 끌어낼 거다. 나는 닫힌 성문을 부수는 법을 알지.'],
      ['bran','브란','나도 같이 올라가야 하나. 어둠 속 사람들은 불빛을 보고 따라오니까.'],
      ['miru','미루','가지 마세요. 저는 오늘 이미 소중한 한 사람을 잃었어요.'],
      ['goram','고람','(말없이 고개를 끄덕이고, 에코가 열어 준 하얀 틈새 너머로 올라갔다. 다섯이 남았다.)']],hint:'다섯이 남았다 · 아래로'},
    {id:'steps',when:{map:'p2c9deep',x:[120,130]},fn:()=>{chs('p2c9').flags.steps=1;},scene:[
      ['miru','미루','발자국이에요. 글자가 없는 작은 발자국. 세온이…… 세온이 여기서 걸었다고.'],
      ['serafin','세라핀','완전히 흩어진 게 아니야. 여기서 다시 모인 거야. 바닥에 떨어졌던 빛의 티끌들이 스스로 뭉쳐서, 제 발로 걸어간 거야.'],
      ['bran','브란','제 발로 걸어간 거라면, 제 발로 다시 돌아올 수도 있다.'],
      ['miru','미루','(미루는 첫 번째 발자국 바로 옆에 자신의 발을 나란히 놓았다.)']],hint:'발자국 옆으로 · 세면서'},
    {id:'empty',when:{map:'p2c9deep',x:[166,176]},scene:[
      ['lena','레나','(길가에 웅크리고 있던 녹틸들의 행렬이 뚝 끊겼다.) 여기가 끝이야? 녹틸이 사는 영역의 경계?'],
      ['echo','에코','(에코는 고개를 끄덕이지도, 젓지도 않았다. 뒤를 한 번 돌아보고는, 과감히 빈 칸을 향해 한 걸음 내디뎠다.)']],hint:'괘선이 끊어지는 곳까지'},
    {id:'edge',when:{map:'p2c9deep',at:{c:194,r:25,label:'장부의 가장자리'}},scene:[
      ['miru','미루','(진짜 끝이었다. 검은 땅이 거기서 완전히 끝나 있었다. 세온의 작은 발자국은 바로 그 끝자락까지 이어져 있었다.)'],
      ['lena','레나','이렌 밑이야. 너희에겐 안 들려? 저 아래서 들리는 물소리.'],
      ['echo','에코','이나.'],
      ['miru','미루','(모서리 너머에 있는 것은 하늘이었다. 하얗지도, 검지도 않은, 고요하고 아득한 잿빛 하늘이었다. 다섯은 그 아래로 몸을 던졌다.)']],finish:true}],
  finish:{xp:38000,coin:12500,items:[['hp3',5],['inkvial',8]],sub:'장부의 가장자리 너머, 아래에 있는 하늘은 잿빛이었다.',info:'다음: 녹스'},
  post(dt){const st=chs('p2c9');if(!st.done&&st.b.start&&M.id==='p2c9deep'&&P.cur!=='bran')P.cur='bran';if(M.id==='p2c9deep'&&S.state==='play')for(const k of ['claim','sk1','sk2','sk3','sk4','repay'])pressed[k]=false;},
  hud(){if(M.id!=='p2c9deep')return;const st=chs('p2c9');if(st.flags.steps&&!st.done){const n=Math.max(0,Math.min(1000,Math.round((P.x/TS-120)*13)));otxt('발자국 '+n,480,64,14,'#2a2a34','#f4f4f8','center','800');}},
  things(cam){if(M.id!=='p2c9deep')return;const st=chs('p2c9');
    g.strokeStyle='rgba(240,240,248,0.7)';for(let i=0;i<10;i++){const top=8+i*2;for(let c=i*20+1;c<=i*20+20;c+=5){const X=Math.round(c*TS-cam.x)+0.5;if(X<-2||X>W+2)continue;g.beginPath();g.moveTo(X,top*TS-cam.y);g.lineTo(X,top*TS+40-cam.y);g.stroke();}}
    const dens=c=>c<64?0:Math.min(1,(c-64)/90);for(let i=0;i<260;i++){const c=60+h2(i,3)*136,seg=Math.floor(c/20),top=8+Math.min(9,seg)*2,X=c*TS-cam.x;if(X<-4||X>W+4)continue;if(h2(i,5)>dens(c)*1.4)continue;g.fillStyle='rgba(250,250,255,0.8)';g.fillRect(Math.round(X),Math.round(top*TS+3+h2(i,6)*20-cam.y),2+(i%3),1);}
    if(st.b.steps||st.done){for(let c=120;c<195;c+=1.3){const seg=Math.floor(c/20),top=8+Math.min(9,seg)*2,X=c*TS-cam.x;if(X<-4||X>W+4)continue;g.fillStyle=`rgba(255,200,80,${0.35+0.4*((c-120)/75)})`;g.fillRect(Math.round(X),Math.round(top*TS+2-cam.y)+((Math.round(c/1.3))%2),3,2);}}
    for(let i=0;i<30;i++){const c=4+i*5.5;if(c>168)break;const seg=Math.floor(c/20),top=8+Math.min(9,seg)*2,X=c*TS-cam.x;if(X<-12||X>W+12)continue;g.fillStyle='#0a0a0e';g.beginPath();g.ellipse(Math.round(X),Math.round(top*TS-4-cam.y),6,4,0,Math.PI,0);g.fill();}
    const ex=196*TS-cam.x;if(ex<W){const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#000');gr.addColorStop(1,st.done?'#5a5a5e':'#141416');g.fillStyle=gr;g.fillRect(Math.round(ex),0,W,H);}}
});
