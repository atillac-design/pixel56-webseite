import type { Artikel } from "@/lib/blog-typen";

// Neu geschrieben am 21.12.2026 (Blog-Woche 7). Keine Rechtsberatung: Der
// Datenschutz-Abschnitt nennt Pflichtpunkte und verweist auf Fachleute.

const artikel: Artikel = {
  slug: "whatsapp-als-kundenkanal",
  cover: "c4",
  kategorie: "Marketing-Tools",
  art: "anleitung",
  titelbild: { src: "/bilder/blog-whatsapp-titel.webp", alt: "Ausschnitt der Pixel56-Website auf dem Handy mit „Per WhatsApp schreiben“ und der Kontaktleiste Anrufen, WhatsApp, Termin" },
  titel: "WhatsApp als Kundenkanal: Wie richtest du es richtig ein?",
  seoTitel: "WhatsApp als Kundenkanal: Einrichtung und Regeln",
  teaser:
    "Viele Kunden schreiben lieber, als anzurufen. Wie du WhatsApp für Anfragen einrichtest, welche Regeln für Antwortzeit, Werbung und Datenschutz gelten und wie aus einem Chat ein Termin wird.",
  lesezeit: 8,
  datum: "2026-12-21",
  intro:
    "Ein Anruf passt dem Kunden selten in den Tag, dem Betrieb auf der Baustelle auch nicht. Eine Nachricht schon: Der Kunde schreibt, wann er Zeit hat, schickt ein Foto vom Problem, und du antwortest, wenn die Hände frei sind. Deshalb ist WhatsApp für viele kleine Betriebe der bequemste Weg zu Anfragen geworden. Damit daraus ein Kanal wird und kein Chaos im Privathandy, braucht es eine saubere Einrichtung, ein paar feste Regeln und einen Blick auf den Datenschutz. Dieser Artikel geht das Schritt für Schritt durch.",
  body: [
    { typ: "h2", text: "Warum lohnt sich WhatsApp für Anfragen?" },
    {
      typ: "p",
      text: "Weil die Hürde niedriger ist als bei jedem anderen Weg. Ein Formular will Felder ausgefüllt haben, ein Anruf verlangt den richtigen Moment, eine E-Mail fühlt sich förmlich an. Eine Nachricht tippt man nebenbei, auf dem Sofa oder in der Mittagspause. Dazu kommt, was Text allein nicht kann: Der Kunde schickt ein Foto vom tropfenden Rohr, ein Video vom klappernden Rollladen oder den Grundriss als Bild. Du siehst sofort, worum es geht, und sparst dir die erste Besichtigung oder zumindest drei Rückfragen.",
    },
    {
      typ: "p",
      text: "Wichtig ist die Einordnung: WhatsApp ersetzt keine Website, es ist ein Weg zu dir, den die Website anbietet. Wer auf deiner Seite landet, entscheidet in wenigen Sekunden, ob er Kontakt aufnimmt. Je mehr Wege du anbietest, die zu seiner Situation passen, desto weniger Interessenten gehen verloren. Auf unserer eigenen Seite stehen deshalb auf dem Handy immer drei Knöpfe unten: Anrufen, WhatsApp und Termin.",
    },
    {
      typ: "bild",
      src: "/bilder/blog-whatsapp-kontaktleiste.webp",
      alt: "Handyansicht der Pixel56-Kontaktseite mit dem Link „Per WhatsApp schreiben“ und der festen Kontaktleiste unten: Anrufen, WhatsApp und Termin",
      text: "Die Kontaktleiste unserer eigenen Website auf dem Handy: Anrufen, WhatsApp und Termin bleiben beim Scrollen immer sichtbar.",
      quelle: "Screenshot pixel56.de, Dezember 2026",
    },
    { typ: "h2", text: "Normales WhatsApp oder WhatsApp Business?" },
    {
      typ: "p",
      text: "Für einen Betrieb die Business-App. Die App ist kostenlos und sieht für den Kunden aus wie ein normaler Chat, bringt aber Werkzeuge mit, die dir Arbeit abnehmen: ein Unternehmensprofil mit Adresse, Öffnungszeiten und Website, eine automatische Begrüßung, eine Abwesenheitsnachricht außerhalb deiner Zeiten, Schnellantworten für Sätze, die du ständig tippst, und Labels, mit denen du Chats sortierst, etwa „neu“, „Angebot raus“ oder „Termin steht“.",
    },
    {
      typ: "p",
      text: "Daneben gibt es die WhatsApp Business Platform, früher als API bekannt. Die ist für Betriebe gedacht, in denen mehrere Leute im selben Postfach arbeiten oder Nachrichten automatisch aus anderen Programmen kommen, etwa eine Terminbestätigung aus dem Kalender. Die Plattform läuft über einen Anbieter, und bestimmte Nachrichtenarten kosten Geld; die aktuellen Preise nennt Meta auf seiner Preisseite. Für den Einstieg mit einem Handy und ein, zwei Leuten reicht die App völlig.",
    },
    { typ: "h2", text: "Wie richtest du WhatsApp Business in fünf Schritten ein?" },
    {
      typ: "ul",
      items: [
        "Eigene Nummer: am besten eine Geschäftsnummer auf einem Firmenhandy oder einer zweiten SIM, nicht dein privates WhatsApp. So bleibt Feierabend Feierabend, und der Kanal gehört dem Betrieb, nicht einer Person.",
        "Profil vollständig ausfüllen: Firmenname wie im Google-Profil, Logo als Bild, kurze Beschreibung, Adresse oder Einzugsgebiet, Öffnungszeiten, Link zur Website.",
        "Begrüßung schreiben: Danke, was du brauchst (Ort, Fotos, Wunschtermin) und bis wann du antwortest.",
        "Abwesenheitsnachricht an deine Zeiten koppeln: Wer abends schreibt, weiß dann, dass die Antwort am nächsten Morgen kommt.",
        "Schnellantworten anlegen für die Klassiker: Anfahrt, Preisrahmen-Frage, Bitte um Fotos, Terminvorschlag, Dank nach dem Auftrag.",
      ],
    },
    {
      typ: "p",
      text: "Eine Begrüßung, die funktioniert, ist kurz und konkret: „Hallo, danke für deine Nachricht! Schick uns gern zwei, drei Fotos und deinen Ort. Wir melden uns werktags innerhalb von 24 Stunden.“ Mehr braucht es nicht. Der Kunde weiß, was er tun soll und wann er mit einer Antwort rechnen kann, und du bekommst die Informationen, die du für eine Einschätzung brauchst.",
    },
    {
      typ: "grafik",
      name: "whatsapp-ablauf",
      text: "Der Weg einer Anfrage über WhatsApp, vom ersten Klick bis zum Termin, und die drei Regeln, die den Kanal sauber halten. Schematisch.",
    },
    { typ: "h2", text: "Wie finden Kunden deinen WhatsApp-Kontakt?" },
    {
      typ: "p",
      html: "Über einen Link, der den Chat direkt öffnet. WhatsApp nennt das Klick-zum-Chat: <code>wa.me/</code> plus deine Nummer mit Ländervorwahl, ohne Plus, ohne führende Null und ohne Leerzeichen. Hängst du <code>?text=</code> und einen Satz an, steht der schon im Eingabefeld, wenn der Kunde tippt. Auf unserer Seite lautet er „Hallo Pixel56, ich habe eine Frage zu euren Leistungen.“ Das senkt die Hürde noch einmal, weil niemand überlegen muss, wie er anfängt.",
      text: "",
    },
    {
      typ: "ul",
      items: [
        "Auf der Website: als fester Knopf auf dem Handy, auf der Kontaktseite und neben jedem Angebot, das eine Rückfrage auslösen kann.",
        "Im Google-Unternehmensprofil: dort, wo Kunden ohnehin nach einem Kontakt suchen.",
        "Auf Papier: als QR-Code mit demselben Link auf Fahrzeug, Angebot, Rechnung und Visitenkarte.",
        "In Anzeigen: Meta-Anzeigen können direkt in einen WhatsApp-Chat führen statt auf eine Website.",
      ],
    },
    {
      typ: "p",
      html: "Der letzte Punkt ist ein eigenes Thema: Anzeigen, die auf WhatsApp führen, bringen oft viele Gespräche, aber nicht alle sind ernst gemeint. Ob das für deinen Betrieb passt oder eine Zielseite besser filtert, besprechen wir bei <a href=\"/facebook-meta-ads\">Meta Ads</a>. Und wenn die Website selbst noch keinen sichtbaren Kontaktweg auf dem Handy hat, ist das der erste Hebel, noch vor jeder Werbung: <a href=\"/webdesign\">Webdesign, das Anfragen bringt</a>.",
      text: "",
    },
    {
      typ: "cta",
      titel: "Kostenloser Website-Check: Findet man deinen Kontakt auf dem Handy?",
      text: "Gib deine Adresse ein und sieh in rund 30 Sekunden, ob Kontakt, Impressum, Titel und Vorschaubild sauber sitzen. Ohne Anmeldung.",
      href: "/website-check",
      label: "Website jetzt prüfen",
    },
    { typ: "h2", text: "Welche Regeln brauchst du für Antwortzeit und Ton?" },
    {
      typ: "p",
      text: "Die wichtigste Regel ist eine Antwortzeit, die du wirklich einhältst. Wer „sofort“ verspricht und dann zwei Tage braucht, enttäuscht mehr als jemand, der „bis morgen Mittag“ sagt und um zehn antwortet. Lege fest, wer die Chats liest und wann: zum Beispiel morgens vor der ersten Baustelle, mittags und am Feierabend, jeweils zehn Minuten. Wer im Team antwortet, nutzt dieselben Schnellantworten, damit der Ton einheitlich bleibt.",
    },
    {
      typ: "ul",
      items: [
        "Duzen oder Siezen so, wie du es am Telefon auch tust. Ein Chat darf locker sein, aber nicht nachlässig.",
        "Preise nicht im Chat zusagen, bevor du die Lage kennst. Ein Satz wie „Nach den Fotos kann ich dir einen Rahmen nennen, verbindlich wird es nach der Besichtigung“ schützt beide Seiten.",
        "Wichtige Absprachen schriftlich zusammenfassen: Termin, Ort, was gemacht wird. Ein kurzer Satz am Ende des Chats verhindert Missverständnisse.",
        "Sprachnachrichten sparsam einsetzen. Viele Kunden lesen lieber, und Termine gehen im Audio unter.",
      ],
    },
    {
      typ: "p",
      html: "Nach dem Auftrag ist WhatsApp übrigens der beste Weg, um nach einer Google-Bewertung zu fragen: Der Link kommt aufs Handy, ein Klick, fertig. Wie du das richtig formulierst, steht im Artikel <a href=\"/blog/mehr-google-rezensionen-handwerksbetrieb\">Mehr Google-Bewertungen als Handwerksbetrieb</a>.",
      text: "",
    },
    { typ: "h2", text: "Was gilt beim Datenschutz und bei Werbung per WhatsApp?" },
    {
      typ: "p",
      text: "Hier lohnt sich Sorgfalt, denn WhatsApp gehört zu Meta, und die App will auf das Adressbuch zugreifen. Wenn du den Kontaktabgleich erlaubst, übermittelt WhatsApp laut eigener Datenschutzrichtlinie regelmäßig die Telefonnummern aus deinem Adressbuch, auch die von Menschen, die WhatsApp gar nicht nutzen. Auf einem Geschäftshandy voller Kundennummern ist das heikel. Drei Punkte helfen, das Risiko klein zu halten.",
    },
    {
      typ: "ul",
      items: [
        "Ein eigenes Geschäftshandy oder Profil, auf dem nur die Kontakte liegen, die du für WhatsApp brauchst. Den Kontaktzugriff kannst du in den Einstellungen des Handys einschränken.",
        "Ein Hinweis in deiner Datenschutzerklärung, dass du WhatsApp als Kontaktweg anbietest, und ein Alternativweg für alle, die WhatsApp nicht nutzen wollen: Telefon, E-Mail oder Formular.",
        "Keine Kundendaten, die nicht in einen Chat gehören: Ausweiskopien, Kontodaten, Gesundheitsangaben bitte über einen anderen Weg.",
      ],
    },
    {
      typ: "p",
      text: "Bei Werbung ist die Lage eindeutiger: Werbung per elektronischer Nachricht ist nach dem Gesetz gegen den unlauteren Wettbewerb nur mit vorheriger ausdrücklicher Einwilligung erlaubt. Eine Antwort auf eine Anfrage des Kunden ist keine Werbung. Ein Rundschreiben mit dem Frühlingsangebot an alle Nummern im Handy dagegen schon. Wer regelmäßig Neuigkeiten verschicken möchte, holt sich vorher ein klares Ja und bietet einen einfachen Weg zum Abmelden an. Dieser Artikel ersetzt keine Rechtsberatung; für die Datenschutzerklärung und Sonderfälle frag deinen Datenschutzbeauftragten oder eine Fachanwältin.",
    },
    { typ: "h2", text: "Wie wird aus dem Chat ein Termin, ohne dass etwas liegen bleibt?" },
    {
      typ: "p",
      text: "Mit einem festen Ablauf. Jede neue Anfrage bekommt das Label „neu“. Sobald du die nötigen Infos hast, gibt es einen konkreten Vorschlag: zwei Termine zur Auswahl oder ein Link zu deinem Online-Kalender. Danach wandert der Chat auf „Termin steht“ oder „Angebot raus“. Einmal pro Woche schaust du alle Chats durch, die seit drei Tagen auf „Angebot raus“ stehen, und hakst freundlich nach. So geht keine Anfrage im Verlauf unter, auch wenn das Handy voll ist.",
    },
    {
      typ: "p",
      html: "Wenn die Zahl der Nachrichten wächst, lässt sich vieles davon automatisieren: Anfragen landen sortiert in einer Liste, Standardfragen bekommen einen Antwortentwurf, und Termine werden direkt im Kalender eingetragen. Die Entscheidung, was rausgeht, bleibt bei dir. So etwas richten wir unter <a href=\"/ki-automatisierung\">KI-Prozesse und Automatisierung</a> ein. Für die Grundlagen der Planung, wer wann die Chats liest, hilft schon ein einfacher <a href=\"/kostenloser-tagesplaner-to-do-liste-als-pdf-vorlage\">Tagesplaner als PDF</a>, kostenlos zum Ausdrucken.",
      text: "",
    },
    {
      typ: "faq",
      items: [
        { q: "Was kostet WhatsApp Business?", a: "Die WhatsApp-Business-App ist kostenlos. Kosten entstehen erst bei der WhatsApp Business Platform, die über einen Anbieter läuft und bestimmte Nachrichtenarten berechnet. Für einen kleinen Betrieb mit einem Handy reicht die kostenlose App." },
        { q: "Kann ich meine private Nummer für den Betrieb nutzen?", a: "Technisch ja, empfehlenswert ist es nicht. Mit einer eigenen Geschäftsnummer trennst du Privates und Kunden, kannst den Kanal an Mitarbeiter übergeben und hast auf dem Gerät nur die Kontakte, die dort hingehören." },
        { q: "Darf ich Kunden Angebote per WhatsApp schicken?", a: "Antworten auf eine Anfrage sind kein Problem. Werbung, also Angebote, die der Kunde nicht angefragt hat, ist per elektronischer Nachricht nur mit vorheriger ausdrücklicher Einwilligung erlaubt. Hol dir das Ja vorher und biete einen einfachen Weg zum Abmelden an." },
        { q: "Muss ich auch abends und am Wochenende antworten?", a: "Nein. Wichtig ist, dass der Kunde weiß, wann die Antwort kommt. Eine Abwesenheitsnachricht außerhalb deiner Zeiten mit einem klaren Satz wie „Wir melden uns am Montag ab 8 Uhr“ reicht völlig." },
      ],
    },
  ],
  quellen: [
    { text: "WhatsApp Business: Funktionen der kostenlosen Business-App (Unternehmensprofil, Begrüßungs- und Abwesenheitsnachrichten, Schnellantworten, Labels)", url: "https://whatsappbusiness.com/products/business-app/" },
    { text: "WhatsApp-Hilfe: So verwendest du Klick-zum-Chat (Link wa.me mit Nummer und vorausgefülltem Text)", url: "https://faq.whatsapp.com/general/26000030" },
    { text: "WhatsApp Business Platform: Preise je Nachrichtenart", url: "https://whatsappbusiness.com/products/platform-pricing/" },
    { text: "WhatsApp-Datenschutzrichtlinie für den Europäischen Wirtschaftsraum, Abschnitt zu Adressbuch und Kontaktabgleich", url: "https://www.whatsapp.com/legal/privacy-policy-eea" },
    { text: "Gesetz gegen den unlauteren Wettbewerb (UWG), § 7 Unzumutbare Belästigungen: Werbung per elektronischer Post nur mit vorheriger ausdrücklicher Einwilligung", url: "https://www.gesetze-im-internet.de/uwg_2004/__7.html" },
  ],
};

export default artikel;
