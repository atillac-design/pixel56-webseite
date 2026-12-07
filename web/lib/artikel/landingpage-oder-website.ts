import type { Artikel } from "@/lib/blog-typen";

// Neu am 7.12.2026 (Blog-Woche 5). Thema aus der Liste im Kurzbriefing.
// Beispiele: Stark ins Neue (Landingpage zur Kursanmeldung, 2025) und die
// eigenen Freebie-Seiten von Pixel56.

const artikel: Artikel = {
  slug: "landingpage-oder-website",
  cover: "c4",
  kategorie: "Website",
  art: "strategie",
  titel: "Landingpage oder Website: Wann lohnt sich was?",
  seoTitel: "Landingpage oder Website: Was lohnt sich?",
  teaser:
    "Eine Website zeigt, wer du bist. Eine Landingpage bringt Besucher zu genau einem Schritt. Wann du welche brauchst, warum Anzeigen fast nie auf die Startseite gehören und wie beide zusammenarbeiten, mit Beispielen aus echten Projekten.",
  lesezeit: 8,
  datum: "2026-12-07",
  intro:
    "„Brauchen wir eine neue Website, oder reicht eine Landingpage?“ Die Frage kommt fast immer dann, wenn eine Kampagne geplant ist oder eine bestehende nicht läuft. Die ehrliche Antwort: Es ist selten entweder oder. Website und Landingpage haben verschiedene Aufgaben, und wer die eine für die Aufgabe der anderen einsetzt, zahlt drauf. Dieser Artikel zeigt, worin sie sich unterscheiden, wann welche den Ausschlag gibt und wie du mit wenig Aufwand prüfst, was dir gerade fehlt.",
  body: [
    { typ: "h2", text: "Was unterscheidet eine Landingpage von einer Website?" },
    {
      typ: "p",
      text: "Eine Website ist dein Schaufenster und dein Nachschlagewerk zugleich. Dazu gehören ein Menü, mehrere Leistungen, eine Seite über das Team, Referenzen, Kontakt, Impressum. Besucher kommen mit ganz unterschiedlichen Fragen und suchen sich ihren eigenen Weg. Das ist gewollt: Wer deinen Betrieb googelt, will sich ein Bild machen, bevor er anruft.",
    },
    {
      typ: "p",
      text: "Eine Landingpage hat genau eine Aufgabe. Diese Seite greift ein Angebot auf, beantwortet die Fragen, die vor genau diesem Schritt kommen, und endet mit einer einzigen Handlung: anfragen, Termin buchen, anmelden, herunterladen. Kein Menü, das ablenkt, keine fünf Leistungen nebeneinander, keine Wege, die woanders hinführen. Damit ersetzt eine Landingpage die Website nicht, sondern ergänzt sie für einen bestimmten Zweck.",
    },
    {
      typ: "grafik",
      name: "landingpage-website",
      text: "Links die Website: viele Wege, Besucher wählen selbst. Rechts die Landingpage: ein Angebot, ein Weg, ein Ziel. Schematisch, keine Messwerte.",
    },
    { typ: "h2", text: "Wann brauchst du eine Website?" },
    {
      typ: "ul",
      items: [
        "Immer als Basis. Wer von dir hört, sei es über eine Empfehlung, eine Anzeige oder das Firmenschild, googelt deinen Namen. Was er dann findet, ist deine Website.",
        "Wenn du bei Google für mehrere Leistungen gefunden werden willst. Jede Leistung braucht eine eigene Seite mit eigenem Titel, sonst weiß Google nicht, wofür du stehst.",
        "Wenn Vertrauen über mehr entsteht als ein Angebot: Team, Referenzen, Bewertungen, Geschichte, Einzugsgebiet.",
        "Wenn du Mitarbeiter suchst. Bewerber prüfen den Betrieb genauso gründlich wie Kunden, oft gründlicher.",
      ],
    },
    {
      typ: "p",
      html: "Eine Website ist auf Dauer angelegt und wächst mit. Gefunden wird sie über die Suche, über Monate und Jahre, und trägt alles, was du sonst machst. Wie wir Websites aufbauen, damit sie Anfragen bringen statt nur gut auszusehen, steht auf der Seite zu <a href=\"/webdesign\">Webdesign</a>.",
      text: "",
    },
    { typ: "h2", text: "Wann ist eine Landingpage die bessere Wahl?" },
    {
      typ: "ul",
      items: [
        "Für jede bezahlte Anzeige. Wer auf „Fassade streichen vor dem Winter“ klickt, soll genau das finden, nicht die Startseite mit allen Leistungen.",
        "Für ein einzelnes Angebot mit Frist: Kurs, Aktion, Veranstaltung, Saisonleistung. Die Seite erklärt Termin, Inhalt und Anmeldung, und sonst nichts.",
        "Für Erstgespräche und Terminbuchung: vom Klick direkt in den Kalender, ohne Mailwechsel.",
        "Für Bewerbungen auf eine bestimmte Stelle: eine Stelle, eine Seite, ein Kurzformular.",
        "Für einen kostenlosen Download gegen eine E-Mail-Adresse. So arbeiten wir selbst, jede unserer Checklisten hat eine eigene Seite.",
      ],
    },
    {
      typ: "p",
      text: "Der Grund ist einfach: Jede Entscheidung, die ein Besucher treffen muss, kostet einen Teil der Besucher. Auf einer Website mit Menü, fünf Leistungen und Blog gibt es Dutzende solcher Entscheidungen. Auf einer guten Landingpage gibt es eine. Wer für Klicks bezahlt, will nicht, dass sie sich auf dem Weg verlaufen.",
    },
    {
      typ: "cta",
      titel: "Landingpages mit genau einem Ziel, gemessen bis zur Anfrage",
      text: "Wir bauen Zielseiten für Kampagnen, Kurse, Termine und Bewerbungen: Text zuerst, mobil zuerst, jede Anfrage der Quelle zugeordnet.",
      href: "/landingpages-funnels",
      label: "So bauen wir Landingpages",
    },
    { typ: "h2", text: "Warum gehören Anzeigen nicht auf die Startseite?" },
    {
      typ: "p",
      html: "Weil die Startseite für alle gemacht ist und die Anzeige für einen. Die Anzeige verspricht etwas Bestimmtes: ein Angebot, einen Ort, einen Vorteil. Die Startseite begrüßt, stellt den Betrieb vor und bietet zehn Wege an. Der Besucher muss die Verbindung selbst herstellen, und viele tun es nicht. Wir sehen das immer wieder in Kampagnen, die übernommen werden: Anzeigen, die auf die allgemeine Startseite führen, waren einer der drei Punkte, die wir in einem Meta-Ads-Projekt zuerst geändert haben. Bei <a href=\"/google-ads\">Google Ads</a> kommt dazu, dass Google die Zielseite selbst bewertet: Passt sie nicht zum Suchbegriff, steigt der Klickpreis.",
      text: "",
    },
    {
      typ: "p",
      html: "Eine Landingpage nimmt das Versprechen der Anzeige auf und löst es ein. Überschrift und erster Satz greifen genau auf, was in der Anzeige stand. Darunter drei bis fünf Fragen, die Kunden vor diesem Schritt immer stellen, Belege wie Fotos, Bewertungen oder ein Projekt, und ein Formular, das auf dem Handy in einer Minute erledigt ist. Wie das bei Facebook- und Instagram-Werbung zusammenspielt, beschreibt der Artikel <a href=\"/blog/meta-ads-mehr-kunden-fur-handwerker-kmu\">Meta Ads für Handwerk und KMU</a>.",
      text: "",
    },
    { typ: "h2", text: "Wie sieht das in einem echten Projekt aus?" },
    {
      typ: "p",
      html: "Für die Bildungsinitiative Stark ins Neue war die Ausgangslage typisch: gute Kurse für Kinder und Familien, aber zu wenige Anmeldungen. Interessenten fanden den Weg zur Anmeldung nicht, und die Kampagnen liefen ohne passende Zielseite. Wir haben eine Landingpage mit genau einem Ziel gebaut, der Kursanmeldung, und die Meta-Ads-Kampagnen darauf abgestimmt. Die Website bleibt daneben bestehen und erklärt, wer hinter der Initiative steht. Das Projekt ist unter <a href=\"/portfolio/stark-ins-neue--webdesign-seo-fur-eine-gemeinnutzige-bildungsinitiative\">Stark ins Neue</a> beschrieben.",
      text: "",
    },
    {
      typ: "bild",
      src: "/bilder/projekt-stark-ins-neue.webp",
      alt: "Landingpage der Bildungsinitiative Stark ins Neue auf einem Laptop, ein Projekt von Pixel56",
      text: "Die Landingpage von Stark ins Neue: ein Angebot, ein Weg, am Ende die Kursanmeldung. Die Website daneben erklärt die Initiative. Kundenprojekt, 2025.",
      quelle: "Pixel56, Kundenprojekt",
    },
    {
      typ: "p",
      html: "Das zweite Beispiel sind wir selbst. Jede unserer Vorlagen hat eine eigene Seite mit einem einzigen Ziel, dem Download. Die <a href=\"/checkliste-seo\">SEO-Checkliste</a> zum Beispiel erklärt, was drin ist, für wen sie gedacht ist und wie du sie benutzt, und endet mit einem Feld für die E-Mail-Adresse. Kein Menü mitten im Text, keine anderen Angebote dazwischen. Die Website drumherum bleibt für alle, die mehr wissen wollen.",
      text: "",
    },
    { typ: "h2", text: "Welche Fragen helfen bei der Entscheidung?" },
    {
      typ: "ul",
      items: [
        "Hast du eine Website, die heute Anfragen bringt, schnell lädt und auf dem Handy funktioniert? Wenn nein: zuerst die Website. Eine Landingpage auf einer schwachen Basis hilft nur der einen Kampagne.",
        "Planst du bezahlte Anzeigen? Wenn ja: Landingpage für jedes beworbene Angebot, auch wenn die Website gut ist.",
        "Gibt es ein Angebot mit Frist oder einen einzelnen Schritt, den du messen willst? Dann Landingpage.",
        "Willst du für mehrere Leistungen bei Google gefunden werden? Dann Leistungsseiten auf der Website, keine einzelnen Landingpages ohne Verbindung zur Seite.",
        "Kannst du messen, woher Anfragen kommen? Wenn nicht, ist das der erste Schritt, egal ob Website oder Landingpage.",
      ],
    },
    {
      typ: "p",
      html: "Wenn du nicht sicher bist, ob deine Website das Fundament trägt, hilft der kostenlose <a href=\"/website-check\">Website-Check</a>: Er prüft in dreißig Sekunden Verschlüsselung, Ladezeit, Titel, Handy-Darstellung und Kontaktwege. Und wenn du es lieber kurz besprechen willst, ist das <a href=\"/kontakt\">Erstgespräch</a> genau dafür da.",
      text: "",
    },
    {
      typ: "faq",
      items: [
        { q: "Kann eine Landingpage auf meiner bestehenden Website liegen?", a: "Ja, und meistens ist das die beste Lösung. Die Seite bekommt eine eigene Adresse auf deiner Domain, ohne Hauptmenü und mit einem Ziel. So profitiert sie vom Vertrauen der Domain, und du brauchst kein zweites System." },
        { q: "Wird eine Landingpage bei Google gefunden?", a: "Das kann passieren, gebaut ist sie aber nicht dafür. Landingpages für Anzeigen werden oft bewusst von der Suche ausgeschlossen, damit sie Leistungsseiten keine Konkurrenz machen. Für die Suche sind die Leistungsseiten deiner Website zuständig." },
        { q: "Wie lang sollte eine Landingpage sein?", a: "So lang wie die Fragen, die vor dem Schritt kommen. Für einen Download reichen wenige Abschnitte, für ein erklärungsbedürftiges Angebot darf es mehr sein. Entscheidend ist, dass jeder Abschnitt zum einen Ziel führt." },
        { q: "Brauche ich für jede Anzeige eine eigene Landingpage?", a: "Für jedes Angebot, nicht für jede Anzeige. Mehrere Anzeigen mit unterschiedlichen Motiven können auf dieselbe Seite führen, solange sie dasselbe versprechen. Ein neues Angebot oder eine neue Zielgruppe bekommt eine eigene Seite." },
      ],
    },
  ],
  quellen: [
    { text: "Google Ads-Hilfe: Qualitätsfaktor und Nutzererfahrung mit der Landingpage", url: "https://support.google.com/google-ads/answer/6167118?hl=de" },
    { text: "Pixel56: Fallstudie Stark ins Neue (Landingpage zur Kursanmeldung, 2025) und Fallstudie Van den Berg Gruppe (Zielseiten statt Startseite, bis 2024)" },
  ],
};

export default artikel;
