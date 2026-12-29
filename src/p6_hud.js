/* ====================== HUD (960×540) ====================== */
const UW=960,UH=540;let mouse={x:-1,y:-1},tip=null;
function hit(x,y,w,h,fn,tp){S.hits.push({x,y,w,h,fn,tp});if(tp&&mouse.x>=x&&mouse.x<x+w&&mouse.y>=y&&mouse.y<y+h)tip=tp;}
function rr(x,y,w,h,r,fill,stroke){u.beginPath();u.roundRect(x,y,w,h,r);if(fill){u.fillStyle=fill;u.fill();}if(stroke){u.strokeStyle=stroke;u.lineWidth=1;u.stroke();}}
function txt(t,x,y,size,col,align,weight,font){u.font=(weight||'500')+' '+size+'px '+(font||F);u.fillStyle=col;u.textAlign=align||'left';u.fillText(t,x,y);u.textAlign='left';}
// Bound labels to their allotted column; full action names remain in tooltips.
function txtFit(t,x,y,maxWidth,size,col,weight){t=String(t);u.font=(weight||'500')+' '+size+'px '+F;let label=t;while(label.length&&u.measureText(label).width>maxWidth)label=label.slice(0,-1);if(label!==t){while(label.length&&u.measureText(label+'…').width>maxWidth)label=label.slice(0,-1);label+='…';}txt(label,x,y,size,col,'left',weight);}
/* 맵 위 이름표: 가리키는 것이 화면 안에 있으면 글자도 화면 안에 다 보이게 민다 */
let LABEL_IN=false;
/* 화면 끝에 반쯤 걸친 것(EDGE 안)도 이름은 다 보이게, 아예 나간 것은 이름도 그리지 않는다 */
const LABEL_EDGE=24;
function labelX(x,w){return w>UW-8?x:x<-LABEL_EDGE?-w:x>UW+LABEL_EDGE?UW+w:clamp(x,w/2+4,UW-w/2-4);}
/* 떠오르는 글자(회복·효과): 같은 자리에 겹쳐 뜨면 새 글자를 위로 한 칸씩 올린다 */
function placeFloats(){for(const f of floats){if(f.placed)continue;f.placed=true;u.font='800 14px '+F;f.w=u.measureText(f.t).width/2;
  for(let i=0;i<6;i++){const o=floats.find(o=>o!==f&&o.placed&&o.life>0&&Math.abs(o.y-f.y)<7.9&&Math.abs(o.x-f.x)<(o.w+f.w)/2+2);if(!o)break;f.y=o.y-8;}}}
function otxt(t,x,y,size,col,oc,align,weight){u.font=(weight||'800')+' '+size+'px '+F;if(LABEL_IN&&align==='center')x=labelX(x,u.measureText(t).width);u.textAlign=align||'left';u.lineWidth=3;u.strokeStyle=oc||'#1a1208';u.lineJoin='round';u.strokeText(t,x,y);u.fillStyle=col;u.fillText(t,x,y);u.textAlign='left';}
function bar(x,y,w,h,v,max,c1,c2,label){rr(x,y,w,h,h/2,'#1a1d26');const f=clamp(v/max,0,1);if(f>0){const gr=u.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,c1);gr.addColorStop(1,c2);rr(x+1,y+1,Math.max(h-2,(w-2)*f),h-2,(h-2)/2,gr);}
  u.fillStyle='rgba(255,255,255,0.22)';u.fillRect(x+h/2,y+2,w-h,1);if(label)otxt(label,x+w/2,y+h-3,h-4,'#ffffff','#20140a','center','700');}
function btn(x,y,w,h,label,fn,on,dis){const hov=mouse.x>=x&&mouse.x<x+w&&mouse.y>=y&&mouse.y<y+h;rr(x,y,w,h,5,dis?'#4a4a52':on?'#f2a63a':hov?'#ffd27a':'#f6c25a',dis?'#2a2a30':'#8a5a1a');
  txt(label,x+w/2,y+h/2+5,13,dis?'#9a9aa2':'#3a220a','center','700');if(!dis)hit(x,y,w,h,fn);}
function slotBox(x,y,s,sel){rr(x,y,s,s,4,sel?'#fff0c8':'#e9e2d0','#9a8a68');rr(x+2,y+2,s-4,s-4,3,null,'rgba(255,255,255,0.6)');}
function drawIcon(id,x,y,sc){const c=icon(iid(id));u.imageSmoothingEnabled=false;u.drawImage(c,x,y,16*sc,16*sc);}

function drawDmgs(cam){for(const d of dmgs){const X=(d.x-cam.x)*2,Y=(d.y-cam.y)*2-(d.stack-1||0)*0;const a=Math.min(1,d.life*2.5);u.globalAlpha=a;
  const s=d.kind==='hurt'?22:d.crit?30:24;const col=d.kind==='hurt'?'#c79aff':d.crit?'#ff6a8a':'#ffb22e',oc=d.kind==='hurt'?'#2a1040':d.crit?'#4a0a1a':'#5a2600';
  const str=String(d.v);u.font='900 '+s+'px '+F;const sc=d.life>0.95?1.25:1;u.save();u.translate(X,Y);u.scale(sc,sc);u.textAlign='center';u.lineJoin='round';u.lineWidth=5;u.strokeStyle=oc;u.strokeText(str,0,0);
  const gr=u.createLinearGradient(0,-s,0,0);gr.addColorStop(0,d.kind==='hurt'?'#f4e6ff':d.crit?'#ffe0e8':'#fff2a0');gr.addColorStop(1,col);u.fillStyle=gr;u.fillText(str,0,0);
  if(d.crit){u.font='800 12px '+F;u.lineWidth=3;u.strokeText('CRITICAL',0,-s+4);u.fillStyle='#ffd0dc';u.fillText('CRITICAL',0,-s+4);}u.restore();u.globalAlpha=1;}
  placeFloats();for(const f of floats){const a=Math.min(1,f.life*2);u.globalAlpha=a;otxt(f.t,(f.x-cam.x)*2,(f.y-cam.y)*2,14,f.col,'#141008','center','800');u.globalAlpha=1;}}
function drawWorldLabels(cam){/* 이름표·HP바·NPC 표식 */
  for(const n of visNPCs()){const X=(n.c*TS+8-cam.x)*2,Y=((n.r+1)*TS-cam.y)*2;const nm=NPCNAME[n.id];
    u.font='700 12px '+F;const w=u.measureText(nm).width+12,LX=labelX(X,w);rr(LX-w/2,Y+4,w,18,4,'rgba(20,24,40,0.8)');txt(nm,LX,Y+17,12,'#ffe08a','center','700');
    const q=typeof npcQuestMarker==='function'?npcQuestMarker(n):npcQuestState(n.id);const mk=n.id==='bart'?'$':q?q.mark:null;if(mk){const yy=Y-96+Math.sin(S.time*4)*3;rr(X-12,yy,24,26,8,mk==='?'?'#7ad0ff':mk==='!'?'#ffd23a':mk==='$'?'#9adf7a':'#c8c8d0','#3a2a10');otxt(mk,X,yy+20,18,'#ffffff','#3a2a10','center','900');}}
  /* 문 이름은 가장 가까운 문 하나만 — 문이 나란히 서면 글자가 겹친다 */
  const doorD=pt=>Math.hypot(pt.c*TS+8-P.x-P.w/2,((pt.r+1)*TS-14-P.y-P.h/2)*2),door=visPortals().filter(pt=>Math.abs(pt.c*TS-P.x)<60).sort((a,b)=>doorD(a)-doorD(b))[0];
  if(door){const pt=door,X=(pt.c*TS+8-cam.x)*2,Y=((pt.r+1)*TS-cam.y)*2;const nm=pt.label||MAPS[pt.to].name;otxt(KT.up+' '+nm,X,Y-74,12,pt.needBoss&&!S.bossDone?'#c8a0b0':'#c8f0ff','#0a1420','center','700');}
  for(const t of M.torches)if(!S.torches[t.id]&&Math.hypot(t.c*TS+8-P.x,t.r*TS-P.y)<60)otxt(KT.up+' 횃대에 불 붙이기 (H 10 또는 광 10)',(t.c*TS+8-cam.x)*2,(t.r*TS-cam.y)*2-30,12,'#ffd27a','#201008','center','700');
  if(M.lamp&&!S.lampLit&&Math.hypot(M.lamp.c*TS-P.x,M.lamp.r*TS-P.y)<70)otxt(KT.up+' 등대에 빛 빌리기',(M.lamp.c*TS+8-cam.x)*2,(M.lamp.r*TS-cam.y)*2-66,14,'#fff0b8','#201008','center','800');
  for(const e of enemies){if(e.gone)continue;const X=(e.x+e.w/2-cam.x)*2,Y=(e.y-cam.y)*2;
    if(e.hpShow>0&&e.state!=='bound'&&!e.boss){const w=Math.max(40,e.w*2);rr(X-w/2,Y-12,w,7,3,'#141018');rr(X-w/2+1,Y-11,(w-2)*e.hp/e.hpMax,5,2,'#ff5a4a');}
    if(!e.d.noLabel&&(e.hpShow>0||Math.abs(e.x-P.x)<60&&!e.boss)){const nm='Lv.'+e.d.lv+' '+e.d.name+Elements.label(e);u.font='600 11px '+F;const w=u.measureText(nm).width+10,LX=labelX(X,w),FY=(e.y+e.h-cam.y)*2+6,LY=Y<UH-50?Math.min(FY,UH-68):FY;/* 아래 상태 줄과 겹치지 않게 */rr(LX-w/2,LY,w,16,3,'rgba(10,12,24,0.7)');txt(nm,LX,LY+12,11,e.kind==='red'?'#ff9a8a':'#e8f0ff','center','600');}}}
function drawBossBar(){const e=enemies.find(o=>o.boss&&!o.gone);if(!e||!S.bossActive)return;const x=196,y=8,w=520;rr(x-4,y-2,w+8,44,6,'rgba(10,10,24,0.85)','#a6bcff');
  txt('Lv.'+e.d.lv+' '+e.d.name+Elements.label(e),x+w/2,y+14,12,'#e8ffff','center','700');bar(x+4,y+22,w-8,14,e.state==='bound'?0:e.hp,e.hpMax,'#ff7a8a','#b0203a');
}

function drawMinimap(){const sc=Math.min(150/M.cols,70/M.rows),w=M.cols*sc,h=M.rows*sc,x=8,y=8;rr(x-2,y-2,Math.max(w,150)+4,h+28,6,'rgba(12,16,30,0.78)','#5a6a8a');
  {const tw=Math.max(w,150)-6;u.font='700 12px '+F;const fs=Math.max(9.5,Math.min(12,12*tw/u.measureText(M.name).width));txtFit(M.name,x+4,y+13,tw,fs,'#ffe08a','700');}const oy=y+20;
  for(let r=0;r<M.rows;r++)for(let c=0;c<M.cols;c++){const t=M.grid[r][c];if(t==='.')continue;u.fillStyle=t==='#'?'#6a7a8e':t==='='?'#a0b4c4':'#8a7a5a';u.fillRect(x+c*sc,oy+r*sc,Math.ceil(sc),t==='='?1:Math.ceil(sc));}
  for(const pt of visPortals()){u.fillStyle='#6ad0ff';u.fillRect(x+pt.c*sc-1,oy+pt.r*sc-2,3,4);}
  for(const n of visNPCs()){u.fillStyle='#7adf7a';u.fillRect(x+n.c*sc-1,oy+n.r*sc-1,3,3);}
  for(const t of M.torches){u.fillStyle=S.torches[t.id]?'#ffb04a':'#7a6a5a';u.fillRect(x+t.c*sc-1,oy+t.r*sc-1,3,3);}
  for(const e of enemies)if(!e.gone){u.fillStyle=e.state==='bound'?'#ffe7a8':'#ff5a5a';u.fillRect(x+e.x/TS*sc-1,oy+e.y/TS*sc,2,2);}
  /* 내 위치: 횃불(주황 점)과 헷갈리지 않게 검은 테두리 + 흰 깜빡임 + 위쪽 작은 화살 */
  {const px=Math.round(x+(P.x+P.w/2)/TS*sc),py=Math.round(oy+(P.y+P.h/2)/TS*sc),on=Math.floor((S.time||0)*3)%2===0;
   u.fillStyle='#000';u.fillRect(px-3,py-3,7,7);u.fillStyle=on?'#ffffff':'#ffe23a';u.fillRect(px-2,py-2,5,5);
   u.fillStyle='#ffe23a';u.fillRect(px-2,py-7,5,1);u.fillRect(px-1,py-6,3,1);u.fillRect(px,py-5,1,1);}
  return oy+h+10;}

let HUD_DR=['청구','갚음'],HUD_SHOW_H=true;/* 2탄은 받기 · 건네기, 거둔 빛 H 칸 없음 */
function drawBottom(){const y=490,ch=A();const gr=u.createLinearGradient(0,y,0,UH);gr.addColorStop(0,'#3a4258');gr.addColorStop(1,'#1c2030');u.fillStyle=gr;u.fillRect(0,y,UW,UH-y);u.fillStyle='#6a7898';u.fillRect(0,y,UW,1);
  /* 레벨·이름 */
  rr(8,y+6,96,32,6,'#141824');otxt('Lv.'+S.lv,16,y+30,S.lv>=100?16:20,'#ffd23a','#3a2200','left','900');txt(ch.name,104-8,y+30,12,'#e8ecf6','right','700');
  /* HP·광 */
  const hx=114,bw=200;txt('HP',hx,y+18,11,'#ff9a8a','left','800');bar(hx+22,y+7,bw,14,ch.hp,ch.st.hpMax,'#ff8a7a','#c8283a','['+Math.ceil(ch.hp)+'/'+ch.st.hpMax+']');
  txt('광',hx,y+36,11,'#ffd27a','left','800');bar(hx+22,y+25,bw,14,ch.L,Lmx(ch),'#fff0a0','#e8a020','['+Math.floor(ch.L)+'/'+Lmx(ch)+']');
  if(ch.out>0)otxt('소등 '+ch.out.toFixed(1)+'초 · 스킬 봉인',hx+bw/2+22,y-6,14,'#ffd0f0','#2a0a28','center','800');
  /* 단축키 */
  const hpId=hpPick(),mpId=typeof mpPick==='function'?mpPick():(S.inv.use.mp1||!S.inv.use.mp2?'mp1':'mp2');
  const slots=[{k:'Z',act:'attack',nm:'공격'}];for(const k of SLOT_KEYS){const sid=ch.keys[k],s=sid&&skDef(ch,sid);slots.push(s?{k,act:SLOT_ACT[k],s,nm:s.sh||s.name,cd:ch.cd[sid]||0,cdm:s.cd}:{k,act:SLOT_ACT[k],nm:'',empty:true});}
  slots.push({k:'D',act:'claim',nm:HUD_DR[0],cd:ch.claimCD,cdm:6},{k:'R',act:'repay',nm:HUD_DR[1],cd:P.repayCD,cdm:1},{k:'1',act:'pot1',item:hpId},{k:'2',act:'pot2',item:mpId});
  let sx=368;for(const o of slots){const sz=34;rr(sx,y+6,sz,sz,5,o.empty?'#2a2e3a':'#454e66','#7a88a8');
    if(o.item){drawIcon(o.item,sx+3,y+9,1.75);otxt(String(S.inv.use[o.item]||0),sx+32,y+40,10,'#fff','#000','right','800');}
    else if(o.s){u.imageSmoothingEnabled=false;u.drawImage(skIcon(o.s),sx+3,y+9,28,28);}
    else if(!o.empty)txt(o.nm,sx+17,y+29,11,o.k==='Z'?'#e8ecf6':o.k==='D'?'#ffe08a':o.k==='F'?'#ffe7a8':'#c8f0a0','center','800');
    if(o.cd>0&&o.cdm>0){u.fillStyle='rgba(0,0,0,0.6)';const f=Math.min(1,o.cd/o.cdm);u.fillRect(sx+1,y+7+(sz-2)*(1-f),sz-2,(sz-2)*f);otxt(o.cd.toFixed(1),sx+17,y+29,11,'#fff','#000','center','800');}
    if(o.s&&!(o.cd>0)&&ElementMaster.ready(ch,o.s))rr(sx,y+6,sz,sz,5,'rgba(255,212,73,.16)','#ffde64');
    const kl=keyOf(o.act);u.font='800 9px '+F;const kw=Math.max(12,u.measureText(kl).width+5);rr(sx+1,y+7,kw,12,3,'rgba(10,12,20,0.85)');txt(kl,sx+1+kw/2,y+16,9,'#ffffff','center','800');hit(sx,y+6,sz,sz,o.empty?()=>toggleWin('skill'):null,o.empty?'스킬 칸 '+keyOf(o.act)+' 비어 있음 · 스킬 창에서 지정':o.s?[o.s.name,o.s.desc(rank(ch,o.s.id))]:o.item?ITEMS[o.item].name:o.nm);sx+=sz+3;}
  /* 메뉴 버튼 */
  const menu=[['인벤','inv'],['장비','equip'],['능력','stat'],['스킬','skill'],['퀘스트','quest'],['키 설정','keys']];
  menu.forEach(([nm,w],i)=>{const mx=782+(i%3)*44,my=y+5+Math.floor(i/3)*19;const dot=(w==='stat'&&(C.seon.apFree||C.bran.apFree&&S.tagUnlocked))||(w==='skill'&&(C.seon.spFree||C.bran.spFree&&S.tagUnlocked));
    rr(mx,my,42,16,4,S.win===w?'#f2a63a':'#5a6688');txt(nm,mx+21,my+12,10,'#fff','center','700');if(dot){u.fillStyle='#ff4a4a';u.beginPath();u.arc(mx+39,my+2,3.5,0,7);u.fill();}hit(mx,my,42,16,()=>toggleWin(w));});
  rr(914,y+5,42,35,4,'#f6c25a');txt('도감',935,y+20,12,'#38280f','center','800');txt(keyOf('winCatalog'),935,y+34,10,'#38280f','center','700');hit(914,y+5,42,35,()=>ItemCatalog.open());
  {u.font='700 12px '+F;const cs=S.coins.toLocaleString(),cw=u.measureText(cs).width;rr(UW-cw-42,8,cw+34,22,6,'rgba(12,16,30,0.78)','#5a6a8a');drawIcon('coin',UW-cw-36,11,1);txt(cs,UW-14,24,12,'#ffe08a','right','700');}
  /* EXP */
  const need=needXP(S.lv),ey=UH-10;u.fillStyle='#0c0e16';u.fillRect(0,ey,UW,10);const f=S.xp/need;const eg=u.createLinearGradient(0,ey,0,UH);eg.addColorStop(0,'#fff6a0');eg.addColorStop(1,'#e0b020');u.fillStyle=eg;u.fillRect(0,ey+1,UW*f,8);
  for(let i=1;i<10;i++){u.fillStyle='rgba(0,0,0,0.35)';u.fillRect(UW*i/10,ey,1,10);}otxt('EXP '+S.xp+' / '+need+' ['+(f*100).toFixed(2)+'%]',UW/2,UH-1,10,'#ffffff','#2a1a00','center','800');}
function drawTopRight(ty){/* 동료·H·밝기 */
  let y=ty;const x=8;
  if(S.tagUnlocked){const o=C[other()],debt=o.id==='bran';rr(x-2,y,154,debt?55:40,6,'rgba(12,16,30,0.78)','#5a6a8a');txt(KT.tag+' 교대 · '+o.name+(o.down?' (쓰러짐)':''),x+4,y+13,11,o.down?'#ff8a8a':'#c8d4ec','left','700');
    bar(x+4,y+18,144,8,o.hp,o.st.hpMax,'#ff8a7a','#c8283a');bar(x+4,y+28,144,8,o.L,Lmx(o),'#fff0a0','#e8a020');if(debt){txt('빚',x+4,y+49,9,'#e0a0ff','left','700');bar(x+25,y+40,123,9,o.D,o.limit,'#d5a4ff','#7543a4',Math.round(o.D)+'/'+o.limit);}y+=debt?61:46;}
  if(A().id==='bran'){const ch=A(),hi=typeof DEBT_HI==='function'?DEBT_HI(ch):60,red=ch.D>=hi,bon=red&&typeof branDebtUp==='function'?Math.round(((1+branDebtUp(ch)/100)*(1+rank(ch,'interest')*0.005)*(1+rank(ch,'bd_rope')*0.01)-1)*100):0;rr(x-2,y,154,52,6,'rgba(22,14,34,0.88)','#785b94');txt('브란 · 빚 '+Math.round(ch.D)+' / '+ch.limit,x+4,y+14,11,'#e8d4ff','left','800');bar(x+4,y+20,144,11,ch.D,ch.limit,red?'#ff9ab0':'#d5a4ff',red?'#c8284a':'#7543a4');u.fillStyle='rgba(255,255,255,0.85)';u.fillRect(x+4+144*Math.min(1,hi/ch.limit)-1,y+18,2,15);if(ch.stack||bon)txt((ch.stack?'덧'+ch.stack+' · ':'')+'피해 +'+bon+'%',x+148,y+46,9,'#e8d4ff','right','700');y+=58;}
  if(HUD_SHOW_H){rr(x-2,y,154,26,6,'rgba(12,16,30,0.78)','#5a6a8a');txt('거둔 빛 H',x+4,y+17,11,'#ffe7a8','left','700');bar(x+62,y+7,86,12,S.H,60,'#fff8d0','#e8c060',Math.floor(S.H)+'');y+=32;}
  if(M.bright!=null)return;rr(x-2,y,154,22,6,'rgba(12,16,30,0.78)','#5a6a8a');txt('루센 밝기',x+4,y+15,10,'#c8d4ec','left','700');bar(x+60,y+6,88,10,S.bright,1,'#fff0b8','#f0a050');}
function drawQuestTracker(){const on=Object.keys(QUESTS).filter(q=>qActive(q));if(!on.length)return;let y=46;const x=UW-230;rr(x,y-4,222,18+on.length*34,6,'rgba(12,16,30,0.7)','#5a6a8a');txt('퀘스트 ('+KT.winQuest+')',x+8,y+10,11,'#ffd23a','left','800');y+=16;
  for(const q of on){const Q=QUESTS[q],n=qProgress(q),ok=n>=Q.need.n;txt(Q.name,x+8,y+12,12,ok?'#9adf7a':'#ffffff','left','700');
    const what=Q.need.type==='harvest'?'녹틸 처치':Q.need.type==='torch'?'횃대 밝히기':Q.need.type==='item'?ITEMS[Q.need.item].name:Q.need.type==='c4'?'언덕 꼭대기 횃대':'등대 켜기';txt((ok?'완료! '+NPCNAME[Q.npc]+'에게 · ':'')+what+' '+n+'/'+Q.need.n,x+8,y+27,10,ok?'#c8f0a0':'#c8d4ec','left','500');y+=34;}}
/* 긴 알림은 두 줄로 — 오른쪽 퀘스트 목록을 덮지 않게. 되도록 「 · 」에서 끊는다 */
function toastLines(t){const wid=s=>{u.font='700 14px '+F;return u.measureText(s).width;};t=String(t);if(wid(t)<=400)return [t];
  const cuts=[];for(let i=t.indexOf(' · ');i>0;i=t.indexOf(' · ',i+1))cuts.push([i,i+3]);const pick=L=>L.filter(([a,b])=>wid(t.slice(0,a))<=400&&wid(t.slice(b))<=400).sort((p,q)=>Math.abs(p[0]-t.length/2)-Math.abs(q[0]-t.length/2))[0];
  let c=pick(cuts);if(!c){const sp=[];for(let i=t.indexOf(' ');i>0;i=t.indexOf(' ',i+1))sp.push([i,i+1]);c=pick(sp);}return c?[t.slice(0,c[0]),t.slice(c[1])]:wrap(t,380,14);}
function drawToasts(){let y=96;for(const t of toasts){const a=Math.min(1,t.life*2),L=toastLines(t.t),h=8+L.length*18;u.globalAlpha=a;u.font='700 14px '+F;const w=Math.max(...L.map(s=>u.measureText(s).width))+28;rr(UW/2-w/2,y,w,h,13,'rgba(20,16,36,0.85)','#ffd27a');L.forEach((s,i)=>txt(s,UW/2,y+18+i*18,14,'#fff4d8','center','700'));y+=h+4;u.globalAlpha=1;}
  let ly=480;for(let i=logs.length-1;i>=0;i--){const l=logs[i];u.globalAlpha=Math.min(1,l.life);otxt(l.t,UW-10,ly,12,l.col,'#0a0a10','right','700');ly-=17;}u.globalAlpha=1;}

/* ====================== 창 ====================== */
function toggleWin(w){if(S.state!=='play'&&S.state!=='pause')return;S.win=S.win===w?null:w;S.winSel=null;S.keyCap=null;if(w==='inv'&&!['equip','use','etc'].includes(S.winTab))S.winTab='equip';}
function panel(x,y,w,h,title){rr(x+3,y+4,w,h,10,'rgba(0,0,0,0.35)');rr(x,y,w,h,10,'#f6efdf','#7a5a2a');rr(x,y,w,30,10,'#5a6e9a');u.fillStyle='#5a6e9a';u.fillRect(x,y+20,w,10);
  hit(x,y,w,h,()=>{}); // Register the panel before its controls: pointer hits are checked in reverse order.
  txt(title,x+12,y+20,14,'#ffffff','left','800');btn(x+w-32,y+3,28,26,'×',()=>{S.win=null;S.keyCap=null;});}
const ITEM_STAT_NAMES={atk:'공격력',def:'방어',hp:'최대 HP',str:'힘',dex:'민첩',light:'광',lightRegen:'광 회복/초',health:'체력',speed:'이동 속도',critx:'치명타',skdmg:'스킬 피해',awlv:'각성 스킬 레벨'};
function itemTip(id0,extra=[]){const it=ITEMS[iid(id0)],stats=[],requirements=[],tideOn=it.tide?TideSets.active(id0,A()):null,calcStats=it.tide?x=>TideSets.effective(x,tideOn):enStats;
 // 랜덤 옵션은 ✦ 줄로 따로 보여 주고, 위쪽에는 기본 능력치만 적는다
 const plain=id0?.ax?{...id0,ax:undefined}:id0,ranges=itemStatRanges(plain,calcStats);
 if(it.stats){const es=calcStats(plain);for(const k in es){const unit=axPct(k)?'%':'',r=ranges[k];stats.push((ITEM_STAT_NAMES[k]||k)+' '+(es[k]>=0?'+':'')+es[k]+unit+(r?' ('+r.min+'~'+r.max+unit+')':''));}
 const elem=Elements.option(id0);if(elem?.weapon)stats.splice(stats.findIndex(t=>t.startsWith('공격력 '))+1,0,elem.label,elem.effect,'스킬과 같은 원소 +15% · 상반 원소 조합 시 반응');else if(elem)stats.push(elem.label);
 const req=gearRequirements(it);requirements.push('필요 레벨 '+req.lv,'필요 힘 '+req.str+' · 민첩 '+req.dex,'기본 + 투자 스탯 기준 (장비 보너스 제외)');
 if(it.who!=='any')requirements.push(it.who==='seon'?'세온 전용':'브란 전용');const why=gearBlocked(A(),it);if(why)requirements.push('착용 불가 · '+why);
 }else{stats.push(it.desc||'별도 능력치 없음');requirements.push('착용 조건 없음');}
 if(it.tide){
  const compact=[];for(let i=0;i<stats.length;i+=2)compact.push(stats.slice(i,i+2).join(' · '));
  stats.splice(0,stats.length,...compact);extra=[...TideSets.lines(it.tide,A()),...extra];
 }
 if(id0?.ax)for(const k in id0.ax)stats.push(axText(k,id0.ax[k],it.reqLv||1));
 if(it.relic?.kind?.startsWith('em_')){
   const k=it.relic.kind.slice(3),ch=A(),on=ElementMaster.gear(ch,k);
   const base=k==='sun'?5-Math.min(1,trait(ch,'sunLess')):5+Math.floor(trait(ch,'burnCap'));
   const effect=k==='sun'?'폭발 준비 '+base+' → '+(base-1)+'겹':k==='fire'?'화상 상한 '+base+' → '+(base+3)+'겹':it.desc;
   extra=[(on?'적용 중 · ':'장착 시 · ')+effect,...extra];
 }
 if(it.relic)extra=[it.relic.options,it.relic.trigger,...extra].filter(Boolean);
 const l=[enName(id0),...stats,...requirements,...(it.stats&&it.desc?[it.desc]:[]),...extra];
 l.itemCard={id:id0,name:enName(id0),stats,requirements,description:it.stats?it.desc:'',extra};return l;
}
function drawItemTip(card,position){
 const w=340,inner=w-40,stats=card.stats.flatMap(t=>wrap(t,inner,12)),req=card.requirements.flatMap(t=>wrap(t,inner,11)),notes=[card.description,...card.extra].filter(Boolean).flatMap(t=>wrap(t,w-24,11));
 const step=Math.min(ITEMS[iid(card.id)]?.tide?18:19,Math.floor((UH-192-req.length*17-notes.length*16)/stats.length));
 const sh=32+stats.length*step,rh=32+req.length*17,h=70+sh+10+rh+notes.length*16+40;
 const x=position?position.x:clamp(mouse.x+14,4,UW-w-4),y=clamp(position?position.y:mouse.y+14,4,UH-h-4);
 rr(x,y,w,h,9,'rgba(16,20,36,0.98)','#e4ba67');
 txtFit(card.name,x+14,y+31,w-88,16,'#ffe09b','800');
 rr(x+w-62,y+10,48,48,6,'#2b344b','#b39864');drawIcon(card.id,x+w-54,y+18,2);
 let yy=y+66;
 const box=(title,lines,bh,color,size,step)=>{rr(x+10,yy,w-20,bh,6,'#242d41','#4d5b73');txt(title,x+20,yy+20,11,'#aebbd3','left','800');lines.forEach((t,i)=>txt(t,x+20,yy+40+i*step,size,t.startsWith('✦')?'#8fd4ff':color,'left','600'));yy+=bh+10;};
 box('능력치 · 괄호는 가변 범위',stats,sh,'#f4f7ff',Math.min(12,step),step);box('필요 능력치',req,rh,'#f1d39a',11,17);
 notes.forEach(t=>{txt(t,x+12,yy+9,11,t.startsWith('◆')?'#69f3b1':t.startsWith('◇')?'#9aabc4':'#c0cadc');yy+=16;});
 txtFit(card.name,x+14,y+h-13,w-28,11,'#e4ba67','700');
}

function drawWin(){if(!S.win)return;const ch=A();
  if(S.win==='inv'){const x=560,y=70,w=300,h=330;panel(x,y,w,h,'인벤토리');const tabs=[['equip','장비'],['use','소비'],['etc','기타']];
    tabs.forEach(([k,nm],i)=>{rr(x+10+i*68,y+36,64,22,5,S.winTab===k?'#f6c25a':'#d8ccb0');txt(nm,x+42+i*68,y+52,12,'#3a2a10','center','700');hit(x+10+i*68,y+36,64,22,()=>{S.winTab=k;});});
    const list=S.winTab==='equip'?S.inv.equip.map((id,i)=>({id,i})):Object.entries(S.inv[S.winTab]).map(([id,n])=>({id,n}));
    for(let i=0;i<24;i++){const cx=x+14+(i%6)*46,cy=y+66+Math.floor(i/6)*46;slotBox(cx,cy,42);const it=list[i];if(!it)continue;drawIcon(it.id,cx+5,cy+5,2);
      if(it.n)otxt(String(it.n),cx+39,cy+39,11,'#fff','#000','right','800');const I=ITEMS[it.id];
      const fn=S.winTab==='equip'?()=>equipItem(it.i):S.winTab==='use'?()=>usePotion(it.id):null;hit(cx,cy,42,42,fn,itemTip(it.id,S.winTab==='equip'?['클릭해서 장착']:S.winTab==='use'?['클릭해서 사용']:['판매가 '+I.sell+' 광닢'])); }
    drawIcon('coin',x+14,y+258,1);txt(S.coins.toLocaleString()+' 광닢',x+34,y+271,13,'#6a4a10','left','800');txt('Lv 확인 후 장착 · 장착은 지금 캐릭터('+ch.name+')',x+14,y+296,11,'#7a6a50','left','500');}
  if(S.win==='equip'){const x=100,y=70,w=440,h=330;panel(x,y,w,h,'장비 · '+ch.name);
    EQ_SLOTS.forEach(([sl,nm],i)=>{const cx=x+16,cy=y+42+i*50;slotBox(cx,cy,44);const id=ch.eq[sl];txt(nm,cx+56,cy+16,12,'#7a6a50','left','700');
      if(id){drawIcon(id,cx+6,cy+6,2);txtFit(enName(id),cx+56,cy+34,196,13,'#3a2a10','800');hit(cx,cy,44,44,()=>unequip(sl),itemTip(id,sl==='weapon'?[]:['클릭해서 벗기']));}else txt('비어 있음',cx+56,cy+34,12,'#a89a80','left','500');});
    const st=ch.st;const lines=[['공격력',st.min+' ~ '+st.max],['방어',st.def],['최대 HP',st.hpMax],['회피율',st.evasion.toFixed(2)+'%'],['크리티컬',st.crit.toFixed(1)+'%'],['이동 속도',Math.round(st.spd*100)+'%']];
    lines.forEach(([a,b],i)=>{txt(a,x+296,y+56+i*24,11,'#7a6a50','left','700');txt(String(b),x+w-18,y+56+i*24,12,'#3a2a10','right','800');});
    if(S.tagUnlocked)txt(KT.tag+'로 교대하면 '+C[other()].name+' 장비',x+16,y+316,11,'#7a6a50','left','500');}
  if(S.win==='stat'){const x=120,y=40,w=430,h=452;panel(x,y,w,h,'능력치 · '+ch.name);const st=ch.st;
    const top=[['레벨',S.lv],['HP',Math.ceil(ch.hp)+' / '+st.hpMax],['광',Math.floor(ch.L)+' / '+st.Lmax],['광 회복',lightRecoveryRate(ch,true).toFixed(2)+' / 초'],['공격력',st.min+' ~ '+st.max],['회피율',st.evasion.toFixed(2)+'% (최대 40%)']];
    top.forEach(([a,b],i)=>{txt(a,x+16,y+50+i*20,12,'#7a6a50');txt(String(b),x+150,y+50+i*20,12,'#3a2a10');});
    rr(x+12,y+156,w-24,24,5,'#e2d6ba');txt('AP '+ch.apFree,x+20,y+173,14,'#c8341a');btn(x+w-178,y+158,76,20,'초기화',resetAP);btn(x+w-94,y+158,80,20,'자동 배분',autoAP,false,ch.apFree<=0);
    const rows=[['str','힘','공격력 +2 · 장비 조건'],['dex','민첩','회피율 +0.15%p · 장비 조건'],['light','광','최대 광 +5 · 회복/초 +0.02'],['health','체력','최대 HP +20']];
    rows.forEach(([k,nm,info],i)=>{const cy=y+186+i*34;txt(nm,x+20,cy+18,14,'#3a2a10','left','900');txt(String(innate(ch,k)),x+80,cy+18,14,'#3a2a10');txtFit(info,x+120,cy+18,184,11,'#7a6a50','500');[[1,32,116],[5,32,80],[10,38,44]].forEach(([amount,bw,right])=>btn(x+w-right,cy+2,bw,22,'+'+amount,()=>addAP(k,amount),false,ch.apFree<amount));});
    drawStatExtra(ch,x,y,w);}
  if(S.win==='skill')drawSkillWin();
  if(S.win==='keys')drawKeysWin();
  if(S.win==='quest'){const x=120,y=70,w=380,h=330;panel(x,y,w,h,'퀘스트');let cy=y+44;
    for(const q in QUESTS){const Q=QUESTS[q],s=S.quests[q];if(!s)continue;const n=qProgress(q);rr(x+12,cy,w-24,58,6,s.st==='done'?'#e2e8d4':'#fff8ea','#c8b48a');
      txt(Q.name+(s.st==='done'?' (완료)':''),x+22,cy+20,13,s.st==='done'?'#5a7a3a':'#3a2a10','left','800');txt(NPCNAME[Q.npc]+' · 진행 '+n+'/'+Q.need.n,x+w-22,cy+20,11,'#7a6a50','right','700');
      txt(Q.prog.slice(0,38),x+22,cy+42,11,'#5a4a30','left','500');cy+=64;}
    if(!Object.keys(S.quests).length)txt('마을의 넬에게 말을 걸어 보자 ('+KT.up+')',x+24,cy+20,13,'#7a6a50','left','600');}
  if(S.win==='shop'){const x=100,y=36,w=560,h=448;panel(x,y,w,h,'바르트 잡화점');
    txt('사기',x+16,y+52,13,'#3a2a10','left','900');(S.shopList||SHOP).forEach((id,i)=>{const it=ITEMS[id],cy=y+60+i*38;rr(x+12,cy,262,34,5,'#fff8ea','#c8b48a');drawIcon(id,x+16,cy+1,2);
      txt(it.name,x+54,cy+15,12,'#3a2a10','left','800');txt((it.reqLv?'Lv'+it.reqLv+' · ':'')+it.price+' 광닢',x+54,cy+29,10,'#8a6a2a','left','600');btn(x+222,cy+7,46,20,'구입',()=>buy(id),false,S.coins<it.price);hit(x+12,cy,200,34,null,itemTip(id));});
    txt('팔기',x+290,y+52,13,'#3a2a10','left','900');let i=0;
    for(const [id,n] of Object.entries(S.inv.etc)){const cy=y+60+i*38;rr(x+286,cy,262,34,5,'#fff8ea','#c8b48a');drawIcon(id,x+290,cy+1,2);txt(ITEMS[id].name+' ×'+n,x+328,cy+15,12,'#3a2a10','left','800');txt(ITEMS[id].sell*n+' 광닢',x+328,cy+29,10,'#8a6a2a','left','600');btn(x+496,cy+7,46,20,'팔기',()=>sellEtc(id));i++;}
    S.inv.equip.forEach((id,idx)=>{if(i>8)return;const cy=y+60+i*38;rr(x+286,cy,262,34,5,'#fff8ea','#c8b48a');drawIcon(id,x+290,cy+1,2);txt(enName(id),x+328,cy+15,12,'#3a2a10','left','800');txt(Math.max(1,Math.round((ITEMS[iid(id)].price||100)*0.25*(1+0.1*ien(id))))+' 광닢',x+328,cy+29,10,'#8a6a2a','left','600');btn(x+496,cy+7,46,20,'팔기',()=>sellEquip(idx));hit(x+286,cy,200,34,null,itemTip(id));i++;});
    if(!i)txt('팔 물건이 없다',x+296,y+80,12,'#a89a80','left','500');drawIcon('coin',x+16,y+h-28,1);txt(S.coins.toLocaleString()+' 광닢',x+36,y+h-15,13,'#6a4a10','left','800');}}
function drawTip(){if(!tip)return;if(tip.itemCard){const card=tip.itemCard,it=ITEMS[iid(card.id)],ch=it.who==='bran'?C.bran:it.who==='seon'?C.seon:A(),equipped=it.type==='equip'?ch.eq[it.slot]:null;if(equipped&&equipped!==card.id){const x=clamp(mouse.x-340,4,UW-692),y=mouse.y+14;drawItemTip(card,{x,y});const other=itemTip(equipped,['현재 착용 중 · '+ch.name]).itemCard;other.name='[착용 중] '+other.name;drawItemTip(other,{x:x+348,y});}else drawItemTip(card);return;}const lines=Array.isArray(tip)?tip:[tip];const w=Math.max(...lines.map((l,i)=>{u.font=(i?'500 11px ':'800 13px ')+F;return u.measureText(l).width;}))+20,h=lines.length*18+10;
  const x=clamp(mouse.x+14,4,UW-w-4),y=clamp(mouse.y+14,4,UH-h-4);rr(x,y,w,h,6,'rgba(16,20,36,0.94)','#ffd27a');lines.forEach((l,i)=>txt(l,x+10,y+20+i*18,i?11:13,i?'#d8e0f0':'#ffd27a','left',i?'500':'800'));}

/* ====================== 대화 ====================== */
function wrap(t,max,size){u.font='500 '+size+'px '+F;const out=[];let line='';for(const ch of t){const tt=line+ch;if(u.measureText(tt).width>max&&line){out.push(line);line=ch.trim()?ch:'';}else line=tt;}if(line)out.push(line);return out;}
/* 선택지 자리: 대화 상자 안 한 줄에 다 들어가면 오른쪽 아래, 아니면 상자 위 목록(두 칸)으로 — 버튼이 상자 밖으로 밀리거나 글자(뱃삯·값)가 잘리지 않게 */
function talkChoiceLayout(labels,x,y,w,h,left){u.font='700 13px '+F;const tw=labels.map(l=>u.measureText('▶ '+l).width+20),gap=10,room=w-left-20;
  for(const min of [140,80]){const ws=tw.map(v=>Math.max(min,Math.ceil(v))),sum=ws.reduce((a,b)=>a+b,0)+gap*(ws.length-1);
    if(sum<=room){let bx=x+w-20-sum;return {cols:labels.length,list:null,box:ws.map(v=>{const b={x:bx,y:y+h-40,w:v,h:28};bx+=v+gap;return b;})};}}
  const cols=Math.max(...tw)<=(w-34)/2?2:1,cw=(w-24-gap*(cols-1))/cols,rows=Math.ceil(labels.length/cols),ph=rows*34+18,py=y-ph-6;
  return {cols,list:{x,y:py,w,h:ph},box:labels.map((_,i)=>({x:x+12+(i%cols)*(cw+gap),y:py+12+Math.floor(i/cols)*34,w:cw,h:28}))};}
function drawTalkChoices(T,x,y,w,h,left){const L=talkChoiceLayout(T.choices.map(c=>c.label),x,y,w,h,left);T.cols=L.list?L.cols:0;
  /* 목록일 때는 상자를 눌러도 첫 항목이 골라지지 않는다 (뱃삯을 치르는 항목이 있다) */
  if(L.list){const p=L.list;rr(p.x+3,p.y+4,p.w,p.h,12,'rgba(0,0,0,0.4)');rr(p.x,p.y,p.w,p.h,12,'#fbf5e6','#7a5a2a');hit(p.x,p.y,p.w,p.h,()=>{});hit(x,y,w,h,()=>{});}
  else hit(x,y,w,h-48,()=>advanceTalk());
  T.choices.forEach((c,i)=>{const b=L.box[i],on=T.sel===i,full=(on?'▶ ':'')+c.label;u.font='700 13px '+F;let s=full;while(s.length>1&&u.measureText(s+(s===full?'':'…')).width>b.w-10)s=s.slice(0,-1);btn(b.x,b.y,b.w,b.h,s===full?s:s+'…',()=>chooseTalk(i),on);});}
/* 방향키: 한 줄이면 ←→, 목록이면 ←→↑↓ */
function moveTalkSel(T){const n=T.choices.length,c=T.cols||0;let s=T.sel;if(pressed.left)s--;if(pressed.right)s++;if(c&&pressed.up)s-=c;if(c&&pressed.down)s=s+c<n?s+c:Math.floor(s/c)<Math.floor((n-1)/c)?n-1:s;if(s>=0&&s<n)T.sel=s;}
function drawTalk(){const T=S.talk;if(!T)return;const x=140,y=300,w=680,h=170;rr(x+3,y+4,w,h,12,'rgba(0,0,0,0.4)');rr(x,y,w,h,12,'#fbf5e6','#7a5a2a');
  rr(x+12,y+12,120,146,8,'#e6dcc6');const id=T.npc||(T.who==='브란'?'bran':'seon');const F2=frames(id);u.imageSmoothingEnabled=false;if(GameArt.has(id))GameArt.draw(u,id,x+72,y+132,'idle',S.time,1,112);else u.drawImage(F2['idle'+(Math.floor(S.time*2)%4)],x+18,y+8,108,144);
  rr(x+12,y+134,120,24,0,'#5a6e9a');txt(T.who,x+72,y+151,13,'#ffffff','center','800');
  const lines=wrap(T.lines[T.i],w-170,15);const shown=Math.floor(T.ch);let left=shown;lines.forEach((l,i)=>{const s=l.slice(0,Math.max(0,left));left-=l.length;txt(s,x+148,y+38+i*24,15,'#3a2a10','left','500');});
  const total=T.lines[T.i].length,done=shown>=total,last=T.i>=T.lines.length-1;
  if(done&&last&&T.choices)drawTalkChoices(T,x,y,w,h,148);
  else{if(done)txt(last?'Enter 닫기':'Enter 다음 ▼',x+w-16,y+h-14,12,'#8a6a3a','right','700');hit(x,y,w,h,()=>advanceTalk());}
  drawSkipBtn(x,y,w,done&&last&&T.choices);}
function advanceTalk(){const T=S.talk;if(!T)return;const total=T.lines[T.i].length;if(T.ch<total){T.ch=total;return;}
  if(T.i<T.lines.length-1){T.i++;T.ch=0;return;}if(T.choices){chooseTalk(T.sel);return;}endTalk();}
function drawSkipBtn(x,y,w,choosing){if(!choosing)btn(x+w-96,y-30,96,24,'스킵 (Esc) ▶▶',()=>skipTalk());}
function skipTalk(){let n=0;while(S.talk&&S.state==='talk'&&n++<800){const T=S.talk;
    if(T.choices){T.i=T.lines.length-1;T.ch=T.lines[T.i].length;return;}endTalk();}}
function chooseTalk(i){const T=S.talk;const c=T.choices[i];endTalk();if(c&&c.fn)c.fn();}
function endTalk(){const T=S.talk;S.talk=null;if(S.state==='talk')S.state='play';if(T&&T.after)T.after();}

/* ====================== 타이틀·사망·새벽 ====================== */
function drawTitle(){u.fillStyle='rgba(8,10,24,0.55)';u.fillRect(0,0,UW,UH);otxt('빌린 태양',UW/2,190,64,'#ffe08a','#3a1a00','center','900');
  txt('THE BORROWED SUN · 루센 편',UW/2,226,15,'#d8e4ff','center','700');
  const has=!!loadData();btn(UW/2-100,280,200,40,'처음부터 (Enter)',newGame);if(has)btn(UW/2-100,330,200,40,'이어하기 (C)',continueGame);
  txt(KT.left+KT.right+' 이동 · '+KT.jump+' 점프 · '+KT.up+KT.down+' 줄·사다리 · '+KT.attack+' 공격 · '+KT.sk1+'/'+KT.sk2+' 스킬 · '+KT.claim+' 청구 · '+KT.repay+' 갚기 · '+KT.tag+' 교대',UW/2,420,13,'#c8d4ec','center','500');
  txt(KT.pot1+'/'+KT.pot2+' 물약 · '+KT.winInv+' 인벤 · '+KT.winEq+' 장비 · '+KT.winStat+' 능력치 · '+KT.winSkill+' 스킬 · '+KT.winQuest+' 퀘스트 · '+KT.up+' NPC·포털·횃대',UW/2,442,13,'#c8d4ec','center','500');}
function drawDead(){u.fillStyle='rgba(10,8,20,0.6)';u.fillRect(0,0,UW,UH);rr(UW/2-200,200,400,120,12,'#fbf5e6','#7a5a2a');txt('불빛이 잠깐 꺼졌다',UW/2,244,20,'#3a2a10','center','800');
  txt('마을에서 다시 일어난다 · 경험치 조금 잃음',UW/2,274,13,'#7a6a50','center','600');if(S.deadT<=0)btn(UW/2-70,284,140,28,'마을로 (Enter)',respawn);}
function drawDawn(){const a=Math.min(1,S.dawnT/2);u.fillStyle=`rgba(255,236,200,${a*0.4})`;u.fillRect(0,0,UW,UH);if(S.dawnT>1.5){u.globalAlpha=Math.min(1,(S.dawnT-1.5)/1.5);
  rr(UW/2-260,150,520,190,14,'rgba(251,245,230,0.95)','#c8a050');otxt('루센에 새벽이 왔다',UW/2,206,32,'#ffb84a','#3a1a00','center','900');
  txt('등대가 다시 켜졌다. 빌린 빛은 갚을 수 있을 만큼만.',UW/2,244,14,'#5a4a30','center','600');txt('루센 마을 왼쪽 끝에 오르마로 가는 길이 열렸다 (4장)',UW/2,322+40,12,'#a8743a','center','700');txt('플레이 시간 '+Math.floor(S.time/60)+'분 · Lv '+S.lv+' · 광닢 '+S.coins.toLocaleString(),UW/2,272,13,'#7a6a50','center','600');
  if(S.dawnT>3)btn(UW/2-90,290,180,32,'계속 사냥하기 (Enter)',()=>{S.state='play';S.ended=true;save();});u.globalAlpha=1;}}

function renderHUD(){u.setTransform(1,0,0,1,0,0);u.clearRect(0,0,UW,UH);S.hits=[];tip=null;const cam={x:Math.round(S.cam.x),y:Math.round(S.cam.y)};
  if(S.state==='title'){drawTitle();return;}
  LABEL_IN=true;try{drawWorldLabels(cam);engLabels(cam);}finally{LABEL_IN=false;}drawDmgs(cam);const ty=drawMinimap();drawTopRight(ty);drawQuestTracker();drawBossBar();drawBottom();drawToasts();
  if(S.lvFx>0){u.globalAlpha=Math.min(1,S.lvFx);otxt('LEVEL UP!',UW/2,200-(2-S.lvFx)*20,44,'#ffe23a','#6a2a00','center','900');u.globalAlpha=1;}
  drawWin();drawCh4HUD();if(S.state==='talk')drawTalk();if(S.state==='dead')drawDead();if(S.state==='dawn')drawDawn();
  if(S.state==='pause')drawPauseMenu();
  if(S.fade>0){u.fillStyle=`rgba(4,6,12,${Math.min(1,S.fade)})`;u.fillRect(0,0,UW,UH);}
  drawTip();}
hudC.addEventListener('mousemove',e=>{const r=hudC.getBoundingClientRect();mouse.x=(e.clientX-r.left)*UW/r.width;mouse.y=(e.clientY-r.top)*UH/r.height;});
hudC.addEventListener('mouseleave',()=>{mouse.x=mouse.y=-1;});
hudC.addEventListener('pointerdown',e=>{const r=hudC.getBoundingClientRect();const x=(e.clientX-r.left)*UW/r.width,y=(e.clientY-r.top)*UH/r.height;mouse.x=x;mouse.y=y;
  for(let i=S.hits.length-1;i>=0;i--){const h=S.hits[i];if(x>=h.x&&x<h.x+h.w&&y>=h.y&&y<h.y+h.h){if(h.fn){h.fn();e.preventDefault();return;}if(!h.tp)return;}}});
/* 능력치 창 아래: 장비·주문서·스킬로 붙는 특수 능력치 */
function drawStatExtra(ch,x,y,w){const st=ch.st||{},r1=v=>Math.round((v||0)*10)/10;
  const cdr=st.cdr||0,items=[
   ['방어',String(Math.round(st.def||0)),'받는 피해에서 방어×0.6 만큼 뺀다'],
   ['치명타 확률',r1(st.crit)+'%'+(st.crit>=70?' (최대)':''),'기본 5% + 스킬 + 장비 · 최대 70%'],
   ['치명타 피해',r1(150+Math.min(100,st.critd||0))+'%','기본 150% + 장비 · 치명타가 터지면 이만큼 피해를 준다'],
   ['이동 속도','+'+r1(st.speed)+'%','장비 이동 속도 합'],
   ['전체 피해','+'+r1(st.amp)+'%','기본 공격·스킬·소환수까지 주는 모든 피해에 곱해진다'],
   ['스킬 피해','+'+r1(st.skdmg)+'%','스킬 피해에만 더해진다(시너지·탭 보너스와 같은 묶음)'],
   ['재사용 대기 감소',r1(Math.min(40,cdr))+'%'+(cdr>40?' (최대 40%)':''),'모든 스킬 재사용 시간 감소 · 최대 40%'],
   ['모든 스킬 레벨','+'+(st.sklv||0),'배운 스킬의 레벨을 올려 계산'],
   ['각성 스킬 레벨','+'+(st.awlv||0),'각성 스킬의 레벨을 올려 계산'],
   ['아이템 드롭률','+'+r1(((st.dropMul||1)-1)*100)+'%','몬스터가 아이템을 떨굴 확률'],
   ['원소 피해·저항','상세 보기',''],
   ['광닢 획득','+'+r1(((st.coinMul||1)-1)*100)+'%','몬스터가 떨구는 광닢']];
  const top=y+326;rr(x+12,top,w-24,22,5,'#e2d6ba');txt('특수 능력치',x+20,top+16,12,'#3a2a10','left','900');txt('장비 · 주문서 · 스킬 포함',x+w-20,top+16,10,'#7a6a50','right','700');
  const cw=(w-24)/2;items.forEach(([a,b,tip],i)=>{const cx=x+12+(i%2)*cw,cy=top+28+Math.floor(i/2)*15;txt(a,cx+8,cy+10,11,'#7a6a50','left','700');txt(b,cx+cw-10,cy+10,11,'#3a2a10','right','800');hit(cx,cy,cw,15,()=>{},a==='원소 피해·저항'?[a,...Elements.bonusStatus(ch),...Elements.status(ch).map(t=>t.replace(' ',' 저항 ')),'3초 안에 다른 원소로 공격하면 반응',...Elements.pairs.map(([a,b,n,v])=>EL[a].n+' + '+EL[b].n+' → '+n+' +'+v+'%'),'보스 효과 절반 · 대상별 대기 1.5초']:[a+' '+b,tip]);});}
