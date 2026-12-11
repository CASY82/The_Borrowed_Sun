/* ===== 펫 공유 (사용자 요청 2026-12-11: 1탄에서 산 펫은 2탄에, 2탄에서 산 펫은 1탄에도 남는다) =====
   두 이야기가 같이 읽고 쓰는 키 하나(borrowed-sun-pets)에 「가진 펫」 목록만 합쳐 둔다. 각 이야기 저장 키는 건드리지 않는다.
   데리고 다니는 펫(S.pet)은 이야기마다 따로. */
const PET_SHARE_KEY='borrowed-sun-pets';
function petShareRead(){try{const o=JSON.parse(localStorage.getItem(PET_SHARE_KEY)||'null');return o&&Array.isArray(o.pets)?o.pets.filter(id=>PET_BY[id]):[];}catch(_){return [];}}
function petShareSync(){if(!S||S.state==='title')return;const sh=petShareRead(),own=petsL();for(const id of sh)if(!own.includes(id))own.push(id);
  if(own.some(id=>PET_BY[id]&&!sh.includes(id))){try{localStorage.setItem(PET_SHARE_KEY,JSON.stringify({v:1,pets:[...new Set(sh.concat(own))].filter(id=>PET_BY[id])}));}catch(_){}}}
{const _pb=petBuy;petBuy=function(id){_pb(id);petShareSync();};}
let petShareT=0;{const _u=updateTQ;updateTQ=function(dt){_u(dt);petShareT+=dt;if(petShareT>=2){petShareT=0;petShareSync();}};}
if(typeof window!=='undefined'&&window.addEventListener)window.addEventListener('pagehide',()=>{try{petShareSync();}catch(_){}});
