/* ===== 땅 만들기 — 지역마다 옆으로 긴 지도 한 장 · 지역끼리 잇는 길 · 무작위 던전 =====
   world.json 의 자리는 큰 지도(원 안 · 재의 바다) 위의 점이다. 여기서 지역마다 왼쪽→오른쪽 한 줄로 펴고,
   모든 자리를 {map: 지역, x: 오른쪽으로 몇 칸, y: 발 디디는 높이(아래가 큼)} 로 바꾼다. 원래 점은 om·ox·oy 에 남긴다. */
const W=WORLD,byId=a=>Object.fromEntries(a.map(x=>[x.id,x]));
const REG=byId(W.regions),TOWN=byId(W.towns),POST=byId(W.posts),PLACE=Object.assign({},TOWN,POST),FIELD=byId(W.fields),DGN=byId(W.dungeons),MOB=byId(W.mobs),BOSS=byId(W.bosses);
const NPC={};for(const p of [...W.towns,...W.posts])for(const n of p.npcs){NPC[n.id]=n;n.place=p.id;n.map=p.map;}
/* 땅 결: 지역마다 바닥 무늬와 놓이는 것 */
const KIND={r_lusen:'sand',r_yoram:'stone',r_iren:'shoal',r_salt:'salt',r_kanon:'slab',r_bella:'moss',r_eira:'snow',r_on:'white',r_nox:'soil',r_ran:'glass',r_tiel:'snow',r_root:'root',r_black:'scorch',r_ribs:'sand',r_wheat:'wheat',
 a_gate:'ash',a_drift:'ash',a_wake:'ash',a_geumeum:'slab',a_grand:'cinder',a_palms:'ash',a_bones:'ash',a_naru1:'clay',a_naru36:'clay',a_shard:'cinder',a_empty:'ash',a_gama:'clay'};
const SCATTER={sand:[['rock',5],['reed',5],['drift',2],['bush',3]],stone:[['rock',7],['bonepost',2],['cradle',2],['bush',1]],shoal:[['coral',7],['rock',3],['reed',2]],salt:[['saltpillar',6],['rock',3],['heatstone',2]],
 slab:[['rock',4],['lampdead',2],['bush',2],['wallbit',3]],moss:[['tree',9],['wisteria',4],['bush',5],['fern',4]],snow:[['pine',8],['icerock',4],['rock',2]],white:[['whitecol',4],['whitebit',5]],soil:[['redreed',7],['seedpod',3],['rock',3]],
 glass:[['lens',5],['glassrock',6]],root:[['skyroot',7],['mushroom',4],['bush',2]],scorch:[['glasslump',4],['burnt',5],['rock',3]],wheat:[['wheat',12],['scare',1],['rock',1]],ash:[['ashmound',5],['oar',2],['palm',2],['driftjar',2]],
 cinder:[['sunpiece',5],['ashmound',3],['cinderrock',4]],clay:[['clayrock',6],['handwall',2],['potbits',4]]};
/* 높낮이: 지역마다 얼마나 울퉁불퉁한가 */
const RELIEF={sand:1.6,stone:3.6,shoal:1.4,salt:.9,slab:2.2,moss:2.8,snow:3.2,white:1.2,soil:2,glass:2.4,root:3.4,scorch:2.4,wheat:1.4,ash:2.6,cinder:3.4,clay:3.4};
const BASEY=26,MAPH=36,JUMPV=21.4,GRAV=52;/* 뛰면 4.4칸 오른다 */
/* 지역 이웃: 원 안은 1·2탄 포탈이 잇던 대로(OLDLINK), 재의 바다는 두 지역을 지름으로 하는 동그라미 안에 다른 지역이 없으면 길이 있다 */
const LINKS={};for(const r of W.regions)LINKS[r.id]=[];
(function(){const L=W.regions,D=(a,b)=>hyp(a.x-b.x,a.y-b.y);for(const a of L)for(const b of L){if(a===b||a.map!==b.map||a.map==='in')continue;const cx=(a.x+b.x)/2,cy=(a.y+b.y)/2,q=D(a,b)/2;if(L.some(c=>c!==a&&c!==b&&c.map===a.map&&hyp(c.x-cx,c.y-cy)<q))continue;LINKS[a.id].push({to:b.id,dx:b.x-a.x,dy:b.y-a.y});}
  for(const [a,sa,b,sb] of OLDLINK){const A=ATLAS.in.at[a],B=ATLAS.in.at[b],dx=B[0]-A[0],dy=B[1]-A[1];LINKS[a].push({to:b,dx,dy,side:sa||undefined});LINKS[b].push({to:a,dx:-dx,dy:-dy,side:sb||undefined});}
  LINKS.r_on.push({to:'a_gate',dx:-99,dy:0,gate:1,side:-1});LINKS.a_gate.push({to:'r_on',dx:99,dy:0,gate:1});})();
const SITES={},RW0={},GROUND={},JOIN={};let place2=null;
(function flatten(){
  const RS=W.regions.map(r=>({id:r.id,map:r.map,x:r.x,y:r.y,r:r.r}));const near=(map,x,y)=>{let b=null,bd=1e9;for(const r of RS){if(r.map!==map)continue;const d=hyp(r.x-x,r.y-y)/r.r;if(d<bd){bd=d;b=r;}}return b.id;};
  const S0={};for(const r of W.regions)S0[r.id]=[];const QS=[...W.mainQuests,...W.sideQuests],objs=[];for(const q of QS)for(const o of q.objectives)if(o.at&&(o.at.map==='in'||o.at.map==='ash'))objs.push(o);
  const add=(r,k,id,x,y,R0,hw,o)=>{const s=Object.assign({k,id,ox:x,oy:y,R0,hw},o);S0[r].push(s);return s;};
  const slots=p=>{const seen=new Set();for(const n of p.npcs)seen.add(n.x+','+n.y);return seen.size;};
  for(const p of W.towns)add(near(p.map,p.x,p.y),'town',p.id,p.x,p.y,p.r,(slots(p)+5)*1.5+4);
  for(const p of W.posts)if(p.map==='in'||p.map==='ash')add(near(p.map,p.x,p.y),'post',p.id,p.x,p.y,p.r,(slots(p)+3)*1.5+2);
  for(const f of W.fields)add(f.region,'field',f.id,f.x,f.y,f.r,Math.round(f.r*2.1),{climb:/climb|stack/.test(f.gimmick.type)});
  for(const d of W.dungeons)if(d.id!=='d_door')add(near(d.entrance.map,d.entrance.x,d.entrance.y),'cave',d.id,d.entrance.x,d.entrance.y,2,4);
  const inSite=(r,x,y,e)=>S0[r].find(s=>hyp(s.ox-x,s.oy-y)<s.R0+e);
  for(const b of W.bosses)if(b.at&&b.at.x){const r=near(b.at.map,b.at.x,b.at.y);if(!S0[r].some(s=>s.k==='field'&&hyp(s.ox-b.at.x,s.oy-b.at.y)<4))add(r,'boss',b.id,b.at.x,b.at.y,b.at.r+1,15);}
  add('r_yoram','kiln','kilnsite',188,224,9,14);
  for(const d of W.discoveries){const r=near(d.map,d.x,d.y);if(!inSite(r,d.x,d.y,2))add(r,'find',d.id,d.x,d.y,1.5,1.8);}
  /* 다른 지역으로 가는 길: 가장 왼쪽·오른쪽은 지도 끝, 나머지는 중간의 갈림길 */
  for(const r of W.regions){const L=LINKS[r.id].slice().sort((a,b)=>a.dx/hyp(a.dx,a.dy)-b.dx/hyp(b.dx,b.dy));const l=L[0],e=L[L.length-1];if(r.map!=='in'){if(l.dx<0)l.side=-1;if(e!==l&&(e.dx>0||l.side)||!l.side)e.side=1;}for(const k of L)if(!k.side){const q=hyp(k.dx,k.dy);k.site=add(r.id,'way',r.id+'>'+k.to,r.x+k.dx/q*r.r*.55,r.y+k.dy/q*r.r*.55,2,3,{link:k});}}
  const key=s=>s.ox+s.oy*.22;
  for(const r of W.regions){const old=OLDREG[r.id],J=old&&joinOld(r.id);if(old){JOIN[r.id]=J;for(const s of S0[r.id]){const p=s.k==='way'?old.way[s.link.to]:old.at[s.id];if(!p)throw new Error('자리 없음 '+r.id+' '+s.id);s.X=J.pos(p);if(p[2]){s.k0=p[2]/s.hw;s.hw=p[2];}}}
    const L=S0[r.id].sort((a,b)=>old?a.X-b.X:key(a)-key(b));r.om=r.map;r.ox=r.x;r.oy=r.y;let x=9;if(!old)for(const s of L){const g=s.k==='find'?1.6:s.k==='way'||s.k==='cave'?5:9;x+=g;s.X=x+s.hw;x+=s.hw*2+(s.k==='find'?1.6:s.k==='way'||s.k==='cave'?5:9);}
    const w=old?J.w:Math.ceil(Math.max(x+9,70));SITES[r.id]=L;RW0[r.id]=w;r.map=r.id;r.x=w/2;r.y=BASEY;
    /* 땅 높이: 0.5칸마다. 마을·우두머리 자리는 평평하게 */
    const n=w*2+1,g=new Float32Array(n),A=RELIEF[KIND[r.id]],sd=hashStr(r.id)&4095;const raw=q=>BASEY-(fbm(q*.045,3.3,sd)-.5)*A*3.4-(vnoise(q*.16,7.7,sd)-.5)*A*.5;
    for(let i=0;i<n;i++){const q=i/2;if(old){g[i]=BASEY-J.hAt(q)-vnoise(q*.09,5.5,sd)*.45;continue;}let y=raw(q);for(const s of L){const flat=s.k==='town'||s.k==='post'||s.k==='boss'||s.k==='kiln'||s.k==='cave'||s.k==='way';if(!flat)continue;const d=Math.abs(q-s.X)-s.hw;if(d<6){const u=CL(d/6,0,1),v=u*u*(3-2*u);y=raw(s.X)*(1-v)+y*v;}}g[i]=y;}GROUND[r.id]=g;
    for(const k of LINKS[r.id])k.x=k.side===-1?1.6:k.side===1?w-1.6:k.site.X;}
  const gAt=(r,x)=>{const g=GROUND[r],i=CL(x*2,0,g.length-1.001),k=Math.floor(i);return g[k]+(g[k+1]-g[k])*(i-k);};
  /* 큰 지도의 점 → 지역 지도의 자리 */
  place2=(map,x,y,rid)=>{const r=rid||near(map,x,y),L=SITES[r];let b=null,bd=1e9;for(const s of L){if(s.k==='way')continue;const d=hyp(s.ox-x,s.oy-y)-s.R0;if(d<bd){bd=d;b=s;}}const u=((x-b.ox)+(y-b.oy)*.3)/(b.R0*1.1),X=b.X+CL(u,-1,1)*(b.hw-1.2);return {map:r,x:X,y:gAt(r,X),site:b};};
  const mv=(o,p)=>{o.om=o.map;o.ox=o.x;o.oy=o.y;o.map=p.map;o.x=p.x;o.y=p.y;return o;};const at=s=>{const r=Object.keys(SITES).find(k=>SITES[k].includes(s));return {map:r,x:s.X,y:gAt(r,s.X)};};
  const ST={};for(const r in SITES)for(const s of SITES[r])ST[s.id]=s;
  for(const p of [...W.towns,...W.posts]){if(p.map!=='in'&&p.map!=='ash'){for(const n of p.npcs){n.ox=n.x;n.x=20;n.y=BASEY;}continue;}const s=ST[p.id],om=p.map;mv(p,at(s));p.r0=p.r;p.r=s.hw+2;
    /* 사람과 시설을 한 칸씩 고르게 세운다 */
    const D=[];for(const n of p.npcs){const k=n.x+','+n.y;let e=D.find(q=>q.k===k);if(!e)D.push(e={k,v:n.x+n.y*.2,L:[]});e.L.push(n);}D.sort((a,b)=>a.v-b.v);const SV=p.services.includes('stash')||TOWN[p.id]?['naru','board','fire','stash','gamble',...(TOWN[p.id]?['rift']:[])]:['tent','fire','naru'];const tot=D.length+SV.length;p.sv={};let j=0;
    for(let i=0;i<tot;i++){const X=s.X-s.hw+5+(i+.5)*(s.hw*2-10)/tot;const want=Math.round((j+.5)*tot/SV.length-.01);if(j<SV.length&&(i>=want||tot-i<=SV.length-j||!D.length))p.sv[SV[j++]]=X;else{const e=D.shift();for(const n of e.L){n.om=om;n.ox=n.x;n.oy=n.y;n.map=p.map;n.x=X;n.y=gAt(p.map,X);}}}}
  for(const f of W.fields){const s=ST[f.id];mv(f,at(s));f.r0=f.r;f.r=s.hw;/* 넓어진 만큼 무리도 늘린다 */if(s.k0)f.count=Math.round(f.count*Math.min(1.6,s.k0)*.9);}
  for(const d of W.dungeons){const e=d.entrance;if(d.id==='d_door'){d.entrance=mv(Object.assign({},e),{map:TOWN.t_lusen.map,x:TOWN.t_lusen.x,y:TOWN.t_lusen.y});}else mv(e,at(ST[d.id]));}
  for(const b of W.bosses)if(b.at&&b.at.x)mv(b.at,ST[b.id]?at(ST[b.id]):place2(b.at.map,b.at.x,b.at.y));
  W.discoveries.forEach(d=>mv(d,ST[d.id]?at(ST[d.id]):place2(d.map,d.x,d.y)));
  for(const n of W.narus){const p=PLACE[n.place];n.om=n.map;n.ox=n.x;n.oy=n.y;n.map=p.map;n.x=p.sv.naru;n.y=p.y;}
  for(const o of objs){const p=place2(o.at.map,o.at.x,o.at.y);mv(o.at,p);const s=p.site;if(o.type!=='light'){if(o.type!=='reach')o.at.x=s.X;}else if(o.points){const n=o.points.length,sorted=o.points.map((q,i)=>[q[0]+q[1]*.2,i]).sort((a,b)=>a[0]-b[0]),out=[];const w=s.k==='town'?.86:s.k==='field'?.8:.72;sorted.forEach((q,i)=>{const X=s.X+(n>1?(i/(n-1)*2-1)*w*s.hw:0)+.7;out[q[1]]=[X,gAt(p.map,X),i];});o.points=out;}}
  /* 큰 지도(지도 창)의 점: 원 안은 지역마다 ATLAS 자리로 옮긴다. 자리를 찾는 ox·oy(site)는 그대로 두고 ax·ay 를 따로 둔다 */
  const RO={};for(const r of W.regions)RO[r.id]=[r.ox,r.oy];const ax=(rid,x,y)=>{const A=ATLAS.in.at[rid];return A?[A[0]+(x-RO[rid][0])*ATLAS.in.f,A[1]+(y-RO[rid][1])*ATLAS.in.f]:[x,y];};
  for(const id in SITES)for(const s of SITES[id])[s.ax,s.ay]=ax(id,s.ox,s.oy);
  const mvA=(o,rid)=>{if(o.om==='in')[o.ox,o.oy]=ax(rid,o.ox,o.oy);};for(const o of [...W.towns,...W.posts,...W.fields,...W.discoveries])if(o.ox!=null&&REG[o.map])mvA(o,o.map);for(const d of W.dungeons)if(d.id!=='d_door')mvA(d.entrance,d.entrance.map);for(const b of W.bosses)if(b.at&&b.at.ox!=null)mvA(b.at,b.at.map);for(const n of W.narus)if(REG[n.map])mvA(n,n.map);
  for(const r of W.regions)[r.ox,r.oy]=ax(r.id,r.ox,r.oy);
  const st=W.meta.start;Object.assign(st,{map:TOWN.t_lusen.map,x:TOWN.t_lusen.x-TOWN.t_lusen.r+9,y:TOWN.t_lusen.y});
})();
/* 던전 문간: 문은 왼쪽 끝, 아이는 가운데, 졸음은 안쪽 */
const DOORW=46;for(const q of [...W.mainQuests,...W.sideQuests])for(const o of q.objectives)if(o.at&&o.at.map==='d_door'){o.at.x=o.type==='talk'?20:o.type==='reach'?4.5:33;o.at.y=BASEY;}
/* ===== 지도 한 장: g 땅 높이(0.5칸마다) · plats 딛는 발판(아래에서 뚫고 오른다) · props 놓인 것 ===== */
const maps={};
function gY(m,x){const g=m.g,i=CL(x*2,0,g.length-1.001),k=Math.floor(i);return g[k]+(g[k+1]-g[k])*(i-k);}
/* 그 높이에서 아래로 처음 닿는 바닥 */
function floorOf(m,x,y){let b=gY(m,x),pf=null;for(const p of m.plats)if(x>=p.x0-.15&&x<=p.x1+.15&&p.y>=y&&p.y<b){b=p.y;pf=p;}return {y:b,pf};}
const floorY=(m,x,y)=>floorOf(m,x,y-.6).y;
const newMap=o=>Object.assign({h:MAPH,plats:[],props:[],safe:[],ways:[],lights:[]},o);
function putIn(m,rng){return (kind,x,o)=>{const p=Object.assign({kind,x,y:gY(m,x),v:Math.floor(hash2(x*7,kind.length*13,3)*4)},o);m.props.push(p);return p;};}
/* 발판 놓기: 땅에서 한 번 뛰어 닿는 단, 그 위에 또 한 단 */
function addPlats(m,x0,x1,layers,rng,o){o=o||{};let prev=null;for(let l=0;l<layers;l++){const cur=[];let x=x0+rng.range(0,3)+(l%2)*3;while(x<x1-4){const w=rng.range(o.w0||5,o.w1||11),e=Math.min(x1,x+w);let top=1e9;if(!prev){for(let q=x-1;q<=e+1;q+=.5)top=Math.min(top,gY(m,q));top-=rng.range(3.1,3.8);}else{const U=prev.filter(p=>p.x1>x-2.4&&p.x0<e+2.4);if(!U.length){x=e+2;continue;}top=Math.min(...U.map(p=>p.y));if(Math.max(...U.map(p=>p.y))-top>.9&&U.length>1){x+=2;continue;}top-=rng.range(3.2,3.8);}
      if(e-x>=3.5){const p={x0:x,x1:e,y:Math.round(top*4)/4,l};m.plats.push(p);cur.push(p);}x=e+rng.range(o.g0||2.4,o.g1||4.6);}prev=cur;if(!cur.length)break;}prune(m);}
/* 발판 길: 어디서 뛰면 어느 발판에 오르나. in = 그 발판으로 들어오는 길 [떠나는 발판(없으면 땅), 뛰는 자리 a~b, 내려앉는 x] */
function platNet(m){const L=m.plats;for(const p of L){p.in=[];const a=p.x0+.4,b=p.x1-.4;let s=null;for(let x=Math.max(1.3,p.x0-1.6);x<=Math.min(m.w-1.3,p.x1+1.6)+.01;x+=.4){const u=gY(m,x)-p.y,ok=u>.25&&u<=4;if(ok&&!s)s=[null,x,x];if(ok)s[2]=x;if(s&&(!ok||x+.4>Math.min(m.w-1.3,p.x1+1.6))){p.in.push(s);s=null;}}
    for(const q of L){if(q===p)continue;const u=q.y-p.y;if(u>4||u<-5)continue;const o0=Math.max(a,q.x0+.2),o1=Math.min(b,q.x1-.2);if(o1-o0>.3){if(u>.25)p.in.push([q,o0,o1]);continue;}const g=Math.max(p.x0-q.x1,q.x0-p.x1);if(g>(u>2?2.7:3.2))continue;p.in.push(p.x0>q.x0?[q,q.x1-.7,q.x1-.05,p.x0+.9]:[q,q.x0+.05,q.x0+.7,p.x1-.9]);}}}
function prune(m){platNet(m);const R0=new Set();for(let g=1;g;){g=0;for(const p of m.plats)if(!R0.has(p)&&p.in.some(i=>!i[0]||R0.has(i[0]))){R0.add(p);g=1;}}if(R0.size<m.plats.length){m.plats=m.plats.filter(p=>R0.has(p));platNet(m);}}
/* 발판 T 까지 남은 걸음 수(발판마다) */
function netTo(T){if(T.nc)return T.nc;const C=T.nc=new Map([[T,0]]),Q=[T];while(Q.length){const p=Q.shift();for(const i of p.in)if(i[0]&&!C.has(i[0])){C.set(i[0],C.get(p)+1);Q.push(i[0]);}}return C;}
function buildRegion(id){const r=REG[id],k=KIND[id],w=RW0[id],rng=RNG(hashStr(id)),L=SITES[id];const m=newMap({key:id,om:r.om,kind:'world',name:r.name,region:r,w,g:GROUND[id],seed:hashStr(id)&1023,tk:k,pal:r.palette});const put=putIn(m,rng);m.put=put;const J=JOIN[id];if(J){m.segs=J.segs;for(const p of J.plats)m.plats.push({x0:p.x0,x1:p.x1,y:BASEY-p.h,l:p.l});prune(m);}
  for(const s of L){const a=s.X-s.hw,b=s.X+s.hw;/* 1·2탄 맵이 맨바닥뿐이면 사냥터에만 낮은 발판을 놓는다 */if(J&&m.plats.some(p=>p.x1>a&&p.x0<b))continue;if(s.k==='field')addPlats(m,a+2,b-2,s.climb?4:k==='salt'||k==='wheat'||k==='shoal'?2:3,rng);else if(s.k==='boss')addPlats(m,a+3,b-3,1,rng,{w0:5,w1:7,g0:5,g1:7});}
  /* 사냥터 사이 들판에도 드문드문 */
  let last=6;if(!J)for(const s of [...L,{X:w-6,hw:0,k:'end'}]){const a=last,b=s.X-s.hw;if(b-a>13&&s.k!=='find')addPlats(m,a+2,b-2,rng()<.5?2:1,rng,{w0:4,w1:7,g0:4,g1:8});last=s.X+s.hw;}
  /* 나루 벽이 잇달아 선 벼랑은 층층이 */
  let run=0;for(const s of L)if(s.k==='find'){run++;if(run%3!==1){const y=gY(m,s.X)-(run%3===2?3.4:3.4);const p={x0:s.X-2.3,x1:s.X+2.3,y,l:0};if(!m.plats.some(q=>q.x1>p.x0-.5&&q.x0<p.x1+.5&&Math.abs(q.y-y)<2.4)){m.plats.push(p);platNet(m);const d=W.discoveries.find(d=>d.id===s.id);d.y=y;}}}else if(s.k!=='way')run=0;
  /* 놓이는 것 */
  const SC=SCATTER[k],tot=SC.reduce((a,b)=>a+b[1],0),dens=k==='wheat'?1.5:k==='moss'||k==='root'||k==='snow'?.85:.6;for(let x=2.5;x<w-2;x+=rng.range(.7,2.2)/dens){const s=L.find(s=>Math.abs(x-s.X)<s.hw+(s.k==='town'?0:1));if(s&&s.k!=='field'&&s.k!=='boss')continue;let q=rng()*tot,kd=SC[0][0];for(const a of SC){q-=a[1];if(q<=0){kd=a[0];break;}}put(kd,x,{v:rng.int(0,3),bk:rng()<.4?1:0});}
  for(const p of W.towns)if(p.map===id)buildTown(m,p,put,rng);
  for(const p of W.posts)if(p.map===id){put('fire',p.sv.fire,{light:4.2});put('tent',p.sv.tent,{bk:1});put('naru',p.sv.naru,{act:'naru',place:p.id,light:2.5});m.safe.push({x:p.x,y:p.y,r:p.r,id:p.id});}
  for(const d of W.dungeons)if(d.entrance.map===id&&d.id!=='d_door')put('cave',d.entrance.x,{act:'dungeon',dgn:d.id,light:2.2,bk:1});
  for(const d of W.discoveries)if(d.map===id)put(d.kind==='wall'?'handwall2':d.kind==='chair'?'chair':'shrine',d.x,{y:d.y,act:'find',find:d,light:d.kind==='shrine'?2.4:0});
  for(const l of LINKS[id]){const p=put(l.gate?'gatering':'way',l.side===-1?3.2:l.side===1?w-3.2:l.x,{act:'way',link:l,light:l.gate?5:2,flip:l.side===-1||!l.side&&l.dx<0});m.ways.push(p);}
  const own=(om,x,y,kd,o)=>{const p=place2(om,x,y);if(p.map===id)put(kd,p.x,o);};
  if(r.om==='in'){own('in',28.5,124.5,'pillarlight',{light:9,bk:1});own('in',122.5,103.5,'sunmachine',{light:4,bk:1});own('in',182.5,214.5,'ladder',{bk:1});if(id==='r_yoram')put('kilnsite',SITES[id].find(s=>s.id==='kilnsite').X,{bk:1,show:()=>questDone('m307')&&questDone('m306')});}
  else{own('ash',43.5,107.5,'bigkiln',{light:4,bk:1});if(id==='a_grand')for(let i=0;i<11;i++)put('deadsun',14+(w-28)*(i+.5)/11,{y:BASEY-9-(i*37%5),float:1,bk:1,v:i%4});if(id==='a_bones')for(let i=0;i<20;i++)put('standbone',12+(w-24)*(i+rng()*.6)/20,{bk:1,v:i%4});}
  m.props.sort((a,b)=>a.x-b.x);return m;}
const HOUSE={t_lusen:['#a4503c','#d8c9a8','plank'],t_iren:['#c98f86','#efe2d3','coral'],t_gordin:['#7d4a38','#b79a82','stone'],t_kanon:['#c9a44c','#b0a79c','tile'],t_eira:['#e4ecf0','#8a7a68','bone'],t_nox:['#4a2430','#9a5a48','earth'],t_geumeum:['#4d4a4d','#8f8a86','stone'],t_gama:['#7a4632','#bd8560','earth']};
function buildTown(m,p,put,rng){m.safe.push({x:p.x,y:p.y,r:p.r,id:p.id});const st=HOUSE[p.id],a=p.x-p.r+4,b=p.x+p.r-4;let i=0;for(let x=a+2;x<b-1;x+=rng.range(5.6,7.6))put('house',x,{bk:2,roof:st[0],wall:st[1],style:st[2],v:(i++)%3,light:2.6,win:1});
  put('naru',p.sv.naru,{act:'naru',place:p.id,light:3});put('fire',p.sv.fire,{light:5});put('board',p.sv.board,{act:'board',place:p.id});put('stash',p.sv.stash,{act:'stash'});put('jarstall',p.sv.gamble,{act:'gamble'});put('deadsun',p.sv.rift,{act:'rift',light:4,float:1,bk:1});
  for(let x=a+1,k=0;x<b;x+=5.3,k++)put(k%3===2?'crate':'lamp',x,{bk:1,light:k%3===2?0:3.2});
  if(p.id==='t_lusen'){put('lighthouse',p.x+p.r-1.5,{light:9,bk:2});p.lh=p.x+p.r-1.5;}}
/* 던전: 방을 옆으로 잇고, 방마다 단의 모양을 달리한다 */
function buildDungeon(d,floor,seed){const rng=RNG(hashStr(d.id)+floor*977+seed*31),last=floor===d.floors,door=d.id==='d_door',n=door?1:rng.int(d.rooms[0],d.rooms[1]);const rooms=[];let x=2;for(let i=0;i<n;i++){const w=door?DOORW-4:last&&i===n-1?38:rng.int(15,24);rooms.push({x,w,lv:0});x+=w+(door?0:3);}const w=x+2,g=new Float32Array(w*2+1);let y=BASEY;
  const ys=rooms.map((r,i)=>i===0||door?BASEY:y=CL(y+rng.pick([-2.6,-1.4,0,1.4,2.6]),BASEY-5,BASEY+5));for(let i=0;i<g.length;i++){const q=i/2;let a=0;while(a<n-1&&q>rooms[a].x+rooms[a].w+1.5)a++;let v=ys[a];const d0=q-(rooms[a].x+rooms[a].w+1.5);if(a<n-1&&d0>-3)v=LERP(ys[a],ys[a+1],CL((d0+3)/6,0,1));else if(a>0){const e=q-(rooms[a].x-1.5);if(e<3)v=LERP(ys[a-1],ys[a],CL((e+3)/6,0,1));}g[i]=v;}
  const tone=DTONE[d.look||d.id]||DTONE.d_tide;const m=newMap({key:d.id+':'+floor,kind:'dungeon',dgn:d,floor,name:d.name+(d.floors>1?' '+floor+'층':''),w,g,seed:hashStr(d.id)&1023,tone,tk:tone.k,pal:tone.c,rooms});const put=putIn(m,rng);m.put=put;rooms.forEach((r,i)=>r.y=ys[i]);
  m.entry=0;m.exitRoom=n-1;const C=r=>r.x+r.w/2;m.start={x:door?9:6.5,y:gY(m,door?9:6.5)};if(door)put('thedoor',4.5,{act:'doorout',light:5});else put('stairup',4,{act:'up',light:3.2});
  const E=rooms[n-1];m.bossAt={x:door?33:last?E.x+E.w*.62:E.x+E.w-3.5};m.bossAt.y=gY(m,m.bossAt.x);if(!last)put('stairdown',E.x+E.w-3.5,{act:'down',light:3.2});
  const mid=rooms.map((_,i)=>i).filter(i=>i>0&&!(last&&i===n-1));m.eliteRoom=mid.length?rng.pick(mid):-1;const c2=mid.filter(i=>i!==m.eliteRoom);m.chestRoom=c2.length?rng.pick(c2):-1;
  rooms.forEach((r,i)=>{const a=r.x+1,b=r.x+r.w-1;if(door)addPlats(m,18,b,1,rng,{w0:5,w1:7,g0:5,g1:7});else if(last&&i===n-1)addPlats(m,a+3,b-3,1,rng,{w0:5,w1:7,g0:4,g1:6});else if(i)addPlats(m,a,b,rng.int(1,3),rng,{w0:4,w1:8});
    put('dlamp',r.x+1.2,{light:4.5,bk:1});put('dlamp',r.x+r.w*.55,{light:4.5,bk:1});if(door)return;for(let k=0;k<rng.int(2,5);k++)put(rng.pick(m.tone.props),rng.range(a+2,b-2),{v:rng.int(0,3),bk:1});
    if(i&&rng()<.75)for(let k=0;k<2;k++){const X=rng.range(a+1,b-1);put('urn',X,{act:'break',v:k,y:topY(m,X)});}});
  if(m.chestRoom>=0){const X=C(rooms[m.chestRoom]);put('chest',X,{act:'chest',light:1.6,y:topY(m,X)});}
  m.props.sort((a,b)=>a.x-b.x);return m;}
/* 그 자리에서 가장 높은 발판 */
const topY=(m,x)=>{let y=gY(m,x);for(const p of m.plats)if(x>=p.x0+.3&&x<=p.x1-.3&&p.y<y)y=p.y;return y;};
/* 그 자리의 바닥 가운데 아무 데나 */
const anyY=(m,x)=>{const L=[gY(m,x)];for(const p of m.plats)if(x>=p.x0+.4&&x<=p.x1-.4)L.push(p.y);return R.pick(L);};
const DTONE={d_tide:{c:['#5b625f','#87908a','#3c4344'],k:'rock',props:['rock','babysun','babysun']},d_bell:{c:['#4c626b','#7d9ba3','#2f4048'],k:'slab',props:['coral','rock']},d_stair:{c:['#6a5a50','#93806f','#40342e'],k:'slab',props:['heatstone','rock','anvil']},d_ink:{c:['#4a4654','#77708a','#2b2834'],k:'slab',props:['shelf','shelf','cog']},
 d_coffin:{c:['#8fb0c2','#cfe3ec','#5a7a90'],k:'snow',props:['icerock','icecoffin']},d_cradle:{c:['#8d857a','#c4baa6','#59524a'],k:'stone',props:['bonepost','cradle']},d_wait:{c:['#5c585a','#8d8786','#37343a'],k:'slab',props:['nameslab','rock']},d_naru:{c:['#8a5a44','#b98667','#54362a'],k:'clay',props:['handwall','potbits']},
 d_broken:{c:['#3d3432','#6b5146','#241d1d'],k:'cinder',props:['sunpiece','cinderrock']},d_kiln:{c:['#8a5440','#c08262','#4f3028'],k:'clay',props:['clayrock','potbits','mural']},d_door:{c:['#5a5458','#8f878a','#332f36'],k:'ash',props:['ashmound']},d_lens:{c:['#7fb4c6','#d3ecf0','#44697c'],k:'glass',props:['lens','glassrock']},
 d_tiel:{c:['#6a5648','#957e6a','#40332a'],k:'wood',props:['shoes','crate']},d_root:{c:['#54342c','#805a44','#311e1c'],k:'root',props:['skyroot','mushroom']},d_bottom:{c:['#52707c','#a5b6b0','#2f444e'],k:'sand',props:['ribs','standbone']}};
/* ===== 몸의 움직임 ===== */
const walkable=(m,x,y)=>x>=1&&x<=m.w-1&&Math.abs(floorOf(m,x,y-.3).y-y)<.3;
function nearFree(m,x,y){x=CL(x,1.4,m.w-1.4);return {x,y:floorOf(m,x,y-1.1).y};}
/* 옆으로 옮기기. 나는 것만 위아래로도 옮긴다 */
function moveBody(m,e,dx,dy){let x=CL(e.x+dx,1.1,m.w-1.1);if(e.isMob&&!e.boss&&inSafe(x,e.y)&&!inSafe(e.x,e.y))return false;
  for(const w of G.walls||[]){if(w.gone||!!w.foe===!!e.isMob)continue;if(e.y>w.y-w.h&&e.y<w.y+1&&(e.x-w.x)*(x-w.x)<=0||Math.abs(x-w.x)<.5&&e.y>w.y-w.h&&e.y<w.y+1&&Math.abs(x-w.x)<Math.abs(e.x-w.x))return false;}
  const mv=Math.abs(x-e.x)>Math.abs(dx)*.3;if(e.on&&!e.pf){const y=gY(m,x);e.x=x;e.y=y;}else e.x=x;if(e.fly){e.y=CL(e.y+dy,-20,gY(m,e.x)-.2);return true;}return mv;}
/* 떨어지기와 딛기 */
function fall(m,e,dt){if(e.fly)return;if(e.on){if(e.pf){if(e.x<e.pf.x0-.25||e.x>e.pf.x1+.25){e.on=false;e.vy=0;e.pf=null;}else{e.y=e.pf.y;return;}}else{const g=gY(m,e.x);if(Math.abs(g-e.y)<.6){e.y=g;return;}e.on=false;e.vy=0;}}
  e.vy=Math.min(26,(e.vy||0)+GRAV*dt);const y0=e.y,y1=e.y+e.vy*dt;const g=gY(m,e.x);if(e.vy>=0){let b=null;for(const p of m.plats)if(p!==e.dp&&e.x>=p.x0-.2&&e.x<=p.x1+.2&&p.y>=y0-.03&&p.y<=y1&&(!b||p.y<b.y))b=p;if(b&&b.y<g){e.y=b.y;e.pf=b;e.on=true;e.vy=0;e.dp=null;return;}}
  if(y1>=g){e.y=g;e.on=true;e.pf=null;e.vy=0;e.dp=null;return;}e.y=y1;}
const settle=(m,e)=>{const f=floorOf(m,e.x,e.y-1.1);e.y=f.y;e.pf=f.pf;e.on=true;e.vy=0;return e;};
const jump=(e,v)=>{if(!e.on)return false;e.on=false;e.pf=null;e.vy=-(v||JUMPV);return true;};
const dropDown=e=>{if(!e.on||!e.pf)return false;e.dp=e.pf;e.on=false;e.pf=null;e.vy=3;return true;};
function los(m,x1,y1,x2,y2){for(const w of G.walls||[])if(!w.foe&&(x1-w.x)*(x2-w.x)<0&&Math.min(y1,y2)>w.y-w.h)return false;return true;}
/* 저기로 가려면 지금 무엇을 하나: x 로 걷고, 뛰거나 내려간다 */
function navTo(m,e,tx,ty){const t=floorOf(m,tx,ty-.5),T=t.pf,P0=e.pf,o={x:tx,jump:false,drop:false};if(e.on===false)return e.nv||o;let nv=tx;
  if(T&&T!==P0){if(!T.in)platNet(m);const C=netTo(T);let b=null,bi=null,bs=1e9;const go=(p,i)=>{const s=(C.get(p)||0)*5+Math.abs(CL(e.x,i[1],i[2])-e.x)+Math.abs(CL(tx,p.x0,p.x1)-tx)*.2;if(s<bs){bs=s;b=p;bi=i;}};for(const [p] of C)for(const i of p.in)if(i[0]===P0||!i[0]&&!P0)go(p,i);
    if(b&&(!P0||(C.get(b)||0)<(C.has(P0)?C.get(P0):99))){const px=CL(e.x,bi[1],bi[2]);o.x=px;if(Math.abs(px-e.x)<.18)o.jump=P0&&P0.y-b.y<1.2?13.5:JUMPV;nv=bi[3]!=null?bi[3]:CL(px,b.x0+.5,b.x1-.5);}
    else if(P0){/* 여기서는 못 간다: 내려가서 다시 */const x=CL(e.x,T.x0+.6,T.x1-.6);if(T.y>P0.y&&x>P0.x0&&x<P0.x1){o.x=x;o.drop=Math.abs(x-e.x)<.3;}else{o.x=e.x;o.drop=true;}nv=x;}}
  else if(!T&&P0&&Math.abs(tx-e.x)<Math.max(3,(P0.x1-P0.x0)/2))o.drop=true;
  e.nv={x:nv,jump:false,drop:false};return o;}
const getMap=k=>maps[k]||(maps[k]=buildRegion(k));
/* 지역을 건너는 길: 다음에 지날 문 */
/* 다음에 넘어갈 길. 레벨이 버거운 지역은 되도록 돌아간다 */
function wayTo(from,to){if(from===to)return null;const open=questDone('m112'),C={[from]:0},pv={},Q=new Set([from]);const lv=typeof S!=='undefined'&&S?S.lv:99;while(Q.size){let k=null;for(const q of Q)if(k===null||C[q]<C[k])k=q;Q.delete(k);if(k===to)break;for(const l of LINKS[k]){if(l.gate&&!open)continue;const c=C[k]+1+(l.to===to?0:Math.max(0,REG[l.to].lv[0]-lv-3)*.4);if(l.to in C&&C[l.to]<=c)continue;C[l.to]=c;pv[l.to]=[k,l];Q.add(l.to);}}
  if(!pv[to])return null;let k=to;while(pv[k][0]!==from)k=pv[k][0];return pv[k][1];}
const hopsTo=(from,to)=>{let n=0,k=from;while(k!==to&&n<40){const l=wayTo(k,to);if(!l)return 99;k=l.to;n++;}return n;};
/* ===== 큰 지도 그림(지도 창): 원래 두 장의 땅 모양 ===== */
const PIC={};function worldPic(key){if(PIC[key])return PIC[key];if(key==='all')return PIC.all=allPic();const A=ATLAS[key],w=A.w,h=A.h,inn=key==='in',f=A.f||1,S0=inn?11:47,regs=W.regions.filter(r=>r.om===key),c=mkCanvas(w,h),g=c.getContext('2d'),im=g.createImageData(w,h),own=new Uint8Array(w*h);
  /* 원 안: 같은 땅(land)에 든 지역의 덩이를 더해 대륙 하나로 잇는다. 땅 안에서는 가까운 지역의 빛깔을 칠한다 */
  const LN=inn?A.land.map(L=>{const B=[];for(const id of L){const k=regs.findIndex(r=>r.id===id),r=regs[k];B.push([k,r.ox,r.oy,r.r*f]);}for(const [id,dx,dy,q] of A.more)if(L.includes(id)){const k=regs.findIndex(r=>r.id===id);B.push([k,regs[k].ox+dx,regs[k].oy+dy,q]);}return B;}):[];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const e=!inn&&(x<4||y<4||x>w-5||y>h-5),i=y*w+x;let b=-1,bd=1e9,c2=-1,cd=1e9,edge=0;
    if(inn){let F=0;const j=(fbm(x*.07,y*.07,61)-.5)*.3+(fbm(x*.2,y*.2,62)-.5)*.16;for(const B of LN){let v=0,q=-1,qd=1e9,z=-1,zd=1e9;for(const [k,X,Y,R0] of B){const d=hyp(x-X,(y-Y)*1.1)/R0;if(d>3.4)continue;v+=Math.exp(-d*d*.55);const n=d+(fbm(x*.09,y*.09,(k+1)*5+S0)-.5)*.6;if(n<qd){if(q!==k){z=q;zd=qd;}qd=n;q=k;}else if(n<zd&&k!==q){zd=n;z=k;}}v+=j;if(v>F){F=v;b=q;bd=qd;c2=z;cd=zd;}}if(F<.47)b=-1;edge=F<.53;}
    else if(!e)for(let k=0;k<regs.length;k++){const r=regs[k],d0=hyp(x-r.ox,y-r.oy)/r.r;if(d0>1.42||d0-.28>bd)continue;const d=d0+(fbm(x*.09,y*.09,(k+1)*5+S0)-.5)*.55;if(d<bd){bd=d;b=k;}}
    own[i]=b>=0&&(inn||bd<1.12)?b+1:0;const land=k=>mix(hex(regs[k].palette[0]),hex(regs[k].palette[1]),fbm(x*.12,y*.12,S0+90)*.8);
    let a=e?[15,12,18]:inn?[30,62,92]:[52,48,50];if(own[i]){a=land(b);/* 지역 사이는 서로 스며든다 */if(c2>=0&&cd-bd<.3&&hash2(x,y,S0)>.5+(cd-bd)*1.7)a=mix(a,land(c2),.7);a=mix(a,[20,16,24],.12);if(edge)a=mix(a,[236,222,180],.5);}else if(!e){a=mix(a,[20,16,24],fbm(x*.08,y*.08,S0)*.5);if(inn&&hash2(x>>1,y,S0)>.985)a=mix(a,[150,196,214],.45);}
    im.data[i*4]=a[0];im.data[i*4+1]=a[1];im.data[i*4+2]=a[2];im.data[i*4+3]=255;}
  g.putImageData(im,0,0);return PIC[key]={c,own,regs,w,h,P:o=>[o.ox,o.oy]};}
/* 온 세상 한 장: 오른쪽이 원 안, 왼쪽 바깥이 재의 바다 */
const ALLK={ash:[4,34,.8],in:[200,4,.88]};
function allPic(){const w=540,h=250,c=mkCanvas(w,h),g=c.getContext('2d');g.fillStyle='#0f0c12';g.fillRect(0,0,w,h);const own=new Uint8Array(w*h),regs=[];g.imageSmoothingEnabled=false;for(const k of ['ash','in']){const m=worldPic(k),[X,Y,f]=ALLK[k],n=regs.length;g.drawImage(m.c,X,Y,m.w*f,m.h*f);regs.push(...m.regs);for(let y=0;y<Math.floor(m.h*f);y++)for(let x=0;x<Math.floor(m.w*f);x++){const o=m.own[Math.floor(y/f)*m.w+Math.floor(x/f)];if(o&&y+Y<h&&x+X<w)own[(y+Y)*w+x+X]=o+n;}}
  return {c,own,regs,w,h,P:o=>{const [X,Y,f]=ALLK[o.om];return [X+o.ox*f,Y+o.oy*f];}};}
/* 지역 지도의 자리 → 큰 지도의 점(지도 창의 흰 점) */
function onBig(map,x){const L=SITES[map];if(!L)return null;let a=null,b=null;for(const s of L){if(s.X<=x)a=s;else{b=s;break;}}if(!a)a=b;if(!b)b=a;const u=a===b?0:(x-a.X)/(b.X-a.X);return {om:REG[map].om,ox:LERP(a.ax,b.ax,u),oy:LERP(a.ay,b.ay,u)};}
