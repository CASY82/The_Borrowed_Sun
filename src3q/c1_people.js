/* ===== 사람 그림 — 새벽 · 길동무 · 마을 사람 ===== */
/* 생김새: s 크기, sk 살, hr 머리색, hs 머리모양, tp 윗옷, bt 아랫도리, ap 앞치마, hat 모자, bd 수염, robe 치마자락, bend 굽은 등, pr 손에 든 것, gl 빛 */
const LOOK={
 dawn:{sk:'#e9d3bd',hr:'#d9d3cf',hs:'mid',tp:'#3f6069',bt:'#54443c',coat:1,scarf:'#d9763a',gl:'#ffd9a0'},
 /* 내가 고른 직업의 모습 */
 war:{sk:'#cf9f7c',hr:'#6a3a28',hs:'tail',tp:'#8a3f36',bt:'#4a4048',coat:1,scarf:'#c9a25a',pad:'#aab2be',cape:'c#5a2a30',cuff:'m#8a909c',wide:1.1,s:1.03},
 arc:{sk:'#d9b08c',hr:'#7a5636',hs:'short',tp:'#4f7048',bt:'#5a4a3a',coat:1,hat:'cap',hc:'#3f5a3c',quiver:1,cuff:'#6a4630',glove:'#6a4630'},
 mag:{sk:'#d8bca4',hr:'#3a3450',hs:'long',tp:'#5a4a86',bt:'#443a68',robe:1,scarf:'#d9b05a',hood:'c#4a3c78',hoodT:'#d9b05a',trim:'#d9b05a',gl:'#ffd9a0'},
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
/* 두 마디 뼈: A 에서 B 까지, 길이 l1·l2, 굽는 쪽 hint → [가운데 마디, 닿은 끝] */
function ik(A,B,l1,l2,hint){let d=V3.sub(B,A),L=V3.len(d);const m=(l1+l2)*.995;if(L>m){B=V3.add(A,d,m/L);d=V3.sub(B,A);L=m;}const u=V3.mul(d,1/(L||1)),a=(l1*l1-l2*l2+L*L)/(2*L||1),h=Math.sqrt(Math.max(0,l1*l1-a*a)),p=V3.nrm(V3.sub(hint,V3.mul(u,V3.dot(hint,u))));return [V3.add(V3.add(A,u,a),p,h),B];}
/* 몸짓: [때, 오른손, 무기 방향, 왼손, 몸 비틀기, 숙이기, 앞발 벌림]. 손 자리는 어깨 사이 가운데에서 잰다 */
const PK=(r,w,l,tw,ln,st)=>[r,w,l,tw||0,ln||0,st||0];
const POSE={
 sword:{idle:PK([4.6,7.4,-8.6],[.72,.22,.66],[1.6,-7.2,-10.6],-.12),atk:[[0,PK([1,8,-2],[.1,.3,.95],[3,-7,-8],.35,-.04,1)],[.3,PK([-4,7.5,6],[-.72,.25,.62],[6,-6,-5],.95,-.12,2)],[.46,PK([10.5,2.5,1],[.86,-.3,.1],[0,-8,-7],-.35,.26,5)],[.62,PK([6.5,-6,-5.5],[.15,-.92,-.32],[-3,-7.5,-7],-1,.24,5)],[1,PK([4.6,2,-8],[.6,-.3,.5],[1,-7,-10],-.3,.06,2)]],hold:[-4,7,4]},
 hammer:{idle:PK([5,6.6,-9.4],[.35,.2,.92],[1.6,-7.2,-10.6],-.1),atk:[[0,PK([0,7,2],[-.3,.1,.95],[1,-2,1],.3,-.06,1)],[.32,PK([-3,4.5,9.5],[-.82,0,.5],[-1,-2.5,8.5],.35,-.2,2)],[.48,PK([11,1.5,-2],[.86,0,-.42],[9,-2.5,-3],-.1,.42,5.5)],[.68,PK([9.5,1.5,-6],[.7,0,-.7],[7.5,-2.5,-6],-.15,.46,5.5)],[1,PK([5,5,-8],[.5,.1,.8],[3,-5,-9],0,.1,2)]],two:1,hold:[-3,7,4]},
 poker:{idle:PK([4.6,7.2,-8.6],[.6,.1,.8],[1.6,-7.2,-10.6],-.1),atk:[[0,PK([0,7.6,-3],[.8,.1,.5],[3,-7,-8],.4,0,1)],[.32,PK([-5,7,-2],[.97,0,.22],[7,-5,-4],.9,-.1,2)],[.48,PK([12,2,0],[1,-.05,.02],[-2,-8,-7],-.55,.26,5.5)],[.66,PK([9,2,-1],[.96,-.1,.1],[-1,-8,-7],-.4,.18,5)],[1,PK([4.6,6,-8],[.6,.1,.8],[1,-7,-10],0,.04,2)]]},
 bow:{idle:PK([2.2,7,-10.4],[0,0,1],[6,-6.4,-7],.1),atk:[[0,PK([9,-2,-1],[0,0,1],[11,-4,-1],.35,0,1)],[.3,PK([.5,5,-.6],[0,0,1],[12.4,-2.6,-.4],.95,-.05,3)],[.44,PK([-2,6.4,0],[0,0,1],[12.4,-2.6,-.4],1.05,-.05,3)],[.52,PK([-4,8,.6],[0,0,1],[12,-2.6,-.4],1.05,-.08,3)],[1,PK([2,7,-8],[0,0,1],[8,-5,-5],.5,0,1)]]},
 staff:{idle:PK([6,7,-6.4],[.06,.04,1],[2,-7.2,-10.4],-.06),atk:[[0,PK([3,7,-2],[-.1,0,1],[4,-7,-6],.3,-.04,1)],[.3,PK([-1,7.4,3],[-.42,.1,.9],[8,-5,-2],.75,-.12,2)],[.48,PK([11.5,2.4,1],[.62,-.1,.8],[1,-8,-6],-.5,.2,4.5)],[.66,PK([10.5,2.6,0],[.5,-.1,.86],[1,-8,-6],-.4,.16,4.5)],[1,PK([6,6.6,-5],[.1,0,1],[2,-7,-9],0,.02,1)]]},
 none:{idle:PK([1.4,7.1,-11.4],[.5,0,.85],[1.4,-7.1,-11.4]),atk:[[0,PK([-1,7,-3],[.5,0,.85],[3,-6,-6],.4,0,1)],[.32,PK([-4,7,-1],[.5,0,.85],[6,-5,-3],.8,-.08,2)],[.5,PK([11,2,0],[.8,0,.5],[-1,-7,-6],-.5,.25,5)],[1,PK([1.4,7,-10],[.5,0,.85],[1.4,-7,-10],0,0,0)]]}};
const CASTP=PK([7,6.4,5],[.05,.05,1],[9,-6,4],0,-.08,2);
const poseMix=(a,b,t)=>[V3.mix(a[0],b[0],t),V3.nrm(V3.mix(a[1],b[1],t)),V3.mix(a[2],b[2],t),LERP(a[3],b[3],t),LERP(a[4],b[4],t),LERP(a[5],b[5],t)];
function poseAt(K,f){for(let i=1;i<K.length;i++)if(f<=K[i][0]){let t=(f-K[i-1][0])/(K[i][0]-K[i-1][0]);t=t*t*(3-2*t);return poseMix(K[i-1][1],K[i][1],t);}return K[K.length-1][1];}
/* an: idle walk atk cast sit hurt spin · f: 0~1 */
function human(P,L,an,f){if(an==='roll')return rollMan(P,L,f);const s=L.s||1;P.sc=s;const w=L.wide||1,wp=L.wp||L.pr,K=POSE[wp==='mallet'?'hammer':wp]||POSE.none,a=f*TAU,br=Math.sin(a),walk=an==='walk',sit=an==='sit';
  const own=L.pr&&!L.wp;let po=an==='atk'?poseAt(K.atk,f):K.idle;
  if(own&&an!=='atk'){po=PK(L.pr==='cane'?[7,6,-7]:L.pr==='lantern'?[5.6,7.4,-5]:/hammer|mallet/.test(L.pr)?[3.6,7.2,-10]:[5,6.4,-7],/hammer|mallet/.test(L.pr)?[.3,.12,-.94]:[.3,.05,.95],L.pr==='book'?[6,-3.4,-6]:L.pr==='shell'?[6,-3,-6]:[1.4,-7.1,-11.4]);}
  if(an==='cast'){const q=Math.sin(f*Math.PI);po=poseMix(K.idle,CASTP,.72+.28*q);}
  if(an==='hurt')po=PK([3,8,-4],[.4,.4,.8],[4,-8,-4],.3,-.3,-2);
  if(an==='spin'){po=PK([4,10.5,-3],[.16,.98,0],[3,-8.5,-4],0,.12,3);P.yaw-=f*TAU;}
  let [rh,wd,lh,tw,ln,st]=po;ln+=(L.bend||0)*.9;
  if(walk){const q=Math.sin(a),arm=K===POSE.none||own?3.4:1.7;rh=V3.add(rh,[-q*arm,0,Math.abs(q)*.5]);lh=V3.add(lh,[q*3.6,0,Math.abs(q)*.9]);tw+=q*.16;ln+=.1;}
  const bob=an==='idle'?br*.4:walk?Math.cos(a*2)*.8-.3:an==='cast'?-.4:0,hz=17.6+bob-(sit?10.5:0)-Math.abs(st)*.28-(L.bend?1.4:0);
  /* 몸통 좌표: 허리에서 비틀고 숙인다 */
  const cl=Math.cos(ln),sl=Math.sin(ln),ct=Math.cos(tw),sn=Math.sin(tw),hx0=st*.28,TT=(x,y,z)=>{const u=x*ct-y*sn,v=x*sn+y*ct;return [hx0+u*cl+z*sl,v,hz+z*cl-u*sl];},TD=(x,y,z)=>{const u=x*ct-y*sn,v=x*sn+y*ct;return [u*cl+z*sl,v,z*cl-u*sl];},SH=13*(w>1?1.02:1);
  const col=L.tp,cap=(p,q,r0,r1,c,e)=>P.seg(p,q,r0,r1,c,e),el=(p,X,Y,Z,c,b)=>P.ell3(p,X,Y,Z,c,b),E=(x,y,z,rx,ry,rz,c,b)=>P.ell3(TT(x,y,z),TD(rx,0,0),TD(0,ry,0),TD(0,0,rz),c,b);
  const dark=c=>{const k=c[0]==='#'?'':c[0],h=hex(k?c.slice(1):c);return k+'#'+h.map(v=>Math.round(v*.66).toString(16).padStart(2,'0')).join('');},boot=L.shoe||(L.feet?L.sk:'#4a362c'),trim=L.trim||dark(col);
  /* 다리 */
  for(const k of [-1,1]){let fx,fz=0,pt=0;if(sit){fx=10.5;}else if(walk){const t=(f+(k>0?0:.5))%1;if(t<.56)fx=5.4-t/.56*10.8;else{const u=(t-.56)/.44;fx=-5.4+u*10.8;fz=Math.sin(u*Math.PI)*3.6;pt=.5*(1-u)-.35*u;}}else fx=k<0?st:-st*.75;if(an==='idle')fx+=k*.9;
    const hip=[0,k*2.5*w,hz],ft=[fx,k*(2.9*w+(st?.5:0)),2.5+fz];const [kn,en]=ik(hip,ft,8.5,8.3,[1,k*.12,.25]);
    if(!L.robe||sit){cap(hip,kn,2.5*w,1.95*w,L.bt);cap(kn,en,1.9*w,1.5*w,L.bt);const m=V3.mix(kn,en,.45);cap(m,en,1.8*w,1.65,boot);P.torus(V3.mix(kn,en,.42),V3.sub(en,kn),1.45*w,.7,dark(boot),8);}
    const ff=(L.feet||1);P.ell(en[0]+1.5,en[1],en[2]-1-(pt>0?pt:0),3.1*ff,1.75*ff,1.5,boot,pt);}
  /* 치마·두루마기·긴 옷자락 */
  const sway=walk?Math.sin(a)*1.2:br*.25,wst=TT(0,0,2.5),sk=(z1,r0x,r0y,r1x,r1y,c,nf,open)=>P.surf((u,v)=>{const t=(open?.08+u*.84:u)*TAU,q=1+Math.cos(t*nf)*.075*v,X=Math.cos(t),Y=Math.sin(t),z=LERP(wst[2],z1,v);return [LERP(wst[0],-.4+hx0*.4,v)+X*LERP(r0x,r1x,v)*q+(X<0?-1:.4)*sway*v*(X<0?1.1:.6)+(walk&&X>0?Math.abs(br)*1.8*v:0),Y*LERP(r0y,r1y,v)*q*w,z+(v>.9?Math.cos(t*nf)*.25:0)];},20,5,c);
  if(L.robe){sk(sit?2:1.6,3.3,3.9,5.1+L.robe*.5,5.5+L.robe*.5,L.bt,7);if(L.robe>=1)sk(sit?5:8.2,3.5,4.1,5,5.5,col,6,1);}
  else if(L.coat)sk(sit?7:9,3.5,4.1,4.8,5.3,col,6,1);else P.ell3([hx0*.3,0,hz+.6],[3.2,0,0],[0,3.9*w,0],[0,0,2.8],L.bt);
  /* 몸통: 허리 · 가슴 · 어깨 */
  E(0,0,3.6,3.1,3.8*w,4,col);E(.25,0,9.2,3.55*w,4.5*w,5.2,col);cap(TT(-.2,-3.6*w,12),TT(-.2,3.6*w,12),2.3*w,2.3*w,col);
  if(L.coat||L.wp){P.surf((u,v)=>TT(3.5*w*Math.cos((u-.5)*.5)+.35,(u-.5)*1.7,3+v*9.6),2,3,trim);}
  P.surf((u,v)=>{const t=u*TAU;return TT(Math.cos(t)*3.65,Math.sin(t)*4.35*w,1.6+v*1.9);},14,1,L.belt||'#5a3d2a');P.eye(TT(4,0,2.6),'#e0b860',2,2,TD(1,0,0),1.6);
  if(L.ap){P.surf((u,v)=>{const t=(u-.5)*2;return v<.45?TT(3.9*w-t*t*1.1,t*3*w,11.4-v*18):[wst[0]+4.6+(v-.45)*2.6-t*t*1.6+(walk?Math.abs(br)*2*(v-.45):0),t*4.1*w,LERP(wst[2]+.6,9,(v-.45)/.55)];},6,6,L.ap);}
  if(L.lens)P.ell3(TT(4,0,9),TD(.9,0,0),TD(0,1.9,0),TD(0,0,1.9),'g#bfeef6',.1);if(L.ember){P.ball(...TT(3,0,9),2.3+br*.2,'#ff8a3a',1,1);P.ball(...TT(4,0,9),1.2,'#ffe08a',1,1);}
  /* 어깨 가리개 망토(전사) */
  if(L.cape)P.surf((u,v)=>{const t=u-.5,b=v*v,p=TT(-3.4-Math.cos(t*3)*.6,t*9*w,13.2-v*2);return [p[0]-b*(walk?6.5:2.4)-Math.sin(t*9+a*(walk?1:.5)+v*3)*.9*v,p[1]*(1+v*.35),LERP(p[2],walk?9:6.5,v)];},10,7,L.cape);
  if(L.quiver){const q0=TT(-4.4,2.6,1.5),q1=TT(-5.2,-3.4,13);cap(q0,q1,1.9,2.2,'#7a5236');P.torus(q1,V3.sub(q1,q0),1.9,.6,'#c9a25a',8);P.torus(V3.mix(q0,q1,.25),V3.sub(q1,q0),1.9,.5,'#4a3020',8);for(let i=0;i<4;i++){const d=V3.nrm(V3.sub(q1,q0)),b=V3.add(V3.add(q1,d,.5),[(i%2)*1.2-.6,(i>>1)*1.4-.7,0]);cap(b,V3.add(b,d,3.4),.45,.45,'#d8c8a8');P.blade(V3.add(b,d,1.8),V3.add(b,d,4.6),[i%2,1,0],1.1,.3,i%2?'#d9763a':'#efe6d6',.8);}cap(TT(3.4,-3.4,10.4),TT(-3,3,4),.7,.7,'#5a3d2a');P.surf((u,v)=>TT(3.95-Math.abs(u-.5)*.8,-3.4+u*7+v*1,11.4-u*8.4-v*1.3),6,1,'#5a3d2a');}
  /* 팔 */
  const arm=(k,t)=>{const S=TT(-.1,k*5*w,12.1),T=V3.add(TT(0,0,SH-1),TD(t[0],t[1],t[2])),[eb,hd]=ik(S,T,6.5,6.3,TD(-.7,k*.42,-.6));cap(S,eb,2.15*w,1.75*w,col);cap(eb,hd,1.8*w,1.35*w,L.sleeve||col);cap(V3.mix(eb,hd,.52),V3.mix(eb,hd,.96),1.75*w,1.6*w,L.cuff||trim);P.ell3(V3.add(hd,V3.nrm(V3.sub(hd,eb)),.9),[1.6*w,0,0],[0,1.5*w,0],[0,0,1.6*w],L.glove||L.sk);return V3.add(hd,V3.nrm(V3.sub(hd,eb)),.9);};
  const RH=arm(1,rh);if(K.two&&an==='atk')lh=V3.add(rh,wd,3.4);const LH=arm(-1,lh);
  if(L.pad)for(const k of [-1,1]){const q=TT(-.2,k*5.5*w,13);P.ell3(q,TD(2.9,0,0),TD(0,2.7,k*-.7),TD(0,k*.55,2.4),'m'+L.pad);P.ell3(V3.add(q,TD(.1,k*.9,-1.5)),TD(2.5,0,0),TD(0,2.2,0),TD(0,0,1.5),'m'+L.pad);}
  if(L.scarf){P.torus(TT(.3,0,14.2),TD(.12,0,1),2.7*w,1.35,L.scarf,12);if(!L.cape){const q=TT(-2.6,1.4,14),e=walk?5.5:1.6;P.surf((u,v)=>[q[0]-v*e-.5,q[1]+(u-.5)*2.6+Math.sin(v*4+a)*.7,q[2]-v*(walk?5.6:8)],2,5,L.scarf);}else{P.surf((u,v)=>TT(3.6+v*.5,-1.4+(u-.5)*2.6,13.6-v*4.6),2,2,L.scarf);}}
  /* 머리 */
  const hl=(L.bend||0)*3.6,hc=TT(.9-ln*1.2,0,19.3-hl*.3),hy=tw*.55,cy=Math.cos(-hy+0),yx=(x,y,z)=>{const c2=Math.cos(tw*.4),s2=Math.sin(tw*.4),pb=ln*.35;return [hc[0]+(x*c2-y*s2)+z*pb,hc[1]+x*s2+y*c2,hc[2]+z-x*pb];},H=(x,y,z,rx,ry,rz,c,b)=>{const o=yx(0,0,0);return P.ell3(yx(x,y,z),V3.sub(yx(rx,0,0),o),V3.sub(yx(0,ry,0),o),V3.sub(yx(0,0,rz),o),c,b);},hs=(p,q,r0,r1,c)=>cap(yx(...p),yx(...q),r0,r1,c);
  cap(TT(-.2,0,13),yx(-.6,0,-2.6),1.75,1.6,L.sk);H(0,0,0,3.75,3.45,4.05,L.sk,.17);H(1.1,0,-2.1,2.5,2.35,2,L.sk,.15);P.ell3(yx(3.85,0,-.7),[.8,0,0],[0,.7,0],[0,0,.8],L.sk,.25);for(const k of [-1,1])P.ball(...yx(-.3,k*3.5,-.5),.95,L.sk);
  const hr=L.hr,swh=walk?Math.sin(a*2)*.6:br*.3;
  if(L.hs!=='bald'&&!L.hood){H(-1.15,0,1,4,3.95,4.1,hr);H(-.1,0,3.1,3.5,3.6,1.9,hr);for(const k of [-1,1])H(1.6,k*2.2,3,1.6,1.5,1.3,hr);H(2.5,-.9,3.25,1.1,1.5,.9,hr);for(const k of [-1,1])hs([.3,k*3.55,1.4],[.5,k*3.6,-1.6],1,.55,hr);
    if(L.hs==='mid'||L.hs==='long'||L.hs==='braid'){const z=L.hs==='long'?-9.5:-4.4;P.surf((u,v)=>{const t=(u-.5)*3.5;return yx(-Math.cos(t)*(4.1+v*.7)-.3-v*(walk?1.6:.2),Math.sin(t)*(4+v*.4)+swh*v*.5,1+v*z+Math.cos(t*6)*.5*v);},12,4,hr);if(L.hs==='long')for(const k of [-1,1])hs([.9,k*3.5,.6],[1.6,k*3.7,-7.4],1.25,.6,hr);}
    if(L.hs==='braid'){for(let i=0;i<5;i++)P.ball(...yx(-4.2-(walk?i*.35:0),.5+swh*i*.3,-2.4-i*2.4),1.7-i*.17,hr);P.ball(...yx(-4.4,.5+swh*1.4,-14),.9,'#b0563c');}
    if(L.hs==='bun'){P.ball(...yx(-4.6,0,1.8),2.4,hr);P.torus(yx(-3.6,0,1.5),[1,0,-.6],1.7,.5,'#b0563c',8);}
    if(L.hs==='tail'){P.ball(...yx(-4,0,2.4),1.6,hr);hs([-4.6,0,2.2],[-6.2-(walk?1.6:0),swh,-2.6],1.7,1.4,hr);hs([-6.2-(walk?1.6:0),swh,-2.6],[-6.4-(walk?3:0),swh*1.8,-7],1.4,.5,hr);}
    if(L.hs==='wild')for(const q of [[-3,-3,3.4],[-3,3,3.4],[-1,0,6],[-5,0,1.6],[2,-2.6,4],[2,2.6,4],[-4,-2.4,-1],[-4,2.4,-1],[.6,1.6,5.4]])P.gem(yx(q[0]*.5,q[1]*.5,q[2]*.5),yx(q[0]*1.45,q[1]*1.45,q[2]*1.3),2,0,5,hr);}
  const fw=TD(1,0,0),ec=L.ec||'#2a2028';for(const k of [-1,1]){P.eye(yx(3.5,k*1.55,.1),ec,1,2,V3.add(fw,[0,k*.35,0]));}
  if(L.mark)for(const k of [-1,1])P.eye(yx(3.6,k*.9,2),'#8a8482',1,1,fw,3);
  if(L.bd){H(2,0,-3.3,2.3,2.7,1.9,L.bd);P.gem(yx(2.2,0,-3),yx(2.7,0,-9),2.3,0,6,L.bd);for(const k of [-1,1])hs([3.4,k*.4,-1.5],[3,k*2.4,-2.6],.8,.5,L.bd);}
  if(L.hood){const hc2=L.hood;H(-1.2,0,.6,4.7,4.6,5,hc2);P.torus(yx(1.6,0,.2),V3.sub(yx(1,0,.12),yx(0,0,0)),3.9,1.05,L.hoodT||dark(hc2),16);hs([-3,0,3],[-7,0,-.6],2.4,.6,hc2);}
  if(L.hat==='cap'){const c=L.hc||'#6a7f8f';H(-.5,0,2.9,4.5,4.35,3,c);P.torus(yx(-.3,0,2),V3.sub(yx(.05,0,1),yx(0,0,0)),3.7,.9,dark(c),14);if(L.quiver){P.surf((u,v)=>{const t=(u-.5)*2.6;return yx(2.2+Math.cos(t)*(1.2+v*3.4),Math.sin(t)*(3+v*.9),2.4-v*.5);},8,2,c);const q=yx(-1,3.6,4);cap(q,V3.add(q,[-4.6,1.4,4.4]),.6,.3,'#f0e6d2');P.blade(V3.add(q,[-.8,.3,.8]),V3.add(q,[-6,1.8,5.6]),[0,0,1],1.3,.3,'#d9763a',2);}else P.surf((u,v)=>{const t=(u-.5)*2.2;return yx(2+Math.cos(t)*(1.4+v*3),Math.sin(t)*3,2.3-v*.4);},6,2,c);}
  if(L.helm){const c='m'+L.helm;H(-.35,0,1.5,4.5,4.3,4.2,c);P.torus(yx(0,0,1.1),V3.sub(yx(.08,0,1),yx(0,0,0)),4,.85,'m'+dark(L.helm),16);hs([-4,0,3.4],[2,0,5.7],.9,.8,c);hs([3.9,0,2.2],[4.3,0,-.6],.7,.5,c);for(const k of [-1,1])H(.2,k*3.7,-1.4,1.9,.8,2.4,c);}
  /* 손에 든 것 */
  if(wp){const d=an==='spin'?wd:TD(...wd),at=(t,o)=>V3.add(RH,d,t),wc=L.wc||'#a8b0bc',sd=V3.nrm(V3.cross(d,TD(0,1,0))),mt='m'+wc;
    if(wp==='sword'){cap(at(-2.6),at(2.2),.85,.85,'#5a3a2a');P.ball(...at(-3.2),1.25,'m#d8ae58');P.gem(V3.add(at(2.4),sd,-3.6),V3.add(at(2.4),sd,3.6),1,1,6,'m#d8ae58');P.blade(at(2.8),at(19.5),sd,1.9,.8,mt,3.6);}
    else if(wp==='hammer'||wp==='mallet'){const c=wp==='mallet'?'#d8cdb8':mt,l=an==='atk'||L.wp?14:6.6,hk=L.wp?1:.72;cap(at(-4),at(l),.95,.95,'#7a5238');for(const q of [-3,0,3])P.torus(at(q),d,.9,.4,'#4a3020',6);const h=at(l+.4);P.obx(h,V3.mul(sd,5.2*hk),V3.mul(V3.cross(d,sd),2.9*hk),V3.mul(d,3.1*hk),c);for(const k of [-1,1])P.obx(V3.add(h,sd,k*5*hk),V3.mul(sd,.9),V3.mul(V3.cross(d,sd),3.5*hk),V3.mul(d,3.7*hk),c);P.ball(...at(l+3.4),1,'m#d8ae58');}
    else if(wp==='poker'){cap(at(-5),at(12),.85,.8,'m#6a6470');P.torus(at(-5.6),sd,1.3,.55,'m#d8ae58',8);P.blade(at(12),at(19),sd,1.8,1,'e#ff9a48',4);P.gem(at(13),V3.add(at(15.5),sd,3.6),.9,0,5,'e#ff9a48');P.torus(at(11.6),d,1,.7,mt,8);}
    else if(wp==='staff'){const b=at(-13.5);cap(b,at(11),.85,1.05,'#7a5438');for(const q of [-3,9.6])P.torus(at(q),d,1,.55,'m#d8ae58',8);const c=at(15.4),v=V3.cross(d,sd);for(const k of [-1,1]){const p=V3.add(at(11),sd,k*3.2),q=V3.add(at(18.4),sd,k*2.7);cap(at(10.6),p,.9,.8,mt);cap(p,V3.add(at(15),sd,k*4),.8,.7,mt);cap(V3.add(at(15),sd,k*4),q,.7,.35,mt);cap(at(11),V3.add(at(14),v,k*3),.7,.4,mt);}P.ball(...c,2.9+br*.15,'#ffb350',1,1);P.ball(...V3.add(c,[.8,0,1.2]),1.4,'#fff2c0',1,1);}
    else if(wp==='bow'){const o=LH,X=TD(1,0,0),Z=V3.nrm(V3.add([0,0,1],X,an==='atk'?0:.18)),aim=an==='atk',n=10,pt=i=>{const q=i/n*2-1,c=Math.abs(q);return V3.add(V3.add(o,Z,q*13.5),X,2.6-6.2*c*c+(c>.86?(c-.86)*17:0));};for(let i=0;i<n;i++){const r=t=>1.25-Math.abs(t/n*2-1)*.6;cap(pt(i),pt(i+1),r(i),r(i+1),i===4||i===5?'#5a3a2a':mt);}P.ball(...pt(0),.9,'m#d8ae58');P.ball(...pt(n),.9,'m#d8ae58');const pull=aim&&f>.12&&f<.47,sx=pull?RH:V3.add(o,X,-2.4);cap(pt(0),sx,.34,.34,'#f3ead8');cap(sx,pt(n),.34,.34,'#f3ead8');if(pull){const e=V3.add(o,X,7);cap(sx,e,.5,.5,'#d8c8a8');P.blade(e,V3.add(e,X,3.4),[0,0,1],1.3,.6,'m#d8dce4',3);P.blade(V3.add(sx,X,2.4),V3.add(sx,X,-1),[0,0,1],1.3,.3,'#d9763a',1);}}
    else if(wp==='cane'){cap(V3.add(RH,[.4,0,3.4]),[RH[0]+2,RH[1],.6],.95,.8,'#7a5438');P.torus(V3.add(RH,[-1,0,3.6]),[0,1,0],1.5,.8,'#7a5438',8,0,.6);}
    else if(wp==='lantern'){const q=V3.add(RH,[.4,0,-5.4]);cap(RH,V3.add(RH,[.4,0,-2.4]),.45,.45,'#4a4038');P.gem(V3.add(q,[0,0,2]),V3.add(q,[0,0,4]),2.6,.6,6,'m#6a5a48');P.ball(...q,2.1,'#ffc15e',1.1,1);for(let i=0;i<4;i++){const t=i/4*TAU+.4;cap(V3.add(q,[Math.cos(t)*2.2,Math.sin(t)*2.2,2]),V3.add(q,[Math.cos(t)*2.2,Math.sin(t)*2.2,-2.2]),.4,.4,'#4a4038');}P.gem(V3.add(q,[0,0,-3]),V3.add(q,[0,0,-2]),2.5,2.5,6,'m#6a5a48');}
    else if(wp==='book'){const q=V3.add(LH,[1.4,1.2,1.6]);P.obx(q,[2.2,0,1],[0,3,0],[-.35,0,.8],'#8a4a3a');P.obx(V3.add(q,[-.3,0,.9]),[1.9,0,.9],[0,2.6,0],[-.15,0,.35],'#efe2c0');}
    else if(wp==='ladle'){cap(RH,V3.add(RH,[4,0,7]),.7,.6,'m#a89a88');P.ell3(V3.add(RH,[4.6,0,8]),[2,0,0],[0,2,0],[0,0,1.5],'m#a89a88');}
    else if(wp==='shell')P.gem(V3.add(LH,[1,1,-1]),V3.add(LH,[2,1,4]),3.2,.6,7,'#f0d8c8');
    else if(wp==='can'){P.cyl(RH[0],RH[1],RH[2]-5,RH[2]-.6,2.6,2.3,'m#7f9aa4');cap(V3.add(RH,[2,0,-4]),V3.add(RH,[6,0,0]),.8,.9,'m#7f9aa4');}}
  if(L.off==='shield'){const n=V3.nrm(TD(.8,-.55,.05)),u=V3.nrm(V3.cross(n,[0,0,1])),v=V3.cross(u,n),c=V3.add(LH,n,1.8),oc=L.oc||'#8a5a42';P.surf((i,j)=>{const t=i*TAU,r=j*6.1;return V3.add(V3.add(V3.add(c,u,Math.cos(t)*r*.88),v,Math.sin(t)*r*(Math.sin(t)*(v[2]>0?1:-1)<0?1.22:1)),n,1.5*(1-j*j));},16,3,oc);P.surf((i,j)=>{const t=i*TAU,r=5.4+j*1.1;return V3.add(V3.add(V3.add(c,u,Math.cos(t)*r*.88),v,Math.sin(t)*r*(Math.sin(t)*(v[2]>0?1:-1)<0?1.22:1)),n,.9-j*.5);},18,1,'m#c8ccd4');P.ell3(V3.add(c,n,1.8),V3.mul(n,1.3),V3.mul(u,2),V3.mul(v,2),'m#d8ae58');}
  else if(L.off==='pot'){const q=V3.add(LH,[1.6,.4,1.6]),c=L.oc||'#a8664a';P.ell(q[0],q[1],q[2],3.3,3.3,2.9,c);P.torus(V3.add(q,[0,0,2.4]),[0,0,1],2.2,.8,dark(c),10);P.ball(q[0],q[1],q[2]+3.4,1.9,'#ff9a48',1,1);P.gem(V3.add(q,[0,0,3.4]),V3.add(q,[br*.6,0,8]),1.7,0,5,'e#ffc060');}
}
/* 구르기: 몸을 말아 한 바퀴 */
function rollMan(P,L,f){P.sc=L.s||1;const a=-f*TAU,c=Math.cos(a),s=Math.sin(a),z=8.6,at=(x,y,k)=>[x*c-y*s,k||0,z+x*s+y*c],E=(x,y,rx,ry,rz,col,k)=>P.ell3(at(x,y,k),[rx*c,0,rx*s],[0,ry,0],[-rz*s,0,rz*c],col);
  E(-1,0,5,4.4,6,L.tp);E(-3.4,0,2.6,3.6,5,L.cape||L.tp);for(const k of [-1,1]){const h=at(-.5,-5,k*2.5),n=at(6,-1.6,k*2.8),e=at(2.6,-7.4,k*2.8);P.seg(h,n,2.6,2.2,L.bt);P.seg(n,e,2.1,1.8,L.shoe||'#4a362c');P.seg(at(1,3.6,k*4.6),at(6.4,-.6,k*3.8),1.9,1.5,L.tp);P.ball(...at(6.6,-1.4,k*3),1.5,L.sk);}
  E(4,5,3.5,3.4,3.7,L.sk);E(2.8,6.2,3.9,3.8,3.8,L.helm?'m'+L.helm:L.hood||L.hr);if(L.pad)for(const k of [-1,1])P.ball(...at(0,4,k*5),2.6,'m'+L.pad);}
const FR={idle:6,walk:10,atk:9,cast:5,sit:1,hurt:1,spin:12,roll:8};
/* 그림 방향은 16쪽: dir 은 8쪽 기준이라 .5 단위도 된다 */
function humanSprite(L,dir,an,f){const n=FR[an]||1,k=Math.min(n-1,Math.floor(f*n)),s=L.s||1,W=78*s+10,H=74*s+10;
  return art('H'+L.id+(L.key||'')+(L.s||'')+'|'+dir+an+k,W,H,W/2,H-16*s-4,P=>{P.yaw=dir*Math.PI/4;human(P,L,an,(k+(an==='walk'?0:.5))/n);});}
/* 얼굴 그림(대화창) */
function portrait(L,big){const sprite=JArt.human(L,null,0,true);if(sprite)return sprite;const s=2.9;return art('F'+L.id+(L.key||'')+(L.s||''),84,84,42,46+36.5*s*CZ*.98,P=>{P.yaw=Math.PI/4;human(P,Object.assign({},L,{s}),'idle',0);});}
