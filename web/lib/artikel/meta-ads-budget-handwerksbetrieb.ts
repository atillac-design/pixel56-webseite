import type { Artikel } from "@/lib/blog-typen";

// Neu geschrieben am 7.12.2026 (Blog-Woche 5) und mit dem Zwilling
// `meta-ads-budget-realistisch` zusammengelegt (Weiterleitung in
// next.config.ts). Der Slug bleibt, weil er aus Webflow stammt und bei Google
// bekannt ist. Die Rohfassung nannte Pauschalbeträge; die Seite macht keine
// Preis- und Budgetaussagen, deshalb erklärt der Text die Rechnung, nicht die Summe.

const artikel: Artikel = {
  slug: "meta-ads-budget-handwerksbetrieb",
  cover: "c1",
  kategorie: "Meta-Ads",
  art: "werbung",
  titelbild: { src: "/bilder/content-creative-recruiting.webp", alt: "Social-Media-Anzeigenmotiv aus einer Kampagne von Pixel56" },
  titel: "Meta Ads Budget: Was sollte ein Handwerksbetrieb einplanen?",
  seoTitel: "Meta Ads Budget für Handwerksbetriebe",
  teaser:
    "Nicht die Höhe entscheidet, sondern ob das Budget zur Lernphase passt und lange genug gleichmäßig läuft. Wie du das Werbebudget für Facebook und Instagram selbst herleitest, warum Stop-and-go teuer ist und was neben dem Budget zählt.",
  lesezeit: 8,
  datum: "2026-12-07",
  intro:
    "„Wie viel müssen wir für Meta Ads ausgeben, damit sich das lohnt?“ ist meist die zweite Frage im Erstgespräch, direkt nach „lohnt sich das überhaupt“. Eine Pauschalzahl wäre bequem, aber sie wäre falsch: Was ein Malerbetrieb in der Kleinstadt braucht, ist etwas anderes als das, was eine Bewerberkampagne in der Großstadt braucht. Was es gibt, ist eine Rechnung, die du selbst machen kannst, und ein paar Regeln, die mehr über den Erfolg entscheiden als die Höhe des Budgets. Dieser Artikel erklärt beides.",
  body: [
    { typ: "h2", text: "Warum lässt sich das Budget nicht pauschal beantworten?" },
    {
      typ: "p",
      text: "Weil die Kosten bei Meta nicht vom Betrieb abhängen, sondern von der Auktion. Jede Anzeige konkurriert in jedem Moment mit allen anderen Anzeigen, die dieselben Menschen erreichen wollen. Wie teuer ein Kontakt wird, hängt davon ab, wie groß deine Region ist, wie viele andere dort werben, wie gut dein Motiv ankommt, wie gut die Zielseite ist und welches Ziel du verfolgst. Eine Anfrage über ein Formular ist teurer als ein Klick, eine Bewerbung im Frühjahr anders teuer als im Dezember.",
    },
    {
      typ: "p",
      text: "Wer dir ohne Blick auf diese Punkte eine feste Summe nennt, rät. Seriös ist, die Rechnung offenzulegen, mit einem Testzeitraum zu starten und nach echten Zahlen zu entscheiden. Genau so beschreiben wir es auch im Erstgespräch.",
    },
    { typ: "h2", text: "Was hat die Lernphase mit dem Budget zu tun?" },
    {
      typ: "p",
      html: "Sehr viel. Meta lernt bei jeder neuen Anzeigengruppe, wer auf deine Anzeige reagiert. Solange diese Lernphase läuft, schwanken Ergebnisse und Kosten stark. Als Richtwert nennt Meta rund 50 Ergebnisse innerhalb von sieben Tagen, damit eine Anzeigengruppe die Lernphase verlässt. Ergebnis ist dabei das Ziel, das du der Kampagne gibst, zum Beispiel ein ausgefülltes Formular. Erreicht die Anzeigengruppe das nicht, bleibt sie im Zustand „eingeschränkt lernend“ und arbeitet dauerhaft unter ihren Möglichkeiten. Mehr zum Zusammenspiel von Motiv, Zielseite und Messung steht im Artikel <a href=\"/blog/meta-ads-mehr-kunden-fur-handwerker-kmu\">Meta Ads für Handwerk und KMU</a>.",
      text: "",
    },
    {
      typ: "grafik",
      name: "budget-lernphase",
      text: "Oben ein gleichmäßiges Budget: Die Kampagne verlässt die Lernphase und wird stabil. Unten Stop-and-go: Jeder Neustart beginnt wieder beim Lernen. Schematisch, keine Messwerte.",
    },
    { typ: "h2", text: "Wie rechnest du dein Budget selbst aus?" },
    {
      typ: "p",
      text: "Die Faustformel folgt direkt aus dem Richtwert: Was ein Ergebnis in deiner Kampagne kostet, mal 50, geteilt durch sieben, ergibt das Tagesbudget, das eine Anzeigengruppe braucht, um sauber zu lernen. Die Kosten pro Ergebnis kennst du am Anfang nicht, sie zeigen sich in den ersten ein bis zwei Wochen. Deshalb startest du mit einem Testbudget, liest danach die echten Kosten pro Ergebnis ab und rechnest nach.",
    },
    {
      typ: "p",
      text: "Kommt dabei ein Betrag heraus, den du nicht dauerhaft tragen willst, gibt es drei Stellschrauben, bevor du aufgibst. Erstens weniger Anzeigengruppen: Eine Gruppe mit dem ganzen Budget lernt schneller als drei mit je einem Drittel. Zweitens ein früheres Ziel: Statt auf das ausgefüllte Formular optimiert die Kampagne zunächst auf Aufrufe der Zielseite, das passiert öfter und lernt schneller. Drittens eine größere Zielgruppe: Meta findet die richtigen Menschen in einer breiteren Gruppe oft besser als in einer engen, die du selbst eingegrenzt hast.",
    },
    {
      typ: "ul",
      items: [
        "Kosten pro Ergebnis aus der Testphase ablesen, nicht schätzen.",
        "Mal 50, geteilt durch sieben: Tagesbudget für eine Anzeigengruppe, die lernen soll.",
        "Zu hoch? Weniger Anzeigengruppen, früheres Ziel, breitere Zielgruppe, in dieser Reihenfolge.",
        "Dann mindestens einige Wochen gleichmäßig laufen lassen, bevor du bewertest.",
      ],
    },
    {
      typ: "cta",
      titel: "Wir rechnen dein Budget gemeinsam durch",
      text: "Im Erstgespräch schauen wir auf Angebot, Region und Ziel und legen einen Testzeitraum fest, nach dem du mit echten Zahlen entscheidest. Das Werbekonto bleibt deins.",
      href: "/facebook-meta-ads",
      label: "So arbeiten wir mit Meta Ads",
    },
    { typ: "h2", text: "Warum ist Stop-and-go teurer als ein kleines, gleichmäßiges Budget?" },
    {
      typ: "p",
      text: "Weil jede größere Änderung das Lernen neu startet. Meta nennt ausdrücklich deutliche Budgetänderungen, neue Anzeigen, eine geänderte Zielgruppe und Pausen als Eingriffe, die eine Anzeigengruppe zurück in die Lernphase schicken können. Wer zwei Wochen viel ausgibt, dann abschaltet, weil „noch nichts passiert ist“, und einen Monat später neu startet, bezahlt die Lernphase zweimal und erntet nie. Wir haben genau dieses Muster in einem Kundenprojekt übernommen: Budgets liefen sprunghaft, mal viel, mal gar nichts, und niemand wusste, welcher Euro was brachte. Der erste Schritt war nicht mehr Geld, sondern ein gleichmäßiges Budget mit wöchentlicher Auswertung.",
    },
    {
      typ: "p",
      text: "Wenn du das Budget ändern willst, dann in kleinen Schritten und mit Abstand. Lieber über mehrere Wochen nachjustieren als an einem Tag verdoppeln. Und lieber eine gut laufende Anzeigengruppe behalten und daneben eine neue testen, als die laufende umzubauen.",
    },
    { typ: "h2", text: "Was zählt neben dem Budget noch mehr?" },
    {
      typ: "ul",
      items: [
        "Das Motiv: Bei Meta entscheidet zuerst das Bild oder Video, ob jemand anhält. Aufnahmen aus deinem Betrieb wirken fast immer besser als Stockfotos.",
        "Die Zielseite: Eine Seite für genau das beworbene Angebot, mit einem kurzen Formular. Eine allgemeine Startseite verbrennt einen Teil jedes Budgets.",
        "Die Messung: Anfragen müssen im Werbekonto ankommen, mit Einwilligung der Besucher. Ohne Messung lernt das System auf Klicks statt auf Kunden.",
        "Die Antwortzeit: Wer eine Anfrage am selben Tag beantwortet, macht aus demselben Budget mehr Aufträge als jemand, der drei Tage wartet.",
      ],
    },
    {
      typ: "p",
      html: "Viele Interessenten googeln deinen Betrieb, nachdem sie die Anzeige gesehen haben. Dann zählen Unternehmensprofil, Bewertungen und Website. Die Grundlagen dafür stehen in unserer kostenlosen <a href=\"/checkliste-seo\">SEO-Checkliste</a>. Wie du eine Zielseite für die Anzeige aufbaust, steht unter <a href=\"/landingpages-funnels\">Landingpages und Funnels</a>, und wann sich statt Meta eher <a href=\"/google-ads\">Google Ads</a> lohnen, im Artikel <a href=\"/blog/google-ads-oder-meta-ads\">Google Ads oder Meta Ads</a>.",
      text: "",
    },
    { typ: "h2", text: "Wie trennst du Werbebudget und Betreuung?" },
    {
      typ: "p",
      text: "Zwei Beträge, zwei Zwecke. Das Werbebudget geht direkt an Meta und bezahlt die Auslieferung der Anzeigen. Es bleibt in deinem eigenen Werbekonto, und du siehst jeden Euro. Die Betreuung bezahlt Strategie, Aufbau, Motive und die wöchentliche Optimierung, egal ob du sie selbst machst oder abgibst. Wir weisen sie als festen Monatsbetrag getrennt aus und nehmen keine Prozente vom Werbebudget. Nur wenn beides getrennt sichtbar ist, kannst du am Ende ehrlich ausrechnen, was eine Anfrage gekostet hat und ob sich die Kampagne trägt.",
    },
    {
      typ: "faq",
      items: [
        { q: "Ab welchem Budget lohnt sich Meta Ads für einen Handwerksbetrieb?", a: "Das hängt von Region, Ziel und Motiv ab, deshalb nennen wir keine Pauschalzahl. Entscheidend ist, dass das Budget reicht, damit eine Anzeigengruppe die Lernphase verlassen kann, und dass es mehrere Wochen gleichmäßig läuft. Die Rechnung dafür steht oben im Artikel." },
        { q: "Wie lange sollte ich testen, bevor ich entscheide?", a: "Einige Wochen, nicht einige Tage. In der ersten Woche lernt das System noch, belastbare Zahlen gibt es meist nach drei bis vier Wochen. Wer nach zehn Tagen abschaltet, hat für das Lernen bezahlt und nichts geerntet." },
        { q: "Sollte ich Facebook und Instagram getrennt bewerben?", a: "Meist nicht. Eine gemeinsame Kampagne lässt Meta das Budget dorthin verteilen, wo es wirkt. Getrennte Kampagnen teilen das Budget und verlängern die Lernphase." },
        { q: "Was, wenn das Budget aufgebraucht ist, bevor Ergebnisse kommen?", a: "Dann war es zu kurz oder zu sprunghaft geplant. Besser ein kleineres Budget über einen längeren Zeitraum als ein großes über wenige Tage. Und vorher prüfen, ob Zielseite und Messung stehen, sonst lernt das System auf die falschen Signale." },
      ],
    },
  ],
  quellen: [
    { text: "Meta Business-Hilfe: Lernphase von Anzeigengruppen, Richtwert rund 50 Optimierungsereignisse innerhalb von sieben Tagen, Zustand „eingeschränkt lernend“, wesentliche Änderungen, die die Lernphase neu starten", url: "https://www.facebook.com/business/help" },
    { text: "Pixel56: Fallstudie „Meta Ads mit konstanter Betreuung“ (Van den Berg Gruppe, bis 2024), Stop-and-go-Budgets als Ausgangslage, ohne Kundenzahlen", url: "/portfolio/erstklassige-facebook-werbeanzeigen-fur-ihr-geschaftswachstum" },
  ],
};

export default artikel;
