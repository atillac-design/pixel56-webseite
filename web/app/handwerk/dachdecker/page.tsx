import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import BreadcrumbLd from "@/components/BreadcrumbLd";
import { ArrowIcon, ContactStrip, FaqList, RefCard, Reviews, Stepper, type RefItem } from "@/components/ui";
import { getFallstudie } from "@/lib/projekte";
import { verifiedProjectVoices, type VerifiedReview } from "@/lib/verified-reviews";
import { projectPath } from "@/lib/routes";
import { handwerkPfad } from "@/lib/handwerk";
import { site } from "@/lib/site";

/**
 * Gewerkseite Dachdecker. Belegt durch drei echte Projekte (GM-Dachdecker,
 * Dachdeckerbetrieb aus der Region Koblenz, DEMA Bedachungen). Keine Preise,
 * keine Dauer-Versprechen, nur geprüfte Kundenstimmen.
 */

const pfad = "/handwerk/dachdecker";

export const metadata: Metadata = {
  title: "Website für Dachdecker: Anfragen und Bewerber",
  description:
    "Website für deinen Dachdeckerbetrieb: Leistungen einzeln gezeigt, schneller Weg bei Sturmschäden, echte Baustellenfotos und eine Karriereseite für Gesellen. Mit echten Dachdecker-Projekten.",
  alternates: { canonical: pfad },
  openGraph: {
    title: "Website für Dachdecker | Pixel56",
    description: "Was eine Dachdecker-Website leisten muss, mit drei echten Projekten aus dem Dachhandwerk.",
    url: pfad,
  },
};

const anforderungen = [
  {
    b: "Jede Leistung bekommt ihren Platz",
    small: "Wer „Flachdach abdichten“ sucht, will eine Seite zum Flachdach, keine Liste mit zwölf Stichworten. Steildach, Flachdach, Abdichtung, Dachfenster und Reparatur einzeln erklärt, mit Fotos aus deinen Projekten.",
  },
  {
    b: "Schnell erreichbar, wenn es reinregnet",
    small: "Nach einem Sturm zählt jede Stunde. Telefon und WhatsApp sind auf dem Handy immer sichtbar, und ein Foto vom Schaden kommt gleich mit der Anfrage, damit du einschätzen kannst, ob es eilt.",
  },
  {
    b: "Echte Fotos statt Stockbilder",
    small: "Kunden lassen Fremde auf ihr Dach und ins Haus. Baustellen, Team und Fahrzeuge zeigen, wer da kommt. Ein Stockfoto mit lachendem Handwerker erkennt jeder sofort.",
  },
  {
    b: "Das Einzugsgebiet ist klar",
    small: "Die Orte, in die du fährst, stehen auf der Seite. Das hilft Google bei der Zuordnung und erspart dir Anfragen aus 80 Kilometern Entfernung.",
  },
  {
    b: "Bewertungen sind sichtbar",
    small: "Deine Google-Bewertungen gehören auf die Website, mit Link zum Profil. Wer zwischen drei Betrieben schwankt, liest genau dort nach.",
  },
  {
    b: "Gesellen bewerben sich in zwei Minuten",
    small: "Eine Karriereseite mit Einblick in den Betrieb und einer Bewerbung, die ohne E-Mail-Programm direkt hochgeladen wird. Genau so haben wir es für den GM-Dachdecker Meisterbetrieb gebaut.",
  },
];

const ablauf = [
  { nr: "01", tag: "Erstgespräch", title: "Was soll die Seite bringen?", text: "Mehr Aufträge in einer bestimmten Sparte, weniger Kleinkram, mehr Bewerber? Daraus ergibt sich, was auf die Seite muss und was nicht." },
  { nr: "02", tag: "Struktur", title: "Leistungen und Texte", text: "Wir legen fest, welche Leistung eine eigene Seite bekommt, und schreiben die Texte so, wie Kunden suchen, nicht wie im Fachbuch." },
  { nr: "03", tag: "Bilder", title: "Fotos aus deinem Betrieb", text: "Du lieferst Baustellenfotos, oder wir kommen in der Region Koblenz für Fotos und kurze Videos vorbei." },
  { nr: "04", tag: "Umsetzung", title: "Schnell, mobil, sauber", text: "Gebaut für das Handy, mit kurzen Ladezeiten, Impressum, Datenschutz und einem Anfrageweg, der die wichtigen Angaben mitliefert." },
  { nr: "05", tag: "Livegang", title: "Google-Profil passend machen", text: "Website und Google-Unternehmensprofil erzählen dasselbe: gleiche Leistungen, gleiches Einzugsgebiet, gleiche Kontaktdaten." },
];

const faqs = [
  {
    q: "Ich habe genug Aufträge. Brauche ich trotzdem eine bessere Website?",
    a: "Oft geht es dann nicht um mehr, sondern um bessere Aufträge und um Personal. Eine Website, die deine Schwerpunkte zeigt, zieht passendere Anfragen an, und eine gute Karriereseite ist im Dachhandwerk häufig der wichtigere Teil.",
  },
  {
    q: "Kann ich die Fotos selbst machen?",
    a: "Ja. Handyfotos von der Baustelle reichen, wenn sie scharf und hell sind. Wir sagen dir vorher, welche Motive fehlen. In der Region Koblenz kommen wir auf Wunsch auch selbst vorbei.",
  },
  {
    q: "Kümmert ihr euch auch um Google?",
    a: "Ja. Die Website wird technisch sauber gebaut und mit deinem Google-Unternehmensprofil abgestimmt. Auf Wunsch übernehmen wir Google Ads für Suchen wie „Dachdecker“ plus Ort, nur in deinem Einzugsgebiet.",
  },
  {
    q: "Was kostet eine Website für einen Dachdeckerbetrieb?",
    a: "Das hängt davon ab, wie viele Leistungen eine eigene Seite bekommen, ob eine Projektgalerie und ein Karrierebereich dazukommen und wer die Texte schreibt. Im Erstgespräch bekommst du eine klare Einschätzung. Worauf es beim Preis ankommt, steht im Ratgeber zu Website-Kosten für Handwerksbetriebe.",
  },
  {
    q: "Arbeitet ihr nur in der Region Koblenz?",
    a: "Nein. Der GM-Dachdecker Meisterbetrieb sitzt zum Beispiel in der Pfalz. Fotos vor Ort machen wir in der Region Koblenz, alles andere läuft per Telefon, Video-Call und WhatsApp.",
  },
];

export default function DachdeckerPage() {
  const referenzen: RefItem[] = ["gm-dachdecker", "dachdecker-region-koblenz", "dema-bedachungen"]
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

  const stimmen: VerifiedReview[] = ["gm-dachdecker"]
    .map((key) => verifiedProjectVoices[key])
    .filter((stimme): stimme is VerifiedReview => Boolean(stimme));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${site.url}${pfad}#service`,
    name: "Website für Dachdecker",
    serviceType: "Webdesign für Dachdeckerbetriebe",
    url: `${site.url}${pfad}`,
    audience: { "@type": "BusinessAudience", name: "Dachdeckerbetriebe" },
    areaServed: { "@type": "Country", name: "Deutschland" },
    provider: { "@type": "ProfessionalService", "@id": `${site.url}/#organization`, name: site.name, url: site.url },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <BreadcrumbLd items={[{ name: "Handwerk", href: handwerkPfad }, { name: "Website für Dachdecker", href: pfad }]} />

      <main className="service-premium page-suite">
        <div className="sheet">
          <SiteNav crumb={{ section: "Handwerk", page: "Dachdecker" }} />

          <header className="service-premium-hero">
            <div className="service-premium-glow" aria-hidden="true" />
            <div className="service-premium-copy">
              <div className="premium-kicker">WEBDESIGN · DACHDECKER · DEUTSCHLANDWEIT</div>
              <h1>
                <span>Website für</span>
                <span className="service-hero-accent">Dachdecker.</span>
                <span>Die richtigen Anfragen.</span>
              </h1>
              <p>
                Wer einen Dachdecker sucht, vergleicht auf dem Handy und
                entscheidet in Sekunden. Deine Website zeigt, was du am Dach
                wirklich machst, ist bei Sturmschäden schnell erreichbar und
                überzeugt nebenbei die Gesellen, die du suchst.
              </p>
              <div className="premium-actions">
                <a className="btn-primary" href={site.calendly} target="_blank" rel="noopener noreferrer">
                  Kostenloses Erstgespräch <ArrowIcon />
                </a>
                <Link className="btn-text" href="#projekte">
                  Dachdecker-Projekte ansehen ↓
                </Link>
              </div>
              <div className="premium-proof" aria-label="Schwerpunkte">
                <span>Leistungen einzeln</span>
                <span>Notfall-Weg</span>
                <span>Echte Fotos</span>
                <span>Karriereseite</span>
              </div>
            </div>

            <figure className="hw-hero-bild">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/bilder/projekt-gm-dachdecker.webp" alt="Website des GM-Dachdecker Meisterbetriebs auf Bildschirm, Tablet und Handy" width={1600} height={1067} />
              <figcaption>Echtes Projekt: GM-Dachdecker Meisterbetrieb, Website mit Karriereportal</figcaption>
            </figure>
          </header>
        </div>

        <div className="editorial-shell service-editorial">
          <div className="sheet">
            <section className="service-summary service-summary-premium reveal theme-light" aria-label="Dachdecker-Websites auf einen Blick">
              <div>
                <span>Für wen</span>
                <strong>Dachdecker-Meisterbetriebe und Bedachungsfirmen</strong>
              </div>
              <div>
                <span>Ziel</span>
                <strong>Passende Anfragen und Bewerbungen</strong>
              </div>
              <div>
                <span>Dazu</span>
                <strong>Google-Profil, auf Wunsch Google Ads und Meta Ads</strong>
              </div>
              <div>
                <span>Projekte</span>
                <strong>Drei Betriebe aus dem Dachhandwerk</strong>
              </div>
            </section>

            <section className="band theme-light" id="anforderungen">
              <div className="band-head reveal">
                <div>
                  <span className="band-tag">01 — Was die Seite können muss</span>
                  <h2 className="band-title">
                    Sechs Dinge, <em>die eine Dachdecker-Website braucht</em>
                  </h2>
                </div>
                <p className="band-note">
                  Kein Schnickschnack. Das sind die Punkte, an denen Besucher
                  entscheiden, ob sie anrufen oder weiterscrollen.
                </p>
              </div>
              <div className="mini-grid reveal">
                {anforderungen.map((item) => (
                  <div key={item.b}>
                    <b>{item.b}</b>
                    <small>{item.small}</small>
                  </div>
                ))}
              </div>
            </section>

            <section className="band theme-light" id="einblick">
              <div className="band-head reveal">
                <div>
                  <span className="band-tag">02 — Einblick</span>
                  <h2 className="band-title">
                    So sieht das <em>in echt aus</em>
                  </h2>
                </div>
                <p className="band-note">
                  Ausschnitte aus der Website eines Dachdeckerbetriebs aus der
                  Region Koblenz. Der Betrieb möchte nicht genannt werden,
                  deshalb ohne Logo.
                </p>
              </div>
              <div className="ref-grid-2 reveal">
                <figure className="foto-karte hw-figur">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/bilder/projekt-dachdecker-leistungen.webp" alt="Leistungsübersicht der Dachdecker-Website: Steildächer, Flachdachabdichtung, Bauwerksabdichtung, Dachfenster, Reparatur und mehr" loading="lazy" decoding="async" width={825} height={500} />
                  <figcaption>Alle Leistungen auf einen Blick, jede mit kurzer Erklärung</figcaption>
                </figure>
                <figure className="foto-karte hw-figur">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/bilder/projekt-dachdecker-start.webp" alt="Startseite der Dachdecker-Website: Einstieg mit Foto, Kurzvorstellung und Leistungsübersicht" loading="lazy" decoding="async" width={825} height={550} />
                  <figcaption>Startseite mit Foto, Kurzvorstellung und direktem Weg zur Anfrage</figcaption>
                </figure>
              </div>
            </section>

            <section className="band theme-light" id="projekte">
              <div className="band-head reveal">
                <div>
                  <span className="band-tag">03 — Projekte</span>
                  <h2 className="band-title">
                    Aus dem <em>Dachhandwerk</em>
                  </h2>
                </div>
                <p className="band-note">
                  Website mit Karriereportal, Website mit Leistungsfokus und ein
                  Markenauftritt für einen Meisterbetrieb.
                </p>
              </div>
              <div className="ref-grid-3 reveal">
                {referenzen.map((reference) => (
                  <RefCard item={reference} key={reference.href} />
                ))}
              </div>
            </section>

            <section className="band theme-light" id="stimmen">
              <Reviews reviews={stimmen} items={stimmen} />
            </section>

            <section className="band theme-light" id="ablauf">
              <div className="band-head reveal">
                <div>
                  <span className="band-tag">04 — Ablauf</span>
                  <h2 className="band-title">
                    Von der ersten Frage <em>bis zum Livegang</em>
                  </h2>
                </div>
                <p className="band-note">
                  Ein Ansprechpartner von Anfang bis Ende. Du musst keine
                  Technik verstehen, nur sagen, was dein Betrieb kann.
                </p>
              </div>
              <Stepper steps={ablauf} />
            </section>

            <section className="band theme-light" id="faq">
              <div className="band-head reveal">
                <div>
                  <span className="band-tag">05 — Häufige Fragen</span>
                  <h2 className="band-title">
                    Was Dachdecker <em>uns fragen</em>
                  </h2>
                </div>
              </div>
              <FaqList items={faqs} />
              <p className="lead reveal hw-note">
                Weiterlesen: <Link href="/blog/website-kosten-handwerksbetriebe">Website-Kosten für Handwerksbetriebe</Link>,{" "}
                <Link href="/blog/google-ads-fuer-handwerker">Google Ads für Handwerker</Link>,{" "}
                <Link href="/blog/mehr-google-rezensionen-handwerksbetrieb">Mehr Google-Bewertungen</Link> und alles zum{" "}
                <Link href={handwerkPfad}>Marketing für Handwerksbetriebe</Link>.
              </p>
            </section>
          </div>
        </div>

        <div className="sheet service-ending">
          <ContactStrip />
          <section className="close-cta reveal" id="kontakt">
            <div className="close-glow" />
            <h2>
              Zeig uns deinen Betrieb, <em>wir zeigen dir den Weg.</em>
            </h2>
            <a className="btn-primary" href={site.calendly} target="_blank" rel="noopener noreferrer">
              Kostenloses Erstgespräch <ArrowIcon />
            </a>
          </section>
          <SiteFooter />
        </div>
      </main>
    </>
  );
}
