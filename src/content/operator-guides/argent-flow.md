---
# Vorläufige redaktionelle Zusammenfassung aus sechs Nutzertranskripten (Lin-0, IWinToLose, KyostinV).
# Objektive SKPORT-Werte werden separat aus dem offiziellen Operatorimport eingeblendet.
operator: argent-flow
displayName: Argent Flow
status: published
updatedAt: 2026-11-29
listing:
  releaseDate: 2026-11-05
  listedAt: 2026-11-29
  category: character
  summaryDe: "Silberfluss als Elektro-Burst-DPS oder physischer Enabler: Waffen, Ausrüstung und Teams kompakt erklärt."
  summaryEn: "Argent Flow as an Electric burst carry or Physical enabler: concise weapons, gear and teams."
  visible: true
guideVideo: {}
overview:
  summary: >-
    Silberfluss (Ye Minghe, englisch Argent Flow) ist ein 6★-Elektro-Wächter
    mit Schwert. Seine Elektrisierung verstärkt ausnahmsweise auch physischen
    Schaden und erzeugt Zermürbungsstapel. Zerschmettern löst diese Stapel
    für enormen Elektro-Flächenschaden aus. So funktioniert er sowohl als
    eigener Burst-DPS als auch als Enabler für physische Crush-Teams.
  traits: ["Electrification", "Crush"]
  strengths:
    - "Sehr hoher Elektro-Burst durch bis zu zwölf Zermürbungsstapel und anschließendes Zerschmettern."
    - "Elektrisierung verstärkt auch physischen Schaden; der Team-Buff auf Arts Intensity hilft beiden Spielweisen."
    - "Funktioniert als eigener Schadensverursacher, Sub DPS oder Enabler für physische Teams."
    - "Viele Kombinationen mit Arcane, Antal, Gilberta, Liino sowie physischen Crush-Operatoren."
  weaknesses:
    - "Hoher Abstimmungsbedarf: Elektro-Kumulierungen, Combo-Cooldown, Ultimate und Crush müssen zusammenpassen."
    - "Der zweite Kampffertigkeitsmodus hat eine lange Animation; ein vorzeitiger Abbruch kostet Schaden und Energie."
    - "Einige physische Rotationen brauchen zusätzliche Ultimate-Energiegewinn-Ausrüstung."
    - "Für den Maximalburst profitiert er deutlich von starken, teils limitierten Supportern."
  ratings:
    difficulty: 4
    flexibility: 5
  featuredBuildId: electric-burst
  partners: []
operatorKit:
  playstyle: >-
    Jeder von Silberfluss ausgelöste Elektrisierungseffekt erzeugt
    Zermürbungsstapel entsprechend seiner Stufe (maximal zwölf).
    Trifft Zerschmettern ein solches Ziel, verstärkt es den Crush und
    detoniert alle Stapel als Elektro-Flächenschaden. Die Explosion skaliert
    mit Silberfluss' eigenen Werten, selbst wenn ein Teammitglied den Crush
    auslöst. Arts Intensity ist deshalb besonders wichtig: Sie verbessert
    seinen Explosionsschaden zusätzlich und verstärkt gleichzeitig den
    Elektrisierungseffekt. Seine Combo erzeugt Elektro-Kumulierung und
    schaltet für kurze Zeit die verstärkte Kampffertigkeit frei, die
    Elektrisierung direkt auslöst und vorhandene Elektro-Kumulierungen
    verbraucht. Für Elektro-Burst Stapel und Buffs aufbauen, erst danach
    die Ultimate zum Detonieren einsetzen. Im physischen Team
    Elektrisierung und Schwächestapel rechtzeitig vor dem Crush des
    Haupt-DPS vorbereiten. Silberfluss sollte meist nicht der aktive
    Operator sein: Seine normalen Angriffe sind langsam und weniger
    wertvoll als die Feldzeit eines geeigneten Carrys.
skills:
  priority:
    order: [ultimate, battle, combo, basic]
    comparisons: ["=", ">", ">"]
    targetLevels: {ultimate: "M3", battle: "M3", combo: "M3", basic: "optional"}
  active:
    basic: >-
      Lange physische Angriffssequenz mit solidem FP- und Taumelgewinn,
      aber geringer Priorität für Elektro-Burst. Bevorzuge einen anderen
      aktiven Operator.
    battle: >-
      Die normale Kampffertigkeit hebt Gegner an und schafft ein
      Schwächefenster. Nach der Combo wird sie zu Bolt Rush: Sie
      verbraucht Elektro-Kumulierungen für eine stärkere Elektrisierung
      und damit mehr Zermürbungsstapel. Die verstärkte Version nicht
      vor ihrem wichtigen zweiten Treffer abbrechen.
    combo: >-
      Triggert beim Aufbau von Schwäche, liefert Elektro-Kumulierung
      und schaltet Bolt Rush frei. Der kurze Cooldown erlaubt bei
      richtiger Reihenfolge einen wiederkehrenden Battle-/Combo-Zyklus.
      Auf M3 hilft vor allem die kürzere Abklingzeit.
    ultimate: >-
      Zieht schwache Gegner zusammen, bringt Elektro-Kumulierung an
      und endet mit einem Crush. In Elektro-Teams ist das der große
      Detonationspunkt für vorher gesammelte Zermürbung; in physischen
      Teams kann die Ultimate Schwäche für den nächsten Crush vorbereiten.
  combatTalents: []
  shipTalents: []
weapons:
  recommendations:
    - weaponId: "1283"
      category: bis
      evaluation: >-
        Lunar Calling verbindet Arts Intensity, persönlichen Schaden und
        einen Team-Angriffsbonus nach Elektrisierung. Für beide Rollen
        die rundeste Wahl.
    - weaponId: "1282"
      category: bp
      evaluation: >-
        Complexed Industry ist besonders mit höheren Tuning-Rängen
        eine starke Schadensalternative; der Buff nach der Combo
        muss für das Burstfenster aktiv sein.
    - weaponId: "48"
      category: f2p
      evaluation: >-
        White Night Nova ist eine brauchbare Alternative mit Arts
        Intensity. Die Buff-Aktivierung durch Elektrisierung kann
        den allerersten Auslöser noch nicht selbst verstärken.
  comparisons:
    - id: arts-main-dps
      title: "Arts Main DPS · Datafield"
      sourcePageType: character-profile
      sourceNote: "Datafield"
      snapshotDate: "2026-11-29"
      referenceWeaponId: "1283"
      referenceRank: 4
      comparisonConditions: >-
        Öffentliches Datafield-Charakterprofil Argent Flow, Reiter
        Arts Main DPS, Stand 29.11.2026. Lunar Calling R4 ist die
        100-%-Referenz in diesem Modell. Andere Teamzusammensetzungen,
        Rotationen und Waffentunings können die Reihenfolge verändern.
      entries:
        - {weaponId: "1283", rank: 9, performancePercent: 118.7}
        - {weaponId: "1283", rank: 4, performancePercent: 100}
        - {weaponId: "48", rank: 9, performancePercent: 96.6}
        - {weaponId: "1282", rank: 9, performancePercent: 91.3}
        - {weaponId: "48", rank: 4, performancePercent: 85.3}
        - {weaponId: "1282", rank: 4, performancePercent: 81.5}
    - id: physical-team
      title: "Physisches Team · Datafield"
      sourcePageType: character-profile
      sourceNote: "Datafield"
      snapshotDate: "2026-11-29"
      referenceWeaponId: "1283"
      referenceRank: 4
      comparisonConditions: >-
        Öffentliches Datafield-Charakterprofil Argent Flow, Reiter
        Phys Team, Stand 29.11.2026. Lunar Calling R4 ist separat
        mit 100 % normiert. Diese Ergebnisse nicht mit dem
        Arts-Main-DPS-Modell vermischen.
      entries:
        - {weaponId: "1283", rank: 9, performancePercent: 108.8}
        - {weaponId: "1283", rank: 4, performancePercent: 100}
        - {weaponId: "48", rank: 9, performancePercent: 94.9}
        - {weaponId: "1282", rank: 9, performancePercent: 93.1}
        - {weaponId: "48", rank: 4, performancePercent: 91.9}
        - {weaponId: "1282", rank: 4, performancePercent: 81.5}
  generalNotes: >-
    Datafield berechnet zwei getrennte Szenarien (Arts Main DPS und
    Phys Team). Alle Prozentwerte beziehen sich jeweils auf Lunar
    Calling R4 = 100 %, nicht auf allgemeinen Schaden pro Sekunde.
    Die Empfehlungen bleiben abhängig von Rotation und Waffenrang.
equipment:
  builds:
    - id: electric-burst
      title: "Pulser Labs · Elektro-Burst"
      role: main-dps
      meta: true
      metaTag: max-dmg
      metaSummary: "Drei Pulser-Labs-Teile und LYNX Slab für hohen Zermürbungs-Burst, wenn die Ultimate rechtzeitig bereitsteht."
      items: ["1389", "1390", "338", "365"]
      availableFromLevel: 70
      teamContext: "Elektro-Main-DPS mit ausreichend Ultimate-Energie aus der Rotation."
      evaluation: >-
        Light Armor, Light Gauntlets und Calibrator aktivieren Pulser Labs;
        LYNX Slab ergänzt das Schadensprofil. Arts Intensity ist für
        Zermürbung wichtiger als ein bloßer Attributvergleich einzelner
        Ausrüstungsteile vermuten lässt.
    - id: electric-energy
      title: "Pulser Labs · Ultimate-Energie"
      role: hybrid
      meta: true
      metaTag: balanced
      metaSummary: "Armor Slab statt Calibrator, wenn die Ultimate für den entscheidenden Crush sonst zu spät kommt."
      items: ["1389", "1390", "1388", "365"]
      availableFromLevel: 70
      teamContext: "Spätes Elektro-Burstfenster oder anspruchsvollere Teamrotation mit weniger Combo-Auslösungen."
      evaluation: >-
        Die drei Pulser-Labs-Teile bleiben erhalten. Armor Slab bietet
        zusätzlich Ultimate-Energiegewinn auf Kosten von persönlichem
        Zermürbungsschaden. Nur wechseln, wenn der Energie-Breakpoint
        in deiner Rotation tatsächlich gebraucht wird.
    - id: physical-enabler
      title: "Physischer Enabler · mehr Ultimate-Energie"
      role: support
      meta: false
      items: ["1134", "1390", "1388", "338"]
      availableFromLevel: 70
      teamContext: "Frühe Ultimate für Schwächeaufbau und Zermürbung vor physischen Crush-Fenstern."
      evaluation: >-
        Eine mögliche Mischung aus Eternal Xiranite Light Armor und
        drei Pulser-Labs-Teilen. Das Setup priorisiert frühe Ultimate-Nutzung;
        exakte Breakpoints hängen von der Zahl der Battle- und Combo-Skills ab.
  progression:
    - stage: endgame
      note: "Zuerst drei Pulser-Labs-Teile und Arts Intensity; bei fehlender Ultimate-Energie zum Armor Slab wechseln."
  generalNotes: >-
    80-Ultimate-Energie ist in längeren Elektro-Rotationen oft ohne
    zusätzliche Energieeffizienz erreichbar. Bei frühen physischen
    Ultimate-Einsätzen kann ein oder sogar ein zweites Energie-Teil
    nötig sein. Konkrete Breakpoints immer an der eigenen Rotation prüfen.
potentials:
  entries:
    - level: 1
      evaluation: "Verbessert den einzigartigen Crush-Multiplikator und den Flächenschaden der Zermürbung; vor allem für physische Crush-Teams interessant."
    - level: 2
      evaluation: "Mehr Wille und Arts Intensity: trotz einfacher Werte für seine Zermürbung spürbar."
    - level: 3
      evaluation: "Elektro-Schadensbonus nach verbrauchten Kumulierungen; besonders in Elektro-Burst-Teams wertvoll, wenn die Stapel rechtzeitig bereitstehen."
    - level: 4
      evaluation: "Reduziert Ultimate-Energiekosten und kann Energieeffizienz-Teile ersetzen; abhängig von der Rotation."
    - level: 5
      evaluation: "Stärkstes vertikales Upgrade: größerer teamweiter Arts-Intensity-Buff und bessere Skalierung der Zermürbung."
teams:
  introduction: >-
    Entscheide zuerst, ob Silberfluss selbst die Zermürbung detonieren
    oder einen physischen Crush-Carry vorbereiten soll. Danach richten
    sich die verbleibenden Support-Slots.
  roles: [main-dps, support, hybrid]
  meta:
    - id: arcane-burst
      title: "Elektro-Burst · Arcane"
      role: main-dps
      members: [argent-flow, arcane, antal, gilberta]
      buildId: electric-burst
      evaluation: "Arcane und Antal liefern zusätzliche Kumulierungen; Gilberta ergänzt Schwäche, Gruppierung und Ultimate-Unterstützung. Für maximalen Zermürbungsburst."
    - id: liino-burst
      title: "Elektro-Burst · Liino"
      role: main-dps
      members: [argent-flow, arcane, gilberta, liino]
      buildId: electric-burst
      evaluation: "Liinos Elektro-Verstärkung und Arcanes Corrosion verstärken das kurze Explosionsfenster. Elektrisierung nicht versehentlich vor dem Burst überschreiben."
    - id: mifu-physical
      title: "Physisch · Mi Fu"
      role: support
      members: [mi-fu, chen-qianyu, pogranichnik, argent-flow]
      buildId: physical-enabler
      evaluation: "Silberfluss bereitet Elektrisierung, Zermürbung und Schwäche für Mi Fus Crush vor; die Ultimate kann einen zusätzlichen Schwächestapel ermöglichen."
  more:
    - id: f2p-electric
      title: "Ein limitierter Operator"
      role: main-dps
      members: [argent-flow, perlica, antal, arclight]
      buildId: electric-energy
      evaluation: "Gut zugängliche Alternative für Elektro-Kumulierungen, FP-Rückgewinnung und eine spätere Zermürbungs-Detonation."
    - id: rossi-hybrid
      title: "Rossi · Hybrid"
      role: hybrid
      members: [argent-flow, rossi, arcane, gilberta]
      buildId: electric-energy
      evaluation: "Rossi nutzt Silberfluss' Schwächeaufbau und Elektrisierung. Die beiden müssen ihre Kumulierung und ihr Burst-Timing abstimmen."
gameplay:
  pending: false
  explanation: >-
    Im Elektro-Team zuerst Schwäche für die Combo auslösen. Sie
    erzeugt Elektro-Kumulierung und schaltet Bolt Rush frei.
    Mit weiteren Inflictions eine starke Elektrisierung und mehrere
    Zermürbungsstapel aufbauen. Team-Buffs vor dem abschließenden
    Ultimate-Crush aktivieren, damit die Explosion das Burstfenster trifft.
    Für physische Teams Elektrisierung vor dem Crush des Haupt-DPS
    anbringen und die Ultimate gegebenenfalls schon früher einsetzen.
    Achte darauf, keine vorhandene starke Elektrisierung durch eine
    schwächere zu ersetzen, und brich Bolt Rush nicht vor dem
    zweiten Treffer ab.
  showcases: []
conclusion:
  verdict: >-
    Silberfluss kombiniert hohe eigene Elektro-Explosionsspitzen mit
    universell nutzbarer physischer Schadensverstärkung. Für Accounts
    mit starken Elektro-Supportern oder einem physischen Crush-Carry
    ist er flexibel und leistungsfähig; die richtige Rotation macht
    deutlich mehr aus als bloß höhere Skill-Level.
  recommendation: conditional
  pullAdvice: "Lohnt sich besonders für Teams, die Zermürbung gezielt detonieren oder physisches Crush-Burstpotenzial ausbauen."
  recommendedFor:
    - "Spieler mit Arcane, Antal, Gilberta oder Liino für starke Elektro-Burstfenster."
    - "Physische Teams um Mi Fu oder Endministrator, die Crush und zusätzliche Schadensverstärkung nutzen."
  skipIf:
    - "Du suchst einen unkomplizierten Feld-DPS ohne Timing- oder Kumulierungsvorbereitung."
    - "Deine aktuellen Teams brauchen weder Elektro-Burst noch einen weiteren physischen Enabler."
---
