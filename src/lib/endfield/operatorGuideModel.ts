import type { CollectionEntry } from "astro:content";
import type { ImportedOperator, ImportedOperatorExtras, ImportedItemCost } from "./operatorData";
import type { OperatorLocale } from "./operatorLocale";
import { getOperatorImageUrl } from "./operatorAssets";
import { getImportedOperator } from "./operatorData";
import { resolveOfficialItem, findOperatorCatalogItem } from "./itemCatalog";
import { getOfficialGear } from "./equipmentDetails";
import { getBuildRequirements } from "./buildFinder.mjs";
import { metaAccessibilityFromRequirements } from "./metaAccessibility.mjs";
import { getMetaPartnerIds } from "./metaPartners.mjs";
import {gameTerm,gameItemName,gameSkillName,gameTalentName} from "./terminology";

// Shared presentation data for all nine guide sections.
// Source values and editorial recommendations remain separate.
type GuideData = CollectionEntry<"operator-guides">["data"];
export interface OperatorGuideProps {
  guide: GuideData;
  operatorName: string;
  preview?: boolean;
  gameData?: ImportedOperator;
  extraData?: ImportedOperatorExtras;
  localized?: OperatorLocale;
  lang?: "de" | "en";
}

export function createOperatorGuideModel({ guide, operatorName, preview = false, gameData, extraData, localized, lang = "de" }: OperatorGuideProps) {
const trTerm=(word?:string)=>gameTerm(word,lang,word?(lang==="de"?localized?.operatorTerms[word]??word:word):undefined);
const trItemName=(id:string|number,fallback?:string)=>gameItemName(id,lang,fallback);
const trSkillName=(slot:string,english?:string)=>gameSkillName(guide.operator,slot,lang,lang==="de"?localized?.skills[slot]?.name??english:english);
const trTalentName=(id:string,english?:string)=>gameTalentName(guide.operator,id,lang,english);
const trMetric=(name:string)=>gameTerm(name,lang,lang==="de"?localized?.metricLabels[name]??name:name);
const trReq=(req:string)=>gameTerm(req,lang,lang==="de"?localized?.requirementLabels[req]??req:req);
const trTalent = (id:string,index:number,english:string) =>
  localized?.talents[id]?.levelEffects[index] ?? english;
const trPotential = (level:number,english:string) =>
  localized?.potentials[String(level)]?.effect ?? english;
const trPromotion = (name:string) => localized?.promotions[name];

const officialPotentials = new Map((extraData?.potentials ?? []).map(p => [p.level,p]));
const combatTalents = extraData?.talents.filter(t => t.category === "combat") ?? [];
const shipTalents = extraData?.talents.filter(t => t.category === "ship") ?? [];
const attributeNodes = extraData?.talents.filter(t => t.category === "attribute") ?? [];
const otherTalents = extraData?.talents.filter(t => t.category === "other") ?? [];
function formatCost(items: ImportedItemCost[]):string {
  if (!items?.length) return "–";
  return items.map(item => (trItemName(item.id,lang==="de"?localized?.materials[item.id]??extraData?.materials[item.id]?.name:extraData?.materials[item.id]?.name)) +
    " × " + item.count.toLocaleString(lang==="en"?"en-US":"de-DE")).join(" · ");
}

const gameSkills = gameData?.skills ?? [];
const importedBySlot = new Map(gameSkills.map(skill => [skill.slot,skill]));
const skillImage = (slot: string) =>
  getOperatorImageUrl(guide.operator, ("skill-"+slot) as "skill-basic" | "skill-battle" | "skill-combo" | "skill-ultimate", importedBySlot.get(slot)?.iconUrl);
const defaultSkillRank = 8; // Rank 9, never a guide skill-priority recommendation.


const missing = lang==="en"?"[Not specified yet]":"[Noch keine Angaben]";
const slotLabels:Record<string,string>=Object.fromEntries([["basic","Basic Attack"],["battle","Battle Skill"],["combo","Combo Skill"],["ultimate","Ultimate"]].map(([slot,name])=>[slot,gameTerm(name,lang)]));
const slotIcons: Record<string,string> = {
  basic: "BA", battle: "KF", combo: "KO", ultimate: "ULT"
};
const priority = guide.skills.priority;
const supportPriority = guide.skills.supportPriority;
const priorityOrder = priority?.order ?? ["basic","battle","combo","ultimate"];
const priorityComparisons = priority?.comparisons ?? ["·","·","·"];
const weaponLabels:Record<string,string>={bis:gameTerm("Best in Slot",lang),bp:gameTerm("Battle Pass",lang),f2p:gameTerm("F2P",lang),alternative:gameTerm("Alternative",lang)};
const roleLabels: Record<string,string> = {
  "main-dps":"Main DPS","sub-dps":"Sub DPS",support:"Support",
  hybrid:"Hybrid",control:"Control",other:lang==="en"?"Other":"Weitere Rolle"
};
const stageLabels: Record<string,string> = {
  early:"Early Game",mid:"Mid Game",late:"Late Game",endgame:"Endgame"
};
const showcaseTypeLabels: Record<string,string> = {
  trial:"Trial Run",boss:lang==="en"?"Boss fight":"Bosskampf",speedrun:"Speedrun",other:"Gameplay"
};
const pullLabels: Record<string,string> = {
  recommended:lang==="en"?"Strong recommendation":"Klare Empfehlung",conditional:lang==="en"?"Situational":"Situationsabhängig",
  optional:lang==="en"?"Optional":"Eher verzichtbar"
};

const weapons = guide.weapons.recommendations.map((w,i) => ({
  id:"weapon-"+i, label:weaponLabels[w.category], name:w.weaponId,
  source:w.sourceNote, evaluation:w.evaluation, speciallyRecommended:w.speciallyRecommended,
  comparisonConditions:w.comparisonConditions,
  performancePercent:w.performancePercent
}));
const demoWeapons = [
  {id:"demo-bis",label:"Best in Slot",name:"[BiS-Waffe]",source:"",evaluation:"",speciallyRecommended:false,comparisonConditions:"",performancePercent:undefined},
  {id:"demo-bp",label:"Battle Pass",name:"[BP-Waffe]",source:"",evaluation:"",speciallyRecommended:false,comparisonConditions:"",performancePercent:undefined},
  {id:"demo-f2p",label:"F2P",name:"[F2P-Waffe]",source:"",evaluation:"",speciallyRecommended:false,comparisonConditions:"",performancePercent:undefined},
  {id:"demo-alt",label:"Alternative",name:"[Alternative Waffe]",source:"",evaluation:"",speciallyRecommended:false,comparisonConditions:"",performancePercent:undefined}
];
const shownWeapons = weapons.length ? weapons : preview ? demoWeapons : [];

const demoBuilds = [
  {id:"demo-main",title:"[Build A – Main DPS]",role:"main-dps",meta:false,metaSummary:"",items:["[Teil 1]","[Teil 2]","[Teil 3]","[Teil 4]"],evaluation:"",teamContext:"",storyUnlock:"",craftingNotes:"",setBonusNotes:"",availableFromLevel:undefined},
  {id:"demo-support",title:"[Build B – Support]",role:"support",meta:false,metaSummary:"",items:["[Teil 1]","[Teil 2]","[Teil 3]","[Teil 4]"],evaluation:"",teamContext:"",storyUnlock:"",craftingNotes:"",setBonusNotes:"",availableFromLevel:undefined},
  {id:"demo-hybrid",title:"[Build C – Hybrid]",role:"hybrid",meta:false,metaSummary:"",items:["[Teil 1]","[Teil 2]","[Teil 3]","[Teil 4]"],evaluation:"",teamContext:"",storyUnlock:"",craftingNotes:"",setBonusNotes:"",availableFromLevel:undefined}
];
const builds = guide.equipment.builds.length ? guide.equipment.builds : preview ? demoBuilds : [];
const featuredBuild = builds.find(b => b.id === guide.overview.featuredBuildId) ?? builds[0];

const demoTeams = [
  {id:"demo-team-1",title:"[Main-DPS-Team]",role:"main-dps",members:[guide.operator,"[Op 2]","[Op 3]","[Op 4]"],buildId:"demo-main",note:"",evaluation:""},
  {id:"demo-team-2",title:"[Support-Team]",role:"support",members:[guide.operator,"[Op 2]","[Op 3]","[Op 4]"],buildId:"demo-support",note:"",evaluation:""}
];
const metaTeams = guide.teams.meta.length ? guide.teams.meta : preview ? demoTeams : [];
const extraTeams = guide.teams.more.length ? guide.teams.more : preview ?
  Array.from({length:8},(_,i)=>({
    id:"demo-extra-"+i,title:"[Teamoption "+(i+1)+"]",
    role:i%3===0?"main-dps":i%3===1?"support":"hybrid",
    members:[guide.operator,"[Op 2]","[Op 3]","[Op 4]"],
    buildId:i%3===0?"demo-main":i%3===1?"demo-support":"demo-hybrid",
    note:"",evaluation:""
  })) : [];
const teamRoles = [...new Set(extraTeams.map(team=>team.role))];
const displayTeamMember = (slug:string):string =>
  getImportedOperator(slug)?.operator.name
  ?? slug.split("-").map(word=>word?word[0].toUpperCase()+word.slice(1):"").join(" ");
const teamMemberCard = (slug:string) => {
  const official = getImportedOperator(slug);
  const name = displayTeamMember(slug);
  return {
    name,
    image: getOperatorImageUrl(slug,"official-icon") ?? getOperatorImageUrl(slug,"cover",official?.operator.coverUrl) ?? findOperatorCatalogItem(slug)?.iconPath ?? undefined,
    initials:name.split(" ").map(part=>part[0]??"").join("").slice(0,2).toUpperCase()
  };
};
const metaPartnerIds = getMetaPartnerIds(guide.teams.meta, guide.operator);
const partnerIds = metaPartnerIds.length
  ? metaPartnerIds
  : guide.overview.partners.filter(slug=>slug!==guide.operator);
const profilePartners = partnerIds.map(slug=>({slug,...teamMemberCard(slug)}));

const demoShowcases = [
  {id:"demo-trial",title:"[Operator-Probe]",type:"trial",url:undefined,description:"[Trial Run mit einer repräsentativen Rotation]",rotationAndTips:"",featured:true},
  {id:"demo-boss",title:"[Boss-Showcase]",type:"boss",url:undefined,description:"[Zusätzlicher Bosskampf]",rotationAndTips:"",featured:false},
  {id:"demo-speed",title:"[Speedrun]",type:"speedrun",url:undefined,description:"[Optimierter Run]",rotationAndTips:"",featured:false},
];
const showcases = guide.gameplay.pending ? [] :
  guide.gameplay.showcases.length ? guide.gameplay.showcases : preview ? demoShowcases : [];
const selectedShowcaseIndex = Math.max(0,showcases.findIndex(s=>s.featured));

function youtubeEmbed(url?:string):string|null {
  if (!url) return null;
  try {
    const parsed=new URL(url);
    const host=parsed.hostname.toLowerCase();
    let id:string|null=null;
    if(host==="youtu.be" || host==="www.youtu.be") id=parsed.pathname.slice(1).split("/")[0];
    else if(["youtube.com","www.youtube.com","m.youtube.com","youtube-nocookie.com","www.youtube-nocookie.com"].includes(host)) {
      if(parsed.pathname==="/watch") id=parsed.searchParams.get("v");
      else if(parsed.pathname.startsWith("/shorts/")||parsed.pathname.startsWith("/embed/")||parsed.pathname.startsWith("/live/")) id=parsed.pathname.split("/")[2];
    }
    if(!id||!/^[a-zA-Z0-9_-]{11}$/.test(id))return null;
    // Static section deep links start a user-invoked video at its actual chapter.
    // Never autoplay or inherit arbitrary URL parameters.
    const start=parsed.searchParams.get("start")??parsed.searchParams.get("t")??"";
    const match=start.match(/^(\d{1,5})s?$/);
    const seconds=match?Number(match[1]):0;
    return "https://www.youtube-nocookie.com/embed/"+id
      +(seconds>0 && seconds<=86400?"?start="+seconds:"");
  }catch{return null;}
}
const videoEmbed=youtubeEmbed(guide.guideVideo.url);
// The accessibility rating must follow only actual, editor-designated Meta Builds.
// Legacy progression builds, hidden demo builds and unverified recipes do not count.
const realMetaBuilds=guide.equipment.builds.filter(build=>build.meta===true);
const verifiedMetaRequirements=realMetaBuilds.map(build=>({
  id:build.id,meta:true,
  requirements:getBuildRequirements(build.items.map(id=>{
    const official=resolveOfficialItem(id,"Gear");
    return official?getOfficialGear(official.id):undefined;
  }),{availableFromLevel:build.availableFromLevel}),
}));
const metaAccessibility=metaAccessibilityFromRequirements(verifiedMetaRequirements);
const ratingValues={
  ...guide.overview.ratings,
  // Stored difficulty is still 1=easy, 5=hard; all visible bars are positive.
  beginnerFriendliness: guide.overview.ratings.difficulty===undefined
    ? undefined : 6-guide.overview.ratings.difficulty,
  // When newly released Meta gear lacks verified recipes, allow an explicitly
  // documented provisional editorial score rather than hiding accessibility.
  accessibility:guide.overview.accessibilityOverride ? guide.overview.ratings.accessibility : metaAccessibility?.score ?? guide.overview.ratings.accessibility,
};
const ratingRows = lang==="en"?[
  ["Beginner friendliness","beginnerFriendliness","How easy is the operator to play reliably? More bars mean easier."],
  ["Flexibility","flexibility","How easily does the operator fit into different teams?"],
  ["Accessibility","accessibility",guide.overview.accessibilityOverride && guide.overview.accessibilityNote ? guide.overview.accessibilityNote : metaAccessibility
    ? "Automatically determined from the earliest fully verified Meta build (level "+
      metaAccessibility.requiredLevel+" / "+metaAccessibility.phase+"). Check blueprint ownership separately."
    : guide.overview.accessibilityNote
      ? guide.overview.accessibilityNote
      : realMetaBuilds.length
        ? "Meta build requirements are not fully verified yet."
        : "No verified Meta builds available for automatic classification."]
] as const:[

  ["Einsteigerfreundlichkeit","beginnerFriendliness","Wie einfach lässt sich der Operator sicher spielen? Mehr Balken = leichter."],
  ["Flexibilität","flexibility","Wie leicht lässt sich der Operator in Teams einbauen?"],
  ["Zugänglichkeit","accessibility",guide.overview.accessibilityOverride && guide.overview.accessibilityNote ? guide.overview.accessibilityNote : metaAccessibility
    ? "Automatisch: frühester vollständig geprüfter Meta-Build ("+
      "Lv. "+metaAccessibility.requiredLevel+" / "+
      metaAccessibility.phase+"). Blaupausenbesitz separat prüfen."
    : guide.overview.accessibilityNote
      ? guide.overview.accessibilityNote
      : realMetaBuilds.length
        ? "Meta-Build-Anforderungen noch nicht vollständig verifiziert."
        : "Keine verifizierten Meta-Builds für eine automatische Einordnung."]
] as const;
const potentialByLevel = new Map(guide.potentials.entries.map(p=>[p.level,p]));

  return {
    guide, operatorName, preview, gameData, extraData, localized, lang, trTerm, trItemName, trSkillName, trTalentName, trMetric, trReq, trTalent, trPotential, trPromotion, officialPotentials, combatTalents, shipTalents, attributeNodes, otherTalents, formatCost, gameSkills, importedBySlot, skillImage, defaultSkillRank, missing, slotLabels, slotIcons, priority, supportPriority, priorityOrder, priorityComparisons, weaponLabels, roleLabels, stageLabels, showcaseTypeLabels, pullLabels, weapons, demoWeapons, shownWeapons, demoBuilds, builds, featuredBuild, demoTeams, metaTeams, extraTeams, teamRoles, displayTeamMember, teamMemberCard, profilePartners, demoShowcases, showcases, selectedShowcaseIndex, youtubeEmbed, videoEmbed, ratingRows, ratingValues, metaAccessibility, potentialByLevel, getOperatorImageUrl
  };
}

export type OperatorGuideModel = ReturnType<typeof createOperatorGuideModel>;
