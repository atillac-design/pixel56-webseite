/**
 * Ratgeber für Handwerksbetriebe, gebündelt auf /handwerk. Die Artikel
 * verweisen im Kasten „Passend zum Thema“ zurück auf die Themenseite, damit
 * Google den Zusammenhang erkennt (Themen-Cluster).
 */
export const handwerkPfad = "/handwerk";

export const handwerkRatgeber = [
  {
    gruppe: "Anfragen",
    artikel: [
      { href: "/blog/5-einfache-tipps-um-mehr-kundenanfragen-als-handwerker-zu-bekommen", titel: "Mehr Anfragen als Handwerksbetrieb: Welche 5 Hebel wirken zuerst?" },
      { href: "/blog/marketing-prioritaeten-handwerksbetrieb", titel: "Website, Google Ads oder Social Media: Was zuerst?" },
      { href: "/blog/whatsapp-als-kundenkanal", titel: "WhatsApp als Kundenkanal richtig einrichten" },
    ],
  },
  {
    gruppe: "Google und Bewertungen",
    artikel: [
      { href: "/blog/seo-fur-handwerker-steigere-deine-sichtbarkeit", titel: "SEO für Handwerker: Sichtbarkeit steigern" },
      { href: "/blog/google-business-profil-optimieren", titel: "Google-Unternehmensprofil optimieren" },
      { href: "/blog/mehr-google-rezensionen-handwerksbetrieb", titel: "Mehr Google-Bewertungen: Wie fragst du richtig?" },
      { href: "/blog/auf-google-bewertungen-antworten", titel: "Auf Google-Bewertungen antworten, mit Vorlagen" },
    ],
  },
  {
    gruppe: "Werbung",
    artikel: [
      { href: "/blog/google-ads-fuer-handwerker", titel: "Google Ads für Handwerker" },
      { href: "/blog/meta-ads-mehr-kunden-fur-handwerker-kmu", titel: "Meta Ads für Handwerk und KMU: Wie kommen daraus Kunden?" },
      { href: "/blog/meta-ads-budget-handwerksbetrieb", titel: "Meta Ads Budget: Was sollte ein Handwerksbetrieb einplanen?" },
      { href: "/blog/google-ads-oder-meta-ads", titel: "Google Ads oder Meta Ads: Was passt zu dir?" },
    ],
  },
  {
    gruppe: "Website und Mitarbeiter",
    artikel: [
      { href: "/blog/website-kosten-handwerksbetriebe", titel: "Website-Kosten für Handwerksbetriebe: Was ist realistisch?" },
      { href: "/blog/warum-langsame-website-kunden-kostet", titel: "Warum kostet eine langsame Website Kunden?" },
      { href: "/blog/mitarbeiter-finden-social-media", titel: "Mitarbeiter finden über Social Media" },
      { href: "/blog/karriereseite-die-bewerbungen-bringt", titel: "Eine Karriereseite, die Bewerbungen bringt" },
    ],
  },
];

export const handwerkArtikelSlugs = new Set(
  handwerkRatgeber.flatMap((g) => g.artikel.map((a) => a.href.replace("/blog/", ""))),
);
