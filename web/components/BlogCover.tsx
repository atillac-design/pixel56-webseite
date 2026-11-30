import { artVon, artikelArten, hinweisLabel, istNeu, titelbildVon, type CoverQuelle } from "@/lib/blog-cover";
import { coverKlasse } from "@/lib/blog";

/**
 * Titelbild einer Blog-Karte oder eines Artikels: Foto, farbiger Rahmen je
 * Art, Marke der Art unten links, „Neu“ oder Hinweis oben rechts, Logo unten
 * rechts. Ohne Foto bleibt die bisherige Themengrafik auf Farbverlauf.
 */

function ArtSymbol({ art }: { art: string }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (art) {
    case "anleitung":
      return <svg viewBox="0 0 24 24" aria-hidden="true"><path {...p} d="M4 12.5l5 5L20 6.5" /></svg>;
    case "strategie":
      return <svg viewBox="0 0 24 24" aria-hidden="true"><path {...p} d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1.1 2.1h4.8c.1-.9.5-1.6 1.1-2.1A6 6 0 0 0 12 3z" /></svg>;
    case "technik":
      return <svg viewBox="0 0 24 24" aria-hidden="true"><path {...p} d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></svg>;
    case "werbung":
      return <svg viewBox="0 0 24 24" aria-hidden="true"><path {...p} d="M4 10v4h3l7 4V6l-7 4H4zM17 9.5a3.5 3.5 0 0 1 0 5" /></svg>;
    default:
      return <svg viewBox="0 0 24 24" aria-hidden="true"><path {...p} d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" /></svg>;
  }
}

export default function BlogCover({ artikel, variante = "karte", prioritaet = false, className = "" }: { artikel: CoverQuelle; variante?: "karte" | "gross" | "artikel"; prioritaet?: boolean; className?: string }) {
  const art = artVon(artikel);
  const info = artikelArten[art];
  const bild = titelbildVon(artikel);
  const neu = istNeu(artikel.datum);
  const hinweis = artikel.hinweis ? hinweisLabel[artikel.hinweis] : null;
  const klassen = ["blog-cover", artikel.cover || "c1", coverKlasse(artikel.kategorie), `art-${art}`, bild ? "hat-bild" : "", neu ? "ist-neu" : "", `cover-${variante}`, className]
    .filter(Boolean)
    .join(" ");
  const groesse = variante === "karte" ? "(max-width: 560px) 100vw, (max-width: 900px) 50vw, 33vw" : "(max-width: 900px) 100vw, 1040px";

  return (
    <div className={klassen} style={{ ["--art" as string]: info.farbe }}>
      {bild && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={bild.src} alt={bild.alt} loading={prioritaet ? "eager" : "lazy"} decoding="async" sizes={groesse} />
      )}
      <span className="bc-schatten" aria-hidden="true" />
      <span className="bc-art">
        <ArtSymbol art={art} />
        {info.label}
      </span>
      {(neu || hinweis) && (
        <span className="bc-marken">
          {neu && <span className="bc-neu">Neu</span>}
          {hinweis && <span className="bc-hinweis">{hinweis}</span>}
        </span>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="bc-logo" src="/bilder/logo-pixel56-180.webp" alt="" aria-hidden="true" width={180} height={77} loading="lazy" decoding="async" />
    </div>
  );
}

/** Kurze Legende für Übersichtsseiten: was Farben und Marken bedeuten. */
export function CoverLegende() {
  return (
    <ul className="blog-legende" aria-label="Was die Farben und Marken bedeuten">
      {(Object.keys(artikelArten) as Array<keyof typeof artikelArten>).map((k) => (
        <li key={k} style={{ ["--art" as string]: artikelArten[k].farbe }}>
          <i aria-hidden="true" />
          <b>{artikelArten[k].label}</b> {artikelArten[k].kurz}
        </li>
      ))}
      <li className="legende-neu"><b>Neu</b> jünger als drei Wochen</li>
      <li className="legende-hinweis"><b>Meistgelesen</b> meiste Google-Klicks im letzten Quartal</li>
    </ul>
  );
}
