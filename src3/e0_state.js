/* ===== 저장 상태 · 물건 만들기 · 능력치 셈 ===== */
let S=null;
const BAGW=10,BAGH=5,STW=10,STH=10,CHARM_ROW=3;/* 부적은 가방 아래 두 줄(3·4)에서만 듣는다 */
const G={m:null,mobs:[],shots:[],zones:[],tele:[],fx:[],drops:[],allies:[],hero:null,merc:null,t:0,areaLv:1,dirty:true,ui:{}};
function newSave(cls,name){const C=CLASS[cls];return {v:3,mapv:1,xpv:1,cls:C?cls:null,name:name||'',lv:1,xp:0,par:{lv:0,xp:0,pts:{fire:[0,0,0,0],quilt:[0,0,0,0],hand:[0,0,0,0],road:[0,0,0,0]},flags:{}},st:C?Object.assign({},C.st):{str:20,dex:20,vit:25,ene:20},sp:SP_LV,pp:0,sk:{},bar:{L:'atk',R:null,k:[null,null,null,null,null,null]},
  gold:0,eq:{},bag:[],belt:Array(16).fill(null),stash:[[]],mat:{fine:0,old:0,clay:0,whet:0,shard:0,bond:0,glow:0},gems:{},runes:{},scr:{},enOpt:{bond:false,glow:false},merc:{cur:null,have:[],eq:{},down:false,st:1},q:{},find:{},naru:{t_lusen:1},town:'t_lusen',back:null,corpse:null,kills:0,rares:0,bossK:{},rift:{best:0,open:1,sel:0,gift:0,runs:0,rec:{}},resets:0,time:0,uq:{},gam:{pity:0,seed:1,at:0},bounty:[],bn:0,fog:{},fs:{},opt:{snd:1,mus:1,lab:1,fix:0,filt:0,num:1,shake:1},id:1};}
/* 이야기 창과 능력치 창에 쓰는 내 이름. 안 지었으면 직업 이름 */
const myName=()=>S&&(S.name||S.cls&&CLASS[S.cls].n)||'나';
/* 바탕 수치 */
const isEq=it=>!!it&&it.b!=='potion';
const baseT=it=>{const i=it.t;return Math.min(it.il,i<TIER_LV.length-1?TIER_LV[i+1]-1:70);};
function mkBase(b,tier,il){const B=BASE[b];const it={id:0,b,t:tier,il,q:'normal',n:B.n[Math.min(tier,B.n.length-1)],af:[]};const t=baseT(it),r=R.range(.9,1.1);
  if(B.lo){const w=WPN(t);it.lo=w*B.lo;it.hi=w*B.hi;it.em=w*B.em;}if(B.df)it.df=Math.round(B.df*(4+1.5*t)*r);if(b==='pot')it.em=WPN(t)*.15;
  it.rq=B.sl==='ring'||B.sl==='neck'||B.sl==='charm'?Math.max(1,il-6):Math.max(TIER_LV[tier],Math.min(70,il-4));it.st=B.str?Math.round(B.str[0]+B.str[1]*TIER_LV[tier]):0;it.iv=R.int(0,3);return it;}
function rollTier(il,r){let k=0;for(let i=0;i<TIER_LV.length;i++)if(TIER_LV[i]<=il)k=i;const q=r==null?R():r;return Math.max(0,q<.6?k:q<.9?k-1:k-2);}
/* 무기는 내 직업 것이 더 자주 나온다(길동무가 쓰는 것도 있어 나머지도 나온다) */
const WPOOL=['sword','hammer','poker','staff','bow'];
const BPOOL=[['weapon',28],['shield',7],['pot_',6],['head',10],['body',10],['gloves',9],['belt',9],['boots',9],['amulet',6],['ring',10]];
/* 'pot'은 화로(보조손), 물약은 b:'potion' */
const pickW=(L,r)=>{let s=0;for(const a of L)s+=a[1];let q=(r||R)()*s;for(const a of L){q-=a[1];if(q<=0)return a[0];}return L[0][0];};
const pickBase=()=>{const k=pickW(BPOOL);if(k==='weapon'){const own=S&&CLASS[S.cls]?CLASS[S.cls].wp:[];return pickW(WPOOL.map(b=>[b,own.includes(b)?6/own.length:1]));}return k==='pot_'?'pot':k;};
function afVal(a,ti,il,k){const v=a.t[ti];let x=R.int(v[0],v[1]);if(k<1)x=Math.max(1,Math.round(x*k));return x;}
function pickAffix(it,pre,used){const B=BASE[it.b],sl=SLC[it.b],L=[];for(let i=0;i<AFX.length;i++){const a=AFX[i];if(a.pre!==pre||used.has(a.k))continue;if(![...sl].some(c=>a.s.includes(c)))continue;if(a.k==='sock'&&(!B.soc||it.b==='poker'&&false))continue;if(!a.t.some((t,j)=>t&&AFX_LV[j]<=it.il))continue;L.push([i,a.k==='sock'?.6:/^sk/.test(a.k)?.5:1]);}
  if(!L.length)return null;const i=pickW(L),a=AFX[i],T=a.t.map((t,j)=>t&&AFX_LV[j]<=it.il?j:-1).filter(j=>j>=0);const ti=R()<.35?T[T.length-1]:R.pick(T);let v=afVal(a,ti,it.il,B.k||1);if(a.k==='sock'){v=Math.min(v,B.soc);}used.add(a.k);return [a.k,v,i,ti];}
function affixes(it,n,lim){const used=new Set(it.af.map(a=>a[0]));let p=0,s=0;for(let g=0;g<20&&p+s<n;g++){let pre=R()<.5?1:0;if(pre&&p>=lim)pre=0;else if(!pre&&s>=lim)pre=1;const a=pickAffix(it,pre,used);if(!a){if(pre)p=p;continue;}it.af.push(a);if(pre)p++;else s++;}
  for(const a of it.af)if(a[0]==='sock')it.soc=a[1];}
const NMG={weapon:'w',off:'a',head:'a',body:'a',gloves:'a',belt:'a',boots:'a',neck:'j',ring:'j',charm:'j'};
function nameIt(it){const B=BASE[it.b],bn=B.n[Math.min(it.t,B.n.length-1)];if(it.q==='magic'){const g=t=>t<2?0:t<5?1:2;const p=it.af.find(a=>AFX[a[2]]&&AFX[a[2]].pre),s=it.af.find(a=>AFX[a[2]]&&!AFX[a[2]].pre);it.n=[s&&AFX[s[2]].n[g(s[3])],p&&AFX[p[2]].n[g(p[3])],bn].filter(Boolean).join(' ');}
  else if(it.q==='rare'||it.q==='craft'){it.n=R.pick(NAME1)+' '+R.pick(NAME2[NMG[B.sl]]);}}
function setQ(it,q){it.q=q;const ch=BASE[it.b].sl==='charm';if(q==='magic'){affixes(it,ch?R.int(1,2):R()<.5?2:1,1);if(!it.af.length)affixes(it,1,1);}else if(q==='rare'){affixes(it,ch?3:it.il>=54&&R()<.18?6:R()<.4?3:R()<.58?4:R()<.72?5:6,ch?2:3);}
  else if(q==='normal'){if(it.il>=30&&BASE[it.b].soc&&R()<.05){it.echo=1;it.n='잔영 '+it.n;}else if(R()<.15){it.sup=1;for(const k of ['lo','hi','em','df'])if(it[k])it[k]*=1.12;it.n='맵시 좋은 '+it.n;}const mx=BASE[it.b].soc;if(mx&&R()<(it.sup?.6:.3))it.soc=R.int(1,Math.min(mx,1+Math.floor(it.il/16)));}
  if(!ch)peakAffix(it);
  nameIt(it);if(it.af.some(a=>a[4]==='초월'))it.n='초월 '+it.n;return it;}
function rollMods(o){const r={};for(const k in o)r[k]=Array.isArray(o[k])?R.int(o[k][0],o[k][1]):o[k];return r;}
function mkUnique(i,il){const u=UQ[i];const b=u[1],t=OLD_T[u[2]],it=mkBase(b,t,Math.max(u[3],Math.min(il||u[3],70)));it.q='unique';it.uq=i;it.n=u[0];it.rq=u[3];it.af=Object.entries(rollMods(u[4])).map(e=>[e[0],e[1]]);return it;}
function mkSet(si,pi,il){const s=SETS[si],p=s.p[pi],it=mkBase(p[1],OLD_T[p[2]],Math.max(s.req,Math.min(il||s.req,70)));it.q='set';it.set=[si,pi];it.n=p[0];it.rq=s.req;if(s.merc)it.st=0;it.af=Object.entries(p[3]).map(e=>[e[0],e[1]]);return it;}
const uw=r=>r<40?100:r<58?50:20;
/* 남의 직업 무기는 덜 나온다 */const ownW=b=>WPOOL.includes(b)&&S&&CLASS[S.cls]&&!CLASS[S.cls].wp.includes(b)?.4:1;
/* 길동무 세트 한 점: 만난 길동무가 쓸 수 있는 것만, 지금 레벨대의 세트를 더 자주. 무기 자리는 지금 길동무 것을 더 자주 */
function genMercSet(il){if(!S.merc.have.length)return null;const L=[],top=Math.max(...SETS.filter(s=>s.merc&&s.req<=il).map(s=>s.req));SETS.forEach((s,i)=>{if(!s.merc||s.req>il)return;const k=s.req===top?4:1,W=new Set(S.merc.have.map(c=>MERC[c].wt)),cw=S.merc.cur&&MERC[S.merc.cur].wt;
    s.p.forEach((p,j)=>{if(j>=MSET_W)L.push([[i,j],k*3]);else if(W.has(p[1]))L.push([[i,j],k*(p[1]===cw?3:1)]);});});if(!L.length)return null;const a=pickW(L);return fin(mkSet(a[0],a[1],CL(Math.round(il),1,85)));}
function genItem(il,q,o){o=o||{};il=CL(Math.round(il),1,85);let b=o.b||pickBase();
  if(q==='unique'){const L=UQ.map((u,i)=>[i,u[3]<=il&&!u[8]&&(!o.b||u[1]===o.b)?uw(u[3])*(S&&S.uq[i]?.5:1)*(o.b?1:ownW(u[1])):0]).filter(a=>a[1]);if(L.length)return fin(mkUnique(pickW(L),il));q='rare';}
  if(q==='set'){const L=[];SETS.forEach((s,i)=>s.p.forEach((p,j)=>{if(!s.merc&&s.req<=il&&(!o.b||p[1]===o.b))L.push([[i,j],uw(s.req)*(s.p.some(q=>ownW(q[1])<1)?.5:1)]);}));if(L.length){const a=pickW(L);return fin(mkSet(a[0],a[1],il));}q='rare';}
  if((b==='amulet'||b==='ring')&&q==='normal')q='magic';const it=mkBase(b,o.t!=null?o.t:rollTier(il),il);if(BASE[b].n.length<TIER_LV.length)it.t=R.int(0,BASE[b].n.length-1),it.n=BASE[b].n[it.t];return fin(setQ(it,q));}
function fin(it){if(S)it.id=S.id++;return it;}
const genCharm=il=>{const b=pickW([['charm1',5],['charm2',3],['charm3',2]]);return rollCharm(b,il);};
const GOODS=k=>({b:'potion',k,t:0,q:'normal'});
function mkPotion(k,lv){let t=0;if(POT[k])for(let i=0;i<5;i++)if(POT[k][i][1]<=lv)t=i;return fin({b:'potion',k,t,q:'normal',n:POT[k]?POT[k][t][0]:POTX[k][0]});}
const sizeOf=it=>it.b==='potion'?[1,1]:[BASE[it.b].w,BASE[it.b].h];
/* 가방 */
function gridOcc(L,W0,H0,skip){const g=new Uint8Array(W0*H0);for(const e of L){if(e===skip)continue;const [w,h]=sizeOf(e.it);for(let y=0;y<h;y++)for(let x=0;x<w;x++)g[(e.y+y)*W0+e.x+x]=1;}return g;}
function fitAt(L,W0,H0,it,x,y,skip){const [w,h]=sizeOf(it);if(x<0||y<0||x+w>W0||y+h>H0)return false;const g=gridOcc(L,W0,H0,skip);for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(g[(y+j)*W0+x+i])return false;return true;}
function findFit(L,W0,H0,it){const [w,h]=sizeOf(it),g=gridOcc(L,W0,H0);const ch=isEq(it)&&it.b!=='potion'&&BASE[it.b].sl==='charm';for(let p=ch?0:1;p<2;p++)for(let x=0;x+w<=W0;x++)for(let y=!p?Math.min(CHARM_ROW,H0-h):0;y+h<=H0;y++){let ok=true;for(let j=0;j<h&&ok;j++)for(let i=0;i<w;i++)if(g[(y+j)*W0+x+i]){ok=false;break;}if(ok)return {x,y};}return null;}
function bagAdd(it){const p=findFit(S.bag,BAGW,BAGH,it);if(!p)return false;S.bag.push({it,x:p.x,y:p.y});G.dirty=true;return true;}
function bagDel(it){const i=S.bag.findIndex(e=>e.it===it);if(i>=0){S.bag.splice(i,1);G.dirty=true;return true;}return false;}
function sortGrid(L,W0,H0){const old=L.slice(),its=L.map(e=>e.it).sort((a,b)=>{const p=sizeOf(a),q=sizeOf(b);return q[1]*10+q[0]-p[1]*10-p[0]||(a.b<b.b?-1:1);});L.length=0;for(const it of its){const p=findFit(L,W0,H0,it);if(!p){L.length=0;L.push(...old);return false;}L.push({it,x:p.x,y:p.y});}return true;}
/* 벨트 */
const beltRows=()=>{const b=S.eq.belt;return Math.min(4,(b?BASE.belt.rows[b.t]:2)+(P.M?P.M.row||0:0));};
function addPotion(it){const n=beltRows()*4;const col=it.k==='life'?0:it.k==='mana'?1:it.k==='mix'?2:3;const ty=c=>{for(let r=0;r<4;r++){const p=S.belt[r*4+c];if(p)return p.k;}return null;};
  for(let c=0;c<4;c++)if(ty(c)===it.k)for(let r=0;r*4<n;r++)if(!S.belt[r*4+c]){S.belt[r*4+c]=it;return true;}
  if(!ty(col)&&!S.belt[col]){S.belt[col]=it;return true;}if(it.k==='home'||it.k==='sock'||it.k==='towel')return bagAdd(it);
  let have=0;for(let c=0;c<4;c++)if(ty(c)===it.k)have++;if(have<2)for(let c=0;c<4;c++)if(!ty(c)){S.belt[c]=it;return true;}return bagAdd(it);}
/* 능력 모으기 */
const emptyM=()=>new Proxy({},{get:(t,k)=>k in t?t[k]:typeof k==='string'?0:undefined});
function sockMods(it,add,fl){const B=BASE[it.b],k=B.sl==='weapon'?'w':B.sl==='off'?'o':'a';for(const s of it.in||[]){if(s[0]==='g'){const g=GEMV[s[1]][k];add(g[0],g[1+ +s[2]]);}else{const r=RN[+s.slice(1)],o=r[k==='w'?2:k==='a'?3:4];for(const q in o)add(q==='defF'?'def0':q,o[q]);}}
  if(it.rw!=null){const w=RW[it.rw];for(const q in w[4])add(q,w[4][q]);if(w[5])for(const q in w[5])fl[q]=(fl[q]||0)+w[5][q];}if(it.uq!=null){const f=UQ[it.uq][5];for(const q in f)fl[q]=(fl[q]||0)+f[q];}}
function itemMods(it){const M={},F={};const add=(k,v)=>{M[k]=(M[k]||0)+v;};for(const a of it.af||[])add(a[0],a[1]);for(const k in it.sc||{})add(k,it.sc[k]);if(it.en&&isJewel(it)){const j=enJewel(it);add('life',j.life);add('mana',j.mana);}if(it.echo){add(BASE[it.b].sl==='weapon'?'wpnP':'defL',20);add('resAll',-5);}if(it.school&&it.school===S.cls)add(({atk:'skAtk',def:'skDef',pas:'skPas'})[it.branch]||'skAll',it.plus);sockMods(it,add,F);return {M,F};}
const itemDef=it=>{const m=itemMods(it).M;return Math.round((it.df||0)*enM(it)*(1+(m.defL||0)/100)+(m.def0||0));};
const P={M:emptyM(),F:{}};
function sl(id){const b=S.sk[id]||0;if(!b)return 0;const M=P.M,t=SK[id].tab;return Math.min(35,b+M.skAll+(t==='atk'?M.skAtk:t==='def'?M.skDef:M.skPas)+M['sk:'+id]);}
const syn=id=>{let s=0;const o=SK[id].syn||{};for(const k in o)s+=(S.sk[k]||0)*o[k];return s;};
/* 세트가 지금 몇 점 켜졌나: 길동무 세트는 함께 있는 길동무가 낀 것으로 센다 */
function mercSets(){const n={},E=S.merc.eq[S.merc.cur]||{};for(const k in E){const it=E[k];if(it&&it.set&&SETS[it.set[0]].merc&&S.lv>=it.rq)n[it.set[0]]=(n[it.set[0]]||0)+1;}return n;}
function setCount(){const n={};for(const k in S.eq){const it=S.eq[k];if(it&&it.set&&usable(it))n[it.set[0]]=(n[it.set[0]]||0)+1;}return n;}
const clsWp=it=>BASE[it.b].sl!=='weapon'||!CLASS[S.cls]||CLASS[S.cls].wp.includes(it.b);/* 내 직업이 쥘 수 있는 무기인가 */
const usable=it=>S.lv>=it.rq&&clsWp(it)&&(S.st.str+(P.xs||0)>=(it.st||0));
const FAMR={ash_pup:[0,0,30,-20],open_hand:[0,-10,30,0],ash_horse:[10,0,40,0],ash_tall:[20,0,40,0],whisper:[0,20,50,0],sun_shard:[40,-30,20,60],sun_husk:[50,-30,30,60],rime_crab:[40,-20,0,50],clay_man:[30,50,0,-20],kiln_spark:[0,70,-20,-40],ring_cog:[40,20,20,20],ash_gull:[-10,0,20,0],ash_rower:[0,0,30,10],dim_sprite:[20,0,0,0]};
/* 내 능력치 전체를 다시 셈 */
function calc(){const M={},F={};const add=(k,v)=>{M[k]=(M[k]||0)+v;};const h=G.hero,bf=h?h.bf:{};
  let xs=0;for(let pass=0;pass<2;pass++){for(const k in S.eq){const it=S.eq[k];if(!it||S.lv<it.rq)continue;if(!pass){const m=itemMods(it).M;xs+=(m.str||0)+(m.all||0);}}if(!pass)P.xs=Math.floor(xs);}
  const wp=S.eq.weapon&&usable(S.eq.weapon)?S.eq.weapon:null;let def=0;P.off=[];
  for(const k in S.eq){const it=S.eq[k];if(!it)continue;if(!usable(it)){P.off.push(k);continue;}const m=itemMods(it);for(const q in m.M)add(q,m.M[q]);for(const q in m.F)F[q]=(F[q]||0)+m.F[q];def+=itemDef(it);}
  for(const e of activeCharms()){const m=itemMods(e.it);for(const q in m.M)add(q,m.M[q]);for(const q in m.F)F[q]=(F[q]||0)+m.F[q];}
  const sc=setCount();P.sets=sc;for(const i in sc)for(const n in SETS[i].b)if(sc[i]>=n){const b=SETS[i].b[n];for(const q in b[0])add(q,b[0][q]);if(b[2])for(const q in b[2])F[q]=(F[q]||0)+b[2][q];}
  for(const b in PBOARD)PBOARD[b].it.forEach((x,i)=>{const n=S.par.pts[b][i];if(n)for(const q in x[1])add(q,x[1][q]*n);});
  P.M=new Proxy(M,{get:(t,k)=>k in t?t[k]:0});P.F=F;
  for(const id in SK)if(SK[id].tab==='pas'){const l=sl(id);if(l)for(const k in SK[id].v)add(k,skV(id,l,k));}
  for(const id in bf){const b=bf[id];if(b.m)for(const k in b.m)add(k,b.m[k]);}
  const L=S.lv,A=k=>S.st[k]+(M[k]||0)+(M.all||0);const m=P.M;
  P.str=Math.floor(A('str'));P.dex=Math.floor(A('dex'));P.vit=A('vit');P.ene=A('ene');P.wk=wp?wp.b:'fist';
  const W0=1+m.wpnP/100;const eW=wp?enM(wp):1;P.lo=(wp?wp.lo*eW:3)*W0+m.atkF;P.hi=(wp?wp.hi*eW:5)*W0+m.atkF;const of=S.eq.off;P.em=(wp?wp.em*eW:3)*W0+(of&&of.em&&usable(of)?of.em*enM(of):0)+m.atkF;P.wsp=wp?BASE[wp.b].sp:.6;P.wrg=wp?BASE[wp.b].rg:1.5;
  if(P.wk==='staff')add('mana',10+baseT(wp)*.6);if(P.wk==='poker')add('crit',4);if(P.wk==='sword')add('critD',15);if(P.wk==='hammer')add('stunC',6);if(S.eq.boots&&usable(S.eq.boots))add('ms',5);
  P.life=Math.round((60+3*P.vit+6*(L-1)+m.life)*(1+m.lifeP/100));P.mana=Math.round((30+1.2*P.ene+1.2*(L-1)+m.mana)*(1+m.manaP/100));
  P.def=Math.round((def+P.dex)*(1+m.defP/100));P.dr=m.dr+L*m.drl;
  P.cap=Math.min(85,75+Math.floor(m.maxRes)+Math.min(3,Math.floor(sl('know_cold')/10)));P.pen=Math.round(Math.min(40,Math.max(0,G.areaLv-15)*.7));
  P.res={fire:CL(m.resAll+m.resF-P.pen,-60,P.cap),cold:CL(m.resAll+m.resC-P.pen,-60,P.cap),ash:CL(m.resAll+m.resA-P.pen,-60,P.cap)};
  P.crit=Math.min(75,5+P.dex*.06+m.crit);P.critD=Math.min(400,150+m.critD);const ef=x=>120*x/(120+x);P.ias=ef(m.ias);P.fcr=ef(m.fcr);P.cdr=Math.round(Math.min(40,m.cdr)*10)/10;
  P.block=S.eq.off&&S.eq.off.b==='shield'&&usable(S.eq.off)?Math.min(60,18+baseT(S.eq.off)*.12+m.block+P.dex*.05):0;P.ms=Math.min(7.5,4.5*(1+m.ms/100));P.ar=(40+8*L+5*P.dex+m.ar)*(1+m.arP/100);
  P.ashMax=100+m.ashMax;P.mf=Math.min(300,m.mf);P.gold=m.gold;
  if(h){h.mhp=P.life;h.mmp=P.mana;h.hp=Math.min(h.hp,P.life);h.mp=Math.min(h.mp,P.mana);h.ash=Math.min(h.ash||0,P.ashMax);
    const lk=Object.assign({id:'me_'+S.cls},LOOK[S.cls]);if(wp){lk.wp=wp.b;lk.wc=QC[wp.q]==='#c9c9c4'?'#8a8f98':QC[wp.q];}if(of){lk.off=of.b==='shield'?'shield':'pot';}if(S.eq.head)lk.helm=['#b9a58a','#8a6a50','#54697a','#7a5a48','#8a4f3a','#d8cdb6','#c97a4a'][lookT(S.eq.head)];if(S.eq.body)lk.tp=['#3f6069','#5a6a5a','#7a5a40','#6a7a86','#9a6a4a','#6a5470','#a8553a'][lookT(S.eq.body)];
    if(wp)lk.wt=JArt.held(wp);if(of)lk.ot=JArt.held(of);
    lk.key=[lk.wp,lk.wt,lk.ot,lk.wc,lk.off,lk.helm,lk.tp].join();h.look=lk;}
  G.dirty=false;}
/* 무리 배율 셈: 옵션 요약 피해 */
const shownDps=(id)=>{if(id==='atk'){return (P.lo+P.hi)/2*(1+(P.wk==='bow'?P.dex:P.str)/200)*(1+(P.M.allP+P.M.wpSkP)/100)*(1.15+.013*S.lv)*(1+P.crit/100*(P.critD/100-1))/P.wsp*(1+P.ias/100);}return 0;};
/* 직업이 없던 때의 저장: 스킬과 능력치 점수를 모두 돌려주고, 직업에 맞는 무기를 하나 쥐여 준다. 레벨·장비·이야기는 그대로 */
function toClass(o,cls,name){const C=CLASS[cls],n=newSave(cls,name);let used=0;for(const k in o.sk||{})used+=o.sk[k]||0;const extra=Math.max(0,used+(o.sp||0)-o.lv);let st=0;for(const k in n.st)st+=(o.st||{})[k]||0;
  o.cls=cls;o.name=n.name;o.sk={};o.sp=SP_LV*o.lv+extra;o.pp=Math.max(0,st-85)+(o.pp||0);o.st=n.st;o.bar=n.bar;o.resets=0;const S0=S;S=o;P.xs=0;
  const put=it=>{const p=findFit(o.bag,BAGW,BAGH,it);if(p){o.bag.push({it,x:p.x,y:p.y});return;}for(const L of o.stash){const q=findFit(L,STW,STH,it);if(q){L.push({it,x:q.x,y:q.y});return;}}const L=[];o.stash.push(L);L.push({it,x:0,y:0});};
  const w=o.eq.weapon;if(!w||!C.wp.includes(w.b)){if(w){delete o.eq.weapon;put(w);}const g=genItem(o.lv,o.lv>4?'rare':'magic',{b:C.start[0]});g.st=0;g.rq=Math.min(g.rq,o.lv);if(BASE[g.b].two&&o.eq.off){const q=o.eq.off;delete o.eq.off;put(q);}o.eq.weapon=g;}S=S0;return o;}
const guessCls=o=>{const s=o.st||{};return (s.ene||0)>=(s.str||0)?'mag':'war';};
/* 경험 */
const xpUnit=()=>S.lv<LV_MAX?NEED0(S.lv):PNEED(S.par.lv+1);/* 보상 경험치의 바탕 */
function gainXp(v,ml){if(ml!=null){const d=S.lv-ml;v*=d>5?Math.max(.1,1-.12*(d-5)):d<0?Math.min(1.1,1-d*.02):1;}v=Math.round(v*(1+(P.M?.sunXp||0)/100)*(G.xpMul||1)*((G.hero&&G.hero.bf.rest)?1.1:1));
  if(S.lv<LV_MAX){S.xp+=v;let up=false;while(S.lv<LV_MAX&&S.xp>=NEED(S.lv)){S.xp-=NEED(S.lv);S.lv++;S.sp+=SP_LV;S.pp+=5;up=true;}if(S.lv>=LV_MAX&&S.xp>0){S.par.xp+=S.xp;S.xp=0;}if(up)onLevel();}
  else{S.par.xp+=v;let up=false;while(S.par.xp>=PNEED(S.par.lv+1)){S.par.xp-=PNEED(S.par.lv+1);S.par.lv++;up=true;}if(up)onLevel(true);}return v;}
const parFree=b=>{const i=PB_ORDER.indexOf(b),n=S.par.lv;return Math.floor(n/4)+(n%4>i?1:0)-S.par.pts[b].reduce((a,c)=>a+c,0);};
/* 열린 뒤로 레벨마다 두 점씩: 60에 여는 궁극기도 69에는 20까지 익는다 */
const skMax=id=>Math.min(20,2*(S.lv-reqOf(id))+2);
function skWhy(id){const p=preOf(id);if(!inCls(id))return '다른 직업의 스킬';if(S.lv<reqOf(id))return reqOf(id)+'레벨부터';if(p&&!S.sk[p])return '먼저 「'+SK[p].n+'」';if((S.sk[id]||0)>=skMax(id))return (S.sk[id]>=20)?'다 익혔다':'지금 레벨에서는 여기까지';if(S.sp<1)return '스킬 점수가 없다';return '';}
function refundWhy(id){
  if(!inCls(id)||!Number.isInteger(S.sk[id])||S.sk[id]<1)return '투자한 점수가 없습니다';
  if(!G.hero?.safe)return '마을에서 회수할 수 있습니다';
  if(S.sk[id]===1){
    const child=Object.keys(S.sk).find(k=>S.sk[k]>0&&inCls(k)&&preOf(k)===id);
    if(child)return '「'+SK[child].n+'」부터 회수하세요';
  }
  return '';
}
function refundPoint(id){
  const why=refundWhy(id);
  if(why){toast(why);return false;}
  if(--S.sk[id]===0){
    delete S.sk[id];
    const b=S.bar;
    if(b.L===id)b.L='atk';
    if(b.R===id)b.R=null;
    b.k=b.k.map(v=>v===id?null:v);
  }
  S.sp++;
  const h=G.hero,s=SK[id];
  const effect=s.k==='buff'?s.a.k:({bone_hand:'bone',clay_coat:'clay',take_turns:'turns',rub_hands:'hot',vent:'ventb',w_eye:'storm',w_shout:'shout',a_roll:'rolled',m_blink:'blinked'})[id];
  if(effect)delete h.bf[effect];
  if(id==='ash_quilt')h.quilt=0;
  if(h.act?.id===id)h.act=null;
  G.dirty=true;
  return true;
}
function learn(id){if(skWhy(id))return false;S.sk[id]=(S.sk[id]||0)+1;S.sp--;if(SK[id].tab!=='pas'&&S.sk[id]===1){const b=S.bar;if(![b.L,b.R,...b.k].includes(id)){if(b.L==='atk'&&id===CLASS[S.cls].bar)b.L=id;else if(!b.R)b.R=id;else{const i=b.k.indexOf(null);if(i>=0)b.k[i]=id;}}}G.dirty=true;return true;}
/* 쓰는 셈 */
const areaPhase=()=>questDone('m310')?'morning':questDone('m304')?'night':questDone('m210')?'half':'cough';
function lvUp70(l){if(S.lv<LV_MAX||S.opt.fix||l<55)return l;return Math.min(85,Math.max(l,70+Math.floor(S.par.lv/10)));}
const buyGear=l=>60+20*l+2.5*l*l,sellOf=it=>{if(it.b==='potion')return Math.max(1,Math.round((POT[it.k]?POT[it.k][it.t][2]:POTX[it.k][2]||20)*.12));const m={normal:1,magic:2.5,rare:4,craft:4,set:7,unique:9}[it.q];return Math.round(buyGear(it.il)*m*(it.sup?1.4:1)*.05*(BASE[it.b].sl==='charm'?.5:1));};
