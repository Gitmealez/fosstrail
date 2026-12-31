'use strict';
const $=id=>document.getElementById(id),main=$('main'),box=$('box'),form=$('feedback');
const names={ready:'Documented',check:'Check first',gap:'Known gap'},glyph={ready:'✓',check:'△',gap:'×'};
const notes={figma:'Move components, resize layouts and check what stays in sync.',excel:'Check workbook edits, VBA macros and formula results.',photoshop:'Test layered PSDs, blend modes and print color.',fusion:'Move a solid model and check which edits survive STEP.',word:'Review documents, tracked changes and table layout.',illustrator:'Move vector paths, edit text and export transparent art.',acrobat:'Make scans searchable and extract multilingual text.',powerpoint:'Check slide masters, grouped shapes and PDF exports.',maya:'Move geometry and materials, then check rig support.',camtasia:'Record tutorials, split audio tracks and convert to MP4.'};
const colors={figma:['#201f24','white','','#151c1d','white','P'],excel:['#107249','white','X','#e2f5df','#187537','C'],photoshop:['#031f36','#3fc9ff','Ps','#e9ebdf','#584a3e','G'],fusion:['#fc8d22','#422610','F','#e4efff','#2a4698','FC'],word:['#2154bb','white','W','#e2effe','#205291','W'],illustrator:['#361e07','#ff9d18','Ai','#202928','white','In'],acrobat:['#da282b','white','Ac','#e0f2fc','#155d86','N'],powerpoint:['#be4428','white','P','#fff0dd','#ab5010','I'],maya:['#066673','white','M','#fff0dd','#b35018','B'],camtasia:['#d7fa96','#284214','C','#1b1c23','white','O']};
Object.assign(colors,{granola:['#d9ff5f','#23391c','G','#e3ebff','#3158ba','M'],wispr:['#242321','#fff','W','#ffdaab','#6e330e','H'],notion:['#101412','white','N','#daedfe','#1e617e','B'],zapier:['#fe5c1a','white','Z','#ffdbd8','#991d20','NR'],dropbox:['#1255fb','white','D','#e1f5ff','#106c91','N'],plausible:['#544eea','white','P','#e3e9ff','#413698','CE']});
Object.assign(notes,{granola:'Transcribe calls and summarize decisions on your own machine.',wispr:'Dictate offline, teach it names and control your history.',notion:'Move team docs to a wiki you control. Check imports first.',zapier:'Run automations on your own hardware, even on a schedule.',dropbox:'Sync files and share folders from your own server.',plausible:'Host your traffic dashboard and see which reports transfer.'});
const tasks=new Map(routes.flatMap(r=>r.tasks.map((t,i)=>[r.id+'-'+i,{...t,r,id:r.id+'-'+i}])));
const safe=x=>String(x).replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
const get=k=>{try{let a=JSON.parse(localStorage.getItem('ft1-'+k));return new Set(Array.isArray(a)?a.filter(x=>tasks.has(x)):[])}catch{return new Set()}};
let plan=get('plan'),done=get('done'),query='',filter='All',timer,reportID='',scan=null;
const valid=ids=>[...new Set(ids.filter(k=>tasks.has(k)))];
function sync(){ $('total').textContent=plan.size;try{for(let [key,set] of [['plan',plan],['done',done]])localStorage.setItem('ft1-'+key,JSON.stringify([...set]))}catch{notify('This plan lasts until you close the page. Export to keep it.')} }
function notify(message){$('toast').hidden=false;$('toast').textContent=message;clearTimeout(timer);timer=setTimeout(()=>$('toast').hidden=true,3100)}
const icon=(id,to=false)=>{
 const [bg,fg,label]=colors[id].slice(to?3:0);
 const fig='<svg viewBox="0 0 20 30" aria-hidden="true"><path fill="#ff6749" d="M10 0H5a5 5 0 0 0 0 10h5z"/><path fill="#ff9588" d="M10 0h5a5 5 0 0 1 0 10h-5z"/><path d="M10 10H5a5 5 0 1 0 0 10h5Z" fill="#af70ff"/><circle cx="15" cy="15" r="5" fill="#20bbfa"/><path d="M10 20H5a5 5 0 1 0 5 5Z" fill="#25db98"/></svg>';
 const pen='<svg viewBox="0 0 32 32" stroke="white" stroke-width="1.7" stroke-linejoin="round" fill="none" aria-hidden="true"><path d="M6 10l10 4 10-4-10 18zM6 10l10-6 10 6M16 14v14M11 12l5-8 5 8"/></svg>';
 return '<span class="appicon" aria-hidden="true" style="--bg:'+bg+';--fg:'+fg+'">'+(id==='figma'?(to?pen:fig):label)+'</span>';
};
const pair=r=>icon(r.id)+'<span class="bridge" aria-hidden="true">/</span>'+icon(r.id,true);
function legend(list){return Object.keys(names).map(k=>{let n=list.filter(x=>x.status===k).length;return n?'<span class="'+k+'"><b aria-hidden="true">'+glyph[k]+'</b> '+n+' '+({ready:'documented',check:'to check',gap:n===1?'gap':'gaps'})[k]+'</span>':''}).join('')}
function parseStack(raw){
 const aliases={'wispr':'wisprflow','adobephotoshop':'photoshop','adobeillustrator':'illustrator','adobeacrobat':'acrobatpro','openai':'chatgpt','gemini':'googlegemini','chatgptplus':'chatgpt','claudepro':'claude','wisprflowpro':'wisprflow','granolabusiness':'granola','microsoftword':'word','microsoftexcel':'excel','microsoftpowerpoint':'powerpoint','zoomworkplace':'zoom','googledrive':'googledrive','hubspot':'hubspotsaleshub','salesforce':'salesforcesalescloud','monday':'mondaycom','msproject':'microsoftproject','otter':'otterai','mirostarter':'miro','slackpro':'slack'};
 const added=new Set(),missing=[];
 for(const item of raw.split(/[,\n]+/).map(s=>s.trim()).filter(Boolean)){
  const word=normalize(item),match=searchTable.find(x=>x.paid===(aliases[word]||word));
  if(match)added.add(match.r.id);else missing.push(item);
 }
 return {added:[...added],missing};
}
let topic='',order='featured',shown=24;
const catalogCategories=[...new Set(routes.map(r=>r.category))].sort((a,b)=>a.localeCompare(b));
const byTopic=(label='All categories')=>'<option value="">'+label+'</option>'+catalogCategories.map(c=>'<option>'+safe(c)+'</option>').join('');
const normalize=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'');
const initials=x=>(x.split(/[ .-]+/).map(w=>w[0]).join('').slice(0,2)||x[0]).toUpperCase();
const palette=['#9a422e','#273d61','#0b6254','#5e4282','#804333','#3b5665','#275794','#404753','#715016','#6b385e'];
const tint=x=>palette[[...x].reduce((t,l)=>t*17%997+l.charCodeAt(0),0)%palette.length];
const extraWords={fusion:'Autodesk Fusion 360 CAD',photoshop:'Adobe',acrobat:'Adobe OCR',illustrator:'Adobe',word:'Microsoft office 365',excel:'Microsoft office 365 .xlsm',powerpoint:'Microsoft office 365',maya:'Autodesk','after-effects':'Adobe','3ds-max':'Autodesk',wispr:'whisper voice dictation','google-gemini':'Gemini Advanced',chatgpt:'OpenAI GPT Plus',claude:'Anthropic Pro',zoom:'Zoom Workplace',figma:'Figma Professional',granola:'Granola AI meetings'};
const searchTable=routes.map(r=>{
 if(!colors[r.id])colors[r.id]=[tint(r.from),'white',initials(r.from),'#e2f1eb',tint(r.to),initials(r.to)];
 if(!notes[r.id])notes[r.id]='Test '+r.example+'.';
 return {r,paid:normalize(r.from),to:normalize(r.to),str:normalize([r.from,r.to,r.category,extraWords[r.id]||'',notes[r.id],guides[r.id].hosting,bills[billId(r.id,false)][0],...r.tasks.flatMap(t=>[t.name,t.note])].join(' '))};
});
function resultsFor(q='',category='',mode='All',sort='featured'){
 const words=q.toLowerCase().split(/\s+/).map(normalize).filter(Boolean),term=normalize(q);
 const score=x=>x.paid===term?0:x.paid.startsWith(term)?1:x.paid.includes(term)?2:x.to.startsWith(term)?3:x.to.includes(term)?4:5;
 const results=searchTable.filter(x=>(!category||x.r.category===category)&&(mode==='All'||guides[x.r.id].hosting===mode)&&words.every(w=>x.str.includes(w)));
 if(sort==='az')results.sort((a,b)=>a.r.from.localeCompare(b.r.from));
 else if(term)results.sort((a,b)=>score(a)-score(b));
 const exact=results.filter(x=>x.paid===term);
 return (exact.length?exact:results).map(x=>x.r);
}
function explore(){
 main.innerHTML=`<section class="hero"><div class="wrap"><h1>Can I switch to<br><em>open source?</em></h1><p>Explore open alternatives for ${routes.length} paid apps. See what might break and how much you could save each year.</p>
 <label class="search"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15L21 21"/></svg><input aria-label="Search apps or tasks" type="search" id="q" placeholder="Try Granola, Wispr Flow or Excel" autocomplete="off"><kbd>/</kbd></label>
 <div class="scanner"><a href="#savings" class="solid">Calculate savings</a><a class="link" href="#scan">Check a file</a><a class="link" href="#demo">Try a demo</a></div></div></section>
 <section class="wrap content"><div class="row"><h2 id="browse" aria-live="polite"></h2><div class="filters" aria-label="Explore apps">${['All','Local desktop','Self-hosted'].map(c=>'<button data-cat="'+c+'">'+c+'</button>').join('')}<select class="choice" id="topic" aria-label="Filter by category">${byTopic()}</select><select id="sort" class="choice" aria-label="Sort apps"><option value="featured">Best match</option><option value="az">A to Z</option></select></div></div><div id="results"></div><div class="center">Missing a tool? <button class="link" data-feedback>Suggest a workflow</button></div></section>`;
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
 $('results').innerHTML=list.length?`<div class="grid">${list.slice(0,shown).map(r=>`<a class="tile" href="#compare/${r.id}"><div class="cardhead">${pair(r)}<span class="cat">${guides[r.id].hosting}</span></div><h3>${safe(r.from)} <span>to</span> ${safe(r.to)}</h3><p>${safe(notes[r.id])}</p><div class="labels">${r.scope?'<span class="check">△ Check first</span><span class="type">'+safe(r.category)+'</span>':legend(r.tasks)}</div></a>`).join('')}</div>${list.length>shown?'<div class="center"><button id="more" class="light">Show '+Math.min(24,list.length-shown)+' more</button><p class="small space">'+shown+' of '+list.length+' apps</p></div>':''}`:'<div class="empty"><h3>No matching checks yet</h3><p>Try a broader search, or suggest your own test below.</p><button class="light" id="clear">Clear filters</button></div>';
 if($('more'))$('more').onclick=()=>{const idx=shown;shown+=24;draw();main.querySelectorAll('.tile')[idx]?.focus({preventScroll:true})};
}

const topbar='<div class="row"><a class="back" href="#home">Explore all apps</a><a class="link" href="#plan">View my plan</a></div>';
function card(t,opened=false,showApp=false){
 const {r,id,status,name,note,steps,source}=t,added=plan.has(id);
 return `<article class="task" id="case-${id}"><div class="row"><span class="tag ${status}">${glyph[status]} &nbsp;${names[status]}</span><button class="smallbtn ${added?'chosen':''}" data-save="${id}" aria-pressed="${added}">${added?'Remove from plan':'+ Add to plan'}</button></div>
 <h3>${showApp?safe(r.from)+' → '+safe(r.to)+' · ':''}${safe(name)}</h3><p>${safe(note)}</p>
 <details ${opened?'open':''}><summary>How to test</summary><ol>${steps.map(s=>'<li>'+safe(s)+'</li>').join('')}</ol><div class="actions"><a target="_blank" rel="noopener noreferrer" href="${source}">Read source</a><button class="link" data-share="#compare/${r.id}/${id}">Copy check link</button><button class="link" data-report="${id}">Report result</button>${outbound(issue(t),"Discuss publicly","link")}</div></details>
 ${showApp&&added?'<label class="checklist"><input type="checkbox" data-done="'+id+'" '+(done.has(id)?'checked':'')+'>Test completed</label>':''}</article>`;
}
function compare(r,id){
 main.innerHTML=`<div class="subpage">${topbar}<div class="intro"><div class="pair">${pair(r)}</div><h1>${r.from} to ${r.to}</h1><p class="muted">${notes[r.id]} Use a test copy before moving your work.</p><div class="tools"><button class="solid" data-add="${r.id}">${r.scope?'Add check to plan':'Add all '+r.tasks.length+' to plan'}</button><a href="${r.url}" class="light" rel="noopener noreferrer" target="_blank">Visit ${r.to}</a><a href="#savings/${r.id}" class="light">Estimate savings</a></div></div>
 ${why(r)}<div class="row"><h2>Workflow checks</h2><a href="#about" class="small">How we label results</a></div><p class="small space">${r.scope?'Proposed test · Use the project links above · Awaiting field tests':'Based on project documentation · Reviewed Dec 30, 2026 · Awaiting field tests'}</p>
 ${r.tasks.map((x,i)=>card(tasks.get(r.id+'-'+i),id?id===r.id+'-'+i:i===0)).join('')}
 <button class="link" data-note="${r.id}">Suggest another ${r.from} test</button></div>`;
}
function showPlan(shared){
 const keys=shared||[...plan],list=keys.map(k=>tasks.get(k));
 main.innerHTML=`<div class="subpage"><a class="back" href="#home">Explore all apps</a><div class="intro"><h1>${shared?'Shared test plan':'My test plan'}</h1><p class="muted">Choose the tasks you rely on. Test each one with a copy of your work. Progress stays in this browser.</p></div>
 ${!list.length?'<div class="empty"><h3>Build a test plan</h3><p>Choose your subscriptions to find open tools and build a plan, or check an Office file.</p><div class="tools" style="justify-content:center"><a href="#savings" class="solid">Select subscriptions</a><a href="#scan" class="light">Check a file</a></div></div>':`<section class="guide"><h3>${list.some(t=>t.status==='gap')?'Review the gaps before switching':list.some(t=>t.status==='check')?'Test these risks before switching':'Try these documented workflows'}</h3><div class="legend">${legend(list)}</div><div class="actions space">${shared?'<button class="solid" id="import">Save to my plan</button>':'<button class="solid" data-share="#plan/'+keys.join(',')+'">Copy plan link</button>'}<button class="light" id="export">Export checklist</button></div><p class="small space" id="progress">${shared?'Saving merges this selection with your existing plan.':keys.filter(k=>done.has(k)).length+' of '+keys.length+' complete · Shared links include task IDs only.'}</p></section>${list.map(t=>card(t,true,true)).join('')}`}</div>`;
 if(list.length){const guide=document.createElement('div');guide.className='tools';for(const r of new Set(list.map(t=>t.r)))guide.insertAdjacentHTML('beforeend','<a class="light" href="#compare/'+r.id+'">'+safe(r.from)+' guide</a>');if(list.length<16)main.querySelector('.guide').after(guide)}
 if($('import'))$('import').onclick=()=>{keys.forEach(k=>plan.add(k));sync();location.hash='plan'};
 if($('export'))$('export').onclick=()=>{const md=['# FossTrail test plan','Use test copies. These are suggested tests, including unverified trials. Check your own versions.',...list.map(t=>'## ['+(done.has(t.id)?'x':' ')+'] '+t.r.from+' to '+t.r.to+' • '+t.name+'\n\n'+names[t.status]+' — '+t.note+'\n\n'+t.steps.map((s,i)=>(i+1)+'. '+s).join('\n')+'\n\nSource • '+t.source)].join('\n\n');let a=document.createElement('a');a.download='FossTrail-plan.md';a.href=URL.createObjectURL(new Blob([md],{type:'text/markdown'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
}
function scanView(){
 main.innerHTML=`<div class="subpage">${topbar}<div class="intro"><h1>Check an Office file</h1><p class="muted">Find features worth testing before you move to LibreOffice. The file stays on your device. No macros run.</p></div>
 <div class="scanbox"><h3>Choose a test copy</h3><p>Word (.docx), Excel (.xlsx or .xlsm) or PowerPoint (.pptx) · Up to 12 MB</p><input type="file" id="file" aria-label="Choose an Office file" accept=".docx,.xlsx,.xlsm,.pptx"><p class="small">Drop a file here or <button class="link" id="sample">try a sample Word file</button></p><div aria-live="polite" id="findings"></div></div>
 <p class="small">This checks common document markers for revisions, tables, VBA projects, Boolean cells, slide masters and grouped shapes. It inspects up to 60 sheets or slides within a size limit. It cannot confirm visual fidelity or formula behavior.</p><div id="suggestions"></div></div>`;
 let token=0;
 async function read(file){
 const ticket=++token,place=$('findings');$('findings').textContent='Reading locally…';$('suggestions').innerHTML='';
 try{const info=await inspectOffice(file);if(ticket!==token||!place.isConnected)return;scan=info;
 const r=routes.find(x=>x.id===info.kind);
 $('findings').innerHTML=`<h3 class="space">${info.skipped?'Partial scan':info.facts.length?'Features to review':'No selected risk markers found'}</h3>${info.skipped?'<p>Some content exceeded scan limits. Check the remaining features manually.</p>':''}<ul>${info.facts.map(x=>'<li>'+safe(x)+'</li>').join('')}</ul><div class="actions"><button class="solid" id="addscan">Save ${info.keys.length} recommended checks</button><a href="#compare/${r.id}">All ${r.from} checks</a></div>`;
 $('suggestions').innerHTML=info.keys.map(k=>card(tasks.get(k))).join('');
 $('addscan').onclick=()=>{info.keys.forEach(k=>plan.add(k));sync();location.hash='plan'};
 }catch(e){if(ticket===token&&place.isConnected)$('findings').textContent=/^(Choose|Could not read)/.test(e.message)?e.message:'Unable to read this file. Try an unprotected copy or use a manual check.'}
 }
 const drop=main.querySelector('.scanbox');drop.ondragover=e=>{e.preventDefault();drop.classList.add('hover')};drop.ondragleave=()=>drop.classList.remove('hover');drop.ondrop=e=>{e.preventDefault();drop.classList.remove('hover');if(e.dataTransfer.files.length){$('file').value='';read(e.dataTransfer.files[0])}};
 if(location.hash==='#scan/example'){const out=$('findings');out.textContent='Checking sample…';fetch('two-totals.xlsx').then(r=>{if(!r.ok)throw Error();return r.blob()}).then(b=>{if(out.isConnected&&!token)read(new File([b],'two-totals.xlsx'))}).catch(()=>out.textContent='Sample unavailable. Try another file.')};
 $('file').onchange=e=>{if(e.target.files[0])read(e.target.files[0])};
 $('sample').onclick=async()=>{try{const response=await fetch('example.docx');if(!response.ok)throw Error();$('file').value='';await read(new File([await response.blob()],'example.docx'))}catch{$('findings').textContent='Sample unavailable. Try a local file instead.'}};
}
function about(){
 main.innerHTML=`<div class="subpage about">${topbar}<div class="intro"><h1>How FossTrail works</h1><p>Everyone should be able to try open tools, whatever their budget or credentials. We collect small tests so you can decide if a specific task will survive a switch.</p></div><h2>Read the evidence</h2><p>Of our ${tasks.size} checks, ${tasks.size-47} are proposed trials. Each names one task to attempt with an open project. A link to the project does not establish compatibility or a successful migration. Our first 47 checks summarize project documentation reviewed on December 30, 2026. Open “How to test” for the source. These are suggested tests awaiting hands-on reports.</p>
 <p><strong class="ready">Documented</strong> means the developer describes a way to do the task. Your setup may differ.</p><p><strong class="check">Check first</strong> means the result may change by file, setting or version.</p><p><strong class="gap">Known gap</strong> means the particular transfer method has a documented limitation. Other approaches may work.</p>
 <h2>Help improve a check</h2><p>Anyone can report an outcome. Send the steps, software versions and what you observed. We review the evidence and aim to reproduce conflicting results before changing a label. Never send original files or private information.</p><button class="solid" data-feedback>Give feedback</button>
 <h2>Privacy and reuse</h2><p>Office files are inspected in browser memory. Your saved check IDs and progress use local storage. A shared link contains only the selected check IDs. We use no ad trackers or analytics cookies.</p><p>Netlify hosts this site, processes web requests and stores feedback for review. The form sends the information you enter plus the selected check and beta version. Reports stay private. We may summarize technical findings without personal details. Use the feedback form to request a correction or removal.</p>
 <p>FossTrail’s original code and test catalog are available under the <a href="LICENSE.txt">MIT license</a>. App names and marks belong to their owners. FossTrail is independent of the projects it covers. Third-party documentation is linked under its own terms.</p>
 <div class="tools"><a href="fosstrail-source.zip" download class="light">Download source</a><a class="light" href="checks.json" download>Download tests</a></div></div>`;
}
function render(){
 const [page,arg,id]=location.hash.slice(1).split('/'),r=routes.find(x=>x.id===arg);
 $('explore').classList.toggle('active',!page||page==='home');$('about')?.classList.toggle('active',page==='about');$('plan').classList.toggle('active',page==='plan');
 if(box.open)box.close();
 let title='Can I switch to open source?';
 $('community').classList.toggle('active',page==='community');$('budgetlink').classList.toggle('active',page==='savings');if(page==='community'){community();title='Community'}else if(page==='savings'){planner(arg);title='Savings calculator'}else if(page==='demo'){demo();title='Try the formula demo'}else if(page==='plan'){showPlan(arg?valid(arg.split(',')):null);title='Test plan'}
 else if(page==='about'){about();title='How it works'}
 else if(page==='scan'){scanView();title='Check an Office file'}
 else if(page==='compare'&&r){compare(r,id);title=r.from+' to '+r.to}
 else explore();
 document.title='FossTrail · '+title;
 main.focus({preventScroll:true});window.scrollTo(0,0);
 if(id&&tasks.has(id))$('case-'+id)?.scrollIntoView();
}
function kindChanged(){
 const show=$('kind').value==='Test result';$('outcomes').hidden=!show;
 for(let x of $('outcomes').querySelectorAll('input,select')){x.required=show;x.disabled=!show}
 $('messageLabel').textContent=show?'What did you expect and what happened?':'What should we add or change?';
}
function feedback(id='',app=''){
 const t=tasks.get(id),r=routes.find(x=>x.id===app);form.reset();form.hidden=false;$('result').replaceChildren();$('error').textContent='';
 $('boxTitle').textContent=t?'Report a result':'Give feedback';$('check').value=t?t.id+' · '+t.r.from+' · '+t.name:r?r.from:'General';
 $('context').textContent=t||r?$('check').value:'';$('kind').value=t?'Test result':'Suggest a workflow';kindChanged();box.showModal();
}
$('kind').onchange=kindChanged;$('close').onclick=()=>box.close();
form.onsubmit=async e=>{
 e.preventDefault();if(form.elements.message.value.trim().length<8){$('error').textContent='Please describe the issue in a few words.';return}
 $('send').disabled=true;$('error').textContent='';
 try{if(!/^https?:$/.test(location.protocol))throw Error();const res=await fetch('/thanks.html',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(form)).toString()});
 if(!res.ok)throw Error();form.hidden=true;$('boxTitle').textContent='Thanks for helping';$('result').innerHTML='<p>Feedback received. Your report will help us review this beta.</p><button class="solid" id="ok">Done</button>';$('ok').onclick=()=>box.close()}
 catch{$('error').textContent='We couldn’t send your report. Keep a copy and retry on the live site.'}
 finally{$('send').disabled=false}
};
async function share(hash){
 const text=location.href.split('#')[0]+hash;
 try{await navigator.clipboard.writeText(text);notify('Link copied')}catch{
 form.hidden=true;$('boxTitle').textContent='Copy link';$('result').innerHTML='<p>Copy this link to share the checks.</p><input id="linktext" readonly aria-label="Share link">';$('linktext').value=text;box.showModal();$('linktext').select()}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');if(!b)return;const d=b.dataset;
 if(b.getAttribute('href')==='#home'){query='';filter='All';topic='';order='featured';shown=24;if(location.hash==='#home')render()}
 if('cat'in d){filter=d.cat;shown=24;draw()}
 if(b.id==='clear'){query='';filter='All';topic='';shown=24;$('topic').value=$('q').value='';draw()}
 if('feedback'in d||d.report||d.note)feedback(d.report,d.note);
 if(d.share)share(d.share);
 if(d.add){routes.find(r=>r.id===d.add).tasks.forEach((_,i)=>plan.add(d.add+'-'+i));sync();location.hash='plan'}
 if(d.save){
   const k=d.save;if(plan.has(k)){plan.delete(k);done.delete(k)}else plan.add(k);sync();
   if(location.hash.startsWith('#plan')){showPlan(location.hash.split('/')[1]?valid(location.hash.split('/')[1].split(',')):null)}
   else{b.textContent=plan.has(k)?'Remove from plan':'+ Add to plan';b.setAttribute('aria-pressed',String(plan.has(k)));b.classList.toggle('chosen',plan.has(k))}
   notify(plan.has(k)?'Added to my plan':'Removed from my plan');
 }
});
document.addEventListener('change',e=>{const key=e.target.dataset.done;if(!key)return;e.target.checked?done.add(key):done.delete(key);sync();if(location.hash==='#plan')$('progress').textContent=[...plan].filter(k=>done.has(k)).length+' of '+plan.size+' complete · Shared links include task IDs only.'});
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
 main.innerHTML=`<div class="subpage"><a class="back" href="#home">Explore apps</a><section class="intro"><h1>Help open more software.</h1><p class="muted">Our goal is a community-maintained map of what people can do with open tools. Anyone can document a missing capability, test a replacement, or help build one. No credentials required.</p><div class="tools">${outbound(issue(),'Propose a switch','solid')}${outbound(repo+'/issues','Public discussions','light')}${outbound(repo+'/blob/main/CONTRIBUTING.md','Review rules','light')}</div></section>
 <section class="guide"><h3>Help test Meetily’s free edition</h3><p class="space">Does it label different speakers on your machine? Try a short fictional call with consent. Share your version and outcome without uploading audio.</p><div class="tools">${outbound(repo+'/issues/1','Join the first test','solid')}<a class="light" href="#compare/granola/granola-2">View instructions</a></div></section><section class="guide space"><h3>How a gap gets closed</h3><p class="space">Describe the task and link its source. A second person repeats the test. If it fails, connect the report to the project that can fix it. When a release resolves it, retest and publish the result.</p><p class="small space">FossTrail is founder-maintained during beta. Proposals and code reviews are public. Contributors can request reviewer roles. Our goal is shared governance as participation grows.</p></section>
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
const picked=new Set(),prices=JSON.parse(JSON.stringify(bills));
let bundled=false,running='0',oneTime='0';
const usd=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD'});
function planner(arg){
 if(routes.some(r=>r.id===arg))picked.add(arg);
 main.innerHTML=`<div class="subpage wide"><a class="back" href="#home">Explore apps</a><div class="intro"><h1>What could you save?</h1><p class="muted">Choose the bills you could drop. Edit the US examples or enter your own price. Leave out past one-time purchases. Prices stay in this tab.</p></div>
 <div class="calcgrid"><aside class="summary"><div class="trailmeta" id="annualLabel">Potential annual savings</div><strong id="annual" aria-live="polite">$0</strong><div class="row"><span>Current bills per year</span><b id="gross">$0</b></div><div class="row"><span>First year after setup</span><b id="first">$0</b></div>
 <p class="small" id="num"></p><button id="missingprice" hidden>Enter missing price ↓</button><label>New monthly costs ($)<input id="running" type="number" min="0" max="1000000" step="0.01" inputmode="decimal" value="${running}"></label><label>One-time setup cost ($)<input id="setup" type="number" min="0" max="1000000" step="0.01" inputmode="decimal" value="${oneTime}"></label>
 <p class="small">Include storage, servers, hardware, paid services and exit fees. Negative totals mean switching costs more.</p>
 <button class="solid" id="take" disabled>Build my plan</button><button class="light" id="csv" disabled>Export savings CSV</button></aside>
 <section class="choices"><div class="row"><h2>Your subscriptions</h2><div class="actions"><button class="link" id="allapps">Select all</button><button class="link" id="clearapps">Reset</button></div></div>
 <div class="picktools"><input type="search" id="findbill" aria-label="Search subscriptions" placeholder="Search ${routes.length} apps" autocomplete="off"><select class="choice" id="billcategory" aria-label="Subscription category">${byTopic()}</select></div><details class="pasteapps"><summary>Paste a list of apps</summary><label for="stack">Names only, separated by commas or line breaks. Keep billing details private.</label><textarea id="stack" rows="3" maxlength="12000" placeholder="Granola, Wispr Flow, ChatGPT, Slack"></textarea><button id="addstack" class="light">Add matching apps</button><p class="small" id="stackresult" role="status"></p></details><div class="row selectionbar"><p id="countb" class="small"></p><button class="link" id="showpicked">Selected only</button></div>
 <div class="picks" tabindex="0" aria-label="Choose apps">${routes.map(r=>`<label><input type="checkbox" value="${r.id}" ${picked.has(r.id)?'checked':''}>${icon(r.id)}<span>${r.from}</span></label>`).join('')}</div>
 <div class="bundles"><label class="checklist"><input type="checkbox" id="bundle" ${bundled?'checked':''}>I pay for one Creative Cloud Pro bundle</label>
 <p class="small">Word, Excel and PowerPoint count as one Microsoft 365 bill. Select the Adobe bundle for included Creative Cloud apps. For any other shared plan, enter its price once and set the other entries to $0. Count only bills you could cancel in full.</p></div>
 <div id="inputs"></div><div id="shortlist"></div></section></div></div>`;
 const moneyFields=()=>[...main.querySelectorAll('input[type=number]')];
 function totals(){
   const ids=[...picked],sum=annualTotals(ids,bundled,prices,running,oneTime);
   const ok=moneyFields().every(x=>(x.dataset.price||x.value!=='')&&x.validity.valid);
   const missing=sum.missing.length;
   const usable=ok&&(!missing||missing<sum.distinct.length);
   const partial=missing>0?' (partial)':'';
   $('annual').textContent=usable?usd(sum.annual):'—';$('gross').textContent=usable?usd(sum.gross):'—';$('first').textContent=usable?usd(sum.first):'—';
   $('annualLabel').textContent='Potential annual savings'+partial;
   $('num').textContent=ok?(missing?missing+' missing price'+(missing===1?'':'s')+'. Only priced bills count.':ids.length+' selected · '+sum.distinct.length+(sum.distinct.length===1?' bill. Before taxes.':' bills. Before taxes.')):'Enter a valid nonnegative price for every cost.';
   $('missingprice').hidden=!missing;
   $('missingprice').onclick=()=>{const el=$('p-'+sum.missing[0]);if(el){el.scrollIntoView({block:'center'});el.focus({preventScroll:true})}};
   $('take').disabled=!ids.length;$('csv').disabled=!ok||!ids.length||!!missing;
   $('csv').onclick=()=>{const data=[['Subscription','Price USD','Period','Annual USD'],...sum.distinct.map(k=>{const [label,price,period]=prices[k];return [label,price,period,(price*(period==='month'?12:1)).toFixed(2)]}),['New ongoing costs',running,'month',(running*12).toFixed(2)],['One-time setup',oneTime,'once',''],['Recurring savings','','',sum.annual.toFixed(2)],['First-year savings','','',sum.first.toFixed(2)]];
   const a=document.createElement('a');a.download='FossTrail-savings.csv';a.href=URL.createObjectURL(new Blob([data.map(row=>row.map(val=>JSON.stringify(String(val)).replaceAll(String.fromCharCode(92,34),String.fromCharCode(34,34))).join(',')).join('\r\n')],{type:'text/csv'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1200)};
 }
 function list(){
   const sel=routes.filter(r=>picked.has(r.id)),ids=[...new Set(sel.map(r=>billId(r.id,bundled)))];
   $('inputs').innerHTML=sel.length?`<h2>Check your prices</h2><p class="small">Blank prices need your bill. Examples use one US seat or plan, checked Dec 30, 2026. Enter your total for all seats, before tax. Select the billing period that matches it.</p>`+ids.map(k=>{
    const [label,price,period,url]=prices[k];return `<div class="bill"><label for="p-${k}">${safe(label)}<small>${outbound(url,bills[k][1]===''?'Vendor site':'Pricing source')} · <button type="button" class="link dropbill" data-dropbill="${k}">Remove</button></small></label><input id="p-${k}" placeholder="USD" data-price="${k}" type="number" step="0.01" min="0" max="1000000" inputmode="decimal" value="${price}"><select aria-label="${safe(label)} billing" data-period="${k}"><option value="month" ${period==='month'?'selected':''}>Monthly</option><option value="year" ${period==='year'?'selected':''}>Yearly</option></select></div>`
   }).join(''):'';
   $('shortlist').innerHTML=sel.length?'<h2>Your alternatives</h2>'+sel.map(r=>`<article class="task"><div class="trailmeta">${safe(guides[r.id].hosting)}</div><h3>${r.from} to ${r.to}</h3><p>${safe(guides[r.id].gain)}</p><p class="warning">${safe(guides[r.id].keep)}</p><div class="tools"><a class="light" href="#compare/${r.id}">Switch guide</a>${outbound(guides[r.id].install,(r.scope?'Project guide · ':'Get ')+r.to,'link')}</div></article>`).join(''):'';
   $('take').onclick=()=>{sel.forEach(r=>r.tasks.forEach((_,i)=>plan.add(r.id+'-'+i)));sync();location.hash='plan'};totals();
 }
 let selectedOnly=false,matches=[];
 const pickList=main.querySelector('.picks');
 const labels=new Map([...pickList.querySelectorAll('input')].map(x=>[x.value,x.parentElement]));
 function refresh(reset=true){
  const q=$('findbill').value,cat=$('billcategory').value;
  matches=resultsFor(q,cat).filter(r=>!selectedOnly||picked.has(r.id));
  const frag=document.createDocumentFragment();
  for(const r of matches){const l=labels.get(r.id);l.firstElementChild.checked=picked.has(r.id);frag.append(l)}
  if(!matches.length){let p=document.createElement('p');p.className='small';p.textContent=selectedOnly?'No selected apps match. Show all to add more.':'Try a different search or category.';frag.append(p)}
  const y=pickList.scrollTop;pickList.replaceChildren(frag);pickList.scrollTop=reset?0:y;
  $('showpicked').textContent=selectedOnly?'Show all apps':'Selected only';
  $('showpicked').setAttribute('aria-pressed',String(selectedOnly));
  $('allapps').textContent=cat||q.trim()?'Select matches':'Select all';
  $('allapps').disabled=!matches.length||selectedOnly;
  $('countb').textContent=matches.length+' shown · '+picked.size+' selected';
 }
 $('addstack').onclick=()=>{
 const raw=$('stack').value;const {added,missing}=parseStack(raw);const start=picked.size;
 added.forEach(id=>picked.add(id));$('findbill').value=$('billcategory').value='';
 selectedOnly=!!picked.size;refresh();list();
 $('stackresult').textContent=added.length+' matched · '+(picked.size-start)+' added.'+(missing.length?' Review these names — '+missing.slice(0,10).join(', ')+(missing.length>10?' and '+(missing.length-10)+' more.':''):'');
 };
 $('findbill').oninput=()=>refresh();$('billcategory').onchange=()=>refresh();
 $('showpicked').onclick=()=>{selectedOnly=!selectedOnly;$('findbill').value=$('billcategory').value='';refresh()};
 $('allapps').onclick=()=>{matches.forEach(r=>picked.add(r.id));refresh(false);list()};
 $('inputs').onclick=e=>{const k=e.target.dataset.dropbill;if(!k)return;
 for(const id of [...picked])if(billId(id,bundled)===k)picked.delete(id);refresh(false);list()};
 $('clearapps').onclick=()=>{picked.clear();bundled=false;running=oneTime='0';Object.assign(prices,JSON.parse(JSON.stringify(bills)));planner()};
 $('bundle').onchange=e=>{bundled=e.target.checked;list()};
 pickList.onchange=e=>{const x=e.target;x.checked?picked.add(x.value):picked.delete(x.value);
 if(selectedOnly)refresh(false);else $('countb').textContent=matches.length+' shown · '+picked.size+' selected';
 list()};refresh();
 $('inputs').oninput=e=>{const el=e.target;if(el.dataset.price)prices[el.dataset.price][1]=el.value;if(el.dataset.period){
 const k=el.dataset.period,old=prices[k][2];prices[k][2]=el.value;
 if(old!==el.value&&prices[k][1]!==''){prices[k][1]=(Number(prices[k][1])*(el.value==='year'?12:1/12)).toFixed(2);$('p-'+k).value=prices[k][1];notify('Converted the price. Check it against your bill.')}
 }totals()};
 $('running').oninput=e=>{running=e.target.value;totals()};$('setup').oninput=e=>{oneTime=e.target.value;totals()};list();
}

window.addEventListener('hashchange',render);sync();render();
