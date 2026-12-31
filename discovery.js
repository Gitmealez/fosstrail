'use strict';
// Only inspect item names. No file reads, shortcut resolution, uploads or saved handles.
const appSuffix=/\.(?:app|lnk|desktop|exe|appimage)$/i;
const folderLimit=1600;
const vendorFolder=/^(?:Adobe|Microsoft|JetBrains|ABBYY|CELSYS|Bandicam)(?:[ ._-]|$)/i;
const appToken=name=>name.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
const appLookup=new Map(routes.map(r=>[appToken(r.from),r.id]));
const knownNames={
  "granolaai": "granola",
  "wisprflowdesktop": "wispr",
  "comgetpostmanpostman": "postman",
  "postmandesktop": "postman",
  "microsoftword": "word",
  "microsoftexcel": "excel",
  "microsoftpowerpoint": "powerpoint",
  "powerpnt": "powerpoint",
  "winword": "word",
  "adobephotoshop": "photoshop",
  "adobeillustrator": "illustrator",
  "adobeaudition": "adobe-audition",
  "adobepremiere": "adobe-premiere-pro",
  "premierepro": "adobe-premiere-pro",
  "adobelightroomclassic": "adobe-lightroom",
  "adobelightroomcc": "adobe-lightroom",
  "lightroom": "adobe-lightroom",
  "jetbrainsdatagrip": "datagrip",
  "clipstudiopaintex": "clip-studio-paint",
  "clipstudiopaintpro": "clip-studio-paint",
  "evernotedesktop": "evernote",
  "abbyyfinereader": "abbyy-finereader-pdf",
  "bdcam": "bandicam"
};
function installedMatch(value,manual=false){
 if(typeof value!=='string'||value.length>1000)return null;
 let name=value.trim().replace(/^["']|["']$/g,'').split(/[\\/]/).pop().trim();
 if(!name||name.startsWith('.')||(!manual&&!appSuffix.test(name)))return null;
 name=name.replace(appSuffix,'').trim();
 if(/(?:^|[\s._-])(?:installer|uninstall|setup|updater?|helper|crashpad)(?:$|[\s._-])/i.test(name))return null;
 const lookup=x=>appLookup.get(x)||(Object.hasOwn(knownNames,x)?knownNames[x]:null);
 const exact=lookup(appToken(name));
 if(exact)return exact;
 // Remove common version decorations only after matching names like 1Password and Cinema 4D.
 const base=name.replace(/\s*(?:\(?(?:x64|x86|arm64|64[- ]bit|32[- ]bit|intel|apple silicon|universal|beta)\)?)$/i,'')
  .replace(/[\s_-]+(?:v|version )?\d{1,4}(?:\.\d+){0,4}(?:\s+(?:suite|standard|lite|pro|professional|trial))?$/i,'')
  .replace(/\s+(?:CC|CS6|Desktop|for Mac|for Windows)$/i,'').trim();
 return lookup(appToken(base));
}
function nameCollector(){
 let count=0,unmatched=0,duplicates=0,partial=false;
 const hits=new Set();
 return {
  add(name,manual=false){
   if(typeof name!=='string'||!name.trim()||name.startsWith('.')||(!manual&&!appSuffix.test(name)))return;
   if(count>=folderLimit){partial=true;return}
   count++;
   const id=installedMatch(name,manual);
   if(!id)unmatched++;
   else if(hits.has(id))duplicates++;
   else hits.add(id);
  },
  incomplete(){partial=true},
  result(){return {ids:[...hits],count,unmatched,duplicates,partial}}
 };
}
function namesFromText(text){
 const collector=nameCollector();
 for(const name of text.split(/[,\n\r\t]+/))collector.add(name,true);
 return collector.result();
}
async function namesInFolder(root,active=()=>true){
 const c=nameCollector();let inspected=0;
 if(appSuffix.test(root.name)){c.add(root.name);return c.result()}
 const stack=[root];
 for(const folder of stack){
  if(!active())break;
  try{
   for await(const entry of folder.values()){
    if(!active())return c.result();
    if(++inspected>folderLimit){c.incomplete();return c.result()}
    if(entry.name.startsWith('.'))continue;
    if(appSuffix.test(entry.name))c.add(entry.name);
    else if(folder===root&&entry.kind==='directory'&&vendorFolder.test(entry.name))stack.push(entry);
   }
  }catch{
   if(folder===root)throw Error('folder unavailable');
   c.incomplete();
  }
 }
 return c.result();
}
// A drop of a folder uses the legacy entries API when available. Batches can contain as few as one name.
function droppedFolder(entry){
 return {name:entry.name,kind:'directory',async *values(){
  const reader=entry.createReader();
  while(true){
   const batch=await new Promise((ok,fail)=>reader.readEntries(ok,fail));
   if(!batch.length)return;
   for(const child of batch){
    if(child.isDirectory)yield droppedFolder(child);
    else yield {kind:'file',name:child.name};
   }
  }
 }};
}
function droppedApps(transfer,active){
 const items=Array.from(transfer.items||[]).filter(item=>item.kind==='file');
 const entries=items.map(i=>i.webkitGetAsEntry?.()).filter(Boolean);
 if(entries.length===1&&entries[0].isDirectory)return namesInFolder(droppedFolder(entries[0]),active);
 const c=nameCollector();
 if(entries.length)for(const item of entries)c.add(item.name);
 else for(const file of transfer.files||[])c.add(file.name);
 if(entries.length&&entries.length<items.length)c.incomplete();
 return Promise.resolve(c.result());
}
