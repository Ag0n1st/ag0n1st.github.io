---
operator: kay
displayName: Kay
status: published
updatedAt: 2026-12-17
listing:
  releaseDate: 2026-11-25
  listedAt: 2026-11-29
  category: character
  summaryDe: "Kay als Natur-Vanguard: rasche Kombos, FP-Rückgewinnung und Synergien mit Typhoeus."
  summaryEn: "Kay as a Nature Vanguard: quick combos, SP generation and Typhoeus synergy."
  visible: true
guideVideo: {}
overview:
  summary: "Kay ist eine limitierte 6★-Natur-Vanguard mit Stangenwaffe. Ihr Schwerpunkt liegt auf FP-Rückgewinnung, häufigen Natur-Explosionen und Ressourcen für das Team – nicht auf eigenem Schaden. Mit Typhoeus entsteht ein Kreislauf aus Natur-Explosionen, Zeichen und neuen Jagdpfeilen, der besonders lange Angriffsfenster ermöglicht."
  traits: ["Arts Burst", "SP Recovery", "Nature Infliction"]
  strengths: ["6 Sekunden Combo-Cooldown auf M3; 12 FP pro Treffer und erzwungene Natur-Explosion.", "Hervorragende Synergie mit Typhoeus: mehr Zeichen, Jagdpfeile und FP.", "Natur-Kumulierungen, erzwungene Verbrennung, Team-Schadensboni und heilende Snacks in einem Slot.", "Frontiers lässt sich durch die häufigen Combos zuverlässig aktiv halten."]
  weaknesses: ["Drei Waffen als begrenzter Vorrat; manuelles Einsammeln kann Bewegung und Rotationen erschweren.", "150 Ultimate-Energie erfordern bewusstes Gear- und Combo-Timing.", "Außerhalb von Typhoeus oft weniger effektiv als spezialisierte Vanguard-Alternativen.", "Zusätzliche Natur-Kumulierungen können Kryo-, Hitze- und Korrosion-Rotationen stören."]
  ratings:
    difficulty: 1
    flexibility: 1
    accessibility: 1
  accessibilityNote: "Die neuen Meta-Ausrüstungsteile setzen das neue Gebiet in Wuling voraus." 
  featuredBuildId: "frontiers-energy"
  partners: ["typhoeus", "arcane", "gilberta", "liino"]
operatorKit:
  playstyle: "Kay startet jeden Kampf mit drei Waffen. Ihre Combo wirft eine Waffe und erzwingt eine Natur-Explosion. Auslöser sind das Anwenden einer Natur-Kumulierung oder der Schaden einer beliebigen Arts-Explosion – mindestens eine Waffe muss verfügbar sein. Beim Einsammeln erhält Kay einen Waffenstapel für die Kampffertigkeit und das Team einen separaten Schadensbuff.\n\nBeide Stapelzähler sind unabhängig: Der Buff hält je Stapel 15 s, die Waffenstapel bleiben bis zur Kampffertigkeit erhalten. Drei Rückholungen ergeben auf maximalem Talent 4,5 % Arts-Schaden plus weitere 4,5 % Natur-Schaden, also insgesamt 9 % für Natur-Schaden.\n\nDie Kampffertigkeit holt alle Waffen zurück, verbraucht die Stapel und erzwingt bei drei Stapeln Verbrennung. Auch vorher manuell eingesammelte Waffen zählen.\n\nDie Ultimate liefert Natur-Kumulierungen und FP; Snacks und Waffeln sind zusätzliche FP- und Heilquellen, aber keine Waffen. Plane die Combos um ihren Cooldown, statt Natur-Kumulierungen blind zu spammen."
skills:
  priority:
    order: ["combo", "ultimate", "battle", "basic"]
    comparisons: [">", ">=", ">"]
    targetLevels:
      combo: "M3"
      ultimate: "M3"
      battle: "M1–M3"
      basic: "optional"
  active:
    basic: "Der Abschlussangriff erzeugt 20 FP und 17 Taumel. Die physische Angriffsfolge ist nicht Kays Schwerpunkt; nutze vorzugsweise die Feldzeit des Haupt-DPS."
    battle: "Kostet 100 FP, sammelt alle geworfenen Waffen ein und baut Natur-Kumulierungen auf. Pro verbrauchtem Hot-Edgy-Naives-Stapel steigt der Schadensmultiplikator um 100 Prozentpunkte. Bei drei Stapeln wird zusätzlich eine fünfsekündige Verbrennung erzwungen. Bereits manuell gesammelte Waffen zählen mit; frühzeitiger Einsatz verbraucht dennoch alle vorhandenen Stapel."
    combo: "Auf M3: 6 s Abklingzeit, 12 FP, 5 Taumel und 5 Ultimate-Energie pro Treffer. Die Combo erzwingt eine Natur-Explosion, unabhängig von vorhandenen Natur-Kumulierungen. Nur mit mindestens einer verfügbaren Waffe auslösbar. Maximieren, weil FP-Rückgewinnung und Cooldown mit dem Level skalieren; der erzwungene Burst selbst nicht."
    ultimate: "150 Energie. Der erste von drei Treffern baut eine Natur-Kumulierung auf, der letzte erzeugt 30 FP und 20 Taumel. Drei Picknick-Snacks liefern beim Aufheben je 10 FP und Heilung auf Basis der Beweglichkeit. Insgesamt sind damit bis zu 60 FP möglich. Snacks nicht auf Kosten des Burstfensters einsammeln; Typhoeus kann sie teilweise während ihrer Bewegung aufnehmen."
  combatTalents:
    - talentId: "bottomless-arsenal"
      evaluation: "Waffenstapel für die Kampffertigkeit und zeitlich begrenzte Team-Buffs getrennt betrachten. Sammle möglichst drei Waffen gleichzeitig kurz vor dem Burst, sofern die Rotation das erlaubt. Nach Kampfende werden alle Waffen automatisch zurückgeholt."
    - talentId: "have-a-waffle"
      evaluation: "Bei Taumel oder einem Taumelknoten fällt auf maximalem Talent alle 20 s eine Waffel: 10 FP und Heilung beim Einsammeln, wie bei einem Ultimate-Snack."
  shipTalents: []
weapons:
  recommendations:
    - weaponId: "1996"
      category: "bis"
      evaluation: "Sweet Deal ist Kays Best-in-Slot-Waffe mit Team-ANG und Arts-Schaden, aber keine Voraussetzung für Kay. Wenn du sie bereits besitzt, nutze das Signature-Setup."
    - weaponId: "1995"
      category: "bp"
      speciallyRecommended: true
      evaluation: "Besonders bei Kay lohnt sich Raid Comet: Die Battle-Pass-Waffe ist vollkommen ausreichend; die höhere ULT-Effizienz unterstützt zuverlässige Rotationen. Die Signature ist nicht nötig."
    - weaponId: "1032"
      category: "alternative"
      evaluation: "Camilles Signature Blessing of Lustrous Carmine bietet 28,8 % Ultimate-Energiegewinn und 9,6 % Team-ANG bei R4 ohne Buff-Aufbau. Der Hitze-Schadensbonus hilft Kay nicht, dennoch eine starke Option, falls verfügbar."
    - weaponId: "93"
      category: "f2p"
      evaluation: "Chimeric Justice oder alternativ Beacon of Duty sind Übergangslösungen, wenn vor allem Energieeffizienz fehlt. Ihre Team-Buffs sind geringer; Frontiers möglichst erhalten."
  comparisons:
    - id: kay-support
      title: "Kay Support · Datafield"
      sourcePageType: character-profile
      sourceNote: "Datafield"
      snapshotDate: "2026-11-29"
      referenceWeaponId: "1996"
      referenceRank: 4
      comparisonConditions: >-
        Öffentliches Datafield-Charakterprofil Kay, Standard-Szenario,
        Stand 29.11.2026. Sweet Deal R4 = 100 % innerhalb dieses
        Modells; nicht als allgemeine Team-DPS interpretieren.
        Rotation, Energiebedarf und Waffenrang beeinflussen die Praxis.
      entries:
        - {weaponId: "1996", rank: 9, performancePercent: 108.8}
        - {weaponId: "1996", rank: 4, performancePercent: 100}
        - {weaponId: "1032", rank: 9, performancePercent: 98.8}
        - {weaponId: "1995", rank: 9, performancePercent: 94}
        - {weaponId: "1032", rank: 4, performancePercent: 93.8}
        - {weaponId: "1995", rank: 4, performancePercent: 92}
        - {weaponId: "93", rank: 9, performancePercent: 88}
  generalNotes: "Raid Comet ist für Kay vollkommen ausreichend und meine Hauptempfehlung. Sweet Deal bietet stärkere Team-Buffs, ist aber kein notwendiger Pull. Die höhere ULT-Effizienz von Raid Comet kann Rotationen erleichtern. Die Datafield-Werte unten sind modellabhängig und keine allgemeine Pull-Empfehlung."
equipment:
  builds:
    - id: "signature"
      title: "Signature · Sweet Deal"
      role: "support"
      meta: true
      metaSummary: "Empfehlung mit Sweet Deal, wenn du Kays Signature bereits besitzt."
      items: ["2057","2055","2052","1237"]
      availableFromLevel: 70
      evaluation: "Die schwere Stahlplattenrüstung liefert zusätzliche ULT-Effizienz als Ausgleich für die geringere Energieeffizienz der Signature gegenüber Raid Comet. Sweet Deal ist eine starke Option für Team-Buffs, aber keine Voraussetzung für Kay."
    - id: "frontiers-energy"
      title: "Battle Pass · Allrounder"
      role: "support"
      meta: true
      metaTag: "balanced"
      metaSummary: "Hauptempfehlung mit Raid Comet: ausgewogene Mischung aus Schaden, Attributen und ULT-Effizienz."
      items: ["310","2055","2052","1237"]
      availableFromLevel: 70
      evaluation: "Meine Hauptempfehlung für die meisten Spieler. Raid Comet reicht für Kay vollkommen aus. Grenzgebiet-Rüstung S1 und Komposit-RHA verbinden Eigenschaden und Attribute mit der ULT-Effizienz der Handschuhe und des Xiranit-Kits. Das 3er-Grenzgebiet-Set bleibt aktiv."
    - id: "frontiers-damage"
      title: "Battle Pass · Schadensfokus"
      role: "support"
      meta: true
      metaTag: "max-dmg"
      metaSummary: "Mehr Combo-Schaden mit Raid Comet, wenn die Ultimate bereits zuverlässig verfügbar ist."
      items: ["310","2055","302","1237"]
      availableFromLevel: 70
      evaluation: "Die nächste Empfehlung nach Allrounder und Signature. Das Grenzgebiet-Funkgerät ersetzt das Komposit-RHA und erhöht den Kombofertigkeitsschaden. Die ULT-Effizienz der Ausrüstung bleibt gegenüber dem Allrounder gleich; der Wechsel lohnt sich, wenn du mehr Eigenschaden statt zusätzlicher Sekundärattribute brauchst."
    - id: "frontiers-rift"
      title: "Battle Pass · Heilungsfokus"
      role: "support"
      meta: true
      metaSummary: "Situative Raid-Comet-Alternative mit mehr Beweglichkeit für Heilung und zuverlässiger Ultimate."
      items: ["2057","2055","2052","1384"]
      availableFromLevel: 70
      evaluation: "Wenn du stärker auf Kays Heilung angewiesen bist, nutze die schwere Stahlplattenrüstung und Rissforscher-Silberklinge. Mehr Beweglichkeit und ULT-Effizienz unterstützen die Heilung und Verfügbarkeit ihrer Ultimate; das Grenzgebiet-Set bleibt aktiv."
    - id: "aic-transition"
      title: "Übergangs-Setup · AIK-Einsatz"
      role: "support"
      meta: false
      items: ["1117","1123","1120","1120"]
      availableFromLevel: 60
      evaluation: "Bis zur Freischaltung der passenden Grenzgebiet-Blaupausen: AIK-Einsatzvollharnisch, Einsatzhandschutz und zweimal Einsatzglimmer. Hohe ULT-Effizienz und der 3er-Setbonus machen das Level-60-Setup zu einer guten Übergangslösung."
  progression:
    - stage: "late"
      note: "AIK-Einsatz auf Level 60 bis zur Freischaltung der Grenzgebiet-Blaupausen."
    - stage: "endgame"
      note: "Battle-Pass-Allrounder als Standard; Signature, Schadens- oder Heilungsfokus je nach Waffe und Situation."
  generalNotes: "Raid Comet ist meine Hauptempfehlung: Kays Signature ist nicht notwendig. Starte mit dem Battle-Pass-Allrounder; Sweet Deal ist eine starke Alternative, falls bereits vorhanden. Für spezielle Situationen folgen Schadensfokus und Heilungsfokus. Bis zur Freischaltung der Grenzgebiet-Blaupausen nutze das AIK-Einsatz-Übergangssetup. Alle vier Endgame-Varianten behalten den 3er-Grenzgebiet-Setbonus. Die Datafield-Waffenvergleiche beschreiben ein eigenes Modell und ersetzen nicht diese praktischen Build-Empfehlungen."
potentials:
  entries:
    - level: 1
      evaluation: "Sinnvollstes frühes Upgrade für Typhoeus: +2 Prozentpunkte auf beide Buffs je Stapel, 25 s statt 15 s Dauer und ein Hot-Edgy-Naives-Stapel zu Kampfbeginn. Bei drei Buff-Stapeln insgesamt 21 % Natur-Schaden. Außerhalb von Natur-Teams deutlich weniger wertvoll."
    - level: 2
      evaluation: "20 Stärke und 10 % Natur-Schaden erhöhen Kays Eigenschaden, tragen aber nur wenig zum gesamten Teamschaden bei."
    - level: 3
      evaluation: "1,2-facher Bonus-Multiplikator pro Hot-Edgy-Naives-Stapel und 1,2-facher Ultimate-Multiplikator. Kein nennenswertes Team-Upgrade."
    - level: 4
      evaluation: "150 → 127,5 Ultimate-Energie. Wertvoll, wenn dadurch ein Battle- oder Combo-Skill aus der Rotation entfällt; sonst hauptsächlich Komfort."
    - level: 5
      evaluation: "Combo-Cooldown −1 s, 30 % mehr FP-Rückgewinnung (12 → 15,6 auf M3) und höherer Skill-Schaden. Mehr Combos und FP machen dieses Potenzial stark, aber teuer; P0 genügt."
teams:
  introduction: "Kay ist ein Ressourcen-Support, kein Carry. Typhoeus ist aktuell ihr mit Abstand überzeugendster Partner. Natur-Teams können ihren Burst ohne Korrosion nutzen oder mit Arcane und Xaihi einen Korrosions-Burst vorbereiten. Yvonne und DPS-Arcane sind spielbare, aber meist weniger effiziente Alternativen."
  roles: ["support"]
  meta:
    - id: "typhoeus-corrosion"
      title: "Typhoeus · Korrosion"
      role: "support"
      members: ["kay", "typhoeus", "arcane", "xaihi"]
      evaluation: "Arcane dupliziert Kumulierungen und löst starke Korrosion aus; Xaihi liefert Kryo und Verstärkung. Kay erzeugt zusätzliche Zeichen, um Typhoeus' Jagdpfeile und FP-Verbrauch zu versorgen."
    - id: "typhoeus-mono-nature"
      title: "Typhoeus · Natur & Verbrennung"
      role: "support"
      members: ["kay", "typhoeus", "gilberta", "liino"]
      evaluation: "Gilberta hält Natur-Kumulierungen bereit. Kays Kampffertigkeit mit drei Stapeln erzwingt Verbrennung und triggert Liinos und Gilbertas Combos. Eine konkurrenzfähige Variante ohne Arcane und Korrosion."
  more:
    - id: "typhoeus-hybrid"
      title: "Typhoeus · Arcane & Liino"
      role: "support"
      members: ["kay", "typhoeus", "arcane", "liino"]
      evaluation: "Arcane ermöglicht häufige Natur-Bursts; Liino verstärkt Typhoeus. Verbrennung gezielt für Liinos Combo einsetzen."
    - id: "typhoeus-budget"
      title: "Typhoeus · zugängliche Variante"
      role: "support"
      members: ["kay", "typhoeus", "fluorite", "xaihi"]
      evaluation: "Fluorite kann als günstiger Natur-Partner Arcane ersetzen. Weniger Buffs und andere Cooldowns; passe die Rotation entsprechend an."
    - id: "yvonne-flex"
      title: "Yvonne · situativ"
      role: "support"
      members: ["kay", "yvonne", "arcane", "xaihi"]
      evaluation: "Yvonne kann Natur-Kumulierungen verbrauchen, bevorzugt aber Kryo und Korrosion für ihre stärksten Rotationen. Kay benötigt hier mehr Timing und manuelle Rückholungen; Raid Comet erleichtert die Energieversorgung."
    - id: "arcane-dps"
      title: "Arcane · situativ"
      role: "support"
      members: ["kay", "arcane", "liino", "gilberta"]
      evaluation: "Spielbar, aber Arcane ist stärker durch Cooldowns als FP begrenzt. Kay kann ihre Combos und Buffs beisteuern, ohne Korrosion selbst auszulösen; Link-Supports wie Akekuri sind oft die bessere Wahl."
gameplay:
  pending: false
  explanation: "Grundrotation: Natur-Kumulierungen oder Arts-Burst kurz vor Ablauf von Kays Combo-Cooldown vorbereiten, Combo auslösen und Waffenbestand prüfen. Bei drei geworfenen Waffen entweder manuell eine zurückholen oder mit der Kampffertigkeit alle einsammeln. Wenn Verbrennung benötigt wird, die drei Hot-Edgy-Naives-Stapel nicht vorzeitig verbrauchen. Die zeitversetzte Explosion von Natur-Kumulierungen kann nach Ablauf des Cooldowns eine Combo auslösen. Kay vor Arcane in der Teamreihenfolge platzieren, wenn beide Combos gleichzeitig bereitstehen und Kay zuerst auslösen soll.\n\nIm Typhoeus/Korrosions-Team zuerst Typhoeus' Power Shots und Combo zum Zeichenverbrauch einsetzen, dann Kays Combo und Arcanes Natur-Kumulierungen für neue Zeichen. Xaihis Kryo-Kumulierungen und Arcanes Duplikation für hochstufige Korrosion vorbereiten; danach drei Waffen einsammeln, Kay-Ultimate und Support-Buffs einsetzen, taumeln und Typhoeus' Burst spielen.\n\nIm Team mit Gilberta und Liino stattdessen Gilberta für Natur-Kumulierungen nutzen, drei Waffen aufbauen und Kays Kampffertigkeit für Verbrennung und weitere Combos einsetzen.\n\nIn Yvonne-Teams Waffen eher manuell aufsammeln, damit Natur nicht versehentlich die Kryo- oder Korrosionsphase stört. Die Ultimate-Snacks nach Möglichkeit zwischen Burstfenstern einsammeln; keine Combo oder einen wichtigen Angriff für einen Snack opfern."
  showcases: []
conclusion:
  verdict: "Kay erfüllt ihre Vanguard-Rolle hervorragend, wenn ein Team ihre schnellen Combos und Natur-Explosionen verwerten kann. Typhoeus gewinnt vor allem Ressourcen, Komfort und längere Schadensfenster; das bedeutet nicht in jeder Rotation automatisch einen großen DPS-Zuwachs. Außerhalb dieses Teams ist Kay deutlich situativer und verlangt für vergleichbare Ergebnisse häufig mehr Aufwand."
  recommendation: "conditional"
  pullAdvice: "Mit Typhoeus eine gute Investition auf P0. Ohne Typhoeus eher optional; nicht allein für die FP-Rückgewinnung in einem beliebigen Team pullen."
  recommendedFor: ["Typhoeus-Spieler, die mehr Zeichen, Jagdpfeile und FP in ihren Rotationen benötigen.", "Natur-Teams mit häufigen Arts-Explosionen und bewusstem Combo-Timing."]
  skipIf: ["Deine Haupt-DPS benötigen überwiegend Kryo-, Hitze- oder Elektro-Kumulierungen und haben bessere Vanguard-Optionen.", "Du möchtest einen universellen Support ohne zusätzliche Sammelmechanik."]
---
