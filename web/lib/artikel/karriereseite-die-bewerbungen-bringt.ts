import type { Artikel } from "@/lib/blog-typen";

// Neu am 16.11.2026 (Blog-Woche 2). Gegenstück zu
// mitarbeiter-finden-social-media: Die Kampagne bringt Interessenten, die
// Karriereseite entscheidet, ob sie sich melden.

const artikel: Artikel = {
  slug: "karriereseite-die-bewerbungen-bringt",
  cover: "c4",
  kategorie: "Website",
  art: "technik",
  titel: "Karriereseite, die Bewerbungen bringt: Was gehört drauf?",
  seoTitel: "Karriereseite, die Bewerbungen bringt",
  teaser:
    "Wer deine Stellenanzeige sieht, schaut sich zuerst deine Website an. Was eine Karriereseite für Handwerk und Mittelstand braucht, damit aus Neugier eine Bewerbung wird, und wie sie bei Google for Jobs auftaucht.",
  lesezeit: 9,
  datum: "2026-11-16",
  intro:
    "Fast jeder Bewerber macht denselben Schritt, bevor er sich meldet: Er sieht eine Anzeige, auf Instagram, bei einer Jobbörse oder am Firmenwagen, und schaut sich dann die Website des Betriebs an. Findet er dort eine Seite „Karriere“ mit dem Satz „Wir freuen uns über Initiativbewerbungen“ und einer E-Mail-Adresse, ist der Moment vorbei. Findet er echte Kollegen, eine klare Stelle, einen Ort und einen Weg, sich in zwei Minuten zu melden, ruft er an. Dieser Artikel zeigt, was auf eine Karriereseite gehört, in welcher Reihenfolge, und welche Fehler die meisten Bewerber kosten.",
  body: [
    { typ: "h2", text: "Warum braucht ein Betrieb überhaupt eine eigene Karriereseite?" },
    {
      typ: "p",
      text: "Weil jede andere Maßnahme auf sie zuläuft. Die Anzeige bei der Jobbörse, die Bewerberkampagne auf Social Media, das Schild am Bauzaun, die Empfehlung eines Mitarbeiters: Am Ende googelt der Interessent den Betrieb. Was er dort findet, entscheidet, ob er sich meldet. Eine Karriereseite ist kein Selbstzweck, sondern der Ort, an dem aus Neugier eine Bewerbung wird.",
    },
    {
      typ: "p",
      text: "Dazu kommt Google selbst. Wer „Job Dachdecker Koblenz“ oder „Bürokraft Teilzeit Neuwied“ sucht, sieht oben einen eigenen Kasten mit Stellen, Google for Jobs. Dort erscheinen Stellen, die als strukturierte Daten ausgezeichnet sind, und zwar auch die von kleinen Betrieben, wenn ihre Karriereseite das richtig macht. Ohne eigene Seite stehst du dort nur über Jobbörsen, die du bezahlst.",
    },
    {
      typ: "grafik",
      name: "karriereseite-aufbau",
      text: "Der Aufbau einer Karriereseite, wie ein Bewerber sie auf dem Handy liest: von oben nach unten, mit dem Kontakt immer in Reichweite.",
    },
    { typ: "h2", text: "Was muss ganz oben stehen?" },
    {
      typ: "p",
      text: "Oben steht, was ein Bewerber in drei Sekunden wissen will: Welche Stellen sind offen, wo ist der Arbeitsplatz, und wie melde ich mich? Kein Leitbild, keine Firmengeschichte, kein Foto vom Gebäude. Ein Satz wie „Wir suchen Dachdecker und Helfer für unsere Baustellen zwischen Koblenz und Neuwied. Bewerbung in zwei Minuten, ohne Anschreiben.“ sagt mehr als jede Hochglanz-Überschrift.",
    },
    {
      typ: "p",
      text: "Der Ort ist dabei das unterschätzteste Argument. Fachkräfte wechseln selten wegen hundert Euro mehr, aber oft wegen einer halben Stunde weniger Fahrzeit. Wer den Einsatzort klar nennt, holt genau die Leute ab, für die der Weg zu dir kürzer ist als zum jetzigen Arbeitgeber.",
    },
    { typ: "h2", text: "Wie sollte eine einzelne Stelle beschrieben sein?" },
    {
      typ: "ul",
      items: [
        "Titel, den Menschen suchen: „Dachdecker (m/w/d)“ statt „Mitarbeiter Dachtechnik“, „Bürokraft Teilzeit“ statt „Office-Allrounder“.",
        "Einsatzort und Arbeitszeit in der ersten Zeile, nicht im letzten Absatz.",
        "Drei bis fünf Sätze zum Alltag: Wie sieht ein normaler Tag aus, mit wem arbeitest du, was ist anders als woanders.",
        "Was du bietest, konkret: Firmenwagen, feste Arbeitszeiten, Werkzeug, Weiterbildung. Ohne Floskeln wie „attraktive Vergütung“, die jeder schreibt.",
        "Was du erwartest, ehrlich und kurz. Lieber drei echte Anforderungen als zehn Wunschpunkte, die gute Leute abschrecken.",
        "Eine eigene Seite pro Stelle, damit sie bei Google einzeln gefunden und verlinkt werden kann.",
      ],
    },
    {
      typ: "p",
      text: "Ein Gehaltsrahmen ist kein Muss, wirkt aber. Wer eine Spanne nennt, spart sich Gespräche, die am Ende am Geld scheitern, und zeigt, dass er nichts zu verstecken hat. Entscheide das bewusst, nicht aus Gewohnheit.",
    },
    {
      typ: "cta",
      titel: "Mitarbeitergewinnung mit Pixel56",
      text: "Karriereseite, Bewerberkampagne auf Instagram und Facebook, Kurzformular mit Rückruf-Ablauf: alles aus einer Hand, für Handwerk, Pflege, Logistik und Mittelstand.",
      href: "/mitarbeitergewinnung",
      label: "So läuft Mitarbeitergewinnung",
    },
    { typ: "h2", text: "Wie zeigst du, wie es bei dir wirklich ist?" },
    {
      typ: "p",
      text: "Mit Menschen, nicht mit Werten. Ein kurzes Video, in dem ein Geselle sagt, warum er seit Jahren dabei ist, überzeugt mehr als eine Seite mit „Teamgeist, Wertschätzung, Zusammenhalt“. Drei, vier Fotos aus dem echten Alltag: die Werkstatt, der Firmenwagen, das Frühstück auf der Baustelle, das Büro. Mit dem Handy aufgenommen reicht völlig, solange es echt ist.",
    },
    {
      typ: "p",
      text: "Stockfotos von lachenden Teams in Glasbüros schaden eher. Jeder Bewerber erkennt sie, und die Frage im Kopf lautet dann: Warum zeigen die nicht ihre eigenen Leute? Wenn du noch keine Bilder hast, ist ein halber Drehtag die beste Investition in die Mitarbeitergewinnung, die du machen kannst. Dasselbe Material funktioniert auch für Anzeigen und für Social Media.",
    },
    { typ: "h2", text: "Wie einfach muss die Bewerbung sein?" },
    {
      typ: "p",
      text: "So einfach wie eine Nachricht. Für die meisten Stellen im Handwerk und in der Pflege reichen Name, Telefonnummer, gewünschte Stelle und eine freiwillige Zeile „Was sollten wir über dich wissen?“. Kein Anschreiben, kein Lebenslauf als Pflicht, keine Registrierung. Wer möchte, kann Unterlagen anhängen. Wer nicht, wird angerufen.",
    },
    {
      typ: "p",
      html: "Daneben gehören WhatsApp und eine Telefonnummer mit Namen: „Ruf Thomas an, er ist für die Baustellen zuständig“ senkt die Hürde mehr als jede E-Mail-Adresse. (Der Name ist hier ein Beispiel.) Wichtig ist, was danach passiert: Rückruf am selben Tag, sonst ist der Bewerber beim nächsten Betrieb. Wie man das organisiert und wo eine automatische erste Antwort hilft, steht in unserer <a href=\"/checkliste-ki-agenten\">KI-Agenten-Checkliste</a>.",
      text: "",
    },
    { typ: "h2", text: "Wie kommt deine Stelle zu Google for Jobs?" },
    {
      typ: "p",
      text: "Über eine unsichtbare Auszeichnung im Seitencode, die Google „JobPosting“ nennt. Sie sagt der Suchmaschine: Das ist eine Stelle, mit diesem Titel, an diesem Ort, seit diesem Datum, in Vollzeit oder Teilzeit, bei diesem Arbeitgeber. Google beschreibt in seiner Hilfe genau, welche Angaben Pflicht sind. Fehlt eine, erscheint die Stelle nicht im Jobs-Kasten.",
    },
    {
      typ: "p",
      html: "Drei Dinge sind dabei wichtig: Jede Stelle braucht eine eigene Seite. Die Auszeichnung muss zu dem passen, was sichtbar auf der Seite steht. Und besetzte Stellen müssen offline gehen oder ein Ablaufdatum bekommen, sonst wertet Google die Seite ab. Das ist Handwerk für die <a href=\"/webdesign\">Website-Technik</a>, kein Hexenwerk, aber es muss jemand sauber pflegen.",
      text: "",
    },
    { typ: "h2", text: "Welche Fehler kosten die meisten Bewerber?" },
    {
      typ: "ul",
      items: [
        "Die Karriereseite ist auf dem Handy kaum bedienbar. Die meisten Bewerber kommen von einer Anzeige auf dem Handy und bleiben dort.",
        "Nur „Initiativbewerbung an info@…“ statt konkreter Stellen. Wer nicht weiß, ob du ihn suchst, meldet sich nicht.",
        "Stellen, die längst besetzt sind, stehen noch online. Das wirkt nachlässig und verärgert Bewerber, die sich umsonst melden.",
        "Keine Antwort binnen Tagen. Der beste Bewerber ist nach einer Woche weg.",
        "Die Seite ist im Menü versteckt. „Karriere“ gehört in die Hauptnavigation oder zumindest gut sichtbar in den Fuß jeder Seite.",
      ],
    },
    {
      typ: "p",
      html: "Ob deine Website technisch sauber ist, schnell lädt und auf dem Handy funktioniert, prüft unser <a href=\"/website-check\">Website-Check</a> in dreißig Sekunden. Für die Reichweite davor, also damit überhaupt jemand auf die Seite kommt, ist eine Bewerberkampagne der schnellste Weg. Wie die aufgebaut ist, steht in unserem Artikel <a href=\"/blog/mitarbeiter-finden-social-media\">Mitarbeiter finden über Social Media</a>.",
      text: "",
    },
    {
      typ: "faq",
      items: [
        { q: "Reicht eine Seite für alle offenen Stellen?", a: "Als Übersicht ja, aber jede Stelle braucht zusätzlich eine eigene Unterseite. Nur so kann Google sie einzeln finden, im Jobs-Kasten zeigen und du kannst in Anzeigen direkt auf die passende Stelle verlinken." },
        { q: "Müssen wir das Gehalt angeben?", a: "Nein, aber eine Spanne hilft. Sie spart Gespräche, die am Geld scheitern, und wirkt ehrlich. Wenn du sie nennst, dann realistisch und für die konkrete Stelle." },
        { q: "Brauchen wir ein Bewerbermanagement-System?", a: "Für kleine und mittlere Betriebe meist nicht. Ein Kurzformular, das per E-Mail und WhatsApp an eine verantwortliche Person geht, plus ein fester Rückruf-Ablauf reicht. Wichtiger als Software ist, dass jemand am selben Tag zurückruft." },
        { q: "Wie oft sollten wir die Karriereseite pflegen?", a: "Immer dann, wenn sich eine Stelle ändert, und einmal im Monat ein kurzer Blick: Sind alle Stellen noch offen, stimmen Bilder und Ansprechpartner? Veraltete Stellen schaden mehr als gar keine." },
      ],
    },
  ],
  quellen: [
    { text: "Google Search Central: Strukturierte Daten für Stellenangebote (JobPosting), Pflicht- und empfohlene Angaben", url: "https://developers.google.com/search/docs/appearance/structured-data/job-posting" },
    { text: "Eigene Beobachtung aus Recruiting-Projekten von Pixel56, Stand November 2026; keine Garantie für Bewerberzahlen" },
  ],
};

export default artikel;
