#!/usr/bin/env node
/** Finish the single newly released SKPORT operator import. Only verified public
 * data and existing canonical IDs; no guide, no inferred combat or unlock data. */
import {readFile,writeFile,stat} from "node:fs/promises";
import {chromium} from "playwright";
import {normalizeEquipment} from "./equipment-normalize.mjs";
const json=async path=>JSON.parse(await readFile(path,"utf8"));
const save=async(path,value)=>writeFile(path,JSON.stringify(value,null,2)+"\n");
const dir="src/data/endfield/";
const cat=dir+"catalog/";
const base=dir+"operators/mimino";
const root="https://wiki.skport.com/endfield";
const main=await json(base+".json"),extra=await json(base+".extra.json");
if(main.source.provider!=="SKPORT Wiki"||main.source.itemId!=="1994"||extra.source.itemId!=="1994"||
   main.operator.slug!=="mimino"||main.operator.name!=="Mimino"||
   main.skills.length!==4||main.skills.some(s=>s.upgradeCosts.length!==12)||extra.potentials.length!==5)
 throw Error("Incomplete or unexpected Mimino profile");
const report=await json(cat+"v17-operator-refresh-last-run.json");
const result=report.results.find(x=>x.slug==="mimino"&&x.status==="imported");
if(!result)throw Error("No newly verified Mimino import in current run");
const artwork=await json(cat+"operator-official-artwork.json");
if(artwork.items.some(x=>x.slug==="mimino"))throw Error("Mimino artwork already registered");
const sourcePage=root+"/detail?mainTypeId=1&subTypeId=1&gameEntryId=1994";
const prefix="/images/endfield/operators/mimino/";
const assets={};
for(const [key,file,sourceField] of [
 ["skport-cover","cover.webp","operator.coverUrl"],
 ["skport-illustration","illustration.webp","operator.illustrationUrl"],
 ...["basic","battle","combo","ultimate"].map(slot=>["skport-skill-"+slot,"skills/skill-"+slot+".webp","skills."+slot+".iconUrl"])
]){
 const path=prefix+file,bytes=(await stat("public"+path)).size;
 if(bytes<100||bytes>600000)throw Error("Invalid official asset: "+path);
 assets[key]={path,sourcePage,sourceRecord:base+".json",sourceField,status:"cached",bytes};
}
artwork.items.push({operator:"Mimino",slug:"mimino",sourcePage,assets});
const roster=await json(dir+"endfieldle-roster.json");
const op=roster.operators.find(x=>x.id==="mimino");
if(op.itemId!=="1994")throw Error("Mimino roster ID conflict");
console.log("MIMINO_OFFICIAL_IDENTITY",JSON.stringify({operator:main.operator,profile:extra.profile,previousFaction:op.faction}));
for(const key of ["rarity","element","class","weaponType"])
 if(main.operator[key]!==undefined&&main.operator[key]!==null&&main.operator[key]!==""){
  op[key]=main.operator[key];
 }
// Preserve the established trivia faction label/code where the official
// tag is an alias or a different classification; both source values remain
// available in the imported profile. Only replace on an exact known match.
const officialFaction=extra.profile.Faction||main.operator.faction;
const matchingFaction=roster.operators.find(row=>row.id!=="mimino"&&row.faction===officialFaction);
if(matchingFaction){op.faction=matchingFaction.faction;op.factionCode=matchingFaction.factionCode;}
if(extra.profile.Race)op.race=extra.profile.Race;
if(extra.profile.Gender)op.gender=extra.profile.Gender;
op.sourceQuality="skport-import";
op.assets={...op.assets,cover:prefix+"cover.webp",splash:prefix+"illustration.webp",portrait:prefix+"cover.webp"};
roster.notes=roster.notes.replace(/On 29 Nov 2026[\s\S]*?Endministrator P4\/P5/, "The public SKPORT catalogue contains 37 operator records. Official public item/info captures are cached for 36/36 locally eligible roster identities, including Mimino (1994, released 16 Dec 2026). Endministrator P4/P5");
const history=await json(cat+"v17-operator-import-report.json");
history.confirmedNew.push({slug:"mimino",id:"1994",status:"imported",snapshot:main.source.snapshot,
 skillRanks:result.skillRanks,talents:result.talents,potentials:result.potentials,promotions:result.promotions,
 assets:Object.values(assets).map(x=>x.path.slice(prefix.length))});
history.pending=history.pending.filter(x=>x.slug!=="mimino");
await save(cat+"operator-official-artwork.json",artwork);
await save(dir+"endfieldle-roster.json",roster);
await save(cat+"v17-operator-import-report.json",history);
console.log("MIMINO_PROFILE_VERIFIED",JSON.stringify({operator:main.operator,profile:extra.profile,skillRanks:result.skillRanks,talents:result.talents,potentials:result.potentials,promotions:result.promotions,assets:Object.keys(assets)}));

const catalog=await json(cat+"items.json"),details=await json(cat+"equipment-details.json");
const item=catalog.items.find(x=>x.id==="1997"&&x.name==="Star of Tomorrow"&&x.categories.includes("Weapons"));
if(!item)throw Error("Weapon catalogue identity mismatch");
const refresh=await json(cat+"v17-skport-sync-report.json");
let captured=null,reason="Public item/info response missing";
const browser=await chromium.launch({headless:true,args:["--no-sandbox","--disable-dev-shm-usage"]});
try{
 const page=await browser.newPage({locale:"en-US",viewport:{width:1440,height:900}});
 page.on("response",async response=>{
  try{
   const u=new URL(response.url());
   if(u.hostname!=="zonai.skport.com"||u.pathname!=="/web/v1/wiki/item/info"||response.status()!==200)return;
   const data=await response.json();
   if(data?.code===0&&String(data.data?.item?.itemId)==="1997")captured=data.data.item;
  }catch{}
 });
 const visit=async url=>{
  try{await page.goto(url,{waitUntil:"domcontentloaded",timeout:45000});await page.waitForTimeout(6000);}
  catch(e){console.log("MIMINO_WEAPON_PAGE_WARNING",String(e.message).slice(0,120))}
 };
 await visit(root+"/catalog?mainTypeId=1&subTypeId=2");
 for(const url of [
  root+"/detail?mainTypeId=1&subTypeId=2&gameEntryId=1997",
  root+"/detail?mainTypeId=1&subTypeId=2&gameEntryId=1997&header=0"
 ]){if(captured)break;await visit(url);}
 if(!captured){
  await visit(root+"/catalog?mainTypeId=1&subTypeId=2&header=0");
  const link=page.getByText("Star of Tomorrow",{exact:true}).first();
  if(await link.count())try{await link.click({timeout:8000});await page.waitForTimeout(8000);}catch{}
 }
 if(captured){
  const detail=normalizeEquipment(captured,{id:item.id,name:item.name,category:"Weapons",iconPath:item.iconPath},main.source.snapshot,{catalog:catalog.items});
  if(detail.status!=="verified")throw Error("Official weapon details incomplete");
  details.weapons=details.weapons.filter(x=>x.id!==item.id);
  details.weapons.push(detail);
  details.weapons.sort((a,b)=>Number(a.id)-Number(b.id));
  const all=[...details.weapons,...details.gear];
  details.coverage={...details.coverage,requested:all.length,parsed:all.length,verified:all.filter(x=>x.status==="verified").length,incomplete:all.filter(x=>x.status!=="verified").length,errors:0,weaponCount:details.weapons.length,gearCount:details.gear.length};
  refresh.addedEquipment=refresh.addedEquipment.filter(x=>x.id!==item.id);
  refresh.addedEquipment.push({id:item.id,name:item.name,kind:"weapon"});
  refresh.equipmentNotYetPublished=refresh.equipmentNotYetPublished.filter(x=>x.id!==item.id);
  await save(cat+"equipment-details.json",details);
  await save(cat+"v17-skport-sync-report.json",refresh);
  reason=null;
 }
}catch(e){reason=String(e.message).slice(0,180)}finally{await browser.close()}
await save(cat+"mimino-skport-import-report.json",{schemaVersion:1,provider:"SKPORT Wiki",snapshot:main.source.snapshot,operator:{id:"1994",status:"verified",sourcePage,skillRanks:result.skillRanks,talents:result.talents,potentials:result.potentials,promotions:result.promotions,assets:Object.keys(assets)},weapon:{id:"1997",name:"Star of Tomorrow",status:reason?"pending":"verified",reason,sourcePage:root+"/detail?mainTypeId=1&subTypeId=2&gameEntryId=1997"}});
console.log("MIMINO_WEAPON_RESULT",JSON.stringify({id:"1997",status:reason?"pending":"verified",reason}));
