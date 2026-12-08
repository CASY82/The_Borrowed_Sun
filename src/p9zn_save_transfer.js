/* Portable browser save: base slot, expansion slot, and custom key bindings. */
const SAVE_TRANSFER_FORMAT='the-borrowed-sun-save',SAVE_TRANSFER_VERSION=1;
const SAVE_TRANSFER_KEYS=[SAVE_KEY,SAVE_KEY+'_x',KEYS_SAVE];
function portableSave(){
  if(S.state!=='title'&&S.state!=='dead')save();
  const base=localStorage.getItem(SAVE_KEY);
  if(!base){alert('내보낼 저장 데이터가 없습니다. 먼저 게임을 시작해 주세요.');return;}
  const slots=Object.fromEntries(SAVE_TRANSFER_KEYS.map(k=>[k,localStorage.getItem(k)]));
  const blob=new Blob([JSON.stringify({format:SAVE_TRANSFER_FORMAT,version:SAVE_TRANSFER_VERSION,exportedAt:new Date().toISOString(),slots},null,2)],{type:'application/json'});
  const a=document.createElement('a'),url=URL.createObjectURL(blob);a.href=url;a.download='The_Borrowed_Sun_save_'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function validatePortableSave(text){
  const file=JSON.parse(text);
  if(!file||file.format!==SAVE_TRANSFER_FORMAT||file.version!==SAVE_TRANSFER_VERSION||!file.slots||typeof file.slots!=='object')throw Error('지원하지 않는 저장 파일입니다.');
  const slots=file.slots,base=slots[SAVE_KEY];
  if(typeof base!=='string')throw Error('게임 저장 데이터가 없습니다.');
  const d=JSON.parse(base);
  if(!d||typeof d!=='object'||!Object.hasOwn(MAPS,d.map)||!Number.isInteger(d.lv)||d.lv<1||!d.inv||typeof d.inv!=='object'||!d.ch?.seon||!d.ch?.bran||!d.quests||typeof d.quests!=='object')throw Error('게임 저장 데이터가 손상되었습니다.');
  for(const k of SAVE_TRANSFER_KEYS.slice(1))if(slots[k]!=null){if(typeof slots[k]!=='string')throw Error('추가 저장 데이터가 올바르지 않습니다.');const v=JSON.parse(slots[k]);if(!v||typeof v!=='object'||Array.isArray(v))throw Error('추가 저장 데이터가 올바르지 않습니다.');}
  return slots;
}
async function importPortableSave(file){
  if(!file)return;
  try{
    if(file.size>5*1024*1024)throw Error('저장 파일이 너무 큽니다 (최대 5MB).');
    const slots=validatePortableSave(await file.text());
    if(!confirm('현재 PC의 저장 데이터를 가져온 파일로 덮어씁니다. 계속할까요?'))return;
    if(S.state!=='title'&&S.state!=='dead')save();
    const backup=Object.fromEntries(SAVE_TRANSFER_KEYS.map(k=>[k,localStorage.getItem(k)]));
    try{
      for(const k of SAVE_TRANSFER_KEYS){const v=slots[k];if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,v);}
      continueGame();
      loadKeys();
      refreshLoad();
      toast('저장 데이터를 가져왔습니다',3);
    }catch(e){for(const k of SAVE_TRANSFER_KEYS){if(backup[k]==null)localStorage.removeItem(k);else localStorage.setItem(k,backup[k]);}if(backup[SAVE_KEY])continueGame();else reset();loadKeys();refreshLoad();throw e;}
  }catch(e){alert('저장 데이터를 가져오지 못했습니다: '+(e instanceof SyntaxError?'JSON 파일 형식을 확인해 주세요.':e.message));}
}
document.getElementById('b-save-export').addEventListener('click',portableSave);
const saveImportInput=document.getElementById('save-import-file');
document.getElementById('b-save-import').addEventListener('click',()=>saveImportInput.click());
saveImportInput.addEventListener('change',async()=>{const file=saveImportInput.files?.[0];saveImportInput.value='';await importPortableSave(file);});
