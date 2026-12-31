// USD list-price examples, 2026-12-30. These are editable, not a user's actual costs.
const bills = {
 granola:['Granola Business',14,'month','https://www.granola.ai/pricing'],
 wispr:['Wispr Flow Pro',15,'month','https://wisprflow.ai/pricing'],
 figma:['Figma Full · Professional',192,'year','https://www.figma.com/pricing/'],
 office:['Microsoft 365 Personal',99.99,'year','https://www.microsoft.com/en-us/microsoft-365/p/microsoft-365-personal/cfq7ttc0k5bf'],
 notion:['Notion Plus',120,'year','https://www.notion.com/pricing'],
 zapier:['Zapier Professional · starting tier',239.88,'year','https://zapier.com/pricing'],
 dropbox:['Dropbox Plus',119.88,'year','https://www.dropbox.com/plans'],
 plausible:['Plausible Starter',9,'month','https://plausible.io/'],
 photoshop:['Photoshop · annual contract',22.99,'month','https://www.adobe.com/products/photoshop/plans.html?country=US&locale=en_US'],
 illustrator:['Illustrator · annual contract',22.99,'month','https://www.adobe.com/products/illustrator/plans.html?country=US&locale=en_US'],
 acrobat:['Acrobat Pro · annual contract',19.99,'month','https://www.adobe.com/acrobat/pricing.html'],
 adobe:['Creative Cloud Pro · annual contract',69.99,'month','https://www.adobe.com/creativecloud/plans.html?filter=design&plan=individual'],
 fusion:['Autodesk Fusion',680,'year','https://www.autodesk.com/campaigns/fusion-plans'],
 maya:['Autodesk Maya',2010,'year','https://www.autodesk.com/products/maya/buy'],
 camtasia:['Camtasia Essentials',179.88,'year','https://www.techsmith.com/store/camtasia']
};
Object.assign(bills,{"chatgpt":["ChatGPT Plus",20.0,"month","https://openai.com/chatgpt/pricing/"],"claude":["Claude Pro",20.0,"month","https://www.anthropic.com/pricing"],"otter-ai":["Otter.ai Pro",16.99,"month","https://otter.ai/pricing"],"fireflies-ai":["Fireflies.ai Pro",18.0,"month","https://fireflies.ai/pricing"],"asana":["Asana Starter",131.88,"year","https://asana.com/pricing"],"jira":["Jira Standard example",8.48,"month","https://www.atlassian.com/software/jira/pricing"],"todoist":["Todoist Pro",7.0,"month","https://www.todoist.com/pricing"],"obsidian-sync":["Obsidian Sync Standard",48.0,"year","https://obsidian.md/pricing"],"slack":["Slack Pro",8.75,"month","https://slack.com/pricing"],"microsoft-teams":["Microsoft Teams Essentials",48.0,"year","https://www.microsoft.com/en-us/microsoft-teams/compare-microsoft-teams-business-options"],"zoom":["Zoom Workplace Pro",16.99,"month","https://zoom.us/pricing"],"miro":["Miro Starter",96.0,"year","https://miro.com/pricing/"],"ynab":["YNAB Annual",109.0,"year","https://www.ynab.com/pricing"],"loom":["Loom Business",18.0,"month","https://www.loom.com/pricing"],"calendly":["Calendly Standard",120,"year","https://calendly.com/pricing"],"docusign":["Docusign eSignature Personal",120,"year","https://ecom.docusign.com/en-us/plans-and-pricing/esignature"],"shopify":["Shopify Basic",39,"month","https://www.shopify.com/pricing"],"typeform":["Typeform Basic",39,"month","https://www.typeform.com/pricing/"],"intercom":["Intercom Essential base",348,"year","https://www.intercom.com/help/en/articles/8344190-pricing-faqs"],"harvest":["Harvest Teams base",108,"year","https://www.getharvest.com/pricing"],"pipedrive":["Pipedrive Lite",168,"year","https://www.pipedrive.com/en/pricing"],"quickbooks-online":["QuickBooks Online Simple Start",38,"month","https://quickbooks.intuit.com/pricing/"],"mailchimp":["Mailchimp Standard base",20,"month","https://mailchimp.com/pricing/marketing/"],"zendesk":["Zendesk Support Team",228,"year","https://www.zendesk.com/pricing/"],"pandadoc":["PandaDoc Starter",228,"year","https://www.pandadoc.com/pricing/"],"acuity-scheduling":["Acuity Scheduling Starter",20,"month","https://acuityscheduling.com/pricing"],"microsoft-power-bi":["Microsoft Power BI Pro",168,"year","https://www.microsoft.com/en-us/power-platform/products/power-bi/pricing"],"hubspot-sales-hub":["HubSpot Sales Hub Starter base",20,"month","https://legal.hubspot.com/hubspot-product-and-services-catalog/products"],"freshdesk":["Freshdesk Growth",228,"year","https://www.freshworks.com/freshdesk/pricing/"],"teachable":["Teachable Starter",39,"month","https://teachable.com/pricing"],"close":["Close Solo",19,"month","https://www.close.com/pricing"],"adobe-lightroom":["Adobe Lightroom · annual contract",11.99,"month","https://www.adobe.com/creativecloud/plans.html?filter=all&plan=individual"],"adobe-premiere-pro":["Adobe Premiere Pro Premiere · annual contract",22.99,"month","https://www.adobe.com/creativecloud/plans.html?filter=all&plan=individual"],"after-effects":["After Effects Single app · annual contract",22.99,"month","https://www.adobe.com/creativecloud/plans.html?filter=all&plan=individual"],"adobe-indesign":["Adobe InDesign Single app · annual contract",22.99,"month","https://www.adobe.com/creativecloud/plans.html?filter=all&plan=individual"],"adobe-audition":["Adobe Audition Single app · annual contract",22.99,"month","https://www.adobe.com/creativecloud/plans.html?filter=all&plan=individual"],"3ds-max":["3ds Max Annual · one seat",2010,"year","https://www.autodesk.com/products/3ds-max/buy"],"autocad":["AutoCAD Annual · one seat",2095,"year","https://www.autodesk.com/products/autocad/buy"],"autodesk-inventor":["Autodesk Inventor Annual · one seat",2585,"year","https://www.autodesk.com/products/inventor/buy"],"solidworks":["SOLIDWORKS Design Standard · one seat",2820,"year","https://www.solidworks.com/how-to-buy/solidworks-design-plans-pricing"],"draftsight":["DraftSight Professional · annual",299,"year","https://www.draftsight.com/how-to-buy"],"snagit":["Snagit Individual · annual",39,"year","https://www.techsmith.com/store/snagit"],"ecamm-live":["Ecamm Live Standard · annual",192,"year","https://www.ecamm.com/mac/ecammlive/pricing/"],"vmix":["vMix MAX · subscription",50,"month","https://www.vmix.com/purchase/"],"serato-dj-pro":["Serato DJ Pro · subscription",11.99,"month","https://serato.com/dj/pro/pricing"],"sibelius":["Sibelius Artist · annual",99,"year","https://www.avid.com/sibelius/music-composition"],"github":["GitHub Team · 1 seat",4,"month","https://github.com/pricing"],"github-copilot":["GitHub Copilot Pro · 1 seat",10,"month","https://github.com/features/copilot/plans"],"gitlab":["GitLab Premium · 1 seat",348,"year","https://about.gitlab.com/pricing/"],"postman":["Postman Solo",108,"year","https://www.postman.com/pricing/"],"uptimerobot":["UptimeRobot Solo · 10 monitors",144,"year","https://uptimerobot.com/pricing/"],"fathom-analytics":["Fathom Analytics 100k pageviews",15,"month","https://usefathom.com/pricing"],"pirsch-analytics":["Pirsch Analytics Standard · 10k views",6,"month","https://pirsch.io/pricing"],"supabase":["Supabase Pro base",25,"month","https://supabase.com/pricing"],"mintlify":["Mintlify Starter",180,"month","https://www.mintlify.com/pricing"],"amazon-q-developer":["Amazon Q Developer Pro · 1 user",19,"month","https://aws.amazon.com/q/developer/pricing/"],"buildkite":["Buildkite Pro · 1 active user",30,"month","https://buildkite.com/pricing/"],"devin-desktop-windsurf":["Devin Desktop (Windsurf) Pro",20,"month","https://devin.ai/pricing"],"railway":["Railway Hobby minimum",5,"month","https://railway.com/pricing"],"microsoft-entra-id":["Microsoft Entra ID P1 · 1 user",84,"year","https://www.microsoft.com/en-us/security/microsoft-entra-pricing"],"sentry":["Sentry Team base",29,"month","https://sentry.io/pricing/"],"heroku":["Heroku Eco",5,"month","https://www.heroku.com/pricing/"],"digitalocean-app-platform":["DigitalOcean App Platform Shared Fixed · 512 MiB",5,"month","https://www.digitalocean.com/pricing/app-platform"],"honeybadger":["Honeybadger Team base",26,"month","https://www.honeybadger.io/plans/"],"insomnia":["Insomnia Pro · 1 seat",12,"month","https://insomnia.rest/pricing"],"auth0":["Auth0 Essentials · 500 users",35,"month","https://auth0.com/pricing"]});
for (const r of routes) if(!bills[r.id]) bills[r.id]=[r.from,"","month",r.vendor];
const officeApps=['word','excel','powerpoint'];
const adobeApps=['photoshop','illustrator','acrobat','adobe-premiere-pro','adobe-audition','adobe-indesign','adobe-lightroom','after-effects'];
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
