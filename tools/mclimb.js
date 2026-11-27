const {chromium}=require('playwright');
const [,,html,map,c,r,shotName]=process.argv;
(async()=>{const b=await chromium.launch((process.env.CHROME?{executablePath:process.env.CHROME}:{}));const p=await b.newPage({viewport:{width:1100,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+html);await p.waitForTimeout(600);await p.keyboard.press('Enter');await p.waitForTimeout(300);for(let i=0;i<8;i++){await p.keyboard.press('Enter');await p.waitForTimeout(50);}
await p.evaluate(([map,c,r])=>{for(const ch of CHAPTERS){chs(ch.id).done=true;for(const bb of ch.beats)chs(ch.id).b[bb.id]=1;}__bs.loadMap(map,null);const P=__bs.P;P.x=c*16+3;P.y=(+r+1)*16-P.h;},[map,+c,+r]);
await p.waitForTimeout(400);
const k=async(key,ms)=>{await p.keyboard.down(key);await p.waitForTimeout(ms);await p.keyboard.up(key);};
const pos=()=>p.evaluate(()=>[Math.round(__bs.P.x/16),Math.round(__bs.P.y/16),!!__bs.P.climb]);
console.log('start',await pos());await k('ArrowUp',2500);console.log('afterUp',await pos());await k('ArrowRight',600);console.log('afterRight',await pos());
if(shotName)await p.locator('.stage').screenshot({path:'ms/'+shotName+'.png'});console.log(errs.join('\n')||'ok');await b.close();})();
