import type { Artikel } from "@/lib/blog-typen";

// Neu am 30.11.2026 (Blog-Woche 4). Thema aus der Liste im Kurzbriefing,
// Beispiel ist der eigene Relaunch von pixel56.de im Oktober 2026.

const artikel: Artikel = {
  slug: "website-relaunch-ohne-rankingverlust",
  cover: "c5",
  kategorie: "Website",
  art: "technik",
  titel: "Relaunch ohne Rankingverlust: Was muss auf die Checkliste?",
  seoTitel: "Relaunch ohne Rankingverlust: Checkliste",
  teaser:
    "Eine neue Website soll mehr bringen, nicht weniger. Trotzdem verlieren viele Betriebe nach dem Relaunch Plätze bei Google. Woran das liegt, was vor dem Umzug passieren muss und was du in den ersten Wochen danach prüfst, mit unserem eigenen Relaunch als Beispiel.",
  lesezeit: 9,
  datum: "2026-11-30",
  intro:
    "Der häufigste Satz nach einem Relaunch lautet: „Die neue Seite sieht super aus, aber wir werden nicht mehr gefunden.“ Das passiert nicht, weil Google neue Websites bestraft. Es passiert, weil beim Umzug Dinge verloren gehen, die Google jahrelang gelernt hatte: Adressen, Inhalte, Verknüpfungen. Wir haben im Oktober unsere eigene Website komplett neu gebaut, auf anderer Technik, mit neuer Struktur, und dabei jede alte Adresse mitgenommen. Dieser Artikel ist die Checkliste, nach der wir dabei vorgegangen sind, und nach der wir jeden Relaunch für Kunden planen.",
  body: [
    { typ: "h2", text: "Warum verlieren Websites beim Relaunch überhaupt Rankings?" },
    {
      typ: "p",
      text: "Google kennt deine Website nicht als Ganzes, sondern als Sammlung einzelner Adressen. Für jede Adresse hat es über Jahre gelernt, wofür sie steht, wer auf sie verlinkt und wie Besucher mit ihr umgehen. Beim Relaunch passiert typischerweise eines von vier Dingen: Die Adressen ändern sich, und die alten laufen ins Leere. Inhalte werden gekürzt oder zusammengestrichen, weil die neue Seite „aufgeräumter“ sein soll. Technik aus der Entwicklungsphase bleibt aktiv, etwa die Sperre für Suchmaschinen, die auf der Testseite richtig war. Oder die interne Verlinkung ändert sich so stark, dass wichtige Seiten plötzlich nur noch über drei Klicks erreichbar sind.",
    },
    {
      typ: "p",
      text: "Jeder dieser Punkte allein kostet Plätze. Zusammen führen sie zu dem Einbruch, den viele Betriebe für das normale Schicksal eines Relaunchs halten. Es ist aber keins. Ein Relaunch, der die alten Signale sauber überträgt, verliert in der Regel nichts und gewinnt nach einigen Wochen, weil die neue Seite schneller ist und besser auf Fragen antwortet.",
    },
    { typ: "h2", text: "Was muss vor dem Relaunch passieren?" },
    {
      typ: "p",
      html: "Das Wichtigste passiert, bevor die erste neue Seite gebaut wird: das Inventar. Du brauchst eine vollständige Liste aller Adressen, die Google von deiner Seite kennt. Die Quellen dafür sind die Search Console (Bericht „Seiten“ und „Leistung“), die alte Sitemap, ein Crawl der alten Seite und die Statistik der letzten zwölf Monate. Zu jeder Adresse notierst du, ob sie Impressionen oder Klicks bringt, ob andere Seiten auf sie verlinken und ob es auf der neuen Seite eine Entsprechung gibt. Wie Google selbst einen Umzug beschreibt, steht in der Anleitung zu <a href=\"https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes\" rel=\"noopener\">Website-Umzügen mit URL-Änderungen</a>.",
      text: "",
    },
    {
      typ: "p",
      text: "Bei unserem eigenen Relaunch haben wir so 365 alte Adressen inventarisiert. Die Entscheidung danach war einfach: Jede Adresse, die bei Google bekannt war, bleibt entweder unverändert die echte Adresse oder wird dauerhaft auf ihre Nachfolgerin weitergeleitet. Alle 291 alten Standortseiten behielten ihre Adresse, obwohl die Technik dahinter komplett neu ist. Die Leistungsseiten und der Blog auch. Nur was doppelt war, wurde zusammengelegt und weitergeleitet. Ein Prüfskript vergleicht seitdem vor jeder Veröffentlichung das Inventar mit der neuen Seite und meldet, wenn eine alte Adresse weder direkt noch per Weiterleitung erreichbar wäre.",
    },
    {
      typ: "grafik",
      name: "relaunch-weiterleitung",
      text: "Jede alte Adresse bekommt eine Nachfolgerin, Seite für Seite. Die eine Adresse ohne Weiterleitung ist die, die beim Relaunch Rankings kostet.",
    },
    { typ: "h2", text: "Welche Weiterleitungen brauchst du, und wie lange?" },
    {
      typ: "ul",
      items: [
        "Dauerhafte Weiterleitung (Statuscode 301) von jeder alten Adresse auf die eine passende neue Seite. Nicht alles pauschal auf die Startseite: Das wertet Google wie eine Fehlerseite, und die Besucher finden nicht, was sie gesucht haben.",
        "Auch Bilder, PDFs und alte Varianten mit und ohne „www“ oder mit Schrägstrich am Ende. Was Google kennt, braucht ein Ziel.",
        "Keine Ketten: alt → neu, nicht alt → zwischendurch → neu. Jede Zwischenstation kostet Zeit und Signal.",
        "Die Weiterleitungen bleiben so lange wie möglich, laut Google mindestens ein Jahr. Googles Tool für Adressänderungen nennt als Untergrenze ein halbes Jahr, solange noch Besucher über die alten Adressen kommen. Wir lassen sie einfach stehen.",
        "Nach dem Umzug die neue Sitemap in der Search Console einreichen und die alte noch eine Weile online lassen, damit Google die Weiterleitungen findet.",
      ],
    },
    { typ: "h2", text: "Was darf sich am Inhalt ändern, und was nicht?" },
    {
      typ: "p",
      html: "Texte dürfen besser werden, sie dürfen nur nicht verschwinden. Wenn eine Seite für einen Suchbegriff gefunden wird, behält sie ihren Kern: das Thema im Seitentitel, in der Überschrift und in den ersten Absätzen. Drumherum kannst du kürzen, umstellen, Fragen ergänzen. Was du nicht tun solltest: Seiten löschen, die Impressionen bringen, nur weil sie nicht mehr ins Konzept passen. Lege sie zusammen und leite die schwächere auf die stärkere weiter. So haben wir zwei fast gleiche Artikel zur Frage, wie lange <a href=\"/blog/seo-dauer-bis-ergebnisse\">Suchmaschinenoptimierung dauert</a>, zu einem gemacht, statt einen zu löschen.",
      text: "",
    },
    {
      typ: "p",
      html: "Der zweite Punkt ist die interne Verlinkung. Google misst, wie wichtig eine Seite ist, auch daran, von wo sie verlinkt wird. Wenn deine wichtigste Leistungsseite auf der alten Website im Hauptmenü stand und auf der neuen nur noch im Fuß, hat sie an Gewicht verloren, ohne dass sich ein Wort geändert hat. Zeichne vor dem Umzug auf, welche Seiten von Startseite und Menü verlinkt sind, und sorge dafür, dass sie es danach auch sind. Wie Struktur und Texte zusammenspielen, beschreiben wir auf der Seite zu <a href=\"/webdesign\">Webdesign</a>.",
      text: "",
    },
    {
      typ: "cta",
      titel: "SEO-Checkliste: 30 Prüfpunkte, auch für die Zeit vor dem Relaunch",
      text: "Unternehmensprofil, Suchbegriffe, Seitentitel, Bewertungen, Technik und Messung in sieben Schritten, mit Vorlagen und Wochenplan. Kostenlos als PDF.",
      href: "/checkliste-seo",
      label: "Checkliste herunterladen",
    },
    { typ: "h2", text: "Welche Technikpunkte kosten am Tag des Umzugs Rankings?" },
    {
      typ: "ul",
      items: [
        "Die Sperre für Suchmaschinen aus der Testphase („noindex“ oder gesperrte robots.txt) muss weg. Das ist der Klassiker, und er kostet in wenigen Tagen alles.",
        "Jede Seite nennt ihre eigene, endgültige Adresse als kanonische Adresse. Test-Domains dürfen dort nicht mehr stehen.",
        "Eine Variante gewinnt: mit „www“ oder ohne, alles andere leitet dorthin weiter. Dazu ein gültiges Zertifikat, damit alles verschlüsselt läuft.",
        "Fehlerseiten liefern einen echten Fehlerstatus (404), keine leere Seite mit Status „alles gut“. Sonst füllt sich der Index mit Müll.",
        "Ladezeit und Handy-Darstellung mindestens so gut wie vorher, besser deutlich besser. Große Bilder sind der häufigste Grund für langsame neue Seiten.",
        "Strukturierte Daten (Betrieb, Bewertungen, Fragen, Stellen) wandern mit. Was auf der alten Seite als Schema stand, steht auch auf der neuen.",
        "Messung und Einwilligung laufen vom ersten Tag an. Ohne Daten weißt du nach vier Wochen nicht, ob der Relaunch geholfen hat.",
      ],
    },
    {
      typ: "bild",
      src: "/bilder/ki-projekt-pixel56-website.webp",
      alt: "Startbereich des Website-Checks auf der neuen Pixel56-Website: Adresse eingeben, in dreißig Sekunden geprüft",
      text: "Unsere eigene neue Website, hier der Website-Check: über 700 Seiten, komplett neue Technik, und trotzdem behielt jede bekannte Adresse ihr Ziel. Eigenes Projekt, Oktober 2026.",
      quelle: "Pixel56, eigenes Projekt",
    },
    { typ: "h2", text: "Was prüfst du in den ersten Wochen danach?" },
    {
      typ: "p",
      html: "In der Search Console drei Berichte: „Seiten“ zeigt, ob Google die neuen Adressen aufnimmt und ob Fehlerseiten auftauchen. „Leistung“ zeigt Impressionen und Positionen deiner wichtigsten Begriffe, am besten als Vergleich zu den vier Wochen vor dem Umzug. Und die URL-Prüfung für die zehn wichtigsten Seiten, damit du siehst, ob Google sie so liest, wie du sie gebaut hast. Schwankungen in den ersten Wochen sind normal, Google warnt selbst davor. Ein Einbruch, der nach vier Wochen noch da ist, ist keine Schwankung, sondern ein Fehler aus der Liste oben. Was die Technik deiner Seite heute hergibt, zeigt dir in dreißig Sekunden unser kostenloser <a href=\"/website-check\">Website-Check</a>.",
      text: "",
    },
    {
      typ: "p",
      html: "Bei unserem eigenen Umzug sah es so aus: Die Reichweite stieg in den ersten vier Wochen deutlich, weil die neue Seite für mehr Begriffe lesbar war. Die Klicks blieben zunächst gleich, weil die neuen Einblendungen noch weit hinten standen. Das ist das erwartbare Muster, wenn nichts verloren ging: Erst wächst die Sichtbarkeit, dann wandern die Positionen nach vorn. Was danach kommt, ist die normale Arbeit der <a href=\"/suchmaschinenoptimierung\">Suchmaschinenoptimierung</a>: Inhalte für die Begriffe, die Nachfrage zeigen, und Verlinkung für die Seiten, die tragen sollen.",
      text: "",
    },
    { typ: "h2", text: "Die Checkliste auf einen Blick" },
    {
      typ: "ul",
      items: [
        "Vor dem Bau: alle alten Adressen inventarisieren, mit Impressionen, Klicks und Verlinkung.",
        "Entscheiden: Adresse behalten, weiterleiten oder zusammenlegen. Nichts löschen, was gefunden wird.",
        "Inhalte übertragen: Thema, Titel, Überschrift und Kernaussage jeder gefundenen Seite bleiben erkennbar.",
        "Interne Verlinkung: wichtige Seiten bleiben von Startseite und Menü erreichbar.",
        "Weiterleitungen: einzeln, dauerhaft, ohne Ketten, mindestens ein Jahr.",
        "Technik am Umzugstag: Suchmaschinen-Sperre weg, kanonische Adressen, eine Domain-Variante, echte Fehlerseiten, Ladezeit, Schema, Messung.",
        "Danach: Sitemap einreichen, Search Console wöchentlich lesen, nach vier Wochen vergleichen.",
      ],
    },
    {
      typ: "p",
      html: "Wenn du vor einem Relaunch stehst und nicht weißt, was deine alte Seite bei Google schon erreicht hat, schauen wir das im <a href=\"/kontakt\">Erstgespräch</a> gemeinsam an. Oft ist das Inventar die halbe Arbeit.",
      text: "",
    },
    {
      typ: "faq",
      items: [
        { q: "Reicht es, alle alten Seiten auf die Startseite weiterzuleiten?", a: "Nein. Google behandelt pauschale Weiterleitungen auf die Startseite ähnlich wie Fehlerseiten, und die Signale der alten Seite gehen verloren. Jede alte Adresse braucht die eine neue Seite, die inhaltlich am besten passt." },
        { q: "Wie lange dauert es, bis Google den Relaunch verarbeitet hat?", a: "Bei kleinen und mittleren Websites meist einige Wochen, bei großen länger. In dieser Zeit schwanken Positionen, das ist normal. Ein Einbruch, der nach vier Wochen noch da ist, hat eine konkrete Ursache und lässt sich finden." },
        { q: "Kann ich beim Relaunch gleichzeitig Domain und Struktur ändern?", a: "Möglich, aber riskanter, weil du bei Problemen nicht weißt, woran es lag. Wenn es geht, erst die Technik und Struktur umziehen, die Domain in einem zweiten Schritt. Beides zusammen nur mit vollständigem Inventar und sauberen Weiterleitungen." },
        { q: "Muss die neue Website dieselben Texte haben wie die alte?", a: "Nein, sie darf besser werden. Was bleiben muss, ist der Kern jeder Seite, die gefunden wird: Thema, Seitentitel, Überschrift. Kürzen, umstellen und Fragen ergänzen ist ausdrücklich erwünscht, löschen nicht." },
      ],
    },
  ],
  quellen: [
    { text: "Google Search Central: Website-Umzug mit URL-Änderungen, Empfehlung, Weiterleitungen so lange wie möglich und mindestens ein Jahr zu behalten", url: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" },
    { text: "Google Search Console-Hilfe: Tool zur Adressänderung, Weiterleitungen mindestens 180 Tage beibehalten", url: "https://support.google.com/webmasters/answer/9370220" },
    { text: "Eigenes Projekt: Relaunch von pixel56.de im Oktober 2026 mit 365 inventarisierten Bestandsadressen, davon 291 Standortseiten mit unveränderter Adresse; Prüfskript vor jeder Veröffentlichung" },
  ],
};

export default artikel;
