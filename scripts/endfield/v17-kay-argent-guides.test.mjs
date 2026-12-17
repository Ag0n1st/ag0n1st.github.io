import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";
import {createHash} from "node:crypto";
const read=path=>readFileSync(path,"utf8");
const json=path=>JSON.parse(read(path));
const catalog=json("src/data/endfield/catalog/items.json");
const roster=json("src/data/endfield/endfieldle-roster.json");
const report=json("src/data/endfield/catalog/v17-skport-sync-report.json");
const imported=json("src/data/endfield/catalog/v17-operator-import-report.json");
const official=json("src/data/endfield/catalog/operator-official-artwork.json");
const en=json("src/data/i18n/en-guide-content.json").guides;
const byId=new Map(catalog.items.map(x=>[x.id,x]));

test("2026-11-29 official SKPORT incremental catalog preserves the original five categories and all new items",()=>{
 assert.equal(catalog.source.provider,"SKPORT Wiki");
 assert.equal(catalog.source.snapshot,"2026-11-29");
 assert.equal(catalog.items.filter(x=>!x.categories.includes("Facilities")&&!x.categories.includes("Gear")).length,820);
 assert.ok(catalog.items.filter(x=>x.categories.includes("Gear")).length>=276);
 assert.equal(byId.size,catalog.items.length,"no numeric ID duplicated");
 assert.deepEqual(report.officialCategoryTotals,{
  Operators:37,Weapons:87,Gear:276,"Item Files":404,"Valuables Stash":292
 });
 assert.equal(report.added.length,138);
 assert.deepEqual(report.added.filter(x=>x.category==="Operators").map(x=>x.name).sort(),["Kay","Mimino"]);
 assert.deepEqual(report.added.filter(x=>x.category==="Weapons").map(x=>x.name).sort(),
  ["Raid Comet","Star of Tomorrow","Sweet Deal"]);
 assert.equal(report.added.filter(x=>x.category==="Gear").length,0,"v1.7 Gear still absent from official SKPORT");
 assert.equal(report.added.filter(x=>x.category==="Item Files").length,64);
 assert.equal(report.added.filter(x=>x.category==="Valuables Stash").length,69);
 for(const [id,name,cat] of [["1993","Kay","Operators"],["1994","Mimino","Operators"],
   ["1995","Raid Comet","Weapons"],["1996","Sweet Deal","Weapons"],["1997","Star of Tomorrow","Weapons"]]){
  const item=byId.get(id);
  assert.equal(item?.name,name);
  assert.ok(item.categories.includes(cat));
  assert.ok(item.iconPath&&existsSync("public"+item.iconPath),"verified local SKPORT icon "+id);
 }
 assert.equal(report.addedEquipment.length,0,"never invent unverified deep weapon or gear stats");
 assert.equal(report.equipmentNotYetPublished.length,3);
 assert.equal(imported.confirmedNew.length,2);
 assert.deepEqual(imported.confirmedNew.map(x=>x.slug).sort(),["argent-flow","kay"]);
 assert.deepEqual(imported.pending.map(x=>x.slug),["mimino"]);
});

test("full official Argent Flow and Kay combat data is cached while future Mimino remains gated",()=>{
 for(const [slug,id] of [["argent-flow","1279"],["kay","1993"]]){
  const data=json("src/data/endfield/operators/"+slug+".json");
  const extra=json("src/data/endfield/operators/"+slug+".extra.json");
  assert.equal(data.source.itemId,id);
  assert.equal(data.skills.length,4);
  assert.equal(data.ranks.length,12);
  assert.ok(data.skills.every(x=>x.upgradeCosts.length===12));
  assert.equal(extra.potentials.length,5);
  assert.ok(extra.talents.length>=2&&extra.promotions.length>=5);
  const art=official.items.find(x=>x.slug===slug);
  assert.ok(art,"official artwork provenance missing "+slug);
  for(const key of ["skport-cover","skport-illustration","skport-skill-basic",
   "skport-skill-battle","skport-skill-combo","skport-skill-ultimate"]){
    const item=art.assets[key];
    assert.ok(item?.path&&existsSync("public"+item.path),"missing local "+slug+" "+key);
    assert.ok(item.sourcePage.includes("wiki.skport.com/endfield/detail"));
  }
 }
 const kay=roster.operators.find(x=>x.id==="kay");
 const mimino=roster.operators.find(x=>x.id==="mimino");
 assert.equal(kay.itemId,"1993");
 assert.equal(kay.availableFrom,"2026-11-25");
 assert.equal(mimino.itemId,"1994");
 assert.equal(mimino.availableFrom,"2026-12-16");
 assert.equal(mimino.race,"Undisclosed");
 assert.equal(mimino.sourceQuality,"skport-catalogue-only");
 assert.ok(!existsSync("src/data/endfield/operators/mimino.json"));
});

test("both new operator guides provide nine complete sections and bilingual source-backed editing",()=>{
 for(const slug of ["kay","argent-flow"]){
  const src=read("src/content/operator-guides/"+slug+".md");
  assert.ok(src.includes("operator: "+slug));
  assert.ok(src.includes("status: published"));
  for(const heading of ["overview:","operatorKit:","skills:","weapons:","equipment:","potentials:","teams:","gameplay:","conclusion:"])
   assert.ok(src.includes("\n"+heading),"missing section "+slug+" "+heading);
  assert.ok(src.includes("sourcePageType: character-profile"),slug+" Datafield profile scenario missing");
  assert.ok(src.includes("sourceNote: \"Datafield\""));
  assert.ok(en[slug],"English editorial overlay missing "+slug);
  for(const key of ["overview","operatorKit","skills","weapons","equipment","potentials","teams","gameplay","conclusion","guideVideo"])
   assert.ok(en[slug][key],"EN section missing "+slug+" "+key);
  assert.equal((src.match(/increaseOverPreviousPercent/g)||[]).length,0,
   "No made-up Datafield potential percentages");
 }
 const kay=read("src/content/operator-guides/kay.md");
 const flow=read("src/content/operator-guides/argent-flow.md");
 for(const id of ["1996","1995","1032","93"])assert.ok(kay.includes('weaponId: "'+id+'"'));
 for(const id of ["1283","1282","48"])assert.ok(flow.includes('weaponId: "'+id+'"'));
 if(!catalog.source.gearSnapshot)assert.ok(kay.includes("v17-frontiers-hvy-steel-plate"),"provisional gear uses distinct slug identities");
 else { const refresh=json("src/data/endfield/catalog/gear-refresh-report.json"); for(const id of Object.values(refresh.kayGearAliases))assert.ok(kay.includes('"'+id+'"')); assert.doesNotMatch(kay,/v17-frontiers-/); }
 const provisional=json("src/data/endfield/catalog/v17-provisional-gear.json");
 assert.equal(provisional.items.length,3);
 assert.ok(provisional.items.every(x=>x.officialNumericId===null&&x.identityStatus==="official-numeric-id-unverified"&&x.rows.length>0));
 assert.ok(!provisional.items.some(x=>byId.has(x.id)));
 assert.equal(en.kay.equipment.builds.length,4);
 assert.ok(flow.includes('items: ["1389", "1390", "338", "365"]'),"confirmed Pulser Labs setup");
 assert.equal((flow.match(/sourcePageType: character-profile/g)||[]).length,2);
 assert.equal((kay.match(/sourcePageType: character-profile/g)||[]).length,1);
 assert.equal(en.kay.weapons.recommendations.length,4);
 assert.equal(en.kay.weapons.comparisons.length,1);
 assert.equal(en["argent-flow"].weapons.comparisons.length,2);
 assert.ok(flow.includes("118.7")&&flow.includes("108.8")&&flow.includes("93.1"));
 assert.ok(kay.includes("108.8")&&kay.includes("98.8")&&kay.includes("92"));
});

test("Minghe is the German Silberfluss route; English Argent Flow and Kay routes share release feed",()=>{
 const feed=read("src/lib/content/guideFeed.ts");
 const locale=read("src/lib/i18n/site.mjs");
 const de=read("src/pages/endfield/operatoren/[slug].astro");
 const enRoutes=read("src/pages/en/endfield/operators/[slug].astro");
 const index=read("src/components/pages/OperatorIndex.astro");
 assert.ok(feed.includes('data.operator==="argent-flow"?"minghe":data.operator'));
 assert.ok(feed.includes('data.operator==="argent-flow"?"Silberfluss":display'));
 assert.ok(locale.includes('"/endfield/operatoren/minghe/":"/en/endfield/operators/argent-flow/"'));
 assert.ok(locale.includes('"/endfield/operatoren/kay/":"/en/endfield/operators/kay/"'));
 assert.ok(de.includes('guide.operator==="argent-flow"?"Silberfluss"'));
 assert.ok(de.includes('entry.data.operator==="argent-flow"?"minghe"'));
 assert.ok(enRoutes.includes("localizeOperatorGuide"));
 assert.ok(index.includes("slugDe:"));
});

test("Kay and Silberfluss have genuine GRYPHLINE square icons and common team resolution",()=>{
 for(const [slug,stem] of [["kay","sweetpie"],["argent-flow","minghe"]]){
  const row=official.items.find(x=>x.slug===slug);
  const asset=row.assets["official-icon"];
  assert.equal(asset.path,"/images/endfield/operators/"+slug+"/official-icon.webp");
  assert.ok(asset.source.startsWith("https://web-static.hg-cdn.com/endfield/official-v4/_next/static/media/"+stem+"."));
  assert.deepEqual(asset.size,[120,120]);
  const bytes=readFileSync("public"+asset.path);
  assert.equal(createHash("sha256").update(bytes).digest("hex"),asset.sha256);
  assert.equal(roster.operators.find(x=>x.id===slug).assets.icon,asset.path);
 }
 const kay=official.items.find(x=>x.slug==="kay");
 assert.ok(existsSync("public"+kay.assets["official-portrait"].path));
 for(const p of ["src/components/pages/EndfieldLeaderboard.astro","src/components/endfield/LeaderboardEventPanel.astro"]){
  assert.ok(read(p).includes("getOperatorTeamIconUrl(member.slug)"));
 }
 const resolver=read("src/lib/endfield/operatorAssets.ts");
 assert.ok(resolver.includes('getOperatorImageUrl(slug,"official-icon")'));
 assert.ok(resolver.includes("roster.operators.find(row=>row.id===slug)?.assets.icon"));
});
