/**
 * Zentrale Daten für Projekt-Fallstudien (/projekte + /projekte/<slug>).
 * Texte sind erste Fassungen — Feinschliff folgt im finalen Text-Durchgang.
 * Später pflegbar über das CMS (Sanity), Struktur ist darauf vorbereitet.
 */

export type Stimme = {
  text: string;
  name: string;
  rolle: string;
  img?: string;
};

/** Ausgangslage für den Vorher-nachher-Vergleich, schematisch dargestellt (kein Screenshot). */
export type VorherArt = "keine-website" | "veraltet" | "social";

export type Fallstudie = {
  slug: string;
  kunde: string;
  branche: string;
  jahr: string;
  tags: string[];
  /** Live-Adresse des Kundenauftritts, wird als Link auf der Detailseite gezeigt. */
  website?: string;
  /** Karten-/Hero-Bild (Pfad unter public/). Ohne Bild: abstraktes Browser-Mockup. */
  bild?: string;
  /** Screenshot des alten Auftritts (Pfad unter public/) für den Vorher-nachher-Vergleich; braucht auch `bild`. */
  vorher?: string;
  /** Alternativ zur Datei: Ausgangslage als neutrale Skizze. Wird ignoriert, wenn `vorher` gesetzt ist. */
  vorherArt?: VorherArt;
  /** Weitere Einblicke auf der Detailseite. */
  galerie?: string[];
  /** Galeriebilder sind hochkant (3:4), z. B. Plakate oder Verpackungen. */
  galerieHochkant?: boolean;
  /** Galerie zeigt Anzeigenmotive unbeschnitten im Originalformat (Story 9:16 neben Feed 1:1). */
  galerieAnzeigen?: boolean;
  /** Alternativtexte je Galeriebild, gleiche Reihenfolge wie `galerie`. */
  galerieAlt?: string[];
  /** Bildunterschrift zum ersten Galeriebild, z. B. wenn es ein Beispiel aus einem anderen Projekt ist. */
  galerieHinweis?: string;
  /** Reel/Video für die Detailseite (hochkant, MP4). */
  video?: string;
  /** Vorschaubild zum Video (Pfad unter public/). */
  videoPoster?: string;
  /** Kurze Einordnung zum Video, z. B. wo und wofür gedreht wurde. */
  videoHinweis?: string;
  logo?: string;
  /** Farb-Variante für Karten ohne Bild (ic-1 … ic-8). */
  variant: string;
  titel: string;
  teaser: string;
  problem: { titel: string; text: string; punkte: string[] };
  loesung: { titel: string; text: string; punkte: string[] };
  ergebnis?: { statNum?: string; statLabel?: string; text: string };
  stimme?: Stimme;
};

export const fallstudien: Fallstudie[] = [
  {
    slug: "stark-ins-neue",
    kunde: "Stark ins Neue gGmbH",
    branche: "Bildung & Non-Profit",
    jahr: "2025",
    tags: ["Meta Ads", "Landingpage", "Webdesign"],
    bild: "/bilder/projekt-stark-ins-neue.webp",
    galerie: ["/bilder/projekt-stark-ins-neue-2.webp", "/bilder/projekt-stark-ins-neue-3.webp", "/bilder/projekt-stark-ins-neue-4.webp"],
    logo: "/bilder/kunde-stark-ins-neue.webp",
    variant: "ic-3",
    titel: "Vertrauen und Wirkung für eine Bildungsinitiative",
    teaser:
      "Neue Landingpage und laufende Meta-Ads-Betreuung für eine gemeinnützige Organisation im Bereich mentale Gesundheit — mit klarer Nutzerführung zur Kursanmeldung.",
    problem: {
      titel: "Gute Kurse, zu wenig Anmeldungen",
      text: "Die Angebote von Stark ins Neue helfen Kindern und Familien — aber online kamen sie nicht an. Interessenten fanden den Weg zur Anmeldung nicht, Kampagnen liefen ohne passende Zielseite.",
      punkte: [
        "Anzeigen führten auf allgemeine Seiten statt auf ein klares Angebot",
        "Anmeldestrecke mit unnötigen Zwischenschritten",
        "Wirkung der Kampagnen kaum messbar",
      ],
    },
    loesung: {
      titel: "Eine Landingpage mit genau einem Ziel",
      text: "Wir haben eine fokussierte Landingpage gebaut, die Besucher ohne Umwege zur Kursanmeldung führt — und die Meta-Ads-Kampagnen darauf abgestimmt, DSGVO-konform und laufend optimiert.",
      punkte: [
        "Fokussierte Anmeldestrecke ohne Ablenkung",
        "Meta-Ads-Kampagnen mit sauberem Tracking",
        "Laufende Betreuung und Auswertung statt Einmal-Setup",
      ],
    },
    ergebnis: {
      text: "Kursangebot, Anmeldestrecke und begleitende Kampagnen sind in einem konsistenten Auftritt verbunden.",
    },
    stimme: {
      text: "Endlich zeigen sich unsere Kurse auch online. Die Zusammenarbeit ist unkompliziert und auf Augenhöhe — man merkt, dass hier jemand mitdenkt.",
      name: "Margarete Wolf",
      rolle: "Gründerin, Stark ins Neue gGmbH",
      img: "/bilder/person-margarita-wolf.webp",
    },
  },
  {
    slug: "main-sprache",
    kunde: "Main-Sprache",
    branche: "Bildung & Sprache",
    jahr: "2026",
    tags: ["Webdesign", "Logo", "Landingpage", "Domain & Hosting"],
    website: "https://main-sprache.de",
    bild: "/bilder/projekt-main-sprache.webp",
    galerie: ["/bilder/projekt-main-sprache-2.webp", "/bilder/projekt-main-sprache-3.webp", "/bilder/projekt-main-sprache-4.webp"],
    galerieAlt: [
      "Leistungsbereich von main-sprache.de mit sechs Karten von Deutsch als Fremdsprache bis Inklusion",
      "Sprachniveau zum Antippen auf main-sprache.de, von der Alphabetisierung über A1 bis C2",
      "Drei Handy-Ansichten von main-sprache.de: Startseite, Leistungen und häufige Fragen",
    ],
    variant: "ic-1",
    titel: "Eine klare Richtung für Sprachunterricht in Frankfurt",
    teaser:
      "Logo, Domain, Hosting und eine komplette One-Page-Website für eine Sprachlehrerin und Lernberaterin in Frankfurt am Main: sechs Angebote klar sortiert, Sprachniveau zum Antippen und eine Anfrage für das kostenlose Erstgespräch.",
    problem: {
      titel: "Viel Angebot, noch kein Auftritt",
      text: "Deutsch als Fremd- und Zweitsprache, Kurse bis C2, Alphabetisierung, Nachhilfe, Lern- und Entwicklungsberatung und Inklusion, für Kinder, Jugendliche und Erwachsene: Das Angebot von Main-Sprache ist breit. Gebraucht wurde ein Auftritt, der das in Sekunden verständlich macht und Interessenten direkt zum kostenlosen Erstgespräch führt, dazu ein Logo, eine eigene Domain und eine Technik, um die sich die Inhaberin nicht kümmern muss.",
      punkte: [
        "Sechs Leistungen für drei Altersgruppen, ohne dass es unübersichtlich wird",
        "Logo, Domain und Website mussten neu entstehen",
        "Ein Weg zum Erstgespräch, der auch auf dem Handy funktioniert",
      ],
    },
    loesung: {
      titel: "Logo, Website und Technik aus einer Hand",
      text: "Logo, Design, Texte und Technik sind gemeinsam mit der Inhaberin entstanden, Domain und Hosting haben wir eingerichtet. Die Seite führt in einer festen Reihenfolge durch das Angebot: Leistungen, Methode, Sprachniveau, für wen, Ablauf, über mich, häufige Fragen und Kontakt.",
      punkte: [
        "Logo mit Kompass: Sprache öffnet Wege, die Lehrerin zeigt die Richtung",
        "Sechs Leistungen als Karten mit kurzer Erklärung und Stichworten",
        "Sprachniveau zum Antippen, von der Alphabetisierung über A1 bis C2, jede Stufe in einem Satz erklärt",
        "Ablauf in vier Schritten vom kostenlosen Erstgespräch bis zur laufenden Begleitung",
        "Anfrageformular mit Thema, Zielgruppe und Format, damit das Erstgespräch vorbereitet ist",
        "Domain, Hosting und Technik eingerichtet, die Inhaberin muss sich um nichts kümmern",
      ],
    },
    ergebnis: {
      text: "Seit November 2026 online: ein ruhiger, klarer Auftritt, der ein breites Angebot verständlich macht und auf jedem Gerät zum Erstgespräch führt.",
    },
  },
  {
    slug: "ma-transporte",
    vorherArt: "veraltet",
    kunde: "M&A Transporte GmbH",
    branche: "Transport & Logistik",
    jahr: "seit 2019",
    tags: ["Webdesign", "Social Media", "Meta Ads"],
    bild: "/bilder/projekt-ma-transporte.webp",
    variant: "ic-2",
    titel: "Dienstleistungsqualität digital sichtbar gemacht",
    teaser:
      "Neue, repräsentative Website plus laufender Social-Media-Content und Meta-Ads-Kampagnen für ein Transportunternehmen — eine Zusammenarbeit, die seit Jahren läuft.",
    problem: {
      titel: "Starke Leistung, unsichtbar im Netz",
      text: "M&A Transporte bewegt anspruchsvolle Güter — bis hin zu Gefahrgut. Doch der digitale Auftritt spiegelte die Professionalität des Betriebs nicht wider und brachte weder Kunden- noch Bewerberanfragen.",
      punkte: [
        "Veralteter Auftritt ohne klare Leistungsdarstellung",
        "Keine Präsenz auf Social Media",
        "Neukunden kamen fast nur über Empfehlungen",
      ],
    },
    loesung: {
      titel: "Website, Content und Kampagnen aus einer Hand",
      text: "Wir haben eine klar strukturierte Website gebaut, die die Spezialleistungen sichtbar macht — und betreuen seitdem Social-Media-Content und Meta-Ads-Kampagnen, alles aufeinander abgestimmt.",
      punkte: [
        "Website mit klarer Leistungs- und Fuhrpark-Darstellung",
        "Laufende Social-Media-Betreuung mit echtem Content",
        "Meta-Ads-Kampagnen für Kunden- und Mitarbeitergewinnung",
      ],
    },
    ergebnis: {
      text: "Eine klar strukturierte Leistungswebsite und laufender Social-Media-Content zeigen den Betrieb und seine Arbeit. Die Zusammenarbeit läuft seit 2019.",
    },
    stimme: {
      text: "Seit Jahren derselbe Ansprechpartner, immer erreichbar, alles aus einer Hand — Website, Content, Kampagnen. Das findet man selten.",
      name: "Mithat Akgün",
      rolle: "M&A Transporte GmbH",
      img: "/bilder/person-mithat-akguen.webp",
    },
  },
  {
    slug: "van-den-berg",
    kunde: "Van den Berg Gruppe",
    branche: "Dienstleistung",
    jahr: "bis 2024",
    tags: ["Meta Ads", "Recruiting", "Landingpage", "Betreuung"],
    bild: "/bilder/projekt-van-den-berg.webp",
    galerie: [
      "/bilder/projekt-van-den-berg-anzeige-baggerfahrer.webp",
      "/bilder/projekt-van-den-berg-anzeige-abbruchhelfer.webp",
      "/bilder/projekt-van-den-berg-anzeige-buerokraefte.webp",
    ],
    galerieAnzeigen: true,
    galerieAlt: [
      "Recruiting-Anzeige der Van den Berg Gruppe im Story-Format: Wir suchen Baggerfahrer:in, Fachrichtung Abbruch in Vollzeit",
      "Recruiting-Anzeige der Van den Berg Gruppe im Feed-Format: Du setzt alles auf Abbruch? Bewirb dich jetzt als Abbruchhelfer (m/w/d), unbefristet, Festeinstellung, Andernach",
      "Recruiting-Anzeige der Van den Berg Gruppe im Story-Format: Wir suchen Bürokräfte (m/w/d), Vollzeitstelle",
    ],
    galerieHinweis: "Drei Motive aus der Recruiting-Kampagne: Baggerfahrer:in und Bürokräfte im Story-Format, Abbruchhelfer als Feed-Motiv.",
    logo: "/bilder/kunde-vandenberg.png",
    variant: "ic-4",
    titel: "Meta Ads mit konstanter Betreuung",
    teaser:
      "Kampagnenaufbau mit konstantem Budget, Steuerung nach Datenlage und regelmäßiger Auswertung. Zusammenarbeit bis 2024.",
    problem: {
      titel: "Werbebudget ohne klare Linie",
      text: "Kampagnen liefen sprunghaft: mal viel Budget, mal gar nichts. Der Algorithmus kam nie ins Lernen, Ergebnisse waren nicht vorhersehbar und niemand wusste, welcher Euro was brachte.",
      punkte: [
        "Stop-and-go-Budgets statt Konstanz",
        "Kein sauberes Conversion-Tracking",
        "Anzeigen führten auf die allgemeine Startseite",
      ],
    },
    loesung: {
      titel: "Konstanz, Tracking, passende Zielseiten",
      text: "Wir haben die Kampagnenstruktur neu aufgebaut, sauberes Tracking eingerichtet und Anzeigen auf fokussierte Zielseiten geführt — mit konstantem Budget und regelmäßiger Optimierung anhand echter Daten.",
      punkte: [
        "Neu strukturierte Meta-Ads-Kampagnen mit Conversion-Tracking",
        "Recruiting-Anzeigen für Abbruchhelfer, Baggerfahrer:in und Bürokräfte im Story- und Feed-Format",
        "Fokussierte Landingpage statt allgemeiner Startseite",
        "Budget-Steuerung nach Datenlage, wöchentlich ausgewertet",
      ],
    },
    ergebnis: {
      text: "Kampagnenstruktur, Conversion-Tracking und Zielseiten wurden aufeinander abgestimmt und bis zum Ende der Zusammenarbeit 2024 regelmäßig ausgewertet.",
    },
    stimme: {
      text: "Wir haben nicht mehr Budget verbrannt. Wir haben konstant gearbeitet — und das hat gereicht.",
      name: "Van den Berg Gruppe",
      rolle: "Betreuung bis 2024",
    },
  },
  {
    slug: "gm-dachdecker",
    vorherArt: "keine-website",
    kunde: "GM-Dachdecker Meisterbetrieb",
    branche: "Handwerk & Bau",
    jahr: "2023",
    tags: ["Webdesign", "Karriereportal", "Recruiting"],
    bild: "/bilder/projekt-gm-dachdecker.webp",
    galerie: ["/bilder/ads-recruiting-kampagne.webp", "/bilder/gm-dachdecker-bewertung.webp"],
    galerieHinweis:
      "Beispiel-Creative aus der Recruiting-Kampagne für die Van den Berg Gruppe: So sieht Mitarbeitergewinnung für Handwerksbetriebe im Feed aus.",
    variant: "ic-1",
    titel: "Handwerkskunst digital erlebbar gemacht",
    teaser:
      "Neue Website inklusive Karriereportal — Bewerber laden ihre Unterlagen direkt hoch, ohne E-Mail-Programm. Dazu Meta-Ads-Kampagnen zur Bewerbergewinnung.",
    problem: {
      titel: "Volle Auftragsbücher, leere Bewerbermappe",
      text: "Der Meisterbetrieb hatte genug Arbeit, aber zu wenig Hände. Stellenausschreibungen liefen ins Leere, und der Bewerbungsweg per E-Mail schreckte gerade jüngere Kandidaten ab.",
      punkte: [
        "Kaum Bewerbungen trotz ausgeschriebener Stellen",
        "Bewerbung nur umständlich per E-Mail möglich",
        "Website ohne Einblick in den Betrieb",
      ],
    },
    loesung: {
      titel: "Karriereportal mit Direkt-Upload",
      text: "Wir haben die Website neu gebaut — mit einem Karriereportal, über das Bewerber ihre Unterlagen in wenigen Minuten direkt hochladen. Ergänzt um Meta-Ads-Kampagnen, die passende Kandidaten gezielt ansprechen.",
      punkte: [
        "Neue Website mit echtem Einblick in den Betrieb",
        "Bewerbungs-Upload ohne E-Mail-Programm und ohne Umwege",
        "Recruiting-Kampagnen über Meta Ads",
      ],
    },
    ergebnis: {
      text: "Die neue Website zeigt den Meisterbetrieb und führt Bewerber über einen direkten Weg zum Karriereportal.",
    },
    stimme: {
      text: "Von der ersten Idee bis zum Livegang alles aus einer Hand — schnell, unkompliziert, top Ergebnis. Endlich bekommen wir Bewerbungen.",
      name: "GM-Dachdecker",
      rolle: "Meisterbetrieb",
    },
  },
  {
    slug: "dachdecker-region-koblenz",
    vorherArt: "keine-website",
    kunde: "Dachdeckerbetrieb aus der Region Koblenz",
    branche: "Handwerk & Bau",
    jahr: "2024",
    tags: ["Webdesign"],
    bild: "/bilder/projekt-dachdecker-leistungen.webp",
    galerie: ["/bilder/projekt-dachdecker-start.webp", "/bilder/projekt-dachdecker-projekte.webp"],
    galerieAlt: ["Startseite der Dachdecker-Website: Einstieg mit Foto, Kurzvorstellung und Leistungsübersicht", "Projektgalerie der Dachdecker-Website mit Fotos von Steildach, Flachdach und Gauben"],
    galerieHinweis: "Der Betrieb möchte nicht namentlich genannt werden, deshalb zeigen wir Ausschnitte ohne Logo.",
    variant: "ic-4",
    titel: "Ein Dachdecker-Auftritt, der Vertrauen baut",
    teaser:
      "Neue Website für einen Dachdeckerbetrieb — klare Leistungsdarstellung, starke Bildsprache und ein direkter Weg zur Anfrage.",
    problem: {
      titel: "Ohne Auftritt keine Vergleichbarkeit",
      text: "Wer einen Dachdecker sucht, vergleicht online — und entscheidet in Sekunden. Dem Betrieb fehlte ein Auftritt, der die Qualität der Arbeit sichtbar macht und Anfragen einsammelt.",
      punkte: [
        "Keine zeitgemäße Website als Anlaufstelle",
        "Leistungen für Interessenten nicht auf einen Blick erkennbar",
        "Anfragen kamen nur über Telefon und Empfehlung",
      ],
    },
    loesung: {
      titel: "Klare Struktur, direkte Anfragewege",
      text: "Wir haben eine Website gebaut, die die Leistungen klar strukturiert zeigt, mobil perfekt funktioniert und Besucher ohne Umwege zur Kontaktaufnahme führt.",
      punkte: [
        "Übersichtliche Leistungsdarstellung mit starker Bildsprache",
        "Mobil optimiert — dort, wo Handwerker gesucht werden",
        "Klare Call-to-Actions für Anfragen",
      ],
    },
    stimme: undefined,
  },
  {
    slug: "oktay-coemertler",
    vorherArt: "keine-website",
    kunde: "Oktay Cömertler",
    branche: "Abbruch, Tief- & Kanalbau",
    jahr: "2018–2023",
    tags: ["Branding", "Webdesign"],
    bild: "/bilder/projekt-oktay-coemertler.webp",
    galerie: ["/bilder/ads-fb-beispiele.webp"],
    variant: "ic-7",
    titel: "Full-Service für Abbruch, Tief- & Kanalbau",
    teaser:
      "Maßgeschneidertes Branding und Webdesign, entwickelt aus umfassender Markt- und Unternehmensanalyse — für Desktop und mobil gleichermaßen durchdacht.",
    problem: {
      titel: "Wachstum ohne Marke",
      text: "Das Unternehmen wuchs, aber der Auftritt hielt nicht Schritt: kein einheitliches Erscheinungsbild, keine Website, die die Bandbreite der Leistungen zeigt.",
      punkte: [
        "Kein durchgängiges Branding",
        "Leistungen online nicht auffindbar",
        "Auftritt passte nicht zur Größe der Projekte",
      ],
    },
    loesung: {
      titel: "Marke und Website aus einem Guss",
      text: "Aus einer gründlichen Markt- und Unternehmensanalyse haben wir ein Branding entwickelt, das zur Härte des Gewerks passt — und eine Website, die Leistungen, Referenzen und Kontakt klar strukturiert.",
      punkte: [
        "Branding aus Markt- und Unternehmensanalyse entwickelt",
        "Website mit klarer Leistungsstruktur",
        "Für Desktop und mobil gleichermaßen durchdacht",
      ],
    },
    stimme: {
      text: "Maßgeschneidert, professionell, auf den Punkt — genau das haben wir gebraucht.",
      name: "Oktay Cömertler",
      rolle: "Inhaber",
      img: "/bilder/person-oktay-coemertler.webp",
    },
  },
  {
    slug: "cass-schulungen",
    vorherArt: "veraltet",
    kunde: "CASS Schulungen",
    branche: "Bildung & Sicherheit",
    jahr: "2023",
    tags: ["Branding", "Webdesign", "Social Media"],
    bild: "/bilder/projekt-cass.webp",
    galerie: ["/bilder/projekt-cass-start.webp", "/bilder/projekt-cass-ueber-uns.webp"],
    galerieAlt: ["Startseite von CASS Schulungen mit Schulungsraum und Kursleiste", "Abschnitt „Über uns“ der CASS-Website mit Text und Schulungsraum"],
    variant: "ic-6",
    titel: "Bildung und Sicherheit digital vereint",
    teaser:
      "Branding und Webdesign für Luftsicherheitsschulungen — ein seriöser Auftritt für ein Thema, bei dem Vertrauen alles ist.",
    problem: {
      titel: "Ein sensibles Thema braucht Seriosität",
      text: "Luftsicherheitsschulungen verkaufen sich nicht über bunte Werbung, sondern über Vertrauen und Kompetenz. Der bisherige Auftritt wurde diesem Anspruch nicht gerecht.",
      punkte: [
        "Auftritt spiegelte die fachliche Kompetenz nicht wider",
        "Kursangebote unübersichtlich dargestellt",
        "Keine einheitliche Marke",
      ],
    },
    loesung: {
      titel: "Ruhig, kompetent, vertrauenswürdig",
      text: "Wir haben Marke und Website so gestaltet, dass Seriosität an erster Stelle steht — mit klarer Kursübersicht, verständlichen Informationen und durchgängigem Erscheinungsbild bis in den Social-Media-Auftritt.",
      punkte: [
        "Branding mit Fokus auf Vertrauen und Kompetenz",
        "Website mit klarer Kursstruktur",
        "Einheitlicher Auftritt bis in Social Media",
      ],
    },
    stimme: {
      text: "Persönlich erreichbar, schnelle Antworten, ehrliche Einschätzungen. Genau das haben wir gesucht.",
      name: "CASS Schulungen",
      rolle: "Luftsicherheitsschulungen",
    },
  },
  {
    slug: "sportler-fuer-kinderherzen",
    kunde: "Sportler für Kinderherzen",
    branche: "Non-Profit & Event",
    jahr: "2022",
    tags: ["Branding", "Event", "Kampagne"],
    bild: "/bilder/projekt-kinderherzen.webp",
    galerie: ["/bilder/projekt-kinderherzen-story.webp", "/bilder/projekt-kinderherzen-eventcover.webp"],
    variant: "ic-5",
    titel: "Marketing & Branding für eine Spendengala",
    teaser:
      "Komplette Kampagne zugunsten krebskranker Kinder — Sichtbarkeit für den guten Zweck, von der Marke bis zur Bewerbung des Events.",
    problem: {
      titel: "Guter Zweck, wenig Reichweite",
      text: "Eine Spendengala lebt davon, dass Menschen davon erfahren. Es fehlte an einer erkennbaren Marke und an Material, das das Event über alle Kanäle hinweg bewirbt.",
      punkte: [
        "Keine einheitliche Event-Marke",
        "Kein Werbematerial für Social Media und Print",
        "Reichweite hing an persönlichen Kontakten",
      ],
    },
    loesung: {
      titel: "Eine Marke für den guten Zweck",
      text: "Wir haben Branding und komplettes Kampagnenmaterial entwickelt — von Social-Media-Formaten über Event-Cover bis zu Stories — damit die Gala die Aufmerksamkeit bekommt, die der Zweck verdient.",
      punkte: [
        "Event-Branding mit Wiedererkennungswert",
        "Werbematerial für alle Kanäle (Feed, Story, Print)",
        "Kampagnen-Begleitung bis zum Event",
      ],
    },
  },
  {
    slug: "lernforum-obertshausen",
    vorherArt: "veraltet",
    kunde: "Lernforum Obertshausen",
    branche: "Bildung & Nachhilfe",
    jahr: "2023",
    tags: ["Webdesign"],
    bild: "/bilder/projekt-lernforum.webp",
    variant: "ic-3",
    titel: "Ein digitales Zuhause für die Nachhilfe",
    teaser:
      "Neue Website für ein Nachhilfe-Institut — freundlich, übersichtlich und mit allen Informationen, die Eltern und Schüler wirklich suchen.",
    problem: {
      titel: "Angebote, die niemand online fand",
      text: "Vom Sprachcafé bis zur Prüfungsvorbereitung: Das Lernforum bietet viel — aber online war das Angebot kaum auffindbar und schwer zu überblicken.",
      punkte: [
        "Kursangebot online nicht übersichtlich dargestellt",
        "Eltern fanden wichtige Infos (Zeiten, Kontakt) nicht schnell genug",
        "Auftritt passte nicht zur freundlichen Atmosphäre vor Ort",
      ],
    },
    loesung: {
      titel: "Freundlich, klar, informativ",
      text: "Wir haben eine Website gestaltet, die die warme Atmosphäre des Lernforums transportiert und alle Angebote übersichtlich strukturiert — von der Nachhilfe bis zum Sprachcafé.",
      punkte: [
        "Klare Struktur für alle Kurs- und Förderangebote",
        "Freundliches Design, das zur Zielgruppe passt",
        "Aktuelles und Termine einfach auffindbar",
      ],
    },
    stimme: {
      text: "Die Zusammenarbeit war unkompliziert und das Ergebnis passt genau zu uns — unsere Angebote werden endlich gefunden.",
      name: "Angela Wurzel",
      rolle: "Gründerin, Lernforum Obertshausen",
      img: "/bilder/person-angela-wurzel.webp",
    },
  },
  {
    slug: "curlyann",
    vorherArt: "veraltet",
    kunde: "CurlyAnn Soulcare & Art",
    branche: "Coaching & Workshops",
    jahr: "2026",
    tags: ["Branding", "Webdesign", "Buchungssystem", "Online-Zahlung"],
    website: "https://curlyann-soulcare.de",
    bild: "/bilder/projekt-curlyann-1.webp",
    galerie: ["/bilder/projekt-curlyann-ipad.webp", "/bilder/projekt-curlyann-2.webp", "/bilder/projekt-curlyann-3.webp"],
    variant: "ic-5",
    titel: "Kreative Marke. Klare Struktur.",
    teaser:
      "Branding und komplette Website für ein Kreativ-Atelier mit Coaching, Workshops und Seminaren in Koblenz: Buchung mit Kalender, Online-Zahlung und automatischer Bestätigung.",
    problem: {
      titel: "Kreatives Angebot, unklarer Weg zur Buchung",
      text: "Coaching, kreative Workshops, Seminare, Mama-Kind-Treffen und ein eigener Raum in Koblenz: Das Angebot von CurlyAnn ist vielfältig. Genau das machte es online unübersichtlich. Interessenten wussten nicht, wo sie buchen sollen, und eine erkennbare Marke fehlte.",
      punkte: [
        "Vielfältiges Angebot ohne klare Online-Struktur",
        "Keine direkte Kursbuchung, keine Online-Bezahlung",
        "Keine einheitliche Marke für Auftritt und Material",
      ],
    },
    loesung: {
      titel: "Marke, Website und Buchung aus einem Guss",
      text: "Erst die Marke, dann die Website: Logo, Farben und Tonalität als Grundlage, darauf eine komplette Website, auf der jeder Workshop eine klare Seite mit direkter Buchung hat. Das Buchungssystem ist mit dem Kalender verbunden, bezahlt wird online im selben Schritt, die Bestätigung kommt automatisch per E-Mail.",
      punkte: [
        "Branding: Logo, Farben und Tonalität für Website und Material",
        "Eigene Seite je Workshop mit Preis, Dauer und freien Plätzen",
        "Buchungssystem mit Kalender-Anbindung und Online-Zahlung im selben Schritt, Barzahlung auf Wunsch einstellbar",
        "Automatische Bestätigung per E-Mail, Gäste kommen direkt zum Termin",
        "Gutscheine zum Verschenken, per E-Mail oder zum Abholen im Atelier",
      ],
    },
  },
  {
    slug: "cavar-home",
    vorherArt: "keine-website",
    kunde: "Cavar Home",
    branche: "E-Commerce & Living",
    jahr: "2023",
    tags: ["Onlineshop", "Webdesign"],
    bild: "/bilder/projekt-cavar.webp",
    galerie: ["/bilder/projekt-cavar-start.webp", "/bilder/projekt-cavar-sortiment.webp", "/bilder/projekt-cavar-sets.webp"],
    galerieAlt: ["Startseite des Onlineshops mit Neuheiten und Topsellern", "Sortimentsbereich mit Handtüchern, Bademänteln und Wohntextilien", "Geschenksets und Bademäntel im Shop"],
    variant: "ic-8",
    titel: "Ein Onlineshop, der zum Stöbern einlädt",
    teaser:
      "Onlineshop für Home & Living — bildstark, leicht bedienbar und auf Mobilgeräten genauso stark wie am Desktop.",
    problem: {
      titel: "Produkte ohne Bühne",
      text: "Schöne Produkte verkaufen sich über Präsentation. Es fehlte ein Shop, der die Sortimente ansprechend zeigt und den Kauf so einfach wie möglich macht.",
      punkte: [
        "Kein eigener Verkaufskanal online",
        "Sortiment ohne ansprechende Präsentation",
        "Mobile Käufer nicht erreicht",
      ],
    },
    loesung: {
      titel: "Bildstark und reibungslos",
      text: "Wir haben einen Onlineshop aufgebaut, der die Produkte in den Mittelpunkt stellt — mit klarer Kategoriestruktur, einfachem Checkout und mobiler Optimierung.",
      punkte: [
        "Produktpräsentation mit starker Bildsprache",
        "Einfache Navigation und schneller Checkout",
        "Mobil optimiert — dort, wo gestöbert wird",
      ],
    },
  },
  {
    slug: "discounthaus-holding",
    vorherArt: "keine-website",
    kunde: "DiscountHaus Holding",
    branche: "Container- & Modulbau",
    jahr: "2023",
    tags: ["Webdesign"],
    bild: "/bilder/projekt-discounthaus.webp",
    logo: "/bilder/kunde-discounthouse.png",
    variant: "ic-2",
    titel: "Modulbau modern präsentiert",
    teaser:
      "Neue Website für einen Anbieter von Container- und Modulbau — technische Leistungen verständlich erklärt und klar zum Kontakt geführt.",
    problem: {
      titel: "Erklärungsbedürftige Leistung, keine Erklärung",
      text: "Container- und Modulbau ist erklärungsbedürftig: Einsatzzwecke, Ablauf, Vorteile. Ohne verständliche Darstellung blieben Interessenten mit Fragen zurück — und meldeten sich nicht.",
      punkte: [
        "Komplexes Angebot ohne verständliche Online-Darstellung",
        "Kein klarer Weg von der Information zur Anfrage",
        "Auftritt wirkte nicht so professionell wie das Unternehmen",
      ],
    },
    loesung: {
      titel: "Verständlich erklärt, klar geführt",
      text: "Wir haben eine Website gebaut, die die Modulbau-Leistungen Schritt für Schritt erklärt und Besucher gezielt zum Kontaktformular führt.",
      punkte: [
        "Leistungen verständlich strukturiert und bebildert",
        "Klare Anfragewege mit Kontaktformular",
        "Professioneller Auftritt passend zur Unternehmensgröße",
      ],
    },
  },
  {
    slug: "schluesselfertig-immobilien",
    vorherArt: "keine-website",
    kunde: "Schlüsselfertig-Immobilien",
    branche: "Immobilien",
    jahr: "2022",
    tags: ["Webdesign"],
    bild: "/bilder/projekt-schluesselfertig-1.webp",
    galerie: ["/bilder/projekt-schluesselfertig-2.webp", "/bilder/projekt-schluesselfertig-3.webp"],
    variant: "ic-6",
    titel: "Immobilien suchen & finden — ohne Umwege",
    teaser:
      "Website für einen Immobilienanbieter — mit Objektübersicht, Homestaging-Bereich und einem Auftritt, der Vertrauen schafft.",
    problem: {
      titel: "Objekte ohne Online-Bühne",
      text: "Immobilienkäufer starten ihre Suche online. Ohne gepflegte Objektübersicht und vertrauenswürdigen Auftritt gingen Interessenten zur Konkurrenz.",
      punkte: [
        "Keine übersichtliche Objektdarstellung",
        "Leistungen wie Homestaging online unsichtbar",
        "Auftritt schaffte kein Vertrauen für große Entscheidungen",
      ],
    },
    loesung: {
      titel: "Klar, seriös, übersichtlich",
      text: "Wir haben eine Website mit klarer Objektübersicht und eigenem Homestaging-Bereich gebaut — ruhig und seriös gestaltet, wie es zum Thema Immobilien passt.",
      punkte: [
        "Objektübersicht mit Suche und Detailseiten",
        "Eigener Bereich für Homestaging-Leistungen",
        "Seriöses Design für ein Vertrauens-Thema",
      ],
    },
  },
  {
    slug: "dema-bedachungen",
    kunde: "DEMA Bedachungen",
    branche: "Handwerk & Bau",
    jahr: "2024",
    tags: ["Branding", "Logo"],
    logo: "/bilder/kunde-dema.png",
    variant: "ic-1",
    titel: "Eine Marke fürs Handwerk",
    teaser:
      "Branding für einen Dachdecker-Meisterbetrieb — Logo und Erscheinungsbild, das Qualität und Verlässlichkeit auf den ersten Blick vermittelt.",
    problem: {
      titel: "Qualität ohne Wiedererkennung",
      text: "Handwerklich top, aber ohne Marke: Auf Fahrzeugen, Kleidung und Angeboten fehlte ein einheitliches Erscheinungsbild, das den Betrieb von der Konkurrenz abhebt.",
      punkte: [
        "Kein professionelles Logo",
        "Uneinheitlicher Auftritt auf Fahrzeugen und Unterlagen",
        "Keine Wiedererkennung im Ortsbild",
      ],
    },
    loesung: {
      titel: "Ein Erscheinungsbild, das arbeitet",
      text: "Wir haben Logo und Branding entwickelt, das zur Robustheit des Gewerks passt — einsetzbar vom Fahrzeug über die Arbeitskleidung bis zum Angebot.",
      punkte: [
        "Logo-Entwicklung mit Varianten für alle Einsatzzwecke",
        "Einheitliches Erscheinungsbild für den ganzen Betrieb",
        "Wiedererkennung bei jedem Kundenkontakt",
      ],
    },
  },
  {
    slug: "berkan-kaya",
    kunde: "Berkan Kaya — Seven Summits",
    branche: "Sport & Sponsoring",
    jahr: "2023",
    tags: ["Design", "Print"],
    bild: "/bilder/projekt-berkan-1.webp",
    galerie: ["/bilder/projekt-berkan-2.webp", "/bilder/projekt-berkan-3.webp"],
    variant: "ic-7",
    titel: "Eine Sponsorenmappe, die Türen öffnet",
    teaser:
      "Design einer Sponsorenmappe für ein Seven-Summits-Projekt — damit ein großes sportliches Ziel auch bei Sponsoren große Wirkung entfaltet.",
    problem: {
      titel: "Großes Ziel, kein Pitch",
      text: "Wer Sponsoren gewinnen will, braucht mehr als eine gute Geschichte — er braucht Unterlagen, die das Projekt professionell präsentieren und im Gedächtnis bleiben.",
      punkte: [
        "Keine professionellen Sponsoring-Unterlagen",
        "Projekt und Persönlichkeit kamen nicht rüber",
        "Absagen, bevor das Gespräch überhaupt begann",
      ],
    },
    loesung: {
      titel: "Das Projekt auf den Punkt gebracht",
      text: "Wir haben eine Sponsorenmappe gestaltet, die das Seven-Summits-Vorhaben visuell erzählt — mit klarer Struktur, starker Bildsprache und allen Fakten für Entscheider.",
      punkte: [
        "Visuelles Konzept passend zum Bergsport",
        "Klare Story: Ziel, Weg, Gegenleistungen",
        "Druckfertige Umsetzung",
      ],
    },
  },
  {
    slug: "burgerfabrik",
    kunde: "Burgerfabriq",
    branche: "Gastronomie",
    jahr: "seit 2024",
    tags: ["Branding", "Reels", "Social Content"],
    bild: "/bilder/projekt-burgerfabriq.webp",
    galerie: ["/bilder/projekt-burgerfabriq-verpackung.webp", "/bilder/projekt-burgerfabriq-plakat.webp"],
    galerieHochkant: true,
    video: "/videos/reel-burgerfabriq-smash.mp4",
    videoPoster: "/bilder/reel-burgerfabriq-smash.webp",
    videoHinweis: "Gedreht im laufenden Betrieb, geschnitten für Instagram und TikTok, mit Logo-Abspann aus dem Branding.",
    variant: "ic-8",
    titel: "Marke und Reels direkt aus dem echten Betrieb",
    teaser:
      "Logo, Verpackung und Plakate aus einem Guss, dazu Kurzvideos aus dem laufenden Ladenalltag statt gestellter Werbeaufnahmen.",
    problem: {
      titel: "Gutes Essen, keine Reichweite",
      text: "Die Qualität stimmte, aber auf Social Media fand Burgerfabriq nicht statt — und gerade in der Gastronomie entscheiden Fotos und Videos, wer neue Gäste bekommt. Dazu fehlte eine Marke, die Laden, Verpackung und Feed verbindet.",
      punkte: [
        "Kaum Social-Media-Präsenz",
        "Kein regelmäßiger Content",
        "Werbung wirkte gestellt statt appetitlich-echt",
      ],
    },
    loesung: {
      titel: "Marke aus einem Guss, Content aus dem Laden",
      text: "Wir haben das Branding entwickelt — Logo, Verpackung, Plakate — und produzieren Reels und Fotos direkt im laufenden Betrieb: echte Menschen, echtes Essen, echte Atmosphäre. Veröffentlicht in festem Rhythmus statt sporadisch.",
      punkte: [
        "Logo, Verpackungsdesign und Plakate",
        "Reels aus dem echten Ladenalltag",
        "Fester Veröffentlichungs-Rhythmus",
      ],
    },
  },
  {
    slug: "colak-gmbh",
    vorherArt: "veraltet",
    kunde: "Colak GmbH",
    branche: "Trocknungstechnologien",
    jahr: "2020–2021",
    tags: ["Webdesign", "Produktkommunikation"],
    bild: "/bilder/projekt-colak.webp",
    logo: "/bilder/kunde-colak.png",
    variant: "ic-6",
    titel: "Trocknungstechnologie verständlich präsentiert",
    teaser:
      "Neue Webpräsenz für die Colak GmbH: moderne Produktkommunikation für fortschrittliche Trocknungssysteme und ein klarer Weg von der technischen Information zur Anfrage.",
    problem: {
      titel: "Komplexe Technologie, schwer greifbar",
      text: "Die vielseitigen Trocknungssysteme der Colak GmbH ließen sich online nur schwer erfassen. Potenzielle Kunden brauchten einen schnellen Überblick über Produkte, Einsatzbereiche und Integrationsmöglichkeiten.",
      punkte: [
        "Technische Vorteile waren online nicht klar erklärt",
        "Einsatzbereiche der Systeme blieben abstrakt",
        "Der Weg von der Information zur Anfrage war zu lang",
      ],
    },
    loesung: {
      titel: "Produkte und Prozesse klar strukturiert",
      text: "Wir entwickelten einen modernen Auftritt, der die Systeme CT 500 und CF 500, ihre Einsatzbereiche und die flexible Einbindung in Produktionsprozesse verständlich erklärt.",
      punkte: [
        "Klare Darstellung der Trocknungssysteme und Endprodukte",
        "Visualisierung verschiedener Prozess- und Zuführungsvarianten",
        "Direkte Kontaktwege für konkrete Produktanfragen",
      ],
    },
    ergebnis: {
      text: "Die neue Website stärkte die digitale Sichtbarkeit der Colak GmbH und machte ihre technischen Lösungen für potenzielle Kunden leichter verständlich und anfragbar.",
    },
    stimme: {
      text: "Messbare Ergebnisse statt leerer Versprechen — und auch Jahre später noch derselbe Ansprechpartner.",
      name: "Nalan Colak",
      rolle: "Colak GmbH",
      img: "/bilder/person-nalan-colak.webp",
    },
  },
  {
    slug: "bne-ag-broschuere",
    kunde: "BNE AG",
    branche: "Finanzen & Beratung",
    jahr: "2026",
    tags: ["Print", "Broschüre", "Branding"],
    bild: "/bilder/projekt-bne-cover.webp",
    galerie: ["/bilder/projekt-bne-aufgeklappt.webp"],
    galerieAlt: ["Aufgeklappte Broschüre der BNE AG mit Innenseiten und Rückseite"],
    variant: "ic-2",
    titel: "Eine Broschüre, die man gern in die Hand nimmt",
    teaser:
      "Akquise-Broschüre für ein Schweizer Unternehmen: Konzept, Gestaltung und Druckdaten für ein beratungsintensives Angebot, das im Gespräch übergeben wird.",
    problem: {
      titel: "Ein erklärungsbedürftiges Angebot auf wenigen Seiten",
      text: "Das Angebot der BNE AG ist beratungsintensiv und richtet sich an eine anspruchsvolle Zielgruppe. Die Broschüre sollte im persönlichen Gespräch übergeben werden und danach für sich allein stehen: ruhig, hochwertig, ohne Werbesprache.",
      punkte: [
        "Komplexes Thema, wenig Platz, hoher Anspruch an die Anmutung",
        "Lesereihenfolge muss ohne Erklärung funktionieren",
        "Druckfähige Daten mit Falz und Veredelung",
      ],
    },
    loesung: {
      titel: "Dunkles Blau, Gold, viel Luft",
      text: "Wir haben eine dreiteilige Falzbroschüre gestaltet: ein Cover mit einem Satz, Innenseiten mit klarer Lesereihenfolge und eine Vorteilsseite zum Abschluss. Typografie, Farbwelt und Bildsprache sind auf Vertrauen und Ruhe ausgelegt, die Druckdaten kamen fertig aus unserer Hand.",
      punkte: [
        "Konzept und Text-Struktur für drei Falzseiten",
        "Gestaltung mit Goldakzenten und reduzierter Typografie",
        "Druckfertige Daten inklusive Falzmarken",
      ],
    },
    stimme: undefined,
  },
  {
    slug: "benjamin-hassan",
    kunde: "Benjamin Hassan",
    branche: "Sport",
    jahr: "2022",
    tags: ["Print", "Broschüre"],
    bild: "/bilder/projekt-hassan-broschuere.webp",
    variant: "ic-3",
    titel: "Eine Broschüre für Sponsoren und Turniere",
    teaser:
      "Broschüre für einen Profi-Tennisspieler: Vorstellung, Turnierplanung 2022 und Platz für Partner, gestaltet für Gespräche mit Sponsoren.",
    problem: {
      titel: "Ein Sportler braucht Partner, Partner brauchen Unterlagen",
      text: "Wer als Profi-Tennisspieler Sponsoren anspricht, braucht etwas zum Dalassen: eine Broschüre, die den Spieler vorstellt, die Saison zeigt und seriös wirkt, ohne wie ein Fan-Flyer auszusehen.",
      punkte: [
        "Vorstellung des Spielers mit Bild und Einordnung",
        "Turnierplanung für die Saison 2022 übersichtlich",
        "Format, das in Sponsorengesprächen übergeben werden kann",
      ],
    },
    loesung: {
      titel: "Platzgrün, kräftige Schrift, klare Seiten",
      text: "Wir haben eine mehrseitige Broschüre im Format des Sports gestaltet: Cover mit Spielerfoto, Innenseiten mit Turnierplan nach Monaten, kräftige Typografie und eine Farbwelt aus Platzgrün und Gelb.",
      punkte: [
        "Cover mit Bildbearbeitung und Spielername als Marke",
        "Turnierplan nach Monaten und Ländern strukturiert",
        "Druckfertige Daten für kleine Auflage",
      ],
    },
    stimme: undefined,
  },
];

export function getFallstudie(slug: string): Fallstudie | undefined {
  return fallstudien.find((f) => f.slug === slug);
}
