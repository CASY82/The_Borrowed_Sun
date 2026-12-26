const fs0=require('fs'),assert0=require('node:assert/strict');
const harness=fs0.readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0];
function audit(){
 const heroes=S.g2?.proto?[C.seon]:[C.seon,C.bran];
 S.lv=250;S.state='play';S.aw={};
 if(S.g2)S.g2.side=new Proxy({},{get:()=>true});
 let total=0,ults=0,edges=0,tiers=0;
 const check=(ok,why)=>{if(!ok)throw Error(why)};
 for(const ch of heroes){
  P.cur=ch.id;ch.spFree=500;S.aw[ch.id]={1:'done',2:'done',3:'done'};
  const list=SKILLS[ch.id].filter(s=>!/^aw[45]$/.test(s.tab));/* 4·5차는 책으로만 열려 선행이 없다 (test-awaken45) */
  for(const s of list){
   total++;ch.sk={};
   const parents=new Set();
   function walk(node,seen){
    check(node&&!seen.includes(node.id),'missing or cyclic '+s.id);
    for(const p of [...node.pre,...(node.xpre||[])]){
     parents.add(p);walk(skDef(ch,p),[...seen,node.id]);
    }
   }
   walk(s,[]);
   if(s.row>0)check(parents.size,'orphan '+s.id);
   if(s.row===4&&/^atk[012]$/.test(s.branch)){
    ults++;check(s.pre.some(id=>id.endsWith('_combo')),'combo '+s.id);
   }
   for(const id of parents)ch.sk[id]=1;
   check(!canLearn(ch,s),s.id+' '+canLearn(ch,s));
   for(const id of parents){
    edges++;delete ch.sk[id];const sp=ch.spFree;
    check(canLearn(ch,s)?.startsWith('선행'),s.id+' bypass '+id);
    addSP(s.id);check(ch.spFree===sp&&!ch.sk[s.id],'spent '+s.id);
    ch.sk[id]=1;
   }
  }
  const combo=list.find(s=>s.id.endsWith('_combo'));
  const ult=list.find(s=>s.pre.includes(combo.id));
  ch.sk={[ult.id]:4,[list[0].id]:1};ch.keys.A=ult.id;ch.spFree=7;
  check(repairSkillTree(ch)===4&&ch.spFree===11&&!ch.keys.A&&ch.sk[list[0].id]===1&&!repairSkillTree(ch),'refund');
 }
 if(S.g2){
  S.g2.combatT=0;save=()=>{};
  for(const [mid,T] of Object.entries(G2_TREE)){
   for(let i=0;i<T.length;i++){
    tiers++;
    for(let j=0;j<i;j++){
     S.g2.mtree[mid]={};const p=g2TreeOf(mid);
     for(let k=0;k<i;k++)if(k!==j)p[k]=0;
     g2TreePick(mid,i,1);check(p[i]==null,mid+' skip '+j);
    }
    S.g2.mtree[mid]={};for(let k=0;k<=i;k++)g2TreePick(mid,k,0);
    check(g2TreeOf(mid)[i]===0,mid+' legal '+i);
   }
  }
 }
 return {total,ults,edges,tiers};
}
for(const sequel of [false,true]){
 const f=sequel?'geonnen/index.html':'index.html';
 eval(harness.replace("'index.html'",JSON.stringify(f))+`
 const res=vm.runInContext((sequel?'g2NewGame();':'reset();')+'('+audit.toString()+')()',c);
 assert0.equal(res.total,sequel?190:341);assert0.equal(res.ults,sequel?9:18);console.log(f,res);
 `);
}
