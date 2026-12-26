/* ===== 1·2탄 땅 이어 붙이기 =====
   1·2탄에 나온 지역 열두 곳은 그때의 맵(OLDMAP)을 같은 차례로 왼쪽부터 잇는다. 3탄에서 처음 가는 지역은 b0_map 이 예전처럼 만든다.
   seg: [1·2탄 맵, 자르는 왼쪽 칸, 오른쪽 칸] · at: 자리 id → [몇째 맵, 그 맵의 칸, 반너비(사냥터만)] · way: 중간 길목 → [몇째 맵, 칸]
   w0: 이 배치 전의 지역 너비(옛 저장의 지도·자리를 옮길 때 쓴다) */
const OLDREG={
 r_lusen:{w0:356,seg:[['g1c2rocks',1,131],['g1c1pier',15,75],['town',1,63],['p3c12lusen',1,21],['hill1',1,99],['arena',1,41]],
  at:{a01:[0,9],d_tide:[0,22],f_cape:[0,74,32],b_beodeul:[1,32],t_lusen:[2,37],c01:[4,8],f_persim:[4,50,30],a02:[5,20]},way:{r_bella:[1,58],r_yoram:[3,16]}},
 r_bella:{w0:190,seg:[['orma1',90,139],['orma2',1,79],['bela1',1,119],['salgu',1,91]],at:{f_lampwood:[2,60,34],f_feast:[3,46,30]},way:{}},
 r_salt:{w0:265,seg:[['haran',1,131],['gordin',1,95],['rail',1,111]],at:{c03:[0,8],a04:[0,15],f_salt:[0,68,32],d_stair:[0,123],t_gordin:[1,47],f_heatdale:[2,55,30]},way:{r_wheat:[0,24]}},
 r_kanon:{w0:285,seg:[['g2f_canal',1,119],['g1c3hall',1,91],['g1c4lamp',1,71],['g2f_w22',1,123]],at:{f_inkback:[0,48,30],d_ink:[0,96],t_kanon:[1,45],a06:[2,24],f_ssumaru:[3,62,32]},way:{r_iren:[0,110],r_tiel:[1,83],r_black:[2,45]}},
 r_iren:{w0:264,seg:[['g2f_w17',1,123],['g1c6irene',1,99],['g3c8bell',1,95]],at:{a03:[0,9],f_coral:[0,62,32],t_iren:[1,45],f_bellsea:[2,40,28],d_bell:[2,78],c02:[2,87]},way:{r_kanon:[0,110],r_ribs:[1,82]}},
 r_eira:{w0:233,seg:[['g2f_coffin',1,123],['g1c7bay',1,121],['p3c8bay',1,69],['g1c12dock',1,61]],at:{f_coffin:[0,60,30],d_coffin:[0,104],a07:[0,114],f_bonebay:[1,42,30],c05:[1,84],t_eira:[2,34],},way:{r_nox:[1,100],r_on:[3,14]}},
 r_on:{w0:146,seg:[['g2f_w23',1,123],['p3c12first',1,79]],at:{a08:[0,9],f_ruin:[0,66,32],p_on:[1,38]},way:{}},
 r_yoram:{w0:266,seg:[['raid_cradle',1,79],['p3c10cradle',1,81],['hf_emptynest',1,101]],at:{p_yoram:[0,26],kilnsite:[0,62],b_knew:[1,34],d_cradle:[1,66],f_cradles:[2,50,32]},way:{}},
 r_nox:{w0:226,seg:[['p2c12nox',1,71],['hf_seedfield',1,101],['p2c10nox',1,111]],at:{a20:[0,8],t_nox:[0,34],f_crescent:[1,50,32],a10:[1,90],f_seed:[2,50,32],a17:[2,94]},way:{r_black:[0,64]}},
 r_ran:{w0:149,seg:[['g2f_port',1,81],['g2c10harbor',1,61],['g2f_w20',1,123]],at:{p_ran:[0,40],d_lens:[1,28],a11:[1,46],f_glass:[2,62,32]},way:{}},
 r_tiel:{w0:224,seg:[['p2c5tiel',1,61],['hf_tielreed',1,199]],at:{p_tiel:[0,28],f_pass:[1,45,30],a12:[1,84],f_erased:[1,126,32],d_tiel:[1,172],c07:[1,186]},way:{}},
 r_black:{w0:210,seg:[['p2c6shade',1,91],['p2c6city',1,71],['hf_lineplain',1,101]],at:{f_half:[0,46,30],p_black:[1,30],a09:[1,50],f_tar:[2,50,32],a19:[2,90]},way:{r_nox:[1,62]}}};
/* 걸어서 이어지는 길. 앞의 스물은 1·2탄 포탈이 잇던 대로, 나머지는 3탄에서 처음 가는 땅을 붙인 것.
   [왼쪽 지역, 그 지역의 어느 끝(1 오른쪽 · -1 왼쪽 · 0 중간 길목), 이웃, 이웃의 어느 끝] */
const OLDLINK=[['r_lusen',-1,'r_kanon',1],['r_lusen',1,'r_iren',-1],['r_lusen',0,'r_bella',-1],['r_lusen',0,'r_yoram',-1],['r_bella',1,'r_salt',-1],['r_salt',1,'r_kanon',-1],['r_kanon',0,'r_iren',0],['r_iren',1,'r_eira',-1],
 ['r_kanon',0,'r_tiel',-1],['r_kanon',0,'r_black',-1],['r_black',0,'r_nox',0],['r_eira',0,'r_nox',-1],['r_eira',0,'r_on',1],['r_eira',1,'r_ran',-1],
 /* 새 땅 */['r_salt',0,'r_wheat',0],['r_black',1,'r_wheat',1],['r_yoram',1,'r_ribs',-1],['r_iren',0,'r_ribs',1],['r_nox',1,'r_root',1],['r_ran',1,'r_root',-1]];
/* 지도 창에서 지역이 놓이는 자리. 원 안: 가운데 아르타 본토, 북쪽 에이라 얼음 대륙, 그 사이와 남쪽이 속바다. 새 땅은 이야기에 맞는 땅에 붙인다. 재의 바다는 처음(온)의 서쪽 문 너머.
   land: 한 덩이로 이어 그리는 지역들 · more: 땅만 넓히는 덩이 [지역, dx, dy, 반지름] · name: 큰 땅과 바다 이름 */
const ATLAS={in:{w:380,h:276,f:.78,at:{r_on:[32,124],r_ran:[92,44],r_nox:[338,42],r_root:[348,98],r_eira:[212,36],r_lusen:[108,176],r_bella:[158,192],r_salt:[208,184],r_kanon:[190,130],r_tiel:[236,100],r_black:[290,130],r_wheat:[262,186],r_iren:[326,212],r_yoram:[58,222],r_ribs:[226,254]},
   land:[['r_lusen','r_bella','r_salt','r_kanon','r_tiel','r_black','r_wheat'],['r_eira'],['r_nox','r_root'],['r_ran'],['r_on'],['r_iren'],['r_yoram'],['r_ribs']],
   more:[['r_eira',-44,4,17],['r_eira',40,-4,18],['r_eira',-20,14,12],['r_lusen',32,-20,16],['r_lusen',-14,-22,9],['r_kanon',30,28,14],['r_kanon',-22,8,13],['r_tiel',26,14,13],['r_wheat',8,-30,15],['r_salt',-14,16,12],['r_bella',14,-20,10]],
   name:[['아르타 본토',152,158],['에이라 얼음 대륙',212,10],['녹스',366,14],['속바다',118,96],['속바다',150,248]],
  /* 휘어 가는 뱃길 */via:{'r_eira>r_on':[[130,84]],'r_ran>r_root':[[150,2],[300,2],[378,30]],'r_iren>r_lusen':[[256,218],[150,238]],'r_eira>r_iren':[[296,86],[338,150]],'r_ribs>r_yoram':[[140,270]]}},
 ash:{w:224,h:224}};
const ISOLD=id=>!!OLDREG[id];
/* 이어 붙인 땅: 너비, 칸 → 자리, 0.5칸마다 높이, 발판 */
function joinOld(id){const R0=OLDREG[id],X=[];let x=0;for(const [k,a,b] of R0.seg){X.push(x-a);x+=b-a;}const w=x,H=[];for(const [k,a,b] of R0.seg){const f=[];for(const [h,n] of OLDMAP[k].g)for(let i=0;i<n;i++)f.push(h);for(let c=a;c<b;c++)H.push(f[c]);}
  const hAt=q=>{/* 맵과 맵 사이, 턱은 한 칸 비탈로 */const i=CL(q-.5,0,w-1),k=Math.floor(i),u=i-k;return LERP(H[k],H[Math.min(w-1,k+1)],u);};
  const plats=[];R0.seg.forEach(([k,a,b],i)=>{for(const [L,l] of [[OLDMAP[k].p,0],[OLDMAP[k].s,9]])for(const [p,q,h] of L){const x0=Math.max(p,a+.5),x1=Math.min(q,b-.5);if(x1-x0>=2)plats.push({x0:x0+X[i],x1:x1+X[i],h,l});}});
  return {w,hAt,plats,X,segs:R0.seg.map(([k,a,b],i)=>({k,n:OLDMAP[k].n,x0:a+X[i],x1:b+X[i]})),pos:([s,c])=>X[s]+c};}
/* 옛 저장: 지역 너비가 달라졌으니 밝힌 지도와 서 있던 자리를 새 땅으로 옮긴다 */
function moveSave(d){if(d.mapv>=1)return;d.mapv=1;for(const r in OLDREG){const s=(d.fog||{})[r];if(typeof s==='string'&&s.includes('1')){const n=Math.ceil(RW0[r]/8);d.fog[r]=Array.from({length:n},(_,i)=>s[Math.min(s.length-1,Math.floor((i+.5)/n*s.length))]).join('');}}
  if(d.at&&OLDREG[d.at.map])d.at=null;if(d.corpse&&OLDREG[d.corpse.map]){const r=d.corpse.map,x=CL(d.corpse.x/OLDREG[r].w0*RW0[r],3,RW0[r]-3);d.corpse.x=x;d.corpse.y=gY({g:GROUND[r]},x);}}
