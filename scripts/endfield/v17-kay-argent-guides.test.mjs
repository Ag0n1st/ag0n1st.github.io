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
 assert.equal(catalog.source.snapshot,"2026-12-17");
 assert.equal(catalog.items.filter(x=>!x.categories.includes("Facilities")).length,1149);
 assert.equal(byId.size,catalog.items.length,"no numeric ID duplicated");
 assert.deepEqual(report.officialCategoryTotals,{
  Operators:37,Weapons:87,Gear:291,"Item Files":432,"Valuables Stash":302
 });
 assert.equal(report.added.length,191);
 assert.deepEqual(report.added.filter(x=>x.category==="Operators").map(x=>x.name).sort(),["Kay","Mimino"]);
 assert.deepEqual(report.added.filter(x=>x.category==="Weapons").map(x=>x.name).sort(),
  ["Raid Comet","Star of Tomorrow","Sweet Deal"]);
 assert.equal(report.added.filter(x=>x.category==="Gear").length,15,"15 officially imported v1.7 gear pieces");
 assert.equal(report.added.filter(x=>x.category==="Item Files").length,92);
 assert.equal(report.added.filter(x=>x.category==="Valuables Stash").length,79);
 for(const [id,name,cat] of [["1993","Kay","Operators"],["1994","Mimino","Operators"],
   ["1995","Raid Comet","Weapons"],["1996","Sweet Deal","Weapons"],["1997","Star of Tomorrow","Weapons"]]){
  const item=byId.get(id);
  assert.equal(item?.name,name);
  assert.ok(item.categories.includes(cat));
  assert.ok(item.iconPath&&existsSync("public"+item.iconPath),"verified local SKPORT icon "+id);
 }
 assert.equal(report.addedEquipment.length,22);
 assert.deepEqual(report.addedEquipment.filter(x=>x.kind==="gear").map(x=>Number(x.id)).sort((a,b)=>a-b),Array.from({length:15},(_,i)=>2048+i));
 assert.deepEqual(report.equipmentNotYetPublished,[]);
 assert.equal(imported.confirmedNew.length,3);
 assert.deepEqual(imported.confirmedNew.map(x=>x.slug).sort(),["argent-flow","kay","mimino"]);
 assert.deepEqual(imported.pending,[]);
});

test("full official Argent Flow, Kay and Mimino combat data is cached",()=>{
 for(const [slug,id] of [["argent-flow","1279"],["kay","1993"],["mimino","1994"]]){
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
 assert.equal(mimino.race,"Feline");
 assert.equal(mimino.sourceQuality,"skport-import");
 assert.ok(existsSync("src/data/endfield/operators/mimino.json"));
 assert.ok(existsSync("src/content/operator-guides/mimino.md"),"Published after editorial approval");
 assert.ok(en.mimino);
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
 assert.ok(!kay.includes("v17-frontiers-"),"Kay uses official numeric identities");
 const provisional=json("src/data/endfield/catalog/v17-provisional-gear.json");
 assert.equal(provisional.items.length,3);
 assert.ok(provisional.items.every(x=>x.officialNumericId===null&&x.identityStatus==="official-numeric-id-unverified"&&x.rows.length>0));
 assert.ok(!provisional.items.some(x=>byId.has(x.id)));
 assert.equal(en.kay.equipment.builds.length,5);
 const expectedBuilds=[["2057","2055","2052","1237"],["310","2055","2052","1237"],["310","2055","302","1237"],["2057","2055","2052","1384"],["1117","1123","1120","1120"]];
 assert.deepEqual(en.kay.equipment.builds.map(x=>x.items),expectedBuilds);
 assert.deepEqual(en.kay.equipment.builds.map(x=>x.id),["signature","frontiers-energy","frontiers-damage","frontiers-rift","aic-transition"]);
 assert.equal(en.kay.equipment.builds[1].metaTag,"balanced");
 assert.equal(en.kay.equipment.builds[2].metaTag,"max-dmg");
 assert.deepEqual([...kay.matchAll(/items: (\[[^\n]+\])/g)].slice(0,5).map(x=>JSON.parse(x[1])),expectedBuilds);
 assert.equal(en.kay.overview.featuredBuildId,"frontiers-energy");
 assert.deepEqual(en.kay.weapons.recommendations.map(x=>x.weaponId),["1996","1995","1032","93"]);
 assert.equal(en.kay.weapons.recommendations[0].category,"bis");
 assert.equal(en.kay.weapons.recommendations[1].speciallyRecommended,true);
 assert.equal(en.kay.weapons.recommendations.filter(x=>x.speciallyRecommended).length,1);
 assert.ok(kay.indexOf('weaponId: "1996"')<kay.indexOf('weaponId: "1995"'));
 assert.match(kay,/weaponId: "1995"\s+category: "bp"\s+speciallyRecommended: true/);
 assert.equal((kay.match(/speciallyRecommended: true/g)||[]).length,1);
 const equipment=json("src/data/endfield/catalog/equipment-details.json");
 for(const ids of expectedBuilds) for(const id of ids){const row=equipment.gear.find(x=>x.id===id);assert.equal(row?.status,"verified");assert.equal(row.recipeStatus,"verified");assert.ok(existsSync("public"+byId.get(id).iconPath));}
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

test("Mimino's official source capture includes all 12 skill ranks and the complete Star of Tomorrow weapon",()=>{
 const main=json("src/data/endfield/operators/mimino.json");
 const extra=json("src/data/endfield/operators/mimino.extra.json");
 const proof=json("src/data/endfield/catalog/mimino-skport-import-report.json");
 const equipment=json("src/data/endfield/catalog/equipment-details.json");
 const weapon=equipment.weapons.find(x=>x.id==="1997");
 assert.equal(main.operator.rarity,5);
 assert.equal(main.operator.element,"Physical");
 assert.equal(main.operator.class,"Supporter");
 assert.equal(main.operator.weaponType,"Handcannon");
 assert.equal(main.operator.faction,"UWST");
 assert.equal(extra.profile.Faction,"UWST");
 assert.equal(roster.operators.find(x=>x.id==="mimino").factionCode,"uwst");
 assert.ok(main.skills.every(x=>x.metrics.every(m=>m.length===13)));
 assert.deepEqual(proof.operator.skillRanks,[12,12,12,12]);
 assert.equal(proof.operator.status,"verified");
 assert.equal(proof.weapon.status,"verified");
 assert.equal(proof.weapon.reason,null);
 assert.equal(weapon.name,"Star of Tomorrow");
 assert.equal(weapon.weaponType,"Handcannon");
 assert.equal(weapon.rarity,"5★");
 assert.equal(weapon.status,"verified");
 assert.equal(weapon.source.itemId,"1997");
 assert.equal(weapon.source.provider,"SKPORT Wiki");
 assert.ok(weapon.attributes.length&&weapon.tuning.length===6&&weapon.details.length&&weapon.potentials.length);
 assert.ok(existsSync("public"+weapon.iconPath));
 assert.equal(equipment.coverage.weaponCount,87);
 assert.equal(equipment.coverage.verified,378);
});

test("Mimino guide preserves approved priorities, 5-star build and seven teams",()=>{
 const g=en.mimino;
 assert.deepEqual(g.skills.priority.order,["combo","battle","ultimate","basic"]);
 assert.deepEqual(g.skills.priority.comparisons,[">","=",">"]);
 assert.equal(g.skills.priority.targetLevels.basic,"1");
 assert.deepEqual(g.overview.ratings,{difficulty:1,flexibility:3,accessibility:3});
 assert.equal(g.overview.accessibilityOverride,true);
 assert.deepEqual(g.equipment.builds[0].items,["1134","2051","1136","1388"]);
 assert.equal(g.weapons.recommendations[0].weaponId,"1997");
 assert.equal(g.teams.meta.length,4);assert.equal(g.teams.more.length,3);
 assert.deepEqual(g.teams.meta.filter(x=>x.tags.includes("f2p")).map(x=>x.id),["endmin-pog","endmin-lifeng"]);
 assert.ok(g.teams.more.every(x=>x.tags.includes("experimental")));
 const de=read("src/content/operator-guides/mimino.md");
 assert.match(de,/status: published/);assert.match(de,/releaseDate: 2026-12-16/);
 assert.ok(de.includes("600 Wille")&&de.includes("24,2 %"));
  assert.ok(de.includes('"items":["1134","2051","1136","1388"]'));
  const gear=json("src/data/endfield/catalog/equipment-details.json").gear;
  const pieces=g.equipment.builds[0].items.map(id=>gear.find(x=>x.id===id));
  assert.equal(pieces.slice(0,3).filter(x=>x.setName==="Eternal Xiranite").length,3);
  assert.equal(pieces[3].name,"Pulser Labs Armor Slab");
  assert.equal(pieces[3].gearSlot,"Kit");
  assert.deepEqual(pieces[3].stats[0].tables[0].rows.slice(1).map(x=>x.cells[0]),["Will","Strength","ULT Efficiency"]);
 for(const row of [...g.teams.meta,...g.teams.more]) for(const slug of row.members) assert.ok(roster.operators.some(x=>x.id===slug),slug);
});

test("Mimino has official portrait, square icon and horizontal banner",()=>{
 const row=roster.operators.find(x=>x.id==='mimino');
 const manifest=official.items.find(x=>x.slug==='mimino');
 for(const field of ['icon','portrait','banner','cover','splash']) assert.ok(existsSync('public'+row.assets[field]),field);
 for(const key of ['official-icon','official-portrait','skport-illustration']) assert.ok(manifest.assets[key]);
});

test("Mimino has German skill text and preserved English source metrics",()=>{
 const loc=json('src/data/endfield/locales/de/mimino.json');
 assert.equal(loc.sourceSnapshot,'2026-12-17');
 assert.deepEqual(Object.keys(loc.skills),['basic','battle','combo','ultimate']);
 assert.ok(Object.values(loc.skills).every(x=>x.description.length>100));
});
