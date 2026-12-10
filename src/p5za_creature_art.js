/* Pixel atlas for creature families, with procedural fallback while loading. */
const CreatureArt=(()=>{
 const names=['norm','burnt','red','shadow','boss','dog','crab','bat','moth','wisp','golem','doll','mask','bird','fish','book','gear','plant','lamp','kleg','pbat','mossb'];
 const cells=Object.fromEntries(names.map((name,i)=>[name,i]));
 const image=new Image();let loaded=false;
 const ready=new Promise(resolve=>{image.onload=()=>{loaded=!!image.naturalWidth;for(const key of Object.keys(MC))delete MC[key];resolve();};image.onerror=()=>{GameArt.errors.push('creatures-v1.png');resolve();};image.src='./assets/creatures-v1.png';});
 function resolve(vk){let base=vk,depth=0;while(RAMPS[base]&&depth++<8)base=RAMPS[base].base;return base;}
 function frame(vk,kind,fi,s){const base=resolve(vk),index=cells[base];if(!loaded||index===undefined)return null;
  const scale=Math.max(.7,+s||1),w=Math.round(34*scale)+2,h=Math.round(30*scale)+2,c=mkC(w,h),x=c.getContext('2d');
  const bob=kind==='leap'?-Math.round(3*scale):kind==='walk'?(fi%2):0;
  const height=kind==='bound'?Math.round(h*.58):Math.round(h*.85),top=h-height+bob;
  x.imageSmoothingEnabled=false;x.drawImage(image,(index%6)*64,Math.floor(index/6)*64,64,64,0,top,w,height);
  const ramp=RAMPS[vk]?.ramp;return ramp?rampCanvas(c,ramp):c;
 }
 GameArt.ready=Promise.all([GameArt.ready,ready]);return {ready,frame,names,resolve};
})();
const _blobFrame_creature=blobFrame;
blobFrame=function(vk,kind,fi,s){return CreatureArt.frame(vk,kind,fi,s)||_blobFrame_creature(vk,kind,fi,s);};
