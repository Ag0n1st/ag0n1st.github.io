---
# Vorläufiger Redaktionsstand aus den Nutzertranskripten Lin-0, IWinToLose und KyostinV.
# Neue v1.7-SKPORT-Gear-IDs und Datafield-Prozente werden nicht erfunden.
operator: kay
displayName: Kay
status: published
updatedAt: 2026-11-29
listing:
  releaseDate: 2026-11-25
  listedAt: 2026-11-29
  category: character
  summaryDe: "Kay als Natur-Vanguard: rasche Kombos, FP-Rückgewinnung und Synergien mit Typhoeus."
  summaryEn: "Kay as a Nature Vanguard: quick combos, SP generation and Typhoeus synergy."
  visible: true
guideVideo: {}
overview:
  summary: >-
    Kay ist eine 6★-Natur-Vanguard mit Stangenwaffe. Sie wirft bis zu drei
    Waffen aus, sammelt sie wieder ein und erzeugt über ihre sehr schnelle
    Kombofertigkeit FP sowie garantierte Natur-Explosionen. Das unterstützt
    vor allem Typhoeus, deren Zeichen von zusätzlichen Natur-Explosionen
    profitieren. Kay bietet außerdem kleinere Team-Buffs, Natur-Anhaftung
    und Heilung durch eingesammelte Picknick-Snacks.
  traits: ["Arts Burst", "SP Recovery", "Nature Infliction"]
  strengths:
    - "Sehr kurze Combo-Abklingzeit mit wiederholter FP-Rückgewinnung und garantierten Natur-Explosionen."
    - "Außergewöhnliche Synergie mit Typhoeus: zusätzliche Explosionen liefern mehr Zeichen und Jagdpfeile."
    - "Kleine Arts-/Natur-Schadensboni, Heilung und zusätzliche FP durch eingesammelte Snacks."
    - "Kann mit drei zurückgeholten Waffen gezielt Verbrennung auslösen und weitere Team-Combos aktivieren."
  weaknesses:
    - "Die drei Waffen müssen gezielt eingesammelt oder durch die Kampffertigkeit zurückgeholt werden."
    - "Außerhalb von Typhoeus-Teams stehen ihr häufig stärkere, einfachere Support-Alternativen gegenüber."
    - "Die Ultimate kostet sehr viel Energie; Energieeffizienz und Combo-Anzahl bestimmen ihre Verfügbarkeit."
    - "Natur-Anhaftung kann in Kryo-, Hitze- und Corrosion-Rotationen das gewünschte Element-Timing stören."
  ratings:
    difficulty: 3
    flexibility: 2
  partners: []
operatorKit:
  playstyle: >-
    Kay beginnt mit drei verfügbaren Waffen. Jede Kombofertigkeit
    wirft eine davon auf das Feld, erzeugt FP und löst zwangsweise
    eine Natur-Explosion aus. Die Combo reagiert auf Natur-Anhaftung
    oder Arts-Burst-Schaden, solange noch mindestens eine Waffe
    verfügbar ist. Nach drei Würfen musst du Waffen per Kontakt
    aufnehmen oder mit ihrer Kampffertigkeit einsammeln. Das
    Einsammeln liefert einen kurzen Team-Buff auf verursachten
    Arts- und Natur-Schaden sowie zusätzliche Stapel für ihre
    Kampffertigkeit. Werden drei Stapel damit verbraucht, löst
    die Fertigkeit sogar Verbrennung aus. Ihre Ultimate bringt
    Natur-Anhaftung an, erzeugt FP und hinterlässt heilende Snacks;
    diese lassen sich auch während der Bewegung aufheben.
    Priorisiere regelmäßige Combo-Auslösungen und setze die
    Kampffertigkeit möglichst erst ein, wenn mehrere Waffen
    zur Rückholung bereitliegen. Für Typhoeus ist der zusätzliche
    Natur-Burst besonders wertvoll, da er ihre Zeichenversorgung
    deutlich beschleunigt.
skills:
  priority:
    order: [combo, ultimate, battle, basic]
    comparisons: [">", ">", ">"]
    targetLevels: {combo: "M3", ultimate: "M3", battle: "M1–M3", basic: "optional"}
  active:
    basic: >-
      Schneller physischer Basisangriff mit FP-Rückgewinnung auf dem
      Abschluss. Für Kay als Support kein vorrangiges Upgrade;
      lass die Feldzeit möglichst beim Haupt-DPS.
    battle: >-
      Sammelt alle geworfenen Waffen zurück, bringt Natur-Anhaftung an
      und verbraucht aufgebaute Waffenstapel für stärkeren Schaden.
      Bei drei Stapeln wird zusätzlich Verbrennung erzwungen.
      Nicht ohne Not vor dem dritten Waffenwurf einsetzen.
    combo: >-
      Ihr wichtigstes Werkzeug: Bei Natur-Anhaftung oder Arts Burst
      wirft Kay eine Waffe, gewinnt FP und löst einen weiteren
      Natur-Burst aus. Die sehr kurze Abklingzeit macht sie zur
      Ressourcengeberin für Teams um Typhoeus.
    ultimate: >-
      Verursacht mehrfache Natur-Treffer, bringt Natur-Anhaftung an
      und erzeugt FP. Drei Picknick-Snacks heilen und geben beim
      Einsammeln weitere FP. Durch die hohen Energiekosten
      braucht Kay in manchen Rotationen viel Ultimate-Energiegewinn.
  combatTalents: []
  shipTalents: []
weapons:
  recommendations:
    - weaponId: "1996"
      category: bis
      evaluation: >-
        Sweet Deal ist Kays Signature-Waffe und bietet
        Ultimate-Energiegewinn sowie Team-Buffs auf Angriff und
        verursachten Arts-Schaden. Die beste allgemeine Wahl.
    - weaponId: "1995"
      category: bp
      evaluation: >-
        Raid Comet liefert sehr hohen Ultimate-Energiegewinn
        und erleichtert dadurch Rotationen mit Kays teurer
        Ultimate. Besonders praktikabel ohne viele Zusatzeinsätze.
    - weaponId: "1032"
      category: alternative
      evaluation: >-
        Blessing of Lustrous Carmine (Camilles Signature) bringt
        ebenfalls Ultimate-Energiegewinn und Team-Angriffsbonus.
        Eine gute Alternative, wenn sie bereits vorhanden ist.
    - weaponId: "93"
      category: f2p
      evaluation: >-
        Chimeric Justice ist eine einfachere Übergangslösung mit
        Ultimate-Energiegewinn, aber deutlich weniger Team-Buffs.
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
  generalNotes: >-
    Sweet Deal (SKPort-ID 1996) und Raid Comet (ID 1995)
    sind offiziell im v1.7-Waffenkatalog eingetragen. Die
    Wiki-Detailtabellen stehen jedoch noch aus; Waffennamen
    und Icons sind bestätigt, fehlende Werte werden nicht
    ergänzt. Datafield-Vergleiche gelten nur im ausgewiesenen Modell.
equipment:
  builds: []
  progression:
    - stage: endgame
      note: "Frontiers als Zielset für häufige Combo-Auslösungen und FP-Unterstützung; neue v1.7-Teile noch nicht vollständig offiziell katalogisiert."
  generalNotes: >-
    Für Kay ist ein Frontiers-Set mit passender Stärke, Beweglichkeit
    und ausreichendem Ultimate-Energiegewinn vorgesehen. Die
    benötigten neuen v1.7-Teile (Heavy Steel Plate, Heavy Gauntlets,
    Composite RHA) werden erst bei bestätigten offiziellen
    SKPORT-Item-IDs als vollständige Build-Cards angezeigt.
    Bis dahin ist bewusst kein vermeintlich exakter Vierer-Build
    hinterlegt. Ihre Ultimate kostet 150 Energie; je nach
    Teamrotation kann die Protocol-Pass-Waffe mit hohem
    Energiegewinn die bessere praktische Wahl sein.
potentials:
  entries:
    - level: 1
      evaluation: "Verbessert die Kurzzeit-Buffs auf Arts- und Natur-Schaden und verlängert ihre Dauer. Vor allem mit Typhoeus eine sinnvolle Verbesserung."
    - level: 2
      evaluation: "Mehr Stärke und Natur-Schaden; für Kay als Ressourcensupport nur geringer Teamgewinn."
    - level: 3
      evaluation: "Mehr eigener Battle- und Ultimate-Schaden. Selten ein Grund für zusätzliche Pulls."
    - level: 4
      evaluation: "Reduziert die Energiekosten der teuren Ultimate; kann Rotationen oder Energieeffizienz-Builds erleichtern."
    - level: 5
      evaluation: "Kürzerer Combo-Cooldown und mehr FP pro Combo. Für häufige Natur-Bursts ein starkes, aber teures Komfort-Upgrade."
teams:
  introduction: >-
    Kay ist keine klassische Haupt-DPS. Ihr wertvollster Platz ist
    in Typhoeus-Teams, wo Natur-Explosionen und schnelle Combo-Skills
    sofort in mehr Zeichen und Jagdpfeile umgewandelt werden.
  roles: [support]
  meta:
    - id: typhoeus-corrosion
      title: "Typhoeus · Corrosion"
      role: support
      members: [typhoeus, kay, arcane, xaihi]
      evaluation: "Kay erzwingt Natur-Explosionen; Arcane dupliziert Inflictions und Xaihi bereitet den Corrosion-Burst vor. Die Combo-Reihenfolge verhindert Zeichen-Überlauf."
    - id: typhoeus-mono-nature
      title: "Typhoeus · Natur"
      role: support
      members: [typhoeus, kay, gilberta, liino]
      evaluation: "Mehr Natur-Anhaftungen und kontrollierte Verbrennung aus Kays drei eingesammelten Waffen können Gilberta und Liino unterstützen."
  more:
    - id: typhoeus-hybrid
      title: "Typhoeus · Arcane & Liino"
      role: support
      members: [typhoeus, kay, arcane, liino]
      evaluation: "Alternative mit Arcanes Infliction-Duplikation und Liinos Natur-Verstärkung. Die hohe Combo-Frequenz hilft, FP für Typhoeus bereitzustellen."
    - id: yvonne-flex
      title: "Yvonne · situativ"
      role: support
      members: [yvonne, kay, arcane, xaihi]
      evaluation: "Kay ist ein situativer FP-Support. Ihre Natur-Anhaftungen können aber die Kryo-Aufbauphase stören; für Yvonne gibt es meist passendere Optionen."
gameplay:
  pending: false
  explanation: >-
    Halte Natur-Anhaftung oder Arts-Bursts in regelmäßigen Abständen
    bereit, um Kays kurze Combo-Abklingzeit auszunutzen. Nach drei
    Combo-Würfen liegt ihr gesamtes Waffenarsenal auf dem Boden:
    Sammle es mit der Kampffertigkeit ein, damit Kay wieder
    Combos auslösen kann. Für Verbrennung und drei Buff-Stapel
    ist die Rückholung aller Waffen besonders wertvoll.
    Nutze die Ultimate für Natur-Anhaftung und zusätzliche FP;
    ihre Snacks und die Talent-Waffel helfen durch Heilung und
    FP auf dem Weg zur nächsten Rotation. In Typhoeus-Teams
    vermeide es, Zeichen zu überfüllen, und platziere Kays Combo
    passend zwischen den Natur-Explosionen ihrer Mitspieler.
  showcases: []
conclusion:
  verdict: >-
    Kay ist eine starke Komfort- und Ressourcenoption für Typhoeus.
    Sie kann enorm viele Natur-Explosionen und FP liefern, verlangt
    aber ein Auge auf ihre drei Waffen und deren Rückholung.
    Als allgemeiner Vanguard ist sie einsetzbar, im Vergleich
    zu etablierten Alternativen außerhalb der Natur-Teams jedoch
    deutlich weniger überzeugend.
  recommendation: conditional
  pullAdvice: "Besonders sinnvoll für Typhoeus-Spieler, die mehr Natur-Bursts, Zeichen und FP in ihrer Rotation benötigen."
  recommendedFor:
    - "Typhoeus-Teams, die regelmäßige Natur-Bursts und eine stabile Zeichenversorgung nutzen."
    - "Spieler, die Combo- und FP-Ressourcen aktiv planen und Kays Waffenmechanik mögen."
  skipIf:
    - "Deine Hauptteams benötigen keine Natur-Anhaftung und profitieren kaum von zusätzlichen Arts-Bursts."
    - "Du bevorzugst einen universellen, einfach zu spielenden Support ohne Waffen-Einsammelmechanik."
---
