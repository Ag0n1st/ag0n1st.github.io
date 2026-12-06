import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";
import {createHash} from "node:crypto";
import {rankChallengeBossRuns} from "../../src/lib/endfield/leaderboardRanking.mjs";
import {validateLeaderboardEntries} from "../../src/lib/endfield/leaderboardContentValidation.mjs";
import {eventState} from "../../src/lib/endfield/eventLifecycle.mjs";
const read=p=>readFileSync(p,"utf8");
const event={eventId:"tyranny",slug:"tyranny",kind:"boss-challenge",bosses:["triaggelos","nefarith"],challengePhase:8,version:"v1.7",startsOn:"2026-12-02",endsOn:"2027-01-06",rules:[{id:"phase"}]};
const team=["typhoeus","arcane","kay","liino"].map(slug=>({slug,potential:0}));
const run=(id,boss,time,other={})=>({id,runId:id,slug:"events/tyranny/"+id,playerId:id,discordName:id,eventId:"tyranny",boss,time,challengePhase:8,version:"v1.7",eligibleForCommunity:false,status:"verified",video:"https://youtu.be/t3lPZ8COQSs",team,...other});
test("TYRANNY time rankings isolate event, boss, phase, patch and player; exclude demos",()=>{
 const a=[run("a","nefarith","06:37"),run("a2","nefarith","05:15",{playerId:"a"}),run("b","nefarith","05:15"),run("t","triaggelos","00:12"),run("general","nefarith","00:01",{eventId:undefined}),run("other","nefarith","00:02",{eventId:"other"}),run("phase","nefarith","00:03",{challengePhase:7}),run("patch","nefarith","00:04",{version:"v1.6"}),run("demo","nefarith","00:05",{status:"demo"}),run("global","nefarith","00:06",{eligibleForCommunity:true})];
 assert.deepEqual(rankChallengeBossRuns(a,{eventId:"tyranny",boss:"nefarith",version:"v1.7",phase:8}).map(x=>[x.id,x.rank]),[["a2",1],["b",1]]);
 assert.deepEqual(rankChallengeBossRuns(a,{eventId:"tyranny",boss:"triaggelos",version:"v1.7",phase:8}).map(x=>x.id),["t"]);
});
test("TYRANNY validation forbids promotion to any general leaderboard",()=>{
 const base=run("a","nefarith","06:37");
 const check=record=>validateLeaderboardEntries({events:[event],runs:[record],bossSlugs:["triaggelos","nefarith","si"],operatorSlugs:team.map(x=>x.slug)});
 assert.doesNotThrow(()=>check(base));
 for(const override of [{eligibleForCommunity:true},{eligibleForCommunity:undefined},{challengePhase:undefined},{challengePhase:7},{boss:"si"},{points:10},{ccWeek:1},{eventId:undefined}])assert.throws(()=>check({...base,...override}));
 const page=read("src/components/pages/EndfieldLeaderboard.astro");
 assert.match(page,/event\.id===run\.eventId&&event\.kind==="boss"/);
});
test("TYRANNY dates, shared bilingual leaderboard, demo and original artwork path",()=>{
 const md=read("src/content/leaderboard-events/tyranny.md");
 for(const value of ["bosses: [triaggelos, nefarith]","challengePhase: 8",'startsOn: "2026-12-02"','endsOn: "2027-01-06"','time: "06:37"',"https://youtu.be/t3lPZ8COQSs?is=pOIjVImp2-oJcrx1","Phase VIII","Keine Potenzialbeschränkung","No potential restrictions"])assert.ok(md.includes(value),value);
 assert.equal(eventState(event,"2027-01-06"),"active");
 assert.equal(eventState(event,"2027-01-07"),"archived");
 for(const prefix of ["","en/"]){
  assert.ok(existsSync("src/pages/"+prefix+"endfield/leaderboard/index.astro"));
  assert.ok(!existsSync("src/pages/"+prefix+"endfield/leaderboard/event/tyranny/index.astro"));
 }
 assert.ok(!existsSync("src/components/pages/TyrannyLeaderboard.astro"));
 assert.doesNotMatch(read("src/lib/i18n/site.mjs"),/leaderboard\/event\/tyranny/);
 const panel=read("src/components/endfield/LeaderboardEventPanel.astro");
 assert.match(panel,/!archived&&event\.challengeDemo\?\.boss===boss\.slug/);
 assert.match(panel,/data-challenge-boss-rows/);
 assert.doesNotMatch(panel,/cl-event-detail-link|standalone|eventPath/);
 const asset="public/images/endfield/leaderboard/tyranny.webp";
 if(existsSync(asset)){
   const raw=readFileSync(asset);
   assert.equal(createHash("sha256").update(raw).digest("hex"),"a11385a5af63827894111299b57cd9719a5d957a5af812b59365e77a86cf485a","preserve exact original upload");
 }else assert.match(panel,/bannerAvailable\?/);
});

test("TYRANNY uses a separate original 16:9 background with shared 5 percent opacity",()=>{
 const md=read("src/content/leaderboard-events/tyranny.md");
 assert.match(md,/^image: "\/images\/endfield\/leaderboard\/tyranny\.webp"$/m);
 assert.match(md,/^backgroundImage: "\/images\/endfield\/leaderboard\/tyranny-background\.webp"$/m);
 const bytes=readFileSync("public/images/endfield/leaderboard/tyranny-background.webp");
 assert.equal(createHash("sha256").update(bytes).digest("hex"),"293cd824befd699e7553e906b335412c7856a714878f415c319c47c2ccd7d8a9");
 const css=read("src/styles/endfield-leaderboard.css");
 for(const selector of ["cl-event-container","cl-event-archive-panel"]){
   const rule=css.split("\n").find(line=>line.startsWith("."+selector+"::before{"));
   assert.ok(rule);
   assert.ok(rule.includes("background-size:cover")&&rule.includes("background-position:center center")&&rule.includes("opacity:.05"));
 }
 const shared=read("src/components/endfield/LeaderboardEvent.astro");
 assert.ok(shared.includes("backgroundImage")&&shared.includes("--cl-event-background"));
 const panel=read("src/components/endfield/LeaderboardEventPanel.astro");
 assert.ok(panel.includes("data-event-background={background}")&&panel.includes("--cl-archive-background"));
});

test("TYRANNY placeholder belongs exclusively to Triaggelos with original run data",()=>{
 const md=read("src/content/leaderboard-events/tyranny.md");
 const demo=md.split("challengeDemo:\n")[1].split("\nrules:")[0];
 assert.match(demo,/^  boss: triaggelos$/m);
 assert.doesNotMatch(demo,/boss: nefarith/);
 for(const field of ["playerId: demo-ag0n1st-tyranny","discordName: Ag0n1st","countryCode: DE",'time: "06:37"','video: "https://youtu.be/t3lPZ8COQSs?is=pOIjVImp2-oJcrx1"'])assert.ok(demo.includes(field),field);
 assert.deepEqual([...demo.matchAll(/slug: (\w+), potential: (\d+)/g)].map(x=>[x[1],Number(x[2])]),team.map(x=>[x.slug,x.potential]));
 assert.match(read("src/content/leaderboard-runs/events/tyranny/_run-template.md"),/^boss: triaggelos$/m);
});
