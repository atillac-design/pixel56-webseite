import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import BreadcrumbLd from "@/components/BreadcrumbLd";
import { ArrowIcon, ContactStrip, FaqList, RefCard, Reviews, Stepper, type RefItem } from "@/components/ui";
import { getFallstudie } from "@/lib/projekte";
import { verifiedProjectVoices, type VerifiedReview } from "@/lib/verified-reviews";
import { projectPath } from "@/lib/routes";
import { handwerkRatgeber as ratgeber } from "@/lib/handwerk";
import { site } from "@/lib/site";

/**
 * Themenseite Handwerk. Grund (Search Console bis 19.12.2026): Bei
 * Handwerk-Suchen steht Pixel56 schon weit vorn („meta ads handwerk“ Platz 4,
 * „mehr anfragen bekommen handwerksbetrieb“ Platz 5), aber es gab keine Seite,
 * die Leistungen, Projekte und Ratgeber zum Handwerk bündelt. Nur echte
 * Projekte und geprüfte Stimmen, keine Preise, keine erfundenen Zahlen.
 */

const pfad = "/handwerk";

export const metadata: Metadata = {
  title: "Marketing für Handwerker: Website, Google & Ads",
  description:
    "Mehr passende Anfragen und Bewerber für deinen Handwerksbetrieb: Website, Google-Profil, Google Ads und Meta Ads in der richtigen Reihenfolge. Aus Koblenz, deutschlandweit.",
  alternates: { canonical: pfad },
  openGraph: {
    title: "Marketing für Handwerksbetriebe | Pixel56",
    description: "Website, Google-Profil, Google Ads und Meta Ads für Handwerksbetriebe. Mit echten Projekten aus Dach, Bau und Abbruch.",
    url: pfad,
  },
};

const situationen = [
  {
    tag: "Situation 01",
    titel: "Es kommen zu wenig passende Anfragen",
    text: "Das Telefon klingelt, aber für Kleinkram, Preisvergleiche oder Aufträge außerhalb deines Gebiets. Meist fehlt eine Website, die zeigt, was du wirklich machst, und ein klarer Weg zur Anfrage mit den richtigen Angaben.",
    links: [
      { href: "/webdesign", label: "Webdesign für Handwerksbetriebe" },
      { href: "/blog/5-einfache-tipps-um-mehr-kundenanfragen-als-handwerker-zu-bekommen", label: "Ratgeber: Die 5 Hebel für mehr Anfragen" },
    ],
  },
  {
    tag: "Situation 02",
    titel: "Bei Google findet dich kaum jemand",
    text: "Wer „Dachdecker“ oder „Elektriker“ plus Ort sucht, sieht zuerst die Karte mit drei Betrieben. Dort entscheiden das Google-Unternehmensprofil, die Bewertungen und eine Website, die Google versteht.",
    links: [
      { href: "/suchmaschinenoptimierung", label: "SEO-Grundlagen" },
      { href: "/blog/mehr-google-rezensionen-handwerksbetrieb", label: "Ratgeber: Mehr Google-Bewertungen" },
    ],
  },
  {
    tag: "Situation 03",
    titel: "Die Arbeit ist da, die Leute fehlen",
    text: "Stellenanzeigen in Portalen laufen ins Leere, weil gute Gesellen nicht aktiv suchen. Erreichen kannst du sie dort, wo sie ohnehin scrollen: mit echten Bildern aus dem Betrieb und einer Bewerbung, die in zwei Minuten erledigt ist.",
    links: [
      { href: "/mitarbeitergewinnung", label: "Mitarbeitergewinnung" },
      { href: "/blog/mitarbeiter-finden-social-media", label: "Ratgeber: Mitarbeiter über Social Media finden" },
    ],
  },
];

const reihenfolge = [
  {
    nr: "01",
    tag: "Fundament",
    title: "Google-Profil und Bewertungen",
    text: "Kostet nichts außer Zeit und wirkt bei jeder Suche mit Ortsbezug. Vollständiges Profil, echte Fotos, Einzugsgebiet, und nach jedem guten Auftrag die Bitte um eine Bewertung.",
  },
  {
    nr: "02",
    tag: "Anlaufstelle",
    title: "Eine Website, die Anfragen sortiert",
    text: "Leistungen, Einzugsgebiet, echte Projektfotos und ein Anfrageweg, der die wichtigen Angaben gleich mitliefert. Schnell auf dem Handy, denn dort wird der Handwerker gesucht.",
  },
  {
    nr: "03",
    tag: "Akuter Bedarf",
    title: "Google Ads für Suchende",
    text: "Wer „Dach undicht“ oder „Heizung ausgefallen“ sucht, will heute jemanden erreichen. Anzeigen nur für dein Gebiet und nur für Suchbegriffe mit Auftragsabsicht, gemessen bis zur Anfrage.",
  },
  {
    nr: "04",
    tag: "Bewerber und Bekanntheit",
    title: "Meta Ads auf Facebook und Instagram",
    text: "Für Menschen, die gerade nicht suchen: wechselwillige Fachkräfte und Hausbesitzer in deiner Region. Mit Motiven aus deinem Betrieb statt Stockfotos.",
  },
  {
    nr: "05",
    tag: "Dranbleiben",
    title: "Messen und nachschärfen",
    text: "Welche Anfrage kam über Google, welche über die Anzeige, welche über WhatsApp? Wer das weiß, steckt das Budget dorthin, wo Aufträge entstehen, und lässt den Rest weg.",
  },
];

const projektSlugs = ["gm-dachdecker", "dachdecker-region-koblenz", "dema-bedachungen", "oktay-coemertler", "discounthaus-holding"];

const faqs = [
  {
    q: "Arbeitet ihr nur mit Handwerksbetrieben?",
    a: "Nein, aber Handwerk und Bau sind ein Schwerpunkt: Dachdecker, Abbruch- und Tiefbau, Modulbau. Die Abläufe kennen wir, von der Anfrage über die Baustellenfotos bis zur Bewerbung.",
  },
  {
    q: "Womit sollte ich anfangen, wenn das Budget knapp ist?",
    a: "Mit dem Google-Unternehmensprofil und den Bewertungen, das kostet nur Zeit. Danach eine Website, die Anfragen sortiert. Werbung lohnt sich erst, wenn die Seite, auf der die Anzeige landet, überzeugt.",
  },
  {
    q: "Ich habe keine Zeit für Social Media. Geht es trotzdem?",
    a: "Ja. Für Kunden ist Social Media im Handwerk selten der erste Hebel. Für Bewerber lohnt es sich eher, und dafür reichen echte Fotos und kurze Videos von der Baustelle, die wir mit dir planen oder vor Ort drehen.",
  },
  {
    q: "Lohnt sich Google Ads für meinen Betrieb?",
    a: "Vor allem dann, wenn ein Auftrag deutlich mehr wert ist, als eine Anfrage über Anzeigen kostet, und wenn du die Anfragen auch bearbeiten kannst. Wie du das vorher grob durchrechnest, steht im Ratgeber zu Google Ads für Handwerker.",
  },
  {
    q: "Was kostet eine Website für einen Handwerksbetrieb?",
    a: "Das hängt vom Umfang ab: Anzahl der Leistungen, Projektgalerie, Karrierebereich, Texte. Im kostenlosen Erstgespräch bekommst du eine klare Einschätzung. Worauf es beim Preis ankommt, erklärt der Ratgeber zu Website-Kosten.",
  },
  {
    q: "Kommt ihr auch vor Ort?",
    a: "In der Region Koblenz ja, etwa für Fotos und Videos aus dem Betrieb. Alles andere läuft deutschlandweit per Video-Call, Telefon und WhatsApp, mit einem festen Ansprechpartner.",
  },
];

export default function HandwerkPage() {
  const referenzen: RefItem[] = projektSlugs
    .map((slug) => getFallstudie(slug))
    .filter((projekt): projekt is NonNullable<typeof projekt> => Boolean(projekt))
    .map((projekt) => ({
      variant: projekt.variant,
      img: projekt.bild,
      href: projectPath(projekt.slug),
      cat: projekt.kunde,
      title: projekt.titel,
      text: projekt.teaser,
      tag: `${projekt.tags.join(" · ")} · ${projekt.jahr}`,
    }));

  const stimmen: VerifiedReview[] = ["gm-dachdecker", "discounthaus-holding", "van-den-berg"]
    .map((key) => verifiedProjectVoices[key])
    .filter((stimme): stimme is VerifiedReview => Boolean(stimme));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${site.url}${pfad}#service`,
    name: "Marketing für Handwerksbetriebe",
    serviceType: "Webdesign, Google Ads, Meta Ads und lokale Sichtbarkeit für Handwerksbetriebe",
    url: `${site.url}${pfad}`,
    audience: { "@type": "BusinessAudience", name: "Handwerksbetriebe" },
    areaServed: { "@type": "Country", name: "Deutschland" },
    provider: { "@type": "ProfessionalService", "@id": `${site.url}/#organization`, name: site.name, url: site.url },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <BreadcrumbLd items={[{ name: "Leistungen", href: "/dienstleistung" }, { name: "Marketing für Handwerksbetriebe", href: pfad }]} />

      <main className="service-premium page-suite">
        <div className="sheet">
          <SiteNav crumb={{ section: "Branchen", page: "Handwerk" }} />

          <header className="service-premium-hero">
            <div className="service-premium-glow" aria-hidden="true" />
            <div className="service-premium-copy">
              <div className="premium-kicker">HANDWERK · BAU · AUS KOBLENZ, DEUTSCHLANDWEIT</div>
              <h1>
                <span>Marketing für</span>
                <span className="service-hero-accent">Handwerksbetriebe.</span>
                <span>Anfragen und Bewerber.</span>
              </h1>
              <p>
                Du bist auf der Baustelle, nicht am Schreibtisch. Deshalb muss
                dein Auftritt die Arbeit allein machen: gefunden werden, wenn
                jemand einen Betrieb wie deinen sucht, passende Anfragen
                einsammeln und Fachkräfte überzeugen. Wir bauen das in der
                Reihenfolge, die für dein Budget den größten Unterschied macht.
              </p>
              <div className="premium-actions">
                <Link className="btn-primary" href="/website-check">
                  Website kostenlos prüfen <ArrowIcon />
                </Link>
                <Link className="btn-text" href="#reihenfolge">
                  Was zuerst? ↓
                </Link>
              </div>
              <div className="premium-proof" aria-label="Schwerpunkte">
                <span>Dach &amp; Bau</span>
                <span>Anfragen</span>
                <span>Bewerber</span>
                <span>Ein Ansprechpartner</span>
              </div>
            </div>

            <div className="web-experience-board" aria-label="Ausschnitt aus einem echten Projekt: Website eines Dachdeckerbetriebs aus der Region Koblenz">
              <div className="web-board-top">
                <span>PROJEKT · DACHDECKERBETRIEB</span>
                <i>LIVE</i>
              </div>
              <div className="web-browser-stage">
                <div className="web-browser-bar" aria-hidden="true">
                  <span /><span /><span />
                  <b>Dachdeckerbetrieb, Region Koblenz</b>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="hw-shot" src="/bilder/projekt-dachdecker-start.webp" alt="Startseite der Dachdecker-Website: Einstieg mit Foto, Kurzvorstellung und Leistungsübersicht" />
              </div>
              <div className="web-board-signals">
                <div><span>01</span><b>Profil</b><small>gefunden</small></div>
                <div><span>02</span><b>Website</b><small>überzeugt</small></div>
                <div><span>03</span><b>Anfrage</b><small>mit Angaben</small></div>
                <div><span>04</span><b>Bewerber</b><small>ohne Umweg</small></div>
              </div>
            </div>
          </header>
        </div>

        <div className="editorial-shell service-editorial">
          <div className="sheet">
            <section className="service-summary service-summary-premium reveal theme-light" aria-label="Handwerk bei Pixel56 auf einen Blick">
              <div>
                <span>Für wen</span>
                <strong>Handwerks- und Baubetriebe, vom Meisterbetrieb bis zur Gruppe</strong>
              </div>
              <div>
                <span>Ziel</span>
                <strong>Passende Anfragen und Bewerbungen</strong>
              </div>
              <div>
                <span>Bausteine</span>
                <strong>Website, Google-Profil, Google Ads, Meta Ads</strong>
              </div>
              <div>
                <span>Region</span>
                <strong>Koblenz vor Ort, sonst deutschlandweit</strong>
              </div>
            </section>

            <section className="band theme-light" id="situationen">
              <div className="band-head reveal">
                <div>
                  <span className="band-tag">01 — Wo drückt es?</span>
                  <h2 className="band-title">
                    Drei Lagen, <em>die wir im Handwerk ständig sehen</em>
                  </h2>
                </div>
                <p className="band-note">
                  Jede Lage braucht einen anderen ersten Schritt. Wer alles
                  gleichzeitig anfängt, verteilt das Budget zu dünn.
                </p>
              </div>
              <div className="audience-grid cols-3 reveal">
                {situationen.map((s) => (
                  <article className="audience-card" key={s.tag}>
                    <span>{s.tag}</span>
                    <h3>{s.titel}</h3>
                    <p>{s.text}</p>
                    <ul className="hw-links">
                      {s.links.map((l) => (
                        <li key={l.href}>
                          <Link className="body-link" href={l.href}>
                            {l.label} <ArrowIcon />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            <section className="band theme-light" id="reihenfolge">
              <div className="band-head reveal">
                <div>
                  <span className="band-tag">02 — Die Reihenfolge</span>
                  <h2 className="band-title">
                    Erst das Fundament, <em>dann die Werbung</em>
                  </h2>
                </div>
                <p className="band-note">
                  Anzeigen auf eine schwache Seite zu schicken, kostet doppelt.
                  Deshalb bauen wir von unten nach oben.
                </p>
              </div>
              <Stepper steps={reihenfolge} />
              <p className="lead reveal hw-note">
                Ausführlich mit Beispielen:{" "}
                <Link href="/blog/marketing-prioritaeten-handwerksbetrieb">Website, Google Ads oder Social Media: Was zuerst?</Link>
              </p>
            </section>

            <section className="band theme-light" id="projekte">
              <div className="band-head reveal">
                <div>
                  <span className="band-tag">03 — Projekte</span>
                  <h2 className="band-title">
                    Aus dem Handwerk, <em>für das Handwerk</em>
                  </h2>
                </div>
                <p className="band-note">
                  Echte Projekte aus Dach, Abbruch- und Tiefbau und Modulbau.
                  Ein Betrieb möchte nicht genannt werden, er erscheint ohne Namen.
                </p>
              </div>
              <div className="ref-grid-3 reveal">
                {referenzen.map((reference) => (
                  <RefCard item={reference} key={reference.href} />
                ))}
              </div>
              <p className="lead reveal hw-note">
                Du bist Dachdecker? Alles, was eine Website für dein Gewerk können muss:{" "}
                <Link href="/handwerk/dachdecker">Website für Dachdecker</Link>
              </p>
            </section>

            <section className="band theme-light" id="stimmen">
              <Reviews reviews={stimmen} items={stimmen} />
            </section>

            <section className="band theme-light" id="ratgeber">
              <div className="band-head reveal">
                <div>
                  <span className="band-tag">04 — Ratgeber</span>
                  <h2 className="band-title">
                    Selbst anpacken? <em>Hier steht, wie es geht</em>
                  </h2>
                </div>
                <p className="band-note">
                  Unsere Artikel für Handwerksbetriebe, nach Thema sortiert.
                  Ohne Platz-1-Versprechen, mit Quellen.
                </p>
              </div>
              <div className="mini-grid reveal">
                {ratgeber.map((g) => (
                  <div key={g.gruppe}>
                    <b>{g.gruppe}</b>
                    <ul className="hw-links">
                      {g.artikel.map((a) => (
                        <li key={a.href}>
                          <Link href={a.href}>{a.titel}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section className="band theme-light" id="faq">
              <div className="band-head reveal">
                <div>
                  <span className="band-tag">05 — Häufige Fragen</span>
                  <h2 className="band-title">
                    Was Handwerksbetriebe <em>uns fragen</em>
                  </h2>
                </div>
              </div>
              <FaqList items={faqs} />
            </section>
          </div>
        </div>

        <div className="sheet service-ending">
          <ContactStrip />
          <section className="close-cta reveal" id="kontakt">
            <div className="close-glow" />
            <h2>
              Wo verlierst du gerade <em>Anfragen?</em>
            </h2>
            <a className="btn-primary" href="https://calendly.com/pixel56/15min" target="_blank" rel="noopener noreferrer">
              Kostenloses Erstgespräch <ArrowIcon />
            </a>
          </section>
          <SiteFooter />
        </div>
      </main>
    </>
  );
}
