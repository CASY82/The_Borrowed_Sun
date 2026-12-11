/* ===== 이스터 에그 E01~E16 · 칭호 (기획서 9장) — 엔딩 소재는 엔딩 뒤에만, 두 글자의 실제 글자는 어디에도 쓰지 않는다 ===== */
function eg(){S.egg=S.egg||{};return S.egg;}
const TITLE_FX={'손등 친구':'광닢 +1%','덧빛은 없다':'빚 한도 +5','제때에':'광 회복 +3%','네 번째 보증인':'교대해 들어올 때 HP +3%','배급소 주인':'상점 가격 -3%','그늘과 함께':'','셈날':'','천 년의 장부':'','셈이 끝난 사람':''};
const _calc_eg=calc;calc=function(ch){const st=_calc_eg(ch);const t=S&&S.title;if(t==='손등 친구')st.coinMul*=1.01;if(t==='덧빛은 없다'&&ch.id==='bran')ch.limit+=5;if(t==='제때에')st.regen*=1.03;return st;};
const _buy_eg=buy;buy=function(id){if(S.title==='배급소 주인'){const it=ITEMS[id],p0=it.price;it.price=Math.round(p0*0.97);try{_buy_eg(id);}finally{it.price=p0;}return;}_buy_eg(id);};
/* 능력치 창: 칭호 한 줄 (기존 btn·txt) */
const _drawWin_eg=drawWin;drawWin=function(){_drawWin_eg();if(S.win!=='stat')return;const x=120,y=40,w=430,L=S.titles||[];if(!L.length)return;
  /* 능력치 창 오른쪽 위 (특수 능력치 칸과 겹치지 않게) */
  const bx=x+w-150,by=y+42,bw=136;rr(bx,by,bw,96,6,'#efe3c6','#c8b48a');
  txt('칭호',bx+8,by+16,11,'#7a6a50','left','800');txt((L.indexOf(S.title)+1)+' / '+L.length,bx+bw-8,by+16,10,'#9a8a6a','right','700');
  const special=S.title==='장부를 덮은 사람'&&typeof clearTitleImage==='function'&&clearTitleImage();
  if(special){u.imageSmoothingEnabled=true;u.drawImage(special,bx+bw-34,by+22,26,26);}
  txtFit(S.title||'없음',bx+8,by+36,bw-(special?44:16),13,'#6a4a10','900');
  if(S.title&&TITLE_FX[S.title])txtFit(TITLE_FX[S.title],bx+8,by+54,bw-16,10,'#3a6a8a','700');
  btn(bx+8,by+66,bw-16,22,'다음 칭호 ▸',()=>{const i=L.indexOf(S.title);S.title=i+1<L.length?L[i+1]:null;for(const id in C)calc(C[id]);});};
/* 마지막 대사 기억(E03) · 대화 카운터 */
const _talk_eg=talk;talk=function(npc,who,lines,choices,after){if(lines&&lines.length&&who)S.lastLine=String(lines[lines.length-1]);return _talk_eg(npc,who,lines,choices,after);};
const _npcTalk_eg=npcTalk;npcTalk=function(id){const E=eg();
  if(id==='nono'){E.nono=(E.lastTalk==='nono'?(E.nono||0):0)+1;E.lastTalk='nono';if(E.nono>=7&&!(S.titles||[]).includes('손등 친구')){talk('nono','노노',['또요? …좋아요. 손등.']);giveTitle('손등 친구');return;}}else E.lastTalk=id;
  if(id==='echo'&&cleared()&&M.id==='p3c12lusen'&&E.recall12&&!(S.titles||[]).includes('갖고만 있는')){talk('echo','에코',['(두 글자. 미루의 목소리로. 그리고 멈춘다. 더 틀지 않는다.)']);giveTitle('갖고만 있는');return;}
  if(id==='goram'&&M.id==='gordin'&&cleared()&&!A().eq.hat&&!E.hat){E.hat=1;talk('goram','고람',['(고람이 모자를 벗는다.)','아르타의 대장장이들은 그럴 때도 모자를 벗는다.']);const T=Math.max(5,Math.min(34,Math.floor((S.lv-10-55)/10)+15));const b=forgeHat(T);addItem('forge_hat',1);E.hatLv=b.reqLv;E.hatT=T;save();return;}
  if(id==='bart'&&S.coins===1000000&&!(S.titles||[]).includes('배급소 주인')){talk('bart','바르트',['백만 광닢이면 루센 배급소를 통째로 사겠네.']);giveTitle('배급소 주인');return;}
  if(id==='miru'&&M.id==='town'&&(S.visitDays||[]).length>=108&&!E.days108){E.days108=1;talk('miru','미루',['아흔에 열여덟을 더하면 백여덟.']);addItem('egg_ring2',1);save();return;}
  _npcTalk_eg(id);};
/* 화덕 모자: 받은 때의 단계(E.hatLv)로 정의 — 불러오기 뒤에도 가방·장비의 모자가 정의를 찾도록 미리 하나 두고 이어하기에서 맞춘다 */
function forgeHat(T){const b=ITEMS['hatt'+T]||ITEMS.hatt10;ITEMS.forge_hat={name:'화덕 모자',type:'equip',slot:'hat',who:'any',icon:'hat',color:['#ffd0a0','#c8642a','#4a1e0a'],stats:Object.assign({},b.stats,{int:(b.stats.int||0)+5}),price:0,reqLv:b.reqLv,desc:'고람이 한 번 만들어 준 모자'};return b;}
forgeHat(10);
ITEMS.egg_ring1={name:'원고 반지',type:'equip',slot:'ring',who:'any',icon:'ring',color:['#f4ecd8','#a8946a','#3a2e1a'],stats:{luk:10,int:10},price:0,reqLv:1,desc:'「빌린 태양 · 작가 미상」'};
ITEMS.egg_ring2={name:'살구빛 두 줄',type:'equip',slot:'ring',who:'any',icon:'ring',color:['#ffe0c8','#f0a070','#8a4a2a'],stats:{luk:18,hp:300},price:0,reqLv:1,desc:'두 줄이 이어져 있다'};
ITEMS.egg_ring3={name:'일곱 이름 반지',type:'equip',slot:'ring',who:'any',icon:'ring',color:['#fff4d8','#e0b860','#7a5a20'],stats:{str:7,dex:7,int:7,luk:7},price:0,reqLv:1,desc:'일곱 개의 이름'};
ITEMS.dongji={name:'동짓밤 등잔',type:'use',icon:'potion',color:['#fff0c0','#e8a040','#7a4a10'],heal:{L:60},price:0,desc:'광 60 (빚을 먼저 갚음)'};
/* 접속한 날 (E16) */
const _continue_eg=continueGame;continueGame=function(){_continue_eg();const hl=S.egg&&S.egg.hatLv;if(S.egg&&S.egg.hatT){forgeHat(S.egg.hatT);for(const id in C)calc(C[id]);}else if(hl){for(let T=5;T<=34;T++)if(ITEMS['hatt'+T]&&ITEMS['hatt'+T].reqLv===hl){forgeHat(T);for(const id in C)calc(C[id]);break;}}if(S.statsMigrated){delete S.statsMigrated;save();}const d=dayKey();S.visitDays=S.visitDays||[];if(!S.visitDays.includes(d))S.visitDays.push(d);
  const n=new Date(),mo=n.getMonth()+1,da=n.getDate();if(mo===3&&(da===20||da===21))later(1,()=>toast(cleared()?'그해 춘분, 해는 제날에 왔다. · 사냥터 EXP +20%':'춘분 · 사냥터 EXP +20%',4));if(mo===12&&(da===21||da===22))later(1,()=>toast('긴 밤이다. 등잔을 켜자.',4));};
const isEquinox=()=>{const n=new Date();return n.getMonth()===2&&(n.getDate()===20||n.getDate()===21);},isSolstice=()=>{const n=new Date();return n.getMonth()===11&&(n.getDate()===21||n.getDate()===22);};
const _gainXP_eg=gainXP;gainXP=function(n,wx,wy){if(S._hx&&M.field&&isEquinox())n=Math.round(n*1.2);return _gainXP_eg(n,wx,wy);};
/* 거둠 기록(E05·E07) · 동짓밤 등잔 */
const _harvest_eg=harvest;harvest=function(e,full){const was=e.gone,fb=!!(e.gb&&e.gb.field&&!e.gb.region);_harvest_eg(e,full);if(was||e.noReward)return;const E=eg();E.kills=(E.kills||0)+1;
  for(const [n,t,c] of [[1000,'셈날',100000],[10000,'천 년의 장부',1000000],[100000,'셈이 끝난 사람',10000000]])if(E.kills>=n&&!(S.titles||[]).includes(t)){giveTitle(t);S.coins+=c;}
  if(fb&&P.cur==='bran'&&E.debtFree&&!(S.titles||[]).includes('덧빛은 없다'))giveTitle('덧빛은 없다');if(M.field&&isSolstice()&&Math.random()<0.05)addItem('dongji',1);};
const _trySpend_eg=trySpend;trySpend=function(ch,c){const r=_trySpend_eg(ch,c);if(ch.id==='bran'&&ch.D>0)eg().debtFree=false;return r;};
const _loadMap_eg=loadMap;loadMap=function(id,from){_loadMap_eg(id,from);const E=eg();E.jumps=0;E.holdT=0;E.pil=0;};
REG_TICKS.push(dt=>{const E=eg();if(S.bossActive&&!E.bossWatch){E.bossWatch=1;E.debtFree=C.bran.D<=0;}if(!S.bossActive)E.bossWatch=0;if(C.bran.D>0)E.debtFree=false;
  if(M.id==='c11road'){if(pressed.jump&&P.onGround)E.jumps=(E.jumps||0)+1;if(P.hurtT>0)E.jumps=0;if(E.jumps>=77&&!E.e02){E.e02=1;S.coins+=7700;toast('(레나의 메모) 일흔일곱에서 그들은 이렌을 떠났다. · 광닢 +7,700',5);save();}}
  if(M.id==='tower'&&cleared()&&P.x<2.5*TS&&P.y<16*TS&&keys.up){E.holdT=(E.holdT||0)+dt;if(E.holdT>3){E.holdT=0;goMap('egg_lens');}}else if(M.id==='tower')E.holdT=0;});
/* E06 그늘과 함께 */
const _blackout_eg=blackout;blackout=function(ch,act){_blackout_eg(ch,act);const E=eg();E.outs=(E.outs||0)+1;if(E.outs>=10&&!(S.titles||[]).includes('그늘과 함께')){giveTitle('그늘과 함께');toast('…',2);}};
/* E03 렌즈 안쪽 */
RAMPS.egg_dust={base:'moth',ramp:['#4a4a4a','#c8c8c8','#ffffff']};defMob('egg_dust',{name:'렌즈 먼지',lv:1,hp:60,atk:1,xp:0,coin:[777,777],vk:'egg_dust',fly:true,spd:30,drops:[]});
buildMap({id:'egg_lens',name:'렌즈 안쪽',cols:30,rows:16,theme:'lusen_tower',bright:0.9,safe:false,ground:13,spawns:[[10,12,'egg_dust'],[16,12,'egg_dust'],[22,12,'egg_dust']],props:[[15,'crystal']],
  npcs:[{id:'echo',c:26,r:12}],portals:[{c:2,r:12,to:'tower',label:'등대로'}],start:{c:4,r:12}});MAPS.egg_lens.noRespawn=true;
const _npcTalk_eg2=npcTalk;npcTalk=function(id){if(id==='echo'&&M.id==='egg_lens'){talk('echo','에코',['(에코가 당신이 마지막으로 들은 말을 그대로 따라 한다.)',S.lastLine||'…']);return;}_npcTalk_eg2(id);};
/* E04 작가의 책상 */
buildMap({id:'egg_desk',name:'작가의 책상',cols:40,rows:16,theme:'origin',bright:0.8,safe:true,ground:13,props:Array.from({length:36},(_,i)=>[2+i,'shelf',i%2?9:13]).slice(0,36).filter((_,i)=>i%3===0).concat([[20,'lamp']]),
  npcs:[{id:'scribe',c:20,r:12}],portals:[{c:2,r:12,to:'hf_sealed',label:'봉인 서고로'}],start:{c:4,r:12}});
MAPS.hf_sealed.picks=(MAPS.hf_sealed.picks||[]).concat([{c:41,r:3,id:'desk',gone:()=>!cleared(),fn:()=>goMap('egg_desk')}]);
MAPS.egg_desk.picks=[{c:20,r:12,id:'ms',fn:()=>talk('','',['(책상 위 원고 표지) 「빌린 태양 · 작가 미상」'])}];
const _npcTalk_eg3=npcTalk;npcTalk=function(id){if(id==='scribe'&&M.id==='egg_desk'){deskQuiz(0,0);return;}_npcTalk_eg3(id);};
function deskQuiz(i,ok){const done=CHAPTERS.filter(c=>chDone(c.id));if(i>=3){if(ok===3&&!(S.titles||[]).includes('끝까지 읽은 사람')){talk('scribe','필경사',['다 맞혔군. 끝까지 읽었어.']);addItem('egg_ring1',1);giveTitle('끝까지 읽은 사람');}else talk('scribe','필경사',[ok===3?'또 왔군.':'다시 읽고 오게. ('+ok+'/3)']);return;}
  const c=done[Math.floor(Math.random()*done.length)];const wrong=done.filter(x=>x!==c).sort(()=>Math.random()-0.5).slice(0,2);const opts=[c].concat(wrong).sort(()=>Math.random()-0.5);
  talk('scribe','필경사',['('+(i+1)+'/3) '+c.num+'의 제목은?'],opts.map(o=>({label:o.title,fn:()=>later(0.05,()=>deskQuiz(i+1,ok+(o===c?1:0)))})));}
/* E08 일곱 기둥 · E10 새벽 · E13 네 번째 보증인 */
const SEVEN=['하람','소리','다온','누리','가람','별이','온새'];
MAPS.p3c12first.picks=(MAPS.p3c12first.picks||[]).concat(SEVEN.map((n,i)=>({c:16+i*8+(i>2?8:0),r:16,id:'pil'+i,gone:()=>!cleared()||!!eg().e08,fn:()=>{const E=eg();if((E.pil||0)===i){E.pil=i+1;toast(n,1.6);if(E.pil===7){E.e08=1;addItem('egg_ring3',1);toast('일곱 이름',3);save();}}else{E.pil=0;toast('(처음부터)',1.2);}}})));
MAPS.p3c12lusen.picks=(MAPS.p3c12lusen.picks||[]).concat([{c:56,r:8,id:'dawn',gone:()=>{const h=new Date().getHours();return !cleared()||(S.titles||[]).includes('제때에')||h<5||h>6||P.cur!=='seon';},fn:()=>{talk('miru','미루',['새벽.']);talk=talk;giveTitle('제때에');}}]);
MAPS.p3c12eira.picks=(MAPS.p3c12eira.picks||[]).concat([{c:64,r:16,id:'ledger4',gone:()=>!awDone('bran',3)||(S.titles||[]).includes('네 번째 보증인'),fn:()=>talk('','',['보증인의 이름 옆, 빈자리.'],[{label:'서명한다',fn:()=>giveTitle('네 번째 보증인')},{label:'아직',fn:()=>{}}])}]);
/* E09: 회상에서 3부 12장을 끝까지 */
const _playRecall_eg=playRecall;playRecall=function(ch){const r=_playRecall_eg(ch);if(ch.id==='p3c12'){const a=S.c4.afterCard;S.c4.afterCard=()=>{const _sc=scene;a&&a();eg().recall12=1;};}return r;};
for(const k of ['visitDays','lastLine'])if(!XKEYS.includes(k))XKEYS.push(k);
