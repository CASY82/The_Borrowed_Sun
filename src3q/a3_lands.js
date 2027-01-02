/* ===== 땅 나누기 =====
   본편 3탄 월드맵(a2 의 ATLAS: 1·2탄 지역 열두 곳 + 새 지역 열다섯 곳)의 모양 그대로 땅을 편다.
   ATLAS 에서 한 덩이인 지역은 끊기지 않는 땅 한 장이 되고, 바다나 재로 떨어진 땅끼리는 배·길목(GATES)으로 오간다.
   world.json 의 자리는 두 장짜리 옛 지도의 것이라, 여기서 마을·사냥터 덩이(SITE)째로 옮긴다. 다른 파일은 모두 옮긴 뒤의 자리를 본다. */
const LANDS={arta:{side:'in',name:'아르타 본토',regs:ATLAS.in.land[0],k:2.7},eira:{side:'in',name:'에이라 얼음 대륙',regs:['r_eira'],k:2.5},nox:{side:'in',name:'녹스',regs:['r_nox','r_root'],k:2.7},ran:{side:'in',name:'란',regs:['r_ran'],k:3.2},on:{side:'in',name:'온',regs:['r_on'],k:3.2},
 iren:{side:'in',name:'이렌',regs:['r_iren'],k:3.5},yoram:{side:'in',name:'요람섬',regs:['r_yoram'],k:4.2},ribs:{side:'in',name:'거인 모래톱',regs:['r_ribs'],k:3.2},
 rim:{side:'ash',name:'재의 바다 · 틈 어귀',regs:['a_gate','a_drift','a_wake'],k:2},mid:{side:'ash',name:'재의 바다 · 그믐',regs:['a_geumeum','a_grand','a_palms'],k:2.1},old:{side:'ash',name:'재의 바다 · 옛 나루길',regs:['a_naru1','a_bones','a_naru36'],k:2.1},far:{side:'ash',name:'재의 바다 · 가마섬',regs:['a_shard','a_gama','a_empty'],k:2.2}};
const SITES=[],GATES=[],RLAND={};
const LAND_GAP={town:{town:0,post:30,field:23,gate:20,dungeon:12,boss:16,kiln:14},post:{post:20,field:11,gate:8,dungeon:5,boss:6,kiln:5},field:{field:9,gate:6,dungeon:1,boss:3,kiln:5},gate:{gate:14,dungeon:5,boss:5,kiln:5},dungeon:{dungeon:10,boss:3,kiln:3},boss:{boss:8,kiln:2},kiln:{kiln:0}};
/* 원 안의 땅 모양: 본편 지도 창(worldPic)과 같은 셈. 지도 자리 → [지역 번호, 땅의 두께(.47 밑은 바다)] */
function landAt(L,ax,ay){let F=(fbm(ax*.07,ay*.07,61)-.5)*.3+(fbm(ax*.2,ay*.2,62)-.5)*.16,q=-1,qd=1e9;for(const [k,X,Y,R0] of L.blobs){const d=hyp(ax-X,(ay-Y)*1.1)/R0;if(d>3.4)continue;F+=Math.exp(-d*d*.55);const n=d+(fbm(ax*.09,ay*.09,(k+1)*5+11)-.5)*.6;if(n<qd){qd=n;q=k;}}return [q,F];}
/* 옛 두 장 지도의 자리 → 지금 땅의 자리 */
let oldToNew=null;
(function(){const w=WORLD,RG=Object.fromEntries(w.regions.map(r=>[r.id,Object.assign({},r)])),f=ATLAS.in.f,all=w.regions.slice();
 for(const k in LANDS){const L=LANDS[k];L.key=k;for(const id of L.regs)RLAND[id]=k;
  L.blobs=[];if(L.side==='in'){for(const id of L.regs){const A=ATLAS.in.at[id];L.blobs.push([all.findIndex(r=>r.id===id),A[0],A[1],RG[id].r*f]);}for(const [id,dx,dy,q] of ATLAS.in.more)if(L.regs.includes(id)){const A=ATLAS.in.at[id];L.blobs.push([all.findIndex(r=>r.id===id),A[0]+dx,A[1]+dy,q]);}}
  else for(const id of L.regs)L.blobs.push([all.findIndex(r=>r.id===id),RG[id].x,RG[id].y,RG[id].r]);
  const has=(a,b)=>L.regs.includes(a)&&L.regs.includes(b);L.links=L.side==='in'?OLDLINK.filter(q=>has(q[0],q[2])).map(q=>[q[0]==='r_kanon'&&q[2]==='r_black'?'r_tiel':q[0],q[2]]):{rim:[['a_drift','a_gate'],['a_gate','a_wake']],mid:[['a_grand','a_geumeum'],['a_geumeum','a_palms']],old:[['a_naru1','a_bones'],['a_bones','a_naru36']],far:[['a_shard','a_gama'],['a_gama','a_empty']]}[k];
  const m=L.side==='in'?1.35:1.5,pad=L.side==='in'?10:16;const xs=L.blobs.map(b=>[b[1]-b[3]*m,b[1]+b[3]*m]),ys=L.blobs.map(b=>[b[2]-b[3]*m,b[2]+b[3]*m]);L.ox=Math.min(...xs.map(a=>a[0]))-pad/L.k;L.oy=Math.min(...ys.map(a=>a[0]))-pad/L.k;L.w=Math.ceil((Math.max(...xs.map(a=>a[1]))-L.ox)*L.k+pad);L.h=Math.ceil((Math.max(...ys.map(a=>a[1]))-L.oy)*L.k+pad);}
 const near=(side,x,y)=>all.filter(r=>RG[r.id].map===side).sort((a,b)=>{const A=RG[a.id],B=RG[b.id];return hyp(x-A.x,y-A.y)/A.r-hyp(x-B.x,y-B.y)/B.r;})[0].id;
 const atl=(rid,x,y)=>{const r=RG[rid],A=ATLAS.in.at[rid];return A?[A[0]+(x-r.x)*f,A[1]+(y-r.y)*f]:[x,y];};
 const cell=(rid,x,y)=>{const L=LANDS[RLAND[rid]],[a,b]=atl(rid,x,y);return [(a-L.ox)*L.k,(b-L.oy)*L.k];};
 /* 1·2탄 지역은 본편처럼 옛 맵의 차례대로 서쪽에서 동쪽으로 놓는다 */
 const along=(rid,id)=>{const R=OLDREG[rid],a=R&&R.at[id];if(!a)return null;const W0=R.seg.reduce((s,q)=>s+q[2]-q[1],0);let x=0;for(let i=0;i<a[0];i++)x+=R.seg[i][2]-R.seg[i][1];return (x+a[1]-R.seg[a[0]][1])/W0;};
 const half=rid=>RG[rid].r*(RG[rid].map==='in'?f:1)*LANDS[RLAND[rid]].k;
 const site=(k,id,rid,x,y,r,mg)=>{const c=cell(rid,x,y),u=along(rid,id);if(u!=null){const C=cell(rid,RG[rid].x,RG[rid].y);c[0]=C[0]+(u-.5)*2*half(rid)*1.05;}SITES.push({k,id,rid,land:RLAND[rid],side:RG[rid].map,ox:x,oy:y,x:c[0],y:c[1],r,mg});};
 for(const p of w.towns)site('town',p.id,near(p.map,p.x,p.y),p.x,p.y,p.r,5);for(const p of w.posts)if(p.map!=='d_door')site('post',p.id,near(p.map,p.x,p.y),p.x,p.y,p.r,5);
 for(const q of w.fields){const r=q.r;q.r=Math.round(r*1.25);site('field',q.id,q.region,q.x,q.y,q.r,r+4-q.r);}
 for(const d of w.dungeons)if(d.id!=='d_door')site('dungeon',d.id,near(d.entrance.map,d.entrance.x,d.entrance.y),d.entrance.x,d.entrance.y,4,0);
 site('boss','b_knew','r_yoram',200,222,6,1);site('boss','b_blacksun','a_gama',40,104,8,3);site('kiln','kiln','r_yoram',188,224,8,1);
 /* 땅과 땅을 잇는 곳: 원 안은 본편의 길(OLDLINK), 재의 바다는 본편처럼 이웃한 지역끼리 */
 const C=rid=>{const r=RG[rid];return atl(rid,r.x,r.y);},link=(a,b,rift)=>{for(const [p,q,V] of [[a,b,ATLAS.in.via[a+'>'+b]||(ATLAS.in.via[b+'>'+a]||[]).slice().reverse()],[b,a,ATLAS.in.via[b+'>'+a]||(ATLAS.in.via[a+'>'+b]||[]).slice().reverse()]]){const L=LANDS[RLAND[p]],A=C(p),B=rift?(p==='r_on'?[A[0]-50,A[1]]:[A[0]+50,A[1]]):p==='r_kanon'&&q==='r_iren'?[A[0]-8,A[1]-60]/* 카논의 배는 북쪽 물가에서 뜬다 */:V[0]||C(q),D=hyp(B[0]-A[0],B[1]-A[1])||1,ux=(B[0]-A[0])/D,uy=(B[1]-A[1])/D;
   let t=0;for(;t<400;t+=.5){const x=A[0]+ux*t,y=A[1]+uy*t,cx=(x-L.ox)*L.k,cy=(y-L.oy)*L.k;if(cx<13||cy<13||cx>L.w-13||cy>L.h-13||L.side==='in'&&landAt(L,x,y)[1]<.56)break;}t=Math.max(4,t-2);
   const s={k:'gate',id:p+'>'+q,rid:p,land:L.key,side:L.side,ox:null,x:(A[0]+ux*t-L.ox)*L.k,y:(A[1]+uy*t-L.oy)*L.k,r:4,mg:5,fix:1};if(rift){s.ox=p==='r_on'?8:220;s.oy=p==='r_on'?130:112;}SITES.push(s);GATES.push({id:s.id,from:L.key,to:RLAND[q],reg:p,toReg:q,back:q+'>'+p,rift:rift?1:0,sea:L.side==='in'&&!rift,s});}};
 for(const [a,,b] of OLDLINK)if(RLAND[a]!==RLAND[b])link(a,b);
 const AS=all.filter(r=>r.map==='ash');for(const a of AS)for(const b of AS){if(a.id>=b.id||RLAND[a.id]===RLAND[b.id])continue;const q=hyp(a.x-b.x,a.y-b.y)/2;if(!AS.some(c=>c!==a&&c!==b&&hyp(c.x-(a.x+b.x)/2,c.y-(a.y+b.y)/2)<q))link(a.id,b.id);}
 link('r_on','a_gate',1);
 /* 서로 밀어내며 사이를 벌린다. 마을 가장자리에서 사냥터 가장자리까지 LAND_GAP 칸 넘게 */
 const gap=(a,b)=>(LAND_GAP[a.k][b.k]??LAND_GAP[b.k][a.k])+a.r+b.r,mass={town:.25,post:1,field:1,gate:.5,dungeon:1.4,boss:1.2,kiln:.3};
 for(const k in LANDS){const L=LANDS[k],Q=SITES.filter(s=>s.land===k);for(let it=0;it<700;it++){for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++){const a=Q[i],b=Q[j],n=gap(a,b);let dx=b.x-a.x,dy=b.y-a.y,d=hyp(dx,dy);if(d>=n)continue;if(d<.1){dx=1;dy=.3;d=1;}const u=(n-d)/d*.45,ma=mass[a.k],mb=mass[b.k],s=ma+mb;a.x-=dx*u*ma/s;a.y-=dy*u*ma/s;b.x+=dx*u*mb/s;b.y+=dy*u*mb/s;}
   for(const s of Q){const m=s.k==='gate'?12:s.r+9;s.x=CL(s.x,m,L.w-m);s.y=CL(s.y,m,L.h-m);const c=cell(s.rid,RG[s.rid].x,RG[s.rid].y),F=L.side!=='in'?9:landAt(L,s.x/L.k+L.ox,s.y/L.k+L.oy)[1],need=s.k==='gate'?.5:.6;const rg=L.regs.length>1&&s.k!=='gate'&&L.regs.map(id=>{const r=RG[id],q=cell(id,r.x,r.y);return [hyp(s.x-q[0],s.y-q[1])/half(id),id];}).sort((a,b)=>a[0]-b[0]);if(F<need||rg&&rg[0][1]!==s.rid||rg&&rg[1][0]-rg[0][0]<.3+s.r/half(s.rid)*.8&&s.k!=='dungeon'){s.x+=(c[0]-s.x)*.05;s.y+=(c[1]-s.y)*.05;}}}for(const s of Q){s.x=Math.round(s.x);s.y=Math.round(s.y);}}
 /* 자리 하나 옮기기: 덩이 안이면 덩이째, 아니면 지역 안의 같은 쪽 */
 const own=(side,x,y)=>{let b=null,bd=1;for(const s of SITES){if(s.ox==null||s.side!==side)continue;const d=hyp(x-s.ox,y-s.oy)/(s.r+s.mg);if(d<bd){bd=d;b=s;}}return b;};
 oldToNew=(side,x,y)=>{const s=own(side,x,y);if(s)return {map:s.land,x:x-s.ox+s.x,y:y-s.oy+s.y};const rid=near(side,x,y),r=RG[rid],L=LANDS[RLAND[rid]],d=hyp(x-r.x,y-r.y),q=Math.min(1,r.r*.95/d);let [a,b]=cell(rid,r.x+(x-r.x)*q,r.y+(y-r.y)*q);
  for(let i=0;i<60;i++)for(const s of SITES){if(s.land!==L.key)continue;const n=s.r+(s.k==='town'?5:2),e=hyp(a-s.x,b-s.y);if(e<n){const t=(n-e)*.5/(e||1);a+=(a-s.x)*t+.01;b+=(b-s.y)*t;}}return {map:L.key,x:Math.round(CL(a,8,L.w-8)),y:Math.round(CL(b,8,L.h-8))};};
 const mv=o=>{if(!o||o.map!=='in'&&o.map!=='ash')return null;const p=oldToNew(o.map,o.x,o.y),d=[p.x-o.x,p.y-o.y];Object.assign(o,p);return d;};
 const rig=(o,s)=>{const d=[s.x-s.ox,s.y-s.oy];o.map=s.land;o.x+=d[0];o.y+=d[1];return d;},S1=id=>SITES.find(s=>s.id===id);
 for(const q of [...w.mainQuests,...w.sideQuests])for(const o of q.objectives){const d=mv(o.at);if(d&&o.points)o.points=o.points.map(p=>[p[0]+d[0],p[1]+d[1]]);}
 for(const p of [...w.towns,...w.posts])if(S1(p.id)){const d=rig(p,S1(p.id));for(const n of p.npcs){n.x+=d[0];n.y+=d[1];}}
 for(const q of w.fields)rig(q,S1(q.id));for(const d of w.dungeons)mv(d.entrance);for(const b of w.bosses)mv(b.at);for(const d of w.discoveries)mv(d);for(const n of w.narus)rig(n,S1(n.place));
 w.meta.start=Object.assign(w.meta.start,oldToNew('in',w.meta.start.x,w.meta.start.y));
 for(const r of w.regions){const c=cell(r.id,r.x,r.y);r.ix=all.indexOf(r);r.side=r.map;r.r=half(r.id);r.map=RLAND[r.id];r.x=c[0];r.y=c[1];}
 /* 1·2탄 맵 이름이 붙는 자리 */
 for(const rid in OLDREG){const L=LANDS[RLAND[rid]],R=OLDREG[rid],W0=R.seg.reduce((s,q)=>s+q[2]-q[1],0);let x=0;L.segs=L.segs||[];R.seg.forEach((q,i)=>{const n=q[2]-q[1],on=Object.keys(R.at).filter(id=>R.at[id][0]===i).map(S1).filter(Boolean).sort((a,b)=>(b.k==='town')-(a.k==='town')||(b.k==='field')-(a.k==='field'))[0],r=w.regions.find(z=>z.id===rid);L.segs.push({rid,n:OLDMAP[q[0]].n.replace(/ \((기억)\)$/,''),x:on?on.x:r.x+((x+n/2)/W0-.5)*2.1*r.r,y:on?on.y:r.y+(i%2?.3:-.3)*r.r});x+=n;});}
 for(const g of GATES){g.x=g.s.x;g.y=g.s.y;g.back=GATES.find(q=>q.id===g.back);}
 w.meta.maps=Object.fromEntries(Object.values(LANDS).map(L=>[L.key,{name:L.name,w:L.w,h:L.h,side:L.side,gates:GATES.filter(g=>g.from===L.key)}]));
})();
const landOf=k=>LANDS[k],atlasXY=(k,x,y)=>{const L=LANDS[k];return [x/L.k+L.ox,y/L.k+L.oy];};
/* 땅에서 땅으로: 다음에 지날 곳. 원의 틈은 이야기 m112 뒤에 열린다 */
function gateTo(from,to,x,y){if(from===to)return null;const open=questDone('m112'),D={[from]:0},Q=[from],pv={};while(Q.length){const k=Q.shift();for(const g of GATES)if(g.from===k&&!(g.rift&&!open)&&!(g.to in D)){D[g.to]=D[k]+1;pv[g.to]=k;Q.push(g.to);}}if(!(to in D))return null;let n=to;while(pv[n]!==from)n=pv[n];return GATES.filter(g=>g.from===from&&g.to===n&&!(g.rift&&!open)).sort((a,b)=>hyp(a.x-x,a.y-y)-hyp(b.x-x,b.y-y))[0];}
/* 같은 땅 안의 다른 지역으로: 다음에 넘을 길목 */
function passTo(m,from,to){if(!from||!to||from===to||!m.passes)return null;const D={[from]:1},Q=[from],pv={};while(Q.length){const k=Q.shift();for(const p of m.passes)if(p.from===k&&!D[p.to]){D[p.to]=1;pv[p.to]=p;Q.push(p.to);}}if(!pv[to])return null;let p=pv[to];while(p.from!==from)p=pv[p.from];return p;}
