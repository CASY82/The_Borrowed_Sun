/* ===== 2부 9장 「아래로 흐르는 빛」 — 그늘계 깊은 곳 (브란으로 진행) ===== */
addEntry('p2c8under',{c:146,r:15,to:'p2c9deep',label:'에코를 따라 · 아래로',hidden:()=>!chDone('p2c8')});
const C9S=[];for(let i=0;i<10;i++)C9S.push([i*20+1,8+i*2,i*20+20,33]);
chapter({id:'p2c9',num:'2부 「긴 밤」 · 9장',title:'아래로 흐르는 빛',short:'2부 9장',prev:'p2c8',home:'p2c9deep',
  party:st=>[{id:'miru',sc:0.82},{id:'lena'},{id:'serafin'},{id:'echo',sc:1.1}].concat(st.b.letters?[]:[{id:'goram',sc:1.25,stone:true}]),
  maps:[{id:'p2c9deep',name:'그늘계 · 아래로',cols:200,rows:36,theme:'underside',bright:0.9,safe:true,ground:34,solids:C9S,start:{c:3,r:7},extra:{noLamp:true}}],
  beats:[
    {id:'start',when:{map:'p2c9deep'},card:true,fn:()=>{P.cur='bran';},scene:[],hint:'에코를 따라 아래로'},
    {id:'tilt',when:{map:'p2c9deep',x:[24,34]},scene:[
      ['miru','미루','봐요! 세온이 마지막에 돌려준 금빛이… 가만히 있는 게 아니라 한쪽을 가리키고 있어요! 세온이 사라진 게 아니라 아래로 간 거예요!']]},
    {id:'letters',when:{map:'p2c9deep',x:[64,74]},scene:[
      ['goram','고람','나는 여기까지다. 누군가는 위에 돌아가서 솔타르를 버텨야 해. 에코, 위로 가는 구멍을 열어 줘. 난 먼저 올라간다.'],
      ['lena','레나','(땅의 뒤집힌 글자들을 읽으며) 여긴 모든 시대의 장부 뒷면이야… 그리고 저기, 검은 땅이 종이 끝처럼 딱 끊어져 있어!']],hint:'다섯이 남았다 · 아래로'},
    {id:'steps',when:{map:'p2c9deep',x:[120,130]},fn:()=>{chs('p2c9').flags.steps=1;},scene:[
      ['miru','미루','(절벽 끝에 남은 세온의 마지막 금빛 발자국을 보고) 이 아래에 세온이 있어요. 전 내려갈게요!']],hint:'발자국 옆으로 · 세면서'},
    {id:'empty',when:{map:'p2c9deep',x:[166,176]},scene:[],hint:'괘선이 끊어지는 곳까지'},
    {id:'edge',when:{map:'p2c9deep',at:{c:194,r:25,label:'장부의 가장자리'}},scene:[
      ['miru','미루','(미루와 일행은 그늘계의 끝 너머, 회색 하늘이 펼쳐진 미지의 세계로 몸을 던졌다.)']],finish:true}],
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
