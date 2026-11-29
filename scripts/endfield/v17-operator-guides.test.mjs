import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync,existsSync,statSync} from "node:fs";
import {englishPath,germanPath} from "../../src/lib/i18n/site.mjs";
const read=p=>readFileSync(p,"utf8");
const json=p=>JSON.parse(read(p));
const catalog=json("src/data/endfield/catalog/items.json");
const roster=json("src/data/endfield/endfieldle-roster.json");
const translated=json("src/data/i18n/en-guide-content.json").guides;
const expected={Operators:37,Weapons:87,Gear:276,"Item Files":404,"Valuables Stash":292};
test("public SKPORT November 2026 catalog covers new weapons, item files and Kay/Mimino identities",()=>{
 assert.equal(catalog.source.provider,"SKPORT Wiki");
 for(const [name,n] of Object.entries(expected))assert.equal(catalog.categories.find(c=>c.name===name).count,n,name);
 assert.equal(catalog.items.length,1096);
 for(const [name,id] of [["Kay","1993"],["Mimino","1994"],["Sweet Deal","1996"],["Raid Comet","1995"]]){
  const row=catalog.items.find(x=>x.id===id);
  assert.equal(row?.name,name);
  assert.ok(row?.iconPath&&existsSync("public"+row.iconPath),"Official icon missing: "+name);
 }
 assert.equal(roster.operators.length,35);
 assert.ok(!roster.operators.some(x=>x.id==="mimino"),"Mimino is catalogued but has no verified public skill profile; do not invent it");
 for(const [slug,id] of [["argent-flow","1279"],["kay","1993"]]){
  const entry=roster.operators.find(x=>x.id===slug);
  const main=json("src/data/endfield/operators/"+slug+".json");
  const extra=json("src/data/endfield/operators/"+slug+".extra.json");
  assert.equal(main.source.itemId,id);assert.equal(extra.source.itemId,id);
  assert.equal(main.source.snapshot,"2026-11-29");
  assert.equal(main.operator.slug,slug);
  assert.deepEqual(main.skills.map(x=>x.slot),["basic","battle","combo","ultimate"]);
  for(const skill of main.skills){
   assert.equal(skill.upgradeCosts.length,12,slug+" rank count");
   assert.ok(skill.description,slug+" official skill description");
   assert.ok(existsSync("public/images/endfield/operators/"+slug+"/skills/skill-"+skill.slot+".webp"));
  }
  assert.equal(extra.potentials.length,5);
  assert.equal(entry.assets.cover,"/images/endfield/operators/"+slug+"/cover.webp");
  assert.equal(entry.assets.splash,"/images/endfield/operators/"+slug+"/illustration.webp");
  assert.ok(statSync("public"+entry.assets.cover).size>100);
  assert.ok(statSync("public"+entry.assets.splash).size>100);
 }
});
test("Silberfluss uses its /minghe route and retains official internal Argent Flow data and EN name",()=>{
 const routes=read("src/lib/i18n/site.mjs");
 const de=read("src/pages/endfield/operatoren/[slug].astro");
 const en=read("src/pages/en/endfield/operators/[slug].astro");
 const index=read("src/components/pages/OperatorIndex.astro");
 const feed=read("src/lib/content/guideFeed.ts");
 const xml=read("src/pages/sitemap.xml.ts");
 assert.equal(englishPath("/endfield/operatoren/minghe/"),"/en/endfield/operators/minghe/");
 assert.equal(germanPath("/en/endfield/operators/minghe/"),"/endfield/operatoren/minghe/");
 assert.equal(englishPath("/endfield/operatoren/kay/"),"/en/endfield/operators/kay/");
 assert.match(routes,/operatoren\/minghe/);
 assert.match(de,/operatorName = guide\.operator==="argent-flow"\?"Silberfluss"/);
 assert.match(de,/params: \{ slug: entry\.data\.operator==="argent-flow"\?"minghe"/);
 assert.match(en,/entry\.data\.operator==="argent-flow"\?"minghe"/);
 assert.match(index,/operator\.assetSlug/);
 assert.match(index,/l\("Silberfluss","Argent Flow"\)/);
 assert.match(feed,/const publicSlug=data\.operator==="argent-flow"\?"minghe"/);
 assert.match(xml,/guide\.data\.operator==="argent-flow"\?"minghe"/);
});
test("both published guides use the shared nine sections with bilingual prose and Datafield existing weapon comparisons",()=>{
 for(const slug of ["argent-flow","kay"]){
  const guide=read("src/content/operator-guides/"+slug+".md");
  assert.match(guide,/status: published/);
  assert.match(guide,/listedAt: 2026-11-29/);
  assert.match(guide,/sourcePageType: character-profile/);
  assert.match(guide,/sourceNote: "Datafield"/);
  assert.match(guide,/snapshotDate: "2026-11-29"/);
  assert.match(guide,/skills:/);
  for(const section of ["overview:","operatorKit:","weapons:","equipment:","potentials:","teams:","gameplay:","conclusion:"])
   assert.ok(guide.includes("\n"+section),"guide section "+slug+":"+section);
  assert.ok(translated[slug],"no EN guide "+slug);
  for(const section of ["overview","operatorKit","skills","weapons","equipment","potentials","teams","gameplay","conclusion","guideVideo"])
   assert.ok(translated[slug][section],"missing bilingual "+slug+"."+section);
  assert.ok(translated[slug].overview.summary.length>90);
  assert.ok(translated[slug].operatorKit.playstyle.length>100);
  assert.ok(translated[slug].conclusion.verdict.length>70);
 }
 const argent=read("src/content/operator-guides/argent-flow.md");
 const kay=read("src/content/operator-guides/kay.md");
 assert.match(argent,/referenceWeaponId: "1283"/);
 assert.match(argent,/performancePercent: 118\.7/);
 assert.match(argent,/performancePercent: 91\.3/);
 assert.match(argent,/members: \[argent-flow, arcane, antal, gilberta\]/);
 assert.match(kay,/referenceWeaponId: "1996"/);
 assert.match(kay,/performancePercent: 108\.8/);
 assert.match(kay,/performancePercent: 98\.8/);
 assert.match(kay,/builds: \[\]/);
 assert.match(kay,/v1\.7-Teile/);
 assert.match(kay,/members: \[typhoeus, kay, arcane, xaihi\]/);
 assert.doesNotMatch(kay,/metaSummary:/);
});
