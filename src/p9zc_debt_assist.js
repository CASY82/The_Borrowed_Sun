/* ===== 브란 빚 줄타기 돕기 =====
   1) 빚 게이지(p6_hud): 보라 띠를 한도 기준으로, 이자 시작점에 흰 눈금, 줄타기 구간은 붉게, 옆에 피해 보너스
   2) R: 짧게 누르면 20만 갚고, 길게(0.45초) 누르면 전부 갚는다 (p4_logic의 갚기 한도와 함께)
   3) 빚 60 이상 「줄타기」 구간: 브란 둘레 붉은 광채
   4) 브란 패시브 5종(기본 트리 패시브 탭): 자동 청구 · 이자 유예 · 버티는 가죽 · 줄타기 · 소등 직전 */
const DEBT_HI=ch=>60+rank(ch,'b2_nofee')+rank(ch,'bd_grace')*2;
/* ---------- 패시브 ---------- */
const BD=[
 {id:'bd_auto',name:'자동 청구',ic:'ledgerx',row:1,col:0,pre:['reap'],max:5,desc:l=>'광이 모자란 채 스킬을 쓰면 알아서 청구한다 (빚 +5, 광 +20) · 청구 대기 -'+(l*0.1).toFixed(1)+'초'},
 {id:'bd_grace',name:'이자 유예',ic:'scale',row:1,col:2,pre:['ledger'],max:10,desc:l=>'덧빛(이자)이 붙기 시작하는 빚 60 → '+(60+l*2)},
 {id:'bd_thick',name:'버티는 가죽',ic:'guardx',row:2,col:1,pre:['interest'],max:10,desc:l=>'맞을 때 빚이 늘지 않을 확률 '+(l*6)+'%'},
 {id:'bd_rope',name:'줄타기',ic:'loop',row:3,col:0,pre:['heavy'],max:10,desc:l=>'덧빛 구간(빚 60 이상)에서 피해 +'+(l*2)+'% · 치명타 +'+l+'%'},
 {id:'bd_brink',name:'소등 직전',ic:'bell',row:4,col:0,pre:['bd_rope'],max:10,desc:l=>'빚이 한도를 넘어도 한 번 버틴다: 소등 대신 빚이 70으로 줄어든다 · 재사용 '+(90-l*4)+'초'}];
for(const o of BD)if(!SKILLS.bran.some(s=>s.id===o.id))SKILLS.bran.push(SK(Object.assign({tab:'pas',active:false,cost:0,cd:0,syn:[],xpre:[],drawn:1,el:'bind',col0:['#ffe8f4','#c86aa8','#4a1a3a']},o)));
SKD('bran','heavy').pre=['bd_auto'];
/* 자동 청구 */
const _trySpend_bd=trySpend;trySpend=function(ch,cost){if(ch&&ch.id==='bran'&&rank(ch,'bd_auto')&&ch.L<cost&&!(ch.out>0)&&ch.D+CLAIM_DEBT<=ch.limit){
    const a=Math.min(20,Lmx(ch)-ch.L);if(a>0&&ch.L+a>=cost){ch.L+=a;ch.D+=CLAIM_DEBT;ch.claimCD=Math.max(ch.claimCD||0,1.5-rank(ch,'bd_auto')*0.1);floats.push({x:P.x+5,y:P.y-18,t:'자동 청구 · 빚 '+Math.round(ch.D),life:0.8,col:'#e0b0ff'});}}
  return _trySpend_bd(ch,cost);};
/* 버티는 가죽: 맞아서 늘어난 빚 되돌리기 */
const _hurtPlayer_bd=hurtPlayer;hurtPlayer=function(dmg,x,un,inner){const ch=A(),d0=ch&&ch.D;const r=_hurtPlayer_bd(dmg,x,un,inner);
  if(ch&&ch.id==='bran'&&ch.D===d0+1&&Math.random()<rank(ch,'bd_thick')*0.06)ch.D=d0;return r;};
/* 줄타기 */
const _hitMob_bd=hitMob;hitMob=function(e,m,kb,tag){const ch=C.bran;if(P.cur==='bran'&&ch.D>=DEBT_HI(ch)){const l=rank(ch,'bd_rope');if(l){m*=1+l*0.02;if(Math.random()<l/100)m*=1.5;}}return _hitMob_bd(e,m,kb,tag);};
/* 소등 직전 */
let BRINK_T=-999;
const _blackout_bd=blackout;blackout=function(ch,act){const l=ch&&ch.id==='bran'?rank(ch,'bd_brink'):0;
  if(l&&S.time>BRINK_T){BRINK_T=S.time+90-l*4;ch.D=70;ch.stack=0;ch.stackT=0;if(act){toast('소등 직전 · 간신히 버텼다 (빚 70)',2.4);S.flash=0.3;}return;}return _blackout_bd(ch,act);};
/* ---------- R 길게 누르기 ---------- */
let repayHold=0;
const _updatePlayer_bd=updatePlayer;updatePlayer=function(dt){if(keys.repay){repayHold+=dt;if(repayHold>=0.45&&repayHold-dt<0.45){S._repayAll=true;P.repayCD=0;pressed.repay=true;}}else repayHold=0;
  try{return _updatePlayer_bd(dt);}finally{S._repayAll=false;}};
/* ---------- 빚 게이지 · 줄타기 광채 ---------- */
/* 줄타기 구간: 브란 둘레 붉은 광채 */
const _drawVFX_bd=drawVFX;drawVFX=function(cam){_drawVFX_bd(cam);const ch=A();if(!ch||ch.id!=='bran'||ch.D<DEBT_HI(ch))return;const c=pc(),pulse=0.5+0.5*Math.sin(S.time*6);
  g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(c.x-cam.x,c.y-cam.y,4,c.x-cam.x,c.y-cam.y,26);gr.addColorStop(0,'rgba(255,90,110,'+(0.25+0.2*pulse)+')');gr.addColorStop(1,'rgba(255,60,90,0)');
  g.fillStyle=gr;g.beginPath();g.arc(c.x-cam.x,c.y-cam.y,26,0,7);g.fill();g.restore();};
