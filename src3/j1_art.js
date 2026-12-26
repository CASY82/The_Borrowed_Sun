/* 지은 해 전용 이미지. HTML 안의 WebP를 한 번만 풀고, 같은 칸은 다시 사용한다. */
const JArt=(()=>{
 const sheets={}, cache=new Map();
 const ready=Promise.all(Object.entries(JIEUN_ART).map(async ([key,data])=>{
   const im=new Image(); im.src='data:image/webp;base64,'+data;
   try{await im.decode();sheets[key]=im;}catch(e){console.warn('그림 읽기 실패',key,e);}
 }));
 const lists={
  people:'dawn darae nell meoru miru jaetu goram dura seori tesa pori serafin rena danu ina haje kkotdam mureu noeul areum aur seon kron bori',
  folk:'york_l bread_l smith_l granny_l sora_i tide_i smith_i merc_i naru_i salt_g hern_g merc_g naru_g gold_k smith_k merc_k stash_k naru_k oldlady_k tak_e fur_e smith_e merc_e naru_e scribe_n seed_n fruit_n smith_n merc_n boat_m porridge_m jar_m smith_m dol_g smith_g naru_ga',
  extras:'glass_b coal_t rope_r shell_r farm_w crumb_g',
  prop1:'rock cinderrock clayrock icerock glassrock glasslump saltpillar heatstone coral reed redreed wheat bush fern mushroom tree wisteria pine burnt skyroot ashmound palm oar driftjar urn sunpiece potbits whitecol whitebit bonepost standbone ribs cradle lens seedpod drift',
  prop2:'scare wallbit handwall babysun anvil shelf cog icecoffin nameslab mural shoes way lampdead lamp crate fire tent naru board stash chest chestopen jarstall shrine chair cave stairup stairdown pillarlight gatering deadsun sunmachine ladder kilnsite bigkiln thedoor',
  house:'lighthouse house',
  skills:'ember_flick hammer_swing ash_handful coal_furrow bellows anvil_drop pot_burst giant_steps bone_hand roll_sun ash_quilt rub_hands watch_chair brick_wall name_call vent tuck_in clay_coat take_turns ring_watch callus bank_ember hammer_habit dry_wood steady_breath fine_ash know_cold old_ash spread_fire own_fire',
  quests:'q_dust q_wood q_page q_sunash q_shell q_bread q_cushion q_rub q_faggot q_bowl q_shard q_plate q_clay q_potato q_oldash q_calc q_roster q_paperlamp q_glaze q_skyroot q_mud q_cradlewood q_soup s_net s_feather s_salt s_ice s_tag s_lens s_potsherd s_oar s_ear s_glass s_shoe s_rib s_fruit'
 };
 const ref={};
 for(const [name,ids] of Object.entries(lists))ids.split(' ').forEach((id,i)=>ref[id]=[name,i]);
 ref.handwall2=ref.handwall;ref.dlamp=ref.lamp;ref.atk=['base',0];
 function cached(key,w,h,paint){
   if(cache.has(key))return cache.get(key);
   const c=mkCanvas(w,h),g=c.getContext('2d');paint(g,c);cache.set(key,c);return c;
 }
 function tile(name,i){
   const im=sheets[name],n=({words:4,house:4,arms:7,armor:7,runes:5,hero:11})[name]||6;
   if(!im||!(i>=0))return null;
   const d=im.width/n,y=Math.floor(i/n)*d;
   if(y>=im.height)return null;
   return cached(name+'/'+i,d,d,g=>g.drawImage(im,i%n*d,y,d,d,0,0,d,d));
 }
 /* 어두운 바탕을 가장자리에서부터 지운 그림. 안쪽의 어두운 선은 남는다 */
 function cutout(pair){
   const src=pair&&tile(...pair);if(!src)return null;
   return cached('cut/'+pair,src.width,src.height,(g,c)=>{
     const W=c.width,H=c.height;g.drawImage(src,0,0);
     const data=g.getImageData(0,0,W,H),a=data.data,seen=new Uint8Array(W*H),st=[];
     const add=(x,y)=>{if(x<0||y<0||x>=W||y>=H)return;const k=y*W+x;if(seen[k])return;seen[k]=1;const i=k*4;if(a[i+3]>0&&Math.max(a[i],a[i+1],a[i+2])>=44)return;a[i+3]=0;st.push(k);};
     for(let x=0;x<W;x++){add(x,0);add(x,H-1);}for(let y=0;y<H;y++){add(0,y);add(W-1,y);}
     while(st.length){const k=st.pop(),x=k%W,y=(k-x)/W;add(x-1,y);add(x+1,y);add(x,y-1);add(x,y+1);}
     /* 고리나 가지 사이에 갇힌 바탕색 */if(pair[0]!=='hero'&&pair[0]!=='blades')for(let i=0;i<a.length;i+=4)if(a[i]<12&&a[i+1]<12&&a[i+2]>=a[i]+9&&a[i+2]<42)a[i+3]=0;
     g.putImageData(data,0,0);
     let x0=W,y0=H,x1=0,y1=0;for(let k=0;k<W*H;k++)if(a[k*4+3]>0){const x=k%W,y=(k-x)/W;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}
     c.box=x1<x0?[0,0,W,H]:[x0,y0,x1-x0+1,y1-y0+1];
   });
 }
 function icon(pair,w=26,h=w,rot=0){
   const src=cutout(pair);if(!src)return null;
   return cached('icon/'+pair+'/'+w+'/'+h+'/'+rot,w,h,(g,c)=>{
     let im=src,b=src.box;
     if(rot){/* 길쭉한 칸에는 비스듬한 무기를 세워 담는다 */
       const n=Math.ceil(src.width*1.5),r=mkCanvas(n,n),q=r.getContext('2d');q.translate(n/2,n/2);q.rotate(rot);q.drawImage(src,-src.width/2,-src.height/2);
       const a=q.getImageData(0,0,n,n).data;let x0=n,y0=n,x1=0,y1=0;for(let k=0;k<n*n;k++)if(a[k*4+3]>90){const x=k%n,y=(k-x)/n;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}
       im=r;b=[x0,y0,x1-x0+1,y1-y0+1];
     }
     const k=Math.min((w-2)/b[2],(h-2)/b[3]),W=b[2]*k,H=b[3]*k;
     g.drawImage(im,b[0],b[1],b[2],b[3],(w-W)/2,(h-H)/2,W,H);c.url=c.toDataURL();
   });
 }
 const merc=(id,i)=>icon(['merc',4*['pori','seori','dura','ina','jaetu','haje'].indexOf(id)+i],24);
 const skill=id=>cutout(ref[id]);
 /* 세트 그림은 처음 다섯 벌 23점까지. 뒤에 생긴 세트와 고유는 같은 바탕의 그림을 쓴다 */
 const pieces=SETS.slice(0,5).flatMap((s,i)=>s.p.map((_,j)=>i+','+j));
 const KIND='hammer poker staff shield pot head body gloves belt boots amulet ring charm1 charm2 charm3'.split(' ');
 function basePair(it){
   const b=it.b,t=lookT(it)||0,n=KIND.indexOf(b);
   if(b==='sword'||b==='bow')return ['blades',(b==='bow'?9:0)+(it.t||0)];
   if(n>=0&&n<10)return [n<5?'arms':'armor',7*(n%5)+Math.min(t,6)];
   if(n===10||n===11)return n===11&&t>=3?['base',11]:['arms',35+(n-10)*4+Math.min(3,t)];
   return ['base',n];
 }
 /* 손에 드는 모습: 이름난 칼과 활만 따로 있고 나머지는 바탕 그림 */
 const held=it=>it.uq>=31&&it.uq<=37?['blades',it.uq-13]:basePair(it);
 function item(it){
   const b=it.b,t=it.t||0,[w,h]=sizeOf(it);let p,rot=0;
   if(b==='potion')p=['base',it.k==='life'?19+t:it.k==='mana'?24+t:({mix:29,sock:30,towel:31,home:32})[it.k]];
   else if(it.rw!=null)p=['words',it.rw];
   else if(it.uq!=null&&it.uq<31)p=['unique',it.uq];
   else if(it.set&&pieces.includes(it.set.join()))p=['sets',pieces.indexOf(it.set.join())];
   else p=held(it);
   if(w===1&&h===3){if(p[0]==='blades')rot=-Math.PI/4;else if(p[0]==='arms'&&b==='poker'||p.join()==='unique,0'||p.join()==='sets,10')rot=Math.PI*.75;else if(p.join()==='unique,13'||p.join()==='sets,17')rot=-Math.PI/4;}
   return icon(p,26*w,26*h,rot);
 }
 function small(d){
   if(d.gold)return icon(['base',33]);
   if(d.gem)return icon(['base',15+'rbac'.indexOf(d.gem[0])]);
   if(d.rune!=null)return icon(['runes',+d.rune]);
   if(d.mat)return icon(({fine:['unique',31],old:['unique',32],clay:['unique',33],whet:['unique',7],shard:['base',34],bond:['skills',32],glow:['unique',34]})[d.mat]);
   if(d.scr)return icon(['skills',32]);
   return QITEM[d.qi]?icon(ref[d.qi]):null;
 }
 function tag(d){const c=d.merc?merc(d.merc,d.i):small(d);return c?'<img width="20" height="20" style="vertical-align:middle;margin-right:4px" alt="" src="'+c.url+'">':'';}
 /* 플레이어(전사·궁수·마법사). 칸: 0 서기 1~4 걷기 5 뛰기 6 웅크리기 7 내려치기 8 팔 들기 9 맞음 10 앉기.
    시트와 HAND(앞손 자리, 96칸 기준)는 tools/gen-jieun-heroes.py 와 짝이다 */
 const HAND=[[73,66],[73,58],[79,50],[71,56],[57,62],[76,47],[60,80],[57,71],[66,31],[58,66],[66,70]];
 /* 무기 그림에서 손잡이 자리와 끝이 향하는 쪽, 손에 들었을 때의 크기 */
 const GRIP={hammer:[49,54,-1.98,.5],poker:[46,17,2.36,.58],staff:[17,48,-1.48,.62],sword:[15,49,-.785,.58],bow:[43,43,.785,.6]};
 function hero(L,an,k,f){
   const row=['war','arc','mag'].indexOf(L.id.slice(3)),wp=L.wp,early=f<.42;if(row<0||!sheets.hero)return null;
   let i=0,ang={bow:.15,staff:-1.4,hammer:-.55}[wp]??-1.05,turn=0,mir=false;
   if(an==='walk'){i=1+(k>>1);ang={bow:.3,staff:-1.2,hammer:-.45}[wp]??-.75;}
   else if(an==='atk'){if(wp==='bow'){i=8;ang=-.12;}else{i=early?8:7;ang=early?-2:wp==='staff'?-.5:.12;}}
   else if(an==='cast'){i=8;ang=wp==='bow'?-.5:-1.35;}
   else if(an==='spin'){i=8;ang=.1;mir=(k>>1)%2===1;}
   else if(an==='roll'){i=5;turn=k/8*TAU;}
   else if(an==='hurt'){i=9;ang=-.3;}
   else if(an==='sit'){i=10;}
   const s=L.s||1,d=Math.round(48*s),pad=16,bob=(an==='idle'&&k>=4)?1:0,armed=wp&&L.wt&&!turn&&an!=='sit';
   const key='hero/'+(armed?L.key:'')+row+'/'+i+'/'+ang+'/'+turn+'/'+mir+'/'+s+'/'+bob+'/'+(wp==='bow'&&an==='atk'?early:0);
   return cached(key,d+pad*2,d+pad*2,(g,c)=>{
     const body=tile('hero',row*11+i),u=d/96;c.ax=c.width/2;c.ay=d+pad-3;
     if(mir){g.translate(c.width,0);g.scale(-1,1);}
     g.translate(pad,pad-bob);
     if(turn){const o=d*.56;g.translate(d/2,o);g.rotate(turn);g.translate(-d/2,-o);}
     const weapon=()=>{const im=cutout(L.wt),q=GRIP[wp];if(!im||!q)return;const z=q[3]*s,H=HAND[i];g.save();g.translate(H[0]*u,H[1]*u);
       if(wp==='bow'&&an==='atk'&&early){g.strokeStyle='#efe6d2';g.lineWidth=1;g.beginPath();g.moveTo(-13*s,0);g.lineTo(9*s,0);g.stroke();g.fillStyle='#c6ccd4';g.fillRect(8*s,-1,3,2);}
       g.rotate(ang-q[2]);g.drawImage(im,-q[0]*z,-q[1]*z,64*z,64*z);g.restore();};
     if(armed&&i===7)weapon();
     g.drawImage(body,0,0,d,d);
     if(armed&&L.off&&L.ot){const o=cutout(L.ot),z=L.off==='pot'?17:20,H=i===8?[42,56]:i===7?[34,62]:[44,66];if(o)g.drawImage(o,H[0]*u-z*s/2,H[1]*u-z*s/2,z*s,z*s);}
     if(armed&&i!==7)weapon();
   });
 }
 function human(L,an,f,face=false){
   if(L.id.startsWith('me_')&&!face)return hero(L,an,Math.max(0,Math.min(7,Math.floor((f||0)*8))),f||0);
   let p=L.id.startsWith('me_')?['hero',['war','arc','mag'].indexOf(L.id.slice(3))*11]:ref[L.id];if(!p)return null;
   const k=Math.max(0,Math.min(7,Math.floor((f||0)*8)));
   if(!face&&L.id==='dawn'){
     const i=({walk:6+(k>>1),hurt:16,sit:17})[an];
     if(i!=null)p=['extras',i];
   }
   const src=tile(...p);if(!src)return null;
   /* 그림이 한 장뿐인 사람은 몸을 기울이고 내딛는 것으로 움직임을 보인다 */
   const s=L.s||1,d=Math.round(48*s),one=!face&&L.id!=='dawn',step=!face&&an==='walk',bob=!face&&(an==='idle'&&k>=4||step&&k%4<2)?1:0;
   const rot=!one?0:step?[0,.05,.07,.05,0,-.03,-.05,-.03][k]:an==='atk'?(k<3?-.12:k<6?.2:.08):an==='cast'?-.06:an==='hurt'?-.16:0,fw=one&&an==='atk'?(k<3?-1:k<6?4:2):0;
   const drop=!face&&p[0]==='extras'&&L.id==='dawn'?(cutout(p).box[1]+cutout(p).box[3]-92)*d/96:0;
   return cached('human/'+p+'/'+s+'/'+face+'/'+bob+'/'+rot+'/'+fw,face?84:d+16,face?84:d+12,(g,c)=>{
     if(face){g.drawImage(src,-33,-6,150,150);return;}
     c.ax=c.width/2;c.ay=d+4;
     if(rot){g.translate(c.ax,c.ay);g.rotate(rot);g.translate(-c.ax,-c.ay);}
     g.drawImage(src,8+fw*s,8-bob*(step?2:1)-drop,d,d);
   });
 }
 function prop(o){
   const k=o.kind,p=k==='house'?['house',({'#a4503c':1,'#c98f86':2,'#7d4a38':3,'#c9a44c':1,'#e4ecf0':4,'#4a2430':6,'#4d4a4d':3,'#7a4632':7})[o.roof]||1]:ref[k];
   if(!p)return null;
   if(k==='house'&&p[1]!==4)p[1]=[p[1],p[1]===2?1:2,p[1]===7?3:7][o.v%3]||p[1];
   const src=tile(...p);if(!src)return null;
   const dim=PROP_DIM[k],s=k==='house'?1.13:PROP_SC[k]||1;
   const a=dim?dim[0]:/^(palm|burnt|whitecol|board|shrine|naru|wallbit|shelf|mural|jarstall)$/.test(k)?58:36;
   const w=Math.round(a*s),h=dim?Math.round(Math.max(a,dim[3])*s):w;
   return cached('prop/'+p+'/'+w+'/'+h,w,h,(g,c)=>{c.ax=w/2;c.ay=h*.84;g.imageSmoothingEnabled=false;g.drawImage(src,0,0,w,h);});
 }
 function sky(m,pn,cx){
   const im=sheets.sky;if(!im)return false;
   const i=({r_lusen:0,r_yoram:1,r_iren:1,r_salt:2,r_kanon:3,r_bella:5,r_eira:4,r_on:4,r_nox:5,r_ran:3,r_tiel:4,r_root:5,r_wheat:4,a_gama:7})[m.key]??6;
   const w=Math.max(VW+40,VH*2),h=w/2;
   CX.drawImage(im,i%2*512+3,(i>>1)*256+3,506,250,(VW-w)/2-18*Math.sin(cx*.001),(VH-h)*.45,w,h);
   CX.fillStyle=['#43162255','#78382855','#100e30b8','#38182a26'][pn];CX.fillRect(0,0,VW,VH);
   /* 무늬가 빽빽한 배경은 한 겹 눌러 앞의 사람과 적이 보이게 한다 */if(i===5||i===3){CX.fillStyle=i===5?'#1a102855':'#1a141833';CX.fillRect(0,0,VW,VH);}
   return true;
 }
 return {ready,merc,skill,item,held,cutout,human,prop,small,tag,sky,sheets,ref};
})();
