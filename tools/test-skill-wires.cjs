/* 스킬 창의 선이 실제 선행 조건과 같은지 본다 (1·2탄 모든 트리, 3탄 직업 셋).
   닿은 선을 따라 이어져 보이는 스킬이 진짜 선행과 다르거나, 선이 다른 스킬 칸을 지나가면 실패. */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),headless=require('./lib-headless.cjs');
const RH=70,CW=92,HALF=23;
const touch=(a,b)=>Math.max(a[0],b[0])<=Math.min(a[2],b[2])&&Math.max(a[1],b[1])<=Math.min(a[3],b[3]);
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
     const seg=pts.slice(1).map(([x,y],i)=>[Math.min(x,pts[i][0]),Math.min(y,pts[i][1]),Math.max(x,pts[i][0]),Math.max(y,pts[i][1])]);
     edges.push({p,s,seg});wires++;
    }
   }
   for(const e of edges){
    for(const n of nodes){
     if(n===e.p||n===e.s)continue;const {cx,cy}=pos(n),box=[cx-HALF,cy-HALF,cx+HALF,cy+HALF];
     if(e.seg.some(q=>touch(q,box)))bad.push(at+e.p.name+' → '+e.s.name+' 선이 '+n.name+' 칸을 지남');
    }
    for(const f of edges)if(f.s!==e.s&&!e.s.pre.includes(f.p.id)&&e.seg.some(a=>f.seg.some(b=>touch(a,b))))
     bad.push(at+e.s.name+' 선행이 아닌 '+f.p.name+' 와 이어져 보임');
   }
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
