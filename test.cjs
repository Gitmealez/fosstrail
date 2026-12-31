const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const catalog=JSON.parse(fs.readFileSync('checks.json'));
assert.equal(catalog.length,16);assert.equal(catalog.flatMap(r=>r.tasks).length,47);
for(let r of catalog)for(let t of r.tasks){assert.equal(t.steps.length,3);assert.ok(new URL(t.source).protocol==='https:');assert.ok(['gap','check','ready'].includes(t.status))}
const inspect=vm.runInThisContext(fs.readFileSync('scan.js','utf8')+';inspectOffice');
const sample=f=>new File([fs.readFileSync(f)],f.split('/').pop());
(async()=>{for (let [file,k,n] of [['two-totals.xlsx','excel',2],['example.docx','word',3],['sample.xlsm','excel',3],['sample.pptx','powerpoint',3],['plain.docx','word',1],['huge.docx','word',1]]){
 let r=await inspect(sample(file));console.log(file,r);assert.equal(r.kind,k);assert.equal(r.keys.length,n);assert.equal(r.skipped,file==='huge.docx')}
 for(let f of [new File(['bad'],'bad.docx'),new File([Buffer.alloc(13*1024*1024)],'large.xlsm'),new File(['a'],'no.txt'),new File([fs.readFileSync('sample.pptx')],'wrong.xlsx')])await assert.rejects(inspect(f));console.log('Scanner and catalog tests passed.')})()
const {bills,annualTotals}=vm.runInNewContext(fs.readFileSync('bills.js','utf8')+';({bills,annualTotals})');
const costs=(ids,b=false,m=0,o=0)=>annualTotals(ids,b,bills,m,o);
assert.equal(costs([]).first,0);
assert.equal(costs(['wispr','granola']).annual,348);
assert.equal(costs(['wispr','granola'],false,5,100).first,188);
assert.equal(costs(['excel','word','powerpoint']).annual,99.99);
assert.equal(costs(['photoshop','illustrator','acrobat'],true).annual,839.88);
assert.equal(costs(['photoshop','illustrator','acrobat']).annual,791.64);
assert.equal(costs(['granola'],false,20,30).first,-102);
const all=catalog.map(x=>x.id);
assert.equal(costs(all).distinct.length,14);
assert.equal(costs(all,true).distinct.length,12);
console.log('All sample prices',costs(all));
const guides=vm.runInNewContext(fs.readFileSync('guides.js','utf8')+';guides');
for(let id of all){assert.equal(guides[id].start.length,3);assert.ok(guides[id].repo.startsWith('https://'))}
console.log('Guide and savings tests passed.');
