import type { Artikel, ArtikelArt, ArtikelHinweis, Block } from "@/lib/blog-typen";

/**
 * Titelbilder und Marken der Blog-Karten (Wunsch des Inhabers, 30.11.2026):
 * Jeder Artikel bekommt ein Foto, einen farbigen Rahmen je Art, eine
 * „Neu“-Marke in den ersten drei Wochen und optional einen Hinweis.
 * Keine KI-generierten Bilder: nur freigegebene Fotos aus public/bilder.
 */

export const artikelArten: Record<ArtikelArt, { label: string; kurz: string; farbe: string; beschreibung: string }> = {
  anleitung: { label: "Anleitung", kurz: "Tipps & Schritte", farbe: "#22c55e", beschreibung: "Schritt für Schritt umsetzbar" },
  strategie: { label: "Strategie", kurz: "Idee & Entscheidung", farbe: "#facc15", beschreibung: "Einordnung und Entscheidungshilfe" },
  technik: { label: "Technik", kurz: "Aufbau & Technik", farbe: "#3f80fd", beschreibung: "Website, Struktur, Relaunch" },
  werbung: { label: "Werbung", kurz: "Anzeigen & Kunden", farbe: "#ff3951", beschreibung: "Google Ads, Meta Ads, Anfragen" },
  ki: { label: "KI", kurz: "Künstliche Intelligenz", farbe: "#8b5cf6", beschreibung: "KI im Betriebsalltag" },
};

export const hinweisLabel: Record<ArtikelHinweis, string> = {
  meistgelesen: "Meistgelesen",
  empfehlung: "Tipp der Redaktion",
};

/** Standard-Art je Kategorie, wenn der Artikel keine eigene nennt. */
const artJeKategorie: Record<string, ArtikelArt> = {
  Webdesign: "technik",
  Website: "technik",
  Webseite: "technik",
  Technik: "technik",
  "Marketing-Tools": "technik",
  SEO: "anleitung",
  Lokal: "anleitung",
  "Meta-Ads": "werbung",
  Kampagnen: "werbung",
  "Soziale Medien": "strategie",
  Wachstum: "strategie",
  "Künstliche Intelligenz": "ki",
  KI: "ki",
};

/** Standardfoto je Kategorie: nur freigegebene Fotos und Projektbilder aus public/bilder. */
const bildJeKategorie: Record<string, { src: string; alt: string }> = {
  Webdesign: { src: "/bilder/projekt-curlyann-ipad.webp", alt: "Website eines Kundenprojekts von Pixel56 auf einem Tablet" },
  Website: { src: "/bilder/projekt-curlyann-ipad.webp", alt: "Website eines Kundenprojekts von Pixel56 auf einem Tablet" },
  Webseite: { src: "/bilder/kmu-webseiten-mockup.webp", alt: "Website-Entwurf auf verschiedenen Bildschirmen" },
  Technik: { src: "/bilder/allgemein-laptop.webp", alt: "Laptop mit geöffneter Website auf einem Schreibtisch" },
  "Marketing-Tools": { src: "/bilder/allgemein-laptop.webp", alt: "Laptop mit geöffneter Website auf einem Schreibtisch" },
  SEO: { src: "/bilder/foto-strategie-schach.webp", alt: "Schachfiguren als Sinnbild für Strategie" },
  Lokal: { src: "/bilder/koblenz-rhein.webp", alt: "Koblenz am Rhein" },
  "Meta-Ads": { src: "/bilder/ads-meta-beispiel.webp", alt: "Beispielansicht von Anzeigen im Instagram-Feed und in der Story" },
  Kampagnen: { src: "/bilder/ads-meta-beispiel.webp", alt: "Beispielansicht von Anzeigen im Instagram-Feed und in der Story" },
  "Soziale Medien": { src: "/bilder/content-creative-recruiting.webp", alt: "Social-Media-Motiv aus einer Kampagne" },
  Wachstum: { src: "/bilder/foto-idee-gluehbirne.webp", alt: "Glühbirne als Sinnbild für eine Idee" },
  "Künstliche Intelligenz": { src: "/bilder/ki-projekt-teykto-laptop.webp", alt: "Laptop mit dem Bestellsystem Teykto, einem Produkt von Pixel56" },
  KI: { src: "/bilder/ki-projekt-teykto-laptop.webp", alt: "Laptop mit dem Bestellsystem Teykto, einem Produkt von Pixel56" },
};

export type CoverQuelle = {
  titel: string;
  kategorie: string;
  cover?: string;
  datum?: string;
  art?: ArtikelArt;
  hinweis?: ArtikelHinweis;
  titelbild?: { src: string; alt: string };
  body?: Block[];
};

export function artVon(a: Pick<CoverQuelle, "art" | "kategorie">): ArtikelArt {
  return a.art ?? artJeKategorie[a.kategorie] ?? "strategie";
}

/** Neu = jünger als drei Wochen, gemessen am Zeitpunkt des Builds (die Seite wird wöchentlich gebaut). */
export function istNeu(datum?: string, heute: Date = new Date()): boolean {
  if (!datum) return false;
  const t = new Date(datum).getTime();
  if (Number.isNaN(t)) return false;
  const tage = (heute.getTime() - t) / 86_400_000;
  return tage >= 0 && tage <= 21;
}

export function titelbildVon(a: CoverQuelle): { src: string; alt: string } | null {
  if (a.titelbild) return a.titelbild;
  const erstes = a.body?.find((b): b is Extract<Block, { typ: "bild" }> => b.typ === "bild");
  if (erstes) return { src: erstes.src, alt: erstes.alt };
  return bildJeKategorie[a.kategorie] ?? null;
}

export function coverQuelle(a: Artikel): CoverQuelle {
  return { titel: a.titel, kategorie: a.kategorie, cover: a.cover, datum: a.datum, art: a.art, hinweis: a.hinweis, titelbild: a.titelbild, body: a.body };
}
