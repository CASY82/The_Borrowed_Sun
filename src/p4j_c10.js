/* ===== 1부 10장 「등불을 끄면」 ===== */
defTheme('kron_old',{sky:['#06060a','#10100c'],far:['#0e0e10','#16140e'],shape:'cave',tiles:{top:'#3a3630',topLt:'#55504a',body:'#1e1c18',bodyLt:'#2a2620',bodyDk:'#0e0c0a'},accent:'#6a4a3a',part:{kind:'drift',col:'#c8d8d0',sp:0.1,size:1},lightCol:'rgba(255,150,90,A)'});
defTheme('deepsea',{sky:['#020814','#04101e'],far:['#06142a','#081a30'],shape:'waves',tiles:{top:'#c8b890',topLt:'#e8d8b0',body:'#3a3428',bodyLt:'#4a4234',bodyDk:'#1e1a14'},accent:'#8ad0ff',part:{kind:'drift',col:'#6ab0e0',sp:0.15,size:1},lightCol:'rgba(255,230,180,A)'});
defTheme('irene',{sky:['#020206','#06060c'],far:['#08080e','#0c0c14'],shape:'cave',tiles:{top:'#1a1a22',topLt:'#2a2a34',body:'#0e0e14',bodyLt:'#16161e',bodyDk:'#06060a'},accent:'#c8d0ff',lightCol:'rgba(200,210,255,A)'});
RAMPS.tbat={base:'bat',ramp:['#0e1a1a','#3a6a6a','#a8e0d8']};RAMPS.coldn={base:'norm',ramp:['#101014','#3a3a44','#8a8a98']};
RAMPS['npc:echo']={base:'mia',ramp:['#020204','#0a0a12','#16161e']};
const G7=gearSet(7,24,['옛길 갈고리','열석 굳은 사슬','크론 옛 투구','소금기 외투','모래 장화','메아리 반지'],['#a8c8c0','#5a8a80','#1e3a34']);
defMob('tbat',{name:'옛길 박쥐',lv:24,hp:1500,atk:100,xp:560,coin:[160,250],vk:'tbat',bw:22,bh:14,spd:95,fly:true,drops:[['inkvial',0.08],[G7.ring,0.01],[G7.boots,0.012],[G7.hook,0.008]]});
defMob('coldn',{name:'식은 열석 녹틸',lv:25,hp:2100,atk:108,xp:620,coin:[170,260],vk:'coldn',s:1.4,spd:40,drops:[['heatst',0.5],['inkvial',0.08],[G7.coat,0.012],[G7.hat,0.012],[G7.chain,0.008]]});
defLook('ina',{hs:'bob',hair:['#2a2a3a','#1a1a26','#0e0e16'],coat:['#6a7a9a','#4a5a7a','#2a3a52'],skin:['#e8dcd4','#c8b8ac','#8e7e74']});
Object.assign(NPCNAME,{echo:'에코',aur:'아우르'});RAMPS['npc:aur']=RAMPS['npc:echo'];
addEntry('c9canal',{c:116,r:18,to:'c10tun',label:'물 아래 구멍',hidden:()=>!chDone('c9')});
chapter({id:'c10',num:'1부 「만기」 · 10장',title:'등불을 끄면',short:'10장',prev:'c9',home:'inkgol',
  party:st=>[{id:'miru',sc:0.82,glow:'255,190,140'},{id:'lena'},{id:'goram',sc:1.25,stone:true},{id:'echo',sc:0.85}],
  maps:[
    {id:'c10tun',name:'크론족의 옛길',cols:130,rows:24,theme:'kron_old',bright:0.1,ceil:2,ground:21,solids:[[30,19,40,20],[70,18,82,20]],plats:[[10,26,16],[44,62,15],[86,104,15],[56,70,10]],climbs:[[14,16,20],[50,15,20,'H'],[92,15,20],[60,10,14]],
      props:[[8,'rock'],[24,'crystal'],[48,'rock'],[66,'crystal'],[96,'rock'],[112,'crystal']],start:{c:4,r:20},
      spawns:[[20,20,'coldn'],[36,17,'tbat'],[54,14,'coldn'],[64,9,'tbat'],[78,17,'coldn'],[94,14,'tbat'],[100,20,'coldn'],[116,20,'tbat']]},
    {id:'c10sea',name:'속바다 밑바닥',cols:110,rows:20,theme:'deepsea',bright:0.02,ground:17,solids:[[30,16,34,16],[64,16,70,16]],start:{c:4,r:16},extra:{bigLamp:true}},
    {id:'c10irene',name:'이렌',cols:90,rows:22,theme:'irene',bright:0.07,safe:true,ground:19,plats:[[20,36,14],[54,70,14]],climbs:[[22,14,18,'H'],[68,14,18,'H']],props:[[12,'ruin'],[30,'ruin'],[46,'pillar'],[60,'ruin'],[80,'ruin']],start:{c:4,r:18},extra:{noLamp:true}}],
  beats:[
    {id:'start',when:{map:'c10tun'},card:true,scene:[
      ['seon','세온','(구멍은 사람 하나가 겨우 지날 만했다. 먹물이 세온의 몸 둘레로 물러나 몸 하나만 한 빈자리가 생긴다. 미루, 레나, 브란, 고람이 손을 잡고 한 줄로 물밑을 긴다.)'],
      ['goram','고람','(세라핀의 불에 등이 붉게 벗겨졌는데도 아무렇지 않은 얼굴로 벽의 돌을 쓸어 본다.) 열석이야. 크론족의 길이지. 해를 빌리기 전보다 오래된 길이야. 해가 없던 시절, 크론족은 열석을 따라 땅 밑을 걸었다고 들었어.'],
      ['lena','레나','(해가 보이지 않는 땅속에서는 등잔 기름이 줄어드는 것으로 날을 센다. 레나가 보전 장부 마지막 장 구석에 손톱으로 금을 긋는다. 여든셋. 천 번째 셈날, 만기까지 남은 날이다.)']],hint:'작은 녹틸을 따라 옛길을 내려가자'},
    {id:'name',when:{map:'c10tun',x:[60,80]},scene:[
      ['miru','미루','이름 있어요? 전 미루예요. 살구등의 미루. (반딧족의 인사대로 녹틸에게 손등을 내민다.) 당신 이름은요?'],
      ['echo','작은 녹틸','당신 이름은요?'],['miru','미루','제 말을 따라 하는 거예요?'],['echo','작은 녹틸','제 말을 따라 하는 거예요?'],
      ['miru','미루','그럼 에코라고 부를게요. 반딧족 말로 메아리라는 뜻이에요. 괜찮아요?'],
      ['echo','에코','(녹틸이 한동안 움직이지 않는다. 그러다 처음으로, 남의 말을 되돌려 주지 않고 새 말을 한다.) 에코.']]},
    {id:'wall',when:{map:'c10tun',x:[118,128]},scene:[
      ['seon','세온','(남은 날이 일흔일곱이 되던 날, 통로가 끝났다. 길 끝은 물이었다. 물이 벽처럼 서 있다. 속바다의 밑바닥이다. 그 물벽 너머에서 종소리가 한 번 울렸다.)'],
      ['echo','에코','등불을 끄면.'],
      ['lena','레나','(레나가 등잔을 물에 대자, 불꽃이 물 쪽으로 기울더니 떨어져 나간다.) 봤지? 끌어당겨. 빌린 빛을 끌어당기는 거야. 빚은 아래로 흐르고, 이렌은 이 세상에서 가장 낮은 곳이니까. 빌린 빛을 켜 들고 들어가면, 들고 간 사람까지 끌려 들어가.'],
      ['bran','브란','(주먹을 꽉 쥔다. 빛이 손가락 사이로 새어 나오지 않을 때까지.) 몸빛은 끌 수 없어.'],
      ['seon','세온','제가 할게요.'],['bran','브란','저 물 한가운데서 네 빛이 꺼지면 다섯이 다 죽어.'],['seon','세온','알아요. 그래도 아저씨도 갈 거잖아요.'],
      ['seon','세온','(레나가 등잔을 끈다. 완전한 어둠. 세온이 손을 편다. 손바닥 위에 반딧불만 한 빛이 떠 있다. 빌린 빛이 아니다. 아침 바다에 처음 떨어지는 햇빛 같은 색. 물벽이 그 빛 앞에서 한 걸음 물러난다.)']],
      go:{map:'c10sea',c:4,r:16},cur:'seon',hint:'세온의 빛으로 바다를 밀어내며 걷자 · 광이 다 닳으면 처음부터 · 멈추지 말고'},
    {id:'sea',when:{map:'c10sea',x:[100,109]},scene:[
      ['seon','세온',['\'불은 힘으로 지키는 게 아니라 잊지 않는 걸로 지키는 거다.\' …할아버지가 그랬지. / (종소리가 가까워진다. 어둠 너머로 깨진 둥근 지붕이 보인다. 오래된 돌과 유리로 된 돔이다.)']]],go:{map:'c10irene',c:4,r:18}},
    {id:'sleep',when:{map:'c10irene',x:[14,40]},scene:[
      ['seon','세온','(세온이 빛을 거두자 다리가 풀린다. 그런데 어둡지 않다. 돔 바닥 전체에, 눈을 감아야 보일 것 같은 작은 별빛들이 깔려 있다. 등불을 꺼야만 보이는 빛이다.)'],
      ['miru','미루','(미루가 검은 산호에 안긴 채 웅크린 사람 앞에 주저앉아 입을 막는다.) 살아 있어요. 저 사람, 살아 있어요.'],
      ['lena','레나','잠들어 있는 거야. …전부.']],hint:'돔의 서 있는 벽에 새겨진 글자 앞에서 ↑'},
    {id:'list',when:{map:'c10irene',at:{c:46,r:18,label:'벽의 글자'}},scene:[
      ['lena','레나',['이건 여기 글자가 아니야. 희년회에 이런 글자가 적힌 종이가 한 장 있었어. 이건 이름이야. 목록. 맨 위에… \'해를 따라온 자들\'. 이 사람들은 녹스에서 왔어. 해가 이쪽으로 옮겨 올 때.']],
      ['bran','브란','죽지 않았어.'],['lena','레나','잠들었어. 오백 년 동안. 그리고 우리는 그걸 \'이렌처럼 된다\'고 불렀어.']],hint:'에코가 서 있는 돌더미 앞에서 ↑'},
    {id:'ina',when:{map:'c10irene',at:{c:76,r:18,label:'돌더미'}},scene:[
      ['seon','세온','(검은 산호 품에 열두 살쯤 된 여자아이가 잠들어 있다. 그 아이에게는 그림자가 없다. 머리맡에는 에코가 서 있다. 아이와 똑같은 모양으로.)'],
      ['lena','레나','이나.'],
      ['echo','에코','(에코가 아이 밑, 그림자가 있어야 할 자리로 스며들려다 밀려난다. 한 번, 두 번, 세 번. 그리고 아주 작게 말한다.) 주인님.'],
      ['seon','세온','(종이 바로 위에서 울린다. 산호 그늘 사이사이에서 수천의 녹틸이 일어선다. 하나도 빠짐없이 세온 쪽을 향해. 그런데 다가오지는 않는다.)'],
      ['aur','아우르',['(수천의 녹틸이 동시에 얼굴 없는 머리를 열고, 하나의 늙은 목소리로 말한다.) 맡긴 것이… 걸어서 왔구나. / 네가 아는 말로는… 빌려준 자. 내 말로는… 기다리는 자. 아우르. / 나는 거기 갈 수 없다. 해를 내주었으니까. 너희가 갚지 못한 것이 모양을 얻으면, 그 모양은 나에게 이어진다. 빚은… 빌려준 자에게로 흐르니까.']],
      ['miru','미루','그래서 녹틸을 보내 거둔 거예요?'],
      ['aur','아우르','내가 보낸 것이 아니다. 너희가 만든 것이다. 이 아이들을 깨우려면… 빛이 돌아와야 한다.'],
      ['seon','세온','그럼 만기에… 빛을 다 돌려받으면요? 덧빛까지 다.'],
      ['aur','아우르',['덧빛. 나는 그것을… 묻지 않겠다고 했다. 처음에, 일곱이 왔을 때. 천 년 뒤, 빌려 간 해의 빛만이라도 돌려다오. 그러면 덧붙일 것은 묻지 않겠다. 일곱은 그 말을 들었다. 그리고 적었다.']],
      ['lena','레나','없어. 그 문장은 없어. 희년회가 모은 판본이 열다섯이야. …(벽을 다시 더듬는다.) 여기 있어. 빌려 간 것만… 덧붙이지 않고… 오백 년 동안 여기 있었어.'],
      ['bran','브란',['780년. 그들은 덧빛까지 갚아야 한다고 믿었어. 그래서 잉크로 틈을 메웠고, 그래서 사람을 그늘로 보냈어. 그런데 처음부터 그럴 필요가 없었던 거야. 누군가 그 한 줄을 지웠고… 그 잉크 값으로 아버지가 죽었다.']],
      ['seon','세온','저는 뭐예요? 담보물 제1호. 누가 누구한테 무엇을 맡긴 거예요?'],
      ['aur','아우르',['그것은… 여덟 번째 조항에 있다. 너희 장부에는 없을 것이다. 내 장부에는 있다. 하늘에. 너희가 일식궁이라 부르는 곳에. 만기의 날, 그곳에서 두 장부가 맞대어진다. …누군가… 올라온다. 내 장부로. 불을 들고.']],
      ['seon','세온','(에코가 세온의 이마에 머리를 댄다. 눈앞에 다른 장면이 보인다. 북쪽 바다의 밤. 하늘에 걸린 검은 고리, 일식궁. 거기서 늘어진 사슬을 오르는 뒷모습. 왼손에 천을 감았다. 등에 진 장부의 가장자리가 숯불처럼 붉게 타고 있다. 세라핀이다.)'],
      ['lena','레나','불씨 장부. 희년회가 오백 년 동안 적어 온 장부야. 소등된 사람들의 이름. 그 장부의 불은 장부를 태워. 원장실의 정본은 못 태웠어. 그러니까 그 대신…'],
      ['aur','아우르','두 장부 중 하나가 타면…… 약속도 함께 탄다.']],finish:true}],
  finish:{xp:13000,coin:4500,items:[['inkvial',8]],sub:'먼 북쪽 하늘에서, 불씨 장부를 진 세라핀은 일식궁을 향해 한 칸 더 올랐다.',info:'에코가 동행한다'},
  post(dt){const st=chs('c10');if(M.id==='c10sea'&&S.state==='play'&&!st.b.sea){P.cur='seon';pressed.tag=false;const ch=C.seon;ch.L=Math.max(0,ch.L-2.4*dt);if(ch.D>0)ch.D=Math.max(0,ch.D-ch.D);
      for(const k of ['claim','sk1','sk2','sk3','sk4'])pressed[k]=false;if(ch.L<=0){S.flash=0.6;toast('빛이 꺼졌다… 물의 벽 앞으로 돌아왔다',2.6);ch.L=60;P.x=4*TS;P.y=17*TS-P.h;}}
    if(M.id==='c10sea'&&S.state==='play')C.seon.out=0;},
  things(cam){if(M.id==='c10sea'){const X=P.x+P.w/2-cam.x,Y=P.y+P.h/2-cam.y,r=26+C.seon.L*0.9;g.strokeStyle='rgba(140,210,255,0.55)';g.lineWidth=2;g.beginPath();g.arc(Math.round(X),Math.round(Y),r,0,7);g.stroke();g.lineWidth=1;
      for(let i=0;i<8;i++){const t=(S.time*0.3+i*0.13)%1;g.fillStyle='rgba(150,210,255,0.6)';g.fillRect(Math.round(X+Math.cos(i)*r*0.8),Math.round(Y+r-t*r*2),1,2);}
      const ex=P.x+P.face*90-cam.x;const E=frames('echo');g.globalAlpha=0.8;draw(g,E.idle0,ex-CGX,Y-20,P.face<0);g.globalAlpha=1;}
    if(M.id==='c10irene'){for(let i=0;i<120;i++){const c=2+h2(i,1)*86,X=c*TS-cam.x,gr=19*TS;const Y=(h2(i,3)<0.25&&c>20&&c<36?14*TS:h2(i,3)<0.45&&c>54&&c<70?14*TS:gr)-cam.y;const a=0.35+0.25*Math.sin(S.time*0.8+i);
      g.fillStyle='#16161e';g.fillRect(Math.round(X-6),Math.round(Y-6),12,6);g.fillStyle=`rgba(200,210,255,${a})`;g.fillRect(Math.round(X-2),Math.round(Y-5),4,3);}
      const X=76*TS-cam.x,Y=19*TS-cam.y;g.fillStyle='#1e1e26';g.fillRect(X-14,Y-10,28,10);g.fillStyle='rgba(220,230,255,0.7)';g.fillRect(X-4,Y-8,8,4);
      if(chs('c10').b.list){const E=frames('echo');draw(g,E.idle0,X+8-CGX,Y-CGY+1,true);}}},
  lights(cam){if(M.id==='c10irene'){for(let i=0;i<120;i+=3){const c=2+h2(i,1)*86;light(c*TS-cam.x,19*TS-6-cam.y,20,'rgba(190,200,255,A)');}}}
});
