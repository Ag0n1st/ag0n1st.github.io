import { z } from "astro:content";

// Redaktionelle Guide-Daten: Spielwerte (Skills, Waffenwerte, Materialkosten)
// werden später getrennt aus dem Endfield-Importer geladen.
const identifier = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Bitte eine ID aus Kleinbuchstaben, Zahlen und Bindestrichen verwenden.");
const text = z.string().trim().max(12000);
const skillSlot = z.enum(["basic", "battle", "combo", "ultimate"]);
const role = z.enum(["main-dps", "support", "hybrid", "sub-dps", "control", "other"]);
const equipmentLevel = z.union([z.literal(10), z.literal(20), z.literal(28), z.literal(36), z.literal(50), z.literal(60), z.literal(70)]);
const operatorParty = z.tuple([identifier, identifier, identifier, identifier]);
const noDuplicateIds = (items: { id: string }[]) => new Set(items.map(item => item.id)).size === items.length;

const skillPriority = z.object({
  // Alle vier Fertigkeiten einmalig, von höchster zu niedrigster Priorität.
  order: z.array(skillSlot).length(4)
    .refine(slots => new Set(slots).size === 4, "Alle vier Fertigkeiten müssen genau einmal angegeben werden."),
  // Drei Verknüpfungen zwischen den vier Einträgen: '>', '>=' oder '='.
  // Gleichrangige Prioritäten werden als '=' angezeigt, nicht als '>'.
  comparisons: z.array(z.enum([">", ">=", "="])).length(3),
  // Frei formulierbare Level-Ziele, z.B. '9', 'M1', 'M3'.
  targetLevels: z.object({
    basic: text.optional(),
    battle: text.optional(),
    combo: text.optional(),
    ultimate: text.optional(),
  }).default({}),
});

const weaponRecommendation = z.object({
  weaponId: identifier,
  category: z.enum(["bis", "bp", "f2p", "alternative"]),
  speciallyRecommended: z.boolean().default(false),
  evaluation: text.default(""),
  sourceNote: text.optional(),
  // Nur auf Basis nachvollziehbarer Vergleiche angeben!
  performancePercent: z.number().finite().optional(),
  comparisonConditions: text.optional(),
}).superRefine((weapon, ctx) => {
  if (weapon.performancePercent === undefined) return;
  if (!weapon.comparisonConditions?.trim()) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["comparisonConditions"], message: "Prozentvergleiche benötigen nachvollziehbare Vergleichsbedingungen." });
  }
  if (!weapon.sourceNote?.trim()) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["sourceNote"], message: "Waffen-Prozentvergleiche benötigen eine benannte Quelle, z. B. Datafield." });
  }
});

// Datafield character-profile calculations can have multiple independent
// team tabs and distinct weapon ranks. Never collapse them into a single
// recommendation or silently substitute values from Datafield Team Hub.
const weaponComparisonScenario = z.object({
  id: identifier,
  title: z.string().trim().min(1),
  sourcePageType: z.literal("character-profile"),
  sourceNote: z.string().trim().min(1), // displayed as text, never a link
  snapshotDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  referenceWeaponId: identifier,
  referenceRank: z.number().int().min(1).max(9),
  comparisonConditions: z.string().trim().min(1),
  entries: z.array(z.object({
    weaponId: identifier,
    rank: z.number().int().min(1).max(9),
    performancePercent: z.number().finite().nonnegative(),
  })).min(1),
}).superRefine((scenario,ctx) => {
  const keys = scenario.entries.map(item => item.weaponId + "::" + item.rank);
  if (new Set(keys).size !== keys.length)
    ctx.addIssue({code:z.ZodIssueCode.custom,path:["entries"],message:"Waffen und Ränge dürfen innerhalb eines Szenarios nicht doppelt vorkommen."});
  if (!scenario.entries.some(item=>item.weaponId===scenario.referenceWeaponId
       && item.rank===scenario.referenceRank && item.performancePercent===100))
    ctx.addIssue({code:z.ZodIssueCode.custom,path:["entries"],message:"Jedes Szenario muss die angegebene Referenzwaffe mit 100 % enthalten."});
  if (/https?:\/\/|www\./i.test(scenario.sourceNote))
    ctx.addIssue({code:z.ZodIssueCode.custom,path:["sourceNote"],message:"Quellenangaben bitte als Klartext ohne URL hinterlegen."});
});

const equipmentBuild = z.object({
  id: identifier,
  title: z.string().trim().min(1),
  role: role,
  // Redaktionelles Meta-Kennzeichen für die kompakte Card-Übersicht oberhalb
  // des Build-Finders. Unmarkierte Builds erscheinen weiterhin nur im Finder.
  meta: z.boolean().default(false),
  // Kurzer, eigenständiger Card-Text; die ausführliche Bewertung bleibt im Finder.
  metaSummary: z.string().trim().max(280).optional(),
  // Optional short highlighted label in Meta Cards, e.g. a build's distinct role.
  metaTag: z.enum(["balanced", "max-dmg", "max-buffs", "early-access"]).optional(),
  // Die vier Ausrüstungsplätze sind verbindlich.
  items: z.tuple([identifier, identifier, identifier, identifier]),
  availableFromLevel: equipmentLevel.optional(),
  // Die Komponentenstufe wird aus den offiziellen Standardrezepten ermittelt.
  // Story-/Facility-/Blaupausenfreischaltungen werden getrennt geprüft.
  storyUnlock: text.optional(),
  teamContext: text.optional(),
  evaluation: text.default(""),
  craftingNotes: text.optional(),
  setBonusNotes: text.optional(),
}).superRefine((build, ctx) => {
  if (build.metaTag && !build.meta) {
    ctx.addIssue({code:z.ZodIssueCode.custom,path:["metaTag"],message:"Meta-Labels nur bei Meta-Builds angeben."});
  }
  if (build.meta && !build.metaSummary) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["metaSummary"],
      message: "Meta-Builds benötigen eine kurze Beschreibung für die Meta-Build-Card.",
    });
  }
});

const team = z.object({
  id: identifier,
  title: z.string().trim().min(1),
  role: role,
  // Endfield-Teams: exakt vier Operatoren inkl. des Guide-Operators.
  tags: z.array(z.enum(["f2p","casual","damage-focus","experimental"])).max(4).default([]),
  members: operatorParty.refine(members => new Set(members).size === 4, "Ein Team benötigt vier unterschiedliche Operatoren."),
  buildId: identifier.optional(),
  note: text.optional(),
  evaluation: text.optional(),
  // Optional documented example equipment for teammates. Never part of the
  // character's own build finder; avoid asserting account ownership.
  memberGear: z.array(z.object({
    member: identifier,
    items: z.tuple([identifier,identifier,identifier,identifier]),
    // Individual teammate weapons are separate from the four armor/gear slots.
    weaponId: identifier.optional(),
    weaponRank: z.number().int().min(1).max(9).optional(),
    // The author's optional second/third weapon choices; never imply a rank.
    weaponAlternatives: z.array(identifier).max(4).default([]),
    // Distinct documented loadouts, depending on Xiranite teammates,
    // Ultimate energy needs or stagger/Arts-intensity strategy.
    alternatives: z.array(z.object({
      title: z.string().trim().min(1).max(160),
      items: z.tuple([identifier,identifier,identifier,identifier]),
      note: text.optional(),
    })).max(6).default([]),
    note: text.optional(),
  }).superRefine((row,ctx)=>{
    if(row.weaponRank!==undefined && !row.weaponId)
      ctx.addIssue({code:z.ZodIssueCode.custom,path:["weaponId"],message:"Waffenrang benötigt eine belegte Waffen-ID."});
    if(row.weaponAlternatives.some(w=>w===row.weaponId)||
       new Set(row.weaponAlternatives).size!==row.weaponAlternatives.length)
      ctx.addIssue({code:z.ZodIssueCode.custom,path:["weaponAlternatives"],
        message:"Waffenempfehlungen dürfen nicht doppelt erscheinen."});
  })).default([]),
}).superRefine((team,ctx)=>{
  const loaded=new Set<string>();
  for(const [i,entry] of team.memberGear.entries()){
    if(!team.members.includes(entry.member))
      ctx.addIssue({code:z.ZodIssueCode.custom,path:["memberGear",i,"member"],
        message:"Ausrüstung darf nur für ein Mitglied dieses Teams hinterlegt werden."});
    if(loaded.has(entry.member))
      ctx.addIssue({code:z.ZodIssueCode.custom,path:["memberGear",i,"member"],
        message:"Teammitglieder dürfen nur einmal Ausrüstung erhalten."});
    loaded.add(entry.member);
  }
});

const showcase = z.object({
  id: identifier,
  title: z.string().trim().min(1),
  type: z.enum(["trial", "boss", "speedrun", "other"]),
  url: z.string().url().optional(),
  featured: z.boolean().default(false),
  description: text.optional(),
  rotationAndTips: text.optional(),
});

const potential = z.object({
  level: z.number().int().min(1).max(5),
  evaluation: text.default(""),
  // Redaktionelle Angabe zur verwendeten Berechnungsquelle, z. B. "Datafield".
  // Auf der Website ausschließlich als Text, ohne verlinkte Quellenaktion.
  sourceNote: text.optional(),
  // Werte sind optional: Nicht jedes Potenzial lässt sich seriös quantifizieren.
  // Datafield character-profile potential gains are relative to the
  // immediately preceding potential, not cumulative against P0.
  increaseOverPreviousPercent: z.number().finite().optional(),
  comparisonConditions: text.optional(),
}).superRefine((potential, ctx) => {
  if (potential.increaseOverPreviousPercent === undefined) return;
  if (!potential.comparisonConditions?.trim()) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom, path: ["comparisonConditions"],
      message: "Potenzial-Prozentvergleiche benötigen ihre Vergleichsbedingungen.",
    });
  }
  if (!potential.sourceNote?.trim()) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom, path: ["sourceNote"],
      message: "Potenzial-Prozentvergleiche benötigen eine benannte Quelle, z. B. Datafield.",
    });
  }
});

export const operatorGuideSchema = z.object({
  operator: identifier,
  // Anzeigename, bis die offiziellen Operator-Metadaten importiert werden.
  displayName: z.string().trim().min(1).max(120).optional(),
  status: z.enum(["draft", "preview", "published"]).default("draft"),
  updatedAt: z.coerce.date().optional(),
  // One-time publication metadata. This powers the Operator directory's
  // character release order and both language versions of "Latest Posts".
  // Updates to the guide body should NOT change listedAt or releaseDate.
  listing: z.object({
    releaseDate: z.coerce.date(),
    listedAt: z.coerce.date(),
    category: z.enum(["character", "gameplay", "factory", "systems", "news"]).default("character"),
    summaryDe: z.string().trim().min(15).max(240),
    summaryEn: z.string().trim().min(15).max(240),
    visible: z.boolean().default(true),
  }).optional(),
  guideVideo: z.object({
    title: text.optional(),
    url: z.string().url().optional(),
  }).default({}),

  overview: z.object({
    summary: text.default(""),
    // Editorial English trait labels pending a separate terminology translation.
    traits: z.array(z.string().trim().min(1).max(90)).default([]),
    strengths: z.array(text).default([]),
    weaknesses: z.array(text).default([]),
    ratings: z.object({
      difficulty: z.number().int().min(1).max(5).optional(),
      flexibility: z.number().int().min(1).max(5).optional(),
      accessibility: z.number().int().min(1).max(5).optional(),
    }).default({}),
    featuredBuildId: identifier.optional(),
    accessibilityOverride: z.boolean().default(false),
    accessibilityNote: text.optional(),
    partners: z.array(identifier).default([]),
  }).default({}),

  operatorKit: z.object({
    playstyle: text.default(""),
  }).default({}),

  skills: z.object({
    priority: skillPriority.optional(),
    supportPriority: skillPriority.optional(),
    active: z.object({
      basic: text.optional(),
      battle: text.optional(),
      combo: text.optional(),
      ultimate: text.optional(),
    }).default({}),
    // Offizielle Talente kommen aus der Datenquelle; hier nur eigene Erklärungen.
    combatTalents: z.array(z.object({ talentId: identifier, evaluation: text })).default([]),
    shipTalents: z.array(z.object({ talentId: identifier, evaluation: text })).default([]),
  }).default({}),

  weapons: z.object({
    recommendations: z.array(weaponRecommendation).default([]),
    // Standalone, independent Datafield-character-profile team scenarios.
    comparisons: z.array(weaponComparisonScenario)
      .refine(noDuplicateIds, "Szenario-IDs müssen eindeutig sein.")
      .default([]),
    generalNotes: text.default(""),
  }).default({}),

  equipment: z.object({
    matrix: z.object({
      enabled: z.boolean().default(false),
      // Existing single matrix remains backward-compatible (Liino and templates).
      metrics: z.array(z.object({id:identifier,labelDe:z.string().trim().min(1),labelEn:z.string().trim().min(1)}))
        .max(8).default([]),
      rows: z.array(z.object({
        id: identifier,
        label: z.string().trim().min(1),
        values: z.record(z.string(),z.string()).default({}),
        weaponId: identifier.optional(),
        weaponPotential: z.enum(["P0","P5"]).optional(),
        weaponTuning: z.enum(["9/9/4","9/9/9"]).optional(),
        armorId: identifier.optional(),
        glovesId: identifier.optional(),
        kit1Id: identifier.optional(),
        kit2Id: identifier.optional()
      })).refine(noDuplicateIds,"Ausrüstungs-Matrix-Reihen müssen eindeutig sein.").default([]),
      // Optional independent operator-specific matrices, e.g. Si DPS / SUPPORT.
      variants: z.array(z.object({
        id: identifier,
        labelDe: z.string().trim().min(1),
        labelEn: z.string().trim().min(1),
        metrics: z.array(z.object({id:identifier,labelDe:z.string().trim().min(1),labelEn:z.string().trim().min(1)})).min(1).max(8),
        rows: z.array(z.object({
          id: identifier,
          label: z.string().trim().min(1),
          values: z.record(z.string(),z.string()).default({}),
          weaponId: identifier.optional(),
          weaponPotential: z.enum(["P0","P5"]).optional(),
          weaponTuning: z.enum(["9/9/4","9/9/9"]).optional(),
          armorId: identifier.optional(),
          glovesId: identifier.optional(),
          kit1Id: identifier.optional(),
          kit2Id: identifier.optional()
        })).refine(noDuplicateIds,"Matrix-Varianten-Reihen müssen eindeutig sein.").default([])
      })).refine(noDuplicateIds,"Matrix-Varianten müssen eindeutig sein.").default([])
    }).default({enabled:false,metrics:[],rows:[],variants:[]}),
    builds: z.array(equipmentBuild)
      .refine(noDuplicateIds, "Ausrüstungs-Build-IDs müssen eindeutig sein.")
      .default([]),
    progression: z.array(z.object({
      stage: z.enum(["early", "mid", "late", "endgame"]),
      note: text,
    })).default([]),
    generalNotes: text.default(""),
  }).default({}),

  potentials: z.object({
    entries: z.array(potential)
      .refine(entries => new Set(entries.map(p => p.level)).size === entries.length, "Jedes Potenzial P1 bis P5 darf nur einmal vorkommen.")
      .default([]),
    // Optional second Datafield profile model (e.g. no extra Ultimate energy).
    // A named scenario contains per-step increments, never cumulative P0 gains.
    comparisons: z.array(z.object({
      id: identifier,
      title: z.string().trim().min(1),
      sourceNote: z.string().trim().min(1),
      comparisonConditions: z.string().trim().min(1),
      snapshotDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
      entries: z.array(z.object({
        level: z.number().int().min(1).max(5),
        increaseOverPreviousPercent: z.number().finite(),
      })).length(5).refine(rows=>new Set(rows.map(r=>r.level)).size===5,
        "Jedes Szenario benötigt genau P1 bis P5."),
    })).refine(noDuplicateIds,"Potenzialszenarien müssen eindeutige IDs haben.").default([]),
  }).default({}),

  teams: z.object({
    introduction: text.default(""),
    roles: z.array(role).default([]),
    meta: z.array(team).default([]),
    more: z.array(team).default([]),
  }).default({}),

  gameplay: z.object({
    // Written post-release rotation is independent of video availability.
    // Real footage can follow without hiding the existing gameplay guide.
    explanation: text.optional(),
    // When videos are deferred, suppress all fictional preview runs.
    pending: z.boolean().default(false),
    showcases: z.array(showcase).default([]),
  }).default({}),

  conclusion: z.object({
    verdict: text.default(""),
    recommendation: z.enum(["recommended", "conditional", "optional"]).optional(),
    pullAdvice: text.default(""),
    recommendedFor: z.array(text).default([]),
    skipIf: z.array(text).default([]),
    closingNote: text.default(""),
  }).default({}),
}).superRefine((guide, ctx) => {
  const buildIds = new Set(guide.equipment.builds.map(build => build.id));
  if (guide.overview.featuredBuildId && !buildIds.has(guide.overview.featuredBuildId)) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["overview", "featuredBuildId"], message: "featuredBuildId muss auf einen vorhandenen Ausrüstungs-Build verweisen." });
  }

  const allTeams = [...guide.teams.meta, ...guide.teams.more];
  if (!noDuplicateIds(allTeams)) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["teams"], message: "Team-IDs müssen über Meta- und weitere Teams hinweg eindeutig sein." });
  }
  for (const [i, team] of allTeams.entries()) {
    if (!team.members.includes(guide.operator)) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["teams", i], message: "Der Guide-Operator muss Teil seines Teams sein." });
    }
    if (team.buildId && !buildIds.has(team.buildId)) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["teams", i, "buildId"], message: "buildId muss auf einen vorhandenen Ausrüstungs-Build verweisen." });
    }
  }

  if (guide.gameplay.showcases.filter(run => run.featured).length > 1) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["gameplay", "showcases"], message: "Höchstens ein Showcase darf featured: true sein." });
  }
  if (!noDuplicateIds(guide.gameplay.showcases)) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["gameplay", "showcases"], message: "Showcase-IDs müssen eindeutig sein." });
  }

  if (guide.status === "published") {
    if (!guide.overview.summary) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["overview", "summary"], message: "Veröffentlichte Guides benötigen eine Kurzbeschreibung." });
    }
    if (!guide.conclusion.verdict) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["conclusion", "verdict"], message: "Veröffentlichte Guides benötigen ein Fazit." });
    }
  }
});
