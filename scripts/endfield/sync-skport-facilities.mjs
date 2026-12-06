#!/usr/bin/env node
/** Additive, anonymous SKPORT Facilities refresh; no login or signed-request reconstruction. */
import {readFile,writeFile,mkdir,stat} from "node:fs/promises";
import {dirname} from "node:path";
import {pathToFileURL} from "node:url";
import {createHash} from "node:crypto";
import {endfieldBudget} from "./check-budget.mjs";
const sourcePage="https://wiki.skport.com/endfield/catalog?mainTypeId=1&subTypeId=5&filterIds=&header=0";
const catalogueFile="src/data/endfield/catalog/items.json";
const termsFile="src/data/endfield/terminology.json";
const reportFile="src/data/endfield/catalog/facilities-sync-report.json";
// Import remains repeatable for each game release; no historical snapshot counts are hardcoded.
const safeCover=url=>{try{const u=new URL(url);return u.protocol==="https:"&&u.hostname==="static.skport.com"&&u.pathname.startsWith("/image/")?u.href:null;}catch{return null;}};
export function parseFacilities(captures){
 const group=captures.filter(c=>String(c.params.typeMainId)==="1"&&String(c.params.typeSubId)==="5").flatMap(c=>c.catalog)
  .filter(c=>String(c.id)==="1").flatMap(c=>c.typeSub??[]).find(c=>String(c.id)==="5"&&c.name==="Facilities"&&Array.isArray(c.items)&&c.items.length);
 if(!group)throw Error("No nonempty official Facilities catalogue response");
 const rows=group.items.map(x=>({id:String(x.itemId??""),name:String(x.name??"").trim(),coverUrl:safeCover(x.brief?.cover)}));
 if(rows.some(x=>!/^\d+$/.test(x.id)||!x.name||!x.coverUrl)||new Set(rows.map(x=>x.id)).size!==rows.length)throw Error("Incomplete or duplicate official Facility ID/name/icon");
 return rows;
}
export function mergeFacilities(catalog,rows,day){
 const previous=catalog.items.filter(x=>x.categories.includes("Facilities"));
 const ids=new Map(catalog.items.map(x=>[x.id,x]));
 const live=new Set(rows.map(x=>x.id));
 if(previous.some(x=>!live.has(x.id)))throw Error("Official Facilities response would remove previously imported IDs");
 for(const row of rows){
  const old=ids.get(row.id);
  if(old&&!old.categories.includes("Facilities"))throw Error("Official facility ID collides with existing category: "+row.id);
  ids.set(row.id,{id:row.id,name:row.name,categories:["Facilities"],iconPath:"/images/endfield/facilities/"+row.id+".webp",cacheStatus:"cached",coverUrl:row.coverUrl});
 }
 return {...catalog,source:{...catalog.source,facilitiesSnapshot:day},categories:[...catalog.categories.filter(x=>x.name!=="Facilities"),{name:"Facilities",officialId:"5",count:rows.length}],items:[...ids.values()].sort((a,b)=>Number(a.id)-Number(b.id))};
}
async function main(){
 const {chromium}=await import("playwright");
 const {default:sharp}=await import("sharp");
 const day=new Date().toISOString().slice(0,10);
 const catalog=JSON.parse(await readFile(catalogueFile,"utf8"));
 const terms=JSON.parse(await readFile(termsFile,"utf8"));
 const oldReport=await readFile(reportFile,"utf8").then(JSON.parse).catch(e=>{if(e.code==="ENOENT")return null;throw e;});
 const captures=[];
 const browser=await chromium.launch({headless:true,args:["--no-sandbox","--disable-dev-shm-usage"]});
 let rows;
 try{
  const page=await browser.newPage({locale:"en-US",viewport:{width:1440,height:900}});
  page.on("response",async response=>{
   try{
    const url=new URL(response.url());
    if(url.hostname!=="zonai.skport.com"||url.pathname!=="/web/v1/wiki/item/catalog"||response.status()!==200)return;
    const data=await response.json().catch(()=>null);
    if(data?.code===0&&Array.isArray(data.data?.catalog))captures.push({params:Object.fromEntries(url.searchParams),catalog:data.data.catalog});
   }catch{}
  });
  for(const url of ["https://wiki.skport.com/endfield",sourcePage]){
   const response=await page.goto(url,{waitUntil:"domcontentloaded",timeout:45000});
   if(response?.status()!==200)throw Error("Public SKPORT page HTTP "+response?.status());
   await page.waitForTimeout(4500);
  }
  rows=parseFacilities(captures);
 }finally{await browser.close()}
 const merged=mergeFacilities(catalog,rows,day);
 const before=new Map(catalog.items.map(x=>[x.id,x]));
 const assets=[];
 let changed=0;
 for(const row of rows){
  const path="public/images/endfield/facilities/"+row.id+".webp";
  const old=before.get(row.id);
  const existing=await stat(path).catch(e=>{if(e.code==="ENOENT")return null;throw e;});
  let bytes;
  if(existing?.size&&old?.coverUrl===row.coverUrl){
   bytes=await readFile(path);
  }else{
   const response=await fetch(row.coverUrl,{signal:AbortSignal.timeout(30000),redirect:"error"});
   if(!response.ok||!/^image\/(png|jpeg|webp)/i.test(response.headers.get("content-type")??""))throw Error("Invalid official facility CDN image: "+row.id);
   const raw=Buffer.from(await response.arrayBuffer());
   if(raw.length<100||raw.length>10000000)throw Error("Facility source image out of bounds: "+row.id);
   bytes=await sharp(raw,{limitInputPixels:45000000}).resize({width:256,height:256,fit:"inside",withoutEnlargement:true}).webp({quality:75,effort:4}).toBuffer();
   if(bytes.length<100||bytes.length>75000)throw Error("Facility WebP outside bounds: "+row.id);
   await mkdir(dirname(path),{recursive:true});await writeFile(path,bytes);changed++;
  }
  if(bytes.length<100||bytes.length>75000||bytes.toString("ascii",0,4)!=="RIFF"||bytes.toString("ascii",8,12)!=="WEBP")throw Error("Invalid cached facility WebP: "+row.id);
  assets.push({id:row.id,name:row.name,coverUrl:row.coverUrl,bytes:bytes.length,sha256:createHash("sha256").update(bytes).digest("hex")});
  if(!terms.itemsById[row.id])terms.itemsById[row.id]={category:"Facilities",en:row.name,de:row.name};
  else if(old?.name!==row.name){const term=terms.itemsById[row.id];if(term.en===old?.name)term.en=row.name;if(term.de===old?.name)term.de=row.name;}
 }
 assets.sort((a,b)=>Number(a.id)-Number(b.id));
 const report={schemaVersion:1,provider:"SKPORT Wiki",sourcePage,officialCategoryId:"5",snapshot:day,count:rows.length,assets};
 const unchanged=oldReport&&JSON.stringify(oldReport.assets)===JSON.stringify(assets)&&changed===0&&JSON.stringify(catalog.categories)===JSON.stringify(merged.categories)&&JSON.stringify(catalog.items)===JSON.stringify(merged.items);
 if(!unchanged){
  await writeFile(catalogueFile,JSON.stringify(merged,null,2)+"\n");
  await writeFile(termsFile,JSON.stringify(terms,null,2)+"\n");
  await writeFile(reportFile,JSON.stringify(report,null,2)+"\n");
 }
 const budget=await endfieldBudget();if(budget.remainingBytes<0)throw Error("Endfield 100 MB budget exceeded");
 console.log("FACILITIES_SYNC_RESULT",JSON.stringify({count:rows.length,added:rows.filter(x=>!before.has(x.id)).length,changedIcons:changed,budgetBytes:budget.bytes,icons:assets.map(x=>({id:x.id,name:x.name,bytes:x.bytes}))}));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)main().catch(e=>{console.error("FACILITIES_SYNC_FAILED",String(e));process.exitCode=1;});
