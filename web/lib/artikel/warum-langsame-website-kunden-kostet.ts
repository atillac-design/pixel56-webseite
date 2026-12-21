import type { Artikel } from "@/lib/blog-typen";

// Neu geschrieben am 21.12.2026 (Blog-Woche 7) und mit dem Zwilling
// `langsame-website-kostet-kunden` zusammengelegt (Weiterleitung in next.config.ts).
// Der Slug bleibt, weil er aus Webflow stammt und im Bestandsinventar steht.
// Die Rohfassung nannte „drei Sekunden im Schnitt“ und „WebP spart 70 bis 80
// Prozent“ ohne Beleg; ersetzt durch Googles eigene Angaben.

const artikel: Artikel = {
  slug: "warum-langsame-website-kunden-kostet",
  cover: "c5",
  kategorie: "Webseite",
  art: "technik",
  titelbild: { src: "/bilder/allgemein-laptop.webp", alt: "Eine Frau sitzt mit dem Laptop am Fenster und blickt hinaus (Stockfoto)" },
  titel: "Warum kostet eine langsame Website Kunden?",
  seoTitel: "Langsame Website: Warum sie Kunden kostet",
  teaser:
    "Wer warten muss, ist weg, und Google misst mit. Ab wann eine Seite als langsam gilt, woran es fast immer liegt, wie du es selbst prüfst und was sich ohne Neubau beheben lässt.",
  lesezeit: 8,
  datum: "2026-12-21",
  intro:
    "Ladezeit klingt nach einem Thema für Techniker. In Wahrheit ist sie einer der direktesten Hebel für Anfragen: Ein Interessent tippt in der Mittagspause auf dein Suchergebnis, die Seite bleibt weiß, er tippt zurück und nimmt den nächsten Betrieb. Du erfährst davon nie. Dieser Artikel erklärt, ab wann eine Website als langsam gilt, warum Google das mitbewertet, woran es in der Praxis fast immer liegt und welche Verbesserungen du ohne kompletten Neubau umsetzen kannst.",
  body: [
    { typ: "h2", text: "Ab wann gilt eine Website als langsam?" },
    {
      typ: "p",
      text: "Google hat dafür drei Messwerte festgelegt, die Core Web Vitals. Diese Werte messen nicht, wann die letzte Datei geladen ist, sondern was ein Mensch wahrnimmt: Wann sieht er den Hauptinhalt? Wie schnell reagiert die Seite, wenn er tippt? Springt der Inhalt noch herum, während er lesen will? Für jeden Wert gibt es Grenzen, ab denen Google von gut, verbesserungswürdig oder schlecht spricht. Gemessen wird bei echten Besuchern, und zählen sollen drei von vier Aufrufen.",
    },
    {
      typ: "grafik",
      name: "ladezeit-ampel",
      text: "Die drei Core Web Vitals mit Googles Grenzwerten. Grün ist das Ziel, gemessen bei mindestens 75 Prozent der echten Seitenaufrufe.",
    },
    {
      typ: "p",
      text: "Übersetzt heißt das: Der Hauptinhalt, meist das große Bild oder die Überschrift oben, sollte nach spätestens zweieinhalb Sekunden stehen. Ein Tipp auf einen Knopf sollte in einer Fünftelsekunde eine sichtbare Reaktion zeigen. Und nichts sollte verrutschen, während jemand gerade auf „Anrufen“ tippen will, weil oben noch ein Banner nachlädt. Wer alle drei Werte im grünen Bereich hat, ist auf dem Handy spürbar angenehm zu bedienen.",
    },
    { typ: "h2", text: "Warum verlierst du Besucher, wenn die Seite langsam lädt?" },
    {
      typ: "p",
      text: "Weil Warten auf dem Handy sich länger anfühlt, als es ist, und die Alternative nur einen Daumen entfernt liegt. Google hat das schon 2017 mit Daten aus mobilen Seitenaufrufen beziffert: Steigt die Ladezeit von einer auf drei Sekunden, steigt die Wahrscheinlichkeit, dass ein Besucher abspringt, um 32 Prozent. Die Zahl ist alt, die Richtung hat sich seitdem nicht geändert. Wer heute auf einer Baustelle, im Auto oder auf dem Sofa sucht, wartet nicht länger als damals.",
    },
    {
      typ: "p",
      text: "Besonders teuer wird das, wenn du für den Besuch bezahlst. Jeder Klick aus einer Google- oder Meta-Anzeige kostet Geld, auch wenn der Besucher wieder verschwindet, bevor die Seite steht. Eine langsame Zielseite macht jede Kampagne teurer, und bei Google Ads fließt die Erfahrung auf der Zielseite außerdem in die Bewertung der Anzeige ein.",
    },
    { typ: "h2", text: "Bewertet Google langsame Seiten schlechter?" },
    {
      typ: "p",
      html: "Ja, aber nicht so stark, wie manche Anbieter behaupten. Google sagt selbst, dass die Core Web Vitals von den Ranking-Systemen genutzt werden, und gleichzeitig, dass Relevanz Vorrang hat: Eine schnelle Seite mit schwachem Inhalt schlägt keine langsame mit der besseren Antwort. Ladezeit ist also kein Zauberhebel für Platz eins, sondern ein Faktor, der bei ähnlich guten Seiten den Ausschlag geben kann. Der größere Schaden entsteht ohnehin beim Besucher, nicht im Ranking. Wie Technik, Inhalt und Vertrauen zusammen wirken, erklären wir bei den <a href=\"/suchmaschinenoptimierung\">SEO-Grundlagen</a>.",
      text: "",
    },
    { typ: "h2", text: "Woran liegt es fast immer?" },
    {
      typ: "ul",
      items: [
        "Zu große Bilder: Ein Foto direkt vom Handy hat oft mehrere Megabyte und wird in voller Größe geladen, auch wenn es am Ende nur so breit ist wie ein Daumen.",
        "Alte Bildformate: JPEG und PNG statt WebP oder AVIF. Laut Google sind WebP-Bilder bei gleicher Qualität im Schnitt 25 bis 34 Prozent kleiner als JPEG.",
        "Zu viele fremde Skripte: Chat-Fenster, Tracking, Karten, Videos, Bewertungs-Widgets. Jedes einzelne ist klein, zusammen blockieren sie die Seite.",
        "Schwere Baukästen und Themes: Viel Code für Funktionen, die du nicht nutzt, lädt trotzdem bei jedem Besuch mit.",
        "Schriften von fremden Servern: Der Text bleibt unsichtbar oder springt, bis die Schrift da ist.",
        "Langsames Hosting: Der Server braucht schon eine Sekunde, bevor überhaupt etwas zurückkommt.",
      ],
    },
    {
      typ: "p",
      text: "Unsere eigene Website haben wir beim Neubau deshalb bewusst schlank gehalten: Die Seiten werden vorab fertig gebaut statt bei jedem Aufruf neu berechnet, alle Bilder liegen als WebP vor, und die Schrift kommt vom eigenen Server statt von einem externen Dienst. Das ist kein Hexenwerk, aber es muss von Anfang an mitgedacht werden.",
    },
    { typ: "h2", text: "Wie prüfst du die Ladezeit deiner Website selbst?" },
    {
      typ: "p",
      text: "Am einfachsten mit Google PageSpeed Insights: Adresse eingeben, kurz warten, fertig. Oben stehen, wenn genug Besucher da sind, die echten Werte aus den letzten 28 Tagen, darunter ein Labortest mit konkreten Hinweisen. Schau dir zuerst die Handy-Ansicht an, sie ist fast immer die strengere. Wer die Google Search Console eingerichtet hat, findet dort zusätzlich den Bericht „Core Web Vitals“, der alle Seiten auf einmal sortiert: gut, verbesserungswürdig, schlecht.",
    },
    {
      typ: "bild",
      src: "/bilder/ki-projekt-pixel56-website.webp",
      alt: "Startbereich des kostenlosen Website-Checks von Pixel56: Adresse eingeben, Verschlüsselung, Antwortzeit, Titel, Mobilansicht und Kontaktwege werden geprüft",
      text: "Unser kostenloser Website-Check prüft in rund 30 Sekunden die Grundlagen, darunter die Antwortzeit des Servers. Die volle Ladezeit im Browser misst PageSpeed Insights.",
      quelle: "Pixel56, eigenes Werkzeug",
    },
    {
      typ: "cta",
      titel: "Kostenloser Website-Check",
      text: "Gib deine Adresse ein und sieh sofort, wie schnell dein Server antwortet und ob Titel, Beschreibung, Kontakt und Handy-Darstellung sitzen. Ohne Anmeldung.",
      href: "/website-check",
      label: "Website jetzt prüfen",
    },
    { typ: "h2", text: "Was kannst du ohne Neubau verbessern?" },
    {
      typ: "p",
      text: "Mehr, als viele denken. Die Reihenfolge nach Aufwand und Wirkung sieht meist so aus: Zuerst die Bilder, weil sie fast immer den größten Teil ausmachen. Jedes Bild auf die Größe bringen, in der es angezeigt wird, und als WebP speichern. Danach aufräumen: Welche Skripte, Plugins und Widgets braucht wirklich jemand? Ein Chat-Fenster, das nie benutzt wird, ein alter Tracking-Code aus einer längst beendeten Kampagne, eine eingebettete Karte, die man auch als Link anbieten könnte. Alles, was nicht gebraucht wird, fliegt raus.",
    },
    {
      typ: "p",
      text: "Dann die Dinge, die etwas Technik brauchen: Bilder weiter unten erst laden, wenn jemand dorthin scrollt, Schriften lokal einbinden, Caching beim Hoster einschalten. Bei vielen Baukästen ist an diesem Punkt Schluss, weil der Grundcode der Plattform immer mitlädt, egal wie schlank deine eigene Seite ist. Dann bleibt nur, das Beste aus den Stellschrauben zu machen, die du beeinflussen kannst, oder irgendwann umzuziehen.",
    },
    { typ: "h2", text: "Wann lohnt sich stattdessen eine neue Website?" },
    {
      typ: "p",
      html: "Wenn die Seite auch nach dem Aufräumen auf dem Handy im roten Bereich bleibt, wenn das System selbst die Bremse ist oder wenn ohnehin Struktur und Texte nicht mehr passen. Dann ist ein Neubau oft günstiger als das fünfte Flickwerk. Wichtig ist, dass dabei die Rankings erhalten bleiben, die du schon hast; wie das geht, steht im Artikel <a href=\"/blog/website-relaunch-ohne-rankingverlust\">Website-Relaunch ohne Rankingverlust</a>. Wir bauen <a href=\"/webdesign\">Websites</a> und <a href=\"/landingpages-funnels\">Landingpages</a> so, dass sie auf dem Handy schnell sind, und prüfen die Werte vor dem Start. Wer erst einmal die Grundlagen selbst angehen möchte, findet in unserer <a href=\"/checkliste-seo\">kostenlosen SEO-Checkliste</a> die Technik-Punkte zum Abhaken.",
      text: "",
    },
    {
      typ: "faq",
      items: [
        { q: "Wie prüfe ich, wie schnell meine Website ist?", a: "Mit Google PageSpeed Insights, kostenlos und ohne Anmeldung. Achte auf die Handy-Ansicht und, wenn vorhanden, auf die Werte echter Besucher oben auf der Seite. Die Search Console zeigt dieselben Werte für alle Seiten deiner Website." },
        { q: "Reicht es, nur die Bilder zu verkleinern?", a: "Oft bringt das den größten Sprung mit dem geringsten Aufwand. Für wirklich gute Werte lohnt sich danach der Blick auf fremde Skripte, Schriften und das Hosting. Bei manchen Baukästen ist nach den Bildern allerdings nicht mehr viel herauszuholen." },
        { q: "Wirkt sich die Ladezeit auf das Google-Ranking aus?", a: "Ja, Google nutzt die Core Web Vitals in seinen Ranking-Systemen. Relevanz und guter Inhalt haben aber Vorrang. Den größten Schaden richtet eine langsame Seite bei den Besuchern an, die abspringen, bevor sie dein Angebot sehen." },
        { q: "Muss ich dafür meine Website neu bauen lassen?", a: "Nicht zwingend. Bilder, unnötige Skripte und Caching lassen sich an einer bestehenden Seite verbessern. Ein Neubau lohnt sich, wenn das System selbst bremst oder Struktur und Texte ohnehin nicht mehr passen." },
      ],
    },
  ],
  quellen: [
    { text: "web.dev (Google): Web Vitals, Grenzwerte für LCP, INP und CLS, gemessen am 75. Perzentil der Seitenaufrufe", url: "https://web.dev/articles/vitals" },
    { text: "Think with Google: Page load time statistics, Absprungwahrscheinlichkeit steigt um 32 Prozent bei 1 auf 3 Sekunden Ladezeit (Google/SOASTA Research, 2017)", url: "https://www.thinkwithgoogle.com/data/page-load-time-statistics/" },
    { text: "Google Search Central: Seitenerfahrung in den Google-Suchergebnissen, Core Web Vitals werden von den Ranking-Systemen genutzt, Relevanz hat Vorrang", url: "https://developers.google.com/search/docs/appearance/page-experience?hl=de" },
    { text: "Google for Developers: WebP, verlustbehaftete WebP-Bilder sind bei gleicher Qualität 25 bis 34 Prozent kleiner als JPEG", url: "https://developers.google.com/speed/webp?hl=de" },
    { text: "Google Ads-Hilfe: Qualitätsfaktor, Erfahrung mit der Landingpage als Bestandteil", url: "https://support.google.com/google-ads/answer/6167118?hl=de" },
  ],
};

export default artikel;
