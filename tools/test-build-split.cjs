/* 두 산출물 규칙 (기획서 v1.5 12-5 test-build-split) — bash build.sh 뒤에 실행 */
const fs=require('fs'),assert=require('node:assert/strict'),{execFileSync}=require('child_process');
const sh=fs.readFileSync('build.sh','utf8');
const arr=s=>JSON.parse(s.replace(/'/g,'"'));
const m=/SUN1=(\[[^\]]*\])\+(\[[^\]]*\])/.exec(sh);
const SUN1=arr(m[1]).concat(arr(m[2]));
const SUN1_ONLY=arr('['+/SUN1_ONLY=\{([^}]*)\}/.exec(sh)[1]+']');
const SUN2_Q=arr(/SUN2_Q=(\[[^\]]*\])/.exec(sh)[1]);
const script=f=>{const s=fs.readFileSync(f,'utf8');return s.slice(s.indexOf('<script>\n')+9,s.lastIndexOf('</script>'));};
const cat=files=>files.map(f=>fs.readFileSync('src/'+f,'utf8')+'\n').join('');
const js1=script('index.html'),js2=script('geonnen/index.html');
/* 1탄 산출물 = 1탄 목록을 이어 붙인 것, 2탄 표식 0개 */
assert.equal(js1,cat(SUN1),'index.html script must equal SUN1 list');
assert.ok(!/isSun2|q0_sun2_core|G2_LV_MAX/.test(js1),'1탄 산출물에 2탄 코드가 들어가면 안 된다');
for(const f of SUN2_Q)assert.ok(!SUN1.includes(f));
/* 1탄 전용 연결과 엔딩 후 레이드, 1탄 궁극기 연출(p9zzzz)은 2탄 빌드에 넣지 않는다. */
assert.deepEqual(SUN1_ONLY,['p9zzzz_ult_fx.js','p9zzzz2_ult_sound.js','p9_ship_art.js','p9zv_sequel_link.js','p9zu_raid.js','p9zw_raid_bosses.js','p9zy2_quests_sun1.js','p9zy4_quests_more_sun1.js','p9zzzzzg_tower_sun1.js','p9zzzzzh0_hunt_boss_art.js','p9zzzzzm_slot_key_sun1.js','p9zzzzzn_rest_doors.js','p9zzzzzu1_boss_arts_sun1.js','p9zzzzzu2_raid_phases.js']);
/* 2탄 산출물 = 1탄 목록에서 1탄 전용을 걸러 낸 것 + q* (공용 상대 순서 같음), 자산 경로는 ../assets/ */
const SUN2=SUN1.filter(f=>!SUN1_ONLY.includes(f)).concat(SUN2_Q);
assert.equal(js2,cat(SUN2).split("'./assets/").join("'../assets/"),'geonnen script must equal SUN2 list with asset paths rewritten');
assert.equal((js2.match(/'\.\/assets\//g)||[]).length,0);
assert.ok((js2.match(/'\.\.\/assets\//g)||[]).length>=17);
assert.ok(!/function crossToSun2|sun2CardState/.test(js2),'2탄 산출물에 1탄 연결 파일이 들어가면 안 된다');
/* 1탄 목록에 원래 파일이 모두 있고 src/ 에 없는 이름이 없다 */
for(const f of SUN1.concat(SUN2_Q))assert.ok(fs.existsSync('src/'+f),'missing src/'+f);
/* 두 산출물 문법 */
for(const [js,f] of [[js1,'/tmp/_split1.js'],[js2,'/tmp/_split2.js']]){fs.writeFileSync(f,js);execFileSync(process.execPath,['--check',f]);}
/* 껍데기: 2탄 페이지는 1탄 공용 코드가 찾는 요소 id를 모두 가진다 */
const ids=s=>new Set([...s.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]));
const id1=ids(fs.readFileSync('index.html','utf8').split('<script>')[0]),id2=ids(fs.readFileSync('geonnen/index.html','utf8').split('<script>')[0]);
for(const id of id1)assert.ok(id2.has(id),'geonnen shell lacks #'+id);
assert.ok(id2.has('b-sun1'));
console.log('PASS: sun1 = '+SUN1.length+' files (+link), sun2 = '+SUN2.length+' files, asset paths rewritten, shells share ids');
