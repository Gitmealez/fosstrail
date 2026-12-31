const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const catalog=JSON.parse(fs.readFileSync('checks.json'));
assert.equal(catalog.length,18);
assert.equal(new Set(catalog.map(r=>r.from.toLowerCase())).size,catalog.length);
assert.equal(new Set(catalog.map(r=>r.id)).size,catalog.length);
assert.equal(catalog.filter(r=>!r.scope).flatMap(r=>r.tasks).length,21);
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
const all=catalog.map(x=>x.id);
assert.equal(costs(['photoshop','illustrator'],true).annual,839.88);
assert.equal(costs(['granola'],false,20,30).first,-102);
assert.equal(costs(all).distinct.length,all.length-2);
assert.equal(costs(['evernote','granola']).missing.length,1);
assert.equal(costs(['evernote','granola']).annual,168);
assert.equal(annualTotals(['evernote','granola'],false,{...bills,evernote:['Evernote','23.25','month']},5,100).first,287);
for(const k of all){const [n,p,unit,url]=bills[({word:'office',excel:'office',powerpoint:'office'})[k]||k];assert.ok(n&&new URL(url).protocol==='https:');assert.ok(p===''||p>0);assert.ok(['year','month'].includes(unit))}
console.log(catalog.length,'products',catalog.flatMap(r=>r.tasks).length,'tasks',catalog.length-costs(all).missing.length,'with examples');
assert.equal(costs(all,true).distinct.length,12);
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
const example=api.parseStack('Granola, Wispr Flow, Postman, Excel, Postman, unknown tool');
assert.equal(example.added.join(','),'granola,wispr,postman,excel');
assert.equal(example.missing.join(','),'unknown tool');
for(const name of ['ChatGPT','GitHub Copilot','Claude','Microsoft Copilot','Slack','Cursor','Gemini','Figma']){
 assert.equal(api.parseStack(name).added.length,0);assert.equal(api.resultsFor(name).length,0)
}
console.log('Every product found by name. Bulk selection and category tests passed.');

// Regression tests for exact conversions, shared bills and custom estimates.
const billing=vm.runInNewContext(fs.readFileSync('bills.js','utf8')+
 ';({convertBill,annualCents,readEstimate,snapshot,savingsCSV,validMoney})',{routes:catalog});
const {convertBill,annualCents,readEstimate,snapshot,savingsCSV,validMoney}=billing;
for(const amount of [0,0.01,1.01,99.99,109,131.88,12000.01]){
 const trial=['Example',amount,'year'];
 for(let i=0;i<12;i++){
  convertBill(trial,'month');
  assert.equal(annualCents(trial),Math.round(amount*100));
  convertBill(trial,'year');assert.equal(+trial[1],amount);
 }
}
for(const bad of ['-6','',null,undefined,1.001,'NaN','Infinity','2x',12000001])assert.equal(validMoney(bad),false);
assert.equal(validMoney('0.00'),true);
for(const alias of ['Adobe Creative Cloud','Adobe CC','Creative Cloud Pro']){
 const s=api.parseStack(alias);
 assert.equal(s.added.length,5);assert.equal(s.adobe,true);
 assert.equal(costs(s.added,true).annual,839.88);
 assert.equal(api.resultsFor(alias).length,5);
}
assert.equal(costs(api.parseStack('PowerPoint, Microsoft Office, Word, Microsoft 365, Microsoft Excel').added).annual,99.99);
assert.equal(api.resultsFor('screen capture').some(r=>r.id==='bandicam'),true);
assert.equal(api.resultsFor('Adobe Creative Cloud','Design','Self-hosted').length,0);
assert.equal(api.resultsFor('microsoft 365').length,3);
assert.equal(api.resultsFor('meeting notes').some(r=>r.from==='Granola'),true);
const units=structuredClone(bills);
units['extra-1']=['Office, "Personal"',5.43,'month',null];
convertBill(units.office,'month');
const subIds=['word','excel','extra-1'];
const saved=readEstimate(snapshot(subIds,false,units,5,100));
assert.equal(saved.ids.length,3);assert.equal(saved.prices.office[1],8.33);
const persisted=annualTotals(saved.ids,saved.bundled,saved.prices,saved.running,saved.oneTime);
assert.equal(persisted.gross,165.15);assert.equal(persisted.first,5.15);
const csv=savingsCSV(persisted,saved.prices,saved.running,saved.oneTime);
assert.ok(csv.includes('"Office, ""Personal"""'));assert.ok(csv.includes('"99.99"'));
assert.equal(csv.split('\r\n').length,8);
units['extra-1'][0]='=test';assert.ok(savingsCSV(persisted,units,5,100).includes("'=test"));
for(const text of ['','{','true','{"v":1,"selected":[]}','[]'])assert.equal(readEstimate(text),null);
const invalid=readEstimate(JSON.stringify({v:1,selected:['__proto__','constructor','no-such-app','excel'],values:[['abc','20','month'],['office','"markup"','year']]}));
assert.equal(invalid.ids.join(','),'excel');assert.equal(invalid.prices.office[1],'');
console.log('Bundle, pricing, export and private storage tests passed.');

// Exercise views with a minimal rendering target. Real browser tests cover layout and events.
const target={innerHTML:'',focus(){},scrollIntoView(){},setAttribute(){},removeAttribute(){},classList:{toggle(){}}};
const context={window:{addEventListener(){},scrollTo(){}},document:{getElementById(id){if(id==='installOptions')return this.opt||(this.opt={});return ['main','total','finder','publicReport','draft','copyPackage','box','feedback','kind','close','plan','community','budgetlink','explore','about','toast','send','cases','progress','meter','filterPlan','pending','clearplan','export','import','workbook','sum','add','f1','f2','out','answer1','answer2','explain'].includes(id)?target:null},querySelectorAll(){return []},addEventListener(){}},location:{hash:'#about'},history:{},localStorage:{getItem(){return null},setItem(){}},navigator:{}};
const views=vm.runInNewContext(['checks','guides','bills','discovery','review','app'].map(file=>fs.readFileSync(''+file+'.js','utf8')).join('\n')+';({render,card,tasks,planRoute,parseStack,plan,done,showPlan,reviewFeed,commandFor,issueDraft,localDay})',context);
target.querySelectorAll=()=>[];
assert.equal(views.tasks.size,catalog.flatMap(r=>r.tasks).length);
for(const r of catalog){
 for(let i=0;i<r.tasks.length;i++){
  const key=r.id+'-'+i;
  context.location.hash='#compare/'+r.id+'/'+key;
  views.render();
  const html=target.innerHTML;
  assert.ok(html.includes('id="case-'+key+'"'),key);
  assert.ok(html.includes('href="#savings/'+r.id+'"'),key);
  assert.ok(html.includes('data-report="'+key+'"'));
  assert.ok(html.includes('href="'+guides[r.id].repo.replaceAll('&','&amp;')+'"'));
  assert.ok(html.includes('data-share="#compare/'+r.id+'/'+key+'"'));
  assert.ok(!html.includes('undefined')&&!html.includes('[object Object]'),key);
 }
}
for(const invalid of ['#compare/unknown','#plan/missing','#compare/excel/word-0','#savings/foo','#bad']){
 context.location.hash=invalid;views.render();assert.ok(target.innerHTML.includes('This link is unavailable'),invalid);
}
const half=views.planRoute('word-0,bogus,word-0,excel-0');
assert.equal(half.skipped,1);assert.equal(half.shared.join(','),'word-0,excel-0');
views.plan.add('excel-0');views.done.add('excel-0');
assert.ok(!views.card(views.tasks.get('excel-0'),true,true,true).includes('Remove from plan'));
assert.ok(!views.card(views.tasks.get('excel-0'),true,true,true).includes('Test completed'));
console.log('All comparison and check views, stale routes and read-only shared plans passed.');


;(async()=>{
 const src=fs.readFileSync('discovery.js','utf8');
 const scan=vm.runInNewContext(src+';({namesInFolder,namesFromText,installedMatch,droppedApps,knownNames})',{routes:catalog});
 assert.doesNotMatch(src,/\b(?:getFile|fetch|sendBeacon|localStorage|XMLHttpRequest|FileReader|requestPermission)\s*\(/);
 for(const r of catalog)assert.equal(scan.installedMatch(r.from+'.app'),r.id);
 assert.equal(scan.namesFromText('ChatGPT.app, Microsoft Copilot.exe, GitHub Copilot for Xcode.app, Slack.desktop, Zoom.app, Cursor').ids.length,0);
 for(const id of Object.values(scan.knownNames))assert.ok(catalog.some(r=>r.id===id),id);
 const result=scan.namesFromText('Granola.app, Wispr Flow\nPostman.app, Postman Desktop, Evernote.desktop, Evernote.lnk, PrivateUnknown');
 assert.deepEqual(Array.from(result.ids),['granola','wispr','postman','evernote']);
 assert.equal(result.duplicates,2);assert.equal(result.unmatched,1);
 assert.ok(!JSON.stringify(result).includes('PrivateUnknown'));
 let forbidden=0;
 const deny=()=>{forbidden++;throw Error('Unexpected read')};
 const file=name=>({kind:'file',name,getFile:deny,text:deny});
 const folder=(name,children)=>({name,kind:'directory',async *values(){if(!children)deny();yield* children}});
 const root=folder('Applications',[folder('Microsoft Word.app'),folder('Adobe Photoshop 2026',[folder('Adobe Photoshop 2026.app'),folder('Microsoft')]),folder('Documents'),file('Evernote.lnk'),file('Evernote.exe'),file('Postman.app'),file('MyApp.AppImage'),file('Evernote.doc'),file('.Evernote.desktop')]);
 const hit=await scan.namesInFolder(root);
 assert.deepEqual(Array.from(hit.ids),['word','evernote','postman','photoshop']);assert.equal(hit.duplicates,1);assert.equal(hit.unmatched,1);
 assert.equal((await scan.namesInFolder(root,()=>false)).count,0);
 assert.equal((await scan.namesInFolder(folder('Granola.app'))).ids[0],'granola');
 assert.equal((await scan.namesInFolder(folder('Apps',Array(1601).fill(file('Evernote.desktop'))))).partial,true);
 await assert.rejects(scan.namesInFolder({name:'blocked',values(){throw Error('denied')}}),/unavailable/);
 const batches=[[file('Granola.app')],[file('Excel.AppImage')],[]];
 const drop=await scan.droppedApps({items:[{kind:'file',webkitGetAsEntry:()=>({name:'Apps',isDirectory:true,createReader:()=>({readEntries:ok=>ok(batches.shift())})})}]});
 assert.deepEqual(Array.from(drop.ids),['granola','excel']);assert.equal(forbidden,0);
 console.log('App detection passed for every catalog label, synthetic folders, batches, cancellation, cap and name-only access.');
 const css=fs.readFileSync('style.css','utf8');
 const tokens=Object.fromEntries(Array.from(css.matchAll(/--([a-z]+):#([0-9A-F]{6})/g),m=>[m[1],m[2].match(/../g).map(x=>parseInt(x,16))]));
 const blend=(fg,bg,a)=>fg.map((v,i)=>v*a+bg[i]*(1-a));
 const lum=c=>c.reduce((total,n,i)=>total+[.2126,.7152,.0722][i]*((n/=255)<=.04045?n/12.92:((n+.055)/1.055)**2.4),0);
 const ratios=[];
 function contrast(fg,bg){
  const ratio=(lum(fg)+.05)/(lum(bg)+.05);
  assert.ok(ratio>=4.5,'Contrast below 4.5 on '+bg+' with '+fg);ratios.push(ratio);
 }
 const panel=[12,14,16];
 for(const surface of [tokens.bg,panel,blend(panel,tokens.bg,.92)]){
  for(const fg of ['ink','sub','faint','brand','light','warn','good','error','signal'])contrast(tokens[fg],surface);
  for(const fg of ['ink','sub','brand'])contrast(tokens[fg],blend(tokens.brand,surface,.18));
 }
 for(const fg of ['brand','light','signal'])contrast(tokens[fg],tokens.on);
 assert.ok(css.includes('--selected:rgb(224 147 90 / 18%)')&&css.includes('--edge:rgb(224 147 90 / 70%)'));
 console.log('HEXXED palette checks passed. Minimum tested text contrast '+Math.min(...ratios).toFixed(2)+':1.');
})().catch(e=>{console.error(e);process.exitCode=1});

const stamp=Date.UTC(2026,11,30),baseReport={check:'wispr-0',tester:'demo-a',issue:987,os:'macOS',version:'0.10.3',outcome:'Worked',date:'2026-12-21',revision:1};
const second={...baseReport,issue:988,tester:'demo-b'};
const runFeed=reports=>views.reviewFeed({schema:1,reports},views.tasks,stamp);
const state=reports=>runFeed(reports).get('wispr-0')?.state;
assert.equal(state([baseReport]),'pending');
assert.equal(state([baseReport,second]),'verified');
for(const change of [{tester:'DEMO-A'},{version:'0.10.4'},{os:'Windows'}])assert.equal(state([baseReport,{...second,...change}]),'pending');
assert.equal(state([baseReport,second,{...second,issue:989,tester:'demo-c',outcome:'Blocked'}]),'mixed');
assert.equal(state([{...baseReport,outcome:'Blocked'},{...second,outcome:'Blocked'}]),'blocked');
assert.equal(state([{...baseReport,date:'2026-01-02'}]),'expired');
for(const change of [{issue:987},{check:'chatgpt-0'},{version:'<bad>'},{os:'test'},{revision:2},{date:'2026-02-30'},{date:'2028-01-01'}])assert.throws(()=>state([baseReport,{...second,...change}]));
views.reviewFeed(JSON.parse(fs.readFileSync('reports.json')),views.tasks);
for(const t of views.tasks.values()){
 const draft=views.issueDraft(t,{...baseReport,expected:'words & punctuation',observed:'correct',steps:'typed a note'});
 const u=new URL(draft.url);
 assert.equal(u.hostname,'github.com');assert.equal(u.pathname,'/Gitmealez/fosstrail/issues/new');
 assert.ok(u.searchParams.get('body').includes('#compare/'+t.r.id+'/'+t.id));
 assert.ok(u.searchParams.get('body').includes('words & punctuation'));
 context.location.hash='#report/'+t.id;views.render();assert.ok(target.innerHTML.includes('Preview report'));
}
let packageCount=0;
for(const r of catalog){
 const g=guides[r.id];
 assert.equal(g.hosting,'Local desktop');assert.ok(g.start.every(step=>step.length>20));
 for(const os of ['macOS','Windows','Linux']){
  const c=views.commandFor(g,os);
  if(c){assert.match(c[1],/^(brew install --cask [\w.-]+|winget install --exact --id [\w.-]+ --source winget|flatpak install flathub [\w.-]+)$/);packageCount++}
 }
 context.location.hash='#install/'+r.id;views.render();
 assert.ok(target.innerHTML.includes('Install '+r.to),r.id);
 assert.ok(target.innerHTML.includes(g.start[1]),r.id);
 assert.ok(target.innerHTML.includes('href="#report/'+r.id+'-0"'));
 assert.ok(context.document.getElementById('installOptions').innerHTML.includes(g.install));
}
for(const id of ['chatgpt','microsoft-copilot','github-copilot','claude','cursor','slack','figma','zoom']){
 for(const path of ['#compare/'+id,'#install/'+id,'#report/'+id+'-0','#savings/'+id]){
  context.location.hash=path;views.render();assert.ok(target.innerHTML.includes('This link is unavailable'),path);
 }
}
console.log('Review rules, public issue drafts, retired links, install guides and '+packageCount+' package options passed.');


assert.equal(views.localDay({getTime:()=>Date.UTC(2026,11,31,3),getTimezoneOffset:()=>300}),'2026-12-30');
assert.equal(views.localDay({getTime:()=>Date.UTC(2026,11,30,19),getTimezoneOffset:()=>-540}),'2026-12-31');
assert.equal(state([baseReport,second,{...second,issue:986,date:'2026-12-20',outcome:'Blocked'}]),'verified');
assert.equal(state([baseReport,second,{...second,issue:989,date:'2026-12-23',outcome:'Blocked'}]),'mixed');
console.log('Local dates and superseding reports passed.');
