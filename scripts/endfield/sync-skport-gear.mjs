#!/usr/bin/env node
/** Additive official Gear refresh: use only anonymous browser responses; preserve all historical records. */
import {readFile,writeFile,mkdir,stat} from "node:fs/promises";
import {dirname} from "node:path";
import {pathToFileURL} from "node:url";
import {createHash} from "node:crypto";
import {normalizeEquipment,extractRenderedGearSource} from "./equipment-normalize.mjs";
import {endfieldBudget} from "./check-budget.mjs";
const root="https://wiki.skport.com/endfield";
const catalogPath="src/data/endfield/catalog/items.json";
const detailPath="src/data/endfield/catalog/equipment-details.json";
const termPath="src/data/endfield/terminology.json";
const reportPath="src/data/endfield/catalog/gear-refresh-report.json";
const provisionalPath="src/data/endfield/catalog/v17-provisional-gear.json";
const kayPath="src/content/operator-guides/kay.md";
const enPath="src/data/i18n/en-guide-content.json";
const safeCover=url=>{try{const u=new URL(url);return u.protocol==="https:"&&u.hostname==="static.skport.com"&&u.pathname.startsWith("/image/")?u.href:null;}catch{return null;}};
const read=async p=>JSON.parse(await readFile(p,"utf8"));
const save=async(p,v)=>writeFile(p,JSON.stringify(v,null,2)+"\n");
export function parseGearCatalogue(captures){
 const group=captures.filter(c=>String(c.params.typeMainId)==="1"&&String(c.params.typeSubId)==="4").flatMap(c=>c.catalog)
  .filter(c=>String(c.id)==="1").flatMap(c=>c.typeSub??[]).find(c=>String(c.id)==="4"&&c.name==="Gear"&&Array.isArray(c.items)&&c.items.length);
 if(!group)throw Error("Official Gear category unavailable");
 const rows=group.items.map(x=>({id:String(x.itemId??""),name:String(x.name??"").trim(),coverUrl:safeCover(x.brief?.cover)}));
 if(rows.some(x=>!/^\d+$/.test(x.id)||!x.name||!x.coverUrl)||new Set(rows.map(x=>x.id)).size!==rows.length)throw Error("Incomplete or duplicate official Gear catalogue");
 return rows;
}
export function identifyDelta(catalog,rows){
 const old=new Map(catalog.items.map(x=>[x.id,x]));
 const live=new Map(rows.map(x=>[x.id,x]));
 for(const x of old.values())if(x.categories.includes("Gear")&&!live.has(x.id))throw Error("Gear catalogue would remove existing ID "+x.id);
 for(const x of rows){const prior=old.get(x.id);if(prior&&!prior.categories.includes("Gear"))throw Error("Gear ID/category conflict "+x.id);}
 return rows.filter(x=>!old.has(x.id));
}
export function matchKayGear(provisional,gear){
 const aliases={};
 for(const p of provisional){
  const found=gear.filter(g=>g.name===p.name&&g.gearSlot===p.slot&&g.setName===p.gearSet&&g.level===p.level&&g.status==="verified");
  if(found.length!==1)throw Error("No unique verified official match for "+p.name+" ("+found.length+")");
  aliases[p.id]=found[0].id;
 }
 return aliases;
}
async function main(){
 const {chromium}=await import("playwright");
 const {default:sharp}=await import("sharp");
 const day=new Date().toISOString().slice(0,10);
 const [catalog,details,terms,provisional]=await Promise.all([read(catalogPath),read(detailPath),read(termPath),read(provisionalPath)]);
 const captures=[];
 const browser=await chromium.launch({headless:true,args:["--no-sandbox","--disable-dev-shm-usage"]});
 let rows,delta,parsed=[],assets=[],nameDifferences=[];
 const oldReport=await read(reportPath).catch(e=>{if(e.code==="ENOENT")return null;throw e;});
 try{
  const context=await browser.newContext({locale:"en-US",viewport:{width:1440,height:900}});
  const page=await context.newPage();
  page.on("response",async response=>{
   try{
    const url=new URL(response.url());
    if(url.hostname!=="zonai.skport.com"||url.pathname!=="/web/v1/wiki/item/catalog"||response.status()!==200)return;
    const data=await response.json().catch(()=>null);
    if(data?.code===0&&Array.isArray(data.data?.catalog))captures.push({params:Object.fromEntries(url.searchParams),catalog:data.data.catalog});
   }catch{}
  });
  for(const url of [root,root+"/catalog?mainTypeId=1&subTypeId=4&filterIds=&header=0"]){
   const response=await page.goto(url,{waitUntil:"domcontentloaded",timeout:45000});
   if(response?.status()!==200)throw Error("SKPORT page HTTP "+response?.status());
   await page.waitForTimeout(4500);
  }
  rows=parseGearCatalogue(captures);delta=identifyDelta(catalog,rows);
  const cachedById=new Map(catalog.items.map(x=>[x.id,x]));
  nameDifferences=rows.filter(x=>cachedById.has(x.id)&&cachedById.get(x.id).name!==x.name).map(x=>({id:x.id,cached:cachedById.get(x.id).name,live:x.name}));
  console.log("GEAR_HISTORICAL_NAME_DIFFERENCES",JSON.stringify(nameDifferences));
  console.log("GEAR_CATALOGUE_DELTA",JSON.stringify({official:rows.length,cached:rows.length-delta.length,added:delta.map(({id,name})=>({id,name}))}));
  const known=[...catalog.items,...delta].map(x=>({id:x.id,name:x.name}));
  for(const row of delta){
   const iconPath="/images/endfield/gear/"+row.id+".webp";
   const response=await fetch(row.coverUrl,{signal:AbortSignal.timeout(30000),redirect:"error"});
   if(!response.ok||!/^image\/(png|jpeg|webp)/i.test(response.headers.get("content-type")??""))throw Error("Invalid official icon "+row.id);
   const raw=Buffer.from(await response.arrayBuffer());
   if(raw.length<100||raw.length>10000000)throw Error("Source icon outside limits "+row.id);
   const bytes=await sharp(raw,{limitInputPixels:45000000}).resize({width:256,height:256,fit:"inside",withoutEnlargement:true}).webp({quality:75,effort:4}).toBuffer();
   if(bytes.length<100||bytes.length>75000)throw Error("WebP outside limits "+row.id);
   await mkdir(dirname("public"+iconPath),{recursive:true});await writeFile("public"+iconPath,bytes);
   assets.push({id:row.id,name:row.name,coverUrl:row.coverUrl,bytes:bytes.length,sha256:createHash("sha256").update(bytes).digest("hex")});
  }
  const priorDetails=new Map(details.gear.map(x=>[x.id,x]));
  const targets=rows.filter(x=>!priorDetails.has(x.id)||priorDetails.get(x.id).status!=="verified"||priorDetails.get(x.id).recipeStatus==="needs-review");
  let index=0;
  const failures=[];
  async function worker(){
   const p=await context.newPage();
   try{
    while(index<targets.length){
     const row=targets[index++];let record;
     for(let attempt=0;attempt<2&&!record;attempt++){
      try{
       const wait=p.waitForResponse(r=>{try{const u=new URL(r.url());return u.hostname==="zonai.skport.com"&&u.pathname==="/web/v1/wiki/item/info"&&u.searchParams.get("id")===row.id&&r.status()===200;}catch{return false;}},{timeout:25000});
       const [res,api]=await Promise.all([p.goto(root+"/detail?mainTypeId=1&subTypeId=4&gameEntryId="+row.id,{waitUntil:"domcontentloaded",timeout:45000}),wait]);
       if(res?.status()!==200)throw Error("Detail HTTP "+res?.status());
       const data=await api.json();if(data?.code!==0||!data.data?.item)throw Error("Public item unavailable");
       await p.waitForTimeout(3500);
       const panel=extractRenderedGearSource(await p.locator("body").innerText());
       const candidate=normalizeEquipment(data.data.item,{id:row.id,name:row.name,category:"Gear",iconPath:"/images/endfield/gear/"+row.id+".webp"},day,{sourcePanel:panel,catalog:known});
       if(candidate.status!=="verified"||!["Armor","Gloves","Kit"].includes(candidate.gearSlot)||!candidate.level)throw Error("Official stats, slot or level incomplete");
       record=candidate;
      }catch(e){if(attempt===1)failures.push({id:row.id,name:row.name,error:String(e).slice(0,180)});}
     }
     if(record){parsed.push(record);console.log("GEAR_DETAIL",JSON.stringify({id:record.id,name:record.name,slot:record.gearSlot,set:record.setName,level:record.level,artificing:record.artificingStatus,recipe:record.recipeStatus}));}
    }
   }finally{await p.close()}
  }
  await Promise.all(Array.from({length:3},()=>worker()));
  if(failures.length)throw Error("Incomplete official gear details: "+JSON.stringify(failures));
 }finally{await browser.close()}
 const byDetail=new Map(details.gear.map(x=>[x.id,x]));
 for(const row of parsed)byDetail.set(row.id,row);
 details.gear=[...byDetail.values()].sort((a,b)=>Number(a.id)-Number(b.id));
 const aliases=matchKayGear(provisional.items,details.gear);
 const catalogById=new Map(catalog.items.map(x=>[x.id,x]));
 for(const row of delta){
  catalogById.set(row.id,{id:row.id,name:row.name,categories:["Gear"],iconPath:"/images/endfield/gear/"+row.id+".webp",cacheStatus:"cached",coverUrl:row.coverUrl});
  if(!terms.itemsById[row.id])terms.itemsById[row.id]={category:"Gear",en:row.name,de:row.name};
 }
 catalog.items=[...catalogById.values()].sort((a,b)=>Number(a.id)-Number(b.id));
 catalog.categories=catalog.categories.map(x=>x.name==="Gear"?{...x,count:rows.length}:x);
 catalog.source.gearSnapshot=day;
 if(details.gear.length!==rows.length||details.gear.some(x=>!catalogById.has(x.id)))throw Error("Official detail coverage mismatch");
 const all=[...details.weapons,...details.gear];
 details.source.snapshot=day;
 details.coverage={...details.coverage,requested:all.length,parsed:all.length,verified:all.filter(x=>x.status==="verified").length,incomplete:all.filter(x=>x.status!=="verified").length,errors:0,weaponCount:details.weapons.length,gearCount:details.gear.length,standardRecipesVerified:details.gear.filter(x=>x.recipeStatus==="verified").length,recipeNeedsReview:details.gear.filter(x=>x.recipeStatus==="needs-review").length,recipesNotListed:details.gear.filter(x=>x.recipeStatus==="not-listed").length};
 let kay=await readFile(kayPath,"utf8");
 let en=await readFile(enPath,"utf8");
 for(const [old,id] of Object.entries(aliases)){
  kay=kay.replaceAll('"'+old+'"','"'+id+'"');
  en=en.replaceAll('"'+old+'"','"'+id+'"');
 }
 kay=kay.replace("Die neuen v1.7-Ausrüstungsteile sind vorläufig mit Community-Werten hinterlegt. Werte und Freischaltungen stehen bis zum offiziellen SKPORT-Abgleich unter Vorbehalt.","Die v1.7-Ausrüstungsteile sind mit den offiziellen SKPORT-Werten hinterlegt. Herstellungs- und Freischaltungsdaten werden nur angezeigt, soweit sie offiziell bestätigt sind.");
 en=en.replace("New v1.7 gear uses provisional community values. Stats and unlocks remain subject to official SKPORT verification.","The v1.7 gear uses official SKPORT stats. Crafting and unlock information is shown only where officially confirmed.");
 if(/"v17-frontiers-[^"]+"/.test(kay)||/"v17-frontiers-[^"]+"/.test(en))throw Error("Unresolved Kay build references");
 const report={schemaVersion:1,provider:"SKPORT Wiki",snapshot:day,sourcePage:root+"/catalog?mainTypeId=1&subTypeId=4",officialGearCount:rows.length,previousGearCount:oldReport?.previousGearCount??rows.length-delta.length,added:[...new Map([...(oldReport?.added??[]),...assets].map(x=>[x.id,x])).values()],kayGearAliases:aliases,nameDifferences,details:parsed.map(g=>({id:g.id,name:g.name,slot:g.gearSlot,level:g.level,set:g.setName,artificing:g.artificingStatus,recipe:g.recipeStatus}))};
 await save(catalogPath,catalog);await save(detailPath,details);await save(termPath,terms);await save(reportPath,report);
 await writeFile(kayPath,kay);await writeFile(enPath,en);
 const budget=await endfieldBudget();if(budget.remainingBytes<0)throw Error("Endfield budget exceeded");
 console.log("GEAR_REFRESH_RESULT",JSON.stringify({officialGearCount:rows.length,added:delta.length,verifiedDetails:parsed.length,assetsBytes:assets.reduce((s,x)=>s+x.bytes,0),kayGearAliases:aliases,coverage:details.coverage,budgetBytes:budget.bytes}));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)main().catch(e=>{console.error("GEAR_REFRESH_FAILED",String(e));process.exitCode=1;});
