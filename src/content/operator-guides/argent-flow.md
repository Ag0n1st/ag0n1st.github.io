---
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
  summary: "Silberfluss (Ye Minghe, engl. Argent Flow) ist ein limitierter 6★-Elektro-Wächter mit Schwert. Er vereint enormen Elektro-Burst durch Zermürbung mit einem einzigartigen Verstärkungseffekt für physische Crush-Teams. Je nach Team spielt er als Haupt-DPS, sekundärer Burst-DPS oder physischer Enabler."
  traits: ["Electrification", "Crush"]
  strengths: ["Bis zu 3.960 % elektrischen SDN durch Zermürbung bei zwölf Stapeln auf maximalem Talent.", "Einzigartiger 1,2-facher Crush-Multiplikator und Elektrisierung für alle Schadensarten.", "45 Arts Intensity für das gesamte Team; starke Synergien mit physischen und Elektro-Teams.", "Starke zugängliche Teams mit Antal, Perlica, Arclight oder Endministrator."]
  weaknesses: ["Hohe Burst-Abhängigkeit und anspruchsvolles Timing von Kumulierungen von Anfälligkeit, Buffs und Crush.", "Lange physische Basisangriffe und lange Animation der verstärkten Kampffertigkeit.", "Eine schwächere Elektrisierung kann eine stärkere überschreiben; verfrühter Crush verbraucht alle Zermürbungsstapel.", "Frühe Ultimate-Einsätze in physischen Teams können zusätzliche Energie-Gear-Teile erfordern."]
  ratings:
    difficulty: 5
    flexibility: 3
  featuredBuildId: "electric-burst"
  partners: ["arcane", "antal", "gilberta", "liino", "mi-fu", "chen-qianyu"]
operatorKit:
  playstyle: "Silberfluss' Elektrisierung verstärkt alle Schadensarten, einschließlich physischer. Sie teilt sich den Schadensaufnahme-Multiplikator mit Breach; die beiden Boni addieren sich.\n\nJede von ihm ausgelöste Elektrisierung erzeugt Zermürbungsstapel entsprechend ihrer Stufe, maximal zwölf für 60 s. Sobald ein beliebiger Operator Crush-Schaden verursacht, wird dieser unabhängig von der Stapelzahl um den Faktor 1,2 verstärkt und alle Stapel detonieren. Auf maximalem Talent verursacht die Explosion 330 % ANG pro Stapel (3.960 % bei zwölf), 40 % davon an benachbarten Gegnern; dort kann sie weitere Zermürbung detonieren.\n\nDer Explosionsschaden verwendet immer Silberfluss' Werte, auch bei fremdem Crush. Er gilt weder als Skill- noch Reaktionsschaden: Link und Skill-DMG helfen nicht, Elektro-/Arts-Buffs und gegnerseitige Schadensverstärkung dagegen schon.\n\nSein zweites Talent erhöht den Explosionsschaden pro Punkt Arts Intensity zusätzlich um 0,6 % und gibt nach Bolt Rush 45 Arts Intensity für das gesamte Team für 20 s. Drei Elektro-Kumulierungen plus Bolt Rush ergeben eine Elektrisierung der Stufe 4; der Skill erzeugt beim Verbrauch auch eine Kumulierung von Anfälligkeit.\n\nAls Haupt-DPS sammelst du möglichst viele Stapel für den eigenen Ultimate-Crush, als Enabler legst du Zermürbung vor dem Crush des Team-Carrys an. Bereits ein Stapel genügt für den vollen Crush-Multiplikator."
skills:
  priority:
    order: ["ultimate", "battle", "combo", "basic"]
    comparisons: ["=", ">", ">"]
    targetLevels:
      ultimate: "M3"
      battle: "M3"
      combo: "M3"
      basic: "optional"
  active:
    basic: "Physischer Abschlussangriff mit 25 FP und 23 Taumel. Die lange Angriffsfolge und späte Abbruchpunkte machen ihn zu einem schwachen aktiven Operator. Feldzeit lieber Arcane, Perlica, Mi Fu oder einem anderen geeigneten Carry geben."
    battle: "Beide Varianten kosten 100 FP. Darkness Cowed hebt Gegner an und baut Anfälligkeit auf. Nach seiner Combo wird sie für 20 s zu Bolt Rush: erzwungene Elektrisierung (Grundstufe 1 plus verbrauchte Elektro-Kumulierungen), eine Kumulierung von Anfälligkeit nur bei tatsächlichem Verbrauch. Diese zusätzliche Kumulierung ist kein physischer Status und triggert z. B. keine Shieldguards. Der zweite Treffer trägt den Hauptschaden und Energiegewinn; nicht mit der Combo vorzeitig abbrechen. Der Team-Intensity-Buff sollte vor Breach oder Korrosion aktiv sein."
    combo: "Stars Shifted reagiert auf neu aufgebaute Anfälligkeit, baut eine Elektro-Kumulierung auf und schaltet Bolt Rush frei. Auf M3 beträgt der Cooldown 18 s; bei passendem Timing kann Bolt Rush die nächste Combo selbst auslösen. Deshalb lohnt M3 für den Rotationsfluss auch dann, wenn der Combo-Schaden nicht Priorität hat."
    ultimate: "80 Energie. Die Charge gruppiert schwache Gegner und endet vorzeitig an Elites oder Bossen. Der anschließende Hieb baut eine Elektro-Kumulierung auf, der letzte Treffer löst Crush aus. Im Arts-Team detoniert er Zermürbung; im physischen Team kann er bei null Kumulierungen von Anfälligkeit stattdessen eine neue Kumulierung von Anfälligkeit aufbauen. Vier Natur-Kumulierungen vor dem Hieb können noch eine Elektrisierung der Stufe 4 und vier zusätzliche Zermürbungsstapel erzeugen."
  combatTalents:
    - talentId: "zenith-of-voltmancy"
      evaluation: "Der Kern beider Rollen: voller 20-%-Crush-Verstärkungsfaktor schon bei einem Stapel; für eigenen Explosionsschaden hingegen möglichst viele Stapel sammeln. Die Explosion kann Gegnergruppen in einer Kettenreaktion treffen."
    - talentId: "springvolt-galore"
      evaluation: "Arts Intensity ist ein besonders wertvoller Wert, weil er Zermürbung über einen eigenen Multiplikator verstärkt und gleichzeitig Elektrisierung sowie weitere Teamreaktionen skaliert. Bolt Rush vor wichtigen Reaktionen einsetzen."
  shipTalents: []
weapons:
  recommendations:
    - weaponId: "1283"
      category: "bis"
      evaluation: "Lunar Calling vereint ANG, Arts Intensity, Eigenschaden und einen Team-ANG-Buff nach Elektrisierung. Für Elektro-Burst und physische Enabler-Teams die rundeste Option."
    - weaponId: "1282"
      category: "bp"
      evaluation: "Complexed Industry ist mit hohen Waffenrängen konkurrenzfähig. Der 15-s-Buff startet nach der Elektro-Kumulierung der Combo; stelle sicher, dass er bei der Zermürbungsdetonation noch aktiv ist. Kein Team-ANG-Buff."
    - weaponId: "48"
      category: "f2p"
      evaluation: "White Night Nova bietet sehr wertvolle Arts Intensity und Arts-Schaden. Der Bonus nach Elektrisierung gilt erst für folgende Auslösungen. Besonders bei hohem Rang stark; in physischen Teams kann er bei frühem Crush noch fehlen."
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
  generalNotes: "Die Unterschiede sind in physischen Teams meist geringer, da ein größerer Teil des Schadens vom Crush-Carry stammt. Eminent Repute kann bei eigener Detonation von Anfälligkeit situativ funktionieren, während es als Enabler an Wert verliert; ohne überprüfte aktuelle Vergleichszahlen kein zusätzliches Ranking."
equipment:
  builds:
    - id: "electric-burst"
      title: "Pulser Labs · Elektro-Burst"
      role: "main-dps"
      meta: true
      metaTag: "max-dmg"
      metaSummary: "Maximaler Zermürbungs-Burst mit Calibrator und LYNX Slab, wenn die Ultimate rechtzeitig bereit ist."
      items: ["1389", "1390", "338", "365"]
      availableFromLevel: 70
      teamContext: "Arts Main DPS mit spätem Ultimate-Burst oder vorgefüllter Energie."
      evaluation: "Pulser Labs Light Armor, Light Gauntlets und Calibrator aktivieren den Setbonus. Die Arts Intensity des Calibrators ist trotz nicht passender Attribute wertvoll; LYNX Slab ergänzt den Schaden."
    - id: "electric-energy"
      title: "Pulser Labs · Ultimate-Energie"
      role: "hybrid"
      meta: true
      metaTag: "balanced"
      metaSummary: "Armor Slab statt Calibrator für Rotationen, denen ein Energieeffizienz-Teil fehlt."
      items: ["1389", "1390", "1388", "365"]
      availableFromLevel: 70
      teamContext: "Elektro- oder physische Rotation mit einem notwendigen Energie-Teil."
      evaluation: "Armor Slab liefert Energiegewinn bei passenden Attributen. Der Verlust an Arts Intensity kostet Zermürbungsschaden, lohnt aber, wenn die Ultimate sonst zu spät verfügbar ist."
    - id: "physical-enabler"
      title: "Physischer Enabler · frühe Ultimate"
      role: "support"
      meta: true
      metaTag: "balanced"
      metaSummary: "Eternal Xiranite Light Armor und Armor Slab für frühe Ultimate-Einsätze."
      items: ["1134", "1390", "1388", "338"]
      availableFromLevel: 70
      teamContext: "Physische Teams mit Ultimate vor dem Haupt-Crush."
      evaluation: "Zwei Energieeffizienz-Teile bei weiterhin aktivem Pulser-Labs-Set. Wenn noch mehr Energie benötigt wird, kann ein Doppel-Armor-Slab-Setup sinnvoll sein."
    - id: "physical-double-slab"
      title: "Pulser Labs · doppelte Armor Slab"
      role: "support"
      meta: false
      items: ["1389", "1390", "1388", "1388"]
      availableFromLevel: 70
      teamContext: "Sehr frühe Ultimate mit wenigen Battle- und Combo-Skills."
      evaluation: "Zwei Armor Slabs für strengere Energie-Breakpoints. Nur einsetzen, wenn der Zeitgewinn den Verlust an Eigenschaden rechtfertigt."
  progression:
    - stage: "endgame"
      note: "Pulser Labs priorisieren, dann Energiebedarf pro Rotation prüfen; Arts Intensity ist für die Zermürbung besonders wichtig."
  generalNotes: "Hauptattribut Wille, Sekundärattribut Stärke. Pulser Labs ist aufgrund von Arts Intensity und Elektro-Schaden die bevorzugte Setbasis.\n\nAls Richtwert für typische Rotationen: acht Battle-/drei Combo-Skills können ohne Energie-Teil reichen; sieben bzw. sechs Battle-/drei Combo-Skills brauchen häufig ein Teil (Gilbertas 7 % Energiegewinn für Wächter können helfen). Bei sechs Battle-/zwei Combo-Skills zwei Energie-Teile einplanen; bei fünf Battle-/zwei Combo-Skills eher zwei Armor Slabs. P4 kann den Bedarf um ein Teil senken. Diese Breakpoints gelten nur für die jeweilige Rotation und verändern sich bei FP-Rückgewinnung, Team-Buffs und frühem Ultimate-Einsatz. Keine pauschalen Schadensprozente für Gear ohne das konkrete Datafield-Modell."
potentials:
  entries:
    - level: 1
      evaluation: "Crush-Multiplikator 1,2 → 1,4, Flächenschaden 40 → 50 %. Vor allem bei Crush-lastigen physischen Teams wertvoll; der Einzelziel-Explosionsmultiplikator selbst steigt nicht."
    - level: 2
      evaluation: "20 Wille und 16 Arts Intensity. Besonders Arts Intensity verbessert den Zermürbungsschaden und die Stärke der Elektrisierung."
    - level: 3
      evaluation: "6 % Elektro-Schaden pro durch Bolt Rush verbrauchter Elektro-Kumulierung, bis zu sechs Stapel für je 25 s. Für Main-DPS-Burst stark, aber die Stapel müssen beim Crush noch aktiv sein."
    - level: 4
      evaluation: "15 % geringere Ultimate-Kosten (80 → 68). Hilft vor allem frühen physischen Ultimates oder engen Energie-Breakpoints; in langen Arts-Rotationen weniger entscheidend."
    - level: 5
      evaluation: "Team-Intensity-Buff +15 (insgesamt 60) und 1,2-fache Intensity-Skalierung der Explosion (0,6 → 0,72 % pro Punkt). Stärkstes spätes Upgrade, aber für keine Rolle erforderlich."
teams:
  introduction: "Drei Spielweisen: Zermürbungs-Main-DPS mit vielen Kumulierungen, sekundärer Burst-DPS neben Avywenna oder Rossi und physischer Enabler vor dem Crush eines Carrys. Arcane ist ein besonders starker Kumulierungs-Duplikator, Antal die zugänglichere Option mit Elektro-Verstärkung. In physischen Teams bilden Chen und Pogranichnik mit einem Crush-Carry die natürliche Basis."
  roles: ["main-dps", "support", "hybrid"]
  meta:
    - id: "arcane-burst"
      title: "Elektro-Burst · Arcane & Antal"
      role: "main-dps"
      members: ["argent-flow", "arcane", "antal", "gilberta"]
      buildId: "electric-burst"
      evaluation: "Arcane und Antal duplizieren Kumulierungen für schnelle Zermürbung. Gilberta liefert Anfälligkeit, Schadensverstärkung und Energiegewinn für Wächter. Vier Natur-Kumulierungen vor der Ultimate können die letzte Stufe-4-Elektrisierung ermöglichen."
    - id: "liino-burst"
      title: "Elektro-Burst · Liino & Gilberta"
      role: "main-dps"
      members: ["argent-flow", "arcane", "gilberta", "liino"]
      buildId: "electric-burst"
      evaluation: "Liinos Elektro-Verstärkung, Arcanes Korrosion und Gilbertas kurzer Debuff bündeln den Burst. Ohne Antal dauert der Stapelaufbau länger; Liinos Ultimate vor erneuter starker Elektrisierung einsetzen."
    - id: "mifu-physical"
      title: "Physisch · Mi Fu"
      role: "support"
      members: ["mi-fu", "chen-qianyu", "pogranichnik", "argent-flow"]
      buildId: "physical-enabler"
      evaluation: "Chen baut Anfälligkeit auf, Pogranichnik Breach. Silberfluss verstärkt Mi Fus Crush und kann nach einem Crush mit seiner Ultimate eine neue Kumulierung von Anfälligkeit erzeugen. Zermürbung vor wichtigen Crushes erneuern."
  more:
    - id: "f2p-electric"
      title: "Elektro · ein limitierter Operator"
      role: "main-dps"
      members: ["argent-flow", "perlica", "antal", "arclight"]
      buildId: "electric-energy"
      evaluation: "Perlica aktiv spielen, Kumulierungen mit Antal duplizieren und Arclight für FP und zusätzliche Elektro-Kumulierungen nutzen. Schwächere Elektrisierung oder Arclights Verbrauch nicht direkt vor dem Burst auslösen."
    - id: "antal-liino"
      title: "Elektro · Arcane & Liino"
      role: "main-dps"
      members: ["argent-flow", "arcane", "antal", "liino"]
      buildId: "electric-burst"
      evaluation: "Antal und Arcane bauen Kumulierungen; Liino verstärkt Elektro. Erst Korrosion mit Arcane vorbereiten, Elektro-Kumulierungen anschließend für Natur-Aufbau freiräumen und die Ultimate zur Detonation nutzen."
    - id: "endmin-physical"
      title: "Physisch · Endministrator"
      role: "support"
      members: ["endministrator", "chen-qianyu", "pogranichnik", "argent-flow"]
      buildId: "physical-enabler"
      evaluation: "Gut zugängliche Crush-Variante. Endministrator detoniert Anfälligkeit und Silberfluss ergänzt eigenen Elektro-Burst; Breach und Elektrisierung vor dem Haupt-Crush vorbereiten."
    - id: "dapan-physical"
      title: "Physisch · Da Pan"
      role: "support"
      members: ["da-pan", "chen-qianyu", "pogranichnik", "argent-flow"]
      buildId: "physical-enabler"
      evaluation: "Da Pan ist an seinen Combo-Crush gebunden. Silberfluss kann mit seiner Ultimate eine zweite Detonation ermöglichen, besonders in kurzen Kämpfen."
    - id: "rossi-hybrid"
      title: "Rossi · Hybrid"
      role: "hybrid"
      members: ["argent-flow", "rossi", "arcane", "gilberta"]
      buildId: "electric-energy"
      evaluation: "Beide profitieren von Elektrisierung für alle Schadensarten. Plane konkurrierenden Verbrauch von Kumulierungen bewusst; nach Rossis Ultimate kann Hitze die nächste Rotation verändern."
    - id: "avywenna-hybrid"
      title: "Avywenna · Doppel-Burst"
      role: "hybrid"
      members: ["argent-flow", "avywenna", "arcane", "liino"]
      buildId: "electric-burst"
      evaluation: "Avywenna profitiert von Elektro-Kumulierung und Elektrisierung und verstärkt Elektro-Schaden. Beide haben einen späten Burst; häufig ist ein reines Silberfluss-Main-DPS-Team effizienter."
gameplay:
  pending: false
  explanation: "Elektro-Grundrotation: Anfälligkeit mit Battle 1 oder einem Verbündeten aufbauen → Silberfluss-Combo für Elektro-Kumulierung → mit Arcane/Antal weitere Kumulierungen duplizieren → Bolt Rush mit drei Kumulierungen für Stufe-4-Elektrisierung und vier Zermürbungsstapel. Wiederholen. Eine einfache 4+4+4-Rotation kann zwölf Stapel erreichen; alternativ die letzten vier über Natur-Kumulierungen und den Elektro-Hieb der Ultimate ergänzen. Buffs und Korrosion für den finalen Crush bündeln. Mit Liino die erzwungene schwächere Elektrisierung ihrer Ultimate vor Silberfluss' erneuter Elektrisierung einsetzen. Im F2P-Team Perlica aktiv spielen, Antal für Duplikation und Arclight für FP nutzen.\n\nPhysische Grundrotation: Chen erzeugt Anfälligkeit → Silberfluss-Combo und Chens Combo → Bolt Rush bei Elektro-Kumulierung → mit Chen auf vier Kumulierungen von Anfälligkeit aufbauen → Pogranichnik für Breach → erneut Anfälligkeit aufbauen und Crush des Carrys auslösen. Vor weiteren Crushes Zermürbung erneut anwenden; für eine neue Kumulierung von Anfälligkeit die Ultimate bei null Kumulierungen von Anfälligkeit landen lassen. In Mi-Fu-Rotationen kann das ihre Ultimate teilweise ersetzen.\n\nBolt Rush nicht vor dem zweiten Treffer abbrechen; Arts Intensity vor Breach oder Korrosion aktivieren. Nicht jede Rotation benötigt zwölf Stapel: Ein einzelner Stapel reicht für den vollen Crush-Bonus, während der eigene Burst von höheren Stapeln profitiert. Andere Operatoren aktiv spielen, um FP und Taumel effizienter aufzubauen."
  showcases: []
conclusion:
  verdict: "Silberfluss ist ein vielseitiger Burst-DPS und Enabler, der physischen Teams einen zusätzlichen Multiplikator und Elektro-Teams außergewöhnlich hohe Explosionsspitzen bietet. Er funktioniert mit zugänglichen Operatoren ebenso wie mit limitierten Supports. Entscheidend sind passende Kumulierungen, ein sauberer Crush und die richtige Reihenfolge der Buffs – nicht möglichst viele Potenziale."
  recommendation: "recommended"
  pullAdvice: "Eine starke P0-Option für Spieler, die Elektro-Burst oder physische Crush-Teams ausbauen möchten. Signature und Potenziale sind optional; verfügbare Waffen und Team-Synergien berücksichtigen."
  recommendedFor: ["Spieler mit Arcane, Antal, Gilberta oder Liino für Elektro-Burst.", "Physische Teams um Mi Fu, Endministrator oder Da Pan.", "Spieler, die Rotationen und große Burstfenster optimieren möchten."]
  skipIf: ["Du möchtest einen unkomplizierten konstanten Feld-DPS statt eines Burst-Operators.", "Du benötigst weder Elektro-Burst noch einen physischen Crush-Enabler."]
---
