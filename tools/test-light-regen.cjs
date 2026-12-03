const fs0=require('fs');eval(fs0.readFileSync('tools/test-world-art.cjs','utf8').split('const assert=')[0]+`
const assert=require('node:assert/strict'),run=s=>vm.runInContext(s,c),near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' vs '+b);
run('S.state="play";P.cur="seon";C.seon.ap.light=0;C.seon.L=0;C.seon.D=0;C.seon.stack=0;calc(C.seon)');const base=run('lightRecoveryRate(C.seon)'),max=run('C.seon.st.Lmax');
run('C.seon.ap.light=50;calc(C.seon)');near(run('lightRecoveryRate(C.seon)'),base+1);near(run('C.seon.st.Lmax'),max+250);
run('updateChars(1)');near(run('C.seon.L'),base+1);
run('C.seon.ap.light=0;calc(C.seon)');near(run('lightRecoveryRate(C.seon)'),base);
run('ITEMS.testregen={type:"equip",slot:"ring",who:"any",reqLv:1,stats:{lightRegen:.5}};C.seon.eq.ring="testregen";calc(C.seon)');near(run('lightRecoveryRate(C.seon)'),base+.5);
run('delete C.seon.eq.ring;calc(C.seon)');near(run('lightRecoveryRate(C.seon)'),base);
run('C.bran.ap.light=50;C.bran.stack=0;C.bran.L=0;C.bran.D=10;calc(C.bran)');const rate=run('lightRecoveryRate(C.bran,false)');run('updateChars(1)');near(run('C.bran.D'),10);near(run('C.bran.L'),rate);
run('C.seon.L=C.seon.st.Lmax-.001;updateChars(1)');near(run('C.seon.L'),run('C.seon.st.Lmax'));
console.log('PASS: small stat scaling, real recovery, reset, separate gear option, reserve recovery, debt stays until repaid, resource cap');
`);
