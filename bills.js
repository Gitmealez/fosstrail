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
function billId(id,bundled){
 if(['excel','word','powerpoint'].includes(id))return 'office';
 if(bundled&&['photoshop','illustrator','acrobat'].includes(id))return 'adobe';
 return id
}
function annualTotals(ids,bundled,prices,running,oneTime){
 const distinct=[...new Set(ids.map(id=>billId(id,bundled)))];
 const cents=n=>Math.round(Number(n)*100);
 const gross=distinct.reduce((total,k)=>total+cents(prices[k][1])*(prices[k][2]==='month'?12:1),0);
 const recurring=gross-12*cents(running);
 return {distinct,gross:gross/100,annual:recurring/100,first:(recurring-cents(oneTime))/100};
}
