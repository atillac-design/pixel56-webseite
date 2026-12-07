import type { Artikel } from "@/lib/blog-typen";

// Neu geschrieben am 30.11.2026 (Blog-Woche 4). Ersetzt die Webflow-Rohfassung
// von Mai 2025 („Kundenflut“, „Magie von Meta Ads“, erfundene Prozentzahlen).
// Der Slug bleibt, Google kennt ihn für „meta ads handwerk“ und „facebook
// werbung handwerker“. Beispiel: Kundenprojekt Van den Berg Gruppe (bis 2024).

const artikel: Artikel = {
  slug: "meta-ads-mehr-kunden-fur-handwerker-kmu",
  cover: "c2",
  kategorie: "Meta-Ads",
  art: "werbung",
  hinweis: "meistgelesen",
  titel: "Meta Ads für Handwerk und KMU: Wie kommen daraus Kunden?",
  seoTitel: "Meta Ads für Handwerk und KMU: So kommen Kunden",
  teaser:
    "Facebook- und Instagram-Anzeigen bringen Handwerksbetrieben und kleinen Unternehmen Kunden, aber nicht so, wie die meisten es zuerst versuchen. Für welche Angebote Meta Ads passen, welches Motiv den Daumen stoppt, wohin die Anzeige führen muss und woran du merkst, ob es läuft.",
  lesezeit: 9,
  datum: "2026-11-30",
  intro:
    "Fast jeder Handwerksbetrieb hat es schon einmal probiert: ein Beitrag auf Facebook „beworben“, zwei Wochen gewartet, nichts passiert, Geld weg. Daraus folgt dann der Satz „Meta Ads funktionieren bei uns nicht“. Dabei funktionieren sie, nur nicht so. Facebook und Instagram bringen Kunden, wenn Angebot, Motiv, Zielseite und Messung zusammenpassen und die Kampagne lange genug läuft, dass das System lernen kann. Dieser Artikel zeigt, was anders laufen muss, mit einem Kundenprojekt, bei dem wir genau diese Fehler aufgeräumt haben.",
  body: [
    { typ: "h2", text: "Warum sehen Handwerker bei Meta Ads oft keine Kunden?" },
    {
      typ: "p",
      text: "Weil die erste Kampagne fast immer gleich aussieht: ein Logo oder ein Stockfoto, der Text „Wir sind Ihr Partner für …“, Ziel ist die Startseite, Laufzeit zwei Wochen, Budget mal hoch, mal null. Jeder dieser Punkte sorgt allein dafür, dass nichts passiert. Zusammen sind sie der Grund, warum so viele Betriebe mit Meta Ads schlechte Erfahrungen haben.",
    },
    {
      typ: "p",
      html: "Dazu kommt eine falsche Erwartung. Bei Google sucht jemand aktiv und ruft heute an. Auf Facebook und Instagram sucht niemand. Die Menschen scrollen, und deine Anzeige muss sie unterbrechen, interessieren und zu einem kleinen nächsten Schritt bringen. Das dauert länger, bringt dafür aber Kunden, die Google nie erreicht hätte, weil sie noch gar nicht wussten, dass sie dich brauchen. Welcher Kanal für welches Angebot zuerst dran ist, steht im Artikel <a href=\"/blog/google-ads-oder-meta-ads\">Google Ads oder Meta Ads</a>.",
      text: "",
    },
    { typ: "h2", text: "Für welche Angebote funktionieren Facebook- und Instagram-Anzeigen im Handwerk?" },
    {
      typ: "ul",
      items: [
        "Wunsch-Leistungen, die man sich vornimmt, aber nicht sofort googelt: neues Bad, Küche, Terrasse, Wintergarten, Photovoltaik, Einbauschrank. Die Anzeige erinnert zur richtigen Zeit.",
        "Aktionen mit Frist: Frühjahrs-Check für Heizungen, Rollladen-Aktion vor dem Winter, offene Werkstatt. Eine Frist gibt einen Grund, jetzt zu klicken.",
        "Bekanntheit im Umkreis: Wer deinen Betrieb dreimal im Feed gesehen hat, ruft eher dich an, wenn der Bedarf kommt. Günstig, weil die Zielgruppe klein und nah ist.",
        "Wiederansprache: Wer auf deiner Website war und nicht angefragt hat, sieht danach die passende Anzeige. Die billigsten Anfragen kommen oft hier.",
        "Mitarbeiter: Fachkräfte, die nicht aktiv suchen, erreichst du im Feed. Das ist ein eigenes Thema, dazu mehr unter Mitarbeitergewinnung.",
      ],
    },
    {
      typ: "p",
      html: "Nicht geeignet sind Notdienste und akute Reparaturen. Wer mit dem Rohrbruch im Keller steht, scrollt nicht durch Instagram, sondern googelt. Dafür gibt es <a href=\"/google-ads\">Google Ads</a>. Und schlecht geeignet ist alles, wofür du kein eigenes Bildmaterial hast. Dazu gleich mehr.",
      text: "",
    },
    {
      typ: "grafik",
      name: "meta-ads-kreislauf",
      text: "Eine Meta-Kampagne ist kein Beitrag, den man einmal bewirbt, sondern ein Kreislauf: Angebot, Motiv, Zielseite, Anfrage, Messung, und mit den Daten zurück zum Motiv.",
    },
    { typ: "h2", text: "Welches Motiv stoppt den Daumen?" },
    {
      typ: "p",
      text: "Eins aus deinem Betrieb. Die Baustelle am Freitagnachmittag, das fertige Bad mit dem Vorher-Bild daneben, der Chef, der zwanzig Sekunden in die Handykamera erklärt, warum er bei Dachrinnen immer auch das Fallrohr prüft. Solche Aufnahmen wirken auf Facebook und Instagram fast immer besser als produziertes Material, weil sie aussehen wie der Rest des Feeds. Logos, Stockfotos von lächelnden Models und Flyer-Grafiken werden überscrollt, die Menschen erkennen Werbung in einer Zehntelsekunde.",
    },
    {
      typ: "p",
      text: "Der Text dazu ist kurz: ein Satz zum Problem („Die Heizung läuft, aber die Rechnung tut weh?“), ein Satz zum Angebot, ein Satz zum nächsten Schritt. Nenne den Ort, denn der Ort ist für einen Handwerksbetrieb das stärkste Argument. Ein erfundenes Beispiel, so wie wir es bauen würden: „Malerbetrieb Muster, Neuwied: Wir streichen deine Fassade, bevor der Winter kommt. Termine für Oktober frei. Foto schicken, Preis bekommen.“ Drei Motive je Kampagne, alle paar Wochen gewechselt, damit dieselben Leute nicht immer dasselbe sehen.",
    },
    {
      typ: "bild",
      src: "/bilder/content-creative-abbruch.webp",
      alt: "Social-Media-Anzeigenmotiv mit einem Mitarbeiter eines Abbruchbetriebs in Arbeitskleidung",
      text: "So sieht ein Motiv aus dem Betrieb aus: echter Mitarbeiter, klare Botschaft, kein Logo im Mittelpunkt. Aus einer Bewerberkampagne, für Kundenkampagnen gilt dasselbe Prinzip.",
      quelle: "Pixel56, Kundenprojekt",
    },
    { typ: "h2", text: "Wohin führt die Anzeige?" },
    {
      typ: "p",
      html: "Nicht auf die Startseite. Wer auf „Fassade streichen in Neuwied“ klickt und auf einer Seite landet, die mit „Herzlich willkommen bei Malerbetrieb Muster“ beginnt, ist weg. Die Anzeige führt auf eine Seite, die genau dieses eine Angebot zeigt: drei Sätze, vier Fotos, zwei oder drei Fragen, die Kunden vorher immer stellen, und ein Weg zur Anfrage, der auf dem Handy in einer Minute erledigt ist. Ein Formular mit drei Feldern und Telefonnummer, daneben ein WhatsApp-Knopf. Das ist das Handwerk hinter <a href=\"/landingpages-funnels\">Landingpages und Funnels</a>, und es entscheidet mehr über den Erfolg als jede Einstellung im Werbekonto.",
      text: "",
    },
    {
      typ: "p",
      html: "Rechne damit, dass viele Interessenten nach der Anzeige deinen Betrieb googeln, bevor sie anfragen. Dann zählen Unternehmensprofil, Bewertungen und die Website. Wenn dort Widersprüche stehen oder die letzte Bewertung drei Jahre alt ist, verpufft die beste Anzeige. Die Grundlagen dafür stehen in unserer kostenlosen <a href=\"/checkliste-seo\">SEO-Checkliste</a>, besonders die Schritte zu Profil und Bewertungen.",
      text: "",
    },
    {
      typ: "cta",
      titel: "Meta Ads mit Motiven aus dem Betrieb, Zielseite und Messung bis zur Anfrage",
      text: "Wir bauen Kampagnen für Handwerk und Mittelstand so, dass du nach vier Wochen weißt, was eine Anfrage gekostet hat. Das Werbekonto bleibt deins.",
      href: "/facebook-meta-ads",
      label: "So arbeiten wir mit Meta Ads",
    },
    { typ: "h2", text: "Wie viel Budget, und wie lange muss die Kampagne laufen?" },
    {
      typ: "p",
      html: "Länger, als die meisten denken, und gleichmäßiger. Meta lernt aus jeder Reaktion, wer auf deine Anzeige anspringt. Dafür braucht das System eine Mindestmenge an Ergebnissen in kurzer Zeit; Meta selbst nennt als Richtwert rund 50 Ergebnisse innerhalb von sieben Tagen, bevor eine Anzeigengruppe die Lernphase verlässt. Wer nach zehn Tagen abschaltet oder das Budget jede Woche verdoppelt und halbiert, wirft das System immer wieder auf Anfang. Ein moderates Budget über drei Monate bringt deshalb fast immer mehr als ein hoher Betrag für zwei Wochen. Was realistisch ist und warum wir keine Pauschalzahl nennen, steht im Artikel zum <a href=\"/blog/meta-ads-budget-handwerksbetrieb\">Meta-Ads-Budget</a>.",
      text: "",
    },
    {
      typ: "p",
      text: "Trenne außerdem zwei Beträge: das Werbebudget, das an Meta geht und in deinem Werbekonto bleibt, und die Betreuung, egal ob du sie selbst machst oder abgibst. Nur so siehst du am Ende, was eine Anfrage wirklich gekostet hat.",
    },
    { typ: "h2", text: "Woran merkst du, ob es funktioniert?" },
    {
      typ: "ul",
      items: [
        "Anfragen, nicht Klicks und nicht Reichweite. Formulare, Anrufe und WhatsApp-Nachrichten werden gezählt und dem Werbekonto gemeldet, mit Einwilligung der Besucher.",
        "Kosten pro Anfrage, wöchentlich. Steigen sie, liegt es am Motiv, an der Zielgruppe oder an der Zielseite, in dieser Reihenfolge prüfen.",
        "Qualität der Anfragen: Wer meldet sich, und wird daraus ein Auftrag? Diese Rückmeldung muss zurück in die Steuerung, Zahlen allein reichen nicht.",
        "Frequenz: Wie oft hat dieselbe Person die Anzeige gesehen? Ab einem gewissen Punkt braucht es ein neues Motiv, sonst steigen die Kosten.",
        "Das Werbekonto gehört dir. Budget, Daten und Kampagnen bleiben nachvollziehbar, auch wenn eine Zusammenarbeit endet.",
      ],
    },
    { typ: "h2", text: "Wie sah das in einem echten Projekt aus?" },
    {
      typ: "p",
      html: "Für eine Unternehmensgruppe aus der Region haben wir bis 2024 die Meta-Kampagnen betreut. Der Ausgangspunkt war genau das Muster von oben: Budgets liefen sprunghaft, mal viel, mal gar nichts, der Algorithmus kam nie ins Lernen. Es gab kein sauberes Tracking, niemand wusste, welcher Euro was brachte, und die Anzeigen führten auf die allgemeine Startseite. Wir haben die Kampagnenstruktur neu aufgebaut, die Messung bis zur Anfrage eingerichtet, Anzeigen auf fokussierte Zielseiten geführt und das Budget konstant gehalten, wöchentlich ausgewertet. Die Motive kamen aus dem Betrieb: echte Mitarbeiter im Story- und Feed-Format. Das Projekt steht mit Bildern unter <a href=\"/portfolio/erstklassige-facebook-werbeanzeigen-fur-ihr-geschaftswachstum\">Meta Ads mit konstanter Betreuung</a>; Zahlen nennen wir dort bewusst nicht, weil sie dem Kunden gehören.",
      text: "",
    },
    {
      typ: "p",
      html: "Wenn dir das Material fehlt, ist das kein Grund zu warten. Aus vorhandenen Fotos und kurzen Handyvideos lässt sich mehr machen, als die meisten glauben, und für den Rest kommen wir vorbei. Wie wir Reels und Fotos aus dem Betriebsalltag produzieren, steht unter <a href=\"/social-media-content\">Social Content und Reels</a>. Und wer über Meta Ads nicht Kunden, sondern Kollegen sucht, findet den Ablauf unter <a href=\"/mitarbeitergewinnung\">Mitarbeitergewinnung</a>.",
      text: "",
    },
    {
      typ: "faq",
      items: [
        { q: "Facebook oder Instagram, was ist für Handwerker besser?", a: "Beide laufen über dieselbe Kampagne, Meta verteilt das Budget dorthin, wo es wirkt. Für Angebote an Hausbesitzer über vierzig ist Facebook oft stärker, für Bewerber und jüngere Kunden Instagram. Wir starten meist auf beiden und entscheiden nach Daten." },
        { q: "Brauche ich professionelle Fotos oder Videos?", a: "Nein. Echte Aufnahmen aus dem Betrieb, auch mit dem Handy, wirken im Feed meist besser als produziertes Material. Wichtig sind gutes Licht, ein klarer Bildausschnitt und ein Mensch im Bild." },
        { q: "Wie schnell kommen die ersten Anfragen?", a: "Die ersten Reaktionen kommen oft in der ersten Woche, belastbare Zahlen nach drei bis vier Wochen, wenn das System gelernt hat. Wer nach zehn Tagen abschaltet, hat für das Lernen bezahlt und nichts geerntet." },
        { q: "Kann ich das selbst machen oder brauche ich eine Agentur?", a: "Eine einfache Kampagne mit eigenem Material kannst du selbst aufsetzen, wenn du dir Zielseite und Messung zutraust. Eine Agentur lohnt sich, wenn du mehrere Angebote bewirbst, Bewerber und Kunden parallel suchst oder schlicht keine Zeit für die wöchentliche Auswertung hast." },
      ],
    },
  ],
  quellen: [
    { text: "Meta Business-Hilfe: Die Lernphase von Anzeigengruppen, Richtwert rund 50 Optimierungsereignisse innerhalb von sieben Tagen", url: "https://www.facebook.com/business/help" },
    { text: "Pixel56: Fallstudie „Meta Ads mit konstanter Betreuung“ (Van den Berg Gruppe, Zusammenarbeit bis 2024), ohne Kundenzahlen", url: "/portfolio/erstklassige-facebook-werbeanzeigen-fur-ihr-geschaftswachstum" },
    { text: "Eigene Beobachtung aus Meta-Ads-Projekten von Pixel56, Stand November 2026; der Malerbetrieb Muster ist ein erfundenes Beispiel" },
  ],
};

export default artikel;
