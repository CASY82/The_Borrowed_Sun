/* Locks are stored in S.inv, so ordinary saves and portable exports retain them. */
function itemLocks(){const inv=S.inv;inv.locks=inv.locks||{use:{},etc:{}};inv.locks.use=inv.locks.use||{};inv.locks.etc=inv.locks.etc||{};return inv.locks;}
function itemLocked(tab,row){if(tab==='equip')return !!(row&&typeof row.id==='object'&&row.id.locked);
 return !!itemLocks()[tab]?.[row.id];}
function toggleItemLock(tab,row){if(tab==='equip'){
  const current=S.inv.equip[row.i];if(current!==row.id)return;
  const item=typeof current==='string'?{id:current}:current;
  if(item.locked)delete item.locked;else item.locked=true;
  S.inv.equip[row.i]=item;
 }else{const locks=itemLocks()[tab];if(!locks||!(S.inv[tab][row.id]>0))return;
  if(locks[row.id])delete locks[row.id];else locks[row.id]=true;
 }save();}
const _sellEquip_locked=sellEquip;sellEquip=function(idx){const item=S.inv.equip[idx];if(!item)return;
 if(itemLocked('equip',{id:item})){toast('잠긴 아이템은 판매할 수 없다');return;}
 return _sellEquip_locked(idx);};
const _sellEtc_locked=sellEtc;sellEtc=function(id){if(itemLocks().etc[id]){toast('잠긴 아이템은 판매할 수 없다');return;}return _sellEtc_locked(id);};
const _sellRow_locked=sellRow;sellRow=function(row,tab,all){if(itemLocked(tab,row)){toast('잠긴 아이템은 판매할 수 없다');return;}return _sellRow_locked(row,tab,all);};
const _enSet_locked=enSet;enSet=function(target,value){const old=enGet(target);
 if(old&&typeof old==='object'&&old.locked){value=typeof value==='string'?{id:value}:value;value.locked=true;}
 return _enSet_locked(target,value);};
