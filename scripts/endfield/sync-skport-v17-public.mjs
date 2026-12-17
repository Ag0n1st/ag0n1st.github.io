#!/usr/bin/env node
/**
 * SKPORT public v1.7 delta sync. Anonymous browser session only:
 * read authenticated-by-the-site *public* catalogue/info responses as received,
 * never reconstruct request signatures or persist browser state.
 * Preserve all existing catalogue IDs and original historical data snapshots.
 */
import {chromium} from "playwright";
import sharp from "sharp";
import {readFile,writeFile,mkdir,stat} from "node:fs/promises";
import {dirname,resolve} from "node:path";
import {normalizeEquipment,extractRenderedGearSource} from "./equipment-normalize.mjs";
import {endfieldBudget} from "./check-budget.mjs";
const day=new Date().toISOString().slice(0,10);
const root="https://wiki.skport.com/endfield";
const catalogueFile="src/data/endfield/catalog/items.json";
const detailsFile="src/data/endfield/catalog/equipment-details.json";
const terminologyFile="src/data/endfield/terminology.json";
const rosterFile="src/data/endfield/endfieldle-roster.json";
const reportFile="src/data/endfield/catalog/v17-skport-sync-report.json";
const folders={"Operators":"operators/icons","Weapons":"weapons","Gear":"gear","Item Files":"materials","Valuables Stash":"valuables"};
const catNames=Object.keys(folders);
const validatedCover=url=>{
 try{const u=new URL(url);return u.protocol==="https:"&&u.hostname==="static.skport.com"&&
     u.pathname.startsWith("/image/")?u.href:null;}catch{return null;}
};
async function cachedWebp(url,path){
 const existing=await stat(path).catch(e=>{if(e.code==="ENOENT")return null;throw e});
 if(existing?.size)return {status:"existing",bytes:existing.size};
 if(!url)return {status:"no-official-icon"};
 const origin=validatedCover(url);
 if(!origin)throw Error("Untrusted SKPORT asset URL");
 const r=await fetch(origin,{signal:AbortSignal.timeout(30000)});
 if(!r.ok||!/^image\/(png|jpeg|webp)/i.test(r.headers.get("content-type")??""))throw Error("SKPORT image response invalid");
 const bytes=Buffer.from(await r.arrayBuffer());
 if(bytes.length<100||bytes.length>10_000_000)throw Error("SKPORT raw icon size invalid");
 const webp=await sharp(bytes).resize({width:256,height:256,fit:"inside",withoutEnlargement:true})
  .webp({quality:75,effort:4}).toBuffer();
 if(webp.length<100||webp.length>75000)throw Error("SKPORT icon exceeds 75 KB");
 await mkdir(dirname(path),{recursive:true});
 await writeFile(path,webp,{flag:"wx"});
 return {status:"saved",bytes:webp.length};
}
const old=JSON.parse(await readFile(catalogueFile,"utf8"));
const details=JSON.parse(await readFile(detailsFile,"utf8"));
const terms=JSON.parse(await readFile(terminologyFile,"utf8"));
const roster=JSON.parse(await readFile(rosterFile,"utf8"));
const capture=[],itemResponses=new Map();
const browser=await chromium.launch({headless:true,args:["--no-sandbox","--disable-dev-shm-usage"]});
const page=await browser.newPage({locale:"en-US",viewport:{width:1400,height:900}});
page.on("response",async response=>{
 try{
  const url=new URL(response.url());
  if(url.hostname!=="zonai.skport.com"||response.status()!==200)return;
  if(!["/web/v1/wiki/item/catalog","/web/v1/wiki/item/info"].includes(url.pathname))return;
  const data=await response.json().catch(()=>null);
  if(data?.code!==0)return;
  if(url.pathname.endsWith("/catalog")&&Array.isArray(data.data?.catalog))
   capture.push({params:Object.fromEntries(url.searchParams),catalog:data.data.catalog});
  if(url.pathname.endsWith("/info")){
   const id=url.searchParams.get("id");
   if(id && data.data?.item && String(data.data.item.itemId)===id)
    itemResponses.set(id,data.data.item);
  }
 }catch(error){console.log("SKPORT_CAPTURE_WARNING",String(error).slice(0,120))}
});
const visit=async url=>{
 const r=await page.goto(url,{waitUntil:"domcontentloaded",timeout:45000});
 if(r?.status()!==200)throw Error("SKPORT anonymous page HTTP "+r?.status());
 await page.waitForTimeout(3500);
};
try{
 await visit(root);
 await visit(root+"/catalog?typeMainId=1&typeSubId=1");
 const groups=capture.flatMap(x=>x.catalog).find(x=>String(x.id)==="1"&&Array.isArray(x.typeSub))?.typeSub;
 if(!groups)throw Error("Official main catalogue unavailable");
 const subIds=new Map(groups.map(x=>[x.name,String(x.id)]));
 const observed=[];
 for(const name of catNames){
  const id=subIds.get(name);
  if(!/^\d+$/.test(id??""))throw Error("Missing official category "+name);
  await visit(root+"/catalog?mainTypeId=1&subTypeId="+id);
  const match=capture.filter(x=>String(x.params.typeMainId)==="1"&&String(x.params.typeSubId)===id)
   .flatMap(x=>x.catalog).flatMap(x=>x.typeSub??[])
   .find(x=>String(x.id)===id&&Array.isArray(x.items)&&x.items.length);
  if(!match)throw Error("Missing official public items list for "+name);
  const items=match.items.map(x=>({
    id:String(x.itemId??""),name:String(x.name??"").trim(),
    coverUrl:validatedCover(x.brief?.cover),category:name,subId:id
  }));
  if(items.some(x=>!/^\d+$/.test(x.id)||!x.name))throw Error("Invalid official item in "+name);
  const unique=new Set(items.map(x=>x.id));
  if(unique.size!==items.length)throw Error("Duplicate ID inside "+name);
  const previous=old.items.filter(x=>x.categories.includes(name));
  if(items.length<previous.length)throw Error("Official "+name+" has fewer entries than cached; do not truncate");
  observed.push({name,id,items});
  console.log("SKPORT_V17_CATEGORY",JSON.stringify({name,official:items.length,cached:previous.length}));
 }
 const byId=new Map(old.items.map(x=>[x.id,x]));
 const missing=[];
 for(const group of observed)for(const entry of group.items){
  const previous=byId.get(entry.id);
  if(previous){
   if(previous.name!==entry.name)console.log("SKPORT_V17_NAME_DIFF",JSON.stringify({id:entry.id,old:previous.name,new:entry.name}));
   if(!previous.categories.includes(group.name))previous.categories.push(group.name);
   continue;
  }
  const iconPath="/images/endfield/"+folders[group.name]+"/"+entry.id+".webp";
  const item={id:entry.id,name:entry.name,categories:[group.name],iconPath,
   cacheStatus:"pending",coverUrl:entry.coverUrl};
  byId.set(entry.id,item);missing.push({item,group:group.name});
 }
 const kay=observed.find(g=>g.name==="Operators")?.items.find(x=>x.name==="Kay");
 if(!kay)throw Error("Kay not present in the official SKPORT Operators catalogue");
 const mimino=observed.find(g=>g.name==="Operators")?.items.find(x=>x.name==="Mimino");
 if(!mimino)throw Error("Mimino not present in the official SKPORT Operators catalogue");
 const previousMimino=roster.operators.find(x=>x.id==="mimino");
 if(previousMimino && previousMimino.itemId!==mimino.id)throw Error("Conflicting Mimino identity");
 if(!previousMimino)roster.operators.push({
  id:"mimino",itemId:mimino.id,name:"Mimino",rarity:5,gender:"Female",race:"Feline",
  faction:"United Workers' Syndicates of Talos II",factionCode:"uwst",element:"Physical",
  class:"Supporter",weaponType:"Handcannon",releaseVersion:"v1.7",
  assets:{
   icon:"/images/endfield/operators/icons/"+mimino.id+".webp",
   portrait:"/images/endfield/operators/mimino/cover.webp",
   cover:"/images/endfield/operators/mimino/cover.webp",
   splash:"/images/endfield/operators/mimino/illustration.webp"
  },
  sourceQuality:"skport-import",availableFrom:"2026-12-16"
 });
 const previousKay=roster.operators.find(x=>x.id==="kay");
 if(previousKay && previousKay.itemId!==kay.id)throw Error("Conflicting Kay identity");
 if(!previousKay)roster.operators.push({
  id:"kay",itemId:kay.id,name:"Kay",rarity:6,gender:"Female",race:"Perro",
  faction:"Rhodes Island",factionCode:"rhodes",element:"Nature",class:"Vanguard",
  weaponType:"Polearm",releaseVersion:"v1.7",
  assets:{
   icon:"/images/endfield/operators/icons/"+kay.id+".webp",
   portrait:"/images/endfield/operators/kay/cover.webp",
   cover:"/images/endfield/operators/kay/cover.webp",
   splash:"/images/endfield/operators/kay/illustration.webp"
  },
  sourceQuality:"skport-import",availableFrom:"2026-11-25"
 });
 const images=[];
 for(const {item,group} of missing){
  try{
   const result=await cachedWebp(item.coverUrl,resolve("public"+item.iconPath));
   item.cacheStatus=result.status==="saved"||result.status==="existing"?"cached":result.status;
   if(item.cacheStatus!=="cached")item.iconPath=null;
   images.push({id:item.id,group,status:result.status,bytes:result.bytes??0});
  }catch(error){
   item.iconPath=null;item.cacheStatus="unavailable";
   images.push({id:item.id,group,status:"unavailable",reason:String(error).slice(0,150)});
  }
 }
 const known=Array.from(byId.values()).map(x=>({id:x.id,name:x.name}));
 const verifiedDetailIds=new Set([...details.weapons,...details.gear].filter(x=>x.status==="verified").map(x=>String(x.id)));
 // Existing catalogue IDs can acquire official detail pages in a later patch.
 const newEquipment=observed.filter(g=>g.name==="Weapons"||g.name==="Gear")
  .flatMap(g=>g.items.filter(x=>!verifiedDetailIds.has(x.id))
   .map(x=>({item:byId.get(x.id),group:g.name})));
 const parsed=[],notReady=[];
 for(const {item,group} of newEquipment){
  const subtype=group==="Weapons"?"2":"4";
  itemResponses.delete(item.id);
  try{
   await visit(root+"/detail?mainTypeId=1&subTypeId="+subtype+"&gameEntryId="+item.id);
   const response=itemResponses.get(item.id);
   if(!response)throw Error("Public item/info response missing");
   const panel=group==="Gear"?extractRenderedGearSource(await page.locator("body").innerText()):"";
   const detail=normalizeEquipment(response,{id:item.id,name:item.name,category:group,iconPath:item.iconPath},
    day,{sourcePanel:panel,catalog:known});
   if(detail.status!=="verified")throw Error("Official detail incomplete");
   if(group==="Gear"&&!["Armor","Gloves","Kit"].includes(detail.gearSlot))
    throw Error("Unknown Gear slot");
   parsed.push(detail);
  }catch(error){notReady.push({id:item.id,name:item.name,reason:String(error).slice(0,155)})}
 }
 const refreshedIds=new Set(parsed.map(x=>String(x.id)));
 details.weapons=details.weapons.filter(x=>!refreshedIds.has(String(x.id)));
 details.gear=details.gear.filter(x=>!refreshedIds.has(String(x.id)));
 details.weapons.push(...parsed.filter(x=>x.kind==="weapon"));
 details.gear.push(...parsed.filter(x=>x.kind==="gear"));
 for(const bucket of [details.weapons,details.gear])bucket.sort((a,b)=>Number(a.id)-Number(b.id));
 const all=[...details.weapons,...details.gear];
 details.coverage={...details.coverage,requested:all.length,parsed:all.length,
  verified:all.filter(x=>x.status==="verified").length,incomplete:all.filter(x=>x.status!=="verified").length,
  errors:0,weaponCount:details.weapons.length,gearCount:details.gear.length,
  standardRecipesVerified:details.gear.filter(x=>x.recipeStatus==="verified").length,
  recipeNeedsReview:details.gear.filter(x=>x.recipeStatus==="needs-review").length,
  recipesNotListed:details.gear.filter(x=>x.recipeStatus==="not-listed").length};
 if(parsed.length){details.source.snapshot=day;details.source.description+="; validated new public v1.7 delta on "+day}
 for(const x of missing)if(x.group!=="Operators"&&!terms.itemsById[x.item.id])
  terms.itemsById[x.item.id]={category:x.group,en:x.item.name,de:x.item.name};
 old.items=[...byId.values()].sort((a,b)=>Number(a.id)-Number(b.id));
 old.categories=[...observed.map(x=>({name:x.name,officialId:x.id,count:x.items.length})),...old.categories.filter(x=>!catNames.includes(x.name))];
 old.source.snapshot=day;
 const priorReport=await readFile(reportFile,"utf8").then(JSON.parse).catch(error=>{
  if(error.code==="ENOENT")return {added:[],images:[],addedEquipment:[],equipmentNotYetPublished:[]};
  throw error;
 });
 const delta=missing.map(x=>({id:x.item.id,name:x.item.name,category:x.group,status:x.item.cacheStatus}));
 const mergedAdded=[...new Map([...(priorReport.added??[]),...delta].map(x=>[x.id,x])).values()];
 const mergedImages=[...new Map([...(priorReport.images??[]),...images].map(x=>[x.id,x])).values()];
 const priorEquipment=(priorReport.addedEquipment??[]).filter(x=>!parsed.some(p=>p.id===x.id));
 const mergedEquipment=[...priorEquipment,...parsed.map(x=>({id:x.id,name:x.name,kind:x.kind}))];
 const mergedPending=[...(priorReport.equipmentNotYetPublished??[]),...notReady]
  .filter(x=>!parsed.some(p=>p.id===x.id));
 const uniquePending=[...new Map(mergedPending.map(x=>[x.id,x])).values()];
 const report={schemaVersion:1,provider:"SKPORT Wiki",snapshot:day,
  officialCategoryTotals:Object.fromEntries(observed.map(x=>[x.name,x.items.length])),
  added:mergedAdded,
  kayId:kay.id,miminoId:mimino.id,addedEquipment:mergedEquipment,
  equipmentNotYetPublished:uniquePending,images:mergedImages,
  note:"Only public catalogue/info data; all earlier material, operator and gear snapshots preserved."};
 for(const [file,value] of [[catalogueFile,old],[detailsFile,details],[terminologyFile,terms],[rosterFile,roster],[reportFile,report]])
  await writeFile(file,JSON.stringify(value,null,2)+"\n");
 const budget=await endfieldBudget();
 if(budget.remainingBytes<0)throw Error("Endfield budget exceeded");
 console.log("SKPORT_V17_SYNC_RESULT",JSON.stringify({
  addedItems:missing.length,kayId:kay.id,newWeapons:parsed.filter(x=>x.kind==="weapon").length,
  newGear:parsed.filter(x=>x.kind==="gear").length,unavailableDetails:notReady.length,
  unverifiedImages:images.filter(x=>x.status==="unavailable").length,budgetBytes:budget.bytes
 }));
}finally{await browser.close()}
