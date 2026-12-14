import type { Artikel } from "@/lib/blog-typen";

// Neu am 14.12.2026 (Blog-Woche 6). Gegenstück zu
// mehr-google-rezensionen-handwerksbetrieb (Bewertungen bekommen); dieser
// Artikel behandelt das Antworten, mit Vorlagen in du-Form.

const artikel: Artikel = {
  slug: "auf-google-bewertungen-antworten",
  cover: "c5",
  kategorie: "Lokal",
  art: "anleitung",
  titelbild: { src: "/bilder/foto-abend-laptop.webp", alt: "Eine Person sitzt abends am Laptop und schreibt (Stockfoto)" },
  titel: "Auf Google-Bewertungen antworten: Welche Vorlagen helfen?",
  seoTitel: "Auf Google-Bewertungen antworten: Vorlagen",
  teaser:
    "Jede Antwort auf eine Bewertung lesen später Menschen, die überlegen, ob sie dich anrufen. Wie du auf gute, kritische und unfaire Bewertungen antwortest, was du nie schreiben solltest und acht Vorlagen zum Anpassen.",
  lesezeit: 9,
  datum: "2026-12-14",
  intro:
    "Die meisten Betriebe freuen sich über eine neue Fünf-Sterne-Bewertung, klicken auf das Herz und vergessen sie. Bei einer schlechten Bewertung ist es umgekehrt: Man ärgert sich tagelang und antwortet dann im Ärger, oder gar nicht. Beides verschenkt etwas. Antworten auf Bewertungen schreibst du nicht für den Menschen, der bewertet hat, sondern für alle, die danach lesen. Dieser Artikel zeigt, wie eine gute Antwort aufgebaut ist, worauf du bei Kritik achten musst und gibt dir acht Vorlagen, die du in fünf Minuten an deinen Betrieb anpasst.",
  body: [
    { typ: "h2", text: "Warum lohnt es sich, auf Bewertungen zu antworten?" },
    {
      typ: "p",
      html: "Aus drei Gründen. Erstens liest jeder, der deinen Betrieb bei Google findet, nicht nur die Sterne, sondern auch, wie du mit Lob und Kritik umgehst. Eine ruhige, freundliche Antwort auf eine kritische Bewertung überzeugt oft mehr als zehn Fünf-Sterne-Bewertungen ohne Text. Zweitens empfiehlt Google selbst, auf Rezensionen zu antworten, und nennt Anzahl und Qualität der Bewertungen als Faktor für das lokale Ranking. Drittens zeigt eine Antwort, dass hinter dem Profil ein echter Betrieb steht, der sich kümmert. Wie Bewertungen in die lokale Sichtbarkeit einzahlen, erklären wir auf der Seite zu <a href=\"/suchmaschinenoptimierung\">Suchmaschinenoptimierung</a>.",
      text: "",
    },
    {
      typ: "p",
      text: "Die gute Nachricht: Du brauchst dafür keine Agentur und keine Software. Antworten kannst du direkt im Google-Unternehmensprofil, am Rechner oder in der App, sobald dein Profil bestätigt ist. Was du brauchst, ist ein fester Rhythmus und ein paar Bausteine, damit nicht jede Antwort eine halbe Stunde dauert.",
    },
    { typ: "h2", text: "Wie ist eine gute Antwort aufgebaut?" },
    {
      typ: "p",
      text: "Drei Teile, kurz gehalten. Zuerst ein Dank mit Bezug: nicht „Danke für die Bewertung“, sondern „Danke, dass du dir nach dem Dachfenster-Einbau die Zeit genommen hast“. Dann ein konkreter Satz, der zeigt, dass du die Bewertung gelesen hast: worauf du stolz bist, was du mitnimmst, was sich geändert hat. Zum Schluss, wenn es passt, ein nächster Schritt: ein Hinweis auf die Wartung im Frühjahr, ein Gruß an das Team, bei Kritik das Angebot, es persönlich zu klären.",
    },
    {
      typ: "grafik",
      name: "bewertung-antwort",
      text: "Der Aufbau einer Antwort: oben für Lob, unten für Kritik. Drei kurze Bausteine, und der Betrieb klingt wie ein Mensch, nicht wie eine Vorlage.",
    },
    {
      typ: "p",
      text: "Wichtig ist die Länge. Zwei bis vier Sätze reichen fast immer. Lange Antworten wirken bei Lob übertrieben und bei Kritik wie eine Rechtfertigung. Google selbst rät zu kurzen, freundlichen Antworten. Und schreib so, wie du am Telefon sprichst: Wenn du deine Kunden duzt, duzt du auch in der Antwort; wenn du sie siezt, passt du die Vorlagen unten entsprechend an.",
    },
    { typ: "h2", text: "Wie antwortest du auf positive Bewertungen?" },
    {
      typ: "ul",
      items: [
        "Vorlage 1, Lob mit Text: „Hallo [Vorname], danke für die schönen Worte zu [Leistung]. [Mitarbeiter] hat sich besonders über das Lob für [Detail] gefreut. Wenn im Frühjahr [nächster Anlass] ansteht, melde dich gern wieder. Viele Grüße, [dein Name]“",
        "Vorlage 2, Lob für das Team: „Danke, [Vorname]! Das geben wir genau so an [Team oder Mitarbeiter] weiter. Saubere Baustelle und pünktlich fertig, darauf legen wir Wert, schön, dass es angekommen ist. Viele Grüße aus [Ort], [dein Name]“",
        "Vorlage 3, nur Sterne ohne Text: „Danke für die fünf Sterne, [Vorname]! Wir freuen uns, dass du zufrieden warst. Bis zum nächsten Mal, [dein Name]“",
      ],
    },
    {
      typ: "p",
      text: "Ein Tipp für Lob: Nenne in der Antwort ruhig die Leistung und den Ort, wenn es natürlich klingt, etwa „die Badsanierung in Lahnstein“. Das hilft Lesern, die genau das suchen, und macht die Antwort konkret statt austauschbar. Übertreib es aber nicht: Eine Antwort voller Suchbegriffe liest sich wie Werbung, und das merkt jeder.",
    },
    {
      typ: "cta",
      titel: "SEO-Checkliste mit Textvorlagen für Bewertungsbitten",
      text: "Sieben Schritte für lokale Sichtbarkeit, 30 Prüfpunkte und drei Textvorlagen, mit denen du Kunden um eine Bewertung bittest. Kostenlos als PDF.",
      href: "/checkliste-seo",
      label: "Checkliste herunterladen",
    },
    { typ: "h2", text: "Wie antwortest du auf eine kritische Bewertung?" },
    {
      typ: "p",
      text: "Erst schlafen, dann schreiben. Die Antwort auf eine schlechte Bewertung liest niemand so genau wie der nächste Interessent, und er achtet auf einen Punkt: Bleibt der Betrieb ruhig? Wer sich rechtfertigt, den Kunden belehrt oder Details aus dem Auftrag öffentlich ausbreitet, verliert, auch wenn er in der Sache recht hat. Wer Verständnis zeigt, die eigene Sicht in einem Satz sachlich einordnet und anbietet, es persönlich zu klären, gewinnt, auch wenn der Kunde nicht einlenkt.",
    },
    {
      typ: "ul",
      items: [
        "Vorlage 4, berechtigte Kritik: „Hallo [Vorname], danke für deine offene Rückmeldung. Dass [Problem] so gelaufen ist, tut uns leid, das entspricht nicht unserem Anspruch. Wir haben [konkrete Änderung]. Ruf mich gern direkt an unter [Nummer], dann klären wir den Rest persönlich. [Dein Name]“",
        "Vorlage 5, teilweise berechtigt: „Hallo [Vorname], danke, dass du dir die Zeit genommen hast. Mit [Punkt] hast du recht, das nehmen wir mit. Bei [anderer Punkt] sehen wir es etwas anders und würden das gern in Ruhe mit dir besprechen. Erreichbar bin ich unter [Nummer oder E-Mail]. [Dein Name]“",
        "Vorlage 6, Ärger über Wartezeit oder Erreichbarkeit: „Hallo [Vorname], du hast recht, [Wartezeit] ist zu lang. In der Saison kommen wir mit den Rückrufen nicht immer hinterher, daran arbeiten wir. Wenn das Thema noch offen ist, schreib mir direkt per WhatsApp unter [Nummer], dann melde ich mich heute noch. [Dein Name]“",
      ],
    },
    {
      typ: "p",
      text: "Was du nie schreiben solltest: Namen, Adressen, Rechnungsbeträge oder Details aus dem Auftrag, die der Kunde nicht selbst genannt hat. Google weist ausdrücklich darauf hin, keine privaten Daten in Antworten zu nennen und niemanden persönlich anzugreifen. Für Praxen, Kanzleien und Beratungen gilt zusätzlich die Schweigepflicht: Bestätige in der Antwort nicht einmal, dass die Person bei dir Kunde oder Patient war. Eine allgemeine Antwort wie „Solche Rückmeldungen nehmen wir ernst, bitte melde dich direkt bei uns“ ist dort die sichere Wahl.",
    },
    { typ: "h2", text: "Was tust du bei einer unfairen oder falschen Bewertung?" },
    {
      typ: "p",
      text: "Unterscheide zwei Fälle. Fall eins: Die Bewertung ist unangenehm, aber ehrlich gemeint, auch wenn du die Sache anders siehst. Die bleibt stehen, und du antwortest sachlich wie oben. Fall zwei: Die Bewertung verstößt gegen Googles Richtlinien, etwa weil die Person nie Kunde war, weil sie beleidigt, Werbung enthält oder offensichtlich von einem Wettbewerber stammt. Die meldest du im Unternehmensprofil als unangemessen. Google prüft das; eine Garantie auf Löschung gibt es nicht.",
    },
    {
      typ: "ul",
      items: [
        "Vorlage 7, unbekannter Absender: „Hallo, wir finden zu deinem Namen leider keinen Auftrag bei uns. Falls wir etwas übersehen haben, melde dich bitte direkt unter [Nummer oder E-Mail], dann schauen wir uns das gemeinsam an. [Dein Name]“",
        "Vorlage 8, beleidigend oder offensichtlich falsch: „Wir nehmen jede Rückmeldung ernst. Zu dieser Bewertung können wir keinen Auftrag zuordnen und haben sie Google zur Prüfung gemeldet. Bei Fragen erreichst du uns jederzeit unter [Nummer]. [Dein Name]“",
      ],
    },
    {
      typ: "p",
      text: "Ganz wichtig: Biete nie etwas an, damit eine Bewertung geändert oder gelöscht wird, weder einen Rabatt noch eine Gutschrift. Google zählt Gegenleistungen für Bewertungen, auch für das Ändern oder Entfernen negativer Bewertungen, zu den verbotenen gefälschten Interaktionen. Im schlimmsten Fall leidet das ganze Profil darunter.",
    },
    { typ: "h2", text: "Wie schaffst du das im Alltag?" },
    {
      typ: "p",
      html: "Mit einem festen Termin statt Bauchgefühl. Einmal pro Woche, zum Beispiel montags, zehn Minuten im Unternehmensprofil: neue Bewertungen lesen, mit den Vorlagen antworten, kritische Fälle markieren und am nächsten Tag beantworten. Wer mehr Bewertungen bekommt, kann sich Entwürfe vorbereiten lassen. Genau das ist eine der Aufgaben, die wir bei <a href=\"/ki-automatisierung\">KI-Prozessen und Automatisierung</a> einrichten: Die Antwort entsteht als Entwurf im Ton deines Betriebs, du liest, änderst und gibst frei. Kritische Bewertungen beantwortest du immer selbst.",
      text: "",
    },
    {
      typ: "p",
      html: "Und vergiss die andere Seite nicht: Antworten bringen wenig, wenn nur alle paar Monate eine Bewertung kommt. Wie du Kunden zum richtigen Zeitpunkt um eine Bewertung bittest, ohne aufdringlich zu sein, steht im Artikel <a href=\"/blog/mehr-google-rezensionen-handwerksbetrieb\">Mehr Google-Bewertungen als Handwerksbetrieb</a>. Und ob deine Website zu dem passt, was die Bewertungen versprechen, zeigt dir der kostenlose <a href=\"/website-check\">Website-Check</a>.",
      text: "",
    },
    {
      typ: "faq",
      items: [
        { q: "Muss ich auf jede Bewertung antworten?", a: "Nicht zwingend, aber auf alle mit Text und auf jede kritische. Auf reine Sterne-Bewertungen reicht eine kurze Antwort oder gelegentlich gar keine. Wichtiger als Vollständigkeit ist, dass Kritik nie unbeantwortet stehen bleibt." },
        { q: "Wie schnell sollte ich antworten?", a: "Bei Lob innerhalb einer Woche, bei Kritik möglichst innerhalb von ein, zwei Tagen, aber nie im ersten Ärger. Ein fester wöchentlicher Termin sorgt dafür, dass nichts liegen bleibt." },
        { q: "Kann ich eine schlechte Bewertung löschen lassen?", a: "Nur, wenn sie gegen Googles Richtlinien verstößt, etwa weil sie gefälscht, beleidigend oder themenfremd ist. Dann meldest du sie im Unternehmensprofil. Eine ehrliche, aber unangenehme Bewertung bleibt stehen, die beste Antwort ist dann eine ruhige, sachliche Reaktion." },
        { q: "Darf ich Antworten mit KI schreiben lassen?", a: "Als Entwurf ja, als fertige Antwort nein. Lass dir Vorschläge machen, lies jeden Satz und passe ihn an. Bei Kritik und bei allem, was Kundendaten berührt, schreibst du selbst." },
      ],
    },
  ],
  quellen: [
    { text: "Google Unternehmensprofil-Hilfe: Auf Rezensionen antworten (kurz und freundlich antworten, keine privaten Daten nennen, Anreize für Rezensionen sowie für das Ändern oder Entfernen negativer Rezensionen sind verboten)", url: "https://support.google.com/business/answer/3474122?hl=de" },
    { text: "Google Unternehmensprofil-Hilfe: Lokales Ranking bei Google verbessern (Anzahl und Bewertung der Rezensionen als Faktor)", url: "https://support.google.com/business/answer/7091?hl=de" },
  ],
};

export default artikel;
