/* ===== 3탄 외전 「지은 해 · 쿼터뷰」 — 공용 도구 · 저장 =====
   src3/a0_core.js 와 저장 이름만 다르다. 본편 저장도 읽지도 쓰지도 않는다.
   1·2탄 코드와 완전히 따로 돈다. 1탄·2탄 저장은 읽기만 하고, 이 페이지는 J3_ 로 시작하는 키(캐릭터 셋 + 입장 기록)에만 쓴다. */
const J3_KEY='borrowed-sun-oejeon-1',J3_SHARED=J3_KEY+'_charms',J3_LEGACY=J3_KEY+'_legacy',J3_SLOTS=[J3_KEY,J3_KEY+'_s2',J3_KEY+'_s3'],SUN2_SAVE='borrowed-sun-geonnen-1';
const J3_FORMAT='the-borrowed-sun-3q-save',SUN2_FORMAT='the-borrowed-sun-2-save';
(function(){/* 안전장치: 이 페이지에서는 3탄 키가 아닌 저장을 쓰거나 지우지 못한다 */
  const ok=k=>J3_SLOTS.includes(String(k))||String(k)===J3_LEGACY||String(k)===J3_SHARED;const P=typeof Storage!=='undefined'&&Storage.prototype;if(!P||!P.setItem)return;
  const s=P.setItem,r=P.removeItem;P.setItem=function(k,v){if(this===localStorage&&!ok(k)){console.warn('[지은 해] 다른 저장 쓰기 차단: '+k);return;}return s.call(this,k,v);};
  P.removeItem=function(k){if(this===localStorage&&!ok(k)){console.warn('[지은 해] 다른 저장 지우기 차단: '+k);return;}return r.call(this,k);};
  P.clear=function(){if(this===localStorage)console.warn('[지은 해] 전체 지우기 차단');};})();
function readKey(k){try{const s=localStorage.getItem(k);if(!s)return null;const v=JSON.parse(s);return v&&typeof v==='object'?v:null;}catch(_){return null;}}
function writeKey(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true;}catch(_){return false;}}
/* 2탄 3부 12장을 끝낸 저장인가 */
function sun2Cleared(d){return !!(d&&(d.clear===true||(d.ch&&d.ch.g3c12&&d.ch.g3c12.done)));}
function j3Unlocked(){const L=readKey(J3_LEGACY);if(L&&L.unlock)return true;if(sun2Cleared(readKey(SUN2_SAVE))){recordUnlock('local');return true;}return false;}
function recordUnlock(src){const L=readKey(J3_LEGACY)||{v:1};if(L.unlock)return;L.unlock={at:new Date().toISOString().slice(0,10),src};writeKey(J3_LEGACY,L);}
function unlockFromText(t){const f=JSON.parse(t);if(f&&f.format===J3_FORMAT)throw Error('「지은 해」 저장 파일입니다. 여는 데에는 「건넨 해」(2탄) 저장 파일이 필요합니다.');
  if(!f||f.format!==SUN2_FORMAT||!f.slots)throw Error('「건넨 해」(2탄)에서 내보낸 저장 파일이 아닙니다.');
  const d=f.slots[SUN2_SAVE]&&JSON.parse(f.slots[SUN2_SAVE]);if(!sun2Cleared(d))throw Error('이 저장은 아직 「건넨 해」 3부 12장을 끝내지 않았습니다.');recordUnlock('file');}
/* 도구 */
const CL=(v,a,b)=>v<a?a:v>b?b:v,LERP=(a,b,t)=>a+(b-a)*t,TAU=Math.PI*2;
const hyp=(x,y)=>Math.sqrt(x*x+y*y),dist=(a,b)=>hyp(a.x-b.x,a.y-b.y);
function RNG(seed){let s=seed>>>0;const f=()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
  f.int=(a,b)=>a+Math.floor(f()*(b-a+1));f.pick=a=>a[Math.floor(f()*a.length)];f.range=(a,b)=>a+f()*(b-a);return f;}
const R=RNG((Date.now()^0x5bd1e995)>>>0);
function hashStr(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function hash2(x,y,s){let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(s|0,1274126177)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296;}
function vnoise(x,y,s){const xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);
  const a=hash2(xi,yi,s),b=hash2(xi+1,yi,s),c=hash2(xi,yi+1,s),d=hash2(xi+1,yi+1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;}
const fbm=(x,y,s)=>vnoise(x,y,s)*.55+vnoise(x*2.1,y*2.1,s+7)*.3+vnoise(x*4.3,y*4.3,s+13)*.15;
/* 받침 있는 말 뒤 조사 */
function josa(w,a,b){const s=String(w).replace(/["'」』)\s]+$/,'');const c=s.charCodeAt(s.length-1);if(c>=0xAC00&&c<=0xD7A3){const j=(c-0xAC00)%28;if(a==='으로'&&j===8)return w+b;return w+(j?a:b);}return w+b;}
const fmt=n=>{n=Math.round(n);return n.toLocaleString('ko-KR');};
const shortN=n=>n>=1e8?(n/1e8).toFixed(1)+'억':n>=1e4?(n/1e4).toFixed(n>=1e5?0:1)+'만':String(Math.round(n));
const $=id=>document.getElementById(id);
const el=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mkCanvas=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w|0);c.height=Math.max(1,h|0);return c;};
const hex=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const css=c=>'rgb('+(c[0]|0)+','+(c[1]|0)+','+(c[2]|0)+')';
