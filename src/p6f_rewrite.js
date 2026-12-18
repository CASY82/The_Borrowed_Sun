/* ===== 대사 다듬기 =====
   REW: [원문 앞부분, 바꿀 줄(문자열 또는 여러 줄 배열)]. 원문 줄이 그 앞부분으로 시작하면 바꾼다.
   괄호 ( ) 로 감싼 줄은 해설 칸, 괄호 없는 줄은 그 인물이 직접 하는 말(독백 포함)로 보인다.
   2026-12 현대어 원고로 1탄 대사를 장 파일에서 직접 다시 써서, 예전 바꿈 항목은 모두 지웠다.
   새 원고와 어긋나는 줄은 장 파일(p4*, p5*, p7_loop …)을 고친다. */
const REW=[];
function rew(...pairs){for(const p of pairs)REW.push(p);}
function rewTail(l){if(l[0]!=='(')return '';let d=0;for(let i=0;i<l.length;i++){if(l[i]==='(')d++;else if(l[i]===')'){d--;if(!d)return l.slice(i+1).trim();}}return '';}
function rewLines(lines){return lines.flatMap(l=>{for(const [k,v] of REW)if(l.startsWith(k)){const tail=rewTail(l);let out=Array.isArray(v)?v.slice():[v];
  const pure=x=>/^\(.*\)$/.test(x)&&rewTail(x)==='';
  if(tail&&out.every(pure)&&!out.some(x=>x.includes(tail.slice(0,12))))out[out.length-1]+=' '+tail;
  return out;}return [l];});}

