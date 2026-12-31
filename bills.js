// Editable US price examples, reviewed December 30, 2026.
const bills = {
  "office": [
    "Microsoft 365 Personal",
    99.99,
    "year",
    "https://www.microsoft.com/en-us/microsoft-365/p/microsoft-365-personal/cfq7ttc0k5bf"
  ],
  "adobe": [
    "Creative Cloud Pro · annual contract",
    69.99,
    "month",
    "https://www.adobe.com/creativecloud/plans.html?filter=design&plan=individual"
  ],
  "granola": [
    "Granola Business",
    14,
    "month",
    "https://www.granola.ai/pricing"
  ],
  "wispr": [
    "Wispr Flow Pro",
    15,
    "month",
    "https://wisprflow.ai/pricing"
  ],
  "evernote": [
    "Evernote",
    "",
    "month",
    "https://evernote.com/compare-plans"
  ],
  "postman": [
    "Postman Solo",
    108,
    "year",
    "https://www.postman.com/pricing/"
  ],
  "illustrator": [
    "Illustrator · annual contract",
    22.99,
    "month",
    "https://www.adobe.com/products/illustrator/plans.html?country=US&locale=en_US"
  ],
  "adobe-audition": [
    "Audition · annual contract",
    22.99,
    "month",
    "https://www.adobe.com/creativecloud/plans.html?filter=all&plan=individual"
  ],
  "bandicam": [
    "Bandicam Personal · promotional example",
    33.26,
    "year",
    "https://www.bandicam.com/buy/"
  ],
  "lucidchart": [
    "Lucidchart",
    "",
    "month",
    "https://www.lucidchart.com/pages/pricing"
  ],
  "abbyy-finereader-pdf": [
    "FineReader PDF Standard",
    99,
    "year",
    "https://pdf.abbyy.com/pricing/"
  ],
  "adobe-lightroom": [
    "Adobe Lightroom · annual contract",
    11.99,
    "month",
    "https://www.adobe.com/creativecloud/plans.html?filter=all&plan=individual"
  ],
  "clip-studio-paint": [
    "Clip Studio Paint",
    "",
    "month",
    "https://www.clipstudio.net/en/purchase/"
  ],
  "adobe-premiere-pro": [
    "Premiere Pro · annual contract",
    22.99,
    "month",
    "https://www.adobe.com/creativecloud/plans.html?filter=all&plan=individual"
  ],
  "photoshop": [
    "Photoshop · annual contract",
    22.99,
    "month",
    "https://www.adobe.com/products/photoshop/plans.html?country=US&locale=en_US"
  ],
  "datagrip": [
    "DataGrip",
    "",
    "month",
    "https://www.jetbrains.com/datagrip/buy/"
  ],
  "ynab": [
    "YNAB Annual",
    109,
    "year",
    "https://www.ynab.com/pricing"
  ]
};
const officeApps=['word','excel','powerpoint'];
const adobeApps=['photoshop','illustrator','adobe-premiere-pro','adobe-audition','adobe-lightroom'];
function billId(id,bundled){
 if(officeApps.includes(id))return 'office';
 if(bundled&&adobeApps.includes(id))return 'adobe';
 return id;
}
const cents=n=>Math.round(Number(n)*100);
const validMoney=x=>(typeof x==='string'||typeof x==='number')&&String(x).trim()!==''&&Number.isFinite(+x)&&+x>=0&&+x<=12000000&&Math.abs(cents(x)-Number(x)*100)<1e-6;
function annualCents(price){
 // Keep the exact annual amount while displaying a rounded monthly equivalent.
 return price[2]==='month'?(price[4]??cents(price[1])*12):cents(price[1]);
}
function convertBill(price,unit){
 if(price[2]===unit||!['month','year'].includes(unit))return;
 if(validMoney(price[1])){
  const annual=annualCents(price);
  price[1]=(annual/(unit==='month'?1200:100)).toFixed(2);
  price[4]=unit==='month'&&annual%12!==0?annual:null;
 }
 price[2]=unit;
}
function annualTotals(ids,bundled,prices,running,oneTime){
 const distinct=[...new Set(ids.map(id=>billId(id,bundled)))];
 const missing=distinct.filter(k=>prices[k][1]==='');
 const gross=distinct.reduce((total,k)=>total+annualCents(prices[k]),0);
 const recurring=gross-12*cents(running);
 return {distinct,missing,gross:gross/100,annual:recurring/100,first:(recurring-cents(oneTime))/100};
}
const customKey=k=>/^extra-[0-9]{1,10}$/.test(k);
const csvText=v=>{
 const s=String(v).replace(/[\r\n\t]+/g,' ');
 const text=/^\s*[=+@\-]/.test(s)&&!/^-[0-9]+(?:\.\d+)?$/.test(s)?"'"+s:s;
 return '"'+text.replaceAll('"','""')+'"';
};
function savingsCSV(sum,prices,running,oneTime){
 const data=[['Subscription','Price USD','Period','Annual USD'],
 ...sum.distinct.map(k=>{
  const [label,price,period,,exact]=prices[k];
  return [label,Number(price).toFixed(2),exact!=null?'month (rounded equivalent)':period,(annualCents(prices[k])/100).toFixed(2)]
 }),['Current bills','','',sum.gross.toFixed(2)],
 ['New ongoing costs',running,'month',(cents(running)*12/100).toFixed(2)],
 ['One-time setup',oneTime,'once',''],
 ['Recurring savings','','',sum.annual.toFixed(2)],
 ['First-year savings','','',sum.first.toFixed(2)]];
 return data.map(row=>row.map(csvText).join(',')).join('\r\n');
}
function snapshot(ids,bundled,prices,running,oneTime){
 const selected=[...ids],keys=new Set(selected.flatMap(k=>[billId(k,false),billId(k,bundled)]));
 const values=[...keys].map(k=>{
  const [label,price,period,,extra]=prices[k];
  return [k,price,period,extra??null,customKey(k)?label:''];
 });
 return JSON.stringify({v:1,selected,bundled,values,running,oneTime});
}
function readEstimate(raw){
 if(!raw||raw.length>120000)return null;
 let v;try{v=JSON.parse(raw)}catch{return null}
 if(!v||v.v!==1||!Array.isArray(v.selected)||!Array.isArray(v.values))return null;
 const prices=JSON.parse(JSON.stringify(bills));
 const allowed=new Set(routes.map(r=>r.id));
 const charge=x=>validMoney(x)?Number(x):'';
 for(const row of v.values){
  if(!Array.isArray(row))continue;
  const [k,x,p,exact,label]=row;
  if(typeof k!=='string'||!['year','month'].includes(p))continue;
  if(customKey(k)&&typeof label==='string'&&label.trim()){
   prices[k]=[label.trim().slice(0,75),'','month',null];allowed.add(k)
  }
  if(!Object.hasOwn(prices,k))continue;
  prices[k][1]=charge(x);prices[k][2]=p;
  if(p==='month'&&Number.isSafeInteger(exact)&&exact>=0&&exact<=1200000000&&validMoney(x)&&Math.round(exact/12)===cents(x))prices[k][4]=exact;
 }
 return {ids:v.selected.filter(x=>allowed.has(x)),prices,bundled:v.bundled===true,running:charge(v.running),oneTime:charge(v.oneTime)};
}
