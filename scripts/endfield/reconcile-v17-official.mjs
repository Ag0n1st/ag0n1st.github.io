#!/usr/bin/env node
/**
 * One-off public SKPORT v1.7 reconciliation. No guessed item IDs, credentials,
 * private endpoints or new source-dependent values for unavailable entries.
 * Usage: node scripts/endfield/reconcile-v17-official.mjs prepare|finalize
 */
import {readFile,writeFile,stat} from "node:fs/promises";
const root="src/data/endfield/";
const json=async p=>JSON.parse(await readFile(p,"utf8"));
const save=async(p,v)=>writeFile(p,JSON.stringify(v,null,2)+"\n");
const date=new Date().toISOString().slice(0,10);
const rosterPath=root+"endfieldle-roster.json";
const catPath=root+"catalog/items.json";
const reportPath=root+"catalog/operator-public-import-report.json";
const artPath=root+"catalog/operator-official-artwork.json";
const targets=["argent-flow","kay"];
const arg=process.argv[2];
const cat=await json(catPath);
const roster=await json(rosterPath);
const lookup=cat.items.filter(x=>x.categories.includes("Operators"));
if(arg==="prepare"){
  const matches=lookup.filter(x=>/^Kay$/i.test(x.name));
  if(matches.length!==1||!/^\d+$/.test(matches[0].id))throw Error("Kay not uniquely present in official SKPORT Operators catalogue: "+JSON.stringify(matches.map(x=>x.id)));
  const kay=matches[0];
  if(roster.operators.some(x=>x.itemId===kay.id&&x.id!=="kay"))throw Error("Official Kay ID collides with an existing operator");
  if(!roster.operators.some(x=>x.id==="kay")){
    roster.operators.push({id:"kay",itemId:kay.id,name:"Kay",rarity:6,gender:"Female",
      race:"Undisclosed",faction:"Undisclosed",factionCode:"unknown",
      element:"Nature",class:"Vanguard",weaponType:"Polearm",releaseVersion:"v1.7",
      assets:{icon:kay.iconPath},sourceQuality:"pending-public-profile"});
  }
  const argent=roster.operators.find(x=>x.id==="argent-flow");
  if(!argent||argent.itemId!=="1279")throw Error("Argent Flow official ID changed");
  await save(rosterPath,roster);
  console.log("V17_OFFICIAL_OPERATOR_DISCOVERY",JSON.stringify({kay:{id:kay.id,name:kay.name,icon:kay.iconPath},argent:{id:argent.itemId,name:argent.name},catalogueCount:cat.items.length}));
}else if(arg==="finalize"){
  const imported=await json(reportPath);
  const previous=await json("/tmp/endfield-v17-original-report.json");
  const artwork=await json(artPath);
  const importedResults=imported.results.filter(row=>row.status==="imported");
  if(importedResults.length!==2||targets.some(id=>!importedResults.some(x=>x.slug===id)))
    throw Error("Expected both real official operator captures, got "+JSON.stringify(imported.results.map(x=>[x.slug,x.status,x.reason])));
  for(const slug of targets){
    const main=await json(root+"operators/"+slug+".json");
    const extra=await json(root+"operators/"+slug+".extra.json");
    const op=roster.operators.find(x=>x.id===slug);
    if(!op||main.operator.id!==op.itemId||extra.source.itemId!==op.itemId||
       main.skills.length!==4||main.skills.some(x=>x.upgradeCosts.length!==12)||
       extra.potentials.length!==5)throw Error("Official profile incomplete: "+slug);
    const paths={cover:"/images/endfield/operators/"+slug+"/cover.webp",
      splash:"/images/endfield/operators/"+slug+"/illustration.webp"};
    for(const path of Object.values(paths))if((await stat("public"+path)).size<100)throw Error("Missing SKPORT artwork "+path);
    Object.assign(op.assets,paths);
    if(slug==="kay"){
      const icon=lookup.find(x=>x.id===op.itemId)?.iconPath;
      if(icon)op.assets.icon=icon;
      // Native SKPORT vertical illustration, not an invented official portrait.
      op.assets.portrait=paths.splash;
    }
    if(main.operator.rarity)op.rarity=main.operator.rarity;
    if(main.operator.element)op.element=main.operator.element;
    if(main.operator.class)op.class=main.operator.class;
    if(main.operator.weaponType)op.weaponType=main.operator.weaponType;
    if(main.operator.faction)op.faction=main.operator.faction;
    if(extra.profile?.Race)op.race=extra.profile.Race;
    if(extra.profile?.Gender)op.gender=extra.profile.Gender;
    op.sourceQuality="skport-import";
    const row=artwork.items.find(x=>x.slug===slug);
    const result=row??{slug,operator:slug==="kay"?"Kay":"Argent Flow",sourcePage:"https://wiki.skport.com/endfield/detail?mainTypeId=1&subTypeId=1&gameEntryId="+op.itemId,assets:{}};
    const base="/images/endfield/operators/"+slug+"/";
    const assets=[
      ["skport-cover","cover.webp","operator.coverUrl"],
      ["skport-illustration","illustration.webp","operator.illustrationUrl"],
      ...["basic","battle","combo","ultimate"].map(slot=>["skport-skill-"+slot,"skills/skill-"+slot+".webp","skills."+slot+".iconUrl"])
    ];
    for(const [key,filename,field] of assets){
      const path=base+filename;
      const st=await stat("public"+path);
      if(st.size<100)throw Error("Official image missing "+path);
      result.assets[key]={path,sourcePage:"https://wiki.skport.com/endfield/detail?mainTypeId=1&subTypeId=1&gameEntryId="+op.itemId,sourceRecord:root+"operators/"+slug+".json",
        sourceField:field,status:"cached",bytes:st.size};
    }
    if(!row)artwork.items.push(result);
  }
  const added=importedResults.flatMap(row=>row.images.filter(x=>x.status==="saved"));
  previous.catalogueOperators=roster.operators.length;
  previous.newOfficialCaptures+=importedResults.length;
  previous.currentOfficialCaptures+=importedResults.length;
  previous.results.push(...importedResults);
  previous.newOptimizedWebPs+=added.length;
  previous.unreleasedNotImported=[];
  previous.snapshot=date;
  previous.runHistory.push({date,attempted:2,imported:2,source:"Public v1.7 browser import"});
  roster.notes="Now "+roster.operators.length+" distinct operator identities with "+previous.currentOfficialCaptures+
    " official public SKPORT profile pairs (including Argent Flow and Kay as of "+date+"). "+
    "Endministrator P4/P5 effects remain undisclosed by SKPORT; Arcane retains independent WILL variants. "+
    "sourceQuality is a historical indicator for curated trivia, not a guarantee that all operator art is available. "+
    "Release versions are editorially confirmed, not inferred from wiki profiles.";
  await save(rosterPath,roster);
  await save(reportPath,previous);
  await save(artPath,artwork);
  console.log("V17_OFFICIAL_PROFILE_FINALIZED",JSON.stringify({new:importedResults.map(x=>({slug:x.slug,id:x.id,skills:x.skillRanks.length,potentials:x.potentials,images:x.images.length})),
    totalProfiles:previous.currentOfficialCaptures,rosterCount:roster.operators.length,artworkCount:artwork.items.length,addedWebPs:added.length,catalogueCounts:cat.categories}));
}else{
  throw Error("Usage: node scripts/endfield/reconcile-v17-official.mjs prepare|finalize");
}
