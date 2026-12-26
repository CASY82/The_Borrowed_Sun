/* ===== 사람 그림 — 새벽 · 길동무 · 마을 사람 ===== */
/* 생김새: s 크기, sk 살, hr 머리색, hs 머리모양, tp 윗옷, bt 아랫도리, ap 앞치마, hat 모자, bd 수염, robe 치마자락, bend 굽은 등, pr 손에 든 것, gl 빛 */
const LOOK={
 dawn:{sk:'#e9d3bd',hr:'#d9d3cf',hs:'mid',tp:'#3f6069',bt:'#54443c',coat:1,scarf:'#d9763a',gl:'#ffd9a0'},
 /* 내가 고른 직업의 모습 */
 war:{sk:'#cf9f7c',hr:'#6a3a28',hs:'tail',tp:'#8a3f36',bt:'#4a4048',coat:1,scarf:'#c9a25a',pad:'#9aa2ae',wide:1.12,s:1.03},
 arc:{sk:'#d9b08c',hr:'#7a5636',hs:'short',tp:'#4f7048',bt:'#5a4a3a',coat:1,hat:'cap',hc:'#3f5a3c',quiver:1},
 mag:{sk:'#d8bca4',hr:'#3a3450',hs:'long',tp:'#5a4a86',bt:'#443a68',robe:1,scarf:'#d9b05a',gl:'#ffd9a0'},
 darae:{sk:'#d9ab86',hr:'#3a2a26',hs:'short',tp:'#b5653f',bt:'#5a4a44',ap:'#d8cbb0'},nell:{sk:'#d9ab86',hr:'#3b2c2c',hs:'bun',tp:'#6f7f5a',bt:'#5b4b40',robe:1,ap:'#efe6d6',pr:'ladle'},
 meoru:{sk:'#dcb08c',hr:'#4a352c',hs:'short',tp:'#c8963f',bt:'#4f5a66',hat:'cap',hc:'#6a7f8f',s:.92},miru:{sk:'#cbb0a2',hr:'#6d5a55',hs:'long',tp:'#d99a78',bt:'#7a5a58',robe:1,scarf:'#e8b08c',s:.86},
 jaetu:{sk:'#d8b9a2',hr:'#5a5452',hs:'wild',tp:'#a89a8c',bt:'#6a5f58',ember:1,feet:1.5,s:.8},goram:{sk:'#b98f72',hr:'#d8d4cc',hs:'bald',tp:'#6b4a3a',bt:'#4a3a34',bd:'#dedad2',bend:.35,wide:1.35,s:1.1,ap:'#7a5a44',pr:'mallet'},
 dura:{sk:'#c0906e',hr:'#5a3226',hs:'tail',tp:'#7a4636',bt:'#46403e',ap:'#4a4240',wide:1.25,s:1.12,pr:'hammer'},seori:{sk:'#d4b8a4',hr:'#2c2a30',hs:'braid',tp:'#6f7076',bt:'#4a4a52',mark:1,scarf:'#8d5a42'},
 tesa:{sk:'#d2a684',hr:'#4a3430',hs:'bun',tp:'#3f4a63',bt:'#38384a',robe:1,pr:'book'},pori:{sk:'#dab694',hr:'#7a5636',hs:'short',tp:'#5b6f8a',bt:'#4a4640',pr:'lantern'},
 serafin:{sk:'#cfae98',hr:'#d9d9dc',hs:'long',tp:'#5a4456',bt:'#41343f',robe:1,bend:.2,pr:'cane'},rena:{sk:'#cfae98',hr:'#c4c0be',hs:'bun',tp:'#4f6a6a',bt:'#3a4a4c',robe:1,scarf:'#a8503f',pr:'cane'},
 danu:{sk:'#cda07e',hr:'#3a3230',hs:'short',tp:'#7a6a58',bt:'#4a423c'},ina:{sk:'#cfd8d4',hr:'#3f6f7a',hs:'long',tp:'#8fc0c0',bt:'#4f7f88',robe:1,pr:'shell'},haje:{sk:'#d8d3cc',hr:'#8fa8b4',hs:'mid',tp:'#e2ecec',bt:'#7f9fae',lens:1},
 kkotdam:{sk:'#e0c4ae',hr:'#6a5a78',hs:'bun',tp:'#c4d6da',bt:'#5f7486',robe:1,pr:'book'},mureu:{sk:'#bfa28e',hr:'#77716f',hs:'mid',tp:'#4c484c',bt:'#38353a',robe:1,mark:1,bd:'#8a8482',pr:'lantern'},
 noeul:{sk:'#c4a48c',hr:'#d8d4d0',hs:'bun',tp:'#8a6a5a',bt:'#5a4a4a',robe:1,bend:.45,s:.86},areum:{sk:'#b98a6e',hr:'#4a3028',hs:'long',tp:'#a8664a',bt:'#6a4438',robe:1,ap:'#c9a27a',s:2.3},
 aur:{sk:'#a8887a',hr:'#8a7a70',hs:'wild',tp:'#6a4a44',bt:'#4a3a3a',bd:'#9a8a80',s:2.6,wide:1.25},seon:{sk:'#f0dcc4',hr:'#4a3a34',hs:'mid',tp:'#e8dcc0',bt:'#8a7a68',gl:'#ffe9b8',s:.95},
 kron:{sk:'#b8c4be',hr:'#dfe6e4',hs:'bald',tp:'#4f7f8a',bt:'#3f5f6a',bd:'#e4eae8',bend:.25,pr:'cane'},bori:{sk:'#d0a07c',hr:'#3a2a24',hs:'tail',tp:'#8a4a42',bt:'#4a5464'}};
const NPC_LOOK=[['darae','darae'],['nell','nell'],['meoru','meoru'],['miru','miru'],['jaetu','jaetu'],['goram','goram'],['dura','dura'],['seori','seori'],['tesa','tesa'],['pori','pori'],['serafin','serafin'],['rena','rena'],['danu','danu'],['ina_','ina'],['haje','haje'],['kkot','kkotdam'],['mureu','mureu'],['noeul','noeul'],['areum','areum'],['aur','aur'],['seon_','seon'],['kron','kron'],['bori','bori']];
function lookOf(id){for(const [p,l] of NPC_LOOK)if(id.startsWith(p))return Object.assign({id:l},LOOK[l],id==='jaetu_o'?{s:1.05}:id==='jaetu_b'?{s:1.35}:id==='jaetu_a'?{s:1.7}:id==='jaetu_y'?{s:2.4}:null);
  const n=NPC[id]||{look:'',role:''},h=hashStr(id),r=RNG(h),T=n.look||'';const old=/노인|할머니|늙은|백발|굽은/.test(T+n.name);
  return {id,sk:r.pick(['#d9ab86','#c4966f','#e0bd9c','#b98a6a']),hr:old?'#d4d0cc':r.pick(['#3a2a24','#5a4030','#7a5636','#2e2a30','#8a4a30']),hs:r.pick(['short','mid','bun','tail','long']),tp:r.pick(['#7a5a48','#4f6a6a','#8a4f42','#6f6a50','#54607a','#9a7a4a']),bt:r.pick(['#4a423c','#3f4650','#5a4a44']),
   ap:/앞치마|밀가루|대장|도공/.test(T+n.role)?r.pick(['#cbbd9f','#6a5244','#b8a68a']):null,hat:/모자|두건/.test(T)?'cap':/등불 모자/.test(T)?'cap':null,hc:r.pick(['#8a5a42','#5f6f7a','#7a7a5a']),bd:/수염/.test(T)?(old?'#dedad2':'#6a4a3a'):null,robe:/치마|할머니|여자/.test(T+n.name)?1:0,bend:old?.3:0,s:/아이|열두 살/.test(T+n.name)?.8:1,pr:/물뿌리개/.test(T)?'can':/장부|서류|공책|셈판/.test(T)?'book':/지팡이|장대|갈고리/.test(T)?'cane':/등불|등잔/.test(T)?'lantern':null};}
/* an: idle walk atk cast sit hurt · f: 0~1 */
function human(P,L,an,f){const s=L.s||1;P.sc=s;const w=(L.wide||1),br=Math.sin(f*TAU);let bob=an==='idle'?br*.35:an==='walk'?Math.abs(Math.sin(f*TAU))*1.1:0,sit=an==='sit'?8.5:0,lean=(L.bend||0)*5+(an==='walk'?1:0),st=an==='walk'?Math.sin(f*TAU):0;
  let ar=an==='walk'?-st*.9:0,al=-ar,rz=0,lz=0,tw=0;/* 팔 앞뒤 · 들기 */
  if(an==='atk'){const k=f<.4?f/.4:1-(f-.4)/.6;tw=f<.4?-.7*k:.9*(1-(f-.4)/.6)+.1;rz=f<.4?1.5*k:Math.max(0,1.5-(f-.4)*7);ar=f<.4?-.9*k:1.5;lean+=f<.4?-1:2.5;}
  if(an==='cast'){rz=lz=.75+.25*Math.sin(f*Math.PI);ar=al=1.1;lean-=.5;}if(an==='hurt'){lean=-3;rz=lz=.4;}if(an==='spin'){rz=lz=.35;ar=1.2;al=-1.2;tw=Math.cos(f*TAU)*1.6;}if(an==='roll')return rollMan(P,L,f);
  const hz=12.5+bob-sit,cz=20+bob-sit,hd=27.6+bob-sit-(L.bend||0)*4,lx=lean;
  /* 다리 */
  const ft=(L.feet||1);for(const k of [-1,1]){const sw=st*k*4.4,up=an==='walk'?Math.max(0,Math.cos(f*TAU)*k)*2.2:0;const kx=sit?6:sw*.6+1,fx=sit?9:sw;P.cap(0,k*2.3*w,hz,kx,k*2.4*w,Math.max(3,hz*.5+up*.6),2.1*w,1.8,L.bt);P.cap(kx,k*2.4*w,Math.max(3,hz*.5+up*.6),fx,k*2.5*w,1.6+up,1.8,1.5,L.bt);P.ball(fx+1.1,k*2.5*w,1.4+up,1.9*ft,L.shoe||(L.feet?L.sk:'#3c302a'),.75);}
  /* 몸 */
  if(L.robe){P.cap(lx*.2,0,hz+3,st*.5,0,sit?3:4.5,3.6*w,(4.4+L.robe)*w,L.robe>=1?L.bt:L.tp);}
  if(L.coat)P.cap(lx*.2,0,hz+3,st*.6-.6,0,Math.max(4,hz-3.4),3.8*w,4.9*w,L.tp);
  P.cap(lx*.3,0,hz+1.5,lx,0,cz+1.6,3.9*w,4.1*w,L.tp);
  if(L.ap)P.cap(lx*.3+2.1*w,0,hz-2.5,lx+1.4*w,0,cz,2.7*w,2.3*w,L.ap);
  if(L.scarf){P.ball(lx+.3,0,cz+3.4,3.5*w,L.scarf,.62);P.cap(lx-2.4,1.5,cz+3,lx-5-(an==='walk'?2:0),2.2+br*.6,cz-3,1.4,.9,L.scarf);}
  if(L.lens)P.ball(lx+4,0,cz,1.5,'#bfeef6',1,1);
  if(L.ember)P.ball(lx+3.6,0,cz+.3,1.8+br*.25,'#ff8a3a',1,1);
  if(L.pad)for(const k of [-1,1])P.ball(lx,k*4.9*w,cz+3,2.7,L.pad,.8);
  if(L.quiver){P.cap(lx-3.4,2,cz-4,lx-5.4,-1.6,cz+4.6,1.9,2.1,'#7a5236');for(let i=0;i<3;i++)P.cap(lx-5.4+i*.7,-1.6+i,cz+5,lx-6.3+i*.7,-2+i,cz+8,.6,.7,i%2?'#d9763a':'#efe6d6');}
  /* 팔 */
  const sh=cz+2.2;const arm=(k,sw,up,col)=>{const sx=lx+tw*k*2.2,sy=k*4.6*w,ex=sx+sw*3+up*2.2,ey=k*(5.4*w-up*.6),ez=sh-5+up*5.4,hx=ex+sw*3.4+up*3.2+1,hy=ey-k*(up>.2?1.4:0),hz2=ez-3.6+up*7.2;P.cap(sx,sy,sh,ex,ey,ez,1.9*w,1.6*w,L.tp);P.cap(ex,ey,ez,hx,hy,hz2,1.5*w,1.3*w,col||L.sk);P.ball(hx,hy,hz2,1.6*w,L.sk);return [hx,hy,hz2];};
  const LH=arm(-1,al,lz),RH=arm(1,ar,rz);
  /* 머리 */
  const hx=lx*1.25+.4;P.cap(lx,0,cz+3,hx,0,hd-3,1.7,1.7,L.sk);P.ball(hx,0,hd,4.7,L.sk,1.02);
  if(L.hs!=='bald'){P.ball(hx-1.1,0,hd+1.3,4.95,L.hr,.96);P.ball(hx+.9,0,hd+3,3.9,L.hr,.62);
    if(L.hs==='mid'||L.hs==='long'||L.hs==='braid'){P.cap(hx-2.2,-2.6,hd+.5,hx-2.6,-2.8,hd-(L.hs==='long'?7.5:4),2.5,1.7,L.hr);P.cap(hx-2.2,2.6,hd+.5,hx-2.6,2.8,hd-(L.hs==='long'?7.5:4),2.5,1.7,L.hr);}
    if(L.hs==='long')P.cap(hx-3,0,hd,hx-4,0,hd-9,3,2,L.hr);if(L.hs==='braid')P.cap(hx-3,1,hd-3,hx-3.4,3,hd-12,1.6,1.1,L.hr);if(L.hs==='bun')P.ball(hx-4.2,0,hd+3.4,2.5,L.hr);if(L.hs==='tail')P.cap(hx-3.6,0,hd+2.4,hx-6.8,0,hd-4.4,2,1,L.hr);
    if(L.hs==='wild')for(const q of [[-3,-3,3],[-3,3,3],[-1,0,5.4],[-4.4,0,1],[1,-3,4],[1,3,4]])P.ball(hx+q[0],q[1],hd+q[2],2.1,L.hr);}
  P.dot(hx+4.4,-1.8,hd-.4,'#2a2028',1);P.dot(hx+4.4,1.8,hd-.4,'#2a2028',1);
  if(L.mark)for(let i=0;i<2;i++)P.dot(hx+4.2,-.9+i*1.8,hd+2.2,'#8a8482',1,3);
  if(L.bd){P.ball(hx+2.6,0,hd-3.4,3,L.bd,.9);P.cap(hx+3,0,hd-4,hx+2.6,0,hd-8.5,2.3,1.2,L.bd);}
  if(L.hat==='cap'){P.ball(hx-.2,0,hd+3.4,4.9,L.hc,.62);P.cap(hx+2.5,-2.4,hd+2.7,hx+2.5,2.4,hd+2.7,2.5,2.5,L.hc);}
  /* 손에 든 것 */
  const wp=L.wp||L.pr;if(wp){const a=RH,sw=an==='atk'?(f<.4?-.5:1.1):an==='cast'?.5:0;const tip=(l,up)=>[a[0]+l*Math.sin(.5+sw*1.1),a[1]+(an==='atk'?-l*.15:0),a[2]+(up==null?l*Math.cos(.5+sw*1.1):up)];
    const wc=L.wc||'#8a8f98';if(wp==='hammer'||wp==='mallet'){const t=tip(12);P.cap(a[0]-2,a[1],a[2]-3,t[0],t[1],t[2],.9,.9,'#6a4a34');P.cap(t[0]-.5,t[1]-4,t[2],t[0]-.5,t[1]+4,t[2],3,3,wp==='mallet'?'#d8cdb8':wc);}
    else if(wp==='sword'){const t=tip(15);P.cap(a[0]-1.4,a[1],a[2]-1.6,a[0]+.4,a[1],a[2]+.4,.9,.9,'#5a4030');const q=.18;P.cap(a[0]+(t[0]-a[0])*q,a[1]-2.4,a[2]+(t[2]-a[2])*q,a[0]+(t[0]-a[0])*q,a[1]+2.4,a[2]+(t[2]-a[2])*q,.9,.9,'#c9a25a');P.cap(a[0]+(t[0]-a[0])*.24,a[1],a[2]+(t[2]-a[2])*.24,t[0],t[1],t[2],1.35,.7,wc);}
    else if(wp==='bow'){const b=[LH[0]+(an==='atk'?5:2.5),LH[1]*.4,(an==='atk'||an==='cast'?cz+.6:LH[2]+2)],n=9,pt=i=>{const q=i/n*2-1;return [b[0]+4.6*(1-q*q)-2,b[1],b[2]+q*11.5];};for(let i=0;i<n;i++){const u=pt(i),v=pt(i+1);P.cap(u[0],u[1],u[2],v[0],v[1],v[2],.95,.95,i===4?'#5a4030':wc);}const d=an==='atk'&&f<.45?-5:0,T0=pt(0),T1=pt(n);P.cap(T0[0],b[1],T0[2],T0[0]+d,b[1],b[2],.38,.38,'#efe6d2');P.cap(T0[0]+d,b[1],b[2],T1[0],b[1],T1[2],.38,.38,'#efe6d2');if(d)P.cap(b[0]-7,b[1],b[2],b[0]+6,b[1],b[2],.5,.5,'#d8c8a8');}
    else if(wp==='poker'){const t=tip(13);P.cap(a[0]-1,a[1],a[2]-1,t[0],t[1],t[2],.9,.8,wc);P.ball(t[0],t[1],t[2],1.6,'#ff9a48',1,1);}
    else if(wp==='staff'){const t=tip(13,13);P.cap(a[0],a[1],a[2]-9,a[0]+1,a[1],a[2]+13,1,1,'#7a5a3e');P.cap(a[0]+1,a[1]-2,a[2]+13,a[0]+1,a[1]+2,a[2]+13,1.6,1.6,wc);P.ball(a[0]+1,a[1],a[2]+16,2.4,'#ffb350',1.25,1);}
    else if(wp==='cane'){P.cap(a[0]+1,a[1],a[2]+3,a[0]+2,a[1],0,.9,.9,'#6a4e38');}else if(wp==='lantern'){P.cap(a[0],a[1],a[2],a[0]+1,a[1],a[2]-3,.6,.6,'#4a4038');P.ball(a[0]+1,a[1],a[2]-5,2.3,'#ffc15e',1.15,1);}
    else if(wp==='book'){P.ball(LH[0]+1,LH[1]+1,LH[2]+1,2.6,'#d8c9a0',.8);}else if(wp==='ladle'){P.cap(a[0],a[1],a[2],a[0]+4,a[1],a[2]+7,.8,.8,'#a89a88');P.ball(a[0]+4,a[1],a[2]+8,1.9,'#a89a88');}
    else if(wp==='shell'){P.ball(LH[0]+1,LH[1]+1,LH[2],2.4,'#f0d8c8');}else if(wp==='can'){P.ball(a[0],a[1],a[2]-2,2.8,'#7f9aa4');}}
  if(L.off==='shield'){P.cap(LH[0]+1,LH[1]-1,LH[2]+1,LH[0]+1.6,LH[1]-1.4,LH[2]+1,5,5,L.oc||'#8a7a64');P.ball(LH[0]+2.6,LH[1]-1.8,LH[2]+1,1.8,'#d8cdb0');}
  else if(L.off==='pot'){P.ball(LH[0]+1.5,LH[1],LH[2]+1,3.2,L.oc||'#a8664a',.95);P.ball(LH[0]+1.5,LH[1],LH[2]+4,1.9,'#ff9a48',.8,1);}
  if(L.helm){P.ball(hx-.3,0,hd+2.4,5.2,L.helm,.78);}
}
/* 구르기: 몸을 말아 한 바퀴 */
function rollMan(P,L,f){const a=-f*TAU,c=Math.cos(a),s=Math.sin(a),z=8.5,at=(x,y)=>[x*c-y*s,z+x*s+y*c];const seg=(x0,y0,x1,y1,r0,r1,col)=>{const p=at(x0,y0),q=at(x1,y1);P.cap(p[0],0,p[1],q[0],0,q[1],r0,r1,col);};seg(-2,-2,2,3,5,4.6,L.tp);seg(-1,-4,5,-3,2.6,2.2,L.bt);seg(5,-3,2,-6,2.2,1.8,L.bt);const h=at(4.6,4.4);P.ball(h[0],0,h[1],3.9,L.sk);const g=at(3.4,6);P.ball(g[0],0,g[1],4,L.hr,.9);}
const FR={idle:4,walk:8,atk:6,cast:4,sit:1,hurt:1,spin:6,roll:6};
function humanSprite(L,dir,an,f){const sprite=JArt.human(L,an,f);if(sprite)return sprite;const n=FR[an]||1,k=Math.min(n-1,Math.floor(f*n)),s=L.s||1,W=Math.ceil(46*s+8),H=Math.ceil(50*s+8);
  return art('H'+L.id+(L.key||'')+(L.s||'')+'|'+dir+an+k,W,H,W/2,H-9*s,P=>{P.yaw=dir*Math.PI/4;human(P,L,an,(k+(an==='walk'?0:.5))/n);});}
/* 얼굴 그림(대화창) */
function portrait(L,big){const sprite=JArt.human(L,null,0,true);if(sprite)return sprite;const s=3.1;return art('F'+L.id+(L.key||'')+(L.s||''),84,84,42,46+27*s*CZ*.98,P=>{P.yaw=.62;human(P,Object.assign({},L,{s}),'idle',0);});}
