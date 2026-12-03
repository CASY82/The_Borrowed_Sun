/* Keep skill damage and timing in the combat engine; attach finite sprite animation on accepted casts. */
const _iconArt=icon;
icon=function(id){const it=ITEMS[id],specific={whet:8,bond:9,glow:10,shard:11,kd_crane:12,kd_rcrane:12,kd_ring2:12,hr_wick:13,as_spring:14},types={hook:0,chain:1,hat:2,coat:3,boot:4,ring:5};let cell=specific[id];if(cell===undefined&&it)cell=types[it.icon];if(cell===undefined&&it&&it.icon==='potion'&&it.heal)cell=it.heal.L?7:it.heal.hp?6:undefined;return cell===undefined?_iconArt(id):(GameArt.itemCell(cell)||_iconArt(id));};
function skillArtRow(ch,s){if(ch.id==='bran')return /chain|hammer|loop|swirl|weight|sickle/.test(s.ic)?3:4;if(s.id==='s2_reed'||s.ic==='flame')return 2;if(/hook|pull/.test(s.ic))return 0;if(/sun|rain/.test(s.ic)||s.tab==='aw3')return 5;return 1;}
const _useSkillArt=useSkill;
useSkill=function(slot){const ch=A(),sid=ch.keys[slot],s=sid&&skDef(ch,sid),before=sid?(ch.cd[sid]||0):0;_useSkillArt(slot);if(!s||!s.active||(ch.cd[sid]||0)<=before||!GameArt.effectsReady())return;
 const row=skillArtRow(ch,s),directional=row===0||row===3,T=row===5?.66:row===2?.6:.42;
 // The queue is already cleared on map changes and frozen by pause/dialogue.
 if(vfx.filter(v=>v.k==='spriteArt').length>=18)return;
 vfx.push({k:'spriteArt',row,x:P.x+P.w/2+(directional?P.face*24:0),y:P.y+P.h/2,face:P.face,w:row===5?128:directional?88:76,h:row===5?112:directional?54:76,t:T,T});
};
const _drawVFXArt=drawVFX;
drawVFX=function(cam){_drawVFXArt(cam);for(const v of vfx)if(v.k==='spriteArt'&&!v.bowk){const p=1-v.t/v.T;GameArt.effect(g,v.row,p,v.x-cam.x,v.y-cam.y,v.w,v.h,v.face,Math.min(.85,v.t/v.T*3));}};
