# Status — 13.10.2026

Ergänzt [`HANDOFF.md`](HANDOFF.md) und das [README](../../README.md) um den
Stand der Zusammenführung und um Befunde, die nur über die Webflow-API und
GitHub sichtbar waren. Reihenfolge der offenen Punkte = Priorität.

## Grundsatz

Die neue Seite ist eine eigenständige Next.js-Anwendung in `web/` und hängt an
keiner Webflow-Funktion. Webflow ist ausschließlich die **Quelle für das
Inventar der alten URLs** (`data/legacy-*.json`), damit bestehende Rankings
beim Domainwechsel per identischem Pfad oder 301-Weiterleitung weitergeführt
werden. Am Webflow-Angebot wird bis zur Abnahme der neuen Seite nichts
verändert, auch kein Publish. Lesende API-Zugriffe sind davon nicht betroffen.

## Was zuletzt passiert ist

- 17.10.2026: **Fragebogen auf alle acht Leistungen ausgerollt.** Inhaber
  nimmt das Design ab, Spannen passen; „Gründer, liest jede Anfrage selbst“
  klingt ihm nach Untätigkeit → jetzt „Gründer · antwortet dir persönlich“.
  Je Leistung eigenes Versprechen in der Leiste und fünf Fragen nach dem
  Hebel der Unternehmer: Content (Stand Social Media, Wirkung, Branche,
  Material, Rahmen/Monat), KI (Zeitfresser, wer macht es heute, Branche,
  Werkzeuge, Startrahmen), Landingpages (Zweck, wohin Klicks heute,
  Branche, Zeitpunkt, Rahmen), Mitarbeitergewinnung (wen, wie heute,
  Stellenzahl, Branche, Anzeigenbudget), Google Ads (Ziel bei Suche,
  Stand, Reichweite, Branche, Klickbudget), SEO (Stand bei Google, Ziel,
  Website-Stand, Branche, Rahmen). Jede unterste Spanne mit weichem Hinweis
  und interner Markierung „kleines Budget“. Abschnitte: Content 15, KI 16,
  Landingpages/Mitarbeiter/Google Ads/SEO 14. Playwright auf allen sechs
  neuen Seiten, Desktop und Handy: Klick- und Tastaturpfad, Kontakt, 503
  ohne Mail-Schlüssel, keine Browserfehler.
- 17.10.2026: **Fragebogen hochwertig neu gebaut.** Inhaber: erste Fassung
  „nicht UX- und UI-freundlich“, muss hochwertig und verkaufspsychologisch
  sein; Budget-Frage: Abgrenzung gut, aber kleine Aufträge kommen vor.
  Umgesetzt: zweispaltige Karte (`.anfrage-rail` dunkel mit Versprechen
  „In zwei Minuten weißt du, wo dein größter Hebel liegt“, drei Vorteilen,
  Atilla-Porträt „liest jede Anfrage selbst“, Google-G mit Sternen und
  Stand aus `googleBewertungLautProfil/googleAnzahlLautProfil`), rechts
  Bühne mit Fortschrittsbalken und Restzeit, persönliche Reaktion je
  Antwort (`reaktion` in `lib/fragebogen.ts`) als Sprechblase über der
  Folgefrage, Antwortknöpfe mit Tastenkappe und Haken, Tastaturbedienung
  (Ziffern, Enter), Einblend-Animation je Schritt, Kontaktschritt mit Chips
  der Antworten und Platzhaltern, Danke mit gezeichnetem Haken und
  Protokoll, reduced-motion beachtet. Budget-Entscheidung: nicht ablehnen,
  sondern intern priorisieren. Unterste Option „Erstmal klein anfangen,
  unter 2.000 €“ bzw. „Erstmal testen, unter 500 € im Monat“ mit weichem
  Hinweis; `intern: "kleines Budget"` landet im Mail-Betreff und als
  Hinweiszeile, nie beim Besucher. Playwright auf beiden Seiten, Desktop
  und Handy: Klick- und Tastaturpfad, Kontakt, 503 ohne Mail-Schlüssel,
  keine Browserfehler. Inhaber-Hinweis zu Render-Credits geklärt: Pixel56
  läuft auf Netlify, Teykto auf Render; Pushes kosten Netlify-Build-Minuten,
  nicht Render-Credits; ab jetzt seltener pushen.
- 17.10.2026: **Klick-Fragebogen je Leistung, Start mit Webdesign und Meta
  Ads.** Inhaber wünscht ein Kontaktformular je Dienstleistung, das sich
  durchklicken lässt und den Stand des Kunden abfragt (Branche, Budget).
  Empfehlung umgesetzt: Fragen zuerst, Kontaktdaten zuletzt (höhere
  Abschlussquote, Antworten ohne Kontakt sind wertlos), Budget als Spanne an
  fünfter Stelle mit Ausweg „weiß ich noch nicht“ und Hinweis bei kleinem
  Rahmen statt Ablehnung. Neue Dateien: `lib/fragebogen.ts` (Fragensätze,
  `frageboegen.webdesign` und `frageboegen["meta-ads"]`),
  `components/LeistungsAnfrage.tsx` (Client: ein Schritt pro Frage,
  Fortschrittsbalken, Auto-Weiter nach 260 ms außer bei Hinweis, Zurück,
  Kontaktschritt mit Zusammenfassungs-Chips, Honeypot, Einwilligung, Danke
  mit Calendly und WhatsApp), `app/api/anfrage/route.ts` (Validierung,
  Resend-Mail mit allen Antworten, MailerLite-Kontakt mit Feldern
  `quelle`, `leistung`, `anfrage_<id>`; MailerLite-Fehler blockieren
  nicht). CSS-Block `.anfrage*`. Eingebaut als Abschnitt „In fünf Klicks zur
  Einschätzung“ nach der FAQ auf `/webdesign` (15) und
  `/facebook-meta-ads` (17). Geprüft mit Playwright (Desktop und Handy,
  beide Seiten): alle Schritte, Budget-Hinweis, Kontaktschritt, Absenden
  liefert ohne `RESEND_API_KEY` die erwartete 503-Meldung; API weist
  unvollständige Daten mit 400 ab. Budget-Spannen (Website 2.000 bis über
  10.000 €, Meta-Budget 500 bis über 3.000 €/Monat) sind Vorschläge.
- 17.10.2026: **Teykto ebenfalls Testphase.** Inhaber: auch Teykto ist noch
  nicht buchbar. Kicker „in der Testphase“, Hinweis „Noch nicht buchbar“.
- 16.10.2026: **Teykto-Live-Bild, Adloc als Testphase, Hero-Entscheidung.**
  Inhaber liefert fünf Firefox-Bildschirmfotos von teykto.de und
  teykto.onrender.com (Startseite „Sparen Sie 15 % Provision“, Speisekarte
  mit Fotos und Warenkorb, Artikel-Dialog mit Größen und Extras,
  Bestellabschluss). Speisekarte mit Warenkorb ohne Browserleiste als
  `ki-projekt-teykto.webp` übernommen (1460×1030; die 4:3-Kachel schneidet
  per CSS mittig). Adloc ist laut Inhaber noch nicht aktiv (Tests laufen):
  Kicker „in der Testphase“, Text und Hinweis „noch nicht öffentlich
  gestartet“. Hero: Inhaber folgt der Empfehlung, kein Koblenz-Bild.
- 16.10.2026: **Adloc-Texte nach der echten Produktseite.** Inhaber hat fünf
  Bildschirmfotos von adloc.io geschickt (Branchen, Bundesländer, Vergleich,
  Nutzen, FAQ). Eintrag auf der KI-Seite neu: Bundesland für Bundesland
  (Rheinland-Pfalz verfügbar, alle 202 Gemeinden, NRW folgt), über 50.000
  Kontakte in RLP, 15 Branchen, Multi-Filter und CSV-Export, Credits statt
  Abo-Zwang mit drei Paketen und 10 Testkontakten, DSGVO, E-Mail-Abdeckung
  bis 95 % „laut Adloc“. Alle Zahlen sind Angaben der Produktseite und so
  gekennzeichnet („Zahlen laut adloc.io, Stand Oktober 2026“). Die frühere
  Formulierung „Abo zum festen Monatspreis“ war falsch und ist raus.
- 16.10.2026: **Teykto selbst fotografiert.** Inhaber bat, adloc.io und
  teykto.de direkt zu holen; beide Hosts werden von der Netzwerk-Richtlinie
  der Cloud-Umgebung mit 403 abgelehnt. Umweg: Teykto-Repo
  (`/home/user/teykto-claude`) lokal installiert, Demo-Datenbank angelegt,
  gebaut, auf Port 3400 gestartet und `/r/bella-napoli` mit Playwright in
  1440×1080 aufgenommen → `ki-projekt-teykto.webp` (1200×900, scharf).
  Die Demo zeigt Platzhalter statt Gerichtsfotos, weil die Seed-Bilder von
  Unsplash kommen und das Netz gesperrt ist. Adloc bleibt beim
  Laptop-Mockup des Inhabers; der Adloc-Code (`leads-finder`) wurde nicht
  gestartet (Backend mit Daten nötig).
- 16.10.2026: **Teykto- und Adloc-Bilder vom Inhaber.** Vier Dateien:
  Adloc-Gesamtseite (212 px breit, unbrauchbar), Adloc-Laptop-Mockup
  (2000 px), Teykto-Bestellseite „Test Lieferservice Pizza“ (630 px),
  Teykto-Landingpage (328 px, unbrauchbar). Adloc-Eintrag auf der KI-Seite
  zeigt jetzt das Mockup (`ki-projekt-adloc.webp`, 4:3-Ausschnitt um den
  Laptop) statt des BrowserMocks; Teykto-Bild durch den oberen Teil der
  Bestellseite ersetzt (gleiche Datei `ki-projekt-teykto.webp`, auch auf
  der Startseite in der KI-Karte). Hinweis an den Inhaber: Teykto-Quelle
  ist knapp, ein Desktop-Screenshot mit mindestens 1400 px wäre schärfer.
- 16.10.2026: **Beispielbilder, Tagesplaner-Bild, längere Passt-Listen.**
  Inhaber nach dem ersten Blick auf die Vorschau: Tagesplaner braucht ein
  Bild (gibt es in Webflow), in den erklärenden Abschnitten fehlen Bilder,
  immer ein Beispiel dazu; Passt/Passt nicht darf mehr Punkte haben; Frage,
  ob das Koblenz-Bild in den Hero soll. Umgesetzt: Webflow-Asset
  „pixel56.de - Tagesplaner PDF.svg“ (A4-Werbegrafik, 2,5 MB) per
  lesendem API-Zugriff gefunden, von S3 geladen, mit sharp gerendert und
  auf die beiden Blätter zugeschnitten → `public/bilder/freebie-tagesplaner.webp`
  (1200×800, wie die anderen Freebie-Bilder); eingebunden in
  `lib/ressourcen.ts` (`mockupBild`), Startseite, Blog-Übersicht,
  Leistungsübersicht und alte Shop-Kategorie. Vier Sätze: vierte Spalte
  mit Projektbild, Bildunterschrift „Beispiel · …“ und Link zur Fallstudie
  (`friction-row-beispiel`, `friction-beispiel`; unter 980 px zweispaltig).
  Leistungskarten: Bild oben mit Beispiel-Unterschrift
  (`premium-service-bild`). Passt: acht Punkte (neu: selbstständig/
  Unternehmer/Geschäftsführer, roter Faden, alles aus einer Hand, keine
  Lust Marketing zu lernen); Passt nicht: sechs (neu: jede Woche neue Idee,
  nur ausführen ohne hinterfragen). Koblenz-Hero: Empfehlung dagegen, weil
  die Positionierung jetzt deutschlandweit/DACH ist, das Bild die Seite als
  Lokalagentur rahmt und die Kernleistungs-Tafel im Hero das System erklärt;
  Koblenz-Bild bleibt im Region-Abschnitt. Entscheidung beim Inhaber.
- 15.10.2026: **Positionierung nach Abstimmung mit dem Inhaber korrigiert.**
  Inhaber: nicht nur Handwerk, sondern kleine und mittelständische
  Unternehmen (Mittelstand ausdrücklich, weil Team, Standort und Budget
  vorhanden), deutschlandweit und DACH-Region statt Länderaufzählung,
  keine Preisaussagen (lädt zum Feilschen ein). Vorher Vergleich mit der
  alten Webflow-Seite aus `data/legacy-locations.json` (trägt den alten
  Seitentext) und Suchtreffern: alte Seite hatte Breite und harten Ton,
  aber keine Beweise und unhaltbare Versprechen. Umgesetzt: Kicker „Für
  kleine und mittelständische Unternehmen · deutschlandweit · DACH-Region“,
  Hero „Du machst gute Arbeit. Online merkt das keiner. Wir ändern das.
  Alles aus einer Hand.“ mit eigener Schriftgröße (`hero-satz`, vier
  Zeilen auf Desktop), Absatz nennt Handwerk, Dienstleister, Praxen,
  Gastronomie. Vier Sätze nach der Liste des Inhabers, neuer Abschnitt
  „03 — Der Unterschied: Ohne System / Mit System“ (zwei Karten,
  `vs-grid`), Passt/Passt nicht mit Team- und Budget-Satz ohne Preis,
  Region-Abschnitt und FAQ mit DACH, Schema `areaServed` um Österreich und
  Schweiz ergänzt, Fuß und `layout.tsx` angepasst. Leistungs-Heros: Kicker
  auf KMU-Breite, Google Ads mit zweitem Beispiel „Zahnarzt Neuwied“,
  Content mit „Praxis“, Mitarbeitergewinnung „für Betriebe mit Team“.
  Nummerierung der Startseite jetzt 01 bis 16.
- 14.10.2026: **Startseite und Heros neu positioniert.** Inhaber fand den
  ersten Hero-Absatz zu lang und zu allgemein („inhabergeführt – von wem
  sonst?“) und beauftragte eine echte Positionierung nach dem Muster von
  Baulig Consulting: eine Zielgruppe, ein Versprechen, roter Faden,
  Verkaufspsychologie, kurze Texte. Umgesetzt: Zielgruppe Handwerk, Bau,
  Dienstleister; Hero „Neue Kunden. Neue Mitarbeiter. Planbar statt
  Zufall. Aus einer Hand.“ mit Google-Stand in der Proof-Zeile; Abfolge
  Schmerz (vier Sätze aus dem Alltag) → Lösung (vier Bausteine, Texte
  halbiert) → Zusammenspiel → Beweis (Projekte, Google-Bewertungen direkt
  dahinter) → Projekt im Detail → drei Schritte statt vier → neuer
  Abschnitt „Passt das?“ (Passt/Passt nicht, `fit-grid`) → Ansprechpartner
  → KI mit Link zur Beispiel-Zentrale → Region → Vorlagen → Blog → FAQ
  (sechs statt neun, neu „Was kostet das?“, „Wie schnell sehe ich
  Ergebnisse?“) → Abschluss „15 Minuten. Dann weißt du, wo dein größter
  Hebel liegt.“ Branchen-Raster (sechs Karten) entfernt. Leistungs-Heros
  (acht Seiten), Leistungsübersicht („Vier Bausteine. Ein System.“), Über
  uns, Fuß, `layout.tsx`-Beschreibung und Meta-Beschreibungen auf die
  Zielgruppe gezogen. „Bendorf“ im sichtbaren Text überall durch „Koblenz“
  ersetzt außer Impressum, Datenschutz, Schema, Standortkarte und
  Standortseiten. Keine neuen Zahlen oder Versprechen; Google-Stand bleibt
  die einzige Kennzahl.
- 14.10.2026: **Positionierung entschieden.** Inhaber wollte eine
  unternehmerische Empfehlung und folgt ihr: keine Spezialisierung auf eine
  Branche (Portfolio und Umsatz sind breit: Gastronomie, Handwerk, Coaching,
  Bildung, Praxen), sondern Schärfung nach Kundentyp und Ergebnis. Vier
  Kernleistungen vorn, vier ergänzende dahinter; das war in Hero, Tafel,
  „Vier Disziplinen“ und mobilem Menü bereits so umgesetzt. Änderung auf der
  Startseite: Hero-Absatz beginnt mit „Für inhabergeführte Betriebe, die
  mehr Anfragen oder Bewerber brauchen“, Kicker „Koblenz · deutschlandweit“
  und Proof-Zeile „Koblenz und Region“ statt „Bendorf bei Koblenz“
  (Wunsch des Inhabers: Standort nicht hervorheben, „aus Koblenz“ ist okay).
- 14.10.2026: **Kurzbriefing statt Chatverlauf.** Inhaber möchte, dass eine
  neue Sitzung nicht den ganzen Verlauf lesen muss. Neue `CLAUDE.md` in der
  Repo-Wurzel (wird von Claude Code automatisch geladen: Regeln, Zweig,
  Prüfschritte, Dateiübersicht) und `docs/KURZBRIEFING.md` (unter 150
  Zeilen: Entscheidungen des Inhabers, offene Punkte nach Priorität,
  letzter Prüfstand). Regel: Kurzbriefing nach jedem Arbeitsschritt
  aktualisieren; STATUS.md bleibt das ausführliche Protokoll.
- 13.10.2026: **Abschlussrunde ohne Eigentümer-Input.** Leistungsseiten
  verlinken auf die Standortseiten derselben Leistung im Einzugsgebiet
  (`components/RegionLinks.tsx`), Breadcrumb-Schema auf Leistungs-,
  Standort- und Projektseiten (`components/BreadcrumbLd.tsx`),
  Geo-Koordinaten und erweitertes `areaServed` im Organisations-Schema,
  Sicherheits-Header in `next.config.ts` (nosniff, Frame-Options,
  Referrer-Policy, Permissions-Policy, HSTS), 404-Seite und die beiden alten
  Shop-Pfade (`/category/digitale-produkte`,
  `/product/tagesplaner-to-do-liste-set`) im neuen Stil, `npm run qa:crawl`
  als wiederholbare Prüfung im Repo, HANDOFF.md auf den aktuellen Stand
  gebracht. Korrektur zur Bewertung vom selben Tag: Google Analytics ist
  vorhanden und lädt nach Zustimmung; es fehlt nur die Search Console.
- 13.10.2026: **Ressourcen, Karriere, Stellenanzeige neu aufgebaut.** Die
  drei Freebie-Seiten behalten Formular und schlanke Navigation, bekommen
  aber Zusammenfassung, „Für wen“, „So nutzt du sie“, passende Leistung,
  weitere Ressourcen und FAQ (Daten in `lib/ressourcen.ts`: `fuerWen`,
  `schritte`, `leistung`); `DigitalDocument`-Schema. Karriere mit
  Bewerbungs-Board, Gründen, Arbeitsweise, Stellen (CMS plus
  Vertriebs-Stelle und Initiativbewerbung), vier Bewerbungsschritten,
  Kennenlernen, FAQ. Stellenanzeige Vertrieb mit Aufgaben, „Was zählt“,
  Ablauf und FAQ; bewusst **kein** `JobPosting`-Schema, weil Umfang und
  Modell offen sind und Google dafür konkrete Angaben verlangt.
- 13.10.2026: **Blog neu aufgebaut.** Übersicht (`app/blog/page.tsx`) mit
  neuestem Artikel im Hero, fünf jüngsten Beiträgen, acht Themen mit
  Artikelanzahl, Archiv und Ressourcen; Artikelvorlage
  (`app/blog/[slug]/page.tsx`) mit Teaser, Inhaltsverzeichnis aus den
  Zwischenüberschriften, Autorenkasten, Leistungs-Hinweis passend zum
  Thema, drei weiteren Artikeln, Checklisten, Kontaktleiste, `BlogPosting`-
  und `BreadcrumbList`-Schema; Themenseiten
  (`app/blog-kategorien/[slug]/page.tsx`) im selben Stil. **Behobener
  SEO-Fehler:** Die Themenseiten hatten nur die Kategorie-Werte der acht neu
  geschriebenen Artikel gekannt; die 31 alten Artikel (Werte wie „Künstliche
  Intelligenz“, „Soziale Medien“) passten nirgends, weshalb fast jede
  Themenseite als Rückfall alle 35 Artikel zeigte, also acht nahezu
  identische Seiten. Die Zuordnung liegt jetzt in `lib/blog.ts`
  (`blogKategorien`) und deckt alte und neue Werte ab; jede Themenseite
  zeigt nur ihre eigenen Artikel (2 bis 6). Alte absolute Links in den
  Artikeltexten (`https://www.pixel56.de/...`) werden beim Rendern relativ,
  damit sie auch auf Testumgebungen funktionieren. Seitentitel langer
  Artikelüberschriften enden nicht mehr mit „…“, sondern am Doppelpunkt.
- 13.10.2026: **Burger Fabriq: Branding, Bilder und zwei echte Reels.** Der Inhaber
  hat vier Videos und zwei Branding-Motive geliefert und bestätigt, dass das
  Branding (Logo, Verpackung, Plakat) von Pixel56 stammt. Übernommen: zwei im
  Laden gedrehte Reels (Smash Burger auf dem Grill, Lotus-Milchshake; aus
  1080×1920 MOV, je rund 21 bis 25 MB, zu 720×1280 MP4 mit 3,7 bzw. 4,6 MB
  verkleinert, Poster als WebP) in `lib/reels.ts` und als `video` des
  Projekts; die Reel-Wand auf der Content-Seite ist damit sichtbar (drei
  Reels). Zwei weitere, mit Gemini erzeugte Aktionsvideos (Desserts, Shake)
  wurden bewusst nicht eingebaut, weil die Content-Seite mit „echten
  Aufnahmen statt gestellter Werbung“ wirbt; sie liegen nur in den Uploads
  der Sitzung. Projekt `burgerfabrik`: Anzeigename jetzt „Burgerfabriq“
  (zusammengeschrieben, vom Inhaber bestätigt; Slug unverändert), Tag
  „Branding“, Hero-Bild aus dem Verpackungsmotiv (16:10-Ausschnitt), Galerie
  mit Verpackung und Plakat (neues Feld `galerieHochkant` für 3:4), neuer
  Abschnitt „Reel aus dem Projekt“ (Felder `videoPoster`, `videoHinweis`).
  Texte um das Branding ergänzt. Name auch in Kundenliste, Startseite, Über
  uns und Content-Seite angepasst. Der Inhaber hat bestätigt, dass
  Burgerfabriq mit der Veröffentlichung der Reels und Motive einverstanden ist.
- 13.10.2026: **Vorher-nachher mit schematischer Ausgangslage.** Weil die meisten
  Kunden vorher keine Website hatten, zeigt der Schieber links statt eines
  Screenshots eine neutrale Skizze (`components/VorherSchema.tsx`, Feld
  `vorherArt` an `Fallstudie`): „keine-website“ (Suchmaske mit Verzeichnissen
  und Mitbewerbern, Hinweis „Kein eigener Auftritt“), „veraltet“ (graues
  Wireframe ohne Kundenlogo mit den Marken „Nicht für Handys gebaut, Kontakt
  versteckt, Keine Leistungsseiten“) und „social“ (nur Social-Media-Profil).
  Beschriftung „Vorher · schematisch“, der Begleittext sagt ausdrücklich, dass
  es kein Screenshot ist. Ein echtes Vorher-Bild (`vorher`) hat Vorrang.
  Zuordnung nach den Ausgangslage-Texten der Fallstudien, vom Inhaber noch zu
  bestätigen: keine-website für MDU Bedachungen, Oktay Cömertler, Cavar Home,
  DiscountHaus Holding, Schlüsselfertig-Immobilien, GM-Dachdecker; veraltet
  für M&A Transporte, CASS Schulungen, Lernforum Obertshausen, CurlyAnn, Colak
  GmbH. Kein Vergleich bei Projekten ohne Website-Bezug (Stark ins Neue, Van
  den Berg, Sportler für Kinderherzen, Berkan Kaya) oder ohne Bild (DEMA,
  Burgerfabrik).
- 13.10.2026: **Branchen-Leitfaden und Richtwerte im Budget-Planer.** Neue Datei
  `lib/meta-ads-branchen.ts` mit sieben Branchen (Handwerk & Bau, Transport &
  Logistik, Bildung & Soziales, Immobilien & Modulbau, Dienstleistung &
  Technik, Gastronomie/Handel/Kreativ, Mitarbeitergewinnung): je drei Punkte
  „Darauf kommt es an“ und „Unbedingt nötig“ sowie eine veröffentlichte Spanne
  je Anfrage bzw. Bewerbung mit Quellen (WordStream 2025, USA; deutsche
  Agentur- und Anbieterblogs 2026: artico.agency, Ostend Digital, Skill
  Sprinters, Talentbait, Fachkraft jetzt, myonlineconcept). Keine der Quellen
  legt eine Stichprobe offen; das steht so unter dem Abschnitt. Auf der
  Meta-Ads-Seite neuer Abschnitt „11 — Worauf es je Branche ankommt“ mit
  Karten und Quellenzeile, folgende Abschnitte umnummeriert (12 bis 16). Der
  Budget-Planer hat eine optionale Branchenauswahl und ordnet den eigenen
  Höchstpreis je Anfrage gegen die veröffentlichte Spanne ein (darunter,
  innerhalb, darüber). Hintergrund: Der Inhaber hat kein Werbekonto mehr und
  damit keine eigenen Erfahrungswerte; die Seite nennt deshalb ausschließlich
  fremde, belegte Richtwerte.
- 13.10.2026: **Projektfilter.** `components/ProjektFilter.tsx` auf
  `/kundenprojekte`: Chips für Branche (aus `branche`) und Leistung (aus
  `tags`), Anzahl der Treffer, Zurücksetzen, Hinweis mit Kontaktlink bei
  leerer Kombination. Karten-Markup unverändert übernommen.
- 13.10.2026: **Ablauf-Simulator auf der KI-Seite.** `components/AblaufSimulator.tsx`
  im Abschnitt „09 — Ein Beispielablauf“ über den bisherigen Textschritten:
  fünf Schritte (Eingang, KI bereitet vor, Mensch prüft, Antwort, Ablage) als
  Chat-Verlauf mit Schrittleiste, Abspielen/Pause und Erklärung je Schritt.
  Kunde, Nachrichten, Zeiten sind erfunden und so beschriftet. Lighthouse
  KI-Seite danach 90/100/100 (vorher 92 bis 98 auf Leistungsseiten).
- 13.10.2026: **Reel-Wand vorbereitet.** `components/ReelWand.tsx` und
  `lib/reels.ts` (ein Eintrag: `/videos/reel-handwerker-tipps.mp4`). Die Wand
  erscheint auf der Content-Seite erst ab zwei Reels, Videos laden erst beim
  Abspielen, Ton erst nach Klick, immer nur eines läuft. Weitere Reels: Datei
  unter `public/videos/` ablegen und in `lib/reels.ts` eintragen. Außerdem die
  erfundenen Zähler (482, 36, 12) aus dem Reel-Mockup entfernt.
- 13.10.2026: **Schnellsuche über alle Seiten.** `components/Schnellsuche.tsx`
  (im Layout) öffnet sich über den Suchknopf in der Navigation
  (`SiteNav`, `data-suche-oeffnen`) oder mit Strg/Cmd+K: Eingabe, bis zu
  acht Treffer mit Typ (Leistung, Seite, Ressource, Projekt, Artikel,
  Standort), Pfeiltasten, Enter, Esc, Vorschläge bei leerer Eingabe. Der
  Index (`lib/suchindex.ts`, 8 Leistungen, 10 Seiten, 3 Ressourcen, 17
  Projekte, 35 Artikel, 65 indexierbare Standortseiten, rund 34 KB) wird
  beim Build als statische Datei unter `/api/suchindex` abgelegt und erst
  beim ersten Öffnen geladen. Treffer: alle Suchwörter müssen in Titel oder
  Text vorkommen, Titeltreffer wiegen mehr. Neue Seiten oder Artikel landen
  automatisch im Index, weil er aus denselben Datenquellen gebaut wird.
- 13.10.2026: **Vorher-nachher-Schieber vorbereitet.** `components/VorherNachher.tsx`
  (Regler per Maus, Touch und Tastatur, unsichtbarer Bereichsregler über dem
  Bild) und neues Feld `vorher?: string` an `Fallstudie`. Die Projektseite
  zeigt den Abschnitt „Vorher · Nachher“ nur, wenn `vorher` und `bild`
  gesetzt sind. **Noch kein Projekt hat ein Vorher-Bild**: Dafür Screenshots
  der alten Kunden-Websites unter `public/bilder/vorher-<slug>.webp` ablegen
  und in `lib/projekte.ts` eintragen (Freigabe des Kunden vorausgesetzt).
  Mit einem Testbild geprüft, Testbild vor dem Commit entfernt.
- 13.10.2026: **Leistungs-Finder auf der Leistungsseite.** `components/LeistungsFinder.tsx`
  im neuen Abschnitt „Leistungs-Finder · vier Fragen“ (nach „Welcher
  Baustein zu welchem Ziel passt“): vier Fragen mit drei bis vier Antworten,
  einfache Gewichtung auf die acht Leistungen, Ergebnis mit Begründung, zwei
  passenden Ergänzungen, Link zur Leistungsseite und zum Erstgespräch.
  Ausdrücklich als Einschätzung, nicht als Angebot formuliert; keine
  Kontaktdaten nötig.
- 13.10.2026: **Schematische Standortkarte.** `components/Standortkarte.tsx` auf
  `/standorte` über den Stadtkarten: 13 Städte nach gerundeten Koordinaten
  (in `app/standorte/page.tsx`), Rhein, Mosel und Lahn als vereinfachte
  Linien, Bendorf mit Puls, Hover oder Fokus zeigt Entfernung und Fahrzeit
  aus `regionStaedte`, Klick führt zur Webdesign-Seite der Stadt. Als
  „schematisch, keine Straßenkarte“ beschriftet. Auf kleinen Bildschirmen
  seitlich scrollbar statt verkleinert.
- 13.10.2026: **Mobile Kontaktleiste.** `components/KontaktLeiste.tsx` im Layout:
  unter 760 px feste Leiste am unteren Rand mit Anrufen, WhatsApp und Termin
  (Calendly); der schwebende WhatsApp-Button ist dort ausgeblendet, der
  Cookie-Hinweis rückt darüber, der Seiteninhalt bekommt unten Platz.
  Termin-Button in dunklerem Rot, damit der Kontrast reicht.
- 13.10.2026: **Budget-Planer auf der Meta-Ads-Seite.** `components/BudgetPlaner.tsx`
  im Abschnitt „Budget & Kosten“: Der Besucher gibt Auftragswert, gewünschte
  Aufträge pro Monat, Werbeanteil und Anfragen je Auftrag ein; daraus ergeben
  sich Werbebudget pro Monat, nötige Anfragen, Höchstpreis je Anfrage und
  Tagesbudget. Die Rechnung steht offen daneben. Es werden keine Branchen-
  oder Erfahrungswerte behauptet: Startwerte sind als „Beispielwerte, bitte
  anpassen“ markiert, bis der Besucher etwas ändert; der Text nennt den Rahmen
  ausdrücklich als Rahmen, nicht als Versprechen.
- 13.10.2026: **Website-Check als eigenes Werkzeug.** Seite `/website-check`
  (in Sitemap und mit Vorschaubild), Route `app/api/website-check/route.ts`
  (Node-Runtime, dynamisch) und `components/WebsiteCheck.tsx`. Die Route lädt
  die angegebene Startseite serverseitig und prüft zwölf Punkte: HTTPS,
  Antwortzeit, Titel- und Beschreibungslänge, H1-Anzahl, Viewport, Sprache,
  Bild-Alternativtexte, Impressum-Link, Kontaktweg, Vorschaubild, HTML-Größe
  (plus noindex-Hinweis). Schutz vor Missbrauch: nur http(s), keine
  IP-Adressen, lokale oder private Ziele (DNS-Auflösung wird geprüft, auch
  nach jeder Weiterleitung), höchstens fünf Weiterleitungen, 9 s Zeitlimit,
  1,5 MB Lesegrenze, zwölf Prüfungen je Absender in zehn Minuten (im
  Speicher der Funktion). Keine Speicherung der Adresse, keine E-Mail nötig.
  Eingebettet außerdem auf den Seiten Webdesign und SEO (Abschnitt
  „Kostenlos · Website-Check“). In dieser Sandbox lassen sich die meisten
  Domains nicht auflösen; der Durchlauf wurde mit github.com geprüft (7 von
  12 Punkten, Impressum-Hinweis gilt für deutsche Seiten). Lighthouse
  `/website-check`: 99/100/100.
- 13.10.2026: **System-Szene auch auf der Leistungsseite, Inhalte ausgelagert.**
  `components/SystemSzene.tsx` nimmt jetzt eine Konfiguration
  (`lib/system-szene.ts`): `startseiteSzene` mit vier Bausteinen,
  `leistungenSzene` mit allen acht Leistungen im 3×3-Raster um den Betrieb.
  Bei acht Bausteinen zeigen die Pins nur Symbol und Nummer, die Namen
  stehen in Detailkarte und Chips. Auf `/dienstleistung` neuer Abschnitt
  „04 — Alles greift ineinander“, die folgenden Abschnitte sind umnummeriert
  (05 bis 11).
- 13.10.2026: **Zeiger-Effekte und Lesefortschritt.** Globale
  Client-Komponente `components/Interaktiv.tsx` (im Layout neben `Reveal`):
  Karten (`premium-service-card`, `audience-card`, `resource-card`,
  `proj-card`, `scope-card`, `svc-card`, `voice-card`) neigen sich bis 4°
  zum Mauszeiger und zeigen einen weichen roten Lichtpunkt an der
  Zeigerposition (`[data-tilt]` mit CSS-Variablen, Pseudo-Element). Nur bei
  feinem Zeiger mit Hover und ohne `prefers-reduced-motion`, auf Touch-Geräten
  passiert nichts. Auf Blogartikeln läuft eine 3 px dünne Fortschrittslinie
  am oberen Rand mit (`.lese-fortschritt`, aus dem Scrollstand von
  `.article-body`). Lighthouse danach (mobil, lokal): Startseite 98/100/100,
  Artikelseite 93/100/100.
- 13.10.2026: **Interaktive System-Szene auf der Startseite.** Abschnitt 04
  („Ein System, das miteinander arbeitet“) zeigt statt der Vier-Punkte-Liste
  eine isometrische Szene (`components/SystemSzene.tsx`, Client-Komponente
  ohne Bibliotheken): vier Bausteine (Website, Content, Reichweite,
  KI-Abläufe) rund um „Dein Betrieb“, animierte Flüsse mit laufenden Punkten
  (SVG `animateMotion`), schwebende Karten mit Status-Pulse, Detailkarte mit
  Text, drei Punkten und Link zur Leistung, Auswahl-Chips und eine
  Ereigniszeile, die als „Beispielablauf, kein Live-System“ gekennzeichnet
  ist. Ohne Eingriff wandert die Auswahl alle 3,4 s weiter; Hover, Fokus oder
  Klick stoppen das. `prefers-reduced-motion` schaltet Punkte, Laufmuster und
  Wechsel ab. Auf dem Handy zeigen die Pins nur Symbole, Namen stehen in den
  Chips. Zahlen oder Kennzahlen kommen bewusst nicht vor. Lighthouse
  Startseite (mobil, lokal) danach: Performance 97, Barrierefreiheit 100,
  Best Practices 100; Crawl unverändert 0 defekte Links.
- 13.10.2026: **Blog-Cover mit Themengrafiken und Vorschaubilder je Seite.**
  Die Blog-Cover zeigen statt reiner Farbverläufe jetzt acht
  Linien-Illustrationen je Thema (`public/bilder/blog/cover-<thema>.svg`,
  erzeugt mit `node scripts/make-blog-covers.mjs`, transparent, 2 bis 6 KB).
  Der Farbverlauf je Artikel (`c1` bis `c6`) bleibt darunter erhalten; die
  Zuordnung läuft über `coverKlasse()` in `lib/blog.ts` bzw. die
  Themen-Slugs. **Open Graph:** Jede Seite außer Startseite, Rechtstexten
  und Projekt-Detailseiten bekommt ein eigenes, beim Build gerendertes
  Vorschaubild (1200×630, `lib/og-bild.tsx` mit `ImageResponse`,
  `opengraph-image.tsx` je Route, 24 Dateien): Logo, rote Themenzeile,
  Titel, Kurztext, Themengrafik, Fußzeile. Standortseiten (291),
  Blogartikel, Themen und Ressourcen nutzen `generateStaticParams`, damit
  die Bilder statisch entstehen (Build: 742 statt 386 Routen, etwa 30 s
  mehr). Projekt-Detailseiten behalten ihr echtes Projektfoto als og:image,
  die Startseite das vorhandene Premium-Bild. Schrift: Inter als
  Latin-Subset (`assets/fonts`, OFL, 36 KB je Schnitt). Das globale
  `twitter:image` im Layout ist entfernt, damit X das jeweilige og:image
  nutzt. Prüfung: Build, Crawl (0 defekte Links), Sichtprüfung von acht
  Bildern und der Blogseiten.
- 13.10.2026: **16 alte Blogartikel neu geschrieben.** Von den 31 aus Webflow
  übernommenen Artikeln sprachen 14 den Leser mit „Sie“ an; dazu kamen ein
  Lorem-ipsum-Teaser, eine „Wir als Unternehmen“-Perspektive, abgebrochene
  Einleitungen und erfundene Erfolgszahlen („Anfragen +40 %“, „60 % mehr
  Buchungen“) in diesen und zwei weiteren Texten. Diese 16
  Artikel liegen jetzt als Dateien in `lib/artikel/<slug>.ts` (Typ `Artikel`
  aus `lib/blog-typen.ts`, Registrierung in `lib/artikel/index.ts`) und
  ersetzen beim Zusammenführen in `lib/blog.ts` die migrierte Fassung aus
  `data/legacy-blog.json`. Slug, Datum, Kategorie und Cover bleiben, die
  URLs ändern sich nicht. Inhaltlich: du-Ansprache, Zwischenüberschriften für
  das Inhaltsverzeichnis, relative interne Links auf die kanonischen
  Leistungsseiten, keine erfundenen Kennzahlen und keine Kundenfälle außer
  den belegten aus `lib/projekte.ts`; veraltete Jahresangaben („für 2023“,
  „im Jahr 2024“) aus Überschriften entfernt, Slugs unverändert. Lesezeit aus
  der Wortzahl (200 Wörter/Minute). Neues optionales Feld `seoTitel` für
  kurze Seitentitel, genutzt bei sechs Artikeln mit langen Überschriften.
  Inhaltsverzeichnis zählt nicht mehr doppelt, wenn die Überschriften selbst
  nummeriert sind. Die restlichen 15 alten Artikel waren bereits in
  du-Form; ihre vereinzelten „Sie“ sind Pronomen („Sie führt dich …“), keine
  Anrede. Prüfung: `tsc`, Build, `seo:check:strict`, `qa:crawl` (150
  Seiten, 0 defekte Links, 0 Titel über 60 Zeichen; der Crawl dekodiert
  HTML-Entities jetzt vor der Längenmessung).
- 13.10.2026: **Projekt-Detailseiten (17 Fallstudien) neu aufgebaut.** Neue
  Vorlage in `app/projekte/[slug]/page.tsx`: Hero mit Projektbild
  (Browser-Mockup als Rückfall), Zusammenfassung, Ausgangslage und Umsetzung
  mit Befund-/Baustein-Karten, Einblicke, Ergebnis als Statement, Zuordnung
  der Projekt-Tags zu Leistungsseiten (`tagZuLeistung`), Kundenstimme nur
  aus `lib/verified-reviews.ts`, drei passende weitere Projekte (gleiche
  Branche, dann ähnliche Tags), Ablauf, FAQ, Kontaktleiste. Titel und
  Beschreibungen in Suchmaschinen-Länge, `CreativeWork`-Schema mit Bild.
- 13.10.2026: **Technischer SEO- und Tempo-Check.** Crawl aller intern
  verlinkten Seiten des lokalen Builds (140 Seiten): 0 defekte Links, überall
  genau eine H1, alle Bilder mit Alt-Text, überall Canonical. Danach
  behoben: 41 zu lange Titel (jetzt höchstens 60 Zeichen inkl. „| Pixel56“),
  84 zu lange Meta-Beschreibungen (jetzt höchstens 155 Zeichen, auch auf den
  65 indexierbaren Standortseiten über `metaText` je Leistung),
  Leistungsübersicht `/dienstleistung` war verwaist und ist jetzt im Footer
  und auf der Startseite verlinkt, `/standorte` im Footer verlinkt.
  Lighthouse 12 (mobil, lokal): Startseite Performance 82 → 98,
  Barrierefreiheit 87 → 100 (Kontrast Cookie-Button, Überschriften-Reihenfolge
  H4 → H3 in Karten, Footer-Überschriften als `p`, größere Klickflächen im
  Footer), Best Practices 100. Logo als 360-px-Variante mit Maßangaben
  (vorher 900 px unskaliert). SEO-Score bleibt lokal bei 69, einzig wegen des
  globalen `noindex` ohne `NEXT_PUBLIC_INDEXABLE`; in Produktion entfällt
  der Punkt.
- 13.10.2026: **Gründungsjahr 2018 bestätigt** (Atilla). Steht als
  `foundingDate` im Organisations-Schema und auf Über uns.
- 13.10.2026: **Standortseiten: Thin-Content-Risiko behoben.** Analyse der
  291 Seiten: 94 % der Wörter sind je Leistung auf allen Seiten identisch,
  nur ein Absatz pro Stadt (CMS-Feld `lokaler-content`) ist einzigartig; 84
  Städte, davon 13 im Einzugsgebiet, 16 Großstädte, 53 weitere inkl. Schweiz
  und Österreich; keine GSC-Daten im Repo. Entscheidung (umkehrbar per Liste
  in `lib/standorte.ts`): 13 Städte im Einzugsgebiet (65 URLs) bleiben
  indexierbar und bekommen eine neue, leistungsspezifische Vorlage mit
  lokalen Fakten; die übrigen 226 URLs bleiben 1:1 erreichbar, liefern aber
  `noindex, follow` und stehen nicht in der Sitemap. Details unter
  „Erledigt: Standortseiten“.
- 13.10.2026: **Seiten-Überarbeitung Runde 2.** Über uns (13 Sektionen),
  Team-Seite Atilla (8), Kontakt (10), Leistungen-Übersicht (12),
  Projekte-Übersicht (11) und Standorte-Übersicht (7) neu geschrieben, im
  Stil der Startseite und der acht Leistungsseiten. Erfundene
  Review-Konstanten auf Über uns, Projekte und der alten Standortvorlage
  entfernt; es werden nur noch Stimmen aus `lib/verified-reviews.ts`
  gezeigt. Antwortzeit-Versprechen einheitlich „innerhalb eines Werktags“.
- 13.10.2026: **Creatives geprüft.** `ads-recruiting-beispiel.webp` und
  `content-creative-recruiting.webp` sind Vorlagen-Motive („IHR LOGO“,
  `job@webseite.de`) und werden nicht mehr als Kundenarbeit gezeigt. Das
  Abbruch-Motiv („Andernach“, Abbruchhelfer/Baggerfahrer) ist in
  `lib/projekte.ts` sowohl Van den Berg Gruppe als auch GM-Dachdecker
  zugeordnet; die Meta-Ads-Referenzkarte nutzt deshalb das
  GM-Dachdecker-Projektbild. **Geklärt (Atilla, 13.10.):** Das
  Abbruch-Creative gehört zur Recruiting-Kampagne der Van den Berg Gruppe
  und steht bewusst auch bei GM-Dachdecker als Beispiel für
  Mitarbeitergewinnung im Handwerk. Umsetzung: Bildunterschriften auf den
  Leistungsseiten nennen die Van den Berg Gruppe; die Projektseite
  GM-Dachdecker zeigt das Motiv mit dem Hinweis `galerieHinweis`
  („Beispiel-Creative aus der Recruiting-Kampagne für die Van den Berg
  Gruppe“). Ebenfalls geklärt: Die Kundin heißt **Margarete Wolf** (mit e);
  `lib/projekte.ts` korrigiert, nur der Dateiname
  `person-margarita-wolf.webp` bleibt.
- 13.10.2026: **Seiten-Überarbeitung Runde 1.** Startseite (15 Sektionen) und
  die acht Leistungsseiten (13 bis 15 Sektionen) neu geschrieben: Premium-Hero
  mit Board, Zusammenfassung, nummerierte Sektionen, Praxisbeispiel aus
  `lib/projekte.ts`, Kundenstimmen nur aus `lib/verified-reviews.ts`,
  Kontaktleiste vor dem Footer. Demo-Dashboards mit erfundenen Kennzahlen
  entfernt.
- 13.10.2026: **Standort-Lücke im Migrationsmanifest geschlossen.** Atilla hat
  im Browser bestätigt, dass `https://www.pixel56.de/locations/vallendar-seo`
  lädt; die 125 im Juli 2026 einzeln publizierten Standortseiten sind also
  live und hätten nach dem Domainwechsel 404 geliefert. Die 291 Items der
  Webflow-Collection „Locations“ wurden per API **nur gelesen** und mit dem
  neuen Skript `scripts/merge-cms-locations.mjs` in Manifest und Inhalte
  übernommen. Details unter „Erledigt“.
- 13.10.2026: Dabei zwei Scrape-Artefakte auf allen Standortseiten entfernt
  (siehe „Erledigt“).
- 13.10.2026: **Blog-Frage geklärt.** Die 4 CMS-Artikel, die nicht im Manifest
  stehen, sind unveröffentlichte Entwürfe (`isDraft`, kein `lastPublished`):
  `5-haufige-fehler-auf-webseiten-von-kleinen-unternehmen-und-wie-du-sie-vermeidest`,
  `ai-agenten-kmu-marketing-2025`,
  `erfolgreiche-social-media-strategien-dienstleister-e-commerce`,
  `wie-eine-gepflegte-website-google-sichtbarkeit-steigert`. Das Manifest mit
  31 Blog-URLs ist vollständig.
- 13.10.2026: `codex/pixel56-neue-seite` per Fast-Forward auf `876f969`
  gezogen; der Arbeitsbranch enthält damit auch STATUS.md. Die Commits vom
  13.10. liegen nur auf `codex/pixel56-neue-seite`; der GitHub-Default-Branch
  `claude/zen-dirac-z9djvd` ist dahinter und per Fast-Forward nachziehbar.
- 13.10.2026: `npm audit fix` ausgeführt. Nur `package-lock.json` geändert,
  `package.json` unverändert. Vorher 4 Schwachstellen (1 kritisch, 3 hoch),
  nachher 0. Die kritische betraf Next.js 16.3.0 bis 16.3.7, u. a. Remote Code
  Execution in der Bildoptimierung und Cache Poisoning bei SSG/ISR, also genau
  den Betrieb auf Netlify.

  | Paket | vorher | nachher |
  | --- | --- | --- |
  | next | 16.3.0 | 16.4.0 |
  | sharp | 0.35.3 | 0.35.5 |
  | source-map-js | 1.2.1 | 1.2.2 |
  | undici (Abhängigkeit von `@sanity/client`) | 7.29.0 | 7.30.0 |

- 12.10.2026: `codex/pixel56-neue-seite` wurde als reiner Fast-Forward in
  `claude/zen-dirac-z9djvd` übernommen (Stand `b94ff80`). Die Historien liefen
  nicht auseinander, es gab keine Konflikte: die Codex-Arbeit setzt direkt auf
  dem vorherigen Commit `17e597c` vom 23.07.2026 auf. Pull Requests, Issues
  und Tags gibt es im Repo keine.
- 13.10.2026: **CurlyAnn: komplette Website mit Buchung und Bezahlung.** Der
  Inhaber hat ergänzt, dass die gesamte Website curlyann-soulcare.de von
  Pixel56 stammt, inklusive Online-Buchung für Workshops und angebundenem
  Bezahlsystem. Fallstudie in `lib/projekte.ts` entsprechend ergänzt (Tags
  Buchungssystem und Online-Zahlung, Gutscheine als Baustein, Teaser und
  Umsetzungstext), neues Feld `website` im Typ `Fallstudie`, das die
  Projekt-Detailseite als Link „Website ansehen“ im Hero zeigt und als `url`
  der Organisation ins CreativeWork-Schema schreibt. Tag-Erklärungen für die
  beiden neuen Tags in `app/projekte/[slug]/page.tsx`, Startseiten-Karte mit
  „Webdesign · Buchung · Online-Zahlung“. Hinweise aus den Google-Snippets der
  Live-Seite (nicht direkt prüfbar, Proxy blockt die Domain): auf
  `/gutschein/` soll im Blog-Bereich ein Fremdtext „hacked by chinafans“ und
  ein englischer Textblock stehen, auf Workshop-Seiten Dollarbeträge aus der
  Vorlage, Stornofristen in FAQ (60 Tage) und auf „Let's Pearl“ (14 Tage)
  widersprechen sich, Impressum liegt unter `/privacy-policy/`. Dem Inhaber
  gemeldet, zu prüfen auf der Kundenseite, nicht in diesem Repo. Kundenname
  auf Wunsch des Inhabers überall „CurlyAnn Soulcare & Art“ statt „CurlyAnn
  Atelier“ (Fallstudie, Kundenliste in `lib/site.ts`, Startseite, Über uns,
  Content-Produktion).
- 13.10.2026: **Van den Berg: echte Recruiting-Anzeigen, CurlyAnn-Jahr korrigiert.**
  Der Inhaber hat drei Meta-Anzeigen der Van den Berg Gruppe geliefert
  (Baggerfahrer:in und Bürokräfte als Story 1080×1920, Abbruchhelfer als Feed
  1080×1080), abgelegt als `public/bilder/projekt-van-den-berg-anzeige-*.webp`.
  Fallstudie bekommt damit eine Galerie, Tag „Recruiting“ und einen
  Umsetzungs-Baustein zu den Anzeigen. Neues Feld `galerieAnzeigen` im Typ
  `Fallstudie` mit CSS `.work-gallery-anzeigen`: Motive unbeschnitten im
  Originalformat, drei Spalten, mittig ausgerichtet, auf dem Handy maximal
  360 px breit, ohne Beschriftungskachel über dem Motiv (die Anzeigen tragen
  Logo und Botschaft selbst). Dazu `galerieAlt` für Alternativtexte je Bild;
  das Label „Beispiel-Creative“ erscheint nur noch, wenn keine eigenen
  Alternativtexte gesetzt sind. Das ältere `content-creative-abbruch.webp` (800×800) durch die
  1080er-Fassung desselben Motivs ersetzt. CurlyAnn: Jahr von 2024 auf 2026
  korrigiert, der Auftrag lief in diesem Jahr. Van den Berg Gruppe: Die
  Zusammenarbeit lief bis 2024, die Gruppe besteht laut Inhaber nicht mehr.
  Deshalb überall „bis 2024“ statt „laufend“ (Jahr, Kicker, Zitat-Rolle,
  Karten auf Startseite, Meta-Ads- und Landingpage-Seite) und Texte ohne
  Gegenwartsform („regelmäßig ausgewertet“ statt „werden laufend
  ausgewertet“). Dass die Firma nicht mehr existiert, steht bewusst nicht auf
  der Seite, nur „Zusammenarbeit bis 2024“.
- 13.10.2026: **Schrift und Lesbarkeit, Feedback des Inhabers zur Testseite.** Die
  Seite lief bisher komplett auf dem System-Schriftstack (San Francisco, Segoe
  UI), Fließtext wirkte zu dünn und zu klein. Jetzt Figtree als selbst
  gehosteter Variable Font (`assets/fonts/figtree-latin.woff2`, 20 KB, über
  `next/font/local` in `app/layout.tsx`, CSS-Variable `--font-figtree`) für
  Überschriften, Fließtext und Labels. Grundgewicht 450 auf `body`,
  Fließtext-Selektoren (p, li, .lead, .band-note usw.) 13–15,5 px um 1,5 px
  und 16–16,5 px um 1 px angehoben, Mono-Labels um 1 px, gedämpfte Textfarben
  dunkler (hell: #625e65 → #4f4b55, #89838a → #716b74; dunkel: #a19dae →
  #b3afbe). Serifen-Kursiv in Überschriften, Hero-Untertitel, Zitaten und
  Akzentwörtern durch dieselbe Sans ersetzt (Akzentwort in Rot, gleiches
  Gewicht wie die Überschrift); nur Flussnamen auf der Karte und die
  „veraltet“-Skizze behalten Serife. Vergleichsbild mit Plus Jakarta Sans,
  Figtree und Manrope an den Inhaber, Figtree vorerst gesetzt. OG-Bilder laufen
  weiter mit Inter.
- 13.10.2026: **Kein Büro, keine Besuche.** Inhaber: In Bendorf gibt es kein
  Büro, niemand soll dorthin kommen. Straße und Hausnummer stehen nur noch im
  Impressum, in der Datenschutzerklärung und im Organisations-Schema (für
  Google unsichtbar). Entfernt oder umformuliert: Kontaktseite (Abschnitt
  „Standort & Anfahrt“ → „Region & Erreichbarkeit“ ohne Maps-Link, mit
  Calendly), FAQs „Kann ich vorbeikommen?“ → „Treffen wir uns persönlich?“
  (Kontakt, Standorte, Über uns, Standortseiten), ContactStrip „Vor Ort“ →
  „Erstgespräch · Termin online wählen“, Footer und Ressourcen-Footer,
  Standorte-Übersicht („Sitz: Bendorf bei Koblenz“), Webdesign-Seite
  (Adressblock, „Unser Büro“), Startseite („vor Ort in Bendorf“ → „bei dir im
  Betrieb“), Karriere und Stellenanzeige („vor Ort in Bendorf“ → „bei einem
  Kaffee in Koblenz“ bzw. „remote mit Treffen in der Region Koblenz“),
  Bild-Alt-Texte. „Aus Bendorf bei Koblenz“ als Herkunft bleibt.
- 13.10.2026: **Mehrere Projekte im Detail, eigene KI-Projekte, CurlyAnn erweitert.**
  Neue Komponente `components/DetailReihe.tsx`: kompakte Projektreihen (Bild
  oder Browser-Mockup, Einordnung, Umsetzung in Punkten, Link), `weitereDetails()`
  wählt je Seite zuerst bevorzugte Slugs, dann Projekte mit passendem Tag, nie
  das Spotlight. Eingesetzt unter „Ein Projekt im Detail“ auf Startseite
  (CurlyAnn, Burgerfabriq), Webdesign (CurlyAnn + Webdesign-Tag), Content
  (Burgerfabriq + Content-Tags), Landingpages (Van den Berg + Landingpage),
  Mitarbeitergewinnung (Van den Berg + Recruiting), Meta Ads (Stark ins Neue +
  Meta Ads) und Projekte (CurlyAnn, Burgerfabriq). KI-Seite: neuer Abschnitt
  „10 — Eigene Projekte“ (Folgeabschnitte 11–14) mit drei nachprüfbaren
  eigenen Projekten aus den Repos des Inhabers: Teykto (Bestellsystem ohne
  Provision, Repo `atillac-design/Teykto-Claude`, Fakten aus README und
  `docs/STAND-UND-NAECHSTE-SCHRITTE.md`, Pilotphase; Teykto konnte lokal nicht
  gestartet werden, da `npm install` im Fremd-Repo vom Auto-Modus blockiert
  wurde; der Inhaber hat danach einen Screenshot der Bestellseite geliefert,
  oberer Ausschnitt als `public/bilder/ki-projekt-teykto.webp`, Quelle nur
  630 px breit, daher auf 945 px begrenzt, schärferes Bild erbeten),
  KMU-Webseiten.de (Repo
  `atillac-design/kmu-webseiten`, Make-Flows laut `docs/make-lead.md` und
  `docs/make-onboarding.md` live, Entwurfs-Fabrik laut `docs/entwurfs-fabrik.md`;
  Screenshot des Demo-Entwurfs aus lokalem Astro-Build als
  `public/bilder/ki-projekt-kmu-webseiten.webp`) und die Pixel56-Website selbst
  (`public/bilder/ki-projekt-pixel56-website.webp`, Standortkarte). Das vom
  Inhaber genannte Live-Dashboard „Zentrale“ (atilla.ci) war in keinem der
  Repos (auch nicht `AI-Agent`, `chrono` (leer), `Leads-Finder`) zu finden
  und fehlt deshalb noch. Nachtrag: Die Zentrale ist eine KI-Anwendung im
  Chat (Artefakt), kein Repo. Inhaber hat einen Screenshot geliefert; die
  isometrische Projektkarte daraus liegt als `public/bilder/ki-projekt-zentrale.webp`
  und ist als viertes eigenes Projekt eingetragen (Live-Stand, Fortschritt je
  Vorhaben, Tagesplanung per „Was mache ich heute?“, Level und XP). Auf dem
  Ausschnitt sind interne Stände sichtbar (z. B. „KMU-Webseiten verkaufen
  25 %“, „Erste Restaurants 0/3“); der Inhaber entscheidet, ob das so bleibt.
  CurlyAnn-Fallstudie nach Angaben des Inhabers
  erweitert: Branche „Coaching & Workshops“, Tag „Branding“ statt
  „Konzeption“, Buchung mit Kalender-Anbindung, Online-Zahlung (Barzahlung
  einstellbar), automatische Bestätigung per E-Mail, eigener Raum für
  Workshops und Seminare.
- 13.10.2026: **Nachtrag eigene Projekte.** Inhaber nennt zusätzlich
  `adloc.io` als eigenes Produkt (B2B-Kontaktdatenbank für Deutschland,
  Suche nach Branche und Bundesland, drei Monatspakete). Öffentlich war dazu
  nichts zu finden, die Domain ist aus der Sandbox nicht erreichbar; Fakten
  stammen aus dem Screenshot des Inhabers. Der war nur 212 px breit, daher
  Browser-Mockup statt Bild, schärferer Screenshot erbeten. Zahlen von der
  Adloc-Seite (Kontaktzahl, Prozentwerte) bewusst nicht übernommen. Als
  fünftes eigenes Projekt auf der KI-Seite, vor der Zentrale.
- 14.10.2026: **Zentrale als Beispiel aus Kundensicht.** Inhaber: interne Zahlen
  dürfen nicht sichtbar sein, stattdessen ein Beispiel, das zeigt, was für
  einen Betrieb möglich ist. Screenshot `ki-projekt-zentrale.webp` aus dem Repo
  entfernt. Neue Komponente `components/ZentraleSzene.tsx`: isometrische
  SVG-Karte mit „Dein Unternehmen“ in der Mitte und sechs Bereichen als
  Gebäude (Marketing & Anzeigen, Website & Google, Funnel & Anfragen,
  Mitarbeitersuche, Automatisierung (KI), Content & Social), je mit
  Beschriftungskarte, Status und Fortschrittsbalken, Hauptziel-Karte,
  Live-Pille und „Was steht heute an?“; Fußzeile „Beispielansicht · Werte
  sind Platzhalter“, animierter Fluss nur ohne reduced-motion. `DetailEintrag`
  kann jetzt `visual` (ReactNode) statt Bild zeigen. Text des Eintrags auf die
  Kundensicht umgestellt, Hinweis nennt das Original als internes Werkzeug.
- 14.10.2026: **Zentrale zum Durchklicken, Website-Check mit Gesamtbudget.**
  Inhaber: ein Bild reicht nicht, der Kunde muss die Funktion ausprobieren.
  Neue Client-Komponente `components/ZentraleDemo.tsx` auf der KI-Seite
  (Abschnitt „11 — Zum Ausprobieren“, Folgeabschnitte 12–15): erfundener
  Dachdeckerbetrieb mit sieben Bereichen (Unternehmen in der Mitte,
  Marketing, Website, Funnel, Mitarbeitersuche, Automatisierung, Content),
  je Bereich Ziel, Verantwortliche, Aufgaben mit Person und Frist (abhakbar,
  Fortschritt auf der Karte ändert sich live), Anbindungen als Beispiel;
  Übersicht fürs Unternehmen mit allen Bereichen und „Wer macht was diese
  Woche“; „Was steht heute an?“ erzeugt einen Tagesplan aus den offenen
  Aufgaben (Dringlichkeit: heute vor Priorität), mit kurzer Denkpause, ohne
  bei reduced-motion. Bereiche sind in der SVG-Karte klickbar (Tastatur:
  Enter/Leertaste) und zusätzlich als Chips. `ZentraleSzene` ist jetzt
  datengetrieben (`bereiche`, `aktiv`, `onWahl`), die statische Fassung
  bleibt im Eintrag unter „Eigene Projekte“ und verlinkt auf die Demo.
  Alle Daten erfunden und so gekennzeichnet. Website-Check:
  `app/api/website-check/route.ts` hatte 9 s je Weiterleitung (bis zu 5),
  jetzt ein Gesamtbudget von 8 s inklusive Weiterleitungen und Body, weil
  Netlify-Funktionen nach 10 s abbrechen.
- 14.10.2026: **Google-Bewertungen mit Sternen auf der Seite.** Inhaber hat sechs
  Screenshots des Google-Unternehmensprofils geliefert (23 Rezensionen, alle
  5 Sterne, eine davon aus ÖffnungszeitenBuch). Wörtlich übernommen in
  `lib/google-bewertungen.ts`; wo Google den Text in der Übersicht abschneidet,
  endet der Eintrag dort, ist mit `gekuerzt` markiert und verlinkt „Weiterlesen“
  auf Google. Zeitangaben aus Googles relativen Angaben in Jahre umgerechnet.
  Neue Client-Komponente `components/GoogleBewertungen.tsx`: Stand-Zeile mit
  Google-G, Durchschnitt, Sternen und Anzahl, Karten mit Person im Vordergrund
  (Bild aus dem Repo, sonst farbige Initialen wie bei Google), Sterne, Jahr,
  Quelle, „Weiterlesen“ und „Zum Projekt“ bei eindeutiger Zuordnung
  (Margarete Wolf → Stark ins Neue, Van Den Berg Gruppe, Nalan Colak → Colak,
  Angela Wurzel → Lernforum, Anna Milossi → CurlyAnn), ausklappbar auf alle.
  Ersetzt `Reviews` auf Startseite (6), Über uns (9) und Projekte (6).
  `holeGoogleStand()` holt Durchschnitt und Anzahl beim Build live aus der
  Places API (New), wenn `GOOGLE_PLACES_API_KEY` und `GOOGLE_PLACE_ID` gesetzt
  sind (siehe `.env.example`), sonst zählt die gepflegte Liste (5,0 · 23).
  `lib/verified-reviews.ts`: Margarete Wolf und Nalan Colak auf den
  Google-Wortlaut umgestellt, CurlyAnn und Lernforum als Projektstimmen ergänzt.
  Unsichere Zuordnungen bewusst offen gelassen (Bülent Kaya, Gizem Cömertler,
  Selcuk Yöndemli, Jasmin Schmolke). Korrektur nach Rückmeldung des Inhabers:
  nicht alle Rezensionen zeigen, nur die fünf mit Bild und Projekt auf der
  Seite (`zeigen: true`, Auswahl `googleAuswahl`: Margarete Wolf, Van den Berg,
  Angela Wurzel, Nalan Colak, Anna Milossi mit CurlyAnn-Website-Bild statt
  Porträt); der Rest läuft über den Knopf „Alle Bewertungen auf Google lesen“.
  Stand laut Inhaber 5,0 bei 27 Bewertungen (`googleAnzahlLautProfil`), die
  Liste im Repo hat nur 23, weil nicht alle Screenshots geschickt wurden.
  Komponente ohne Client-State, kein Ausklappen mehr. Nachtrag: Inhaber hat die
  vollständige Rezension von Anna Milossi und ihr Foto von curlyann-soulcare.de
  geliefert; voller Wortlaut als `textVoll` hinterlegt, auf der Karte stehen
  die ersten beiden Absätze mit „Weiterlesen“, Porträt als
  `public/bilder/person-anna-milossi.webp` (Ausschnitt aus dem Website-Foto),
  Projektstimme auf der CurlyAnn-Seite mit dem Satz „Wer eine professionelle,
  automatisierte und rechtssichere Website sucht, ist hier genau richtig.“
  Alle Karten haben jetzt ein Website-Bild, damit die Reihen gleich hoch sind. Kein
  AggregateRating-Schema, weil Google selbst eingetragene Bewertungen auf
  Unternehmensseiten nicht als Rich Result anzeigt.

## Verifiziert am 13.10.2026

`npm ci && npm run build && npm run seo:check:strict` läuft fehlerfrei durch
(Node 22.22.0, npm 10.9.4), zuletzt nach der Standort-Umstellung.

- **Build:** TypeScript ohne Fehler, 386 statisch erzeugte Seiten, darunter
  291 Standorte, 35 Blogartikel, 17 Projekte, 8 Blog-Kategorien, 3 Ressourcen.
  `/api/kontakt`, `/api/lead` und `/studio` sind dynamisch.
- **SEO-Check strict:** 365 Bestands-URLs inventarisiert, 21 Kernseiten, 10
  Portfolio-Einzelmappings, 2 GSC-Redirects, 291 Standort-URLs direkt
  erreichbar, davon 65 indexierbar (13 Städte) und 226 `noindex,follow`.
  Keine Fehler, keine Warnungen.
- **Stichproben nach der Umstellung** (lokaler `next start`, Schalter
  `NEXT_PUBLIC_INDEXABLE` nicht gesetzt, daher global `noindex, nofollow`):
  `/locations/koblenz` und `/locations/vallendar-seo` mit neuem Titel,
  Canonical auf sich selbst, in der Sitemap; `/locations/hamburg` und
  `/locations/wien-meta-ads` mit seitenbezogenem `noindex, follow`, altem
  Titel, nicht in der Sitemap. Die Sitemap enthält 65 Standort-URLs.
- **Crawl des lokalen Builds** (alle intern verlinkten Seiten, 150 Stück):
  0 defekte Links, überall genau eine H1, alle Bilder mit Alt-Text, überall
  Canonical, Titel höchstens 60 und Beschreibungen höchstens 155 Zeichen.
- **Überlauf-Prüfung** bei 390, 768 und 1440 px Breite auf 19 Seitentypen:
  lange Wörter in Hero-Überschriften („Ansprechpartner.“,
  „Vertriebsprofi/in“) verbreiterten die Seite auf dem Handy; behoben über
  Zeilenumbruch in Wörtern und kleinere Schrift unter 480 px.
- **Lighthouse 12** (mobil, lokal) auf Startseite, Leistungs-, Standort-,
  Projekt-, Blog- und Karriereseiten: Performance 92 bis 98, Barrierefreiheit
  96 bis 100, Best Practices 100. SEO lokal 69 nur wegen des globalen
  `noindex` ohne `NEXT_PUBLIC_INDEXABLE`.
- **Erwartete Build-Meldung:** „Sanity nicht erreichbar, nutze statische
  Inhalte“ erscheint dreimal. In der Cloud-Session sperrt die
  Netzwerk-Richtlinie die Sanity-API; der statische Fallback greift und der
  Build bleibt grün. Lokal mit Netz erscheint die Meldung nicht.

## Erledigt: Standortseiten ohne Thin Content

Befund (Analyse von `data/legacy-locations.json`, 13.10.2026):

| Merkmal | Wert |
| --- | --- |
| Seiten | 291 (Webdesign 83, Google Ads 83, Meta Ads 83, SEO 29, Social Media 13) |
| Städte | 84: 13 mit fünf Leistungen (Einzugsgebiet), 16 Großstädte mit vier, 53 mit drei, Urmitz doppelt |
| Identische Wörter je Leistung | 94 %; nur Block 3 (`lokaler-content`) ist pro Stadt einzigartig |
| GSC-Daten im Repo | keine (`data/gsc-*` bleibt lokal bei Atilla) |

Umsetzung:

- `lib/standorte.ts`: Tabelle `regionStaedte` mit 13 Städten (Bendorf,
  Koblenz, Vallendar, Neuwied, Andernach, Höhr-Grenzhausen,
  Ransbach-Baumbach, Montabaur, Lahnstein, Mülheim-Kärlich, Weißenthurm,
  Mayen, Limburg), je mit Landkreis, gerundeter Entfernung und Fahrzeit ab
  Hüttenstraße 100 sowie zwei Sätzen lokalem Kontext. **Atilla bitte
  prüfen:** Entfernungen/Fahrzeiten sind Schätzwerte, Kontexttexte enthalten
  allgemeine Ortsfakten (WHU, Kannenbäckerland, ICE-Halt usw.).
  `isIndexableLocation()` leitet die Indexierbarkeit allein aus dieser Liste
  ab. Eine weitere Stadt wird indexierbar, sobald sie mit eigenen Angaben in
  der Tabelle steht; so lassen sich GSC-Befunde später 1:1 umsetzen.
- `lib/standort-inhalte.ts`: je Leistung eigene Texte (Hero, Einleitung,
  sechs Bausteine, vier Ablaufschritte, Referenzen, vier Fragen), damit sich
  Webdesign-, Google-Ads-, Meta-Ads-, SEO- und Social-Media-Seiten derselben
  Stadt inhaltlich unterscheiden.
- `components/LocationPage.tsx` (ersetzt `LegacyLocationPage.tsx`): neue
  Vorlage mit Hero-Board, Zusammenfassung, Sektion „Pixel56 und <Stadt>“
  (Einzugsgebiet: Kontext, Entfernung, Vor-Ort-Angebot; sonst ehrlich: „Wir
  sitzen nicht in <Stadt>“), dem einzigartigen CMS-Absatz, Bausteinen,
  Ablauf, Referenzen, Querverlinkung zu den anderen Leistungen der Stadt und
  zur gleichen Leistung in Nachbarstädten, verifizierten Kundenstimmen, FAQ
  mit stadtbezogener Frage, Kontaktleiste. Die alte Koblenz-Sondervorlage
  mit Demo-Dashboard und erfundenen Stimmen ist entfernt.
- `app/standorte/[slug]/page.tsx`: alle 291 Slugs aus `legacyLocations`;
  außerhalb des Einzugsgebiets `robots: { index: false, follow: true }` und
  alter Titel/Beschreibung; im Einzugsgebiet neue Titel nach dem Muster
  „Webdesign Koblenz: Websites, die Anfragen bringen“.
- `app/sitemap.ts`: nur `indexableLocations`. `app/standorte/page.tsx`:
  Übersicht zeigt die 13 Städte mit Entfernung und ihren fünf Leistungsseiten;
  noindex-Seiten werden nicht verlinkt.
- `scripts/check-seo-migration.mjs`: prüft weiterhin, dass alle 291
  Manifest-URLs als Routen existieren (jetzt Fehler statt Warnung, wenn eine
  fehlt), zusätzlich, dass noindex-Seiten `noindex,follow` liefern und die
  Sitemap genau die indexierbaren enthält. Sammelredirects bleiben verboten.

Keine Weiterleitungen, kein Webflow-Publish, Manifest unverändert (`review`
bleibt als Vermerk stehen, die Entscheidung liegt im Code).

## Erledigt: Migrationsmanifest kennt jetzt alle 291 Standortseiten

Ausgangslage (Webflow-API, 12.10.2026): 291 Standort-Items im CMS, 166 im
Manifest. Die 166 bekannten wurden im Mai 2025 angelegt und standen in der
Sitemap vom 13.08.2026; die 125 fehlenden wurden im Juli 2026 angelegt und
einzeln publiziert. Webflow erzeugt `sitemap.xml` nur beim Publish der
gesamten Site (zuletzt 03.07.2026), deshalb fehlten sie. Die Live-Prüfung von
außen (Cloud-Session: `pixel56.de` durch Netzwerk-Richtlinie gesperrt) hat
Atilla am 13.10.2026 übernommen: die Seiten laden.

| Variante (Slug-Endung) | in Webflow | vorher im Manifest | ergänzt |
| --- | --- | --- | --- |
| nur Stadt (`aachen`) | 83 | 68 | 15 |
| `-google-ads` | 83 | 44 | 39 |
| `-meta-ads` | 83 | 54 | 29 |
| `-seo` | 29 | 0 | 29 |
| `-social-media` | 13 | 0 | 13 |
| **Summe** | **291** | **166** | **125** |

Umsetzung ohne Webflow-Publish:

- `scripts/merge-cms-locations.mjs <export.json>` liest einen Export der
  Collection-Items (Webflow Data API v2 oder MCP, der Export bleibt wie die
  Sitemap-Datei lokal) und ergänzt fehlende veröffentlichte Items im
  Manifest als `location`/`review` mit Herkunftsvermerk in `note`. Das
  Manifest trägt zusätzlich ein `supplements`-Feld mit Quelle und Zeitpunkt.
  Idempotent; ein zweiter Lauf ändert nichts.
- Die Inhalte in `data/legacy-locations.json` entstehen aus den CMS-Feldern
  (`ort`, `keyword`, `seo-titel`, `seo-beschreibung`, `lokaler-content`,
  `warum-titel-1..3`, `warum-text-1..3`) plus der für alle Standorte
  identischen Seitenvorlage, abgeleitet aus einem vorhandenen Eintrag. Die
  Zuordnung wurde an allen 166 gescrapten Einträgen geprüft: 0 Abweichungen.
  Das Option-Feld `service` ist im CMS überall leer, die Leistung steht in
  `keyword`.
- Zwei Scrape-Artefakte wurden auf allen 291 Einträgen entfernt: eine `h2`,
  die nur den URL-Slug enthielt (z. B. „aachen“), und die Einstreuung
  „<slug> <Leistung>“ in einem Fließtext-Absatz. Die Bereinigung liegt in
  `scripts/legacy-location-blocks.mjs` und wird auch vom Scraper
  `sync-legacy-locations.mjs` angewendet, sodass ein späterer lokaler
  Re-Scrape dasselbe Ergebnis liefert. Sonst sind die 166 Einträge unverändert.
- Routing unverändert: `/locations/:slug` wird auf `/standorte/[slug]`
  umgeschrieben, `/standorte/:slug` leitet 301 auf `/locations/:slug`. Die
  öffentlichen Pfade bleiben identisch zu Webflow. Alle 291 Slugs landen über
  `legacyLocations` automatisch in `generateStaticParams` und der Sitemap.

Optionaler Gegencheck aus einer Sitzung mit Netz: `npm run seo:sync-locations`
scrapt alle 291 Live-Seiten neu; Abweichungen zum CMS-Aufbau wären dann im
Diff von `data/legacy-locations.json` sichtbar.

## Offene Punkte

Stand 13.10.2026, Reihenfolge = Priorität. Alles Inhaltliche ist gebaut; was
fehlt, ist der Betrieb auf der Domain und das, was nur der Inhaber liefern
kann.

### 1. Abnahme durch den Inhaber

Der Inhaber sieht sich die Seite in Ruhe an und gibt Feedback. Der Stand ist
der Branch `codex/pixel56-neue-seite` (Netlify-Branch-Deploy oder lokal mit
`npm run build && npm run start`). Zu bestätigen sind außerdem die Zuordnung
der schematischen Vorher-Varianten (siehe „Vorher-nachher mit schematischer
Ausgangslage“) und die 13 Stadttexte mit Entfernungen.

### 2. Umzug auf die Domain

`netlify.toml` ist konfiguriert (`base = "web"`, `@netlify/plugin-nextjs`).
Reihenfolge: Produktions-Deploy auf Netlify prüfen, DNS von Webflow auf
Netlify umstellen, dann `NEXT_PUBLIC_INDEXABLE=true` setzen (vorher bleibt
die Seite `noindex` ohne Sitemap), danach in der Search Console die Sitemap
`/sitemap.xml` einreichen und die alten Webflow-URLs beobachten
(`npm run seo:check:http` gegen die Live-Domain). Grund für den Schalter: im
Juli hatte Google eine offene Netlify-Testumgebung gecrawlt.

### 3. Formulare und Env-Variablen

`MAILERLITE_API_KEY` mit Gruppen-IDs (Freebies, Kontakt), `RESEND_API_KEY`,
`PIXEL56_CONTACT_FROM`, `PIXEL56_CONTACT_TO` in Netlify setzen, sonst nehmen
Kontakt- und Freebie-Formulare nichts an. Optional
`NEXT_PUBLIC_SANITY_STUDIO_URL` für die Weiterleitung von `/studio`. Nach dem
Deploy den Website-Check einmal mit einer echten Adresse testen (in der
Entwicklungsumgebung ließen sich fast keine Domains auflösen).

### 4. Rechtstexte

AGB-Platzhalter ersetzen, Impressum und Datenschutz (Google Analytics mit
Einwilligung, Website-Check ohne Speicherung, Calendly, WhatsApp) gegenlesen
lassen.

### 5. Medien, die nur der Inhaber liefern kann

- Weitere Reels für die Reel-Wand, vor allem Handwerk (M&A Transporte,
  GM-Dachdecker, Van den Berg): **verschoben**, der Inhaber hat aktuell keine
  Dateien auf dem Mac. Einbau: MP4 unter `public/videos/`, Eintrag in
  `lib/reels.ts`. Weitere Burgerfabriq-Reels nur dosiert, damit die Wand
  nicht nur Gastronomie zeigt.
- Echte Vorher-Screenshots, falls doch welche auftauchen (`vorher` an der
  Fallstudie hat Vorrang vor der Skizze).
- Siehe [`MEDIA_PLAN.md`](MEDIA_PLAN.md) für markierte Medienplätze auf
  Google Ads und KI-Automatisierung.

### 6. Standortseiten mit Search-Console-Daten abgleichen

Die Entscheidung „13 Städte indexierbar, 226 URLs noindex“ ist ohne
Search-Console-Daten getroffen. Sobald ein GSC-Export (Seiten-Bericht, 16
Monate) vorliegt: Seiten außerhalb des Einzugsgebiets mit echten Klicks
prüfen und bei Bedarf in `regionStaedte` aufnehmen; die Stadt wird dann
automatisch indexierbar und landet in der Sitemap.

## 17.10.2026 (Nachmittag): Leistungstexte gekürzt, Kontaktseite mit Fragebogen, Livegang-Checkliste

Auftrag des Inhabers: „pass alles an“ zum Vier-Punkte-Plan.

1. **Acht Leistungsseiten unter dem Hero** auf den Ton der Startseite
   gebracht: kurze Sätze, Schmerz → Lösung → Beweis, Wiederholungen raus,
   keine Preisaussagen, keine neuen Kennzahlen. Gestrichen: Webdesign
   „Prüfpunkte“ und Landingpage-Teaser (eigene Seite verlinkt), Meta Ads
   „Budget & Kosten“, Google Ads „Budget & Kosten“, Mitarbeitergewinnung
   „Kosten“ (Inhalt sinngemäß als eine FAQ-Antwort „Wie setzt sich die
   Zusammenarbeit zusammen?“ ohne Zahlen), KI „Verantwortungsvolle
   Umsetzung“ (Doppelung mit Grenzen/Datenschutz). FAQ je Seite auf sechs
   Fragen. Abschnittsnummern neu durchgezählt (Webdesign 13, Meta 16,
   Content 15, KI 15, Landingpages 14, Mitarbeiter 13, Google Ads 13,
   SEO 14). Koblenz im Fließtext nur noch im Region-Abschnitt der
   Webdesign-Seite; „Dreh in der Region Koblenz“ → „bei dir im Betrieb“.
   Die Branchen-Richtwerte auf der Meta-Ads-Seite (veröffentlichte
   Benchmarks mit Quellen) bleiben, Einleitung gekürzt.
2. **Kontaktseite:** neuer allgemeiner Fragebogen `frageboegen.allgemein`
   (Thema → Ziel → Branche → Zeitpunkt → Rahmen) als Abschnitt 01, die
   erste Antwort (gewählte Leistung) steht im Mail-Betreff
   („Pixel56 Anfrage Kontakt · Website oder Relaunch: Name“). Hero-Karte
   rechts immer sichtbar: Termin (Calendly), WhatsApp, E-Mail; das alte
   `KontaktForm` ist nicht mehr eingebunden. Region-Text ohne
   „Koblenz, Neuwied und Montabaur in wenigen Minuten“. **Projekte:**
   Hero-Absatz und Abschnittsköpfe gestrafft.
3. **Datenschutz** ergänzt: Klick-Fragebogen + Resend (USA,
   Standardvertragsklauseln), MailerLite-Ablage mit Einwilligung,
   Website-Check (keine Speicherung).
4. **`docs/LIVEGANG.md`** neu: exakte Netlify-Variablennamen (Resend
   Pflicht, MailerLite und Google Places optional), Testablauf, Rechtstexte,
   Domainumzug Schritt für Schritt, Nacharbeiten.

Geprüft: Build 746 Routen, `seo:check:strict`, Playwright-Screenshots
(Desktop 1440 / Mobil 390) für Webdesign 01/02/Relaunch/FAQ, Meta Ads 01,
Kontakt-Hero und -Fragebogen, Projekte-Hero; Klick-/Tastaturtest des
Kontakt-Fragebogens ohne Seitenfehler. CSS: `.contact-fallback-mail` als
Block, damit WhatsApp- und E-Mail-Link untereinander stehen.

## 23.10.2026: Leere Abschnitte auf dem Handy behoben

Inhaber meldete eine weiße Projektseite auf dem iPhone (Netlify-Vorschau).
Ursache in `components/Reveal.tsx`: IntersectionObserver mit `threshold:
0.12`; Abschnitte, die höher als rund das Achtfache des Bildschirms sind,
erreichen den Anteil nie und bleiben bei `opacity: 0`. Playwright-Prüfung
(390 px breit, durchgescrollt) fand auf /projekte fünf, auf / dreizehn und auf
/webdesign elf nicht eingeblendete Abschnitte. Fix: `threshold: 0` mit
`rootMargin`, dazu ein Scroll-Sicherheitsnetz, das alles einblendet, dessen
Oberkante im oder über dem Bildschirm liegt. Nach dem Fix: null
nicht eingeblendete Abschnitte auf allen drei Seiten. Build 746 Routen.
Next.js hielt den Build einmal mit einem Sicherheitshinweis an (bekannte
Lücke in der eingesetzten Version, Upgrade empfohlen); zweiter Lauf fehlerfrei. Mit Freigabe des Inhabers anschließend Next.js von 16.4.0 auf 16.4.2 gehoben (`npm install next@16.4.2`, React unverändert 19.2); Build 746 Routen, `seo:check:strict`, Einblend-Test auf drei Seiten, Fragebogen-Klicktests auf /kontakt und /webdesign (Desktop + Mobil, keine Seitenfehler) und Statuscodes der Kernseiten geprüft.

## 23.10.2026 (zweiter Teil): Fragebogen erweitert, Prüflauf über die Seite

Inhaber fragte nach einem Klick-Formular je Leistung mit Fragen nach
Unternehmensgröße, Umfang (Landingpage oder mehrere Unterseiten, Funnel),
Ziel (verkaufen oder Visitenkarte) und Budget. Das Formular gab es bereits
auf allen acht Leistungsseiten; ergänzt wurde die gemeinsame Frage
`GROESSE` in allen neun Bögen (sechs statt fünf Fragen), bei Webdesign die
Frage `umfang` anstelle der Zeitfrage und die Ziel-Option „wie eine
Visitenkarte“. Meta Ads fragte Kunden/Bewerber und Budget schon ab.
Testskript `anfrage-test2.mjs` läuft jetzt bis zum Kontaktschritt, egal wie
viele Fragen; fünf Seiten ohne Seitenfehler, API antwortet wie erwartet 503
ohne Mail-Schlüssel. Neues Prüfskript `crawl-check.mjs`: 19 Seiten in zwei
Breiten, geprüft auf JS-Fehler, Konsolenfehler, horizontalen Überlauf,
kaputte Bilder, H1-Anzahl und Status. Einziger Treffer war der Testpfad
`/ressourcen`, den es als Seite nicht gibt (Ressourcen liegen unter
`/ressourcen/<slug>`), kein Fehler der Seite. Textprüfung: keine
Preisangaben außerhalb des Tagesplaner-Produkts, kein „inhabergeführt“,
Bendorf nur in Schema/Impressum/Datenschutz/Standorten.

## 23.10.2026 (dritter Teil): AGB, fremder Commit entfernt

AGB nach Vorgaben des Inhabers geschrieben (50 % Anzahlung, 14 Tage
Zahlungsziel, laufende Leistungen 4 Wochen zum Monatsende kündbar und
pausierbar, Nutzungsrechte nach vollständiger Zahlung, Referenzrecht,
Gerichtsstand Koblenz), 13 Abschnitte, noindex wie Impressum. Anwalt soll
gegenlesen. Beim Push lagen zwei Commits aus einem anderen Chat auf dem
Zweig (Vorschau-Ordner `web/public/vorschau/mf-fischer-…` plus
Netlify-Header); der Inhaber wollte sie nicht in diesem Projekt, beide
Änderungen per neuem Commit entfernt. Regel: Kunden-Entwürfe gehören in ein
eigenes Repository, nicht auf diesen Zweig.

## 23.10.2026 (vierter Teil): Akquise pausiert, Metadaten geprüft

Inhaber: „nicht mit der Akquise starten, erst die Seite fertig machen“.
Akquise-Dateien bleiben als Doku im Repo, es kommt nichts Neues dazu.
Metadaten-Prüflauf (Playwright, 19 Seiten + 404): einzige Befunde waren der
doppelte Seitentitel von `/webdesign` und `/locations/koblenz` (Leistungs-
seite heißt jetzt „Webdesign Agentur: Websites, die Anfragen bringen“, wie
die Schwesterseiten „Meta Ads Agentur“, „Google Ads Agentur“) und die
Standard-Beschreibung im Grundgerüst mit 174 Zeichen (jetzt 160). Nebenbei
drei Reste gegen die Regel „niemand kommt nach Bendorf“ gefunden und
umformuliert: Standorte-Übersicht („Vor Ort: Nach Terminabsprache in
Bendorf“ → „Bei dir im Betrieb“), Standortseiten-Kachel „Abstimmung …
persönlich in Bendorf“ → „bei dir im Betrieb“, Schnellsuche-Einträge Über
uns und Karriere („in Bendorf“ → „aus Koblenz“ / „Region Koblenz“).
Herkunftsangabe „aus Bendorf bei Koblenz“ auf den Standortseiten bleibt
laut Entscheidung vom 13.10.

## 23.10.2026 (fünfter Teil): Resend live, Bestätigungsmail an Besucher

Inhaber hat Resend-Konto angelegt, Domain pixel56.de über IONOS automatisch
verifiziert (Region Irland), Schlüssel als Secret plus `PIXEL56_CONTACT_FROM`
und `PIXEL56_CONTACT_TO` (info@pixel56.de) in Netlify gesetzt, Deploy
ausgelöst, Fragebogen Webdesign getestet: Mail mit Betreff, Antworten und
Hinweis „kleines Budget“ angekommen. Frage des Inhabers: Was bekommt der
Kunde? Bisher nichts. Entscheidung: automatische Bestätigung, damit der
Kunde selbst einen Termin wählt und der Anruf nicht kalt ist; Preis und
Angebot bleiben dem Gespräch vorbehalten. Umsetzung: `lib/anfrage-mail.ts`
baut die Mail (Vorname, Thema, bis zu drei Reaktionssätze aus den
Fragebogen-Optionen, Calendly, Rückruf-Satz je nach Telefonnummer,
Antworten, Signatur), Route sendet sie nach der internen Mail mit
`reply_to` auf das Pixel56-Postfach; Fehler dort blockieren nichts.
Danke-Seite und Datenschutz angepasst.

## 23.10.2026 (sechster Teil): Bestätigungsmail vereinfacht, Telefon Pflicht

Rückmeldung des Inhabers zur ersten Fassung: Die Reaktionssätze aus dem
Fragebogen ergeben in der Mail keinen Sinn, der Weg soll der Anruf sein,
WhatsApp für Eilige, und ohne Telefonnummer kann er nicht anrufen. Umgesetzt:
Telefon Pflichtfeld (Browser und Server, mindestens sechs Ziffern), Mail auf
vier Sätze plus Angaben reduziert, Betreff „Deine Anfrage bei Pixel56 ist
angekommen“, Danke-Seite, Leisten-Text und neun Fragebogen-Einleitungen
versprechen jetzt den Anruf in den nächsten Werktagen statt „Einschätzung
innerhalb eines Werktags“. Datenschutz: Telefonnummer nicht mehr optional.
Du-Form in der Mail beibehalten, weil die ganze Seite duzt.

## 23.10.2026 (siebter Teil): Livegang auf www.pixel56.de

Inhaber hat die Domain selbst umgezogen, Schritt für Schritt begleitet:
Netlify Domain management (pixel56.de + www), IONOS-DNS: A-Eintrag `@` von
198.202.211.1 auf 75.2.60.5, CNAME `www` von cdn.webflow.com auf
pixel56-neue-seite.netlify.app. IONOS hat dabei den „Third Party Service“
(Webflow + MailerLite) deaktiviert; die drei MailerLite-Einträge (SPF
`v=spf1 a mx include:_spf.mlsend.com ~all`, CNAME litesrv._domainkey,
TXT mailerlite-domain-verification) wurden vorher gesichert und neu
angelegt. Alte Zeilen `_webflow` und `cloudflare-verify` bleiben, stören
nicht. Zertifikat nach etwa 20 Minuten ausgestellt, www als primäre Domain
gesetzt, `NEXT_PUBLIC_INDEXABLE=true` in Netlify, Deploy, robots.txt und
Sitemap vom Inhaber im Browser bestätigt. Nächster Schritt: Sitemap in der
Search Console einreichen, zwei Wochen beobachten, dann Webflow kündigen.

## 23.10.2026 (achter Teil): Handynummer, Wegweiser auf der Startseite

Inhaber fragte nach meiner Einschätzung der Seite. Benannt: belegt, technisch
sauber, Fragebögen stark; Schwächen: zu viel Text vor dem Fragebogen, zu
wenig Fotos (kann nur er liefern), Startseite sagt nicht in drei Sekunden,
welche Tür die richtige ist. Auf „verbessern?“ den dritten Punkt umgesetzt:
Abschnitt 01 der Startseite ist ein Wegweiser mit sechs Situationskarten
(`wegweiser` in `app/page.tsx`, Stile `.wegweiser*` in `globals.css`), jede
Karte verlinkt auf `…#anfrage` der passenden Leistung, die letzte dunkle
Karte auf den Kontakt-Fragebogen. Desktop 3 Spalten, Tablet 2, Handy 1.
Außerdem Festnetznummer überall durch die Handynummer ersetzt (Vorwahl
verriet Bendorf). Textkürzung auf den Leistungsseiten bewusst verschoben,
bis echte Nutzungsdaten zeigen, wo Besucher abspringen.

## 23.10.2026 (neunter Teil, lokal, noch nicht gepusht): Bildpaket ohne Fotos

Inhaber: keine Arbeitsfotos möglich (kein Büro, allein am PC), KI-Bilder
vorgeschlagen, abgelehnt wegen Kennzeichnungspflicht und Wirkung; Stock aus
dem Internet wegen Lizenz abgelehnt. Stattdessen eigene Schaubilder
(`components/Schemata.tsx`): Google Ads Abschnitt 05 zeigt die Anatomie
einer Suchanzeige mit fünf Marken (ersetzt den sichtbaren PlannedMedia-
Platzhalter), SEO Abschnitt 03 die drei Plätze einer lokalen Suche
(Anzeige, Kartenansicht, organisch). Beide als Schema gekennzeichnet,
Betriebe erfunden. Karriere: Kicker „Bendorf bei Koblenz“ → „Region
Koblenz“ (Regelverstoß), Koblenz-Foto im Abschnitt 02. Projekte-Übersicht
sortiert jetzt nach Galerie und Stimme, die vier Ein-Bild-Projekte stehen
hinten. Webflow-Assetbibliothek (463 Dateien) und Portfolio-CMS geprüft:
für MDU, CASS, Cavar, Dema gibt es dort keine weiteren Bilder; Downloads
aus der Sandbox ohnehin gesperrt (Status 000). Offen: Platzhalter „Ein
KI-Workflow aus der Praxis“ auf der KI-Seite, Screenshots der vier Projekte
vom Inhaber, Handyfoto am Schreibtisch. Push erst nach Freigabe (Credits).

## 24.10.2026 (lokal, noch nicht gepusht): Galerien aus Screenshots, Dachdecker anonymisiert

Inhaber lieferte Screenshots: Dachdecker (Startseite, Über-uns-Mockup), Cavar
Home (ganze Shop-Startseite), CASS (Startseite, Über uns). Wunsch: den
Dachdecker **nicht namentlich nennen**. Umgesetzt: Slug `mdu-bedachungen` →
`dachdecker-region-koblenz` (308-Weiterleitung in `next.config.ts`), Kunde
„Dachdeckerbetrieb aus der Region Koblenz“, Name aus Texten, Referenzlisten
(Über uns, Webdesign, Landingpages) und `site.ts` entfernt, altes Hero-Bild
mit Logo gelöscht, neue Ausschnitte ohne Logo (Leistungsraster als Hero,
Startseite und Projektfotos als Galerie), `galerieHinweis` erklärt die
Anonymisierung. Cavar: drei Galerie-Ausschnitte (Quelle nur 599 px breit,
daher weich). CASS: zwei Galeriebilder in voller Breite. Dema bleibt beim
Logo (Inhaber: „Mockup ist da“). Build 746 Seiten, `seo:check:strict`
sauber, Weiterleitung geprüft. Offen: KI-Seite Platzhalter, Foto am
Schreibtisch. Push erst nach Freigabe.

## 24.10.2026 (lokal): Zwei Print-Projekte aus Mockups des Inhabers

Neu in `lib/projekte.ts`: `bne-ag-broschuere` (Akquise-Broschüre für ein
Schweizer Unternehmen, Cover als Hero, aufgeklappte Ansicht als Galerie,
Jahr unbekannt → „Printprojekt“) und `benjamin-hassan` (Sponsoren-/
Turnierbroschüre eines Profi-Tennisspielers, 2022 laut Broschüre). Texte
beschreiben nur die Gestaltungsaufgabe; die Aussagen aus der BNE-Broschüre
(Kapitalanlage, Preis, Steuer) werden bewusst nicht wiederholt. Beide in
der Kundenliste (`site.ts`). CASS-Mockup war identisch mit dem vorhandenen
Bild. Schachbild für „Strategie“ kam als Chat-Bild mitten im Arbeitsschritt
an und liegt nicht als Datei vor; Inhaber soll es erneut schicken. Geplante
Stelle: Über uns, Abschnitt 06 (dunkel) als Figur über den vier Schritten.
Build 748 Seiten, SEO-Check sauber.

## 24.10.2026 (lokal): Teykto-Mockup auf der Startseite, Stark ins Neue erweitert

Inhaber schickte Teykto-Mockups (Handy, Laptop) und ein Café-Laptop-Mockup
der Starkmacher-Landingpage (Stark ins Neue, Margarete Wolf). Teykto-Laptop
ersetzt auf der Startseite das Beispielbild in „Was wir jede Woche hören“
(`ki-projekt-teykto-laptop.webp`); die KI-Seite behält den echten
Bestellseiten-Screenshot, weil er das Produkt zeigt. Stark ins Neue bekommt
den Café-Ausschnitt als drittes Galeriebild. Handy-Mockup von Teykto nicht
verwendet (kein freier Platz, Doppelung).

## 24.10.2026 (lokal): Drei Pexels-Fotos, KI-Platzhalter ersetzt, BNE-Jahr

Inhaber lieferte drei Pexels-Bilder (frei nutzbar, Büro-Laptop von
cottonbro): Schach → Über uns Abschnitt 06 „So läuft die Zusammenarbeit“
(Bildunterschrift „Erst der Plan, dann der Zug: Strategie vor Umsetzung“),
Glühbirne → Dienstleistung über dem Leistungs-Finder, Büro-Laptop bei
Nacht → KI-Seite Abschnitt 02, ersetzt den letzten sichtbaren
PlannedMedia-Platzhalter („Ein KI-Workflow aus der Praxis“), Unterschrift
„Routine läuft weiter, wenn niemand mehr am Schreibtisch sitzt“. Alle drei
als „Symbolbild“ gekennzeichnet, Dateien `foto-*.webp`, 21:9-Karte
(`.foto-breit`). BNE-Broschüre: Jahr 2026 laut Inhaber. Kein PlannedMedia
mehr auf der Seite.

## 24.10.2026 (lokal): 65 Standortseiten mit eigenen Texten

Der Inhaber hatte den Verdacht, die Standortseiten seien bis auf den
Stadtnamen gleich. Messung bestätigte das: `/locations/andernach-seo` und
`/locations/neuwied-seo` teilten 54 von 71 Sätzen (76 %), die Stadtseiten
61 von 79 (77 %). Vorgabe des Inhabers: Aufbau darf gleich bleiben, Texte
höchstens 10 % identisch, Projekte passend einfügen, Schmerz und Lösung je
Stadt erzählen, Ziel ist Sichtbarkeit in jeder Stadt.

Umsetzung: neues Datenmodell `lib/standort-texte/typen.ts`, eine Datei je
Stadt (`koblenz.ts`, `neuwied.ts`, `andernach.ts`, `vallendar.ts`,
`bendorf.ts`, `hoehr-grenzhausen.ts`, `ransbach-baumbach.ts`,
`montabaur.ts`, `lahnstein.ts`, `muelheim-kaerlich.ts`, `weissenthurm.ts`,
`mayen.ts`, `limburg.ts`) mit je fünf Seiten. Jede Seite hat eigenen
Titel, Meta, Hero, Abschnitt 01 (Stadt, Wirtschaft, Einzugsgebiet mit vier
Fakten), 02 (Schmerz und vier Lösungs-Punkte), 03 (vier konkrete Karten),
04 (drei passende Projekte mit Begründung), 05 (Querverlinkung), 06 (zwei
Kundenstimmen aus `verifiedProjectVoices`, je Seite anders), 07 (vier
FAQ). `components/StandortSeite.tsx` rendert das im Layout der
Leistungsseiten; `app/standorte/[slug]/page.tsx` nimmt Titel und Meta aus
den Texten. Die 226 noindex-Städte laufen weiter über `LocationPage.tsx`.

Qualitätssicherung: Prüfskript (Scratchpad `pruefe-texte.cjs`) zählt
Satz-Dubletten über alle 65 Seiten, prüft Titel ≤ 50 und Meta ≤ 155
Zeichen, Projekt-Slugs, Stimmen-Schlüssel und Bendorf-Nennungen. Nach dem
ersten Durchgang gab es 169 mehrfach genutzte Sätze (Durchschnitt 19 %
geteilt je Seite); über eine Variantentabelle (330 Ersetzungen) sind es
jetzt 0 geteilte Sätze. Inhaltsregeln: keine Zahlen, keine Versprechen,
Kundennamen nur dort, wo der Ortsbezug belegt ist (CurlyAnn Koblenz, Van
den Berg Andernach-Stellen, Lernforum Hessen), sonst „passende Projekte“.
Stadtfakten beschränkt auf Bekanntes (Geysir, WHU, Kannenbäckerland, ICE
Montabaur, Burg Lahneck, Raiffeisenbrücke, Basalt in Mayen, Limburger
Dom, Stadtteile, Autobahnen). Sichtbar steht „Region Koblenz“ statt
Bendorf. Nicht gepusht (Push-Sperre), wartet auf „push“ des Inhabers.

## 24.10.2026 (lokal): Doppeltexte auf Projekt- und Blogseiten reduziert

Auf Wunsch des Inhabers wurden nach den Standortseiten auch alle 86
übrigen Sitemap-Seiten Satz für Satz verglichen (Scratchpad
`sim-rest.mjs`, Inhalt ohne Menü und Fuß). Leistungsseiten, Startseite,
Über uns, Kontakt lagen bei 1 bis 19 % geteilten Sätzen, in Ordnung.
Problem waren die 17 Projektseiten mit 57 bis 76 %: gleicher
Vier-Schritte-Ablauf, gleiche drei FAQ, gleiche Teaser in den
Projektkarten, gleiche zwei Absätze bei der Kundenstimme.

Umsetzung: `lib/projekt-fragen.ts` mit drei eigenen Fragen je Projekt
(ohne Zahlen, aus Ausgangslage und Umsetzung abgeleitet), Ablauf-Block von
der Detailseite entfernt (steht auf `/kundenprojekte` und den
Leistungsseiten), Projektkarten zeigen Branche statt Teaser,
Kundenstimme mit einem Satz („Wörtlich so veröffentlicht von …“).
Ergebnis: Projektseiten 10 bis 30 %. Blog-Themenseiten bekamen je einen
eigenen Einstieg (`intro` in `lib/blog.ts`), Blogartikel zeigen nur noch
die zum Thema passende Checkliste mit themenbezogenem Satz. Blogartikel
liegen bei 7 bis 50 % (Median 28 %), der Rest ist Autorenbox,
Weiterlesen-Teaser und Kontaktleiste. Themenseiten bleiben bei rund 60 %,
weil sie Listen aus Artikel-Teasern sind.

Auffällig für den Inhaber: sechs kurze Artikel (300 bis 450 Wörter) haben
jeweils einen längeren Zwilling zum selben Thema (Google-Rezensionen,
langsame Website, SEO-Dauer, Meta-Ads-Budget). Empfehlung: kurze Fassung
auf die lange weiterleiten oder zusammenführen. Entscheidung offen.

## 24.10.2026 (lokal): Abschluss-Check vor dem Push

Auf Wunsch des Inhabers vor dem Push ein vollständiger Prüflauf über den
Build: `npm run qa:crawl` (153 Seiten, 0 kaputte Links, 0 Titel über 60,
0 Beschreibungen über 160, überall genau eine H1, alle Bilder mit Alt,
alle Canonicals), `seo:check:strict` grün, 70 Bilder per HEAD geprüft,
Playwright auf 18 Seiten bei 390 und 1440 px (kein Überlauf, keine
Konsolenfehler, keine Fehlanfragen), Inhaltsregeln über alle 151
Sitemap-Seiten (Sie-Form, KI-Namen, MDU, Straße, „Powered by“, JSON-LD,
OG-Tags, doppelte Titel und Beschreibungen).

Gefunden und behoben: zwei doppelte Seitentitel im Blog, weil die
automatische Kürzung am Doppelpunkt „SEO für Handwerker“ und „Warum eine
langsame Website Kunden kostet“ zweimal erzeugte (jetzt eigene Suchtitel
über `seoTitelUeberschreibung` in `app/blog/[slug]/page.tsx`); „Aus Bendorf
bei Koblenz“ im Webdesign-Block der Blogseiten, in zwei Artikeln und in
den Vorlagen der 226 noindex-Städte (`LocationPage.tsx`,
`standort-inhalte.ts`) durch „Region Koblenz“ und Fahrzeit ersetzt;
Projektseite DEMA ohne eigenes Bild bekommt das Standard-OG-Bild.
Bleibt bewusst: Preise im Budget-Planer (Meta Ads, belegte Richtwerte)
und 3,90 € auf der Produktseite des Tagesplaners; „Bendorf“ als
Städtename in Nachbarschafts-Links und auf `/standorte` (Standortkarte).

## 26.10.2026 (lokal): Cloudflare-Test als kostenlose Alternative zu Netlify

Anlass: Netlify-Free-Guthaben aufgebraucht, Inhaber bucht vorerst
Personal (monatlich kündbar) und will prüfen, ob Cloudflare kostenlos
reicht. Test in einer Kopie im Scratchpad (`cf-test`), am Repo nichts
geändert. Adapter `@opennextjs/cloudflare` 1.20.13, `wrangler` 4.152.0,
Konfiguration mit R2-Cache (Vorlage des Adapters).

Ergebnis: Build läuft durch, `wrangler deploy --dry-run` meldet
3.040 KiB gzip für den Server-Teil (Free-Grenze laut Doku 3 MB, laut
Bericht vom Oktober 2026 inzwischen 64 MB unkomprimiert, nicht
offiziell bestätigt). Lokal in der Cloudflare-Laufzeit geprüft: alle
Seitentypen 200, neue Standorttexte da, Weiterleitungen 308, 404-Seite,
Sitemap, robots, Suchindex, next/image, Vorschaubilder (nach
`populateCache`), Anfrage-API inklusive Telefon-Pflicht. Website-Check
nutzt `node:dns`, das in der Sandbox ohne Netz nicht testbar ist.

Für einen Umzug nötig: Cloudflare-Konto des Inhabers, Domain zu
Cloudflare (Nameserver bei IONOS umstellen, alle DNS-Einträge inkl.
Mail, MailerLite und Resend vorher übernehmen), R2-Bucket anlegen,
Variablen (Resend, Places) in Cloudflare setzen, `open-next.config.ts`
und `wrangler.jsonc` ins Repo, Build-Befehl `opennextjs-cloudflare
deploy`. Puffer schaffen: `legacy-locations.json` liegt zweimal im
Bündel (rund 140 KiB gzip), schlanke Fassung ohne `body` würde reichen.

## 26.10.2026 (lokal): Aufblitzen beim Laden, Schrift ins Stylesheet eingebettet

Inhaber: Beim Aufruf von pixel56.de erscheint für einen Augenblick „eine
kaputte Seite“, dann die richtige. Lokal mit gedrosselter Verbindung
nachgestellt: Die Seite zeichnet beim ersten Besuch in der Ersatzschrift
(`font-display: swap` von `next/font/local`), dann kommt Figtree nach, und
die Hero-Überschrift springt am Desktop von 454 auf 389 px Höhe, weil sie
anders umbricht. Das passt zum beschriebenen Aufblitzen; eine Ferndiagnose
der Live-Seite ist aus der Sandbox nicht möglich.

Lösung: Figtree (20 KB woff2) als Base64 in `app/schrift.css`, vor
`globals.css` eingebunden, `next/font/local` und die Klasse am `<html>`
entfernt, `--font-figtree` in `:root` gesetzt. Damit ist die Schrift beim
ersten Zeichnen da, kein Schriftwechsel, kein Sprung, eine Anfrage weniger.
Kosten: rund 20 KB mehr im ersten Stylesheet (gzip). Geprüft: keine
woff2-Anfrage mehr, Überschrift mit und ohne gedrosselter Schrift gleich
hoch, Build 748 Seiten, Hintergrund dunkel ab dem ersten Frame.
Nicht gepusht, wartet auf „push“ des Inhabers.

## 14.12.2026: Neues Projekt Main-Sprache

- Fallstudie `main-sprache` (Bildung & Sprache, 2026, Tags Webdesign, Logo,
  Landingpage, Domain & Hosting, Link main-sprache.de), Inhalte nur aus der
  Live-Seite und den Angaben des Inhabers. Bilder per Playwright von der
  Live-Seite, mit Pillow zu WebP (je 1600 × 1000, 54 bis 98 KB). Projektfragen,
  Kundenlaufband, Referenzkarte Landingpages. Build 760 Seiten, `tsc` ohne
  Fehler, `seo:check:strict` ohne Befund, Projektseite und Übersicht ohne
  Skriptfehler. `CLAUDE.md` auf 18 Fallstudien und 15 Städte aktualisiert.

## 14.12.2026 (lokal): Blog-Woche 6, Bewertungen

- Neu: `auf-google-bewertungen-antworten` (Kategorie Lokal, Art Anleitung).
  Inhalt: warum antworten (Leser, Google-Empfehlung, lokales Ranking),
  Aufbau in drei Bausteinen, Vorlagen 1 bis 3 für Lob, 4 bis 6 für Kritik,
  7 und 8 für unfaire oder fremde Bewertungen, keine privaten Daten,
  Schweigepflicht bei Praxen und Kanzleien, keine Gegenleistung für
  Änderungen, Wochenroutine, KI-Entwurf mit Freigabe. Grafik
  `bewertung-antwort`, Titelbild `foto-abend-laptop.webp` als Stockfoto.
- Alt neu und zusammengelegt: `mehr-google-rezensionen-handwerksbetrieb`
  (Webflow-Slug) mit `mehr-google-rezensionen` (`lib/blog.ts`, Export 7.12.:
  180 Impressionen auf 53). Inhalt: warum zu wenige, richtiger Moment,
  direkter Link und QR-Code, alle fragen statt aussieben, Erlaubt/Verboten
  nach Google-Hilfe, Gewohnheit im Ablauf, Automatisierung mit Freigabe.
  Grafik `bewertung-weg` (Sterne lagen zuerst übereinander oben links, weil
  die Einblend-Animation das SVG-`transform` überschrieb; Position auf ein
  `<g>` verlegt). Titelbild `gm-dachdecker-bewertung.webp`.
- Build 759 Seiten, `blog:check` beide 10/10, `seo:check:strict` ohne
  Befund, Weiterleitung lokal 308, Playwright Desktop und Handy ohne Fehler.

## 7.12.2026 (lokal): Blog-Woche 5, zwei Artikel, ein Zwilling weniger

- Neu: `landingpage-oder-website` (Kategorie Website, Art Strategie). Titel
  „Landingpage oder Website: Wann lohnt sich was?“. Inhalt: Unterschied
  (viele Wege gegen ein Ziel), wann Website, wann Landingpage, warum Anzeigen
  nicht auf die Startseite gehören (Qualitätsfaktor bei Google Ads), Beispiel
  Stark ins Neue (Landingpage zur Kursanmeldung, 2025) und die eigenen
  Freebie-Seiten, fünf Entscheidungsfragen, FAQ. Grafik `landingpage-website`
  (Baum gegen Strecke), Foto `projekt-stark-ins-neue.webp` (Bildtext zuerst
  „Website und Landingpage nebeneinander“, das Foto zeigt aber nur die
  Landingpage, korrigiert).
- Alt neu und zusammengelegt: `meta-ads-budget-handwerksbetrieb` (Webflow-
  Slug, Export 30.11.: 18 Impressionen auf 11,5) mit
  `meta-ads-budget-realistisch` (aus `lib/blog.ts`, 99 Impressionen auf 36).
  Behalten wurde der Webflow-Slug, weil er im Bestandsinventar steht;
  Weiterleitung `realistisch` → `handwerksbetrieb` in `next.config.ts`, Test
  lokal: 308 auf die neue Adresse. Rohfassung nannte Pauschalbudgets ohne
  Beleg, neu: Auktion statt Pauschale, Lernphase (Meta: rund 50 Ergebnisse in
  sieben Tagen, „eingeschränkt lernend“, wesentliche Änderungen starten das
  Lernen neu), Faustformel ohne Beträge, drei Stellschrauben, Stop-and-go,
  Motiv/Zielseite/Messung/Antwortzeit, Werbebudget und Betreuung getrennt
  (keine Prozente vom Werbebudget, wie auf der Meta-Ads-Seite). Grafik
  `budget-lernphase`, Titelbild `content-creative-recruiting.webp`.
- Build 759 Seiten, `blog:check` beide 10/10 (erster Lauf Landingpage 9/10
  wegen Satzanfängen mit „Sie“), Meta-Ads-Artikel weiter 10/10,
  `seo:check:strict` ohne Befund, Playwright Desktop und Handy ohne Fehler.

## 30.11.2026 (lokal): Titelbilder, Farbrahmen und Marken für den Blog

- Anlass: Sprachnachricht des Inhabers nach dem Push der Blog-Woche 4. Die
  Artikel wirkten ohne Titelbild, neue Artikel waren nicht erkennbar, er
  wünschte Bilder (generiert oder über Canva, mit Logo), farbige Rahmen je
  Art (grün hilfreich, gelb Idee, blau Technik), „Neu“ und „beliebtester
  Blog“. Befund: Cover waren Farbverlauf plus Themenzeichnung je Kategorie,
  innerhalb einer Kategorie identisch.
- Umsetzung ohne KI-Bilder: `lib/blog-typen.ts` um `art`, `hinweis`,
  `titelbild` erweitert; `lib/blog-cover.ts` mit Arten (Label, Farbe),
  Standard-Art und Standardfoto je Kategorie, `istNeu` (21 Tage),
  `titelbildVon` (eigenes Bild → erstes Artikelbild → Kategorie-Foto);
  `components/BlogCover.tsx` (Foto, Farbrahmen über `--art`, Art-Marke mit
  Symbol unten links, „Neu“/„Meistgelesen“/„Tipp der Redaktion“ oben rechts,
  Logo unten rechts, Verlaufsschatten) plus `CoverLegende`. Stile in
  `globals.css` (`.blog-cover` Rahmen, `.bc-*`, `.blog-legende`); die alte
  Kategorie-Pille `::before` nur noch bei `data-tag`. Eingebaut auf `/blog`
  (Aufmacher, neueste, Archiv, Legende), Themenseiten, Startseite,
  Artikelkopf und „Weitere Artikel“.
- Zuordnung der neuen Artikel: KI-Übersichten ki + Tipp der Redaktion,
  Bewerberkampagne werbung, SEO-Dauer strategie, Karriereseite technik,
  5 Hebel anleitung, Google/Meta werbung (Titelbild Glühbirne, damit nicht
  dasselbe Motiv wie der Meta-Artikel daneben), KI für Selbstständige ki +
  meistgelesen, Relaunch technik, Meta Ads werbung + meistgelesen.
  „Meistgelesen“ nach Export vom 23.11. (meiste Blog-Klicks).
- Build 759 Seiten, `tsc` ohne Fehler, `seo:check:strict` ohne Befund,
  `blog:check` unverändert 10/10, Playwright Desktop/Handy ohne Skriptfehler.

## 30.11.2026 (lokal): Blog-Woche 4, zwei Artikel

- Neu: `website-relaunch-ohne-rankingverlust` (Kategorie Website). Titel
  „Relaunch ohne Rankingverlust: Was muss auf die Checkliste?“. Inhalt: vier
  Ursachen für Verluste, Inventar vor dem Bau (Search Console, Sitemap,
  Crawl), Weiterleitungen einzeln und mindestens ein Jahr (Google), was am
  Inhalt bleiben muss, interne Verlinkung, Technik am Umzugstag, Kontrolle
  danach, kompakte Checkliste. Beispiel: eigener Relaunch im Oktober 2026
  (365 Bestandsadressen, 291 Standortseiten unverändert, Prüfskript vor jedem
  Push). Grafik `relaunch-weiterleitung` (drei Weiterleitungen mit Laufpunkt,
  eine Adresse ohne Ziel als 404). Bild `ki-projekt-pixel56-website.webp`;
  dabei aufgefallen, dass das Bild den Website-Check zeigt und nicht die
  Standortkarte, Alt-Text hier und auf der KI-Seite korrigiert.
- Alt neu geschrieben: `meta-ads-mehr-kunden-fur-handwerker-kmu` (Slug
  bleibt; Export 23.11.: 1.032 Impressionen, Position 22, „meta ads
  handwerk“ Position 3,95). Rohfassung von Mai 2025 hatte erfundene Zahlen
  („über 60 % der Deutschen suchen auf Facebook nach Dienstleistungen“),
  Düsseldorfer Elektriker ohne Beleg, „Kundenflut“-Ton. Neu: warum die
  erste Kampagne scheitert, passende Angebote, Motiv aus dem Betrieb,
  Zielseite, Budget und Lernphase (Meta-Richtwert 50 Ergebnisse in sieben
  Tagen), Messung, Fallstudie Van den Berg ohne Zahlen, FAQ. Grafik
  `meta-ads-kreislauf` (fünf Schritte mit Rückführung; Untertitel zuerst zu
  lang, gekürzt). Bild `content-creative-abbruch.webp`, als Bewerbermotiv
  gekennzeichnet.
- Build 759 Seiten, `blog:check` beide 10/10, `seo:check:strict` ohne
  Befund, Playwright Desktop und Handy ohne Skriptfehler.

## 23.11.2026 (lokal): Blog-Woche 3, zwei Artikel, Next-Sicherheitsupdate

- Neu: `google-ads-oder-meta-ads` (Kategorie Wachstum). Kernsatz: Google
  holt Nachfrage ab, Meta weckt sie. Inhalt: Unterschied im Moment der
  Anzeige, wann Google (akut, Umkreis, Nische, Saison, hochpreisig), wann
  Meta (Bewerber, Kurse, Wunsch statt Not, Wiederansprache), fünf
  Entscheidungsfragen, was beide brauchen (Zielseite, Messung, Konstanz,
  Werbekonto gehört dem Betrieb), drei erfundene Beispielbetriebe als solche
  gekennzeichnet, Einstieg ohne Budgetverbrennen. Grafik `kanal-wahl`
  (Frage oben, zwei Zweige; Beschriftungen „ja“/„nein“ erst auf den Linien,
  dann daneben). Foto `ads-fb-beispiele.webp` (Van-den-Berg-Motiv, wie in
  Woche 1 gekennzeichnet; das 9:16-Mockup `ads-meta-beispiel.webp` war im
  Artikel zu hoch). Links: Google Ads, Meta Ads, Mitarbeitergewinnung,
  Landingpages, SEO, Webdesign, Website-Check (CTA), SEO-Checkliste.
  Quellen: Google-Ads-Hilfe (Kampagnentyp), Meta-Business-Hilfe.
- Alt neu geschrieben: `ki-agenten-fuer-selbststaendige` (Slug bleibt,
  Search Console: „ki für selbstständige“ 15,6, „ki tools für
  selbstständige“ 14, 3.760 Impressionen). Rohfassung von Mai 2025 war ein
  Tool-Tutorial im Hype-Ton mit Städteliste. Neuer Titel „KI für
  Selbstständige: Welche Aufgaben lohnen sich zuerst?“, seoTitel 45 Zeichen,
  Inhalt nach KI-Seite und KI-Agenten-Checkliste: drei Begriffe
  (Assistent, Automatisierung, Agent), acht Aufgaben, sechs „lohnt nicht“,
  Werkzeugwahl ohne Produktnamen, Vier-Wochen-Einstieg, Datenschutz (kein
  Rechtsrat), Messung. Grafik `ki-freigabe` (Eingang → KI → Freigabe, ohne
  Laufpunkt, der die Texte überdeckte). Foto `ki-projekt-kmu-webseiten.webp`
  als eigenes Projekt gekennzeichnet. Zahl: Bitkom 14.9.2026, 57 % der
  Unternehmen ab 20 Beschäftigten nutzen KI (603 Befragte), mit dem Hinweis,
  dass es für Einzelunternehmer solche Zahlen kaum gibt.
- Next 16.4.2 → 16.4.6 plus `npm audit fix` (undici über @sanity/client):
  `npm audit` meldete sieben Lücken in Next (moderat) und acht in undici
  (hoch), danach 0. Anlass: Der erste `npm run build` brach nach der
  Seitengenerierung mit `SecurityFatalError` ab („Your version of Next.js is
  affected by a known security vulnerability“); Next 16.4 prüft beim Build
  Sicherheitshinweise und lässt nur einen sofortigen zweiten Lauf durch.
  Auf Netlify wäre jeder Build ein erster Lauf. Nach dem Update baut es
  ohne Meldung.
- Build 757 Seiten, `blog:check` beide 10/10 (1.730 und 1.630 Wörter),
  `seo:check:strict` ohne Befund, Playwright Desktop 1280 und Handy 390
  ohne Skriptfehler. Chromium in der Sandbox liegt jetzt unter
  `/opt/pw-browsers/chromium-1243`, `chromium.launch()` ohne Pfad geht.

## 16.11.2026 (lokal): Blog-Woche 2, zwei Artikel

- Neu: `karriereseite-die-bewerbungen-bringt` (Kategorie Website), Gegenstück
  zur Bewerberkampagne vom 9.11. Inhalt: was oben stehen muss, Stellen-
  beschreibung, echte Kollegen statt Stockfotos, Bewerbung in zwei Minuten,
  Google for Jobs über JobPosting (Quelle: Google Search Central), typische
  Fehler. Grafik `karriereseite-aufbau` (Handy-Rahmen, Abschnitte blenden
  nacheinander ein). Links: Mitarbeitergewinnung (CTA), Webdesign,
  Website-Check, KI-Agenten-Checkliste, Bewerberkampagnen-Artikel. Ein
  Beispielname („Thomas“) als Beispiel gekennzeichnet.
- Alt neu geschrieben: `5-einfache-tipps-um-mehr-kundenanfragen-als-handwerker-zu-bekommen`
  (Slug bleibt, Search Console: „mehr anfragen bekommen handwerksbetrieb“
  5,7, rund 2.500 Impressionen, 0 Klicks, Titel abgeschnitten). Neuer Titel
  als Frage, seoTitel 45 Zeichen, fünf Hebel in Reihenfolge (Profil,
  Bewertungen, Handy, Kontakt, Antworttempo), Grafik `anfrage-hebel` (erst
  mit schrumpfenden Kästen, Beschriftung lief über, dann gleich breite
  Kästen mit schrumpfendem Balken darunter), Foto `gm-dachdecker-bewertung.webp`
  als Kundenprojekt gekennzeichnet, Quelle Google-Hilfe zum lokalen Ranking.
- Build 755 Seiten, `blog:check` beide 10/10, `seo:check:strict` ohne
  Befund, Playwright Desktop und Handy ohne Überlauf, keine Skriptfehler.

## 9.11.2026 (lokal): Blog-Woche 1, zwei Artikel

Erster Lauf des Scheduled Tasks „Pixel56 Blog-Woche“ (4:49 Uhr, in diese
Sitzung). Nach der Datenreihenfolge im Kurzbriefing:

- Alt: SEO-Dauer-Zwillinge zusammengelegt. Behalten wurde
  `seo-dauer-bis-ergebnisse` (3.306 Impressionen in der Search Console),
  neu geschrieben als `lib/artikel/seo-dauer-bis-ergebnisse.ts`: Titel als
  Frage, Googles eigene Spanne „vier Monate bis ein Jahr“ (Search Central,
  „Do you need an SEO?“) als Anker, Zeitstrahl-Grafik `seo-zeitverlauf`
  (drei Kurven: Technik, Inhalte, Vertrauen, mit Markierung „Hier geben die
  meisten auf“), Schachfoto (Stock, 1600×900), CTA SEO-Checkliste, FAQ mit
  „Wann sehe ich erste Ergebnisse durch SEO?“ (Position 5,8 laut Export),
  Links auf Website-Check, Google Ads, SEO-Betreuung, Unternehmensprofil-
  Artikel. `seo-wie-lange-dauert-es` aus `neueArtikel` in `lib/blog.ts`
  entfernt, Redirect 308 in `next.config.ts` (lokal geprüft).
- Neu: `mitarbeiter-finden-social-media` (Kategorie Meta-Ads), 1.290
  Wörter, Grafik `bewerber-weg` (vier Schritte, laufender Punkt,
  Abbruchstellen markiert), Bild `ads-recruiting-kampagne.webp`
  (Anzeigenmotiv aus dem Van-den-Berg-Projekt, als Kundenprojekt
  gekennzeichnet, Zusammenarbeit bis 2024), CTA `/mitarbeitergewinnung`,
  Links auf Google Ads, Webdesign, KI-Agenten-Checkliste. Keine Zahlen zu
  Kosten oder Bewerberquoten, bewusst: „konkrete Zahl nach dem
  Erstgespräch“. Erster Prüflauf 9/10, weil drei Sätze mit „Sie“ (Plural)
  begannen; umformuliert, dann 10/10.
- Build 753 Seiten, `seo:check:strict` ohne Befund (73 indexierbare
  Standortseiten unverändert), Playwright: beide Artikel Desktop und Handy,
  kein Überlauf, keine Skriptfehler, Grafiken animiert sichtbar.

Beitragstexte für LinkedIn, Instagram und MailerLite im Chat geliefert.
Push offen (Inhaber).

## 7.11.2026: Bonn und Mainz als indexierbare Städte mit eigenen Texten

Nachfrage des Inhabers: Haben die übrigen Städte noch gleiche Texte, und
ist das nicht schädlich? Befund: 291 alte Seiten für 84 Städte, davon 65
mit eigenen Texten (13 Regionsstädte), 226 mit altem Einheitstext (57 bis
60 Prozent identische Sätze), aber `noindex, follow` und nicht in der
Sitemap. Kein Schaden, aber auch keine Sichtbarkeit; die noch sichtbaren
Impressionen stammen aus der Zeit vor dem 23.10. und laufen aus, sobald
Google die Seiten neu besucht. Entscheidung: Schritt für Schritt nach
Search-Console-Daten, zuerst Bonn und Mainz.

Umsetzung:
- `lib/standort-texte/bonn.ts` und `mainz.ts`, je vier Seiten nach dem
  Muster von Limburg (Stadt, Bedarf, vier Karten, Referenzen, Stimmen,
  vier FAQ). Stadtfakten allgemein bekannt (Bonn: Bundesstadt, UN, vier
  Stadtbezirke, Rhein-Sieg-Kreis, Wettbewerb aus Köln; Mainz:
  Landeshauptstadt, Universität, Medien, Biotech, Rheinhessen, Wettbewerb
  aus Wiesbaden und Frankfurt). Keine Kunden aus den Städten behauptet,
  Referenzen nach Branche (Lernforum als Projekt aus dem Rhein-Main-Gebiet).
- `lib/standorte.ts`: Bonn und Mainz in `regionStaedte`, Kommentar
  angepasst. `lib/standort-texte/index.ts` registriert beide.
- Neues Skript `scripts/standort-check.mjs` (`npm run standort:check`):
  liest die TypeScript-Dateien als Text, prüft Titel ≤ 50, Meta ≤ 155,
  „..“ in Metas, und den Anteil identischer Sätze zu jeder anderen Seite.
  Erster Lauf: Metas 157 bis 163 Zeichen und 24 bis 35 Prozent identische
  Sätze zwischen Bonn und Mainz (die Mainz-Texte waren zu nah am Bonn-
  Muster), danach 10 bis 11 Prozent zwischen Bonn und Limburg. Sätze
  umformuliert, Metas gekürzt, Ergebnis: alle acht Seiten höchstens 2
  Prozent, Metas 133 bis 147.
- Build 753 Seiten, `seo:check:strict`: 73 indexierbar (15 Städte), 218
  noindex. Lokal tragen alle Seiten „noindex, nofollow“, weil
  `NEXT_PUBLIC_INDEXABLE` nur in Netlify gesetzt ist; live geprüft an
  Koblenz: kein robots-Meta, also indexierbar.

Zum Google-Ads-Wunsch des Inhabers (2.000 bis 3.000 Euro, wenn das Drei-
bis Vierfache zurückkommt): Antwort im Chat, Entscheidung offen; erst
Website-Hebel, dann Test mit kleinem Budget auf eine Leistung.

## 6.11.2026: Erster Search-Console-Export ausgewertet

Inhaber hat den Export (Leistung, Web, letzte 3 Monate, 5.8. bis 6.11.)
hochgeladen; die CSV-Dateien bleiben außerhalb des Repos (Regel 6).
Kernzahlen: 120 Klicks, 57.009 Impressionen, 141 Seiten mit Impressionen,
1.000 Suchanfragen, Position im Schnitt 32; Computer 71 Klicks bei
Position 33, Mobil 45 bei 27. Monatsverlauf flach (31/35/36 Klicks).

Was Klicks bringt: Tagesplaner-Seite 41 Klicks (Position 14,4; „tagesplaner
vorlage kostenlos pdf“ 418 Impressionen auf 7,9), Startseite 16 plus 12
über die Variante ohne www, Bonn-Stadtseite 9, Vertriebsprofi-Stelle 5.

Reichweite ohne Klicks (Hebel): `/webdesign` 7.013 Impressionen auf 56,7;
„webdesign koblenz“ 1.931 auf 33,5; „wie lange dauert seo“ 1.163 auf 27,9
und „wann wirkt seo“ 13,5, „seo dauer“ 12,2, „wann sehe ich erste
ergebnisse durch seo?“ 5,8 (Zwillinge `seo-dauer-bis-ergebnisse` 3.306
Impressionen Position 30 und `seo-wie-lange-dauert-es`); „mehr anfragen
bekommen handwerksbetrieb“ 5,7 und „mehr anfragen“ 7,8 auf den alten
Artikel „5 einfache Tipps“ (2.498 Impressionen, 0 Klicks); „ki für
selbstständige“ 15,6, „ki tools für selbstständige“ 14 auf die Rohfassung
`ki-agenten-fuer-selbststaendige` (3.763 Impressionen, 5 Klicks);
„facebook werbung für handwerker“ 15,5; „markenaufbau handwerk“ 10,9;
„seo checkliste für kleine unternehmen“ 16,2; kurios „grok seo“ 12,8.

Alte Stadtseiten `/locations/*` liefern 200 mit `noindex, follow` und
eigenem Canonical, bekommen aber noch viel Sichtbarkeit: Bonn 6.253
Impressionen („webdesign bonn“ 1.021 auf 20,4, „webagentur bonn“, „google
ads agentur bonn“), Mainz Google-Ads-Begriffe auf 10 bis 13 (adwords
agentur mainz 326 Impressionen), Karlsruhe, Mönchengladbach, Dortmund,
Graz. Mit dem noindex fällt das weg. Vorschlag an den Inhaber: Bonn und
Mainz als indexierbare Städte mit eigenem Text nach dem Muster der 13
Regionstädte, wenn er dort Kunden will.

Mehrere Titel erscheinen im Suchergebnis abgeschnitten („SEO: Wie lange
dauert es wirklich bis zu… | Pixel56“), weil der seoTitel fehlt und der
Titel bei 50 Zeichen gekürzt wird. Blog-Reihenfolge im Kurzbriefing nach
diesen Daten umgestellt: zuerst die alten Stücke mit Reichweite.

## 4.11.2026 (lokal): Sicherheitsnetz gegen Seite ohne Stylesheet nach einem Build

Inhaber-Screenshot vom Handy: Seite ohne jedes Design. Live geprüft: beide
CSS-Dateien 200, Startseite und Artikel in Playwright sauber. Ursache ist
das Build-Fenster: eine bereits geladene oder zwischengespeicherte Seite
verweist nach dem Deploy auf CSS-Dateinamen, die es nicht mehr gibt (Next
vergibt pro Build neue Hashes, Netlify räumt alte Dateien weg). Kopfzeilen
live: HTML `max-age=0, must-revalidate`, CSS `max-age=31536000, immutable`.

Gegenmittel in `app/layout.tsx`: Inline-Skript nach `load`, Prüfung über
`getComputedStyle(document.body).fontFamily` auf „Figtree“. Erste Fassung
prüfte `document.styleSheets` auf `/_next/static/`-Einträge, das greift
nicht: Chrome legt auch für eine 404-Antwort ein Sheet mit 0 Regeln an.
Zweite Fassung mit Schriftprüfung getestet (Playwright, CSS per Route auf
404 gesetzt): normal 1 Ladevorgang, ohne Stil genau 2, Merker `p56-stil`
verhindert Schleifen und wird bei Erfolg gelöscht.

## 3.11.2026 (lokal): Blog-Woche eingerichtet, Artikel mit Bildern, Grafiken, FAQ und Prüfskript

Auftrag des Inhabers: zwei Blogartikel pro Woche für Reichweite und
Anfragen, feste Wochentermine, Bilder und Grafiken statt nur Text, vor
jeder Veröffentlichung prüfen, ob der Artikel 10/10 ist (SEO, CTA, Links auf
Leistungen und E-Books). Umgesetzt:

- Blocktypen `bild` (Foto mit Alt, Unterschrift, Quelle), `grafik`
  (benannte SVG-Komponente), `faq` (Klappliste plus FAQPage-Schema) und
  `cta` (Zwischenruf mit Knopf) in `lib/blog-typen.ts`; Feld `quellen`.
  Darstellung in `app/blog/[slug]/page.tsx`, erstes Bild als `image` im
  BlogPosting-Schema, Quellenliste unter dem Text.
- `components/BlogGrafik.tsx`: zwei animierte Grafiken (`ki-antwort`: drei
  Quellen fließen in eine Antwort, Punkte laufen per animateMotion;
  `klick-verlauf`: Wissensfrage vs. lokale Frage, fließende Pfeile). CSS am
  Ende von `globals.css`, Animation aus bei `prefers-reduced-motion`.
- `scripts/blog-check.mjs` (`npm run blog:check [slug]`): zehn Prüfungen
  auf dem gebauten HTML, Score je Artikel, Exit 2 bei genanntem Slug unter
  10. Ergebnis für den Bestand: 36 Artikel, Schnitt 4,9/10.
- Muster-Artikel `lib/artikel/ki-uebersichten-weniger-klicks-mehr-kunden.ts`
  (SEO, 1.400 Wörter, Foto, zwei Grafiken, Zwischen-CTA zum E-Book
  KI-Suche, vier FAQ, fünf Quellen, Links auf SEO, Website-Check,
  Webdesign). Erst 9/10 (Titel 62 Zeichen), seoTitel gekürzt, dann 10/10.
  Playwright: Desktop und Handy, kein Überlauf, keine Skriptfehler.
- Scheduled Task „Pixel56 Blog-Woche“ (montags 4:49 Uhr Berlin, feuert in
  diese Sitzung) mit vollständiger Anleitung im Prompt; Abschnitt
  „Blog-Woche“ im Kurzbriefing mit Themenliste und Regeln.

Offen: Der Inhaber liefert die Fragen, die er am Telefon hört. Push der
Blog-Technik und des ersten Artikels auf Freigabe.

## 3.11.2026 (lokal): Bot-Schutz für Download-Formulare und Fragebogen

Anlass: Screenshot des Inhabers, eine Mail von einem Fremden an
info@pixel56.de („Someone is trying to steal my identity and scam you“),
darunter die MailerLite-Bestätigungsmail an seine Gmail-Adresse. Jemand
hatte die Adresse in ein Freebie-Formular eingetragen. Double-Opt-in ist
aktiv, die Person war also nie angemeldet und hat keine PDF bekommen.
Befund im Code: `/api/lead` ohne jeden Schutz, `/api/anfrage` nur mit
Honigfalle. Der Fragebogen schickt per Resend eine Bestätigung an die
eingetragene Adresse, war also für Spam im Namen von pixel56.de nutzbar.

Umsetzung (Inhaber: „Mach“), neue Datei `lib/formschutz.ts`, von beiden
Routen vor jeder weiteren Verarbeitung aufgerufen (`pruefeFormular`):

1. Honigfalle `website`: gefüllt → Antwort `ok`, aber nichts passiert.
2. Herkunft: Origin oder Referer muss auf www.pixel56.de, pixel56.de, die
   Netlify-Vorschau (auch Deploy-Previews `*--pixel56-neue-seite.netlify.app`)
   oder localhost zeigen, sonst 403. Browser senden bei fetch-POST immer
   Origin; curl/Bots ohne Header fallen raus.
3. Mindestzeit: Formulare senden `t` (Zeitstempel beim Aktivieren des
   Formulars im Browser, `useState(() => Date.now())`). Unter 2 s oder
   älter als 24 h → 400 „Bitte lade die Seite neu“. Erst 3 s, auf 2 s
   gesenkt: Die Uhr startet bei der Hydration, die im Test 1,4 s nach dem
   Laden lag; bei Autofill könnten 3 s echte Besucher treffen.
4. Drossel: 5 Absendungen je IP (`x-nf-client-connection-ip`) in 10 Minuten,
   im Speicher der Funktionsinstanz, danach 429. Grob, aber kostenlos.
5. Nur `/api/lead`: Vor dem Anlegen `GET /api/subscribers/{email}`; Status
   „unconfirmed“ → `ok` ohne neuen POST, also keine zweite
   Bestätigungsmail an eine Adresse, die ein Bot schon eingetragen hat.

Formulare: `FreebieForm.tsx` bekommt Honigfalle (`.form-honeypot`, wie im
Fragebogen) und `t`; `LeistungsAnfrage.tsx` nur `t`.

Tests lokal (`npm run build`, `npm run start` auf 3077): curl ohne Origin
403, fremde Origin 403, zu schnell 400, Honigfalle 200 `ok`, sechste
Absendung 429, Fragebogen ohne Origin 403 und zu schnell 400. Playwright:
Formular sofort abgeschickt → „Bitte lade die Seite neu“; nach 4 s →
kommt bis zur MailerLite-Stufe (lokal 503, weil kein Schlüssel).
Honigfalle liegt bei x = -9300 px, unsichtbar. Keine Skriptfehler.

Hinweise: `pkill -f "next start"` killt die eigene Shell (Code 144),
Server besser als Hintergrund-Aufgabe starten und per TaskStop beenden.
Nicht gemacht: Cloudflare Turnstile (Stufe 3), braucht Schlüssel vom
Inhaber; nur wenn Spam trotz Stufe 1 und 2 weitergeht.

## 3.11.2026 (lokal): Vorschaubilder der KI-Freebies freigestellt

Die Vorschauen der KI-Agenten-Checkliste und des Leitfadens KI-Suche hatten
einen grauen Kasten hinter dem Mockup, die SEO-Vorschau war transparent.
Beide neu aus `freebies/<name>-titel.png` erzeugt, gleicher Stil wie SEO.
Inhaber hatte „Ok“ auf das Angebot gesagt. Rezept (PIL), damit es beim
nächsten Freebie nicht wieder ad hoc entsteht:

```python
cover = Image.open(titel_png).convert("RGBA")            # auf 660 px Höhe skalieren
mask: rounded_rectangle(16)  -> cover.putalpha(mask)       # Ecken
Schatten: rounded_rectangle 18 px tiefer, alpha 110, GaussianBlur(26)
Karte rotate(-4, expand=True), zentriert in 1200×800 transparent
save WEBP quality 88
```

Dateien: `public/bilder/freebie-ki-ebook.webp`, `freebie-ki-suche.webp`
(jetzt 1200×800 RGBA statt 1200×801 RGB). Vergleichsbild geprüft.

## 2.11.2026 (lokal): E-Book KI-Suche überall verlinkt

Frage des Inhabers: Steht die Freebie-Seite auch im Fuß? Befund: Die Seite
`/ressourcen/ki-suche` war nur von der Startseite, der Sitemap und den
anderen Freebie-Seiten („Weitere Ressourcen“) verlinkt. Ergänzt:

- `lib/site.ts`: Fuß-Navigation „Leitfaden KI-Suche“ (Pfad direkt
  `/ressourcen/ki-suche`, weil `resourceRoutes` nur die drei Kurz-URLs
  der alten Freebies kennt; eine Kurz-URL wie `/leitfaden-ki-suche` wäre
  ein eigener Schritt mit Weiterleitung).
- `app/category/digitale-produkte/page.tsx`: Bild `freebie-ki-suche.webp`
  in der Bilder-Zuordnung (Karte war schon da, aber ohne Bild).
- `app/blog/page.tsx`, `app/dienstleistung/page.tsx`: In der Dreierreihe
  ersetzt der Leitfaden den Tagesplaner (Raster hat drei Spalten; der
  Tagesplaner bleibt im Fuß und auf der Produktübersicht).
- `app/leistungen/seo/page.tsx`: zweite Karte neben der SEO-Checkliste,
  Raster auf zwei Spalten à 360 px.

Geprüft: `tsc` ohne Fehler, Build 751 Seiten, `npm run start` auf Port
3077, Playwright-Screenshots von Fuß, Produktübersicht, Blog-Reihe und
SEO-Karten, keine Skriptfehler. Hinweis: Die Vorschaubilder von KI-Agenten
und KI-Suche haben einen grauen Hintergrund, die SEO-Vorschau ist
transparent; das war schon vorher so.

## 2.11.2026: MailerLite für das E-Book KI-Suche, Push, Live-Test

Inhaber-Seite, Schritt für Schritt begleitet: Gruppe „KI-Suche E-Book“
(ID 203059250002396418) angelegt; Automation ohne Vorlage gebaut, Auslöser
„When subscriber joins a group“, E-Mail-Schritt mit Absender
info@pixel56.de, Sprache Deutsch. Als Mailvorlage diente die SEO-Mail;
geändert: Anrede „Hallo, vielen Dank für deine Anmeldung!“ statt
„Hi {$name}“ (das Website-Formular fragt keinen Namen ab), Titelbild des
E-Books als JPG (aus `ki-suche-titel.png`, 1200 px breit), Link als
File-Upload auf die 16-Seiten-PDF. In „Lokales SEO“ und „KI-Agent“ die
Canva-PDFs gegen `seo-checkliste.pdf` und `ki-agenten-checkliste.pdf`
getauscht. Netlify-Variable `MAILERLITE_GROUP_KI_SUCHE` gesetzt.

Push auf Freigabe („push“): zwei Commits (E-Book 16 Seiten, Doku). Dafür
musste das Repo in der Sitzung mit Schreibrecht angehängt werden (die
Sitzung war mit dem falschen Repo gestartet). Beobachtung: Die Seite
`/ressourcen/ki-suche` war schon vor dem Push live (14-Seiten-Text), der
Vermerk „[skip netlify]“ hat den Build also nicht verhindert oder ein
„Trigger deploy“ hat ihn ausgelöst. Etwa eine Minute nach dem Push zeigte
die Seite „16 SEITEN“.

Live-Test aus der Sandbox (erreichbar, anders als in CLAUDE.md vermerkt):
POST `/api/lead` mit `{email: info@pixel56.de, quelle: ki-suche}` →
`{ok:true}`, HTTP 200. Inhaber bestätigt: Mail mit der 16-Seiten-PDF ist angekommen („hat
geklappt“). Damit laufen alle vier Freebie-Downloads über MailerLite.

## 31.10.2026 (lokal): E-Book KI-Suche von 14 auf 16 Seiten, Kurzfassung und Vorlagen

Ausgangslage: Der Inhaber hatte das E-Book mit 7 von 10 bewertet bekommen
und will eine 10. Die vorige Sitzung lag nicht auf GitHub (sieben lokale
Commits); der Inhaber hat sie im alten Chat gepusht, Netlify hat wegen
„[skip netlify]“ nicht gebaut. Diese Sitzung hat das Repo frisch geholt.

Was fehlte, aus Sicht eines Betriebs, der das PDF liest: etwas zum
Ausdrucken und Abhaken, fertige Texte zum Ausfüllen, Beispiele außerhalb
des Dachdecker-Falls (Positionierung Mittelstand), und Begriffe, die ein
Nicht-Techniker nicht kennt. Umgesetzt in `freebies/ki-suche/index.html`:

- Seite 3: Kasten „Sechs Begriffe, je ein Satz“ (KI-Übersicht, KI-Modus,
  Unternehmensprofil, strukturierte Daten, robots.txt, Impression).
- Neue Seite 13 „Vorlagen zum Ausfüllen“: Beschreibungssatz mit
  Schreiblinien, Über-uns-Gerüst, Kurzmeldung für Lokalzeitung/Stadtportal
  (Hebel 4), Video-Titel und -Beschreibung; dazu die sechs Selbsttest-Fragen
  für Heizung/Sanitär, Steuerberatung, Physiotherapie, Kfz-Werkstatt,
  Maschinenbau/Zulieferer und Pflegedienst. Alle Namen bleiben Platzhalter.
- Neue Seite 14 „Kurzfassung zum Ausdrucken“: alle 28 Prüfpunkte in fünf
  Blöcken mit Kästchen, Auswertung in drei Stufen (0–9 Fundament fehlt,
  10–19 solide Basis, 20–28 weit vorn), Tabelle für den Monatstest
  (genannt in … von 18 Antworten, neue Bewertungen) über sechs Monate.
- Titel: Chips „Vorlagen“ und „Kurzfassung“, Lead ergänzt.
  Inhaltsverzeichnis auf sieben Einträge, Seitenzahlen 15/16 für die
  alten Seiten 13/14, Verweise auf Seite 13/14 im Selbsttest, im
  Monatsplan und im Erstgespräch-Text.
- Zahlen per WebSearch nachgeprüft: Sistrix 17 % (Aug. 2025) → rund 20 %
  (Anfang 2026), ChatGPT 900 Mio. wöchentlich (OpenAI, 27.2.2026),
  Search-Console-Bericht „Generative KI“ seit Juni 2026 (Testphase, nur
  Impressionen, nach Seite/Land/Gerät). Texte auf Seite 2, 11 und in den
  Quellen entsprechend präzisiert.
- Neue Stile im Seitenkopf der HTML-Datei (`.kurz-block`, `.score`,
  `.glossar`, `.branche`, `.zeile`, `.fill`); `freebie.css` unverändert.
- Build: `node scripts/freebie-pdf.mjs ki-suche` (Playwright-Fallback ohne
  festen Chromium-Pfad, weil die Sandbox Chromium 1243 hat). Drei
  Überlauf-Runden (Seite 3, 13, 14), danach ohne Befund. 16 Seiten,
  rund 3,5 MB. Alle Seiten als Kontaktbogen gesichtet.
- Website: `lib/ressourcen.ts` (Eintrag `ki-suche`) sagt 16 Seiten, nennt
  Kurzfassung, Vorlagen, Branchenfragen und Begriffe.

Nicht gemacht, weil nur mit dem Inhaber möglich: Titelbild-Tausch
(Canva-Bild), Praxisbeispiel aus einem echten Betrieb (keine erfundenen
Kunden). Nach dem Push muss die neue PDF in MailerLite hochgeladen werden.

## 30.10.2026 (lokal): Neues E-Book „Gefunden werden, wenn Kunden die KI fragen“

Inhaber: „Kannst du ein neues E-Book erstellen zu einem aktuellen Thema?“
Themenwahl: KI-Suche (Googles KI-Übersichten und KI-Modus, ChatGPT) für
Handwerk und Mittelstand. Passt zu SEO und KI bei Pixel56, ist 2026 das
Thema mit den meisten Kundenfragen und wird für diese Zielgruppe kaum
erklärt. Alternativen, die offen bleiben: Barrierefreiheit (BFSG),
Mitarbeitergewinnung über Karriereseite und Social Recruiting, WhatsApp
Business im Handwerk.

Recherche per Websuche, nur belegte Zahlen (Quellen auf Seite 14):
Sistrix (rund 20 % der deutschen Suchanfragen mit KI-Übersicht, 2026),
Start des KI-Modus in Deutschland Oktober 2025, OpenAI 900 Mio. wöchentliche
ChatGPT-Nutzer (Februar 2026), Search Console (KI-Klicks seit Juni 2025 im
Leistungsbericht, Bericht „Generative KI“ mit Impressionen 2026 schrittweise),
OpenAI-Bots (OAI-SearchBot für Suche, GPTBot für Training).

Aufbau (`freebies/ki-suche/index.html`, 14 Seiten, rund 1,8 MB): 1 Titel
mit zwei gestalteten Beispiel-Antworten (Google KI-Modus, ChatGPT; Betrieb
erfunden, gekennzeichnet), 2 Zahlen und Inhalt, 3 wie KI-Antworten entstehen
(gelerntes Wissen, Live-Suche, Google-Daten; eindeutig/belegt/antwortfähig),
4 Selbsttest mit sechs Fragen in drei Systemen und Auswertung, 5–9 fünf
Hebel mit 28 Prüfpunkten (eindeutig sein, Bewertungen mit Inhalt,
antwortfähige Website, Belege von außen, technisch erreichbar inkl.
robots.txt-Entscheidung), 10 sechs Irrtümer, 11 Messen, 12 30-Tage-Plan mit
Zuständigkeiten, 13 pixel56.de als Beispiel (FAQ-Schema, LocalBusiness,
Bewertungen im Wortlaut, llms.txt, PageSpeed), 14 Quellen und Erstgespräch.

Website: neue Ressource `ki-suche` in `lib/ressourcen.ts` (Seite
`/ressourcen/ki-suche` entsteht automatisch, Sitemap und Schnellsuche
ebenfalls), Vorschaubild `public/bilder/freebie-ki-suche.webp`, Startseite
zeigt den Leitfaden statt des Tagesplaners, `llms.txt` ergänzt,
`LIVEGANG.md` nennt die neue Variable `MAILERLITE_GROUP_KI_SUCHE`. Build,
`seo:check:strict`, Playwright (kein Überlauf, keine Fehler) ok.

Nachtrag (Inhaber: „mehr Bilder, vor allem ein passendes Cover“): Drei
Bilder wurden über die Canva-Anbindung des Inhabers erzeugt (Dachdecker am
Transporter mit Handy, Kundin am Küchentisch, Büro-Szene; Medien-IDs
MAHZfK8_0Co, MAHZfNlExa0, MAHZfFFEP80 im Canva-Konto), lassen sich aus der
Sandbox aber nur als Mini-Vorschau laden (canva.com gesperrt). Deshalb
umgesetzt mit vorhandenem Material: Titel zunächst mit dem Foto aus dem
Kundenprojekt GM-Dachdecker; Inhaber: kein Kundenfoto als Hauptcover, keine
Werbung für Kunden im E-Book. Daher Titel = `foto-abend-laptop.webp`
(Stockfoto, bereits auf der KI-Seite; Person fragt abends am Laptop),
darüber eine kleine Beispiel-Antwort; Seite 4 = `foto-idee-gluehbirne.webp`; Seite 6 und 13
= echte Screenshots von pixel56.de (Bewertungsblock, FAQ-Abschnitt,
`freebies/ki-suche/shot-*.png`). Bildnachweis auf Seite 14. Falls der
Inhaber lieber das erzeugte Dachdecker-Bild will: aus Canva herunterladen,
in den Chat geben, dann wird es getauscht.

Offen beim Inhaber: MailerLite-Gruppe und Automation für die PDF anlegen,
Variable in Netlify setzen, dann Push. Ohne Variable landet die Anmeldung
in der Fallback-Gruppe (Tagesplaner) und der Kunde bekäme die falsche Mail.

## 30.10.2026 (lokal): SEO-Checkliste neu als eigene PDF

Inhaber nach Abnahme der KI-Checkliste: „Richtig gut, dann bearbeite die
andere PDF auch besser, auch vom Inhalt mehr Mehrwert.“

Bau: `freebies/seo-checkliste/index.html`; die gemeinsamen Stile liegen
jetzt in `freebies/freebie.css` (auch von der KI-Checkliste genutzt).
Titelfoto ist das Handwerker-Stockfoto aus der alten Canva-PDF
(`freebies/seo-checkliste/titelbild.jpg`), Logo oben links auf heller
Pille, Logo auf jeder Innenseite. 12 Seiten, rund 1,5 MB.

Inhalt, abgestimmt auf SEO-Seite und Blog (keine Platz-1-Versprechen,
Zeiträume wie im Artikel „SEO-Dauer“, Bewertungsregeln wie im Artikel
„Mehr Google-Rezensionen“):

1. Titel. 2. Wie Google lokal entscheidet (Relevanz, Entfernung,
Bekanntheit), realistische Zeiträume (Tage / 4–6 Wochen / Monat 2–4),
Inhalt. 3. Schritt 1 Unternehmensprofil (6 Punkte, Hinweis ohne
Ladenlokal, Beiträge). 4. Schritt 2 Suchbegriffe (4 Punkte, Tabelle zum
Ausfüllen, Rang-Prüfung im privaten Fenster). 5. Schritt 3 Website (6
Punkte, Vorlage Titel/Beschreibung). 6. Schritt 4 Bewertungen (4 Punkte,
drei Textvorlagen: Bitte, Antwort auf 5 Sterne, Antwort auf Kritik).
7. Schritt 5 Einträge und Links (4 Punkte, Warnung vor gekauften Links,
Schnellprüfung). 8. Schritt 6 Technik und Handy (4 Punkte, Kasten
Website-Check). 9. Schritt 7 Dranbleiben (2 Punkte, Wochenplan-Tabelle mit
Abhak-Kästchen für vier Wochen, Monatsroutine). 10. Selbsttest zehn Fragen
mit drei Auswertungsstufen. 11. Messen (Search Console, Profil-Leistung,
Fahrplan über sechs Monate, Warnzeichen bei Anbietern, Google Ads als
Brücke). 12. Erstgespräch, Über Pixel56, Weiterlesen, Hinweis (Namen in
Vorlagen erfunden, Titelfoto Stockfoto).

Website: `lib/ressourcen.ts` (12 Seiten, 30 Prüfpunkte, Teile, Schritte),
Teaser auf Start, Blog, Dienstleistung, SEO-Seite, Website-Check, Blog-
Artikel-Kasten, `llms.txt`. Neues transparentes Vorschaubild
`public/bilder/freebie-seo-ebook-transparent.webp`. Build,
`seo:check:strict`, Screenshot ok.

Offen beim Inhaber: beide PDFs in MailerLite hochladen und in den
Automationen „Lokales SEO“ und „KI-Agent“ tauschen, dann Push.

## 29.10.2026 (lokal): KI-Agenten-Checkliste neu als eigene PDF

Inhaber: „Wenn du es besser bauen kannst, mit Mehrwert und besserem Design.“

Quelle und Bau: `freebies/ki-agenten-checkliste/index.html` (A4-Seiten als
HTML, Figtree aus `app/schrift.css`, Farben der Website, dunkle Titelseite,
helle Innenseiten), `scripts/freebie-pdf.mjs <name>` rendert mit dem
Sandbox-Chromium ein PDF (A4, Hintergründe) und ein Titelbild, prüft jede
Seite auf Überlauf. Ergebnis `freebies/ki-agenten-checkliste.pdf`, 10
Seiten, rund 1 MB (eingebettete Schrift).

Inhalt (du-Form, keine Werkzeugnamen, keine erfundenen Zahlen):

1. Titel: „Wo spart KI in deinem Betrieb wirklich Zeit?“, 22 Prüfpunkte,
   Selbsttest, 4-Wochen-Plan.
2. Drei Regeln (Prozess vor Werkzeug, Freigabe beim Menschen, klein
   anfangen) + Nutzung + Inhaltsverzeichnis.
3.–4. Teil 1: acht Aufgaben, je Heute / Mit KI / Freigabe, Notizfelder,
   Faustregel (wöchentlich, Beispiele, Prüfung unter einer Minute).
5. Teil 2: sechs Fälle, die sich nicht lohnen, je Warum nicht / Stattdessen.
6. Teil 3: Selbsttest-Tabelle (wie oft, Minuten, wer, Beispiele, Regeln),
   Formel Stunden/Woche, Vier-Felder-Einordnung.
7. Teil 4: acht Punkte zu Daten und Rahmen (Datenarten, AV-Vertrag, keine
   Privatkonten, Zugriffe, Freigabe-Stelle, Datenschutzerklärung,
   Dokumentation, Aus-Schalter).
8. Teil 5: vier Wochen, was man misst, Stolpersteine, realistische
   Erwartung (Formulierung von der KI-Seite).
9. Vier eigene Abläufe von Pixel56 (kmu-webseiten.de, Zentrale, Teykto-
   Import, diese Website), wörtlich an den belegten Texten der KI-Seite.
10. Erstgespräch (WhatsApp, E-Mail, Calendly), Über Pixel56, Arbeitsweise,
    Weiterlesen, Nutzungshinweis. Kein Bendorf, keine Preise.

Website: `lib/ressourcen.ts` (Titel wieder „Wo spart KI … wirklich Zeit?“,
10 Seiten, 22 Prüfpunkte, Teile, Für wen, Schritte, FAQ), Teaser auf Start,
Blog, Dienstleistung, KI-Seite, Blog-Artikel-Kasten und `llms.txt`
angeglichen. Neues Vorschaubild `public/bilder/freebie-ki-ebook.webp`
(Titelseite leicht gedreht mit Schatten, 1200×801, per PIL aus dem
Titelbild). Build, `seo:check:strict`, Screenshot der Freebie-Seite ok.

Rückmeldung des Inhabers zur ersten Fassung: Titelseite ohne Bild und ohne
Logo wirkt nicht professionell; das Bild der alten Titelseite soll bleiben
und besser werden. Umsetzung: Roboter-Bild aus der alten Canva-PDF
extrahiert (`freebies/ki-agenten-checkliste/titelbild.jpg`, KI-generiert,
auf der letzten Seite gekennzeichnet), Titelseite jetzt Bild oben mit
Verlauf in den dunklen Textblock, echtes Logo (`logo-pixel56-dunkel.webp`)
oben links auf heller Pille; auf jeder Innenseite das Logo oben rechts;
Seite 9 mit den Screenshots der eigenen Produkte (kmu-webseiten, Teykto-
Laptop, Website-Check). PDF rund 4 MB wegen der Bilder.

Offen beim Inhaber: PDF in MailerLite hochladen (File manager) und in der
Automation „KI-Agent Formular Workflow“ den Anhang bzw. Link tauschen,
danach Push, damit Seite und Versand zusammenpassen. Die alte PDF kann
danach gelöscht werden.

## 29.10.2026: PageSpeed-Auswertung, Beteiligungssätze, llms.txt

Inhaber schickte PageSpeed Insights für www.pixel56.de (mobil): Leistung 89
(FCP 1,4 s, LCP 2,5 s, TBT 290 ms, CLS 0,003, Speed Index 3,6 s),
Barrierefreiheit 97, Best Practices 100, SEO 100, Agentisches Browsing 1/2.
Rote Hinweise: Render-blockierende Anfragen (~170 ms), veraltetes JavaScript
(15 KiB), ungenutztes CSS (42 KiB) und JavaScript (23 KiB), ein ARIA-Fehler.

Lokal mit Lighthouse 12 nachgestellt (Performance-Zahlen in der Sandbox
nicht aussagekräftig, Audits schon):

- `aria-prohibited-attr`: `span.gb-sterne` trug `aria-label` ohne Rolle
  (`components/GoogleBewertungen.tsx`). Jetzt `role="img"`. Dazu bekommen
  die „Zum Projekt“-Links je Rezension ein `aria-label` mit dem Namen
  (Best-Practice-Hinweis „identische Links“). Barrierefreiheit lokal 100.
- Ungenutztes CSS: `globals.css` (34 KiB minifiziert) trägt die Regeln
  aller Seitentypen; die Schrift-Datei (27 KiB Base64) zählt Lighthouse als
  „ungenutzt“. Aufteilen pro Seite lohnt den Aufwand nicht; Option für
  später: `experimental.inlineCss` (kein Extra-Request, dafür ~55 KiB mehr
  HTML je Seite).
- Veraltetes JavaScript: Polyfills (`Array.prototype.at` u. a.) in einem
  Abhängigkeits-Chunk, nicht aus unserem Code; Next-Ziele sind bereits
  modern (Chrome/Edge/Firefox 111, Safari 16.4). Nicht angefasst.
- Logo `logo-pixel56-180.webp` wird 70 px breit angezeigt: 5 KiB Potenzial,
  vernachlässigbar.
- Agentisches Browsing: experimentelle Kategorie (Lighthouse 13.3), prüft
  laut Erfahrungsberichten Accessibility-Tree, CLS und eine `llms.txt`.
  `public/llms.txt` angelegt: Kurzbeschreibung, Leistungen, Belege,
  kostenlose Angebote, Kontakt, Partnerprogramm, Rechtliches.

Partnerprogramm: Inhaber nennt Beteiligung „Empfehlungspartner bis zu 25 %,
kann auch 30 bis 35 % sein, abhängig von Zusammenarbeit und Qualität“.
Umgesetzt als Empfehlungspartner bis zu 25 %, Vertriebs- und Gebietspartner
bis zu 35 %, jeweils „vom Netto-Auftragswert, abhängig von Zusammenarbeit
und Qualität“; FAQ „Wie hoch ist die Beteiligung?“ nennt beide Spannen.

## 29.10.2026 (lokal): Freebie-Seiten gegen die echten PDFs geprüft

Inhaber schickte die beiden PDFs aus dem MailerLite File manager.

**SEO-PDF** „Lokales SEO für Handwerker – Dein Weg zu Google Seite 1“
(Canva, April 2025): 6 Seiten, 7 Schritte (Unternehmensprofil, Keywords,
Website lokal, Bewertungen, Backlinks/Verzeichnisse, mobil, dranbleiben),
25 Kästchen plus 7 Tipp-Boxen, Wochenplan, Calendly-Link. Inhaltlich deckt
sie, was die Seite verspricht; falsch waren nur „12 Seiten“ und „30
Prüfpunkte in drei Bereichen“. Schwächen: „Google My Business“ (alter Name),
„über 90 % suchen online“ ohne Quelle, „auf Handwerksbetriebe
spezialisiert“ (Seite ist breiter aufgestellt).

**KI-PDF** „KI-Agenten für Selbstständige einrichten: 7-Schritte-Anleitung“
(Canva, April 2025): 18 Seiten, Tool-Tutorial (ManyChat, Twilio, Dialogflow,
Chatfuel, Flow XO) mit Beispielen für Coach/Fotograf/Therapeut, Notizfeldern,
Bonus zu DSGVO/Eskalation/CRM, Links auf Blog `ki-agenten-fuer-selbststaendige`
(existiert als Altartikel), Calendly, `/dienstleistung`. Passt NICHT zum
Versprechen „ehrliche Einordnung, wo KI hilft und wo nicht, für Betriebe“:
Ton ist Hype („unverzichtbar 2025“, „revolutionieren“, HubSpot-80-%-Zahl),
Zielgruppe Solo-Selbstständige statt KMU/Handwerk, Preise und Jahreszahl
veraltet.

Umsetzung: `lib/ressourcen.ts` (Hero, Dokument-Mock, „Was drin ist“,
„Für wen“, Schritte, FAQ) und alle Teaser in `app/page.tsx`, `app/blog/
page.tsx`, `app/blog/[slug]/page.tsx`, `app/dienstleistung/page.tsx`,
`app/leistungen/seo/page.tsx`, `app/leistungen/ki-automatisierung/page.tsx`,
`app/website-check/page.tsx` beschreiben jetzt die echten Inhalte („sieben
Schritte, 25 Prüfpunkte, Wochenplan“ / „ersten KI-Agenten in sieben
Schritten einrichten“). Kurznamen „SEO-Checkliste“ und „KI-Agenten-
Checkliste“ bleiben, weil beide PDFs Kästchen zum Abhaken haben. Build,
`seo:check:strict`, Playwright (kein Überlauf, keine Fehler, Links 200) ok.

Empfehlung: KI-PDF neu erstellen, passend zur KI-Seite (Prozess zuerst,
Beispiele aus Handwerk/KMU, Freigabe beim Menschen), im Design der neuen
Seite; die Sitzung kann sie als PDF bauen, der Inhaber lädt sie in MailerLite
hoch. SEO-PDF optional auffrischen (Unternehmensprofil-Begriff, Quelle).

## 29.10.2026 (lokal): Umbau zum Partnerprogramm `/partner`

Rückmeldung des Inhabers zum ersten Entwurf: Der Ton „du bringst den Auftrag,
wir geben dir das Geld“ wirkt abhängig und unprofessionell; gute Agenturen
suchen nicht sichtbar nach Vertrieblern. Einschätzung: Das Problem ist die
Sprache, nicht das Provisionsmodell. Beratungen und Agenturen lösen das als
Partnerprogramm (Stufen, Onboarding, Material, Auswahl) und erzählen das
Modell als Entscheidung. Inhaber: „ok mach das so“.

Umsetzung:

- Route `app/vertriebspartner` → `app/partner`, Weiterleitung 308 in
  `next.config.ts`. Breadcrumb „Unternehmen / Partnerprogramm“ statt
  Karriere, kein „(m/w/d)“ mehr im Titel.
- Hero „Du bringst das Netzwerk. Wir bringen die Umsetzung.“, Kicker
  „Partnerprogramm · freiberuflich · beteiligt“, Board zeigt die drei Stufen.
- 01 Warum Partner (Haltung: klein bleiben, Vertrauen verkauft, wenige
  Partner eng), 02 Die drei Stufen (Empfehlungs-, Vertriebs-, Gebietspartner,
  Label „Rolle und Beteiligung“ als neue CSS-Variante `friction-list.stufen`),
  03 Was Partner bekommen (sechs Karten: Belege, acht Leistungen, Onboarding
  und Material, Vertrag und monatliche Abrechnung, Atilla im Hintergrund,
  Freiheit), 04 Wen wir aufnehmen, 05 Vier Schritte, 06 Partnergespräch
  (WhatsApp zuerst, E-Mail darunter), 07 acht FAQ.
- Entfernte Formulierungen: „Du bekommst den Anteil“, „was fehlt, ist
  jemand, der die Tür öffnet“, „Kaltakquise“ als Hauptwort.
- Beteiligung je Stufe vorbereitet (`provision.empfehlung/vertrieb`), leer
  bis zur Freigabe; Gebietspartner bekommt laut Seite Beteiligung an
  Folgeaufträgen (vom Inhaber mit dem Vorschlag freigegeben, Satz offen).
- Prüfung: Build fehlerfrei, `seo:check:strict` grün, Playwright 390/1280:
  kein Überlauf, eine h1, keine Fehler, interne Links 200, Redirect geprüft.

## 29.10.2026 (lokal): Seite „Vertriebspartner auf Provisionsbasis“

Auftrag des Inhabers: eine zusätzliche Seite für die Suche nach Vertrieblern
auf Provisionsbasis, Provision höher als üblich, langfristige Partnerschaft.
Seine Frage, ob man „freiberuflich / Provision“ offen preisgeben soll:
Empfehlung ja. Wer so arbeitet, sucht genau danach; Ehrlichkeit filtert
Bewerber vor; das Modell klar als Handelsvertreter zu benennen ist rechtlich
sauberer als eine Stelle, die wie Anstellung wirkt, aber nur Provision zahlt.

Umsetzung:

- Neue Route `app/vertriebspartner/page.tsx`, gleiche Bauteile wie Karriere
  (Hero mit Stellen-Mock, Kurzübersicht, 01 Warum, 02 Aufgaben, 03 Was du
  bekommst, 04 Wer passt, 05 Vier Schritte, 06 dunkle Kennenlern-Bühne mit
  WhatsApp-Mock, 07 FAQ mit acht Fragen: Festanstellung, Fixum, Höhe,
  Gewerbe, Region, Leads, Vertragspartner, nebenberuflich). CTA WhatsApp
  zuerst, E-Mail als Alternative. Kein JobPosting-Schema (Google verlangt
  Vergütungsangaben), WebPage-Schema wie bei der Vertriebsprofi-Stelle.
- Belege statt Behauptungen: Projektzahl aus `fallstudien.length`, Google-
  Stand über `holeGoogleStand()`. Keine internen Zahlen, keine Lead-Zahlen,
  keine Kundennamen aus der Akquise.
- Provisionssatz bewusst leer (`provisionsSatz = null`): Seite sagt „deutlich
  über dem Üblichen, Zahl im ersten Gespräch, schriftlich im Vertrag“. Sobald
  der Inhaber eine Zahl freigibt, wird sie eingetragen und erscheint in
  Kurzübersicht und Abschnitt 03.
- Verlinkung: Karte auf `/karriere` (Abschnitt Offene Stellen), FAQ dort und
  auf der alten Vertriebsprofi-Stelle, Sitemap, Schnellsuche.
- Prüfung: Build 749 Routen fehlerfrei, `seo:check:strict` grün, Playwright
  auf 390/1280 px: kein Überlauf, eine h1, keine Skriptfehler, alle
  internen Links 200. Screenshots an den Inhaber.

## 28.10.2026: Freebie-Downloads mit MailerLite in Betrieb

Ausgangslage: Die drei Download-Formulare unter `/ressourcen/*` meldeten live
„Der Versand ist noch nicht eingerichtet“, weil `MAILERLITE_API_KEY` in
Netlify fehlte. Außerdem lösten die MailerLite-Automationen bisher nur über
MailerLite-eigene Formulare aus, die die neue Seite nicht mehr nutzt.

Umsetzung (alles Inhaber-Seite, kein Code geändert):

- Netlify: `MAILERLITE_API_KEY`, `MAILERLITE_GROUP_ID` und die drei
  Gruppen-Variablen gesetzt (Tagesplaner = „Free PDF Download Leads“, SEO
  und KI je eigene Gruppe, IDs in `LIVEGANG.md`), danach Trigger deploy.
- MailerLite: In allen drei Workflows den Formular-Auslöser durch
  „Subscriber joins a group“ ersetzt. Mehrere Auslöser pro Workflow wären
  nur im Pro-Plan möglich, deshalb Ersatz statt Ergänzung.
- Test durch den Inhaber (Sandbox erreicht die Live-Seite nicht): alle
  drei Formulare zeigen die Danke-Meldung, Mails mit PDF kommen an.

Offen: SEO- und KI-PDF inhaltlich gegen die Seitenversprechen prüfen
(Prüfpunkte, Seitenzahl); Mail „KI-Agent Formular Workflow“ sah im Editor
nach Platzhalter aus. Die Datenschutzerklärung nennt MailerLite bereits.

## Webflow-Altstand zum Nachschlagen (13.10.2026)

Ein Workspace, eine Site: `pixel56.de` und `www.pixel56.de`. Letzter
vollständiger Publish 03.07.2026, letzte Designer-Bearbeitung 18.07.2026. CMS:
291 Standorte (alle veröffentlicht, keine Entwürfe, nichts archiviert),
35 Blogartikel, davon 4 unveröffentlichte Entwürfe. Collection-Schemas
unverändert seit 01.07.2026. Bei zwei Standort-Items weicht das Hilfsfeld
`url` von `/locations/<slug>` ab (fehlender Schrägstrich); das Feld wird
nicht genutzt.

Das Webflow-Angebot bleibt unangetastet, bis die neue Seite abgenommen ist.
