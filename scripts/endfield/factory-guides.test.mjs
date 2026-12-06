import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const read=p=>readFileSync(p,"utf8");
const data=JSON.parse(read("src/data/endfield/factory-guides.json"));
test("Factory guide IDs and regional ordering are editorially fixed",()=>{
 assert.deepEqual(data.regions.map(r=>r.id),["wuling","valley","all"]);
 assert.equal(data.factory.length,16);assert.equal(data.defense.length,7);
 const ids=[data.featured,data.blueprintTutorial,...data.factory,...data.defense].map(v=>v.id);
 assert.equal(new Set(ids).size,25);assert.ok(ids.every(id=>/^[-_A-Za-z0-9]{11}$/.test(id)));
 assert.deepEqual(data.factory.filter(v=>v.region==="wuling").slice(-3).reverse().map(v=>v.id),["ZnroBIjITFE","UUl_G2dXtKY","MuJ17zgjTb8"]);
 assert.deepEqual(data.defense.filter(v=>v.region==="wuling").slice(-3).reverse().map(v=>v.id),["SVjshZanFwc","eo9h-YknWpQ","zRoSCsLRqWI"]);
});
test("Pipe throughput reproduces the supplied reference without assuming every recipe is identical",()=>{
 assert.deepEqual(data.pipeRates.map(r=>[r.count,r.rate]),[[1,120],[2,60],[4,30],[6,20],[12,10]]);
 assert.ok(data.pipeRates.every(r=>r.count*r.rate===120));
 assert.match(read("src/components/pages/EndfieldFactory.astro"),/Hydro mining rigs require water input/);
 assert.match(read("src/components/pages/EndfieldFactory.astro"),/most recipes/);
});
test("Shared bilingual page, opt-in player and full budget coverage",()=>{
 for(const [path,lang] of [["src/pages/endfield/fabrik/index.astro","de"],["src/pages/en/endfield/factory/index.astro","en"]])assert.match(read(path),new RegExp('EndfieldFactory lang="'+lang+'"'));
 assert.doesNotMatch(read("src/components/endfield/FactoryVideo.astro"),/<iframe/);
 assert.match(read("src/components/endfield/factory-client.ts"),/youtube-nocookie\.com\/embed/);
 assert.match(read("scripts/endfield/check-budget.mjs"),/src\/components\/pages\/EndfieldFactory\.astro/);
 assert.match(read("scripts/endfield/check-budget.mjs"),/src\/styles\/endfield-factory\.css/);
});

test("Community blueprint entries require explicit attribution, region and server metadata",()=>{
 for(const bp of data.blueprints){assert.ok(bp.id&&bp.titleDe&&bp.titleEn&&bp.author&&bp.code&&bp.version&&bp.goalDe&&bp.goalEn);assert.ok(["NA/EU","Asia"].includes(bp.server));assert.ok(data.regions.some(r=>r.id===bp.region&&r.id!=="all"));assert.match(bp.image,/^\/images\/endfield\//);}
 assert.match(read("src/components/endfield/factory-client.ts"),/navigator.clipboard.writeText/);
});

test("Independent purity disclaimer explains double output and half the facilities in both languages",()=>{
 const low=data.pipeRates.find(r=>r.kind==="low"),high=data.pipeRates.find(r=>r.kind==="high");
 assert.equal(high.rate/low.rate,2);assert.equal(low.count/high.count,2);assert.equal(6*low.rate,60);
 const page=read("src/components/pages/EndfieldFactory.astro");
 assert.match(page,/<aside class="factory-note factory-purity-note" data-purity-note/);
 assert.match(page,/12 Anlagen für 120\/min/);assert.match(page,/6 Anlagen für 120\/min/);
 assert.match(page,/12 facilities for 120\/min/);assert.match(page,/6 facilities for 120\/min/);
 assert.match(page,/\+100 %/);assert.match(page,/\+100%/);
});

test("Personal factory approach does not carry a self-feature label",()=>{
 const page=read("src/components/pages/EndfieldFactory.astro");
 assert.doesNotMatch(page,/FEATURED · AG0N1ST/);
 assert.match(page,/Meine Herangehensweise beim Fabrikausbau/);
 assert.match(page,/FEATURED CREATOR<\/span><h2>KyoStinV/);
});
