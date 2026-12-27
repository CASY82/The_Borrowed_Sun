/* 지은 해 전용 이미지. HTML 안의 WebP를 한 번만 풀고, 같은 칸은 다시 사용한다. */
const JArt=(()=>{
 const sheets={}, cache=new Map();
 const entries=Object.entries(JIEUN_ART);
 const load=async ([key,data])=>{
   const im=new Image(); im.src='data:image/webp;base64,'+data;
   try{await im.decode();sheets[key]=im;}catch(e){console.warn('그림 읽기 실패',key,e);}
 };
 // 만렙 던전 이미지 로딩는 타이틀 표시를 막지 않는다.
 const ready=Promise.all(entries.filter(([k])=>!k.startsWith('nightmare-')).map(load));
 const nightmareReady=ready.then(()=>Promise.all(entries.filter(([k])=>k.startsWith('nightmare-')).map(load)));
 const lists={
  people:'dawn darae nell meoru miru jaetu goram dura seori tesa pori serafin rena danu ina haje kkotdam mureu noeul areum aur seon kron bori',
  folk:'york_l bread_l smith_l granny_l sora_i tide_i smith_i merc_i naru_i salt_g hern_g merc_g naru_g gold_k smith_k merc_k stash_k naru_k oldlady_k tak_e fur_e smith_e merc_e naru_e scribe_n seed_n fruit_n smith_n merc_n boat_m porridge_m jar_m smith_m dol_g smith_g naru_ga',
  extras:'glass_b coal_t rope_r shell_r farm_w crumb_g',
  prop1:'rock cinderrock clayrock icerock glassrock glasslump saltpillar heatstone coral reed redreed wheat bush fern mushroom tree wisteria pine burnt skyroot ashmound palm oar driftjar urn sunpiece potbits whitecol whitebit bonepost standbone ribs cradle lens seedpod drift',
  prop2:'scare wallbit handwall babysun anvil shelf cog icecoffin nameslab mural shoes way lampdead lamp crate fire tent naru board stash chest chestopen jarstall shrine chair cave stairup stairdown pillarlight gatering deadsun sunmachine ladder kilnsite bigkiln thedoor',
  house:'lighthouse house',
  kit1:'w_double w_spin w_gale w_vortex w_flurry w_eye w_smash w_quake w_nail w_crack w_sky w_brand w_sparks w_rush w_pour w_chain w_burst w_sunset w_guard w_thorn w_stand w_shout w_song w_fear a_shot a_multi a_rapid a_rain a_bounce a_fan a_stars a_aim a_pierce a_mark a_iron a_breath',
  kit2:'a_last a_sun a_fire a_trap a_frost a_bomb a_cluster a_turret a_sea a_roll a_smoke a_wind a_ghost a_net a_kick a_fence a_hawk m_jars m_sun m_ring m_twist m_bury m_dead m_wave m_ice m_spikes m_nova m_lance m_blizz m_orb m_night m_veil m_dream m_blink m_icecoat m_bell',
  kit3:'w_arm w_end w_tough w_crowd w_mend w_iron w_heat w_melt a_hand a_habit a_quiver a_tempo a_eye a_vital a_far a_dead a_craft a_trick a_cold m_cold m_break m_core m_deep m_layers',
  skills:'ember_flick hammer_swing ash_handful coal_furrow bellows anvil_drop pot_burst giant_steps bone_hand roll_sun ash_quilt rub_hands watch_chair brick_wall name_call vent tuck_in clay_coat take_turns ring_watch callus bank_ember hammer_habit dry_wood steady_breath fine_ash know_cold old_ash spread_fire own_fire',
  quests:'q_dust q_wood q_page q_sunash q_shell q_bread q_cushion q_rub q_faggot q_bowl q_shard q_plate q_clay q_potato q_oldash q_calc q_paperlamp q_glaze q_skyroot q_mud q_cradlewood q_soup s_net s_feather s_salt s_ice s_tag s_lens s_potsherd s_oar s_ear s_glass s_shoe s_rib s_fruit'
 };
 const ref={};
 for(const [name,ids] of Object.entries(lists))ids.split(' ').forEach((id,i)=>ref[id]=[name,i]);
 ref.q_roster=['stones',12];ref.handwall2=ref.handwall;ref.dlamp=ref.lamp;ref.atk=['base',0];
 function cached(key,w,h,paint){
   if(cache.has(key))return cache.get(key);
   const c=mkCanvas(w,h),g=c.getContext('2d',{willReadFrequently:key.startsWith('cut/')});paint(g,c);cache.set(key,c);return c;
 }
 function tile(name,i){
   const im=sheets[name],n=({sovereigns:3,hero:11,war:4,arc:4,mag:4,stones:4,company:7,tiers:5,words:4,house:4,arms:7,armor:7,runes:5})[name]||6;
   if(!im||!(i>=0))return null;
   const d=im.width/n,y=Math.floor(i/n)*d;
   if(y>=im.height)return null;
   return cached(name+'/'+i,d,d,g=>g.drawImage(im,i%n*d,y,d,d,0,0,d,d));
 }
 /* 조건에 맞는 이웃한 칸끼리 묶는다. 가장자리에 닿은 묶음은 edge */
 function blobs(W,H,ok){
   const seen=new Uint8Array(W*H),out=[];
   for(let s=0;s<W*H;s++){
     if(seen[s]||!ok(s))continue;
     const b=[s];b.edge=false;seen[s]=1;
     for(let q=0;q<b.length;q++){
       const x=b[q]%W,y=(b[q]-x)/W;if(!x||!y||x===W-1||y===H-1)b.edge=true;
       for(const [i,j] of [[x-1,y],[x+1,y],[x,y-1],[x,y+1]]){
         const k=j*W+i;if(i<0||j<0||i>=W||j>=H||seen[k]||!ok(k))continue;
         seen[k]=1;b.push(k);
       }
     }
     out.push(b);
   }
   return out;
 }
 /* 그림이 실제로 차지한 자리. 흩어진 불티나 옆 칸에서 넘어온 조각은 셈하지 않는다 */
 function bounds(g,W,H){
   const a=g.getImageData(0,0,W,H).data,all=blobs(W,H,k=>a[k*4+3]>90),top=Math.max(0,...all.map(b=>b.length));
   let x0=W,y0=H,x1=-1,y1=-1;
   for(const b of all)if(b.length>top*.06)for(const k of b){const x=k%W,y=(k-x)/W;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}
   return x1<0?[0,0,W,H]:[x0,y0,x1-x0+1,y1-y0+1];
 }
 /* 어두운 바탕을 지운 그림. 가장자리에 닿은 곳과, 고리나 활시위 안에 갇힌 푸른 바탕을 지운다 */
 function cutout(pair){
   const src=pair&&tile(...pair);if(!src)return null;
   return cached('cut/'+pair,src.width,src.height,(g,c)=>{
     const W=c.width,H=c.height;g.drawImage(src,0,0);
     const data=g.getImageData(0,0,W,H),a=data.data;
     for(const b of blobs(W,H,k=>!a[k*4+3]||Math.max(a[k*4],a[k*4+1],a[k*4+2])<44)){
       const blue=b.filter(k=>a[k*4+2]-a[k*4]>4);
       if(b.edge)for(const k of b)a[k*4+3]=0;
       else if(blue.length>=10&&blue.length>b.length*.3)for(const k of blue)a[k*4+3]=0;
     }
     /* 옆 칸 그림이 넘어온 조각 */
     const left=blobs(W,H,k=>a[k*4+3]>0),top=Math.max(0,...left.map(b=>b.length));
     const strip=b=>{const m=W*.34;return b.every(k=>k<m*W)||b.every(k=>k>=(H-m)*W)||b.every(k=>k%W<m)||b.every(k=>k%W>=W-m);};
     for(const b of left)if(b.edge&&(b.length<top*.4||b.length<top&&strip(b)))for(const k of b)a[k*4+3]=0;
     g.putImageData(data,0,0);c.box=bounds(g,W,H);
   });
 }
 function icon(pair,w=26,h=w,rot=0){
   const src=cutout(pair);if(!src)return null;
   return cached('icon/'+pair+'/'+w+'/'+h+'/'+rot,w,h,(g,c)=>{
     let im=src,b=src.box;
     if(rot){
       const n=Math.ceil(src.width*1.5),r=mkCanvas(n,n),q=r.getContext('2d',{willReadFrequently:true});
       q.translate(n/2,n/2);q.rotate(rot);q.drawImage(src,-src.width/2,-src.height/2);
       im=r;b=bounds(q,n,n);
     }
     const k=Math.min((w-2)/b[2],(h-2)/b[3]),W=b[2]*k,H=b[3]*k;
     g.drawImage(im,...b,(w-W)/2,(h-H)/2,W,H);c.url=c.toDataURL();
   });
 }
 /* 스킬 그림은 어두운 바탕까지 한 장이다 */
 function plate(pair,w){
   const src=pair&&tile(...pair);if(!src)return null;
   return cached('plate/'+pair+'/'+w,w,w,(g,c)=>{g.drawImage(src,0,0,w,w);c.url=c.toDataURL();});
 }
 const merc=(id,i)=>plate(['merc',4*['pori','seori','dura','ina','jaetu','haje'].indexOf(id)+i],24);
 const skill=id=>plate(id==='atk'&&P?.wk?weapon(P.wk,0):ref[id],44);
 function weapon(b,t){
   if(b==='sword'||b==='bow')return ['classgear',(b==='bow'?9:0)+t];
   const n=['hammer','poker','staff'].indexOf(b);
   return n>=0?equipment(n,t):ref.atk;
 }
 const pieces=SETS.flatMap((s,i)=>s.p.map((_,j)=>i+','+j));
 // 기존 일곱 단계 사이에 추가된 각 갈래의 5번째, 8번째 모양.
 function equipment(n,t){
   if(t===4||t===7)return ['tiers',10*Math.floor(n/5)+(t===7?5:0)+n%5];
   return [n<5?'arms':'armor',7*(n%5)+ART_T[t]];
 }
 const relicPair=i=>i>=sunStart?['eclipse',21+i-sunStart]:i<31?['unique',i]:i<39?['classgear',18+i-31]:i<75?['relics-a',i-39]:['relics-b',i-75];
 const wordPair=i=>i<16?['words',i]:['verses',i-16];
 function held(it){
   if(it.uq!=null)return relicPair(it.uq);
   if(it.b==='shield'||it.b==='pot')return equipment(it.b==='shield'?3:4,it.t||0);
   return weapon(it.b,it.t||0);
 }
 function item(it){
   const b=it.b,t=it.t||0,[w,h]=sizeOf(it);
   const n='hammer poker staff shield pot head body gloves belt boots amulet ring charm1 charm2 charm3'.split(' ').indexOf(b);
   let p;
   if(b==='potion')p=['base',it.k==='life'?19+t:it.k==='mana'?24+t:({mix:29,sock:30,towel:31,home:32})[it.k]];
   else if(it.sunCharm!=null)p=['eclipse',6+it.sunCharm];
   else if(it.branch)p=['eclipse',12+CLS.indexOf(it.school)*3+SUN_TABS.indexOf(it.branch)];
   else if(BASE[b]?.sl==='charm'&&it.uq==null)p=['eclipse',8+Number(b.slice(-1))];
   else if(it.rw!=null)p=wordPair(it.rw);
   else if(it.uq!=null)p=relicPair(it.uq);
   else if(it.set){
     const i=pieces.indexOf(it.set.join());
     p=i<23?['sets',i]:i<44?['company',i-23]:['classgear',26+i-44];
   }
   else if(b==='sword'||b==='bow')p=weapon(b,t);
   else if(n>=0&&n<10)p=equipment(n,t);
   else if(n===10||n===11)p=n===11&&t>=3?['stones',13]:['arms',35+(n-10)*4+Math.min(3,t)];
   else p=['base',n];
   /* 비스듬히 그린 칼과 부지깽이는 긴 칸에 세워 담는다. 등잔대는 본래 서 있다 */
   const upright=w===1&&h===3&&['sword','poker'].includes(b)&&it.rw==null;
   const base=icon(p,26*w,26*h,upright?-Math.PI/4:0);
   if(!it.echo||!base)return base;
   const seal=icon(['relics-b',32],16);
   if(!seal)return base;
   return cached('echo/'+p+'/'+w+'/'+h,26*w,26*h,(g,c)=>{
    g.drawImage(base,0,0);g.drawImage(seal,0,0);c.url=c.toDataURL();
   });
 }
 function small(d){
   if(d.sun!=null)return icon(['eclipse',d.sun]);
   if(d.gold)return icon(['scroll',35]);
   if(d.scr)return icon(['scroll',d.scr==='re'?30:SCID.indexOf(d.scr)]);
   if(EN_MATN[d.mat])return icon(['scroll',31+['whet','shard','bond','glow'].indexOf(d.mat)]);
   if(d.gem)return icon(['stones',4*Number(d.gem[1]||0)+'rbac'.indexOf(d.gem[0])]);
   if(d.word!=null)return icon(wordPair(d.word));
   if(d.rune!=null)return icon(+d.rune<20?['runes',+d.rune]:['relics-b',12+Number(d.rune)]);
   if(d.mat)return icon(['unique',({fine:31,old:32,clay:33})[d.mat]]);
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
   const cls=L.id?.startsWith('me_')?L.id.slice(3):L.id;
   let p=CLS.includes(cls)?[cls,0]:ref[L.id];if(!p)return null;
   const k=Math.max(0,Math.min(7,Math.floor((f||0)*8)));
   if(!face&&CLS.includes(cls)){
     // 다른 무기 종류를 쓰면 손 좌표에 맞춰 장비를 합성하는 동작을 사용한다.
     if(L.wp&&L.wt&&L.wp!==CLASS[cls].start[0])return hero(L,an,k,f||0);
     p=[cls,({walk:1+[0,1,0,2][k>>1],atk:k<4?4:5,cast:6,hurt:7,sit:8,roll:9,spin:10,jump:11})[an]||0];
   }
   if(!face&&L.id==='dawn'){
     const i=({walk:6+(k>>1),atk:k<4?12:13,cast:k<4?14:15,hurt:16,sit:17})[an];
     if(i!=null)p=['extras',i];
   }
   const src=tile(...p);if(!src)return null;
   if(!CLS.includes(cls)){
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
   const s=L.s||1,d=Math.round(48*s),bob=!face&&((an==='idle'&&k>=4)||(an==='walk'&&k%4<2))?1:0;
   const gear=!face&&CLS.includes(cls)&&['idle','walk'].includes(an);
   return cached('human/'+(gear?L.key+an:'')+'/'+p+'/'+s+'/'+face+'/'+bob+(an==='roll'?'/roll'+k:''),face?84:d+8,face?84:d+8,(g,c)=>{
     if(face){g.drawImage(src,-33,-6,150,150);return;}
     c.ax=c.width/2;c.ay=d;
     if(an==='roll'){g.translate(c.ax,c.ay-d*.32);g.rotate(Math.PI*k/4);g.translate(-c.ax,-c.ay+d*.5);}
     g.drawImage(src,4,4-bob,d,d);
     if(gear){
       const draw=(pair,x,y,size)=>{const a=cutout(pair);if(a)g.drawImage(a,x,y-bob,size,size);};
       if(L.off&&L.ot)draw(L.ot,7,25,19);

     }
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
   /* 무늬가 빽빽한 배경은 한 겹 눌러 앞의 사람과 적이 보이게 한다 */
   if(i===5||i===3){CX.fillStyle=i===5?'#1a102855':'#1a141833';CX.fillRect(0,0,VW,VH);}
   return true;
 }
 // 악몽의 바닥은 층 생성 때 뽑힌 지형을 따른다. 배경 선택은 난수를 소비하지 않는다.
 const dreamScenes=[
   'r_lusen r_iren a_wake a_naru1 a_naru36 d_tide d_bell',
   'r_eira r_on r_tiel r_wheat d_coffin',
   'r_yoram r_ribs a_grand a_palms a_bones d_cradle d_bottom',
   'r_bella r_nox r_root d_root',
   'r_kanon a_geumeum d_stair d_ink d_wait d_tiel',
   'r_black a_gama d_kiln d_naru',
   'r_salt r_ran a_shard d_lens',
   'a_gate a_drift a_empty d_broken'
 ];
 const dreamIndex=Object.fromEntries(dreamScenes.flatMap((ids,i)=>ids.split(' ').map(id=>[id,i])));
 function nightmare(m,cx,cy){
   if(m.dgn?.id!=='d_rift')return false;
   if(G.rift?.sun&&sheets.sanctum){CX.drawImage(sheets.sanctum,0,0,VW,VH);return true;}
   const i=dreamIndex[m.dgn.look];
   if(i==null)return false;
   const image=sheets[i<4?'nightmare-coast':'nightmare-abyss'];
   if(!image)return false;
   // 경계 픽셀을 빼고 화면 비율에 맞게 확대한다. 맵 전체에서 천천히 이동한다.
   const w=image.width/2,h=image.height/2,sw=w-8,sh=h-8;
   const scale=Math.max(VW/sw,VH/sh)*1.1;
   const dx=Math.round((VW-sw*scale)*CL(cx/(m.w*U),0,1));
   const dy=Math.round((VH-sh*scale)*CL(.36+cy/1800,0,1));
   CX.drawImage(image,(i%2)*w+4,((i>>1)%2)*h+4,sw,sh,dx,dy,Math.ceil(sw*scale),Math.ceil(sh*scale));
   CX.fillStyle='rgba(14,9,28,.23)';CX.fillRect(0,0,VW,VH);
   return true;
 }
 function sovereign(m){
   const n=m.shade?48:96,c=icon(['sovereigns',m.sunBoss||0],n);
   if(c){c.ax=n/2;c.ay=n-2;}return c;
 }
 return {sovereign,ready,nightmareReady,nightmare,held,merc,skill,item,human,prop,small,tag,sky,sheets,ref};
})();
