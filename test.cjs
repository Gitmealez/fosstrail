const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const catalog=JSON.parse(fs.readFileSync('checks.json'));
assert.ok(catalog.length>=400);
assert.equal(new Set(catalog.map(r=>r.from.toLowerCase())).size,catalog.length);
assert.equal(new Set(catalog.map(r=>r.id)).size,catalog.length);
assert.equal(catalog.filter(r=>!r.scope).flatMap(r=>r.tasks).length,47);
for(const r of catalog){
 assert.match(r.id,/^[a-z0-9-]+$/);
 if(r.scope){assert.equal(r.tasks[0].status,'check');assert.equal(new URL(r.vendor).protocol,'https:');assert.ok(r.example.length>10)}
}
for(let r of catalog)for(let t of r.tasks){assert.equal(t.steps.length,3);assert.ok(new URL(t.source).protocol==='https:');assert.ok(['gap','check','ready'].includes(t.status))}
const inspect=vm.runInThisContext(fs.readFileSync('scan.js','utf8')+';inspectOffice');
const sample=f=>new File([fs.readFileSync(f)],f.split('/').pop());
(async()=>{for (let [file,k,n] of [['two-totals.xlsx','excel',2],['example.docx','word',3],['sample.xlsm','excel',3],['sample.pptx','powerpoint',3],['plain.docx','word',1],['huge.docx','word',1]]){
 let r=await inspect(sample(file));console.log(file,r);assert.equal(r.kind,k);assert.equal(r.keys.length,n);assert.equal(r.skipped,file==='huge.docx')}
 for(let f of [new File(['bad'],'bad.docx'),new File([Buffer.alloc(13*1024*1024)],'large.xlsm'),new File(['a'],'no.txt'),new File([fs.readFileSync('sample.pptx')],'wrong.xlsx')])await assert.rejects(inspect(f));console.log('Scanner and catalog tests passed.')})()
const {bills,annualTotals}=vm.runInNewContext(fs.readFileSync('bills.js','utf8')+';({bills,annualTotals})',{routes:catalog});
const costs=(ids,b=false,m=0,o=0)=>annualTotals(ids,b,bills,m,o);
assert.equal(costs([]).first,0);
assert.equal(costs(['wispr','granola']).annual,348);
assert.equal(costs(['wispr','granola'],false,5,100).first,188);
assert.equal(costs(['excel','word','powerpoint']).annual,99.99);
assert.equal(costs(['photoshop','illustrator','acrobat'],true).annual,839.88);
assert.equal(costs(['photoshop','illustrator','acrobat']).annual,791.64);
assert.equal(costs(['granola'],false,20,30).first,-102);
const all=catalog.map(x=>x.id);
assert.equal(costs(all.slice(0,16)).distinct.length,14);
assert.equal(costs(all).distinct.length,all.length-2);
assert.equal(costs(['chatgpt','claude','wispr','granola']).annual,828);
assert.equal(costs(['zoom','slack']).annual,308.88);
assert.equal(costs(['adobe-premiere-pro','after-effects','photoshop'],true).annual,839.88);
assert.equal(costs(['canva','granola']).missing.length,1);
assert.equal(costs(['canva','granola']).annual,168);
assert.equal(annualTotals(['canva','granola'],false,{...bills,canva:['Canva','23.25','month']},5,100).first,287);
for(const k of all){const [n,p,unit,url]=bills[({word:'office',excel:'office',powerpoint:'office'})[k]||k];assert.ok(n&&new URL(url).protocol==='https:');assert.ok(p===''||p>0);assert.ok(['year','month'].includes(unit))}
console.log(catalog.length,'products',catalog.flatMap(r=>r.tasks).length,'tasks',catalog.length-costs(all).missing.length,'with examples');
assert.equal(costs(all.slice(0,16),true).distinct.length,12);
console.log('All price examples checked.');
const guides=vm.runInNewContext(fs.readFileSync('guides.js','utf8')+';guides',{routes:catalog});
for(let id of all){assert.equal(guides[id].start.length,3);assert.ok(guides[id].repo.startsWith('https://'))}
console.log('Guide and savings tests passed.');

const source=fs.readFileSync('app.js','utf8');
const sandbox={routes:catalog,guides,notes:{},colors:{}};
const api=vm.runInNewContext(fs.readFileSync('bills.js','utf8')+'\n'+source.slice(source.indexOf('function parseStack('),source.indexOf('function explore()'))+';({parseStack,resultsFor})',sandbox);
for(const r of catalog){
 const out=api.resultsFor(r.from);
 assert.equal(out[0].id,r.id,r.from);
 assert.equal(api.parseStack(r.from).added[0],r.id,r.from);
}
const example=api.parseStack('Granola, Wispr Flow, CHATGPT, Slack, Slack, unknown tool');
assert.equal(example.added.join(','),'granola,wispr,chatgpt,slack');
assert.equal(example.missing.join(','),'unknown tool');
assert.equal(api.resultsFor('Canva').length,1);
assert.equal(api.resultsFor('','','Local desktop').length+api.resultsFor('','','Self-hosted').length,catalog.length);
console.log('Every product found by name. Bulk selection and category tests passed.');
