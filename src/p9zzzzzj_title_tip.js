/* ===== 칭호 효과 상자 — 능력치 창(O)의 칭호 칸에 커서를 올리거나 터치하면 옆에 효과·얻은 곳을 보여 준다 =====
   · 효과(TITLE_EFF)와 얻은 곳(TITLE_HOW)을 나눈다. 예전 TITLE_FX 에는 등대 칭호의 「얻은 곳」이 효과 자리에 섞여 있었다.
   · 칸 안의 파란 줄도 진짜 효과만 보이게 TITLE_FX 를 효과 문구로 맞춘다(효과 없는 칭호는 빈칸).
   · 「네 번째 보증인」(교대해 들어올 때 HP +3%)은 문구만 있고 동작이 없었다 → 여기서 넣는다. */
const TITLE_EFF={'손등 친구':['광닢 획득 +1%'],'덧빛은 없다':['브란의 빚 한도 +5'],'제때에':['광 회복 +3%'],'네 번째 보증인':['교대해 들어오는 동료 HP +3% 회복'],
  '배급소 주인':['상점에서 사는 값 −3%'],'장부를 덮은 사람':['주는 피해 +3%','얻는 경험치 +3%'],'등잔을 켠 사람':['주는 피해 +2%'],'불빛을 다 센 사람':['보스에게 주는 피해 +3%']};
const TITLE_HOW={'손등 친구':'노노에게 일곱 번 이어서 말을 건다','덧빛은 없다':'브란이 빚 없이 필드 보스를 거둔다','제때에':'엔딩 뒤 새벽 5~6시, 세온으로 루센의 숨은 자리를 찾는다',
  '네 번째 보증인':'브란 3차 각성 뒤 에이라의 장부에 서명한다','배급소 주인':'광닢을 딱 1,000,000 들고 바르트에게 말을 건다','그늘과 함께':'광이 바닥나 빛이 꺼지기를 열 번 겪는다',
  '셈날':'몬스터 1,000마리를 거둔다','천 년의 장부':'몬스터 10,000마리를 거둔다','셈이 끝난 사람':'몬스터 100,000마리를 거둔다','갖고만 있는':'엔딩 뒤 에코에게서 두 글자를 듣는다',
  '끝까지 읽은 사람':'봉인 서고 책상의 필경사 문제 셋을 다 맞힌다','장부를 덮은 사람':'1탄 이야기(3부 12장)를 끝낸다',
  '계단을 센 사람':'백 층 등대 10층 첫 클리어','등대 중턱':'백 층 등대 50층 첫 클리어','등잔을 켠 사람':'백 층 등대 100층 첫 클리어','일지를 다 읽은 사람':'하멜의 등대 일지 100쪽을 모은다',
  '불빛 반을 센 사람':'백 층 등대 별 150개','불빛을 다 센 사람':'백 층 등대 별 300개','백 단을 한 숨에':'연속 등반 1→100층을 3시간 안에, 쉬지 않고'};
function titleHow(t){if(TITLE_HOW[t])return TITLE_HOW[t];if(/^B\d+ 「.*」을 다 센 사람$/.test(t))return '백 층 등대 '+t.split(' ')[0]+' 구간 별 30개';
  if(typeof QUESTS!=='undefined')for(const id in QUESTS){const q=QUESTS[id];if(q&&q.reward&&q.reward.title===t)return '퀘스트 「'+(q.name||id)+'」 보상';}return '';}
if(typeof TITLE_FX!=='undefined'){for(const k in TITLE_FX)TITLE_FX[k]='';for(const k in TITLE_EFF)TITLE_FX[k]=TITLE_EFF[k].join(' · ');}
/* 「네 번째 보증인」: 교대(Q·쓰러짐 자동 교대 모두)로 들어온 동료 HP 3% 회복. 맵 이동·불러오기로 바뀐 것은 세지 않는다. */
let _ttCur=null,_ttMap=null;
REG_TICKS.push(()=>{const cur=P.cur,mp=M&&M.id;if(_ttCur&&cur!==_ttCur&&mp===_ttMap&&S.title==='네 번째 보증인'){const ch=C[cur];if(ch&&!ch.down&&ch.st&&ch.hp>0){const h=Math.round(ch.st.hpMax*0.03);ch.hp=Math.min(ch.st.hpMax,ch.hp+h);if(typeof floats!=='undefined')floats.push({x:P.x+5,y:P.y-8,t:'+'+h+' HP',life:0.9,col:'#9cf29a'});}}_ttCur=cur;_ttMap=mp;});
/* 상자: 칭호 칸(다음 칭호 버튼 위쪽)에 커서·터치가 있으면 칸 오른쪽에 그린다. 칸 위치는 p5x_eggs 와 같다. */
function drawTitleTip(bx,by,bw){const t=S.title;u.font='500 11px '+F;const W=230,pad=10,lines=[];
  const eff=t?TITLE_EFF[t]:null,how=t?titleHow(t):'';
  if(!t)lines.push(['칭호를 끼우지 않았다','#d8e0f0'],['「다음 칭호 ▸」로 고른다','#9aa8c0']);
  else{lines.push(['효과','#9fd0ff',1]);if(eff)for(const e of eff)lines.push(['· '+e,'#e8f4ff']);else lines.push(['효과 없음 · 기념 칭호','#9aa8c0']);
    if(how){lines.push(['얻은 곳','#ffd27a',1]);for(const l of wrap(how,W-pad*2,11))lines.push([l,'#d8e0f0']);}}
  const L=S.titles||[],n=L.filter(x=>TITLE_EFF[x]).length;lines.push(['가진 칭호 '+L.length+'개 · 효과 있는 칭호 '+n+'개','#8a96ac']);
  const h=34+lines.reduce((a,l)=>a+(l[2]?20:16),0);let x=bx+bw+8,y=by;if(x+W>UW-4)x=bx-W-8;y=Math.min(y,UH-h-4);
  rr(x+2,y+3,W,h,8,'rgba(0,0,0,0.35)');rr(x,y,W,h,8,'rgba(16,20,36,0.95)','#ffd27a');
  txtFit(t?'「'+t+'」':'칭호 없음',x+pad,y+20,W-pad*2,13,'#ffd27a','900');let yy=y+38;
  for(const [s,c,head] of lines){if(head)yy+=4;txt(s,x+pad,yy,head?11:11,c,'left',head?'800':'500');yy+=head?16:16;}}
const _drawWin_tt=drawWin;drawWin=function(){_drawWin_tt();if(S.win!=='stat'||!(S.titles||[]).length)return;
  const bx=120+430-150,by=40+42,bw=136;if(mouse.x>=bx&&mouse.x<bx+bw&&mouse.y>=by&&mouse.y<by+64)drawTitleTip(bx,by,bw);};
