/* ===== 1탄 「스킬 칸 묶음 바꾸기」 키 (기본 W) =====
   키 지도는 1·2탄이 한 저장칸을 같이 쓰는데 2탄의 W 는 「지금 써」다. 그래서 1탄에서는 2탄 전용 동작을 빼 두었다가
   저장할 때 되돌려 놓고, 1탄의 묶음 키는 따로 적는다 → 어느 쪽에서 키를 바꿔도 서로의 W 를 지우지 않는다. */
const SLOT1_SAVE='borrowed-sun-keys-slot1';SAVE_TRANSFER_KEYS.push(SLOT1_SAVE);
const SUN2_ACTS=new Set(['mate1','mate2','mate3','cmdOrder','cmdFocus','cmdRally','cmdHold','g2Mates','slotPage']);let sun2Keys={};
KEY_DEFAULT.KeyW='slotPage';
function slot1Load(){sun2Keys={};for(const c in KEYMAP)if(SUN2_ACTS.has(KEYMAP[c])){sun2Keys[c]=KEYMAP[c];delete KEYMAP[c];}
  let c=null;try{c=(JSON.parse(localStorage.getItem(SLOT1_SAVE)||'null')||{}).code;}catch(_){}
  if(typeof c!=='string'||KEYMAP[c]||KEY_FIXED[c])c='KeyW';if(!KEYMAP[c])KEYMAP[c]='slotPage';}
saveKeys=function(){try{const m={};for(const c in KEYMAP)if(KEYMAP[c]!=='slotPage')m[c]=KEYMAP[c];for(const c in sun2Keys)if(!m[c])m[c]=sun2Keys[c];
  localStorage.setItem(KEYS_SAVE,JSON.stringify(m));localStorage.setItem(SLOT1_SAVE,JSON.stringify({code:codesFor('slotPage')[0]||null}));}catch(_){}};
{const _lk=loadKeys;loadKeys=function(){_lk();slot1Load();};const _rk=resetKeys;resetKeys=function(){sun2Keys={};_rk();};}
slot1Load();
