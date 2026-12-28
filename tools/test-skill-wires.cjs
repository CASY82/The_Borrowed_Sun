/* 스킬 창의 선이 실제 선행 조건과 같은지 본다 (1·2탄 모든 트리, 3탄 직업 셋).
   두 선이 서로 닿거나(그러면 선행이 아닌 스킬과 이어져 보인다), 선이 다른 스킬 칸을 지나가면 실패. */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),headless=require('./lib-headless.cjs');
const RH=70,CW=92,HALF=23;
/* 선을 1px 간격 점으로 찍어 거리를 잰다 */
const dots=pts=>pts.slice(1).flatMap(([x,y],i)=>{const [a,b]=pts[i],n=Math.ceil(Math.hypot(x-a,y-b));return Array.from({length:n+1},(_,k)=>[a+(x-a)*k/n,b+(y-b)*k/n]);});
const GAP=8;/* 선 굵기 3 + 눈에 띄는 틈 */
const bad=[];
for(const g of [1,2]){
 const r=headless(g,{storage:headless.unlock()});
 for(const who of g===1?['seon','bran']:['seon']){
  /* 4·5차는 책으로만 열려 선행이 없다 */
  const list=r.J(`SKILLS.${who}.filter(s=>!/^aw[45]$/.test(s.tab)).map(s=>({id:s.id,name:s.name,tree:s.tab+'/'+(s.branch||''),row:s.row,col:s.col,pre:s.pre,xpre:s.xpre||[]}))`);
  const by=new Map(list.map(s=>[s.id,s])),pos=s=>({cx:s.col*CW,cy:s.row*RH});let wires=0;
  for(const tree of new Set(list.map(s=>s.tree))){
   const nodes=list.filter(s=>s.tree===tree),edges=[],at=g+'탄 '+who+' '+tree+' ';
   assert.equal(new Set(nodes.map(s=>s.row+':'+s.col)).size,nodes.length,at+'같은 칸');
   for(const s of nodes){
    if(s.xpre.length)bad.push(at+s.name+' 화면에 선이 없는 선행');
    for(const id of s.pre){
     const p=by.get(id);
     if(!p||p.tree!==tree||p.row>=s.row){bad.push(at+s.name+' 선행을 그릴 수 없음 '+id);continue;}
     const pts=r.J(`skillWire(${JSON.stringify(pos(p))},${JSON.stringify(pos(s))},${RH})`);
     edges.push({p,s,dots:dots(pts)});wires++;
    }
   }
   edges.forEach((e,i)=>{
    for(const n of nodes){
     if(n===e.p||n===e.s)continue;const {cx,cy}=pos(n);
     if(e.dots.some(([x,y])=>Math.abs(x-cx)<=HALF&&Math.abs(y-cy)<=HALF))bad.push(at+e.p.name+' → '+e.s.name+' 선이 '+n.name+' 칸을 지남');
    }
    for(const f of edges.slice(i+1))if(e.dots.some(([x,y])=>f.dots.some(([a,b])=>Math.hypot(x-a,y-b)<GAP)))
     bad.push(at+'선이 닿음: '+e.p.name+' → '+e.s.name+' / '+f.p.name+' → '+f.s.name);
   });
  }
  console.log(g+'탄',who,'스킬',list.length,'선',wires);
 }
}
assert.deepEqual([...new Set(bad)],[]);

/* 3탄: 세로줄 하나가 그대로 선이다. 바로 위 칸이 유일한 선행이고, 그것 없이는 못 익힌다 */
const html=fs.readFileSync(__dirname+'/../jieun/index.html','utf8');
const cut=(a,b)=>{const n=html.indexOf(a),m=html.indexOf(b,n);assert(n>=0&&m>n,a);return html.slice(n,m);};
vm.runInNewContext(cut('const SK={','const clsOf=')+cut('const skMax=id','/* 쓰는 셈 */')+`
const G={hero:{safe:true,bf:{}}},toast=()=>{};let S,n=0;
for(const cls of CLS)for(const tab in TREE[cls])for(const line of TREE[cls][tab])line.slice(1).forEach(([req,id],i,A)=>{
 S={cls,lv:70,sk:{},sp:9,bar:{L:'atk',R:null,k:[null,null,null,null,null,null]}};
 const need=i?A[i-1][1]:null;assert.equal(preOf(id),need,cls+' '+id);assert.equal(reqOf(id),req);
 if(need){for(const [,k] of A)if(k!==need&&k!==id)S.sk[k]=1;assert(!learn(id)&&S.sp===9,cls+' '+id+' 선행 없이 익힘');S.sk[need]=1;}
 S.lv=req-1;assert(!learn(id),id+' 레벨 전');S.lv=req;assert(learn(id)&&S.sp===8,id);n++;
});
console.log('3탄 직업',CLS.length,'스킬',n);`,{assert,console});
console.log('PASS: 스킬 창의 선 = 실제 선행 조건');
