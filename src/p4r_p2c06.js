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
      ['miru','미루','(농원에서 돌아온 뒤로 매일 부두에 나가 있었다. 할머니를 찾아가지 않았다. 품 속의 두 장이 무거웠다. 종이는 가벼운데. 오른손 검지의 검은 자국은 두 째 마디까지 올라왔다.)'],
      ['miru','미루','(배는 열엿새 뒤에 왔다. 돛에 아무 무늬도 없는 루센의 고깃배. 다그가 키를 잡고 있다. 누구를 태우러 다시 온 것이다.)']],hint:'부두 끝으로 · 배에서 내리는 사람들'},
    {id:'dock',when:{map:'p2c6dock',x:[8,16]},scene:[
      ['goram','고람','(배가 상자처럼 흔들렸다. 부두에 발을 디디자 안도의 숨. 등의 화상은 하얗게 아물었다.) 고르딘에 편지가 왔다. 브란에게서. 네가 솔타르로 간다고. 크론족은 편지를 잘 받지 않는다. 그래서 왔다.'],
      ['bran','브란','(휘장 없는 회색 외투. 미루의 손등을, 살구빛 한 줄과 검지의 검은 두 마디를 본다. 아무 말도 하지 않는다. 그것이 그가 화낼 때의 모습이다.)'],
      ['serafin','세라핀','(두 손을 앞으로 묶인 채. 끈의 끝은 보르스가.) 인사는 일식궁에서 했지.'],
      ['lena','레나','(미루를 오래 끌어안는다. 놓아주며) 서류가 있지.'],
      ['miru','미루','어떻게 알았어요?'],
      ['serafin','세라핀','(묶인 왼손을 들어 보인다. 검지의 검은 자국. 세 마디.) 그것을 만졌구나. 언제?'],
      ['miru','미루','열엿새 전에요.'],
      ['serafin','세라핀','나는 반년 전이었어. 세 마디. 너는 열엿새에 두 마디. 네가 빠르구나. …나한테는 읽을 게 없어서. 너한테는 아직 있어.'],
      ['echo','에코','(횃불이 닿지 않는 그늘, 거의 보이지 않는 세온의 발치에서 처음으로 세라핀 쪽을 향해 머리를 기울인다.)']],hint:'문을 잠그고 · 창고 이층에서 계약서를 읽자 (↑)'},
    {id:'read',when:{map:'p2c6dock',at:{c:42,r:17,label:'창고 이층 · 등 하나'}},scene:[
      ['lena','레나','(세 번 읽는다. 첫 번째엔 얼굴이 아무것도 말하지 않고, 두 번째엔 손가락이 한 줄에서 멈추고, 세 번째엔 눈을 감는다.)'],
      ['lena','레나','이건 빛을 빌리는 약속이야. 빌리는 쪽은 반딧 상회. 오등 회의 첫째 등의 이름으로. 빌리는 것은 긴 밤 동안 솔타르를 밝힐 만큼의 빛. 제한 없이. 필요한 만큼.'],
      ['miru','미루','빌려주는 쪽은요?'],
      ['lena','레나','없어. 이름 칸이 비어 있어. 장부원의 규칙으로는 존재하지 않는 것과는 약속할 수 없어. 그런데 이건 약속이 됐어. 인장이 찍혔고, 빛이 왔으니까. (검은 원을 만지지 않고 본다.) 이게 그 사람의 서명이야.'],
      ['lena','레나','담보는 일체의 몸빛표. 솔타르 사람들이 손등에 찍은 살구꽃 하나하나가. 그리고 표를 쓴 사람들은 서로의 표를 연대보증한다. 일상 말로 하면 이름걸기야. 미루가 세온한테 하는 거. 솔타르의 모든 사람이 모든 사람한테 이름을 걸었어. 자기도 모르게. 표를 쓰는 순간.'],
      ['bran','브란','만기 없음. (추심관의 목소리.)'],
      ['lena','레나','끝나는 날이 없어. 갚는 날도 없고. 누군가 더는 못 갚게 되면, 그 표는 이름을 건 사람한테 넘어가. 그 사람도 못 갚으면 또 다음 사람한테. 그리고…'],
      ['miru','미루','검은 해안으로 간다. (그냥 가게 돼. 어느 날 사라져 있어. 카이의 목소리.)'],
      ['serafin','세라핀','(창가에서 동쪽을 보며) 주인 없는 빚이 주인을 찾았네. 아니, 빌려줄 사람을 찾았어. 갚을 사람이 없으니까 갚을 사람을 만드는 거야. 솔타르 전체를.'],
      ['miru','미루','할머니는 몰랐을 거예요. 이게 뭔지. 몰랐을 거예요. (아무도 대답하지 않는다.)'],
      ['serafin','세라핀','그걸 보러 가자. 검은 해안에 있어. 얼마나 커졌는지. 어디에 뿌리를 내렸는지. 난 보이지 않아. 가까이 갈 수 있어.'],
      ['bran','브란','(추심 사슬을 풀어 자기 손목에 한 번 감고, 다른 끝을 세라핀의 끈에 맨다.) 나도 간다. 나는 보인다. 알고 있다.']],hint:'동쪽 문으로 · 그늘 속으로'},
    {id:'lines',when:{map:'p2c6shade',x:[14,24]},scene:[
      ['miru','미루','(땅이 종이 같다. 밟으면 아주 조금 내려앉는. 내려다보면 일정한 간격의 가는 줄. 장부의 괘선처럼. 검은 땅 위에 하얀 줄.)'],
      ['lena','레나','그늘계야. 희년회의 오래된 기록에. 장부의 뒷면. 그런데 이건 뒤집힌 게 아니야. 아르타 위로 배어 나온 거야.'],
      ['serafin','세라핀','칠백사 년부터. 대소등. 개척 도시 세 곳이 한꺼번에 꺼졌지. 반딧 상회는 여기 장부를 닫고 지도에서 지웠어. 지운다고 없어지는 건 아니잖아. 적힌 것은 사라지지 않는다.']]},
    {id:'shades',when:{map:'p2c6shade',x:[80,92]},scene:[
      ['miru','미루','(밤하늘 여기저기 종이의 빈 여백 같은 하얀 구멍. 오래 보지 않는다. 세온은 걸어 둔 빛으로도 하루를 버티지 못한다. 아침에 한 번, 저녁에 한 번 건다. 세온은 말리지 않는다. 말릴 힘이 없어서가 아니다.)'],
      ['miru','미루','(길가에 사람의 모양. 빛이 그 모양을 통과해 뒤의 하얀 줄을 비춘다. 그늘이다. 모두 동쪽, 해안 쪽을 본다. 하나는 손바닥을 펴고 있다. 빛나지 않고 그냥 모양으로 남은 살구꽃 다섯 개.)'],
      ['goram','고람','(낮게) 다섯 장.']]},
    {id:'arrive',when:{map:'p2c6shade',x:[162,168]},go:{map:'p2c6city',c:6,r:17},scene:[
      ['miru','미루','(넷째 날 아침. 도시였던 것. 돌벽의 아랫도리만 남은, 모두 검고 모두 하얀 줄이 그어진. 누군가 글자를 쓰다 만 한 장의 장부 같은.)']]},
    {id:'hill',when:{map:'p2c6city',x:[14,24]},fn:()=>{chs('p2c6').flags.scout=1;},scene:[
      ['echo','에코','(멈춘다. 도시의 한가운데를 향해 머리를 돌린다.)'],
      ['miru','미루','(검은 언덕. 그런데 숨을 쉰다. 천천히 부풀었다가 가라앉는다. 거기서 가느다란 검은 줄 하나가 떼어져 나와 서쪽으로 뻗어 있다. 솔타르보다 조금 더 남쪽. 서부. 농원 쪽으로.)'],
      ['serafin','세라핀','(브란이 사슬과 끈을 푼다. 풀린 손목을 한 번 문지르고, 아무 말 없이 무너진 돌벽을 넘어 검은 도시 안으로 들어간다.)'],
      ['lena','레나','(고래 기름 등을 끄고 돌벽 뒤에서 기다린다. 언니가 언덕 앞에 선다. 아무 일도 일어나지 않는다. 언덕은 언니를 보지 않는다.) …이름을 읽고 있어. 언덕 안에 떠 있는 이름들. 하나씩.']],hint:'돌벽 틈으로 지켜보자 (↑)'},
    {id:'turn',when:{map:'p2c6city',at:{c:30,r:17,label:'돌벽 틈'}},scene:[
      ['miru','미루','(오른손 검지가 차가워진다. 처음으로 그것을 느낀다. 얼음을 대고 있는 것 같은. 그 차가움이 언덕 쪽으로 당긴다.)'],
      ['miru','미루','(언덕이 숨을 멈춘다. 돌아선다. 얼굴이 없는데도 자기를 보고 있다는 것을 안다. 검지를. 살구빛 한 줄을. 솔타르의 시장에서 생선 한 마리를 받으며 찍었던 살구꽃 자국 하나를. …아, 제가 표를 썼구나.)'],
      ['miru','미루','(언덕이 풀린다. 수천의 검은 줄. 일식궁에서 본 것보다 열 배는 크다. 서두를 필요가 없는 것처럼 돌벽을 향해 움직인다.)'],
      ['serafin','세라핀','(그것은 그녀를 물살이 돌을 지나듯 지나친다. 손바닥에서 불이 솟는다. 장부를 태우는 불. 검은 줄에 닿는다. 그리고 그냥 지나간다. 태울 것이 없다.)'],
      ['bran','브란','물러서!'],
      ['miru','미루','(실 같은 검은 줄 하나가 검지를 향해 뻗어 온다. 차가움이 손목으로 번진다. 남은 살구빛 한 줄이 끌려간다.)'],
      ['bran','브란','(그 줄을 맨손으로 잡는다. 등롱급 장부문이 어느 때보다 밝게 빛난다. 추심관이 여덟 번 사람에게 내렸던 그 손. 검은 줄이 그 손바닥을 알아본다. 빛이 줄을 따라 빨려 나간다. 등롱에서 등잔으로.)'],
      ['seon','세온','(미루의 손을 놓는다. 그가 있던 자리에 아주 잠깐, 작고 따뜻하고 흔들리지 않는 빛. 아침 바다 색. 그 빛이 브란의 손과 검은 줄 사이에 닿는다. 줄이 끊어진다. 검은 것 전체가 뜨거운 물건에 손을 댔다 떼는 아이처럼 움츠린다. 그리고 빛이 꺼진다.)'],
      ['miru','미루','세온! (손등의 마지막 살구빛을 그 빈 자리에 건다. 다. 반이 아니라. 따뜻한 것이 다시, 아주 엷게 잡힌다. 그리고 미루의 손등은 열여섯 해 동안 한 번도 그러지 않았던 것처럼, 잿빛이 된다.)'],
      ['miru','미루','(검은 것이 머뭇거린다. 읽을 것이 없어졌다. 미루는 이제 세라핀처럼 보이지 않는다. 그것은 브란을 향한다.)'],
      ['goram','고람','(미루를 한 팔에, 브란의 팔을 다른 손에.) 달려라! 뒤를 보지 마라!']],
      fn:()=>{const f=chs('p2c6').flags;f.chase=1;f.mx=46*TS;S.shake=6;},hint:'왼쪽으로 달려라! 검은 것에 닿으면 처음부터'},
    {id:'lost',when:{map:'p2c6city',x:[1,4],cond:()=>chs('p2c6').flags.chase},fn:()=>{chs('p2c6').flags.chase=0;},scene:[
      ['miru','미루','(하얀 괘선을 밟으며, 그늘들 사이를. 검은 것은 따라오지 않는다. 돌벽 앞에 멈춰 서서, 오래. 그리고 천천히 광장으로 돌아간다. 어차피 어디로 갈지 알고 있는 것처럼.)'],
      ['lena','레나','(그날 밤, 무너진 마을의 돌집. 브란의 손바닥을 고래 기름 등에 비춘다. 등롱급이었던 장부문이 등잔급으로 바뀌어 있다. 그리고 그 가장자리에, 검은 자국.)'],
      ['miru','미루','(구석에 앉아 잿빛 손을 무릎에 올려놓는다. 그 손 안에 아주 엷게 따뜻한 것이 잡혀 있다. 더 걸 것이 없다. 그래도 놓지 않는다.)'],
      ['echo','에코','(문가에서, 자기 말로) 진 거야.']],finish:true}],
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
