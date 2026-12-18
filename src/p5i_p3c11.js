/* ===== 3부 11장 「첫 세계」 (세온으로 진행) ===== */
const ALT=[[12,'하람','일번'],[22,'소리','이번'],[32,'다온','삼번'],[48,'누리','사번'],[58,'가람','오번'],[68,'별이','육번'],[78,'온새','칠번']];
addEntry('p3c10end',{c:76,r:16,to:'p3c11first',label:'돌길을 따라 · 섬의 한가운데로',hidden:()=>!chDone('p3c10')});
chapter({id:'p3c11',num:'3부 「공허」 · 11장',title:'첫 세계',short:'3부 11장',prev:'p3c10',home:'p3c11first',
  party:st=>[{id:'miru',sc:0.82,glow:'255,170,120'},{id:'ina',sc:0.88},{id:'goram',sc:1.25,stone:true}],
  maps:[{id:'p3c11first',name:'처음 · 해가 멈춘 섬',cols:92,rows:20,theme:'firstisle',bright:0.6,safe:true,ground:17,props:[[4,'ruin'],[86,'ruin']],start:{c:3,r:16}}],
  beats:[
    {id:'start',when:{map:'p3c11first'},card:true,fn:()=>{P.cur='seon';},scene:[],hint:'돌길에 새겨진 것 · ↑'},
    {id:'path',when:{map:'p3c11first',at:{c:8,r:16,label:'돌길의 무늬'}},scene:[
      ['miru','미루','바닥에 새겨진 이 무늬… 끝없이 이어지는 원이야! \'처음\'은 빚을 받으려고 해를 빌려준 게 아니었어. 그냥 돌며 건네주던 건데, 후대 세계들이 그걸 \'빌림\'과 \'빚\'으로 바꿔 버린 거야!']],hint:'빈 자리의 가장자리 · 에코가 멈춘다'},
    {id:'voice',when:{map:'p3c11first',at:{c:40,r:16,label:'빈 자리'}},scene:[
      ['echo','에코','(일곱 돌단에서 공허에 먹히기 직전의 마지막 소리를 들려주며) 일번 하람, 이번 소리, 삼번 다온, 사번 누리, 오번 가람, 육번 별이… 그리고 천 년 동안 마지막 등을 지켰던 일곱째, 온새.']],hint:'일곱 개의 단 · 왼쪽 첫 단부터'},
    ...ALT.map(([c,name,num],i)=>({id:'alt'+i,when:{map:'p3c11first',at:{c,r:16,label:num+'의 단'}},fn:()=>{chs('p3c11').flags['n'+i]=1;},scene:i===0?[
      ['miru','미루','(일곱 단의 첫 단에 새겨진 글. 한쪽으로만 가는 줄, 끝이 닫히지 않은 매듭. 처음 배우는 사람의 글씨처럼 거칠다. 미루가 읽는다.) 빌리는 자: 아르타의 일곱. 빌리는 것: 해의 사슬. 돌려드릴 것: 남은 모든 빛. 담보… 이름.'],
      ['miru','미루',['(이름이 있어야 할 자리가 비어 있다. 긁힌 것도, 썼다가 지운 것도 아니다. 그 자리만 아기 볼처럼 매끄럽다.)','그래서 번호로만 불렸구나. 아이를 걸고 빌리는 법을 배운 사람들이 자기 이름까지 걸었던 거야.']],
      ['seon','세온','그럼 그 사람들 이름은…'],
      ['miru','미루','먹혔어. 여기에.'],
      ['echo','에코','(이나의 품을 빠져나와 첫 단의 빈 자리에 몸을 붙인다. 오래 기다린 뒤, 단에 이름을 걸기 직전 스스로를 마지막으로 부르는 사람의 목소리.) '+name+'.'],
      ['miru','미루','(떨리는 손으로 수첩에 쓴다.) '+num+', '+name+'. (공허가 이미 삼킨 기억은 되돌릴 수 없어도, 어딘가에 남은 마지막 소리는 들을 수 있다. 이름은 가장 늦게 먹힌다.)']]
      :i===6?[
      ['echo','에코','(에코가 일곱째 단에서 가장 오래 머문다. 가장 엷다. 천 년 동안 얼음 굴에서 불을 지킨 사람, 칠번. 이름까지 다 써 버릴 듯이 오래. 그리고 끝내 아주 엷게.) 온새.'],
      ['miru','미루','(적는다. 온새, 칠번. 수첩을 덮어 가슴에 대고 누른다.) 찾았어. 일곱 다.'],
      ['miru','미루','(그런데 단의 매끄러운 자리는 여전히 매끄럽다. 이름이 돌아오지 않는다. 첫 단으로 돌아가, 돌 아래쪽에 아주 작게 새겨진 줄을 읽는다.) "걸린 것은 걸린 대로 돌아간다. 이름은 이름으로."'],
      ['miru','미루',['(장부를 아는 사람은 그 뜻을 안다. 모르는 척하고 싶다.)','걸린 이름을 찾아오려면 이름이 하나 들어가야 해. 아직 먹히지 않은, 살아 있는 이름이.']]]
      :[['echo','에코','(다음 단의 매끈한 자리. 아주 엷은 목소리.) '+name+'.'],['miru','미루','(하나도 빠뜨리지 않고 번호와 이름을 나란히 적는다. 이번에는 잃어버린 사람을 되찾으려고.) '+num+', '+name+'.']]})),
    {id:'name',when:{map:'p3c11first',at:{c:40,r:16,label:'해 바로 아래'}},fn:()=>{chs('p3c11').flags.give=1;S.flash=0.6;},scene:[
      ['miru','미루','일곱 등지기의 이름을 돌려받으려면… 아직 먹히지 않은, 살아 있는 이름 하나가 이 기둥 빈자리에 들어가야 한대.'],
      ['seon','세온','(미루를 따뜻하게 바라보며) 이름 하나죠? 그럼 제가 할게요. 나는 원래 갚으려고 태어난 게 아니라 건네려고 태어난 거니까요. 내 이름을 여기 두면 해가 다시 돌고, 일곱 분 이름도 돌아올 거예요.'],
      ['goram','고람','(세온이 기둥 빈자리에 자기 이름 두 글자 \'세온\'을 내려놓았다. 눈부신 빛의 기둥이 솟아오르며 해가 다시 움직이기 시작했다.)']],finish:true}],
  finish:{xp:110000,coin:30000,items:[['hp3',6],['inkvial',10]],sub:'하람. 소리. 다온. 누리. 가람. 별이. 온새. 그리고 — 세온은 자신의 이름을 내놓았다.',info:'다음: 돌아가는 장부 (마지막 장)'},
  post(dt){const st=chs('p3c11');if(!st.done&&st.b.start&&M.id==='p3c11first'&&P.cur!=='seon')P.cur='seon';},
  things(cam){if(M.id!=='p3c11first')return;const st=chs('p3c11'),gy=17*TS-cam.y;
    for(let i=0;i<10;i++){const X=(6+i*8)*TS-cam.x;g.strokeStyle='rgba(255,210,150,0.45)';g.beginPath();g.ellipse(Math.round(X),Math.round(gy+4),10,3,0,0,7);g.stroke();g.beginPath();g.moveTo(Math.round(X+10),Math.round(gy+4));g.lineTo(Math.round(X+8*TS-10),Math.round(gy+4));g.stroke();}
    const cx=40*TS-cam.x;g.strokeStyle='rgba(255,200,140,0.6)';g.beginPath();g.ellipse(Math.round(cx),Math.round(gy-2),60,8,0,0,7);g.stroke();
    ALT.forEach(([c],i)=>{const X=c*TS-cam.x;g.fillStyle='#5a4a3a';g.fillRect(Math.round(X-8),Math.round(gy-34),20,34);g.fillStyle='#7a6a58';g.fillRect(Math.round(X-10),Math.round(gy-36),24,4);if(st.flags['n'+i]||st.done){g.fillStyle='rgba(255,220,140,0.9)';g.fillRect(Math.round(X-2),Math.round(gy-26),8,2);}});
    g.fillStyle='#ffa060';g.beginPath();g.arc(Math.round(cx),Math.round(4*TS-cam.y),16,0,7);g.fill();
    if(st.flags.give||st.done){for(let i=0;i<30;i++){const t=(S.time*0.4+i/30)%1;g.fillStyle=`rgba(255,220,140,${1-t})`;g.fillRect(Math.round(cx+Math.sin(i*2.1)*20),Math.round(gy-10-t*(gy-4*TS+cam.y-10)),2,2);}}},
  lights(cam){if(M.id==='p3c11first'){light(40*TS-cam.x,4*TS-cam.y,260,'rgba(255,180,110,A)');light(P.x+5-cam.x,P.y-cam.y,70,'rgba(255,220,140,A)');}}
});
