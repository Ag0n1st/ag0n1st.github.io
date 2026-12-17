import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";
import {createHash} from "node:crypto";
import {parseGearCatalogue,identifyDelta,matchKayGear} from "./sync-skport-gear.mjs";
const read=p=>JSON.parse(readFileSync(p,"utf8"));
const root="src/data/endfield/catalog/";
test("Official gear refresh is additive and rejects missing or conflicting identities",()=>{
 const cover="https://static.skport.com/image/test.png";
 const row={id:"42",name:"New Gear",coverUrl:cover};
 const captures=[{params:{typeMainId:"1",typeSubId:"4"},catalog:[{id:1,typeSub:[{id:4,name:"Gear",items:[{itemId:42,name:row.name,brief:{cover}}]}]}]}];
 assert.deepEqual(parseGearCatalogue(captures),[row]);assert.throws(()=>parseGearCatalogue([]));
 assert.deepEqual(identifyDelta({items:[]},[row]),[row]);
 assert.throws(()=>identifyDelta({items:[{id:"42",name:"Other",categories:["Weapons"]}]},[row]),/conflict/);
 assert.deepEqual(identifyDelta({items:[{id:"42",name:"Old name",categories:["Gear"]}]},[row]),[],"Existing names stay unchanged pending separate verification");
 assert.throws(()=>identifyDelta({items:[{id:"42",name:row.name,categories:["Gear"]}]},[]),/remove/);
});
test("Kay provisional identities resolve only to unique official detail matches",()=>{
 const p={id:"v17-foo",name:"Foo",slot:"Kit",gearSet:"Frontiers",level:70};
 const g={id:"42",name:"Foo",gearSlot:"Kit",setName:"Frontiers",level:70,status:"verified"};
 assert.deepEqual(matchKayGear([p],[g]),{"v17-foo":"42"});
 assert.throws(()=>matchKayGear([p],[{...g,gearSlot:"Armor"}]),/unique/);
 assert.throws(()=>matchKayGear([p],[g,{...g,id:"43"}]),/unique/);
});
test("Imported Gear assets, verified official tables, recipes and Kay DE/EN references agree",()=>{
 const cat=read(root+"items.json");
 if(!cat.source.gearSnapshot)return;
 const report=read(root+"gear-refresh-report.json"),details=read(root+"equipment-details.json"),terms=read("src/data/endfield/terminology.json"),en=read("src/data/i18n/en-guide-content.json").guides.kay.equipment;
 assert.equal(report.officialGearCount,cat.categories.find(x=>x.name==="Gear").count);
 assert.equal(details.gear.length,report.officialGearCount);
 assert.equal(new Set(details.gear.map(x=>x.id)).size,details.gear.length);
 for(const row of report.added){
  const item=cat.items.find(x=>x.id===row.id),g=details.gear.find(x=>x.id===row.id);
  assert.ok(item&&g&&g.status==="verified"&&g.stats.some(t=>t.tables.length),row.name);
  assert.equal(g.iconPath,item.iconPath);
  const bytes=readFileSync("public"+item.iconPath);assert.equal(bytes.toString("ascii",8,12),"WEBP");
  assert.equal(createHash("sha256").update(bytes).digest("hex"),row.sha256);
  assert.equal(terms.itemsById[row.id].en,item.name);
  if(g.recipeStatus==="verified")assert.ok(g.standardRecipe.materials.every(m=>cat.items.some(x=>x.id===m.id)&&m.count>0));
 }
 for(const id of Object.values(report.kayGearAliases)){
  assert.ok(details.gear.some(g=>g.id===id&&g.status==="verified"));
  assert.ok(en.builds.some(b=>b.items.includes(id)));
  assert.ok(readFileSync("src/content/operator-guides/kay.md","utf8").includes('"'+id+'"'));
 }
});
