/* ===== 땅 만들기 — 이어진 땅(a3 의 LANDS)과 무작위 던전 ===== */
const W=WORLD,byId=a=>Object.fromEntries(a.map(x=>[x.id,x]));
const REG=byId(W.regions),TOWN=byId(W.towns),POST=byId(W.posts),PLACE=Object.assign({},TOWN,POST),FIELD=byId(W.fields),DGN=byId(W.dungeons),MOB=byId(W.mobs),BOSS=byId(W.bosses);
const NPC={};for(const p of [...W.towns,...W.posts])for(const n of p.npcs){NPC[n.id]=n;n.place=p.id;n.map=p.map;}
/* 마을 시설 자리. 잠든 해(악몽의 바닥 입구)는 불 북쪽에 떠 있다 */
for(const p of W.towns)p.sv={naru:p.x-2.5,fire:p.x+.5,firey:p.y-.5,board:p.x-3.5,stash:p.x+3.5,gamble:p.x+4.5,rift:p.x-4.5,rifty:p.y-3.5};
/* 땅 결: 지역마다 바닥 무늬와 놓이는 것 */
const KIND={r_lusen:'sand',r_yoram:'stone',r_iren:'shoal',r_salt:'salt',r_kanon:'slab',r_bella:'moss',r_eira:'snow',r_on:'white',r_nox:'soil',r_ran:'glass',r_tiel:'snow',r_root:'root',r_black:'scorch',r_ribs:'sand',r_wheat:'wheat',
 a_gate:'ash',a_drift:'ash',a_wake:'ash',a_geumeum:'slab',a_grand:'cinder',a_palms:'ash',a_bones:'ash',a_naru1:'clay',a_naru36:'clay',a_shard:'cinder',a_empty:'ash',a_gama:'clay'};
const SCATTER={sand:[['rock',5],['reed',5],['drift',2],['bush',3]],stone:[['rock',7],['bonepost',2],['cradle',2],['bush',1]],shoal:[['coral',7],['rock',3],['reed',2]],salt:[['saltpillar',6],['rock',3],['heatstone',2]],
 slab:[['rock',4],['lampdead',2],['bush',2],['wallbit',3]],moss:[['tree',9],['wisteria',4],['bush',5],['fern',4]],snow:[['pine',8],['icerock',4],['rock',2]],white:[['whitecol',4],['whitebit',5]],soil:[['redreed',7],['seedpod',3],['rock',3]],
 glass:[['lens',5],['glassrock',6]],root:[['skyroot',7],['mushroom',4],['bush',2]],scorch:[['glasslump',4],['burnt',5],['rock',3]],wheat:[['wheat',12],['scare',1],['rock',1]],ash:[['ashmound',5],['oar',2],['palm',2],['driftjar',2]],
 cinder:[['sunpiece',5],['ashmound',3],['cinderrock',4]],clay:[['clayrock',6],['handwall',2],['potbits',4]]};
const VOIDK={in:'seabed',ash:'ash'};
/* 칸: 0 막힘(밖) 1 땅 2 얕은 물(걷기) 3 깊은 물·낭떠러지(막힘) 4 길 5 마을 바닥 6 바위벽(막힘) */
const maps={};
function buildWorld(key){
  const mt=W.meta.maps[key],LD=LANDS[key],w=mt.w,h=mt.h,IN=LD.side==='in',S0=IN?11:47,rng=RNG(hashStr(key)+9101);
  const t=new Uint8Array(w*h),reg=new Uint8Array(w*h),block=new Uint8Array(w*h),props=[],at=new Map();
  const regs=LD.regs.map(id=>REG[id]);const regIx=[null,...regs],ixOf={};regs.forEach((r,i)=>ixOf[r.ix]=i+1);
  const m={key,side:LD.side,kind:'world',name:mt.name,w,h,t,reg,regIx,block,props,at,lights:[],safe:[],segs:LD.segs||[],seed:S0};
  const I=(x,y)=>y*w+x;
  /* 땅의 모양은 네 칸마다 재고 그 사이는 잇는다 */
  const GW=(w>>2)+2,GH=(h>>2)+2,GF=IN&&new Float32Array(GW*GH);if(IN)for(let y=0;y<GH;y++)for(let x=0;x<GW;x++)GF[y*GW+x]=landAt(LD,x*4/LD.k+LD.ox,y*4/LD.k+LD.oy)[1];
  const thick=(x,y)=>{const a=x>>2,b=y>>2,u=(x&3)/4,v=(y&3)/4,i=b*GW+a;return LERP(LERP(GF[i],GF[i+1],u),LERP(GF[i+GW],GF[i+GW+1],u),v);};
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=I(x,y);if(x<5||y<5||x>w-6||y>h-6){t[i]=3;continue;}
    let F=9;if(IN){F=thick(x,y)+(vnoise(x*.35,y*.35,S0+3)-.5)*.05;if(F<.46){t[i]=3;continue;}}
    let best=0,bd=1e9,b2=1e9;for(let k=1;k<regIx.length;k++){const r=regIx[k],d0=hyp(x-r.x,y-r.y)/r.r;if(d0-.4>bd||!IN&&d0>1.8)continue;const d=d0+(fbm(x*.05,y*.05,k*5+S0)-.5)*.45;if(d<bd){b2=bd;bd=d;best=k;}else if(d<b2)b2=d;}
    reg[i]=IN||bd<1.5?best:0;t[i]=F<.5?2:1;if(F<.5)continue;/* 지역과 지역 사이는 바위 등성이. 길목(passes)으로만 넘는다 */if(reg[i]&&b2-bd<.1){t[i]=6;continue;}if(!reg[i]){t[i]=3;continue;}
    const k=reg[i]?KIND[regIx[reg[i]].id]:VOIDK[LD.side],n=fbm(x*.055,y*.055,S0+90),n2=fbm(x*.14,y*.14,S0+50);
    if(k==='shoal'){if(n2<.42)t[i]=2;if(n<.25)t[i]=3;}
    else if(k==='sand'){if(n<.26)t[i]=3;else if(n<.32)t[i]=2;}
    else if(k==='snow'){if(n<.24)t[i]=3;}
    else if(k==='clay'||k==='slab'||k==='stone'){if(n>.72)t[i]=6;}
    else if(k==='scorch'){if(n<.27)t[i]=2;}
    else if(k==='cinder'){if(n>.71)t[i]=3;}
    else if(k==='moss'||k==='root'){if(n<.24)t[i]=2;}
  }
  /* 원 안의 앞바다: 루센 남쪽 물가 */
  const clear=(cx,cy,r,v)=>{for(let y=Math.floor(cy-r);y<=cy+r;y++)for(let x=Math.floor(cx-r);x<=cx+r;x++){if(x<0||y<0||x>=w||y>=h)continue;const d=hyp(x-cx,y-cy);if(d>r)continue;const i=I(x,y);if(v===5||v===4)t[i]=v;else if(t[i]===0||t[i]===3||t[i]===6)t[i]=1;else if(v===1&&t[i]===2&&rng()<.5)t[i]=1;}};
  const pts=[];const add=(x,y,r,k,id)=>pts.push({x,y,r,k,id});
  for(const f of W.fields)if(f.map===key||f.map==null&&REG[f.region].map===key)add(f.x,f.y,f.r+2,'field',f.id);
  for(const d of W.dungeons)if(d.entrance.map===key)add(d.entrance.x,d.entrance.y,3.5,'gate',d.id);
  for(const p of W.discoveries)if(p.map===key)add(p.x,p.y,2.5,'find',p.id);
  for(const p of [...W.towns,...W.posts])if(p.map===key)add(p.x,p.y,p.r+1,'town',p.id);
  for(const b of W.bosses)if(b.at&&b.at.map===key)add(b.at.x,b.at.y,(b.at.r||5)+2,'boss',b.id);
  for(const g of mt.gates)add(g.x,g.y,5,'pass',g.id);
  for(const q of [...W.mainQuests,...W.sideQuests])for(const o of q.objectives)if(o.at&&o.at.map===key){add(o.at.x,o.at.y,Math.min(4,o.at.r||2),'q',q.id);for(const p of o.points||[])add(p[0],p[1],1.6,'q',q.id);}
  for(const p of pts)clear(p.x,p.y,p.r,1);
  for(const p of [...W.towns])if(p.map===key)for(let y=Math.floor(p.y-p.r);y<=p.y+p.r;y++)for(let x=Math.floor(p.x-p.r);x<=p.x+p.r;x++){const d=hyp(x-p.x,y-p.y)+(vnoise(x*.6,y*.6,5)-.5)*2;if(d<p.r*.62)t[I(x,y)]=5;}
  /* 길: 지역 안에서 가까운 곳끼리 구불구불 잇고, 지역끼리는 길목 하나로 잇는다 */
  const regNo=p=>{const f=FIELD[p.id],g=mt.gates.find(g=>g.id===p.id),id=f?f.region:g?g.reg:null,k=id?regs.findIndex(r=>r.id===id)+1:0;return k||reg[I(CL(p.x|0,0,w-1),CL(p.y|0,0,h-1))]||1+regs.map((r,i)=>[hyp(r.x-p.x,r.y-p.y)/r.r,i]).sort((a,b)=>a[0]-b[0])[0][1];};
  const nodes=pts.filter(p=>p.k!=='q'&&p.k!=='find'&&p.k!=='boss');for(const p of pts)p.g=regNo(p);const edges=[];m.passes=[];
  for(const [a,b] of LD.links){const A=REG[a],B=REG[b],ka=regs.indexOf(A)+1,kb=regs.indexOf(B)+1,L=hyp(B.x-A.x,B.y-A.y),ux=(B.x-A.x)/L,uy=(B.y-A.y)/L;let s0=0,s1=L;for(let s=0;s<L;s++){const k=reg[I((A.x+ux*s)|0,(A.y+uy*s)|0)];if(k===ka)s0=s;if(k===kb){s1=s;break;}}const c=(s0+s1)/2,P=k=>({x:Math.round(A.x+ux*k),y:Math.round(A.y+uy*k)});
    const pa=Object.assign(P(Math.min(s0,c)-7),{r:3,k:'pass',id:a+'|'+b,g:ka}),pb=Object.assign(P(Math.max(s1,c)+7),{r:3,k:'pass',id:b+'|'+a,g:kb});for(const p of [pa,pb]){pts.push(p);nodes.push(p);clear(p.x,p.y,4,1);}edges.push([nodes.length-2,nodes.length-1,1]);m.passes.push({from:a,to:b,x:pb.x,y:pb.y,sx:pa.x,sy:pa.y},{from:b,to:a,x:pa.x,y:pa.y,sx:pb.x,sy:pb.y});}
  for(let g=1;g<regIx.length;g++){const own=nodes.map((p,i)=>i).filter(i=>nodes[i].g===g);if(!own.length)continue;const seen=[own[0]],rest=new Set(own.slice(1));while(rest.size){let b=null,bd=1e9;for(const a of seen)for(const c of rest){const d=hyp(nodes[a].x-nodes[c].x,nodes[a].y-nodes[c].y);if(d<bd){bd=d;b=[a,c];}}edges.push(b);seen.push(b[1]);rest.delete(b[1]);}}
  m.roads=[];
  const carve=(a,b,wd,road)=>{const L=hyp(b.x-a.x,b.y-a.y)||1,nx=-(b.y-a.y)/L,ny=(b.x-a.x)/L,sd=Math.floor(rng()*999);for(let s=0;s<=L;s+=.5){const u=s/L,off=(vnoise(s*.09,sd,S0)-.5)*Math.min(14,L*.3)*Math.sin(u*Math.PI);const x=a.x+(b.x-a.x)*u+nx*off,y=a.y+(b.y-a.y)*u+ny*off;
      for(let yy=Math.floor(y-wd);yy<=y+wd;yy++)for(let xx=Math.floor(x-wd);xx<=x+wd;xx++){if(xx<2||yy<2||xx>=w-2||yy>=h-2)continue;const d=hyp(xx-x,yy-y);if(d>wd)continue;const i=I(xx,yy);if(t[i]===5)continue;if(road&&d<wd-.55)t[i]=4;else if(t[i]===0||t[i]===3||t[i]===6)t[i]=1;}}};
  for(const [a,b,ps] of edges)carve(nodes[a],nodes[b],ps?2.9:1.9,true);
  for(const p of pts)if(p.k==='find'||p.k==='q'||p.k==='boss'){let b=null,bd=1e9;for(const n of nodes){const d=hyp(n.x-p.x,n.y-p.y)+(n.g===p.g?0:999);if(d<bd){bd=d;b=n;}}carve(p,b,1.5,false);}
  /* 놓이는 것 */
  const keep=(x,y,r)=>{for(const p of pts)if(Math.abs(p.x-x)<p.r+r&&Math.abs(p.y-y)<p.r+r&&hyp(p.x-x,p.y-y)<(p.k==='field'?-1:p.k==='town'?p.r*.96:Math.min(p.r,3))+r)return true;return false;};
  const put=(kind,x,y,o)=>{const p=Object.assign({kind,x,y,v:Math.floor(hash2(x*7,y*13,3)*4)},o);props.push(p);const c=(x>>3)+','+(y>>3);if(!at.has(c))at.set(c,[]);at.get(c).push(p);
    if(p.b){const r=p.b;for(let yy=Math.floor(y-r+.5);yy<=Math.floor(y+r-.5);yy++)for(let xx=Math.floor(x-r+.5);xx<=Math.floor(x+r-.5);xx++)if(xx>=0&&yy>=0&&xx<w&&yy<h)block[I(xx,yy)]=1;}return p;};
  m.put=put;
  const SOFT=new Set(['reed','bush','fern','redreed','wheat','whitebit','potbits','mushroom','drift','ashmound','oar']);
  for(let y=2;y<h-2;y++)for(let x=2;x<w-2;x++){const i=I(x,y);if(t[i]!==1&&!(t[i]===2&&hash2(x,y,9)<.3))continue;const k=reg[i]?KIND[regIx[reg[i]].id]:VOIDK[LD.side];const L=SCATTER[k]||SCATTER.sand;
    const dn=fbm(x*.13,y*.13,S0+200),p0=k==='wheat'?.17:k==='moss'||k==='root'?.14:.075;if(hash2(x,y,S0+31)>p0*(dn>.55?1.8:dn<.42?.35:1))continue;
    let tot=0;for(const a of L)tot+=a[1];let q=hash2(x,y,S0+77)*tot,kd=L[0][0];for(const a of L){q-=a[1];if(q<=0){kd=a[0];break;}}
    if(keep(x,y,1.2))continue;const inField=pts.some(p=>p.k==='field'&&hyp(p.x-x,p.y-y)<p.r);if(inField&&!SOFT.has(kd)&&hash2(x,y,5)<.72)continue;
    put(kd,x+.5,y+.5,SOFT.has(kd)?{}:{b:.5});}
  /* 마을 집 */
  for(const p of W.towns)if(p.map===key)buildTown(m,p,put,I,rng);
  for(const p of W.posts)if(p.map===key){put('fire',p.x+1.6,p.y+1.6,{b:.5,light:4.2});put('tent',p.x-2.6,p.y-2.2,{b:1});put('naru',p.x-.5,p.y+2.6,{act:'naru',place:p.id,b:.5,light:2.5});m.safe.push({x:p.x,y:p.y,r:p.r-.5,id:p.id});}
  for(const d of W.dungeons)if(d.entrance.map===key&&d.id!=='d_door')put('cave',d.entrance.x+.5,d.entrance.y+.5,{act:'dungeon',dgn:d.id,b:1,light:2.2});
  for(const d of W.discoveries)if(d.map===key)put(d.kind==='wall'?'handwall2':d.kind==='chair'?'chair':'shrine',d.x+.5,d.y+.5,{act:'find',find:d,b:.5,light:d.kind==='shrine'?2.4:0});
  /* 배는 물가에 댄다: 길 끝에서 바다 쪽으로 부두를 낸다 */
  for(const g of mt.gates)if(g.sea&&!g.dock){g.dock=1;const r=REG[g.reg];let b=null;for(let i=0;i<32;i++){const a=i/32*TAU,ux=Math.cos(a),uy=Math.sin(a);for(let d=2;d<22;d++){const x=Math.round(g.x+ux*d),y=Math.round(g.y+uy*d);if(x<7||y<7||x>w-8||y>h-8)break;if(t[I(x,y)]===3&&thick(x,y)<.47){if(!b||d<b.d)b={d,ux,uy};break;}if(t[I(x,y)]===6)break;}}
    if(b){for(let d=0;d<b.d+2;d+=.5)for(const q of [-1,0,1]){const x=Math.round(g.x+b.ux*d-b.uy*q),y=Math.round(g.y+b.uy*d+b.ux*q);t[I(x,y)]=5;block[I(x,y)]=0;}for(const p of props)if(!p.act&&p.b&&hyp(p.x-g.x-b.ux*b.d/2,p.y-g.y-b.uy*b.d/2)<b.d/2+2){p.gone=1;block[I(p.x|0,p.y|0)]=0;}for(let i=props.length-1;i>=0;i--)if(props[i].gone)props.splice(i,1);for(const [c,L] of at)at.set(c,L.filter(p=>!p.gone));g.x=Math.round(g.x+b.ux*(b.d+1));g.y=Math.round(g.y+b.uy*(b.d+1));g.ux=b.ux;g.uy=b.uy;}}
  for(const g of mt.gates)put(g.rift?'gatering':g.sea?'boat':'way',g.x+.5+(g.ux||0)*1.7,g.y+.5+(g.uy||0)*1.7,{act:'pass',gate:g,light:g.rift?5:3,b:g.rift||g.sea?0:.5});
  for(const q of m.passes)put('way',q.sx+2.5,q.sy+.5,{act:'sign',to:q.to,b:.5,light:2.4});
  const mark=(kind,side,x,y,o)=>{const p=oldToNew(side,Math.floor(x),Math.floor(y));if(p.map===key)put(kind,p.x+(x%1),p.y+(y%1),o);};
  mark('pillarlight','in',28.5,124.5,{b:1,light:9});mark('sunmachine','in',122.5,103.5,{b:1.5,light:4});mark('ladder','in',182.5,214.5,{b:1});mark('kilnsite','in',188.5,224.5,{show:()=>questDone('m307')&&questDone('m306')});
  mark('bigkiln','ash',43.5,107.5,{b:2,light:4});for(let i=0;i<9;i++){const a=i*.7+.3;mark('deadsun','ash',160+Math.cos(a)*(6+i*2.1),50+Math.sin(a*1.3)*(5+i*1.9),{float:1});}
  for(let i=0;i<22;i++){const a=i/22*TAU;mark('standbone','ash',96+Math.cos(a)*(9+(i%4)*2.3)+.5,120+Math.sin(a)*(8+(i%3)*2.4)+.5,{b:.5});}
  /* 마을로 드는 길에는 등이 서 있다 */
  for(const p of W.towns)if(p.map===key)for(let k=0;k<400;k++){const a=rng()*TAU,d=p.r+2+rng()*26,x=Math.floor(p.x+Math.cos(a)*d),y=Math.floor(p.y+Math.sin(a)*d);if(x<4||y<4||x>w-5||y>h-5||t[I(x,y)]!==1||block[I(x,y)])continue;if(![[1,0],[-1,0],[0,1],[0,-1]].some(([u,v])=>t[I(x+u,y+v)]===4)||props.some(q=>q.kind==='lamp'&&hyp(q.x-x,q.y-y)<8))continue;put('lamp',x+.5,y+.5,{b:.5,light:3.2});}
  /* 갈 수 있는지 확인: 막힌 곳은 뚫는다 */
  for(const p of pts){const i=I(Math.floor(p.x),Math.floor(p.y));if(t[i]!==1&&t[i]!==2&&t[i]!==4&&t[i]!==5)t[i]=1;}
  const st0=[...W.towns,...W.posts].find(p=>p.map===key),st1=nearFree(m,st0.x,st0.y)||st0,reach=floodFrom(m,Math.floor(st1.x),Math.floor(st1.y));m.unreached=[];
  for(const p of pts){let ok=false;for(let yy=-2;yy<=2&&!ok;yy++)for(let xx=-2;xx<=2;xx++)if(reach[I(CL(Math.floor(p.x)+xx,0,w-1),CL(Math.floor(p.y)+yy,0,h-1))]){ok=true;break;}if(!ok)m.unreached.push(p.id);}
  m.spawnMaps=1;return m;
}
function floodFrom(m,x,y){const {w,h}=m,v=new Uint8Array(w*h),q=[y*w+x];v[q[0]]=1;for(let k=0;k<q.length;k++){const i=q[k],cx=i%w,cy=i/w|0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>=w||ny>=h)continue;const j=ny*w+nx;if(v[j]||!walkT(m,nx,ny))continue;v[j]=1;q.push(j);}}return v;}
const HOUSE={t_lusen:['#a4503c','#d8c9a8','plank'],t_iren:['#c98f86','#efe2d3','coral'],t_gordin:['#7d4a38','#b79a82','stone'],t_kanon:['#c9a44c','#b0a79c','tile'],t_eira:['#e4ecf0','#8a7a68','bone'],t_nox:['#4a2430','#9a5a48','earth'],t_geumeum:['#4d4a4d','#8f8a86','stone'],t_gama:['#7a4632','#bd8560','earth']};
function buildTown(m,p,put,I,rng){m.safe.push({x:p.x,y:p.y,r:p.r,id:p.id});const st=HOUSE[p.id];const near=(x,y,r)=>p.npcs.some(n=>hyp(n.x-x,n.y-y)<r);
  const qpts=[];for(const q of [...W.mainQuests,...W.sideQuests])for(const o of q.objectives)if(o.at&&o.at.map===p.map&&hyp(o.at.x-p.x,o.at.y-p.y)<p.r+4){if(o.points)qpts.push(...o.points);else qpts.push([o.at.x,o.at.y]);}
  let n=0;const done=[];for(let k=0;k<160&&n<9;k++){const a=rng()*TAU,d=p.r*(.58+rng()*.4),x=Math.round(p.x+Math.cos(a)*d),y=Math.round(p.y+Math.sin(a)*d);
    if(near(x,y,3.1)||qpts.some(q=>hyp(q[0]-x,q[1]-y)<3)||done.some(q=>hyp(q[0]-x,q[1]-y)<4.6))continue;let road=false;for(let yy=-2;yy<=2;yy++)for(let xx=-2;xx<=2;xx++)if(m.t[I(x+xx,y+yy)]===4)road=true;if(road)continue;
    done.push([x,y]);n++;put('house',x+.5,y+.5,{b:1.5,roof:st[0],wall:st[1],style:st[2],v:k%3,light:2.6,win:1});}
  put('naru',p.x-2.5,p.y+p.r*.6,{act:'naru',place:p.id,b:.5,light:3});put('fire',p.x+.5,p.y-.5,{b:.5,light:5});
  put('board',p.x-3.5,p.y+2.5,{act:'board',place:p.id,b:.5});put('stash',p.x+3.5,p.y+1.5,{act:'stash',b:.5});put('jarstall',p.x+4.5,p.y-3.5,{act:'gamble',b:.5});put('deadsun',p.sv.rift,p.sv.rifty,{act:'rift',b:.5,light:4,float:1});
  for(let k=0;k<10;k++){const a=k/10*TAU+.2,x=p.x+Math.cos(a)*p.r*.55,y=p.y+Math.sin(a)*p.r*.55;if(!near(x,y,1.4)&&!qpts.some(q=>hyp(q[0]-x,q[1]-y)<1.6))put(k%2?'lamp':'crate',Math.floor(x)+.5,Math.floor(y)+.5,{b:.5,light:k%2?3.2:0});}
  if(p.id==='t_lusen')put('lighthouse',p.x+4.5,p.y-11.5,{b:2,light:9});}
/* 던전: 방을 나무로 잇고 고리를 하나둘 더한다 */
function buildDungeon(d,floor,seed){const rng=RNG(hashStr(d.id)+floor*977+seed*31),[w,h]=d.floorSize||[60,60],t=new Uint8Array(w*h),reg=new Uint8Array(w*h),block=new Uint8Array(w*h),I=(x,y)=>y*w+x;
  const m={key:d.id+':'+floor,kind:'dungeon',dgn:d,floor,name:d.name+(d.floors>1?' '+floor+'층':''),w,h,t,reg,regIx:[null],block,props:[],at:new Map(),lights:[],safe:[],rooms:[],seed:hashStr(d.id)&1023,tone:DTONE[d.look||d.id]||DTONE.d_tide};
  const last=floor===d.floors,n=rng.int(d.rooms[0],d.rooms[1]);
  if(d.id==='d_door'){m.rooms=[{x:3,y:3,w:22,h:22}];}
  else{for(let k=0;k<900&&m.rooms.length<n;k++){const rw=rng.int(8,13),rh=rng.int(8,13),b=last&&!m.rooms.length?{w:18,h:18}:{w:rw,h:rh};const r={x:rng.int(3,w-b.w-4),y:rng.int(3,h-b.h-4),w:b.w,h:b.h};if(m.rooms.some(o=>r.x<o.x+o.w+2&&o.x<r.x+r.w+2&&r.y<o.y+o.h+2&&o.y<r.y+r.h+2))continue;m.rooms.push(r);}}
  const C=r=>[Math.floor(r.x+r.w/2),Math.floor(r.y+r.h/2)];
  const carveR=r=>{for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++){const ex=Math.min(x-r.x,r.x+r.w-1-x),ey=Math.min(y-r.y,r.y+r.h-1-y);if(ex+ey<2&&rng()<.7)continue;t[I(x,y)]=1;}};
  m.rooms.forEach(carveR);const hall=(a,b)=>{let [x,y]=C(a);const [tx,ty]=C(b);const step=()=>{for(let yy=-1;yy<=1;yy++)for(let xx=-1;xx<=1;xx++)if(x+xx>1&&y+yy>1&&x+xx<w-2&&y+yy<h-2)t[I(x+xx,y+yy)]=1;};const f=rng()<.5;
    const go=(ax)=>{if(ax)while(x!==tx){x+=Math.sign(tx-x);step();}else while(y!==ty){y+=Math.sign(ty-y);step();}};go(f);go(!f);};
  const inS=[0],out=new Set(m.rooms.map((_,i)=>i).slice(1));const deg=m.rooms.map(()=>0);while(out.size){let b=null,bd=1e9;for(const a of inS)for(const c of out){const [x1,y1]=C(m.rooms[a]),[x2,y2]=C(m.rooms[c]),q=hyp(x1-x2,y1-y2);if(q<bd){bd=q;b=[a,c];}}hall(m.rooms[b[0]],m.rooms[b[1]]);deg[b[0]]++;deg[b[1]]++;inS.push(b[1]);out.delete(b[1]);}
  for(let k=0;k<2&&m.rooms.length>4;k++)hall(rng.pick(m.rooms),rng.pick(m.rooms));
  /* 입구: 보스방(0)에서 가장 먼 방. 내려가는 곳: 보스 층이 아니면 방 0 */
  let far=0,fd=-1;m.rooms.forEach((r,i)=>{const [a,b]=C(r),[x,y]=C(m.rooms[0]);const q=hyp(a-x,b-y);if(i&&q>fd){fd=q;far=i;}});
  m.entry=m.rooms.length>1?far:0;m.exitRoom=0;const [ex,ey]=C(m.rooms[m.entry]);m.start={x:ex+.5,y:ey+1.5};if(d.id==='d_door')m.start={x:14,y:21};
  const put=(kind,x,y,o)=>{const p=Object.assign({kind,x,y,v:rng.int(0,3)},o);m.props.push(p);const c=(x>>3)+','+(y>>3);if(!m.at.has(c))m.at.set(c,[]);m.at.get(c).push(p);if(p.b)block[I(Math.floor(x),Math.floor(y))]=1;return p;};m.put=put;
  if(d.id!=='d_door')put('stairup',ex+.5,ey-.5,{act:'up',b:.5,light:3.2});else put('thedoor',14.5,24.5,{act:'doorout',light:5});
  if(!last){const [a,b]=C(m.rooms[0]);put('stairdown',a+.5,b+.5,{act:'down',b:.5,light:3.2});}
  m.rooms.forEach((r,i)=>{if(d.id==='d_door')return;for(let k=0;k<rng.int(2,4);k++){const x=rng.int(r.x+1,r.x+r.w-2),y=rng.int(r.y+1,r.y+r.h-2);if(hyp(x-ex,y-ey)<3||i===0&&hyp(x-C(r)[0],y-C(r)[1])<7||block[I(x,y)])continue;put(rng.pick(m.tone.props),x+.5,y+.5,{b:.5});}
    put('dlamp',r.x+1.5,r.y+1.5,{light:4.5,b:.5});if(i!==m.entry&&rng()<.75){put('urn',r.x+r.w-2+.5,r.y+1.5,{act:'break',b:.5});put('urn',r.x+r.w-2.5,r.y+2.5,{act:'break',b:.5});}});
  const cr=m.rooms.map((_,i)=>i).filter(i=>i!==m.entry&&i!==0);m.eliteRoom=cr.length?cr[rng.int(0,cr.length-1)]:-1;const c2=cr.filter(i=>i!==m.eliteRoom);m.chestRoom=c2.length?rng.pick(c2):-1;
  if(m.chestRoom>=0){const [a,b]=C(m.rooms[m.chestRoom]);put('chest',a+.5,b+.5,{act:'chest',b:.5,light:1.6});}
  const v=floodFrom(m,Math.floor(m.start.x),Math.floor(m.start.y));const [bx,by]=C(m.rooms[0]);let ok=false;for(let yy=-2;yy<=2;yy++)for(let xx=-2;xx<=2;xx++)if(v[I(bx+xx,by+yy)])ok=true;if(!ok&&seed<1e6)return buildDungeon(d,floor,seed+7919);
  m.bossAt={x:bx+.5,y:by+.5};m.reach=v;return m;}
const DTONE={d_tide:{c:['#5b625f','#87908a','#3c4344'],k:'rock',props:['rock','babysun','babysun']},d_bell:{c:['#4c626b','#7d9ba3','#2f4048'],k:'slab',props:['coral','rock']},d_stair:{c:['#6a5a50','#93806f','#40342e'],k:'slab',props:['heatstone','rock','anvil']},d_ink:{c:['#4a4654','#77708a','#2b2834'],k:'slab',props:['shelf','shelf','cog']},
 d_coffin:{c:['#8fb0c2','#cfe3ec','#5a7a90'],k:'snow',props:['icerock','icecoffin']},d_cradle:{c:['#8d857a','#c4baa6','#59524a'],k:'stone',props:['bonepost','cradle']},d_wait:{c:['#5c585a','#8d8786','#37343a'],k:'slab',props:['nameslab','rock']},d_naru:{c:['#8a5a44','#b98667','#54362a'],k:'clay',props:['handwall','potbits']},
 d_broken:{c:['#3d3432','#6b5146','#241d1d'],k:'cinder',props:['sunpiece','cinderrock']},d_kiln:{c:['#8a5440','#c08262','#4f3028'],k:'clay',props:['clayrock','potbits','mural']},d_door:{c:['#5a5458','#8f878a','#332f36'],k:'ash',props:['ashmound']},d_lens:{c:['#7fb4c6','#d3ecf0','#44697c'],k:'glass',props:['lens','glassrock']},
 d_tiel:{c:['#6a5648','#957e6a','#40332a'],k:'wood',props:['shoes','crate']},d_root:{c:['#54342c','#805a44','#311e1c'],k:'root',props:['skyroot','mushroom']},d_bottom:{c:['#52707c','#a5b6b0','#2f444e'],k:'sand',props:['ribs','standbone']}};
function walkT(m,x,y){if(x<0||y<0||x>=m.w||y>=m.h)return false;const i=y*m.w+x,t=m.t[i];return (t===1||t===2||t===4||t===5)&&!m.block[i];}
const walkable=(m,x,y)=>walkT(m,Math.floor(x),Math.floor(y));
/* 몸이 있는 것의 이동: 축을 나눠 미끄러진다 */
function moveBody(m,e,dx,dy,r){r=r||.28;let mv=false;const ok=(x,y)=>walkable(m,x-r,y-r)&&walkable(m,x+r,y-r)&&walkable(m,x-r,y+r)&&walkable(m,x+r,y+r)&&!(e.isMob&&inSafe(x,y));
  if(ok(e.x+dx,e.y+dy)){e.x+=dx;e.y+=dy;return true;}
  if(dx&&ok(e.x+dx,e.y)){e.x+=dx;mv=true;}if(dy&&ok(e.x,e.y+dy)){e.y+=dy;mv=true;}
  if(!mv&&!ok(e.x,e.y)){const p=nearFree(m,e.x,e.y);if(p){e.x=LERP(e.x,p.x,.2);e.y=LERP(e.y,p.y,.2);}}return mv;}
function nearFree(m,x,y,R0){const fx=Math.floor(x),fy=Math.floor(y);for(let r=0;r<(R0||9);r++)for(let yy=-r;yy<=r;yy++)for(let xx=-r;xx<=r;xx++){if(Math.max(Math.abs(xx),Math.abs(yy))!==r)continue;if(walkT(m,fx+xx,fy+yy))return {x:fx+xx+.5,y:fy+yy+.5};}return null;}
function los(m,x1,y1,x2,y2){const d=hyp(x2-x1,y2-y1),n=Math.ceil(d*2.5);for(let i=1;i<n;i++){const u=i/n,x=Math.floor(x1+(x2-x1)*u),y=Math.floor(y1+(y2-y1)*u);const k=y*m.w+x;if(m.t[k]===6||m.kind==='dungeon'&&m.t[k]===0||m.block[k])return false;}return true;}
const fits=(m,x,y)=>walkable(m,x-.29,y-.29)&&walkable(m,x+.29,y-.29)&&walkable(m,x-.29,y+.29)&&walkable(m,x+.29,y+.29);
function clearWalk(m,x1,y1,x2,y2){const n=Math.ceil(hyp(x2-x1,y2-y1)*4);for(let i=1;i<=n;i++){const u=i/n;if(!fits(m,x1+(x2-x1)*u,y1+(y2-y1)*u))return false;}return true;}
/* 길찾기: 가까운 창 안에서 A* */
function findPath(m,x1,y1,x2,y2,max){const sx=Math.floor(x1),sy=Math.floor(y1);let tx=Math.floor(x2),ty=Math.floor(y2);if(!walkT(m,tx,ty)){const p=nearFree(m,x2,y2,14);if(!p)return null;tx=Math.floor(p.x);ty=Math.floor(p.y);x2=p.x;y2=p.y;}
  if(!fits(m,x2,y2)){x2=tx+.5;y2=ty+.5;}if(clearWalk(m,x1,y1,x2,y2))return [{x:x2,y:y2}];
  const R0=max||44,ox=sx-R0,oy=sy-R0,N=R0*2+1;if(Math.abs(tx-sx)>R0||Math.abs(ty-sy)>R0){const d=hyp(tx-sx,ty-sy),u=(R0-2)/d;const p=nearFree(m,sx+(tx-sx)*u,sy+(ty-sy)*u,10);if(!p)return null;tx=Math.floor(p.x);ty=Math.floor(p.y);x2=p.x;y2=p.y;}
  const g=new Float32Array(N*N).fill(1e9),from=new Int32Array(N*N).fill(-1),K=(x,y)=>(y-oy)*N+(x-ox);const hp=[];
  const push=(f,i)=>{hp.push([f,i]);let c=hp.length-1;while(c>0){const p=(c-1)>>1;if(hp[p][0]<=hp[c][0])break;[hp[p],hp[c]]=[hp[c],hp[p]];c=p;}};
  const pop=()=>{const r=hp[0],l=hp.pop();if(hp.length){hp[0]=l;let c=0;for(;;){let a=c*2+1;if(a>=hp.length)break;if(a+1<hp.length&&hp[a+1][0]<hp[a][0])a++;if(hp[c][0]<=hp[a][0])break;[hp[c],hp[a]]=[hp[a],hp[c]];c=a;}}return r;};
  const H=(x,y)=>{const dx=Math.abs(x-tx),dy=Math.abs(y-ty);return Math.max(dx,dy)+.41*Math.min(dx,dy);};const s=K(sx,sy);g[s]=0;push(H(sx,sy),s);let best=s,bh=H(sx,sy),it=0;const goal=K(tx,ty);
  while(hp.length&&it++<7000){const [f,i]=pop();if(i===goal){best=i;break;}const x=i%N+ox,y=(i/N|0)+oy;if(f-H(x,y)>g[i]+.01)continue;const hh=H(x,y);if(hh<bh){bh=hh;best=i;}
    for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const nx=x+dx,ny=y+dy;if(nx<ox||ny<oy||nx>=ox+N||ny>=oy+N||!walkT(m,nx,ny))continue;if(dx&&dy&&(!walkT(m,x+dx,y)||!walkT(m,x,y+dy)))continue;const c=g[i]+(dx&&dy?1.414:1),j=K(nx,ny);if(c<g[j]-.001){g[j]=c;from[j]=i;push(c+H(nx,ny),j);}}}
  const raw=[];for(let i=best;i!==-1&&i!==s;i=from[i])raw.push({x:i%N+ox+.5,y:(i/N|0)+oy+.5});raw.reverse();if(!raw.length)return null;if(best===goal)raw[raw.length-1]={x:x2,y:y2};
  /* 곧은 데는 펴기 */
  const out=[];let cx=x1,cy=y1,k=0;if(!clearWalk(m,x1,y1,raw[0].x,raw[0].y)){cx=sx+.5;cy=sy+.5;out.push({x:cx,y:cy});}while(k<raw.length){let j=Math.min(raw.length-1,k+14);while(j>k&&!clearWalk(m,cx,cy,raw[j].x,raw[j].y))j--;out.push(raw[j]);cx=raw[j].x;cy=raw[j].y;k=j+1;}return out;}
const getMap=k=>maps[k]||(maps[k]=buildWorld(k));

/* 옆모습 판(본편)과 함께 쓰는 코드가 부르는 이름들. 쿼터뷰에는 높이가 없다 */
const actsOf=m=>m.props.filter(p=>p.act),settle=(m,e)=>e;
/* 땅이 두 장이던 때의 저장: 서 있던 자리·흘린 단추·밝힌 지도를 새 땅으로 옮긴다 */
function moveSave(d){if(d.qmap>=2)return;d.qmap=2;const OW={in:320,ash:224},mvp=o=>{if(!o||!OW[o.map])return;Object.assign(o,oldToNew(o.map,o.x,o.y));};
  mvp(d.at);mvp(d.corpse);const old=d.fog||{};d.fog={};for(const k in OW){const s=old[k],w=OW[k]/8;if(typeof s!=='string')continue;for(let i=0;i<s.length;i++)if(s[i]==='1'){const p=oldToNew(k,i%w*8+4,(i/w|0)*8+4),M=W.meta.maps[p.map],fw=Math.ceil(M.w/8),fh=Math.ceil(M.h/8),a=d.fog[p.map]=d.fog[p.map]||Array(fw*fh).fill('0');for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++){const X=(p.x>>3)+x,Y=(p.y>>3)+y;if(X>=0&&Y>=0&&X<fw&&Y<fh&&x*x+y*y<7)a[Y*fw+X]='1';}}}for(const k in d.fog)d.fog[k]=d.fog[k].join('');}
