// Inspect supported Office packages locally. Never execute a macro or render document markup.
async function inspectOffice(file){
 const ext=file.name.split('.').pop().toLowerCase();
 const supported={xlsx:'excel',xlsm:'excel',docx:'word',pptx:'powerpoint'};
 const kind=Object.hasOwn(supported,ext)?supported[ext]:null;
 if(!kind) throw Error('Choose a DOCX, XLSX, XLSM or PPTX file.');
 if(file.size>12*1024*1024)throw Error('Choose a smaller copy, up to 12 MB.');
 const b=new Uint8Array(await file.arrayBuffer()),v=new DataView(b.buffer);
 const u16=p=>v.getUint16(p,true),u32=p=>v.getUint32(p,true);
 const str=new TextDecoder(), byName=new Map();
 const bad=()=>{throw Error('Could not read this package. Use a standard, unprotected Office copy or try the manual checks.')};
 let end=b.length-22;
 for(;end>=0 && end>b.length-65560;end--) if(u32(end)===0x06054b50&&end+22+u16(end+20)===b.length)break;
 if(end<0||end<=b.length-65560||u16(end+4)||u16(end+6))bad();
 let pos=u32(end+16); const n=u16(end+10);
 if(n>2200||n<1||n!==u16(end+8)||pos+u32(end+12)!==end)bad();
 for(let i=0;i<n;i++){
   if(pos+46>end||u32(pos)!==0x02014b50)bad();
   let l=u16(pos+28);
   if(l>512||pos+46+l>end||(u16(pos+8)&1))bad();
   let name=str.decode(b.subarray(pos+46,pos+46+l));
   if(byName.has(name))bad();
   byName.set(name,{meth:u16(pos+10),length:u32(pos+20),size:u32(pos+24),p:u32(pos+42)});
   pos+=46+l+u16(pos+30)+u16(pos+32);
 }
 if(pos!==end||!byName.has('[Content_Types].xml')||!byName.has(({excel:'xl/workbook.xml',word:'word/document.xml',powerpoint:'ppt/presentation.xml'})[kind]))bad();
 let budget=10*1024*1024,skipped=false;
 async function xml(name){
   let {meth,length,size,p}=byName.get(name);
   if(size>budget||size>4500000||!budget||![0,8].includes(meth)){skipped=true;return ''}
   if(p+30>end||u32(p)!==0x04034b50)bad();
   let off=p+30+u16(p+26)+u16(p+28);
   if(off+length>end)bad();
   const raw=b.subarray(off,off+length);let out='';
   if(meth===0){if(size!==length)bad();budget-=size;return str.decode(raw)}
   if(typeof DecompressionStream==='undefined'){skipped=true;return ''}
   let dec;
   try{dec=new DecompressionStream('deflate-raw')}catch{skipped=true;return ''}
   const reader=new Blob([raw]).stream().pipeThrough(dec).getReader();
   let len=0,decoder=new TextDecoder();
   while(true){let {done,value}=await reader.read();if(done)break;
     len+=value.length;if(len>size||len>budget){await reader.cancel();bad()}
     out+=decoder.decode(value,{stream:true});
   }
   if(len!==size)bad();budget-=size;return out+decoder.decode();
 }
 const names=[...byName.keys()],facts=[],tasks=new Set([kind+'-0']);
 function flag(t,i){facts.push(t);tasks.add(kind+'-'+i)}
 if(kind==='excel'){
   if(names.some(x=>/\/vbaProject\.bin$/i.test(x)))flag('Embedded VBA project detected. No macros were run.',1);
   let sheets=names.filter(x=>/^xl\/worksheets\/sheet\d+\.xml$/.test(x));
   if(!sheets.length||sheets.length>60)skipped=true;
   for(const x of sheets.slice(0,60)){
    if(/<(?:[\w.-]+:)?c\s[^>]*\bt=["']b["']/.test(await xml(x))){flag('Boolean cells found. Check formulas that sum TRUE and FALSE values.',2);break}
   }
 }else if(kind==='word'){
    let doc=await xml('word/document.xml');
    if(/<(?:[\w.-]+:)?(ins|del|moveFrom|moveTo)\b/.test(doc))flag('Revision marks detected. Compare tracked changes.',1);
    if(/<(?:[\w.-]+:)?tbl\b/.test(doc))flag('Tables found. Check rows and page breaks.',2);
 }else{
    if(names.some(x=>/^ppt\/slideMasters\/slideMaster\d+\.xml$/.test(x)))flag('Slide master present. Compare inherited graphics.',1);
    let slides=names.filter(x=>/^ppt\/slides\/slide\d+\.xml$/.test(x));
    if(!slides.length||slides.length>60)skipped=true;
    for(const x of slides.slice(0,60)){
      if(/<(?:[\w.-]+:)?grpSp\b/.test(await xml(x))){flag('Grouped shapes found. Check that you can still edit them.',2);break}
    }
 }
 return {kind,skipped,facts,keys:[...tasks]};
}
