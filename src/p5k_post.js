/* ===== 엔딩 크레딧 · 회상 (엔딩 후) ===== */
const CREDITS=[
 ['t','빌린 태양'],['s','The Borrowed Sun'],['g'],
 ['h','1부 「만기」'],['l','루센의 등대가 꺼진 겨울, 바람에 떠밀려 온 작은 빛'],['g'],
 ['h','2부 「긴 밤」'],['l','해가 오지 않는 밤, 빌린 자와 빌려준 자'],['g'],
 ['h','3부 「공허」'],['l','처음의 세계, 돌아가며 쓰는 해'],['g'],
 ['h','등장'],['l','세온 · 새벽'],['l','미루'],['l','브란 · 레나'],['l','고람'],['l','이나 · 에코'],['l','꽃담'],['g'],
 ['h','처음의 일곱'],['l','하람 · 소리 · 다온 · 누리 · 가람 · 별이 · 온새'],['g'],
 ['h','보증인'],['l','브란 · 레나 · 꽃담'],['l','그리고 이 장부를 끝까지 읽은 당신'],['g'],['g'],
 ['t','또 와.'],['g'],['s','Enter · 계속 탐험']];
function startCredits(){S.state='credits';S.credT=0;S.brightT=1;}
function recallList(){return CHAPTERS.filter(c=>chDone(c.id));}
function openRecall(){if(!S.gameClear&&!chDone('p3c12')){toast('회상은 이야기를 끝까지 본 뒤에 열립니다',2.4);return;}const L=recallList();if(!L.length)return;S.rc={sel:S.rc?S.rc.sel:0};S.state='recall';}
function playRecall(ch){const list=[];for(const b of ch.beats){if(b.scene)list.push(...b.scene);if(b.after)list.push(...b.after);}
  S.c4.card={t1:'회상 · '+ch.num,t2:ch.title};S.c4.cardT=0;S.state='chcard';
  S.c4.afterCard=()=>{if(list.length)scene(list,()=>{toast('회상 끝 · '+KT.winRecall+'으로 다른 장 보기',2.6);});};}
function postStep(dt){
  if(S.state==='credits'){S.credT+=dt;if(S.credT>3&&pressed.ok||pressed.esc){S.state='play';S.gameClear=true;save();toast('엔딩 이후 · '+KT.winRecall+' 키로 「회상」을 열어 지난 장을 다시 볼 수 있습니다',4.5);}return;}
  if(S.state==='recall'){const L=recallList(),R=S.rc;if(pressed.up)R.sel=(R.sel+L.length-1)%L.length;if(pressed.down)R.sel=(R.sel+1)%L.length;
    if(pressed.left)R.sel=Math.max(0,R.sel-8);if(pressed.right)R.sel=Math.min(L.length-1,R.sel+8);
    if(pressed.esc||pressed.winRecall){S.state='play';return;}if(pressed.ok)playRecall(L[R.sel]);}}
function drawPost(){
  if(S.state==='credits'){u.fillStyle='rgba(4,4,10,0.94)';u.fillRect(0,0,UW,UH);let y=UH+20-S.credT*38;const endY=CREDITS.length*34;if(y<UH*0.35-endY+34)y=UH*0.35-endY+34;
    for(const [k,t] of CREDITS){if(y>-40&&y<UH+40){if(k==='t')otxt(t,UW/2,y,40,'#fff0d0','#3a1a10','center','900');else if(k==='s')txt(t,UW/2,y,15,'#c8b48a','center','700');else if(k==='h')txt(t,UW/2,y,18,'#ffcf8a','center','900');else if(k==='l')txt(t,UW/2,y,15,'#e8e4dc','center','600');}y+=k==='g'?22:34;}
    const sx=UW*0.5,sy=UH*0.12;u.fillStyle='rgba(255,190,120,0.9)';u.beginPath();u.arc(sx+Math.cos(S.time*0.5)*30,sy+Math.sin(S.time*0.5)*6,10,0,7);u.fill();return;}
  if(S.state==='recall'){const L=recallList(),R=S.rc;u.fillStyle='rgba(6,6,12,0.86)';u.fillRect(0,0,UW,UH);
    otxt('회상 · 레나의 수첩',UW/2,48,26,'#fff0d0','#3a1a10','center','900');txt(KT.up+KT.down+' 선택 · '+KT.left+KT.right+' 8칸 이동 · Enter 다시 보기 · Esc 닫기',UW/2,74,12,'#c8b48a','center','700');
    const per=12,top=Math.max(0,Math.min(R.sel-5,L.length-per));
    for(let i=0;i<per&&top+i<L.length;i++){const c=L[top+i],y=100+i*34,on=top+i===R.sel;rr(UW/2-240,y,480,28,6,on?'rgba(255,200,120,0.25)':'rgba(255,255,255,0.05)',on?'#ffcf8a':'rgba(255,255,255,0.12)');
      txt(c.num,UW/2-226,y+19,12,'#c8b48a','left','700');txt(c.title,UW/2+226,y+19,15,on?'#fff0d0':'#e8e4dc','right','800');}
    txt((R.sel+1)+' / '+L.length,UW/2,UH-24,12,'#8a8478','center','700');}}
const _drawCh4HUD_post=drawCh4HUD;drawCh4HUD=function(){_drawCh4HUD_post();drawPost();};
const _finishCh_post=finishChapter;finishChapter=function(ch){_finishCh_post(ch);if(ch.id==='p3c12'&&S.chEnd){S.chEnd.next=startCredits;S.chEnd.btn='엔딩 크레딧 (Enter)';}};

/* ===== 세이브 복구: 예전 세이브는 장 진행(ch)이 캐릭터 데이터에 덮여 저장되지 않았다 ===== */
function recoverChs(d){const out={};const i=CHAPTERS.findIndex(c=>c.maps.some(m=>m.id===d.map));if(i<0)return out;
  for(let j=0;j<i;j++){const c=CHAPTERS[j],b={};for(const bb of c.beats)b[bb.id]=1;out[c.id]={started:true,done:true,b,flags:{}};}
  return out;}
/* ===== 엔딩 후 출구: 첫 등대 → 루센 마을 ===== */
addEntry('p3c12lusen',{c:2,r:20,to:'town',label:'루센 마을로',hidden:()=>!chDone('p3c12')});
