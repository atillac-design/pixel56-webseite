# SEO-Plan (Stand 21.12.2026)

Grundlage: Search-Console-Export bis 19.12.2026 (Domain-Property), Crawl der
eigenen Seite, Blick auf die Konkurrenz. Ziel des Inhabers: deutlich mehr
Besucher und Kunden über Google.

## Befund in fünf Sätzen

1. **Ein Drittel der Seiten war für Google unsichtbar:** 52 von 167
   Sitemap-Seiten hatten in drei Monaten keine einzige Impression, darunter
   `/locations/neuwied`, `/locations/montabaur`, `/locations/andernach`,
   `/locations/limburg`, `montabaur-seo`. Vermutete Ursache: wenige interne Links (6 bis 20 je
   Seite) und wenig Vertrauen von außen. Beleg, dass Nachhelfen wirkt:
   `/locations/koblenz` erschien erst nach dem Indexierungsantrag vom 15.12.
2. **55 % aller Impressionen kommen über „Ort + Leistung“**, im Schnitt auf
   Platz 40. Kleine Orte stehen schon nah an Seite 1 (Montabaur 10 bis 15,
   Lahnstein 12, Limburg 10 bis 13, Andernach 10 bis 16), Koblenz-Kernbegriffe
   auf 45 bis 55.
3. **Handwerk ist die Stärke:** „meta ads handwerk“ Platz 4, „mehr anfragen
   bekommen handwerksbetrieb“ 5, „mehr kundenanfragen handwerksbetrieb“ 7.
   Es fehlte eine Seite, die das bündelt. Konkurrenz (z. B. Agenturen mit
   eigenen Gewerkseiten) zeigt: Gewerkseiten plus lange Ratgeber gewinnen.
4. **Am Text liegt es nicht mehr:** Ortsseiten sind eigenständig (nur ~15 %
   Überschneidung), Technik in Ordnung (PageSpeed SEO 100). Der Engpass für
   Koblenz sind Signale von außen: Links, einheitliche Firmendaten,
   Bewertungen.
5. **Firmendaten im Netz sind uneinheitlich:** alte Festnetznummer 02622,
   Namen „Pixel 56 Koblenz Inh. …“, agentur.de führt Pixel56 unter
   „Isenburg“. Das schwächt die lokale Zuordnung.

## Umgesetzt am 21.12. (Paket „SEO-Offensive 1“, live seit 22.12.)

- Nachbarorte auf Ortsseiten nach echter Entfernung statt Listenreihenfolge.
- Fußzeile: Zeile „Webdesign in der Region“ mit 9 Orten und Link „Für
  Handwerksbetriebe“ → jede Ortsstartseite hat jetzt 142 interne Links (vorher 5 bis 20, Koblenz 162).
- Meta-Ads- und Social-Media-Seiten kleiner Orte (ohne Nachfrage) auf
  `noindex, follow`, raus aus der Sitemap (Ausnahmen: Koblenz, Bonn, Mainz,
  Montabaur). Sitemap 167 → 147 Seiten. Liste in `lib/standorte.ts`.
- Neue Themenseite `/handwerk` (Leistungen, Reihenfolge, 5 echte Projekte,
  geprüfte Stimmen, 15 Ratgeber nach Thema, FAQ). Handwerk-Artikel verweisen
  im Kasten „Passend zum Thema“ auf `/handwerk` (`lib/handwerk.ts`).
- Neue Gewerkseite `/handwerk/dachdecker` mit GM-Dachdecker, Dachdecker
  Region Koblenz, DEMA.
- Blog-Kasten SEO-Checkliste: „30 Prüfpunkte“ → „25“ (echte PDF).

## Was der Inhaber tun muss (größter Hebel)

**A. Indexierung beantragen** (Search Console → URL-Prüfung → „Indexierung
beantragen“, etwa 10 pro Tag), erst nach dem Push:
- Tag 1: `/handwerk`, `/handwerk/dachdecker`, `/locations/neuwied`,
  `/locations/montabaur`, `/locations/andernach`, `/locations/montabaur-seo`,
  `/locations/limburg`, `/locations/montabaur-google-ads`,
  `/locations/vallendar`, `/blog/seo-fur-handwerker-steigere-deine-sichtbarkeit`
- Tag 2: `/locations/limburg-google-ads`, `/locations/mulheim-karlich`,
  `/locations/mulheim-karlich-seo`, `/locations/weissenthurm`,
  `/locations/weissenthurm-google-ads`, `/locations/vallendar-seo`,
  `/locations/ransbach-baumbach`, `/locations/ransbach-baumbach-seo`,
  `/locations/hohr-grenzhausen`, `/locations/mainz-seo`
- Zusätzlich: Sitemap in der Search Console neu einreichen.

**B. Firmendaten vereinheitlichen** (überall gleich: „Pixel56“, Handy
0178 5282464, https://www.pixel56.de): 11880, Gelbe Seiten (Eintrag
„Bendorf-Mülhofen“), unser-stadtplan.de („Pixel 56 Koblenz Inh. …“),
agentur.de (steht unter „Isenburg“, alte Festnetznummer), Sortlist,
themanifest.com, webwiki.de. Neu eintragen: ProvenExpert, kennstdueinen.de,
golocal.de, Cylex, IHK-Firmenverzeichnis.

**C. Links von Kunden:** Bestätigt verlinken bereits main-sprache.de,
curlyann-soulcare.de, gm-dach.de. Alle anderen Kunden mit Website um einen
Fußlink „Website von Pixel56“ bitten.

**D. Bewertungen:** Ziel 10 neue in 4 Wochen, mit Leistung und Ort im Text.

**E. Schnelle Kunden:** eigene Google-Ads-Kampagne auf „webdesign koblenz“,
„website erstellen lassen koblenz“, Gewerk-Suchen; SEO braucht 6 bis 12
Monate für Koblenz-Kernbegriffe.

## Nächste Pakete (Vorschlag)

1. Weitere Gewerkseiten nur mit echten Projekten (Abbruch/Tiefbau mit Oktay
   Cömertler, Modulbau mit DiscountHaus) oder als ehrlich allgemeine Seite.
2. Ratgeber mit Kaufabsicht statt Allgemeinthemen: „Google Ads für
   Handwerker“ (Platz 47, 223 Impressionen) auf 3.000+ Wörter ausbauen,
   „Website-Kosten Handwerk“ (nur 761 Wörter) ausbauen.
3. Ortsseiten Montabaur, Lahnstein, Limburg, Andernach mit eigenem Projekt-
   oder Regionalbezug stärken, sobald sie indexiert sind.
4. Startseite: Handwerk-Schwerpunkt sichtbar verlinken.

## Woran wir Erfolg messen (nächste Exporte)

- Anzahl Seiten mit Impressionen (heute 115 von 167).
- `/locations/neuwied`, `/locations/montabaur`, `/handwerk` erscheinen im Export.
- Handwerk-Begriffe: Klicks statt nur Impressionen.
- Koblenz-Kernbegriffe: Schnitt unter Platz 40.
