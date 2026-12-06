import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";
import {createHash} from "node:crypto";
import {parseFacilities,mergeFacilities} from "./sync-skport-facilities.mjs";
const read=p=>JSON.parse(readFileSync(p,"utf8"));
const cover="https://static.skport.com/image/test.png";
const sample={id:"5000",name:"Test Facility",coverUrl:cover};
const source=[{params:{typeMainId:"1",typeSubId:"5"},catalog:[{id:1,typeSub:[{id:5,name:"Facilities",items:[{itemId:5000,name:"Test Facility",brief:{cover}}]}]}]}];
test("Facilities refresh accepts only official category 5 and validated CDN images",()=>{
 assert.deepEqual(parseFacilities(source),[sample]);assert.throws(()=>parseFacilities([]),/nonempty/);
 const broken=structuredClone(source);broken[0].catalog[0].typeSub[0].items[0].brief.cover="https://example.com/image.png";assert.throws(()=>parseFacilities(broken),/Incomplete/);
});
test("Facilities merge is additive, preserves unrelated records, rejects collisions and truncated responses",()=>{
 const old={source:{snapshot:"old"},categories:[{name:"Gear",count:1}],items:[{id:"1",name:"Gear",categories:["Gear"]}]};
 const result=mergeFacilities(old,[sample],"2026-12-06");
 assert.deepEqual(result.items[0],old.items[0]);assert.equal(result.source.snapshot,"old");assert.equal(result.items[1].iconPath,"/images/endfield/facilities/5000.webp");
 assert.throws(()=>mergeFacilities(result,[],"next"),/remove/);assert.throws(()=>mergeFacilities(old,[{...sample,id:"1"}],"next"),/collides/);
});
test("Imported Facilities have canonical IDs, source, local WebPs and editable terminology",()=>{
 const cat=read("src/data/endfield/catalog/items.json"),category=cat.categories.find(x=>x.name==="Facilities");
 if(!category){assert.ok(!existsSync("src/data/endfield/catalog/facilities-sync-report.json"));return;}
 const report=read("src/data/endfield/catalog/facilities-sync-report.json"),terms=read("src/data/endfield/terminology.json");
 const rows=cat.items.filter(x=>x.categories.includes("Facilities"));
 assert.equal(category.officialId,"5");assert.equal(rows.length,category.count);assert.equal(rows.length,report.count);
 for(const row of rows){const a=report.assets.find(x=>x.id===row.id);assert.ok(a);assert.equal(row.iconPath,"/images/endfield/facilities/"+row.id+".webp");assert.equal(a.coverUrl,row.coverUrl);const bytes=readFileSync("public"+row.iconPath);assert.equal(bytes.toString("ascii",8,12),"WEBP");assert.equal(createHash("sha256").update(bytes).digest("hex"),a.sha256);assert.ok(terms.itemsById[row.id]?.de&&terms.itemsById[row.id]?.en);}
});

test("Quick tips refer to confirmed official machine IDs when Facilities are available",()=>{
 const cat=read("src/data/endfield/catalog/items.json");
 if(!cat.categories.some(x=>x.name==="Facilities"))return;
 for(const [id,name] of [["815","Pipe"],["153","Fluid Pump"],["169","Refining Unit"],["750","Hydro Mining Rig"],["1082","Gas Extractor"]]){
  const item=cat.items.find(x=>x.id===id);
  assert.equal(item?.name,name);assert.ok(item.categories.includes("Facilities"));assert.ok(existsSync("public"+item.iconPath));
 }
});
