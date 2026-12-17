---
operator: mimino
displayName: Mimino
status: published
updatedAt: 2026-12-17
listing:
  releaseDate: 2026-12-16
  listedAt: 2026-12-17
  category: character
  summaryDe: "Mimino: kostenlose 5★-Physical-Supporterin, Stern von morgen, 600 Wille und F2P-Teams."
  summaryEn: "Mimino: free 5-star Physical Supporter, Star of Tomorrow, 600 Will and F2P teams."
  visible: true
overview:
  summary: "Mimino ist eine 5★-Unterstützerin für physische Teams. Sie kombiniert physische Verstärkung, Empfänglichkeit, Schutz und Anfälligkeitskumulierungen mit einer außergewöhnlich wertvollen Support-Handfeuerwaffe. Seit dem 16.12.2026 sind sie und Stern von morgen im Geschenk-Event auf P5 kostenlos erhältlich."
  traits: ["Amp","Physical Susceptibility","Protect","Lift"]
  strengths: ["Mimino und ihre Signature-Waffe sind im Geschenk-Event kostenlos auf P5 erhältlich.","Physische Verstärkung, Empfänglichkeit, Schutz und zusätzliche Anfälligkeitskumulierungen in einem Slot.","Markierung mit anschließender Kombodetonation kostet effektiv nur 50 FP und aktiviert zuverlässig den Waffen- und Xiranit-Team-Buff.","Einfacher Einstieg und starke Synergie mit Endministrator, Chen und Mi Fu; die Waffe ist auch für andere Operatoren interessant."]
  weaknesses: ["Vor allem auf physischen Schaden zugeschnitten; außerhalb davon sinkt der Mehrwert ihrer eigenen Verstärkung und Empfänglichkeit.","Die große DEF-Zone benötigt einen passenden Statusauslöser und die Kombo hat selbst auf P3/M3 19 s Abklingzeit.","Hoher Ultimate-Energiebedarf bei geringer eigener Taumel-Erzeugung; mobile Gegner und kurze Bufffenster erfordern Timing."]
  ratings:
    difficulty: 1
    flexibility: 3
    accessibility: 3
  accessibilityOverride: true
  accessibilityNote: "Operatorin und Waffe sind kostenlos auf P5 erhältlich (während des Geschenk-Events). Das Meta-Set benötigt jedoch Level-70-Ausrüstung und freigeschaltete Blaupausen; bis dahin sind einfachere Wille-/ULT-Effizienz-Teile nutzbar. Deshalb insgesamt 3/5; die exakte Übergangskombination folgt noch."
  featuredBuildId: "xiranite-support"
  partners: ["endministrator","chen-qianyu","pogranichnik","lifeng","mi-fu"]
operatorKit:
  playstyle: "Mimino markiert einen Gegner mit einem tragbaren Verteidiger. Der erste Einsatz ihrer Kampffertigkeit kostet 100 FP, gibt 50 FP zurück und schaltet den zweiten Einsatz frei. Die manuelle Detonation kostet weitere 50 FP. Besser ist es, die Kombo durch Hochwerfen, Niederschlagen, Erstarrung oder Bewegungsunfähigkeit am markierten Gegner auszulösen: Die verstärkte Detonation erfolgt nach 1,5 s, erzeugt eine größere Zone für 10 s und fügt Anfälligkeit hinzu. Die manuelle Variante erzeugt nur eine kleine Zone für 3 s. Beide Zonen gewähren Schutz und physische Verstärkung. Stelle den Haupt-DPS in die Zone und nutze die Buffs vor dem wichtigen Crush. Ihre Ultimate erzwingt Hochwerfen und legt für 12 s physische Empfänglichkeit auf Gegner. Bei 600 Wille ist die Skalierung ausgeschöpft. Die Zonen gewähren zudem Ausdauerregeneration; die FP-Rückgabe erleichtert lange Kämpfe, kann aber die Ultimate-Energiegewinnung reduzieren."
skills:
  priority:
    order: ["combo","battle","ultimate","basic"]
    comparisons: [">","=",">"]
    targetLevels:
      combo: "M3"
      battle: "M3"
      ultimate: "M3"
      basic: "1"
  active:
    basic: "Kann auf Stufe 1 bleiben. Mimino soll außerhalb des Feldes unterstützen; ihr Basisangriff erhöht keinen Team-Buff. Der Abschlussangriff erzeugt 16 Taumel, die Reichweite kann gegen mobile Gegner situativ nützlich sein."
    battle: "M3 maximiert die Grundwerte der physischen Verstärkung und des Schutzes. Markierung 100 FP, Rückgabe 50 FP. Die verstärkte Kombodetonation ist vorzuziehen: 10 s statt 3 s Zone, auf M3 10 % physische Verstärkung statt 7 %. Die Anfälligkeitskumulierung unterstützt den nächsten Crush. Manuelle Detonation nur, wenn der Combo-Auslöser fehlt oder sofort benötigt wird."
    combo: "Höchste Priorität: M3 reduziert die Abklingzeit auf 21 s, P3 auf 19 s. Auslöser sind Hochwerfen, Niederschlagen, Erstarrung oder Bewegungsunfähigkeit an einem markierten Ziel. Ohne erzwungenen Status zählt die erste reine Anfälligkeitskumulierung nicht automatisch als Hochwerfen. Die Kombo verbessert den Verteidiger, dessen Detonation nach 1,5 s die große DEF-Zone erzeugt. Halte die Kombo so häufig wie möglich verfügbar."
    ultimate: "M3 auf gleicher Priorität wie die Kampffertigkeit. 130 Energie, mit P4 117; 12 s Empfänglichkeit und erzwungenes Hochwerfen. 10 % Grundwert plus 0,02 Prozentpunkte pro Wille (maximal weitere 12 % bei 600 Wille). Das sind 22 % vor P5 bzw. 24,2 % bei P5. Vor dem Schadensfenster einsetzen, nicht erst nach dem Crush."
  combatTalents: [{"talentId":"pre-ops-mobilization","evaluation":"Bis zu 30 % Ausdauerregeneration inklusive P1 im Feld. Hilft bei bewegungsintensiven Rotationen, ist aber kein eigener Schadensbuff."},{"talentId":"expertise-honing","evaluation":"Zusätzlicher Schutz und bis zu 1 s Nachwirkung beim Verlassen der Zone; erhöht die Überlebensfähigkeit, ersetzt aber keine Heilung."}]
  shipTalents: []
weapons:
  recommendations: [{"weaponId":"1997","category":"bis","evaluation":"Best in Slot und kostenlos im Geschenk-Event bis P5. Stärke, ULT-Effizienz und der Sekundärattribut-Bonus helfen Mimino, 600 Wille und ihre Ultimate zuverlässig zu erreichen. Auf maximalem Waffenrang: 37,1 % ULT-Effizienz, 14 % Sekundärattribut und bis zu 18,2 % physischer und Arts-Schaden für das gesamte Team für 20 s nach Anfälligkeit oder Arts-Kumulierung. Der Effekt ist nicht stapelbar."}]
  comparisons: []
  generalNotes: "Stern von morgen ist eine der interessantesten Support-Handfeuerwaffen im Spiel: Der Team-Bonus ist nicht auf physischen Schaden beschränkt. Auch Fluorite kann ihn über ihre Natur-Kumulierungen auslösen und von den Werten profitieren. Entscheide je nach Team, wer die einzige verfügbare Waffe trägt. Für Mimino besteht aktuell kein sinnvoller Grund, für eine Alternative Ressourcen auszugeben. Die kostenlose Verfügbarkeit gilt für das Geschenk-Event, nicht unbegrenzt."
equipment:
  builds: [{"id":"xiranite-support","title":"Eternal Xiranite · Support","role":"support","meta":true,"metaTag":"max-buffs","metaSummary":"Meine Hauptempfehlung: vier Ewiges-Xiranit-Teile, 600+ Wille und hohe ULT-Effizienz ohne unnötigen Eigenschaden.","items":["1134","2051","1136","1136"],"availableFromLevel":70,"evaluation":"Leichte Ewiges-Xiranit-Rüstung, schwere Ewiges-Xiranit-Fingerhandschuhe und zweimal Ewiges-Xiranit-Schutzteil. Priorisiere die Veredelungen für Wille, Sekundärattribut und ULT-Effizienz. In meinem Test mit der Waffe auf P4 habe ich 602 Wille erreicht. Der genaue Wert hängt von Operatorlevel, Waffenrang und Veredelung ab. Ziel sind mindestens 600 Wille, damit ihre Ultimate den vollen Empfänglichkeitseffekt liefert. Mehr Wille darüber hinaus ist für diesen Effekt nicht erforderlich."}]
  progression: [{"stage":"late","note":"Bis die Blaupausen verfügbar sind: vorhandene Teile mit Wille und ULT-Effizienz nutzen; kein festes Übergangsset vorgegeben."},{"stage":"endgame","note":"600 Wille sichern, danach ULT-Effizienz für zuverlässige Bufffenster priorisieren."}]
  generalNotes: "Das Ewiges-Xiranit-Set gewährt +1.000 LP und den anderen Teammitgliedern 16 % Schaden für 15 s, wenn Mimino Verstärkung, Schutz, Empfänglichkeit oder Schwäche anwendet. Der Effekt ist nicht stapelbar; drei Teile genügen, vier sind hier wegen der passenden Einzelwerte sinnvoll. In den meisten empfohlenen Teams würde ich das Set Mimino geben, auch wenn Lifeng es grundsätzlich ebenfalls tragen könnte. Wenn 600 Wille bereits ohne das zweite Schutzteil sicher erreicht werden und die Ultimate zu spät bereit ist, kann man das Pulser-Labs-Rüstungsteil als situativen Kit-Tausch testen. Diese Variante ist keine gleichwertig getestete Hauptempfehlung und darf die 600-Wille-Schwelle nicht unterschreiten. Vor Freischaltung des Meta-Sets Wille und ULT-Effizienz auf vorhandenen Teilen priorisieren; ein konkretes Übergangs-Setup folgt."
potentials:
  entries: [{"level":1,"evaluation":"Ausdauerregeneration im Feld +5 Prozentpunkte; nützlich, aber kein großer Schadensgewinn."},{"level":2,"evaluation":"15 Stärke und 8 % physischer Eigenschaden. Für ihre Supportrolle weniger relevant; kein zusätzlicher Wille."},{"level":3,"evaluation":"Sehr wichtig: Kombo-Abklingzeit −2 s (21 → 19 s auf M3), verstärkte Detonation und Schutz der großen Zone ×1,25."},{"level":4,"evaluation":"Sehr wichtig für Rotation: 130 → 117 Ultimate-Energie. Damit werden regelmäßige Bufffenster leichter erreichbar."},{"level":5,"evaluation":"Ultimate-Schaden und physische Empfänglichkeit ×1,1. Mit M3 und 600 Wille steigt die Empfänglichkeit auf 24,2 %. Alle Potenziale sind im Geschenk-Event kostenlos erhältlich."}]
  comparisons: []
teams:
  introduction: "Mimino gehört in erster Linie in physische Teams. Besonders interessant sind die zwei Varianten ohne Event-Operatoren außer der kostenlosen Mimino: Pogranichnik für komfortable FP-Rotationen und Lifeng für stärkere Schadensfenster. Mi Fu kann Endmin ersetzen, wenn sie vorhanden ist. Die drei experimentellen Teams sind bewusst getrennt aufgeführt."
  roles: ["support"]
  meta: [{"id":"endmin-pog","title":"Endmin · Casual","role":"support","members":["endministrator","chen-qianyu","mimino","pogranichnik"],"tags":["f2p","casual"],"evaluation":"Vollständiges F2P-Allrounder-Team ohne limitierte Banner-Operatoren. Chen und Mimino liefern Anfälligkeitskumulierungen, Endmin verwertet sie mit Kristallisation und starkem Crush. Pogranichnik bringt FP zurück und macht längere Kämpfe komfortabel. Dafür fehlt ein zusätzlicher offensiver Buffer; die schnellsten Zeiten sind nicht das Ziel."},{"id":"endmin-lifeng","title":"Endmin · Schadensfokus","role":"support","members":["endministrator","chen-qianyu","mimino","lifeng"],"tags":["f2p","damage-focus"],"evaluation":"Meine F2P-Variante für hohen Schaden. Lifeng fügt Anfälligkeitskumulierungen und Empfänglichkeit hinzu. Sein Verbund-Effekt (Link) verstärkt die entscheidende Kampffertigkeit von Endmin; mit Kristallisation, Miminos Buffs und einem starken Crush entstehen hohe Schadensspitzen. FP und Buff-Timing sind wichtiger als mit Pogranichnik."},{"id":"mifu-pog","title":"Mi Fu · Casual","role":"support","members":["mi-fu","chen-qianyu","mimino","pogranichnik"],"tags":["casual"],"evaluation":"Mi Fu ersetzt Endmin als physischer Carry. Ihre starken Abschlussangriffe helfen beim Taumelaufbau; Chen und Mimino unterstützen die Anfälligkeitsmechanik, Pogranichnik sorgt für FP. Nur ein limitierter Event-Operator, daher weiterhin vergleichsweise zugänglich, aber kein vollständiges F2P-Team."},{"id":"mifu-lifeng","title":"Mi Fu · Schadensfokus","role":"support","members":["mi-fu","chen-qianyu","mimino","lifeng"],"tags":["damage-focus"],"evaluation":"Die offensivere Mi-Fu-Variante. Lifeng ergänzt Anfälligkeitskumulierungen, Empfänglichkeit und Link; setze die Buffs vor Mi Fus entscheidenden Fertigkeiten ein. Weniger FP-Komfort als mit Pogranichnik. Nur ein limitierter Event-Operator."}]
  more: [{"id":"shatter","title":"Shatter · Experimentell","role":"support","members":["mimino","endministrator","alesh","estella"],"tags":["experimental"],"note":"Community-Vorschlag, noch nicht selbst getestet. Alesh und Estella unterstützen Kryo/Erstarrung und Hochwerfen, Mimino liefert physische Buffs und Anfälligkeit, Endmin verwertet die Statusmechaniken. Erstarrung plus physischer Status kann Shatter auslösen. Prüfe, wie zuverlässig Kombo, Shatter und Bufffenster zusammenpassen."},{"id":"mifu-rossi-si","title":"Mi Fu · Rossi & Si","role":"support","members":["mi-fu","rossi","mimino","si"],"tags":["experimental"],"note":"Spielbare experimentelle Kombination: Si kann Bewegungsunfähigkeit für Miminos Kombo liefern, Rossi und Mi Fu nutzen physische Schadensfenster. Ich sehe die einzelnen Operatoren in spezialisierten Teams meist besser aufgehoben; keine Meta-Hauptempfehlung."},{"id":"argent-flow","title":"Silberfluss · Experimentell","role":"support","members":["mimino","argent-flow","gilberta","pogranichnik"],"tags":["experimental"],"note":"Community-Vorschlag ohne eigenen Test. Silberfluss kann physische Statusmechaniken mit ihrer Arts-Spielweise verbinden, Gilberta liefert Natur und erzwungenes Hochwerfen, Pogranichnik FP. Miminos physische Buffs helfen nur den passenden Schadensanteilen; ihr Waffen-Buff hilft auch Arts-Schaden. Ob das die anderen Teamoptionen übertrifft, bleibt offen."}]
gameplay:
  pending: false
  explanation: "1. Gegner mit Miminos Kampffertigkeit markieren. 2. Mit Chen einen echten Hochwerfen-Status bzw. einen anderen gültigen Status erzeugen und Miminos Kombo auslösen. 3. Die 1,5 s bis zur verstärkten Detonation einplanen, Anfälligkeitskumulierungen aufbauen und im großen DEF-Feld bleiben. 4. Miminos Ultimate vor dem Burst einsetzen; bei Bedarf zuerst markieren, damit das erzwungene Hochwerfen ihre Kombo auslöst. 5. Endmins Kristallisation vorbereiten und den Crush mit genügend Kumulierungen im Bufffenster auslösen. Mit Lifeng zusätzlich den Verbund-Effekt für die entscheidende Kampffertigkeit einplanen; mit Pogranichnik die FP-Rückgabe für wiederholte Rotationen nutzen. Passe die Reihenfolge an Cooldowns, Taumel und Gegner an. Bei hoher FP-Rückgabe ist nicht automatisch genug Ultimate-Energie vorhanden."
  showcases: []
conclusion:
  verdict: "Mimino ist eine der wertvollsten kostenlosen Ergänzungen für physische Teams. Ihre Effekte sind klar, die Bedienung unkompliziert und das F2P-Team um Endmin und Chen bereits sehr überzeugend. Noch bemerkenswerter ist Stern von morgen: eine kostenlose Support-Waffe, die auch außerhalb ihres eigenen Teams langfristig interessant bleibt."
  recommendation: "recommended"
  pullAdvice: "Geschenk-Event abschließen und beide Belohnungen auf P5 sichern; keine Pulls erforderlich."
  recommendedFor: ["Alle Spieler mit physischen Teams, insbesondere Endmin und Mi Fu.","F2P-Spieler und alle, die eine starke Support-Handfeuerwaffe für Mimino oder Fluorite suchen."]
  skipIf: ["Wer ausschließlich Arts-Teams spielt, muss Mimino nicht sofort bauen. Die kostenlose Waffe und die Operatorin trotzdem sichern."]
  closingNote: "Keine Pflicht zu weiteren Pulls. Der größte Mehrwert entsteht mit dem richtigen Team und zuverlässiger Ultimate, nicht durch ihren Eigenschaden."
guideVideo: {}
---
