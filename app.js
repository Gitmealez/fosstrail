'use strict';
const $=id=>document.getElementById(id),main=$('main'),box=$('box'),form=$('feedback');
const names={ready:'Documented',check:'Check first',gap:'Known gap'},glyph={ready:'✓',check:'△',gap:'×'};
const notes={figma:'Move components, resize layouts and check what stays in sync.',excel:'Check workbook edits, VBA macros and formula results.',photoshop:'Test layered PSDs, blend modes and print color.',fusion:'Move a solid model and check which edits survive STEP.',word:'Review documents, tracked changes and table layout.',illustrator:'Move vector paths, edit text and export transparent art.',acrobat:'Make scans searchable and extract multilingual text.',powerpoint:'Check slide masters, grouped shapes and PDF exports.',maya:'Move geometry and materials, then check rig support.',camtasia:'Record tutorials, split audio tracks and convert to MP4.'};
const colors={};

Object.assign(notes,{granola:'Transcribe calls and summarize decisions on your own machine.',wispr:'Dictate offline, teach it names and control your history.',notion:'Move team docs to a wiki you control. Check imports first.',zapier:'Run automations on your own hardware, even on a schedule.',dropbox:'Sync files and share folders from your own server.',plausible:'Host your traffic dashboard and see which reports transfer.'});
const tasks=new Map(routes.flatMap(r=>r.tasks.map((t,i)=>[r.id+'-'+i,{...t,r,id:r.id+'-'+i}])));
const safe=x=>String(x).replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
const get=k=>{try{let a=JSON.parse(localStorage.getItem('ft1-'+k));return new Set(Array.isArray(a)?a.filter(x=>tasks.has(x)):[])}catch{return new Set()}};
let plan=get('plan'),done=get('done'),query='',filter='All',timer,returnTile='',feedbackTicket=0;
const valid=ids=>[...new Set(ids.filter(k=>tasks.has(k)))];
function sync(){ $('total').textContent=plan.size;try{for(let [key,set] of [['plan',plan],['done',done]])localStorage.setItem('ft1-'+key,JSON.stringify([...set]))}catch{notify('This plan lasts until you close the page. Export to keep it.')} }
function notify(message){$('toast').hidden=false;$('toast').textContent=message;clearTimeout(timer);timer=setTimeout(()=>$('toast').hidden=true,3100)}
const icon=(id,to=false)=>{
 const label=colors[id][to?1:0];
 return '<span class="appicon'+(to?' destination':'')+'" aria-hidden="true">'+safe(label)+'</span>';
};
const pair=r=>icon(r.id)+'<span class="bridge" aria-hidden="true">/</span>'+icon(r.id,true);
function legend(list){return Object.keys(names).map(k=>{let n=list.filter(x=>x.status===k).length;return n?'<span class="'+k+'"><b aria-hidden="true">'+glyph[k]+'</b> '+n+' '+({ready:'documented',check:'to check',gap:n===1?'gap':'gaps'})[k]+'</span>':''}).join('')}
function parseStack(raw){
 const aliases={'wispr':'wisprflow','adobephotoshop':'photoshop','adobeillustrator':'illustrator','adobeacrobat':'acrobatpro','openai':'chatgpt','gemini':'googlegemini','chatgptplus':'chatgpt','claudepro':'claude','wisprflowpro':'wisprflow','granolabusiness':'granola','microsoftword':'word','microsoftexcel':'excel','microsoftpowerpoint':'powerpoint','zoomworkplace':'zoom','googledrive':'googledrive','hubspot':'hubspotsaleshub','salesforce':'salesforcesalescloud','monday':'mondaycom','msproject':'microsoftproject','otter':'otterai','mirostarter':'miro','slackpro':'slack'};
 const added=new Set(),missing=[];let adobe=false;
 for(const item of raw.split(/[,\n]+/).map(s=>s.trim()).filter(Boolean)){
  const word=normalize(item);
  if(['microsoft365','office365','microsoft365personal','microsoftoffice','msoffice','microsoftoffice365'].includes(word)){
   officeApps.forEach(k=>added.add(k));continue;
  }
  if(['creativecloud','creativecloudpro','adobecreativecloud','adobecreativecloudpro','adobecc'].includes(word)){
   adobeApps.forEach(k=>added.add(k));adobe=true;continue;
  }
  const match=searchTable.find(x=>x.paid===(Object.hasOwn(aliases,word)?aliases[word]:word))
   ||searchTable.find(x=>normalize(bills[x.r.id]?.[0]||'')===word);
  if(match)added.add(match.r.id);else missing.push(item);
 }
 return {added:[...added],missing,adobe};
}
let topic='',order='featured',shown=24;
const catalogCategories=[...new Set(routes.map(r=>r.category))].sort((a,b)=>a.localeCompare(b));
const byTopic=(label='All categories')=>'<option value="">'+label+'</option>'+catalogCategories.map(c=>'<option>'+safe(c)+'</option>').join('');
const normalize=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'');
const initials=x=>(x.split(/[ .-]+/).map(w=>w[0]).join('').slice(0,2)||x[0]).toUpperCase();
const extraWords={fusion:'Autodesk Fusion 360 CAD',photoshop:'Adobe',acrobat:'Adobe OCR',illustrator:'Adobe',word:'Microsoft office 365',excel:'Microsoft office 365 .xlsm',powerpoint:'Microsoft office 365',maya:'Autodesk','after-effects':'Adobe','3ds-max':'Autodesk',wispr:'whisper voice dictation','google-gemini':'Gemini Advanced',chatgpt:'OpenAI GPT Plus',claude:'Anthropic Pro',zoom:'Zoom Workplace',figma:'Figma Professional',granola:'Granola AI meetings'};
const relatedWords={
 'Projects':'project management gantt project planning','Tasks':'task management todo list to do kanban productivity',
 'Meetings':'video conferencing meeting software call recorder','AI assistants':'AI chatbot generative AI chat bot',
 'Notes':'note taking note-taking notebook','Team chat':'messaging team communication team collaboration',
 'Passwords':'password manager password vault','Websites':'site builder website builder',
 'Whiteboards':'online whiteboard brainstorming','Diagrams':'flowchart mind map',
 'Recording':'screen capture screen recorder','Forms':'form builder','CRM':'customer relationship management',
 'Scheduling':'appointment booking scheduler','Help desk':'customer support ticketing',
 'Web analytics':'traffic tracking website analytics','E-signatures':'sign pdf electronic signature',
 'Design':'graphic design vector graphics','Photo':'photo editing image editor','Video':'video editing video editor',
 'Storage':'file sharing cloud storage','AI coding':'ai code assistant','Office':'microsoft office suite'
};
const searchTable=routes.map(r=>{
 if(!colors[r.id])colors[r.id]=[({photoshop:'Ps',illustrator:'Ai',excel:'X',powerpoint:'P',acrobat:'Ac'})[r.id]||initials(r.from),initials(r.to)];
 if(!notes[r.id])notes[r.id]='Test '+r.example+'.';
 return {r,paid:normalize(r.from),to:normalize(r.to),str:normalize([r.from,r.to,r.category,relatedWords[r.category]||'',adobeApps.includes(r.id)?'Adobe CC Adobe Creative Cloud Pro':'',officeApps.includes(r.id)?'Microsoft Office 365 MS Office':'',({notion:'knowledge base wiki note taking',dropbox:'file sharing cloud storage',plausible:'website analytics',zapier:'workflow automation',granola:'meeting notes transcription',wispr:'speech to text voice typing',camtasia:'screen recording'})[r.id]||'',extraWords[r.id]||'',notes[r.id],guides[r.id].hosting,bills[billId(r.id,false)][0],...r.tasks.flatMap(t=>[t.name,t.note])].join(' '))};
});
function resultsFor(q='',category='',mode='All',sort='featured'){
 const words=q.toLowerCase().split(/\s+/).map(normalize).filter(Boolean),term=normalize(q);
 const score=x=>x.paid===term?0:x.paid.startsWith(term)?1:x.paid.includes(term)?2:x.to.startsWith(term)?3:x.to.includes(term)?4:5;
 const results=searchTable.filter(x=>(!category||x.r.category===category)&&(mode==='All'||guides[x.r.id].hosting===mode)&&words.every(w=>x.str.includes(w)));
 if(sort==='az')results.sort((a,b)=>a.r.from.localeCompare(b.r.from));
 else if(term)results.sort((a,b)=>score(a)-score(b));
 const exact=results.filter(x=>x.paid===term);
 const suite=['microsoft365','microsoftoffice','office365','microsoftoffice365','msoffice'].includes(term)?officeApps:['adobecreativecloud','creativecloud','adobecc','creativecloudpro','adobecreativecloudpro'].includes(term)?adobeApps:null;
 if(suite)return results.filter(x=>suite.includes(x.r.id)).map(x=>x.r);
 return (exact.length?exact:results).map(x=>x.r);
}
function explore(){
 main.innerHTML=`<section class="hero"><div class="wrap"><h1>Can I switch to<br><em>open source?</em></h1><p>Explore open alternatives for ${routes.length} paid apps. See what might break and how much you could save each year.</p>
 <label class="search"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15L21 21"/></svg><input aria-label="Search apps or tasks" type="search" id="q" placeholder="Try Granola, Wispr Flow or Excel" autocomplete="off"><kbd>/</kbd></label>
 <div class="scanner"><a class="solid" href="#apps"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M2 7V2h5m6 0h5v5M2 13v5h5m11-5v5h-5M5 10h10"/></svg>Scan my apps</a><a href="#savings" class="light" id="jumpEstimate">Calculate savings</a><a class="link" href="#scan">Check a file</a></div></div></section>
 <section class="wrap content"><div class="row"><h2 id="browse" aria-live="polite"></h2><div class="filters" aria-label="Explore apps">${['All','Local desktop','Self-hosted'].map(c=>'<button data-cat="'+c+'">'+c+'</button>').join('')}<select class="choice" id="topic" aria-label="Filter by category">${byTopic()}</select><select id="sort" class="choice" aria-label="Sort apps"><option value="featured">Best match</option><option value="az">A to Z</option></select></div></div><a class="link" id="selectedLink" href="#savings" hidden></a><div id="results"></div><div class="center">Missing a tool? <button class="link" data-feedback>Suggest a workflow</button></div></section>`;
 $('q').value=query;$('topic').value=topic;$('sort').value=order;
 $('q').oninput=e=>{query=e.target.value;shown=24;draw()};
 $('topic').onchange=e=>{topic=e.target.value;shown=24;draw()};
 $('sort').onchange=e=>{order=e.target.value;shown=24;draw()};
 $('q').onkeydown=e=>{if(e.key==='Enter'){let a=main.querySelector('.tile');if(a)a.click()}};draw();
}
function draw(){
 const list=resultsFor(query,topic,filter,order);
 main.querySelectorAll('[data-cat]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.cat===filter)));
 $('browse').textContent=query.trim()||topic||filter!=='All'?list.length+' match'+(list.length===1?'':'es'):'Explore '+routes.length+' apps';
 $('results').innerHTML=list.length?`<div class="grid">${list.slice(0,shown).map(r=>`<div class="tilewrap"><a class="tile" href="#compare/${r.id}"><div class="cardhead">${pair(r)}<span class="cat">${guides[r.id].hosting}</span></div><h3>${safe(r.from)} <span>to</span> ${safe(r.to)}</h3><p>${safe(notes[r.id])}</p><div class="labels">${r.scope?'<span class="check">△ Check first</span><span class="type">'+safe(r.category)+'</span>':legend(r.tasks)}</div></a><div class="cardFoot"><a href="#compare/${r.id}" aria-label="Open ${safe(r.from)} guide">View guide →</a><button type="button" data-pick="${r.id}" aria-label="Include ${safe(r.from)} in savings" aria-pressed="${picked.has(r.id)}">${picked.has(r.id)?'✓ In savings':'+ Savings'}</button></div></div>`).join('')}</div>${list.length>shown?'<div class="center"><button id="more" class="light">Show '+Math.min(24,list.length-shown)+' more</button><p class="small space">'+shown+' of '+list.length+' apps</p></div>':''}`:'<div class="empty"><h3>No matching checks yet</h3><p>Clear filters, or tell us which app or task is missing.</p><div class="tools" style="justify-content:center"><button class="light" id="clear">Clear filters</button><button class="solid" data-feedback>Request an app</button></div></div>';
 if($('more'))$('more').onclick=()=>{const idx=shown;shown+=24;draw();main.querySelectorAll('.tile')[idx]?.focus({preventScroll:true})};
}

const topbar='<div class="row"><a class="back" href="#home">Explore all apps</a><a class="link" href="#plan">View my plan</a></div>';
function card(t,opened=false,showApp=false,shared=false){
 const {r,id,status,name,note,steps,source}=t,added=plan.has(id);
 return `<article class="task" id="case-${id}"><div class="row"><span class="tag ${status}">${glyph[status]} &nbsp;${names[status]}</span>${shared?'<a class="link" href="#compare/'+r.id+'">Open guide</a>':`<button class="smallbtn ${added?'chosen':''}" data-save="${id}" aria-pressed="${added}">${added?'Remove from plan':'+ Add to plan'}</button>`}</div>
 <h3>${showApp?safe(r.from)+' → '+safe(r.to)+' · ':''}${safe(name)}</h3><p>${safe(note)}</p>
 <details ${opened?'open':''}><summary>How to test</summary><ol>${steps.map(s=>'<li>'+safe(s)+'</li>').join('')}</ol><div class="actions"><a target="_blank" rel="noopener noreferrer" href="${safe(source)}">Read source</a><button class="link" data-share="#compare/${r.id}/${id}">Copy check link</button><button class="link" data-report="${id}">Report result</button>${outbound(issue(t),"Discuss publicly","link")}</div></details>
 ${showApp&&!shared?'<a class="link" href="#compare/'+r.id+'">Open switch guide →</a>':''}
 ${showApp&&added&&!shared?'<label class="checklist"><input type="checkbox" data-done="'+id+'" '+(done.has(id)?'checked':'')+'>Test completed</label>':''}</article>`;
}
function compare(r,id){
 main.innerHTML=`<div class="subpage">${appMatches?.ids.includes(r.id)?'<a class="back" href="#apps">← Back to app matches</a>':topbar}<div class="intro"><div class="pair">${pair(r)}</div><h1>${safe(r.from)} to ${safe(r.to)}</h1><p class="muted">${safe(notes[r.id])} Use a test copy before moving your work.</p><div class="tools"><button class="solid" data-add="${r.id}">${r.scope?'Add check to plan':'Add all '+r.tasks.length+' to plan'}</button>${r.scope?'':outbound(r.url,'Visit '+r.to,'light')}<a href="#savings/${r.id}" class="light">Estimate savings</a><button class="link" data-share="#compare/${r.id}">Copy guide link</button></div></div>
 ${why(r)}<div class="row"><h2>Workflow checks</h2><a href="#about" class="small">How we label results</a></div><p class="small space">${r.scope?'Proposed test · Use the project links above · Awaiting field tests':'Based on project documentation · Reviewed Dec 30, 2026 · Awaiting field tests'}</p>
 ${r.tasks.map((x,i)=>card(tasks.get(r.id+'-'+i),id?id===r.id+'-'+i:i===0)).join('')}
 <button class="link" data-note="${r.id}">Suggest another ${safe(r.from)} test</button></div>`;
}
let onlyPending=false,planQuery='';
function planRoute(arg){
 if(!arg)return {shared:null,skipped:0};
 const raw=arg.split(',').filter(Boolean);
 const keys=valid(raw);
 return {shared:keys,skipped:raw.filter(k=>!tasks.has(k)).length};
}
function showPlan(shared,skipped=0){
 const keys=shared||[...plan],list=keys.map(k=>tasks.get(k));
 const controls=shared?'<button class="solid" id="import">Save to my plan</button>':`<button class="solid" data-share="#plan/${keys.join(',')}">Copy plan link</button>`;
 const intro=shared?'Review the shared checks. Save them to merge with your plan. Your prices and progress stay private.':'Try each task on a copy of your work. Your checklist and progress stay in this browser.';
 main.innerHTML=`<div class="subpage">
 <div class="row"><a class="back" href="#home">Explore all apps</a><a class="link" href="#savings">Savings calculator</a></div>
 <div class="intro"><h1>${shared?'Shared test plan':'My test plan'}</h1><p class="muted">${intro}</p></div>
 ${skipped?'<p class="warning">Some checks in this link are unavailable. Showing the ones we recognized.</p>':''}
 ${!list.length?'<div class="empty"><h3>Build a test plan</h3><p>Choose your subscriptions to find open tools and build a plan, or check an Office file.</p><div class="tools" style="justify-content:center"><a href="#savings" class="solid">Select subscriptions</a><a href="#scan" class="light">Check a file</a></div></div>':`
 <section class="guide"><h2>${list.some(t=>t.status==='gap')?'Review the gaps before switching':list.some(t=>t.status==='check')?'Test these risks before switching':'Try these documented workflows'}</h2>
 <div class="legend">${legend(list)}</div>
 <div class="actions space">${controls}<button class="light" id="export">Export checklist</button>
 ${shared?'':'<button class="link" id="clearplan">Clear plan</button>'}</div>
 <p class="small space" id="progress" role="status"></p>
 ${shared?'':'<progress id="meter" aria-label="Test plan progress"></progress>'}</section>
 <div class="planfilters"><input id="filterPlan" type="search" aria-label="Find a check in this plan" placeholder="Find a task or app">
 ${shared?'':'<label class="checklist"><input type="checkbox" id="pending">Unfinished only</label>'}</div>
 <div id="cases"></div>`}</div>`;
 if(!list.length)return;
 $('filterPlan').value=planQuery;
 function progress(){
  if(shared){$('progress').textContent=keys.length+' shared checks · Save to track your progress.';return}
  const count=keys.filter(k=>done.has(k)).length;
  $('progress').textContent=count+' of '+keys.length+' complete · Shared links include check IDs only.';
  $('meter').max=keys.length;$('meter').value=count;
 }
 function display(){
  const words=planQuery.toLowerCase().trim().split(/\s+/);
  const matches=list.filter(t=>(shared||!onlyPending||!done.has(t.id))&&words.every(w=>[t.r.from,t.r.to,t.name,t.note].join(' ').toLowerCase().includes(w)));
  $('cases').innerHTML=matches.length?matches.map(t=>card(t,matches.length<9,true,!!shared)).join(''):
   '<div class="empty"><h3>'+(!shared&&onlyPending&&keys.every(k=>done.has(k))?'All checks complete':'No matching checks')+'</h3><button class="link space" id="showallchecks">Show all checks</button></div>';
  if($('showallchecks'))$('showallchecks').onclick=()=>{planQuery=$('filterPlan').value='';onlyPending=false;if($('pending'))$('pending').checked=false;display()};
  progress();
 }
 if($('pending')){
  $('pending').checked=onlyPending;
  $('pending').onchange=e=>{onlyPending=e.target.checked;display()};
 }
 $('filterPlan').oninput=e=>{planQuery=e.target.value;display()};
 $('cases').onchange=e=>{
  const k=e.target.dataset.done;if(!k||!plan.has(k))return;
  e.target.checked?done.add(k):done.delete(k);sync();
  if(onlyPending){display();$('pending').focus({preventScroll:true})}else progress();
 };
 if($('clearplan'))$('clearplan').onclick=()=>{
  const old=[...plan],finished=[...done];plan.clear();done.clear();sync();
  onlyPending=false;planQuery='';showPlan(null);
  undoNotice('Plan cleared',()=>{old.forEach(k=>plan.add(k));finished.forEach(k=>done.add(k));sync();showPlan(null)});
 };
 if($('import'))$('import').onclick=()=>{keys.forEach(k=>plan.add(k));sync();location.hash='plan'};
 $('export').onclick=()=>{
  const md=['# FossTrail test plan','Use test copies. Verify each proposed check in your own environment.',...list.map(t=>
   '## ['+(!shared&&done.has(t.id)?'x':' ')+'] '+t.r.from+' to '+t.r.to+' • '+t.name+'\n\n'+names[t.status]+' — '+t.note+'\n\n'+t.steps.map((s,i)=>(i+1)+'. '+s).join('\n')+'\n\nSource • '+t.source+'\n\nGuide • https://fosstrail.netlify.app/#compare/'+t.r.id+'/'+t.id)].join('\n\n');
  downloadText(md,'text/markdown','FossTrail-plan.md');
 };
 display();
}

function scanView(){
 main.innerHTML=`<div class="subpage">${topbar}<div class="intro"><h1>Check an Office file</h1><p class="muted">Find features worth testing before you move to LibreOffice. The file stays on your device. No macros run.</p></div>
 <div class="scanbox"><h3>Choose a test copy</h3><p>Word (.docx), Excel (.xlsx or .xlsm) or PowerPoint (.pptx) · Up to 12 MB</p><input type="file" id="file" aria-label="Choose an Office file" accept=".docx,.xlsx,.xlsm,.pptx"><p class="small">Drop a file here or <button class="link" id="sample">try a sample Word file</button></p><div aria-live="polite" id="findings"></div></div>
 <p class="small">This checks common document markers for revisions, tables, VBA projects, Boolean cells, slide masters and grouped shapes. It inspects up to 60 sheets or slides within a size limit. It cannot confirm visual fidelity or formula behavior.</p><div id="suggestions"></div></div>`;
 let token=0;
 async function read(file){
 const ticket=++token,place=$('findings');$('findings').textContent='Reading locally…';$('suggestions').innerHTML='';
 try{const info=await inspectOffice(file);if(ticket!==token||!place.isConnected)return;
 const r=routes.find(x=>x.id===info.kind);
 $('findings').innerHTML=`<h3 class="space">${info.skipped?'Partial scan':info.facts.length?'Features to review':'No selected risk markers found'}</h3>${info.skipped?'<p>Some content could not be inspected in this browser or exceeded scan limits. Check these features manually.</p>':''}<ul>${info.facts.map(x=>'<li>'+safe(x)+'</li>').join('')}</ul><div class="actions"><button class="solid" id="addscan">Save ${info.keys.length} recommended checks</button><a href="#compare/${r.id}">All ${r.from} checks</a></div>`;
 $('suggestions').innerHTML=info.keys.map(k=>card(tasks.get(k))).join('');
 $('addscan').onclick=()=>{info.keys.forEach(k=>plan.add(k));sync();location.hash='plan'};
 }catch(e){if(ticket===token&&place.isConnected)$('findings').textContent=/^(Choose|Could not read)/.test(e.message)?e.message:'Unable to read this file. Try an unprotected copy or use a manual check.'}
 }
 const drop=main.querySelector('.scanbox');drop.ondragover=e=>{e.preventDefault();drop.classList.add('hover')};drop.ondragleave=()=>drop.classList.remove('hover');drop.ondrop=e=>{e.preventDefault();drop.classList.remove('hover');if(e.dataTransfer.files.length){$('file').value='';read(e.dataTransfer.files[0])}};
 async function sample(path){
  const ticket=++token,out=$('findings');
  $('file').value='';out.textContent='Checking sample…';$('suggestions').replaceChildren();
  try{
   const response=await fetch(path);if(!response.ok)throw Error();
   const blob=await response.blob();
   if(out.isConnected&&ticket===token)await read(new File([blob],path));
  }catch{if(ticket===token&&out.isConnected)out.textContent='Sample unavailable. Choose another file.'}
 }
 $('file').onchange=e=>{const file=e.target.files[0];if(file)read(file)};
 $('sample').onclick=()=>sample('example.docx');
 if(location.hash==='#scan/example')sample('two-totals.xlsx');
}
function about(){
 main.innerHTML=`<div class="subpage about">${topbar}<div class="intro"><h1>How FossTrail works</h1><p>Started and maintained by <strong>Hexxed LLC</strong>.</p><p>Everyone should be able to try open tools, whatever their budget or credentials. We collect small tests so you can decide if a specific task will survive a switch.</p></div><h2>Read the evidence</h2><p><a href="#demo">Try a two-formula example</a> to see how an everyday spreadsheet can give different totals.</p><p>Of our ${tasks.size} checks, ${tasks.size-47} are proposed trials. Each names one task to attempt with an open project. A link to the project does not establish compatibility or a successful migration. Our first 47 checks summarize project documentation reviewed on December 30, 2026. Open “How to test” for the source. These are suggested tests awaiting hands-on reports.</p>
 <p><strong class="ready">Documented</strong> means the developer describes a way to do the task. Your setup may differ.</p><p><strong class="check">Check first</strong> means the result may change by file, setting or version.</p><p><strong class="gap">Known gap</strong> means the particular transfer method has a documented limitation. Other approaches may work.</p>
 <h2>Help improve a check</h2><p>Anyone can report an outcome. Send the steps, software versions and what you observed. We review the evidence and aim to reproduce conflicting results before changing a label. Never send original files or private information.</p><button class="solid" data-feedback>Give feedback</button>
 <h2>How the app scanner works</h2><p>Choose a folder, drop app shortcuts or paste names. The scanner compares item names on this device. It checks the chosen folder and a single level inside selected vendor folders, with a limit of 1,600 entries. It never opens the apps, reads file contents or sends your inventory to a server.</p><p>Recognized matches stay in memory until you clear them, use them, start another scan or refresh. Only apps you explicitly add enter the calculator. Web apps, renamed apps and unusual installations can be missed. A match cannot tell whether you pay for the software.</p><a class="link" href="#apps">Scan my apps →</a>
 <h2>Privacy and reuse</h2><p>Office files are inspected in browser memory. Your plan and progress use browser storage. Savings reset on refresh unless you choose “Remember on this device”. That option stores selected apps, custom bill names and prices in this browser. Anyone with access to this browser profile may see them. Uncheck it or reset the calculator to erase that copy. Shared plan links contain only check IDs. They reveal the apps you chose and exclude your prices, files and completion status. We use no ad trackers or analytics cookies.</p><p>Netlify hosts this site, processes web requests and stores feedback for review. The form sends the information you enter plus the selected check and beta version. Reports stay private. We may summarize technical findings without personal details. Use the feedback form to request a correction or removal.</p>
 <p>FossTrail’s original code and test catalog are available under the <a href="LICENSE.txt">MIT license</a>. App names and marks belong to their owners. FossTrail is independent of the projects it covers. Third-party documentation is linked under its own terms.</p>
 <div class="tools"><a href="fosstrail-source.zip" download class="light">Download source</a><a class="light" href="checks.json" download>Download tests</a></div></div>`;
}
function render(){
 const [page,arg,id,...rest]=location.hash.slice(1).split('/'),r=routes.find(x=>x.id===arg);
 const {shared,skipped}=page==='plan'?planRoute(arg):{};
 const invalid=rest.length>0||(
  page==='compare'?!r||(id&&tasks.get(id)?.r!==r):
  page==='plan'?!!id||(shared&&!shared.length):
  page==='savings'?!!id||(arg&&!r):
  page==='scan'?!!id||(arg&&arg!=='example'):
  !!arg||!!id||!['','home','community','about','demo','apps'].includes(page));
 for(const [el,active] of [['explore',!page||page==='home'||page==='compare'],['plan',page==='plan'],['finder',page==='apps'],['budgetlink',page==='savings'],['community',page==='community']]){
  $(el).classList.toggle('active',active&&!invalid);
  if(active&&!invalid)$(el).setAttribute('aria-current','page');else $(el).removeAttribute('aria-current');
 }
 if(box.open)box.close();
 $('toast').hidden=true;
 let title='Can I switch to open source?';
 if(invalid){
  title='Link unavailable';
  main.innerHTML=`<div class="subpage"><div class="intro"><h1>This link is unavailable</h1><p class="muted">The check may have changed, or the address may be incomplete. Your existing plan is safe.</p><div class="tools"><a class="solid" href="#home">Find an app</a><a class="light" href="#plan">Open my plan</a><button class="link" data-feedback>Report a broken link</button></div></div></div>`;
 }else if(page==='apps'){discover();title='Scan my apps'}
 else if(page==='community'){community();title='Community'}
 else if(page==='savings'){planner(arg);title='Savings calculator'}
 else if(page==='demo'){demo();title='Try the formula demo'}
 else if(page==='plan'){onlyPending=false;planQuery='';showPlan(shared,skipped);title='Test plan'}
 else if(page==='about'){about();title='How it works'}
 else if(page==='scan'){scanView();title='Check an Office file'}
 else if(page==='compare'){compare(r,id);title=r.from+' to '+r.to}
 else{explore();pickedCaption()}
 document.title='FossTrail · '+title;
 main.focus({preventScroll:true});window.scrollTo(0,0);
 if(!invalid&&id&&tasks.has(id))$('case-'+id)?.scrollIntoView();
 if(!invalid&&(!page||page==='home')&&returnTile){
  const link=$('results').querySelector('a[href="#compare/'+returnTile+'"]');
  if(link){link.focus({preventScroll:true});link.scrollIntoView({block:'center'})}
  returnTile='';
 }
}

function kindChanged(){
 const show=$('kind').value==='Test result';$('outcomes').hidden=!show;
 for(let x of $('outcomes').querySelectorAll('input,select')){x.required=show;x.disabled=!show}
 $('messageLabel').textContent=show?'What did you expect and what happened?':'What should we add or change?';
}
function feedback(id='',app=''){
 feedbackTicket++;$('send').disabled=false;const t=tasks.get(id),r=routes.find(x=>x.id===app);form.reset();form.hidden=false;$('result').replaceChildren();$('error').textContent='';
 $('boxTitle').textContent=t?'Report a result':'Give feedback';$('check').value=t?t.id+' · '+t.r.from+' · '+t.name:r?r.from:'General';
 $('context').textContent=t||r?$('check').value:'';$('kind').value=t?'Test result':'Suggest a workflow';kindChanged();box.showModal();
}
$('kind').onchange=kindChanged;$('close').onclick=()=>box.close();
form.onsubmit=async e=>{
 e.preventDefault();if(form.elements.message.value.trim().length<8){$('error').textContent='Please describe the issue in a few words.';return}
 const ticket=++feedbackTicket;$('send').disabled=true;$('error').textContent='';
 try{if(!/^https?:$/.test(location.protocol))throw Error();const res=await fetch('/thanks.html',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(form)).toString()});
 if(ticket!==feedbackTicket||!box.open)return;if(!res.ok)throw Error();form.hidden=true;$('boxTitle').textContent='Thanks for helping';$('result').innerHTML='<p>Feedback received. Your report will help us review this beta.</p><button class="solid" id="ok">Done</button>';$('ok').onclick=()=>box.close()}
 catch{if(ticket===feedbackTicket)$('error').textContent='We couldn’t send your report. Keep a copy and retry on the live site.'}
 finally{if(ticket===feedbackTicket)$('send').disabled=false}
};
async function share(hash){
 const text=location.origin+location.pathname+hash;
 try{await navigator.clipboard.writeText(text);notify('Link copied')}catch{
 feedbackTicket++;form.hidden=true;$('boxTitle').textContent='Copy link';$('result').innerHTML='<p>Copy this link to share the checks.</p><input id="linktext" readonly aria-label="Share link">';$('linktext').value=text;box.showModal();$('linktext').select()}
}
document.addEventListener('click',e=>{
 if(e.target.id==='skip'){e.preventDefault();main.focus();main.scrollIntoView();return}
 const b=e.target.closest('button,a');if(!b)return;const d=b.dataset;
 if(d.pick){quickPick(b);return}
 if(b.closest('.tilewrap')&&b.getAttribute('href')?.startsWith('#compare/')&&!e.metaKey&&!e.ctrlKey)returnTile=b.getAttribute('href').split('/')[1];
 if(b.getAttribute('href')==='#home'){returnTile='';query='';filter='All';topic='';order='featured';shown=24;if(location.hash==='#home')render()}
 if('cat'in d){filter=d.cat;shown=24;draw()}
 if(b.id==='clear'){query='';filter='All';topic='';shown=24;$('topic').value=$('q').value='';draw()}
 if('feedback'in d||d.report||d.note)feedback(d.report,d.note);
 if(d.share)share(d.share);
 if(d.add){routes.find(r=>r.id===d.add).tasks.forEach((_,i)=>plan.add(d.add+'-'+i));sync();location.hash='plan'}
 if(d.save){
   const k=d.save;if(plan.has(k)){plan.delete(k);done.delete(k)}else plan.add(k);sync();
   if(location.hash==='#plan'){showPlan(null)}
   else{b.textContent=plan.has(k)?'Remove from plan':'+ Add to plan';b.setAttribute('aria-pressed',String(plan.has(k)));b.classList.toggle('chosen',plan.has(k))}
   notify(plan.has(k)?'Added to my plan':'Removed from my plan');
 }
});

document.addEventListener('keydown',e=>{if(e.key==='/'&&$('q')&&!box.open&&e.target!==$('q')&&!e.metaKey&&!e.ctrlKey){e.preventDefault();$('q').focus()}});

const repo='https://github.com/Gitmealez/fosstrail';
const outbound=(url,text,cls='')=>'<a class="'+cls+'" href="'+safe(url)+'" target="_blank" rel="noopener noreferrer">'+safe(text)+'</a>';
function issue(t){
 const title=t?'Test '+t.r.to+' • '+t.name:'New switch request';
 const body=(t?'Check: https://fosstrail.netlify.app/#compare/'+t.r.id+'/'+t.id+'\nApp versions and OS:\nTest date:\nSteps:\nExpected:\nObserved:\nWorkaround or upstream issue:':'Paid tool:\nTask I need:\nOpen alternative, if known:\nWhat a successful test would show:')+'\n\nThis is public. Remove private information and do not attach documents.';
 return repo+'/issues/new?title='+encodeURIComponent(title)+'&body='+encodeURIComponent(body);
}
function why(r){
 const g=guides[r.id];
 return `<section class="why"><div class="whybody"><div class="trailmeta">${safe(g.hosting)} · ${safe(g.license)}</div><h2>Why switch?</h2><p>${safe(g.gain)}</p><p class="small">${safe(g.cost)}</p>${g.platforms?'<p class="small">'+safe(g.platforms)+'</p>':''}<div class="actions">${outbound(g.install,(r.scope?'Project guide · ':'Get ')+r.to,'solid')}${outbound(g.repo,'View source','light')}</div></div>
 <div class="whybody"><h3>Try it side by side</h3><ol>${g.start.map(x=>'<li>'+safe(x)+'</li>').join('')}</ol><p class="warning">${safe(g.keep)}</p></div></section>`;
}
function community(){
 const gaps=[...tasks.values()].filter(t=>t.status==='gap');
 main.innerHTML=`<div class="subpage"><a class="back" href="#home">Explore apps</a><section class="intro"><h1>Help open more software.</h1><p class="muted">Our goal is a community-maintained map of what people can do with open tools. Anyone can document a missing capability, test a replacement, or help build one. No credentials required to send private feedback. Public proposals use GitHub.</p><div class="tools">${outbound(issue(),'Propose a switch','solid')}${outbound(repo+'/issues','Browse requests','light')}<button class="link" data-feedback>Suggest privately</button>${outbound(repo+'/blob/main/CONTRIBUTING.md','Review rules','light')}</div></section>
 <section class="guide"><h3>Help test Meetily’s free edition</h3><p class="space">Does it label different speakers on your machine? Try a short fictional call with consent. Share your version and outcome without uploading audio.</p><div class="tools">${outbound(repo+'/issues/1','Join the first test','solid')}<a class="light" href="#compare/granola/granola-2">View instructions</a></div></section><section class="guide space"><h3>Support a request</h3><p class="space">Browse open issues on GitHub. Add a thumbs-up to an existing request, or share a test result in the discussion. Anyone can propose a new switch. Never post customer data or private files.</p><div class="tools">${outbound(repo+'/issues?q=is%3Aissue%20is%3Aopen%20sort%3Areactions-%2B1-desc','See most supported requests','light')}</div></section><section class="guide space"><h3>How a gap gets closed</h3><p class="space">Describe the task and link its source. A second person repeats the test. If it fails, connect the report to the project that can fix it. When a release resolves it, retest and publish the result.</p><p class="small space">FossTrail was started and is maintained by Hexxed LLC. Proposals and code reviews are public. Contributors can request reviewer roles. Our goal is shared governance as participation grows.</p></section>
 <div class="intro"><h2>Known gaps worth testing</h2><p class="muted">These are limits of a specific feature or transfer method. Workarounds welcome.</p></div>
 ${gaps.map(t=>`<article class="task"><span class="tag gap">${t.r.from} to ${t.r.to}</span><h3>${safe(t.name)}</h3><p>${safe(t.note)}</p><div class="actions"><a class="link" href="#compare/${t.r.id}/${t.id}">Try this test</a>${outbound(issue(t),'Discuss publicly','link')}<button data-report="${t.id}" class="link">Report privately</button></div></article>`).join('')}
 <div class="guide"><h3>Keep the research open</h3><p class="space">We support independent open implementations, open formats and voluntary releases by software owners. Publish original examples that anyone can run. The catalog and code are MIT-licensed. Private reports stay out of the public dataset.</p><div class="tools">${outbound(repo,'Explore the code','light')}<a class="light" href="checks.json" download>Get the data</a></div></div></div>`;
}
function demo(){
 main.innerHTML=`<div class="subpage"><div class="row"><a class="back" href="#home">Explore apps</a><a class="link" href="#scan">Check your own file</a></div>
 <div class="intro"><h1>Same sheet. Different total.</h1><p class="muted">What happens when you add two TRUE values? Try both formulas to see why one workbook deserves a closer look.</p></div>
 <section class="experiment"><div class="row"><strong>Cells A1 and A2 both contain TRUE</strong><div class="filters"><button id="sum" aria-pressed="true">SUM</button><button id="add" aria-pressed="false">Addition</button></div></div>
 <div class="sheetgrid" aria-live="polite"><div><span>Excel</span><code id="f1"></code><strong id="answer1"></strong></div><div><span>LibreOffice Calc</span><code id="f2"></code><strong id="answer2"></strong></div></div>
 <h3 id="out"></h3><p id="explain"></p>
 <p class="small space">Illustration of ${outbound(tasks.get('excel-2').source,'LibreOffice’s documented example')}. This demo does not run either spreadsheet program. Verify your own versions.</p></section>
 <div class="tools"><button class="solid" id="workbook">Scan this sample workbook</button><a href="two-totals.xlsx" download class="light">Download XLSX</a><button data-share="#demo" class="link">Copy demo link</button></div>
 ${card(tasks.get('excel-2'),true)}</div>`;
 function set(sum){$('sum').setAttribute('aria-pressed',String(sum));$('add').setAttribute('aria-pressed',String(!sum));$('f1').textContent=sum?'=SUM(A1,A2)':'=A1+A2';$('f2').textContent=sum?'=SUM(A1;A2)':'=A1+A2';$('answer1').textContent=sum?'0':'2';$('answer2').textContent='2';$('out').textContent=sum?'Different results':'The totals match';$('explain').textContent=sum?'Excel ignores logical values in these cell references when summing. Calc counts each TRUE as 1. Select Addition to see the contrast.':'Direct addition treats each TRUE as 1 in this example. Check what your totals are meant to count before rewriting any formula.'}
 $('sum').onclick=()=>set(true);$('add').onclick=()=>set(false);$('workbook').onclick=()=>location.hash='scan/example';set(true);
}
const storeKey='ft-savings-v1';
let appMatches=null,confirmedApps=new Set(),scanVersion=0;
function discover(){
 const canPick=typeof window.showDirectoryPicker==='function';
 main.innerHTML=`<div class="subpage discovery">
 <div class="row"><a class="back" href="#home">Explore all apps</a><a class="link" href="#savings">Savings calculator</a></div>
 <div class="intro"><h1>Scan my apps</h1><p class="muted">Find open alternatives to apps on your computer. Pick an app folder or drop shortcuts below. You choose what goes into your estimate.</p></div>
 <div class="findGrid">
 <section id="dropApps" class="findBox">
 <svg width="52" height="52" viewBox="0 0 52 52" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 15V6h9m24 0h9v9M5 37v9h9m33-9v9h-9M13 18h11l3 4h12v14H13z"/><path d="M13 22h14"/></svg>
 <h2>${canPick?'Choose an app folder':'Drop apps or shortcuts'}</h2>
 <p class="small">${canPick?'Or drag apps or shortcuts here.':'This browser has no direct folder picker. Choose files, paste names or try a desktop version of Chrome or Edge.'}</p>
 <div class="tools">${canPick?'<button class="solid" id="pickFolder">Choose folder</button>':''}
 <label class="${canPick?'light':'solid'} fileTrigger">Select apps<input type="file" multiple id="appFiles" aria-label="Select apps" accept=".app,.lnk,.exe,.desktop,.appimage"></label></div>
 <div class="actions"><button class="link" id="useNames">Paste names</button><button class="link" id="tryApps">Try an example</button></div>
 </section>
 <section class="findHelp"><h2>Which folder?</h2>
 <div class="filters" aria-label="Instructions by device">${['Mac','Windows','Linux'].map(s=>`<button data-os="${s}">${s}</button>`).join('')}</div>
 <div id="helpText"></div></section></div>
 <div class="pasteapps" id="nameBox" hidden><label for="nameText">Paste app names, one per line or separated by commas. No account or billing details.</label>
 <textarea id="nameText" maxlength="24000" rows="4" placeholder="Microsoft Word.app, Slack, zoom.us.app"></textarea><button id="checkNames" class="solid">Find matches</button></div>
 <p class="small trust"><b>Local only.</b> The folder picker requests read access. FossTrail checks names in the chosen folder and one level inside recognized vendor folders. It skips app contents and never uploads the list. Installations don’t prove a paid subscription.</p>
 <section id="foundApps" aria-label="App matches"><div id="scanStatus" role="status"></div><button id="stopScan" class="light" hidden>Stop scan</button><div id="scanOutput"></div></section>
 <p class="small center">Missing a match? <button class="link" data-feedback>Request an app</button> or <a href="#savings">add a custom bill</a>.</p>
 </div>`;
 const hints={
 Mac:'Open <b>Applications</b> in Finder with Shift + Command + A. Drag the apps you want to check, or choose the folder if your browser allows it. If blocked, paste app names.',
 Windows:'Choose your <b>Start Menu → Programs</b> folder or drag selected desktop shortcuts. FossTrail recognizes .lnk and .exe names. Store apps without shortcuts may be missed.',
 Linux:'Choose <b>/usr/share/applications</b> or a folder of AppImages. Launcher IDs may differ from app names. Paste any missing names below.'
 };
 function help(os){
  main.querySelectorAll('[data-os]').forEach(b=>{b.setAttribute('aria-pressed',String(os===b.dataset.os));b.onclick=()=>help(b.dataset.os)});
  $('helpText').innerHTML='<p>'+hints[os]+'</p><p class="small">Web-only tools are easy to miss. You can also paste their names.</p>';
 }
 help(/Win/i.test(navigator.platform)?'Windows':/Linux/i.test(navigator.platform)?'Linux':'Mac');
 const box=$('dropApps'),status=$('scanStatus'),output=$('scanOutput');
 function tally(){
  $('confirmApps').textContent=confirmedApps.size?'Add '+confirmedApps.size+' to savings':'Choose apps to add';
  $('confirmApps').disabled=!confirmedApps.size;
  $('toggleApps').textContent=confirmedApps.size===appMatches.ids.length?'Deselect all':'Select all matches';
 }
 function drawFound(focus=false){
  output.replaceChildren();
  if(!appMatches){status.textContent='';return}
  const {count,ids,unmatched,duplicates,partial,demo}=appMatches;
  status.textContent=(demo?'Example · ':'')+(partial?'Partial scan · ':'')+count+(count===1?' name checked · ':' names checked · ')+ids.length+' possible '+(ids.length===1?'match':'matches')+(duplicates?' · '+duplicates+(duplicates===1?' duplicate':' duplicates'):'')+(unmatched?' · '+unmatched+' unmatched':'');
  if(!ids.length){
   output.innerHTML=`<div class="empty"><h2>No matches found</h2><p>${count?'Try the app names as they appear on your bills.':'Select .app, .lnk, .exe, .desktop or .AppImage entries, or paste names instead.'}</p><button class="light" id="again">Paste app names</button> <button class="link" id="forgetApps">Clear results</button></div>`;
   $('again').onclick=showPaste;
  }else{
   output.innerHTML=`<div class="row"><h2>Which do you pay for?</h2><button class="link" id="forgetApps">Clear results</button></div>
   <p class="small space">${demo?'These are sample apps. No folders were accessed. ':''}Confirm the apps you recognize. Check the guide before cancelling. A new scan replaces these matches.</p>
   <div id="matchList">${ids.map(k=>{
    const r=routes.find(item=>item.id===k);
    return `<article class="matchRow"><label><input type="checkbox" data-found="${k}" aria-label="Include ${safe(r.from)}" ${confirmedApps.has(k)?'checked':''}>${icon(k)}<span><strong>${safe(r.from)}</strong><span class="small">Try ${safe(r.to)} · ${safe(guides[k].hosting)}</span></span></label><a href="#compare/${k}" class="link" aria-label="Review ${safe(r.from)} guide">Guide →</a></article>`
   }).join('')}</div>
   <div class="row scanActions"><button class="link" id="toggleApps"></button><button class="solid" id="confirmApps"></button></div>`;
   $('matchList').onchange=e=>{const k=e.target.dataset.found;if(!k)return;e.target.checked?confirmedApps.add(k):confirmedApps.delete(k);tally()};
   $('toggleApps').onclick=()=>{
    confirmedApps=confirmedApps.size===ids.length?new Set():new Set(ids);
    output.querySelectorAll('[data-found]').forEach(b=>b.checked=confirmedApps.has(b.dataset.found));tally();
   };
   $('confirmApps').onclick=()=>{confirmedApps.forEach(k=>picked.add(k));saveBudget();appMatches=null;confirmedApps.clear();location.hash='savings'};
   tally();
  }
  $('forgetApps').onclick=()=>{scanVersion++;confirmedApps.clear();appMatches=null;$('appFiles').value='';$('nameText').value='';drawFound();$('useNames').focus()};
  if(focus){status.tabIndex=-1;status.focus({preventScroll:true});status.scrollIntoView({block:'start'})}
 }
 const stop=$('stopScan');
 stop.onclick=()=>{scanVersion++;stop.hidden=true;status.classList.remove('reading','scanError');status.textContent='Scan stopped. No new matches were saved.';$('useNames').focus()};
 async function runCheck(read,demo=false){
  const version=++scanVersion;
  const active=()=>version===scanVersion&&status.isConnected;
  status.classList.remove('scanError');status.textContent='Checking names locally…';status.classList.add('reading');output.replaceChildren();
  confirmedApps.clear();appMatches=null;
  try{
   stop.hidden=false;const result=await read(active);
   if(!active())return;
   appMatches={...result,demo};
   $('nameText').value='';$('nameBox').hidden=true;drawFound(true);
  }catch(error){
   if(active()&&error?.name==='AbortError'){status.textContent='Folder selection cancelled.';return}
   if(active()){status.textContent='No scan completed. If the folder was blocked, drag selected apps or paste names.';status.classList.add('scanError')}
  }finally{if(active()){stop.hidden=true;status.classList.remove('reading')}}
 }
 function showPaste(){$('nameBox').hidden=false;$('nameText').focus()}
 if(canPick)$('pickFolder').onclick=()=>runCheck(async active=>{
  const dir=await window.showDirectoryPicker({mode:'read'});
  return namesInFolder(dir,active);
 });
 $('appFiles').onchange=e=>{
  if(!e.target.files?.length)return;
  const c=nameCollector();
  for(const f of e.target.files)c.add(f.name);
  e.target.value='';runCheck(()=>c.result());
 };
 $('tryApps').onclick=()=>runCheck(()=>namesFromText('Granola.app, Wispr Flow.app, Microsoft Excel.lnk, Slack.desktop, zoom.us.app'),true);
 $('useNames').onclick=showPaste;
 $('checkNames').onclick=()=>runCheck(()=>namesFromText($('nameText').value));
 box.ondragover=e=>{e.preventDefault();box.classList.add('hover')};
 box.ondragleave=()=>box.classList.remove('hover');
 box.ondrop=e=>{e.preventDefault();box.classList.remove('hover');runCheck(active=>droppedApps(e.dataTransfer,active))};
 drawFound();
}

const picked=new Set(),prices=JSON.parse(JSON.stringify(bills));
let bundled=false,running='0',oneTime='0',remember=false;
const usd=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD'});
const stateNow=()=>snapshot(picked,bundled,prices,running,oneTime);
function loadBudget(s){
 picked.clear();
 for(const k of Object.keys(prices))if(customKey(k))delete prices[k];
 Object.assign(prices,s?s.prices:JSON.parse(JSON.stringify(bills)));
 if(s)s.ids.forEach(k=>picked.add(k));
 bundled=s?.bundled??false;running=s?.running??'0';oneTime=s?.oneTime??'0';
}
try{
 const saved=readEstimate(localStorage.getItem(storeKey));
 if(saved){loadBudget(saved);remember=true}
}catch{}
function saveBudget(){
 if(!remember)return;
 try{localStorage.setItem(storeKey,stateNow())}
 catch{remember=false;if($('remember'))$('remember').checked=false;notify('Could not save on this device. Export your estimate before leaving.')}
}
function forgetBudget(){
 try{localStorage.removeItem(storeKey);remember=false;return true}
 catch{notify('Local storage is unavailable. Check this browser’s site data.');return false}
}
window.addEventListener('storage',e=>{
 if(e.key===storeKey&&remember){
  remember=false;if($('remember'))$('remember').checked=false;
  notify('Savings changed in another tab. Reload to see the latest saved estimate.');
 }
});
function undoNotice(message,restore){
 notify(message);
 clearTimeout(timer);const undo=document.createElement('button');
 undo.textContent='Undo';undo.className='undo';
 undo.onclick=()=>{$('toast').hidden=true;restore()};
 $('toast').append(undo);timer=setTimeout(()=>$('toast').hidden=true,11000);
}
function downloadText(data,type,name){
 const a=document.createElement('a');a.download=name;
 a.href=URL.createObjectURL(new Blob([data],{type}));
 document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(a.href),3000);
}
function pickedCaption(){
 const label=$('jumpEstimate');
 if(label)label.textContent=picked.size?'See savings ('+picked.size+')':'Calculate savings';
 const quick=$('selectedLink');
 if(quick){quick.hidden=!picked.size;quick.textContent='View savings · '+picked.size+' selected →'}
}
function quickPick(b){
 const id=b.dataset.pick;
 if(picked.has(id))picked.delete(id);else picked.add(id);
 b.setAttribute('aria-pressed',String(picked.has(id)));
 b.textContent=picked.has(id)?'✓ In savings':'+ Savings';
 pickedCaption();saveBudget();
 notify(routes.find(r=>r.id===id).from+(picked.has(id)?' added to savings':' removed from savings'));
}
function budgetEntry(key){
 const [label,price,period,url,exact]=prices[key];
 const source=customKey(key)?'Custom bill':outbound(url,bills[key][1]===''?'Vendor site':'Pricing source');
 const apps=[...picked].filter(id=>billId(id,bundled)===key).length;
 const hint=exact!=null?'Rounded monthly equivalent. Annual total stays '+usd(exact/100)+' until you edit the price.':'';
 return `<div class="bill">
  <div><label for="p-${key}">${safe(label)}</label>
   <small>${source} · <button type="button" class="link dropbill" data-dropbill="${key}" aria-label="Remove ${safe(label)}">Remove${apps>1?' '+apps+' apps':''}</button></small>
   <small id="basis-${key}" class="basis" ${hint?'':'hidden'}>${hint}</small>
  </div>
  <input id="p-${key}" placeholder="USD" data-price="${key}" type="number" step="0.01" min="0" max="12000000" inputmode="decimal" value="${safe(price)}" aria-describedby="basis-${key}">
  <select aria-label="${safe(label)} billing" data-period="${key}">
   <option value="month" ${period==='month'?'selected':''}>Monthly</option>
   <option value="year" ${period==='year'?'selected':''}>Yearly</option>
  </select>
 </div>`;
}
function payback(sum,setup){
 if(!sum.distinct.length||sum.missing.length)return '';
 if(sum.annual<=0)return sum.annual<0?'Switching would cost more each year.':'No recurring savings at these prices.';
 const month=usd(sum.annual/12);
 if(!Number(setup))return month+' a month on average.';
 const months=Math.ceil(cents(setup)*12/cents(sum.annual));
 return month+' a month on average. Setup paid back in about '+months+(months===1?' month.':' months.');
}

function planner(arg){
 if(routes.some(r=>r.id===arg)){
  if(!picked.has(arg)){picked.add(arg);saveBudget()}
  // Returning from another page must not resurrect removed subscriptions.
  try{history.replaceState(null,'','#savings')}catch{}
 }
 main.innerHTML=`<div class="subpage wide">
 <div class="row"><a class="back" href="#home">Explore apps</a><a class="link" href="#apps">Scan my apps →</a></div>
 <div class="intro"><h1>What could you save?</h1><p class="muted">Choose subscriptions you could cancel. Enter your full bills in USD, including all seats. Leave out past one-time purchases.</p></div>
 <div class="calcgrid">
 <section class="choices">
 <div class="row"><h2>Your subscriptions</h2><div class="actions"><button class="link" id="allapps">Select all</button><button class="link" id="clearapps">Reset</button></div></div>
 <div class="picktools"><input type="search" id="findbill" aria-label="Search subscriptions" placeholder="Search ${routes.length} apps" autocomplete="off"><select class="choice" id="billcategory" aria-label="Subscription category">${byTopic()}</select></div>
 <details class="pasteapps"><summary>Paste a list of apps</summary>
 <label for="stack">Separate app names with commas or line breaks. Keep billing details private.</label>
 <textarea id="stack" rows="3" maxlength="12000" placeholder="Granola, Wispr Flow, ChatGPT, Slack"></textarea>
 <button id="addstack" class="light">Add matching apps</button>
 <p class="small" id="stackresult" role="status"></p></details>
 <div class="row selectionbar"><p id="countb" class="small" aria-live="polite"></p><button class="link" id="showpicked">Selected only</button></div>
 <div class="picks" tabindex="0" role="group" aria-label="Choose apps">${routes.map(r=>`<label><input type="checkbox" value="${r.id}">${icon(r.id)}<span>${safe(r.from)}</span></label>`).join('')}</div>
 <div class="bundles">
 <details class="pasteapps" id="newbill"><summary>Add an app outside the catalog</summary>
 <p class="small">Only count it if you know you can drop this bill. Custom apps stay out of shared plans.</p>
 <div class="customrow"><input id="customname" aria-label="Custom app name" placeholder="App name" maxlength="75" autocomplete="off"><button class="light" id="addcustom">Add bill</button></div>
 <p id="customerror" class="small" role="status"></p></details>
 <label class="checklist" id="adobelabel"><input type="checkbox" id="bundle" ${bundled?'checked':''}>I pay for one Creative Cloud Pro bundle</label>
 <p class="small" id="bundleinfo">Word, Excel and PowerPoint count as one Microsoft 365 bill. Count any other shared bill once and enter $0 for its other apps. Only count a plan you can cancel in full.</p>
 </div>
 <div id="inputs"></div><div id="shortlist"></div></section>
 <aside class="summary" aria-label="Savings summary" id="estimate" tabindex="-1">
 <div class="trailmeta" id="annualLabel">Potential annual savings</div><strong id="annual" aria-live="polite">$0</strong>
 <div class="row"><span>Current bills per year</span><b id="gross">$0</b></div>
 <div class="row"><span>First year after setup</span><b id="first">$0</b></div>
 <p class="small" id="num" role="status"></p><button id="missingprice" hidden>Enter missing price ↓</button>
 <label>New monthly costs ($)<input id="running" type="number" min="0" max="12000000" step="0.01" inputmode="decimal" value="${safe(running)}"></label>
 <label>One-time setup cost ($)<input id="setup" type="number" min="0" max="12000000" step="0.01" inputmode="decimal" value="${safe(oneTime)}"></label>
 <p class="small">Include the time, hosting, equipment and exit fees you expect to pay for.</p>
 <p id="payback" class="small"></p>
 <button class="solid" id="take" disabled>Build my plan</button>
 <button class="light" id="csv" disabled>Export savings CSV</button>
 <label class="remember"><input type="checkbox" id="remember" ${remember?'checked':''}>Remember on this device</label>
 <div class="small" id="remembertext"></div></aside></div>
 <button class="summaryjump" id="jumpSum" hidden></button></div>`;
 const pickList=main.querySelector('.picks');
 const labels=new Map([...pickList.querySelectorAll('input')].map(x=>[x.value,x.parentElement]));
 let selectedOnly=false,matches=[];
 function rememberText(){
  $('remember').checked=remember;
  $('remembertext').textContent=remember?'Apps and prices are saved in this browser. Uncheck to erase the saved copy.':'Without saving, a refresh clears your estimate. Prices never enter shared links.';
 }
 rememberText();
 $('remember').onchange=e=>{
  if(e.target.checked){remember=true;saveBudget()}else forgetBudget();
  rememberText();
 };
 function refresh(reset=true){
  const q=$('findbill').value,cat=$('billcategory').value;
  matches=resultsFor(q,cat).filter(r=>!selectedOnly||picked.has(r.id));
  const frag=document.createDocumentFragment();
  for(const r of matches){const l=labels.get(r.id);l.firstElementChild.checked=picked.has(r.id);frag.append(l)}
  if(!matches.length){
   const p=document.createElement('div');p.className='small nomatch';
   p.innerHTML=selectedOnly?'No matches in this selection. <button class="link" id="fullset">Search all apps</button>':'No match. <button class="link" id="manual">Add a custom bill</button> or <button class="link" data-feedback>request an app</button>.';
   frag.append(p);
  }
  const y=pickList.scrollTop;pickList.replaceChildren(frag);pickList.scrollTop=reset?0:y;
  if($('fullset'))$('fullset').onclick=()=>{selectedOnly=false;refresh()};
  if($('manual'))$('manual').onclick=()=>{$('newbill').open=true;$('customname').value=q.trim().slice(0,75);$('customname').focus()};
  $('showpicked').textContent=selectedOnly?'Show all apps':'Selected only';
  $('showpicked').setAttribute('aria-pressed',String(selectedOnly));
  $('allapps').textContent=cat||q.trim()?'Select matches':'Select all';
  $('allapps').disabled=!matches.length||selectedOnly;
  $('countb').textContent=matches.length+' shown · '+picked.size+' selected';
 }
 function totals(changed=true){
  const ids=[...picked],sum=annualTotals(ids,bundled,prices,running,oneTime);
  const ok=[...main.querySelectorAll('input[type=number]')].every(x=>x.validity.valid&&(x.dataset.price&&x.value===''||validMoney(x.value)));
  const missing=sum.missing.length;
  const usable=ok&&(!missing||missing<sum.distinct.length);
  const showSample=sum.distinct.some(k=>bills[k]?.[1]!==''&&bills[k]&&annualCents(bills[k])===annualCents(prices[k]));
  $('annual').textContent=usable?usd(sum.annual):'—';
  $('gross').textContent=usable?usd(sum.gross):'—';
  $('first').textContent=usable?usd(sum.first):'—';
  $('annualLabel').textContent='Potential annual savings'+(missing?' (partial)':'');
  $('num').textContent=!ok?'Use nonnegative amounts up to $12 million, with at most two decimal places.':missing?missing+' missing price'+(missing===1?'':'s')+'. Only priced bills count. Fill the gaps to export.':ids.length+' selected · '+sum.distinct.length+(sum.distinct.length===1?' bill.':' bills.')+(showSample?' Check example prices.':' Before taxes.');
  $('payback').textContent=ok?payback(sum,oneTime):'';
  $('missingprice').hidden=!missing;
  $('missingprice').onclick=()=>{const el=$('p-'+sum.missing[0]);if(el){el.scrollIntoView({block:'center'});el.focus({preventScroll:true})}};
  $('take').disabled=!ids.some(id=>!customKey(id));
  $('take').textContent=ids.length&&$('take').disabled?'Add a catalog app to build a plan':'Build my plan';
  $('csv').disabled=!ok||!ids.length||!!missing;
  $('csv').onclick=()=>downloadText('\uFEFF'+savingsCSV(sum,prices,running,oneTime),'text/csv;charset=utf-8','FossTrail-savings.csv');
  $('jumpSum').hidden=!ids.length||$('estimate').getBoundingClientRect().top<innerHeight-90;
  $('jumpSum').textContent=(missing?'Partial':'Yearly')+' · '+$('annual').textContent+'   /   '+(missing?'Enter prices':'See details');
  $('jumpSum').onclick=()=>{const t=missing?$('p-'+sum.missing[0]):$('estimate');t.scrollIntoView({block:'center'});t.focus({preventScroll:true})};
  if(changed){saveBudget();rememberText()}
 }
 function list(changed=true){
  const sel=routes.filter(r=>picked.has(r.id)),ids=[...new Set([...picked].map(k=>billId(k,bundled)))];
  $('adobelabel').hidden=!sel.some(r=>adobeApps.includes(r.id));
  $('bundleinfo').hidden=!ids.length;
  $('inputs').innerHTML=ids.length?`<h2>Check your prices</h2><p class="small">Fill in blank prices and check each US example against your total bill. Prices reviewed Dec 30, 2026. Changing the period converts the amount without applying a discount.</p>`+ids.map(budgetEntry).join(''):'';
  $('shortlist').innerHTML=sel.length?'<h2>Your alternatives</h2>'+sel.map(r=>`<article class="task"><div class="trailmeta">${safe(guides[r.id].hosting)}</div><h3>${safe(r.from)} to ${safe(r.to)}</h3><p>${safe(guides[r.id].gain)}</p><p class="warning">${safe(guides[r.id].keep)}</p><div class="tools"><a class="light" href="#compare/${r.id}">Switch guide</a>${outbound(guides[r.id].install,(r.scope?'Project guide · ':'Get ')+r.to,'link')}</div></article>`).join(''):'';
  $('take').onclick=()=>{sel.forEach(r=>r.tasks.forEach((_,i)=>plan.add(r.id+'-'+i)));sync();location.hash='plan'};totals(changed);
 }
 function resetSearch(){
  $('findbill').value=$('billcategory').value='';selectedOnly=false;refresh();
 }
 $('addstack').onclick=()=>{
  const {added,missing,adobe}=parseStack($('stack').value);
  const start=picked.size;
  added.forEach(id=>picked.add(id));if(adobe){bundled=true;$('bundle').checked=true}
  resetSearch();list();
  $('stackresult').textContent=added.length+' matched · '+(picked.size-start)+' added.'+(adobe?' Creative Cloud counted once.':'')+(missing.length?' Review these names — '+missing.slice(0,10).join(', ')+(missing.length>10?' and '+(missing.length-10)+' more.':'')+' Add any missing bill below.':'');
  if(missing.length===1){$('customname').value=missing[0].slice(0,75);$('newbill').open=true}
 };
 $('addcustom').onclick=()=>{
  const name=$('customname').value.trim();
  if(!name){$('customerror').textContent='Enter the app name.';return}
  const same=[...picked].find(k=>customKey(k)&&prices[k][0].toLowerCase()===name.toLowerCase());
  const {added,adobe}=parseStack(name);
  let key=same;
  if(added.length){
   if(adobe){bundled=true;$('bundle').checked=true}
   added.forEach(k=>picked.add(k));key=billId(added[0],bundled);
  }else if(!same){
   if([...picked].filter(customKey).length>=100){$('customerror').textContent='This estimate can hold up to 100 custom bills.';return}
   let i=1;while(Object.hasOwn(prices,'extra-'+i))i++;
   key='extra-'+i;prices[key]=[name,'','month',null];picked.add(key);
  }
  $('customname').value='';$('customerror').textContent='';resetSearch();list();
  $('p-'+key).scrollIntoView({block:'center'});$('p-'+key).focus({preventScroll:true});
 };
 $('customname').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('addcustom').click()}};
 $('findbill').oninput=()=>refresh();$('billcategory').onchange=()=>refresh();
 $('showpicked').onclick=()=>{selectedOnly=!selectedOnly;$('findbill').value=$('billcategory').value='';refresh()};
 $('allapps').onclick=()=>{matches.forEach(r=>picked.add(r.id));refresh(false);list()};
 $('inputs').onclick=e=>{
  const k=e.target.dataset.dropbill;if(!k)return;
  const removed=[...picked].filter(id=>billId(id,bundled)===k);
  removed.forEach(id=>picked.delete(id));refresh(false);list();
  undoNotice('Bill removed',()=>{removed.forEach(id=>picked.add(id));refresh(false);list()});
 };
 $('clearapps').onclick=()=>{
  const previous=stateNow();
  if(remember&&!forgetBudget())return;
  loadBudget(null);planner();
  undoNotice('Estimate reset',()=>{loadBudget(readEstimate(previous));planner()});
 };
 $('bundle').onchange=e=>{bundled=e.target.checked;list()};
 pickList.onchange=e=>{
  const x=e.target;x.checked?picked.add(x.value):picked.delete(x.value);
  if(selectedOnly)refresh(false);else $('countb').textContent=matches.length+' shown · '+picked.size+' selected';
  list();
 };
 $('inputs').oninput=e=>{
  const el=e.target,k=el.dataset.price||el.dataset.period;
  if(!k)return;
  if(el.dataset.price){prices[k][1]=el.value;prices[k][4]=null}
  if(el.dataset.period){
   convertBill(prices[k],el.value);$('p-'+k).value=prices[k][1];
  }
  const basis=$('basis-'+k);
  basis.hidden=prices[k][4]==null;
  if(!basis.hidden)basis.textContent='Rounded monthly equivalent. Annual total stays '+usd(prices[k][4]/100)+' until you edit the price.';
  totals();
 };
 $('running').oninput=e=>{running=e.target.value;totals()};
 $('setup').oninput=e=>{oneTime=e.target.value;totals()};
 refresh();list(false);
 if('IntersectionObserver' in window){
  const jump=$('jumpSum'),anchor=$('estimate');
  const watcher=new IntersectionObserver(()=>{
   if(anchor.isConnected)jump.hidden=!picked.size||anchor.getBoundingClientRect().top<innerHeight-90;
  },{rootMargin:'0px 0px -90px 0px'});
  watcher.observe(anchor);
  window.addEventListener('hashchange',()=>watcher.disconnect(),{once:true});
 }
}

window.addEventListener('hashchange',render);sync();render();
