/* ===== 대화 읽기 정리 — 소설 서술(괄호)은 인물 말풍선이 아니라 해설 칸에, 긴 문단은 상자에 맞게 쪽을 나눈다 =====
   대사 내용은 그대로 두고 보여 주는 방식만 바꾼다.
   · "(서술)"만 있는 줄 → 해설(초상 없이 넓은 칸)
   · "(서술) 대사" → 해설 한 쪽 + 그 인물의 대사
   · 상자(5줄)를 넘는 줄 → 문장 단위로 여러 쪽 */
const NARR='@n';
function talkPages(t,maxW){const out=[];const sents=t.match(/[^.!?…。]+[.!?…。」』)]*\s*|.+$/g)||[t];let cur='';
  for(const s of sents){const tt=cur+s;if(cur&&wrap(tt.trim(),maxW,15).length>5){out.push(cur.trim());cur=s;}else cur=tt;}if(cur.trim())out.push(cur.trim());
  const res=[];for(const p of out){if(wrap(p,maxW,15).length<=5){res.push(p);continue;}let line='';for(const ch of p){if(wrap(line+ch,maxW,15).length>5){res.push(line);line=ch;}else line+=ch;}if(line)res.push(line);}return res;}
/* 인물 줄에서 떼어 낸 서술은 초상이 없으니, 주어가 없는 동작 문장이면 그 인물 이름을 앞에 붙인다 */
function narrSubj(who,t){if(!who||who==='???'||/[?？]/.test(who))return t;const nm=who.split(' ').pop();
  const first=(t.match(/^[^.!?…]*[.!?…]?/)||[''])[0];if(!/다[.…]?$/.test(first.trim()))return t;
  if(first.includes(nm))return t;const f=first.trim();
  if(/(이다|였다|이었다|아니다|없다|있다|마다|뿐이다)[.…]?$/.test(f)||/아무|우리|내가|나는|나도|너는|네가/.test(f)||/^\S+도\s/.test(f))return t;
  if(/\S(은|는|이|가)[,，]/.test(f))return t;if(/뜨지 않|밝아지지 않|꺼지지 않/.test(f)||(f.split(/\s+/).length<=3&&/지 않았다[.…]?$/.test(f)))return t;if(/(^|\s)\S+(은|는|이|가|께서)\s/.test(first.replace(/(아이|사이|이야기|아저씨|바위|오른손이|왼손이)/g,'○')))return t;
  if(/^(그리고|그러다|그런데|그래서|이번에는|다시|아무)/.test(first)&&/(은|는|이|가)\s/.test(first))return t;
  const c=nm.charCodeAt(nm.length-1);const jong=c>=0xAC00&&c<=0xD7A3&&((c-0xAC00)%28)!==0;return nm+(jong?'이 ':'가 ')+t;}
function splitNarr(npc,who,lines){const segs=[];const push=(n,w,l)=>{const last=segs[segs.length-1];if(last&&last.npc===n&&last.who===w)last.lines.push(l);else segs.push({npc:n,who:w,lines:[l]});};
  for(const raw of lines){const t=String(raw).trim();let m;
    if(npc!==NARR&&(m=t.match(/^\(([^()]*(?:\([^()]*\)[^()]*)*)\)\s*(.*)$/s))){if(m[1].trim())push(NARR,'',narrSubj(who,m[1].trim()));if(m[2].trim())push(npc,who,m[2].trim());}
    else push(npc,who,t);}return segs;}
const _talk_d=talk;talk=function(npc,who,lines,choices,after){lines=(lines||[]).map(String);if(typeof rewLines==='function')lines=rewLines(lines);
  const segs=(npc==='')?[{npc:NARR,who:'',lines:lines.map(l=>l.replace(/^\((.*)\)$/s,'$1'))}]:splitNarr(npc,who,lines);
  for(const s of segs){const W=s.npc===NARR?630:510;s.lines=s.lines.flatMap(l=>talkPages(l,W));}
  /* 빈 줄만 있는 칸은 뺀다 (빈 쪽이 남으면 대화 상자가 T.lines[T.i]를 못 읽어 멈춘다) */
  for(let i=segs.length-1;i>=0;i--)if(!segs[i].lines.length)segs.splice(i,1);
  if(!segs.length)return _talk_d(npc,who,['…'],choices,after);
  const go=i=>{const s=segs[i],last=i===segs.length-1;_talk_d(s.npc,s.who,s.lines,last?choices:null,last?after:()=>go(i+1));};go(0);};
/* 해설 칸: 같은 상자, 초상과 이름표 없이 넓게 */
const _drawTalk_d=drawTalk;drawTalk=function(){const T=S.talk;if(!T||T.npc!==NARR)return _drawTalk_d();const x=140,y=300,w=680,h=170;
  rr(x+3,y+4,w,h,12,'rgba(0,0,0,0.4)');rr(x,y,w,h,12,'#fbf5e6','#7a5a2a');
  const lines=wrap(T.lines[T.i],w-50,15);const shown=Math.floor(T.ch);let left=shown;lines.forEach((l,i)=>{const s=l.slice(0,Math.max(0,left));left-=l.length;txt(s,x+26,y+38+i*24,15,'#5a4a30','left','500');});
  const total=T.lines[T.i].length,done=shown>=total,last=T.i>=T.lines.length-1;
  if(done&&last&&T.choices){T.choices.forEach((c,i)=>{const bx=x+w-20-(T.choices.length-i)*150;btn(bx,y+h-40,140,28,(T.sel===i?'▶ ':'')+c.label,()=>chooseTalk(i),T.sel===i);});}
  else if(done){txt(last?'Enter 닫기':'Enter 다음 ▼',x+w-16,y+h-14,12,'#8a6a3a','right','700');}hit(x,y,w,h-(done&&last&&T.choices?48:0),()=>advanceTalk());drawSkipBtn(x,y,w,done&&last&&T.choices);};
