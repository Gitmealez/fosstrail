'use strict';
// Every report is reviewed in the public repository. No private feedback or visitor data enters the feed.
const outcomes=['Worked','Needed changes','Blocked'];
const platforms=['macOS','Windows','Linux'];
const dateKey=d=>new Date(d).toISOString().slice(0,10);
// The form uses the visitor’s calendar day. The shared evidence window uses UTC.
const localDay=(d=new Date())=>dateKey(d.getTime()-d.getTimezoneOffset()*60000);
const validDate=s=>typeof s==='string'&&/^\d{4}-\d\d-\d\d$/.test(s)&&Number.isFinite(Date.parse(s))&&dateKey(s)===s;
const versionOK=v=>typeof v==='string'&&/^[a-z0-9][a-z0-9._+ -]{0,31}$/i.test(v)&&/\d/.test(v)&&v===v.trim();
function reviewFeed(data,checks,now=Date.now()){
 if(!data||data.schema!==1||!Array.isArray(data.reports)||data.reports.length>5000)throw Error('Unrecognized report feed');
 const byCheck=new Map(),seen=new Set(),cutoff=dateKey(now-180*86400000);
 for(const x of data.reports){
  if(!x||!checks.has(x.check)||x.revision!==(checks.get(x.check).revision||1)||
     !Number.isSafeInteger(x.issue)||x.issue<=0||seen.has(x.issue)||
     typeof x.tester!=='string'||!/^[a-z0-9][a-z0-9-]{0,38}$/i.test(x.tester)||
     !platforms.includes(x.os)||!versionOK(x.version)||!outcomes.includes(x.outcome)||
     !validDate(x.date)||x.date>dateKey(now+86400000))throw Error('Check report metadata, revision or duplicate issue');
  seen.add(x.issue);
  if(!byCheck.has(x.check))byCheck.set(x.check,[]);
  byCheck.get(x.check).push(x);
 }
 const index=new Map();
 for(const [id,items] of byCheck){
  const ordered=items.sort((a,b)=>b.date.localeCompare(a.date)||b.issue-a.issue);
  const fresh=ordered.filter(x=>x.date>=cutoff);
  const groups=new Map();
  for(const x of fresh){
   const group=x.os+' · '+x.version;
   if(!groups.has(group))groups.set(group,new Map());
   const people=groups.get(group);
   if(!people.has(x.tester.toLowerCase()))people.set(x.tester.toLowerCase(),x.outcome);
  }
  let matched='',blocked=false,mixed=false;
  for(const [scope,people] of groups){
   const scores=new Set(people.values());
   if(scores.size>1)mixed=true;
   if(scores.size===1&&people.size>=2){
    if(scores.has('Worked')&&!matched)matched=scope;
    if(scores.has('Blocked'))blocked=true;
   }
  }
  const conflict=mixed||new Set([...groups.values()].flatMap(people=>[...people.values()])).size>1;
  const state=!fresh.length?'expired':conflict?'mixed':blocked?'blocked':matched?'verified':'pending';
  index.set(id,{state,scope:state==='verified'?matched:'',items:ordered});
 }
 return index;
}
const proofCopy={
 verified:['✓ Community verified','ready'],pending:['Needs a second test','check'],mixed:['Mixed results','check'],
 blocked:['Blocker reproduced','gap'],expired:['Needs a fresh test','check'],new:['Awaiting first report','muted'],offline:['Reports unavailable','muted'],loading:['Checking reports…','muted']
};
let fieldIndex=new Map(),feedState='loading';
const evidenceFor=id=>fieldIndex.get(id)||{state:feedState==='received'||feedState==='snapshot'?'new':feedState,items:[],scope:''};
const verifiedFor=r=>r.tasks.filter((t,i)=>evidenceFor(r.id+'-'+i).state==='verified').length;
function proofLabel(id){
 const e=evidenceFor(id),[name,cls]=proofCopy[e.state];
 return '<span class="proofLabel '+cls+'">'+name+(e.scope?' · '+safe(e.scope):'')+'</span>';
}
function proofDetails(t){
 const e=evidenceFor(t.id);
 const items=e.items.map(x=>'<li><a target="_blank" rel="noopener noreferrer" href="'+repo+'/issues/'+x.issue+'">#'+x.issue+' · '+safe(x.tester)+'</a> · '+safe(x.os)+' · '+safe(x.version)+' · '+x.outcome+' · '+x.date+'</li>').join('');
 return `<div class="proofTop">${proofLabel(t.id)}<a class="link" href="#report/${t.id}">Share a test →</a></div>
 ${items?'<details><summary>Reviewed evidence ('+e.items.length+')</summary><ul>'+items+'</ul></details>':''}`;
}
function proofTile(r){
 const n=verifiedFor(r);
 return n?'<span class="ready">✓ '+n+' of '+r.tasks.length+' verified</span>':legend(r.tasks);
}
function refreshProof(){
 document.querySelectorAll('[data-proof]').forEach(el=>{el.innerHTML=proofDetails(tasks.get(el.dataset.proof))});
 document.querySelectorAll('[data-summary]').forEach(el=>{el.innerHTML=proofTile(routes.find(x=>x.id===el.dataset.summary))});
 if($('testList'))drawTests();
 if($('q')&&filter!=='All')draw();
}
async function readReviews(){
 if(typeof fetch!=='function')return;
 for(const file of ['reviewed.json','reports.json']){
  try{
   const res=await fetch(file,{credentials:'omit',referrerPolicy:'no-referrer',cache:'no-cache',signal:AbortSignal.timeout(6000)});
   if(!res.ok)continue;
   const value=await res.text();if(value.length>1800000)continue;
   fieldIndex=reviewFeed(JSON.parse(value),tasks);
   feedState=file==='reviewed.json'?'received':'snapshot';break;
  }catch{}
 }
 if(feedState==='loading')feedState='offline';
 refreshProof();
}
function reportPage(t){
 const r=t.r,back='#compare/'+r.id+'/'+t.id;
 main.innerHTML=`<div class="subpage reportPage"><a class="back" href="${back}">← Back to ${safe(r.to)}</a>
 <div class="intro"><div class="trailmeta">${safe(r.from)} → ${safe(r.to)}</div><h1>${safe(t.name)}</h1>
 <p class="muted">Repeat these steps with sample data. Record what actually happened, including any workarounds.</p></div>
 <section class="guide"><h2>Run the check</h2><ol>${t.steps.map(step=>'<li>'+safe(step)+'</li>').join('')}</ol>
 <div class="actions"><a href="#install/${r.id}">Install guide</a>${outbound(t.source,'Project reference')}</div></section>
 <form class="guide reportForm" id="publicReport"><h2>Share a public result</h2><p>Your draft stays on this page until you open GitHub. GitHub receives the draft in the URL, which may also appear in browser history. Only use fictional data. Review the issue there before posting.</p>
 <div class="formGrid">
 <label>Result<select required name="outcome"><option value="">Choose a result</option>${outcomes.map(s=>'<option>'+s+'</option>').join('')}</select></label>
 <label>Operating system<select required name="os"><option value="">Select a platform</option>${platforms.map(s=>'<option>'+s+'</option>').join('')}</select></label>
 <label>${safe(r.to)} version<input required name="version" maxlength="32" placeholder="Exact version from About"></label>
 <label>Test date<input type="date" required name="date" max="${localDay()}" value="${localDay()}"></label>
 </div><label>Setup and steps<input required maxlength="130" name="steps" placeholder="OS version, source app version, sample and any changes"></label>
 <label>Expected result<input name="expected" required maxlength="120" placeholder="What should the sample do?"></label>
 <label>Observed result<textarea required name="observed" maxlength="230" rows="3" placeholder="What worked or failed? Include any workaround."></textarea></label>
 <label class="checklist"><input type="checkbox" name="agree" required>I ran this test myself and removed private details.</label>
 <p role="alert" id="draftError" class="gap"></p><button class="solid">Preview report</button>
 <div id="draft" hidden></div></form>
 <div class="tools"><span class="muted">Prefer a private report?</span><button class="link" data-report="${t.id}">Report privately</button></div>
 <p class="small space">Two independent, reviewed public reports must agree on the same check, OS and replacement version to earn verification. Private messages and votes do not count.</p></div>`;
 const form=$('publicReport'),out=$('draft');
 form.oninput=()=>{out.hidden=true;out.replaceChildren();$('draftError').textContent=''};
 form.onsubmit=event=>{
  event.preventDefault();const fields=Object.fromEntries(new FormData(form));
  for(const k in fields)fields[k]=fields[k].trim();
  if(!versionOK(fields.version)||!validDate(fields.date)||fields.date>localDay()||!platforms.includes(fields.os)||!outcomes.includes(fields.outcome)){
   $('draftError').textContent='Enter a valid date and exact app version, such as 2.1.0.';return
  }
  if(['steps','expected','observed'].some(k=>fields[k].length<5)){$('draftError').textContent='Please give enough detail to repeat the test.';return}
  const draft=issueDraft(t,fields);
  out.innerHTML='<h3>Review your draft</h3><pre>'+safe(draft.body)+'</pre>'+outbound(draft.url,'Open draft on GitHub ↗','solid')+'<p class="small space">You’ll need a GitHub account to post. A maintainer reviews your report before it appears on FossTrail.</p>';
  out.hidden=false;out.scrollIntoView({block:'nearest'});
 };
}
function issueDraft(t,d){
 const title='[Test '+t.id+'] '+t.r.to+' · '+d.outcome;
 const body=['https://fosstrail.netlify.app/#compare/'+t.r.id+'/'+t.id,'Check '+t.id+' · revision '+(t.revision||1),t.name,'','Result: '+d.outcome,'Platform: '+d.os,'Replacement version: '+d.version,'Tested: '+d.date,'','Steps: '+d.steps,'Expected: '+d.expected,'Observed: '+d.observed,'','I ran this check independently with sample data.'].join('\n');
 return {body,url:repo+'/issues/new?title='+encodeURIComponent(title)+'&body='+encodeURIComponent(body)};
}
let testMode='All',testQuery='';
function drawTests(){
 const set=[...tasks.values()],count=[...fieldIndex.values()].filter(e=>e.state==='verified').length;
 $('feedLine').textContent=feedState==='loading'?'Loading reviewed results…':feedState==='offline'?'Reports unavailable. You can still run a test.':(feedState==='snapshot'?'Saved release snapshot · ':'')+count+' of '+set.length+' checks verified · '+[...fieldIndex.values()].reduce((s,x)=>s+x.items.length,0)+' reviewed reports';
 const matches=set.filter(t=>{
  const state=evidenceFor(t.id).state;
  return (testMode==='All'||(testMode==='Verified'?state==='verified':state!=='verified'))&&normalize([t.r.from,t.r.to,t.name].join(' ')).includes(normalize(testQuery));
 }).sort((a,b)=>Number(evidenceFor(b.id).state==='pending')-Number(evidenceFor(a.id).state==='pending'));
 $('testList').innerHTML=matches.length?matches.map(t=>`<article class="reviewRow"><div><p class="small">${safe(t.r.from)} → ${safe(t.r.to)}</p><h3><a href="#compare/${t.r.id}/${t.id}">${safe(t.name)}</a></h3>${proofLabel(t.id)}</div><a class="light" href="#report/${t.id}" aria-label="Test ${safe(t.name)} in ${safe(t.r.to)}">Test this →</a></article>`).join(''):'<p class="empty">'+(testMode==='Verified'?'No matching verified checks yet. Two independent results must agree.':'No checks match this search.')+' <button class="link" data-reset-tests>Show all checks</button></p>';
 main.querySelectorAll('[data-test-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.testMode===testMode)));
}
function testBoard(){
 return `<section id="reviewBoard"><h2>Community checks</h2><p class="muted space">Two independent testers must report success on the same task, operating system and replacement version. Maintainers review the public evidence. Conflicts pause verification and results expire after 180 days.</p>
 <p id="feedLine" role="status"></p><div class="filters"><input id="searchTests" type="search" placeholder="Search apps or checks" aria-label="Search community checks" value="${safe(testQuery)}">
 ${['All','Needs testing','Verified'].map(s=>'<button data-test-mode="'+s+'">'+s+'</button>').join('')}</div>
 <div id="testList"></div><div class="actions">${outbound(repo+'/blob/main/reports.json','Reviewed data')}${outbound(repo+'/blob/main/CONTRIBUTING.md','Verification rules')}</div></section>`;
}
function commandFor(g,os){
 const {brew,win,flat}=g.packages;
 if(os==='macOS'&&brew)return ['Homebrew','brew install --cask '+brew,'https://formulae.brew.sh/cask/'+brew];
 if(os==='Windows'&&win)return ['WinGet','winget install --exact --id '+win+' --source winget','https://winstall.app/apps/'+win];
 if(os==='Linux'&&flat)return ['Flatpak','flatpak install flathub '+flat,'https://flathub.org/apps/'+flat];
 return null;
}
const brandOS=()=>/Win/i.test(navigator.platform)?'Windows':/Mac/i.test(navigator.platform)?'macOS':/Linux/i.test(navigator.platform)?'Linux':'macOS';
let preferredOS=brandOS();
const installLink=(r,text='Install guide',cls='link')=>'<a class="'+cls+'" href="#install/'+r.id+'" aria-label="Install guide for '+safe(r.to)+'">'+text+'</a>';
function installPage(r){
 if(!r){
  main.innerHTML=`<div class="subpage">${topbar}<div class="intro"><h1>Install guides</h1><p class="muted">Choose your switch. Each guide includes a free desktop download, setup steps and a quick test.</p></div>
  ${routes.map(x=>'<div class="reviewRow"><strong>'+safe(x.from)+' → '+safe(x.to)+'</strong>'+installLink(x,'Open guide →')+'</div>').join('')}</div>`;return
 }
 const g=guides[r.id],first=tasks.get(r.id+'-0');
 main.innerHTML=`<div class="subpage setup"><div class="row"><a class="back" href="#compare/${r.id}">← ${safe(r.from)} switch guide</a><a class="link" href="#install">All install guides</a></div>
 <div class="intro"><div class="pair">${pair(r)}</div><h1>Install ${safe(r.to)}</h1><p class="muted">${safe(g.gain)}</p></div>
 <section class="guide"><div class="row"><h2>Choose your computer</h2><div class="filters">${platforms.map(x=>'<button data-system="'+x+'">'+x+'</button>').join('')}</div></div>
 <p class="setupNeed">${safe(g.start[0])}</p><div id="installOptions"></div></section>
 <section class="guide space"><h2>First run</h2><ol><li>${safe(g.start[1])}</li><li>${safe(g.start[2])}</li></ol><p class="warning">${safe(g.keep)}</p><div class="tools"><a class="solid" href="#compare/${r.id}/${first.id}">${safe(first.name)} →</a><a class="link" href="#report/${first.id}">Share a result</a></div></section>
 <div class="tools"><button class="link" data-share="#install/${r.id}">Copy guide link</button>${outbound(g.repo,'View source')}<button class="link" data-note="${r.id}">Report a setup issue</button></div></div>`;
 installOptions(r);
}
function installOptions(r){
 const g=guides[r.id],os=preferredOS,cmd=commandFor(g,os);
 main.querySelectorAll('[data-system]').forEach(x=>{x.setAttribute('aria-pressed',String(x.dataset.system===os));x.onclick=()=>{preferredOS=x.dataset.system;installOptions(r)}});
 const hint={macOS:'Choose the Mac build for your chip. Open the disk image or package and follow the publisher’s directions.',Windows:'Choose the Windows installer for your system type. Check the publisher before you approve the installation.',Linux:'Use the project’s Linux instructions for your distribution and processor. Review any dependencies before continuing.'};
 $('installOptions').innerHTML=`<div class="installPath"><div><strong>${os} · Project download</strong><p class="small">${hint[os]}</p></div>
 ${outbound(g.install,'Get '+(officeApps.includes(r.id)?'LibreOffice':r.to)+' ↗','solid')}</div>
 ${cmd?'<details class="commandBlock"><summary>Use '+cmd[0]+' instead</summary><p class="small">Only if you already use '+cmd[0]+'. Review the package and publisher, then paste this command in your terminal. Copying runs nothing.</p><div class="copyRow"><code id="pkgText">'+safe(cmd[1])+'</code><button class="light" id="copyPackage">Copy command</button></div>'+outbound(cmd[2],os==='Windows'?'Package reference on winstall':'Check package listing')+'</details>':''}`;
 if(cmd)$('copyPackage').onclick=async e=>{
  const btn=e.currentTarget;
  try{await navigator.clipboard.writeText(cmd[1]);btn.textContent='Copied ✓';notify('Command copied. Review before running.')}
  catch{const range=document.createRange();range.selectNodeContents($('pkgText'));const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);notify('Command selected. Use Copy.')}
 };
}
