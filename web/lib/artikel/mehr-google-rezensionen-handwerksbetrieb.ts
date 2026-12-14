import type { Artikel } from "@/lib/blog-typen";

// Neu geschrieben am 14.12.2026 (Blog-Woche 6) und mit dem Zwilling
// `mehr-google-rezensionen` zusammengelegt (Weiterleitung in next.config.ts).
// Der Slug bleibt, weil er aus Webflow stammt und im Bestandsinventar steht.
// Die Rohfassung nannte „ab 15 bis 20 Bewertungen“ ohne Beleg; gestrichen.

const artikel: Artikel = {
  slug: "mehr-google-rezensionen-handwerksbetrieb",
  cover: "c3",
  kategorie: "Lokal",
  art: "anleitung",
  titelbild: { src: "/bilder/gm-dachdecker-bewertung.webp", alt: "Mitarbeiter eines Dachdecker-Meisterbetriebs vor dem Firmenwagen, Kundenprojekt von Pixel56" },
  titel: "Mehr Google-Bewertungen als Handwerksbetrieb: Wie fragst du richtig?",
  seoTitel: "Mehr Google-Bewertungen als Handwerksbetrieb",
  teaser:
    "Zufriedene Kunden bewerten selten von allein, unzufriedene schon. Wann du fragst, wie du es so einfach wie möglich machst, was Google verbietet und wie aus dem Fragen eine Gewohnheit wird, ohne aufdringlich zu sein.",
  lesezeit: 8,
  datum: "2026-12-14",
  intro:
    "Zwischen zwei Betrieben mit ähnlichem Angebot entscheiden sich viele Kunden für den mit den besseren Bewertungen, nicht für den mit der schöneren Website. Das ist unbequem, wenn du gute Arbeit machst, aber online kaum Stimmen hast. Der Grund ist fast nie Unzufriedenheit, sondern dass niemand fragt. Dieser Artikel zeigt, wie du Bewertungen planbar bekommst: zum richtigen Zeitpunkt, mit dem richtigen Satz, ohne gegen Googles Regeln zu verstoßen.",
  body: [
    { typ: "h2", text: "Warum haben gute Betriebe oft zu wenige Bewertungen?" },
    {
      typ: "p",
      text: "Weil zufriedene Kunden zufrieden sind und weitermachen. Sie bezahlen die Rechnung, erzählen es vielleicht dem Nachbarn, aber sie öffnen nicht von sich aus Google Maps, um eine Bewertung zu schreiben. Unzufriedene dagegen schon, weil der Ärger raus muss. Wer nie aktiv fragt, bekommt deshalb ein verzerrtes Bild: wenige Stimmen, und unter denen überproportional viele kritische.",
    },
    {
      typ: "p",
      html: "Dabei zählen Bewertungen doppelt. Für Interessenten sind sie die Empfehlung von jemandem ohne geschäftliches Interesse, deshalb glauben sie ihr mehr als jeder Werbeaussage. Und für Google sind Anzahl und Qualität der Rezensionen einer der Faktoren, nach denen das lokale Ranking entsteht. Wie Profil, Bewertungen und Website zusammen deine lokale Sichtbarkeit bestimmen, steht auf der Seite zu <a href=\"/suchmaschinenoptimierung\">Suchmaschinenoptimierung</a>.",
      text: "",
    },
    { typ: "h2", text: "Wann ist der richtige Moment, um zu fragen?" },
    {
      typ: "p",
      text: "Direkt am Ende eines gelungenen Auftrags, wenn die Zufriedenheit am größten ist: bei der Abnahme auf der Baustelle, bei der Übergabe der Schlüssel, nach dem letzten Termin. Nicht drei Wochen später per Rundmail, dann ist der Moment vorbei. Ein guter Satz ist kurz und ehrlich: „Wenn du zufrieden warst, hilft uns eine kurze Bewertung bei Google sehr. Ich schick dir gleich den Link.“ Mehr braucht es nicht.",
    },
    {
      typ: "grafik",
      name: "bewertung-weg",
      text: "Vom fertigen Auftrag zur Bewertung in vier Schritten. Jeder Schritt, den du dem Kunden abnimmst, erhöht die Chance, dass er es wirklich tut. Schematisch.",
    },
    { typ: "h2", text: "Wie machst du es dem Kunden so einfach wie möglich?" },
    {
      typ: "ul",
      items: [
        "Ein direkter Link zum Bewertungsfenster statt „such uns mal bei Google“. Im Unternehmensprofil findest du einen eigenen Link, mit dem Kunden direkt bei der Bewertung landen.",
        "Den Link per WhatsApp oder SMS schicken, noch am selben Tag. Ein Klick auf dem Handy, das ist die niedrigste Hürde.",
        "Einen QR-Code mit demselben Link auf Rechnung, Angebot und Visitenkarte drucken. Wer es vor Ort vergisst, hat ihn später in der Hand.",
        "Einen festen Satz für das ganze Team, damit nicht nur der Chef fragt. Wer auf der Baustelle den letzten Handgriff macht, ist oft der beste Fragende.",
      ],
    },
    {
      typ: "p",
      text: "Frag alle Kunden, nicht nur die, bei denen du sicher bist. Wer gezielt nur die Zufriedenen anspricht und Unzufriedene vorher aussiebt, riskiert Ärger mit Google und bekommt ein geschöntes Bild, dem Leser ohnehin weniger trauen. Ein paar ehrliche vier Sterne mit Text wirken glaubwürdiger als eine makellose Reihe ohne Inhalt.",
    },
    {
      typ: "cta",
      titel: "SEO-Checkliste: drei Textvorlagen für die Bitte um eine Bewertung",
      text: "Lokales SEO für Handwerker in sieben Schritten, mit 30 Prüfpunkten, Vorlagen für die Bewertungsbitte und einem Wochenplan mit 30 Minuten. Kostenlos als PDF.",
      href: "/checkliste-seo",
      label: "Checkliste herunterladen",
    },
    { typ: "h2", text: "Was ist erlaubt, und was verbietet Google?" },
    {
      typ: "ul",
      items: [
        "Erlaubt: fragen, erinnern, den Link schicken, ein QR-Code auf der Rechnung, das ganze Team fragen lassen.",
        "Verboten: Gegenleistungen jeder Art, also Rabatt, Gutschein, Verlosung oder Gratis-Leistung im Tausch gegen eine Bewertung. Google zählt das zu den gefälschten Interaktionen.",
        "Verboten: Gegenleistungen dafür, dass jemand eine negative Bewertung ändert oder löscht.",
        "Verboten: Bewertungen kaufen, von Mitarbeitern, Familie oder Freunden schreiben lassen oder selbst schreiben.",
      ],
    },
    {
      typ: "p",
      text: "Das klingt streng, schützt dich aber auch: Wenn Google ein Muster solcher Bewertungen erkennt, können sie entfernt werden, und das Profil wird für Leser weniger glaubwürdig. Was bleibt, ist der einfachste Weg, und der kostet nichts außer Konsequenz: freundlich fragen, jeden Monat, bei jedem Auftrag.",
    },
    { typ: "h2", text: "Wie wird aus dem Fragen eine Gewohnheit?" },
    {
      typ: "p",
      text: "Indem es Teil des Ablaufs wird, nicht eine Aufgabe, an die man denken muss. Drei Dinge helfen. Erstens ein fester Punkt in der Abschlussroutine: Abnahme, Rechnung, Bewertungslink. Zweitens eine Vorlage im Handy, damit die Nachricht in zehn Sekunden verschickt ist. Drittens ein Blick einmal im Monat: Wie viele Aufträge waren es, wie viele Bewertungen sind gekommen? Wenn die Zahl nicht passt, wird irgendwo nicht gefragt.",
    },
    {
      typ: "p",
      html: "Wer viele Aufträge hat, kann den Ablauf automatisieren: Nach der Rechnung geht eine kurze, persönliche Nachricht mit Link raus, und neue Bewertungen landen als Entwurf für eine Antwort bei dir. So etwas richten wir unter <a href=\"/ki-automatisierung\">KI-Prozesse und Automatisierung</a> ein, die Freigabe bleibt immer bei dir. Wie du auf die Bewertungen antwortest, wenn sie dann kommen, mit acht Vorlagen für Lob und Kritik, steht im Artikel <a href=\"/blog/auf-google-bewertungen-antworten\">Auf Google-Bewertungen antworten</a>.",
      text: "",
    },
    {
      typ: "p",
      html: "Und denk daran, dass Bewertungen nur ein Teil des Bildes sind: Wer nach dem Lesen auf deine Website klickt, muss dort finden, was die Bewertungen versprechen. Ob deine Seite technisch mithält, zeigt der kostenlose <a href=\"/website-check\">Website-Check</a>. Wie das <a href=\"/blog/google-business-profil-optimieren\">Google-Unternehmensprofil</a> insgesamt aufgebaut sein sollte, steht in einem eigenen Artikel.",
      text: "",
    },
    {
      typ: "faq",
      items: [
        { q: "Darf ich Kunden für eine Bewertung belohnen?", a: "Nein. Jede Gegenleistung, ob Rabatt, Gutschein oder Verlosung, verstößt gegen Googles Richtlinien. Das gilt auch, wenn du ausdrücklich eine ehrliche Bewertung erbittest. Fragen und den Link schicken ist erlaubt, belohnen nicht." },
        { q: "Wie viele Bewertungen brauche ich?", a: "Eine feste Zahl gibt es nicht. Wichtiger als die Gesamtzahl ist, dass regelmäßig neue dazukommen und dass sie Text enthalten. Ein Profil mit einer frischen Bewertung pro Monat wirkt lebendiger als eines mit vielen alten." },
        { q: "Was, wenn ein Kunde nicht weiß, wie man bewertet?", a: "Dann hilft der direkte Link: Er führt auf dem Handy sofort zum Bewertungsfenster. Für Kunden ohne Google-Konto ist eine Bewertung nicht möglich, dann ist eine Weiterempfehlung im Bekanntenkreis genauso viel wert." },
        { q: "Soll ich Bewertungen auf meiner Website zeigen?", a: "Ja, aber nur echte und wörtlich übernommene, mit Hinweis auf die Quelle und am besten mit Link zum Profil. So machen wir es auf unserer eigenen Seite. Selbst geschriebene oder geschönte Zitate schaden mehr, als sie nutzen." },
      ],
    },
  ],
  quellen: [
    { text: "Google Unternehmensprofil-Hilfe: Lokales Ranking bei Google verbessern (Anzahl und Bewertung der Rezensionen als Faktor)", url: "https://support.google.com/business/answer/7091?hl=de" },
    { text: "Google Unternehmensprofil-Hilfe: Auf Rezensionen antworten, mit dem Hinweis, dass Anreize für Rezensionen und für das Ändern oder Entfernen negativer Rezensionen als gefälschte Interaktionen verboten sind", url: "https://support.google.com/business/answer/3474122?hl=de" },
  ],
};

export default artikel;
