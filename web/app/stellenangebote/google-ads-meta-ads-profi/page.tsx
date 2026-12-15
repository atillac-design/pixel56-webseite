import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import { ArrowIcon, ClientMarquee, ContactStrip, FaqList } from "@/components/ui";
import { JobMock } from "@/components/mocks";
import { site } from "@/lib/site";
import { routes, serviceRoutes } from "@/lib/routes";

const canonical = "/stellenangebote/google-ads-meta-ads-profi";
const bewerbungEmail = `mailto:${site.email}?subject=Bewerbung%20Google%20Ads%20%2F%20Meta%20Ads%20bei%20Pixel56`;

export const metadata: Metadata = {
  title: "Google Ads & Meta Ads Profi (m/w/d) bei Pixel56",
  description:
    "Kampagnen für Handwerker und KMU aufsetzen, betreuen und neue Kunden für Pixel56 gewinnen. Remote oder Region Koblenz, Modell nach Absprache.",
  alternates: { canonical },
  openGraph: {
    title: "Google Ads & Meta Ads Profi bei Pixel56",
    description: "Du kannst Kampagnen, die Anfragen bringen, und gewinnst gern selbst Kunden? Dann schreib uns.",
    url: canonical,
  },
};

const aufgaben = [
  { b: "Kunden gewinnen", small: "Du sprichst Betriebe an, führst Erstgespräche und zeigst, was Google Ads oder Meta Ads für sie bringen können. Aus deinem Netzwerk oder neu aufgebaut." },
  { b: "Kampagnen aufsetzen", small: "Google-Suchkampagnen, Meta-Kampagnen mit Bild und Reel, Zielgruppen, Conversion-Messung. Du weißt, was du tust, und kannst es begründen." },
  { b: "Laufend betreuen", small: "Budgets steuern, Anzeigen testen, schlechte Anfragen aussortieren, Kunden ehrlich berichten, was funktioniert und was nicht." },
  { b: "Mit dem Team verzahnen", small: "Landingpages, Websites und Content kommen von Pixel56. Du sagst, was die Kampagne braucht, wir bauen es." },
];

const passt = [
  { problem: "Du hast Kampagnen schon selbst verantwortet", answer: "Nicht nur im Kurs gesehen, sondern mit echtem Budget gesteuert. Zeig uns, was du gemacht hast, gern mit geschwärzten Zahlen." },
  { problem: "Du gewinnst gern Kunden", answer: "Akquise ist für dich kein Übel, sondern Teil der Arbeit. Du kannst einem Inhaber erklären, warum sich Werbung lohnt, und auch, wann nicht." },
  { problem: "Du denkst in Anfragen, nicht in Klicks", answer: "Ein Handwerksbetrieb braucht Anrufe und Formulare, keine schönen Reichweitenzahlen. Daran misst du deine Arbeit." },
  { problem: "Du bist ehrlich, auch wenn es unbequem ist", answer: "Wenn eine Kampagne nicht läuft, sagst du es früh. Wir verlieren lieber ein Projekt als einen Kunden nach drei Monaten." },
];

const faqs = [
  { q: "Ist das eine Festanstellung oder freie Mitarbeit?", a: "Das legen wir gemeinsam fest. Möglich ist freie Mitarbeit ebenso wie ein anderes Modell, je nachdem, wie viel Zeit du einbringen willst. Für Kunden, die du selbst gewinnst, gilt zusätzlich unser Partnerprogramm mit Beteiligung am Auftrag." },
  { q: "Muss ich in der Region Koblenz wohnen?", a: "Nein. Kampagnenarbeit läuft komplett remote. Wer in der Region wohnt, kann Kunden auch vor Ort treffen, das ist ein Vorteil, aber keine Bedingung." },
  { q: "Brauche ich beides, Google Ads und Meta Ads?", a: "Eines davon richtig gut reicht für den Anfang. Wichtig ist, dass du Kampagnen selbst verantwortet hast und dich ins andere einarbeiten willst." },
  { q: "Sucht ihr auch Webdesigner oder Entwickler?", a: "Nein, Webdesign und Entwicklung sind bei uns besetzt. Bewerbungen dafür können wir aktuell nicht berücksichtigen." },
];

export default function AdsProfiPage() {
  // Bewusst kein JobPosting-Schema: Umfang und Modell sind offen, Google
  // verlangt für Stellenanzeigen konkrete Angaben. WebPage reicht hier.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${site.url}${canonical}#stelle`,
    url: `${site.url}${canonical}`,
    name: "Google Ads & Meta Ads Profi bei Pixel56",
    description: "Kampagnen für Handwerker und KMU aufsetzen, betreuen und neue Kunden für Pixel56 gewinnen. Modell nach Absprache.",
    about: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <main className="service-premium page-suite career-premium">
        <div className="sheet">
          <SiteNav crumb={{ section: "Karriere", page: "Google Ads & Meta Ads" }} />

          <header className="service-premium-hero">
            <div className="service-premium-glow" aria-hidden="true" />
            <div className="service-premium-copy">
              <div className="premium-kicker">STELLENANGEBOT · GOOGLE ADS · META ADS · REMOTE</div>
              <h1>
                <span>Google Ads &amp; Meta Ads</span>
                <span className="service-hero-accent">Profi gesucht.</span>
                <span>Kampagnen und Kunden.</span>
              </h1>
              <p>
                Du hast Kampagnen schon selbst verantwortet und gewinnst gern
                Kunden? Bei Pixel56 bringst du Betriebe an Bord und sorgst
                dafür, dass ihre Werbung Anfragen bringt. Websites,
                Landingpages und Content bauen wir dazu.
              </p>
              <div className="premium-actions">
                <a className="btn-primary" href={bewerbungEmail}>
                  Jetzt bewerben <ArrowIcon />
                </a>
                <Link className="btn-text" href={routes.careers}>
                  Alle Karriereinfos →
                </Link>
              </div>
              <div className="premium-proof" aria-label="Stelle auf einen Blick">
                <span>Remote oder Region Koblenz</span>
                <span>Modell nach Absprache</span>
                <span>Bewerbung per E-Mail</span>
              </div>
            </div>

            <div className="web-experience-board" aria-label="Stellenanzeige">
              <div className="web-board-top">
                <span>PIXEL56 · STELLE</span>
                <i>OFFEN</i>
              </div>
              <JobMock title="Google Ads & Meta Ads Profi (m/w/d)" />
              <div className="web-board-signals">
                <div><span>01</span><b>Gewinnen</b><small>neue Kunden</small></div>
                <div><span>02</span><b>Aufsetzen</b><small>Kampagnen</small></div>
                <div><span>03</span><b>Steuern</b><small>auf Anfragen</small></div>
                <div><span>04</span><b>Berichten</b><small>ehrlich</small></div>
              </div>
            </div>
          </header>
        </div>

        <ClientMarquee />

        <div className="editorial-shell service-editorial">
          <div className="sheet">
        <section className="service-summary service-summary-premium reveal theme-light" aria-label="Stelle auf einen Blick">
          <div>
            <span>Rolle</span>
            <strong>Kampagnen &amp; Kundengewinnung</strong>
          </div>
          <div>
            <span>Ort</span>
            <strong>Remote, gern Region Koblenz</strong>
          </div>
          <div>
            <span>Modell</span>
            <strong>Nach Absprache</strong>
          </div>
          <div>
            <span>Bewerbung</span>
            <strong>E-Mail an {site.email}</strong>
          </div>
        </section>

        <section className="band theme-light" id="aufgaben">
          <div className="split2 align-top">
            <div className="reveal">
              <span className="band-tag">01 — Was du machst</span>
              <h2 className="band-title">
                Kunden gewinnen, <em>Kampagnen tragen</em>
              </h2>
              <p className="lead">
                Pixel56 macht Werbung für Handwerker, Dienstleister und
                Mittelständler: <Link href={serviceRoutes["google-ads"]}>Google Ads</Link>{" "}
                und <Link href={serviceRoutes["meta-ads"]}>Meta Ads</Link>, dazu Websites und
                Landingpages, die aus Klicks Anfragen machen. Dein Part: Du
                holst neue Betriebe an Bord und verantwortest ihre Kampagnen.
              </p>
              <p className="lead">
                Keine Agentur-Fabrik mit Reporting-Folien. Du sprichst direkt
                mit Inhabern und mit Atilla, Entscheidungen fallen schnell.
              </p>
            </div>
            <div className="mini-grid reveal" aria-label="Aufgaben">
              {aufgaben.map((item) => (
                <div key={item.b}>
                  <b>{item.b}</b>
                  <small>{item.small}</small>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="band theme-light" id="passt">
          <div className="band-head reveal">
            <div>
              <span className="band-tag">02 — Was zählt</span>
              <h2 className="band-title">
                Vier Dinge, <em>die wichtiger sind als Zertifikate</em>
              </h2>
            </div>
            <p className="band-note">
              Uns interessiert weniger, welche Kurse du gemacht hast, als die
              Frage, welche Kampagne du zuletzt besser gemacht hast und warum.
            </p>
          </div>
          <div className="friction-list plain reveal">
            {passt.map((item, index) => (
              <div className="friction-row" key={item.problem}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.problem}</h3>
                <p>{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="band dark-stage service-dark-stage" id="ablauf">
          <div className="split2">
            <div className="reveal">
              <span className="band-tag">03 — So geht es weiter</span>
              <h2 className="band-title">
                E-Mail, Gespräch, <em>Probefall</em>
              </h2>
              <p className="lead">
                Schick uns ein kurzes Profil, zwei oder drei Kampagnen, die du
                verantwortet hast, und drei Sätze zu dir. Dann reden wir per
                Video-Call. Danach schauen wir gemeinsam auf einen echten Fall
                und sagen offen, ob und wie es passt.
              </p>
              <a className="btn-primary" href={bewerbungEmail}>Bewerbung per E-Mail senden <ArrowIcon /></a>
            </div>
            <div className="reveal">
              <ul className="lines">
                <li><Link href="/partner">Partnerprogramm</Link>: Beteiligung an Aufträgen, die du selbst gewinnst</li>
                <li>Kein Anschreiben, kein Bewerbungsportal, keine Pflichtfelder</li>
                <li>Antwort nach Sichtung, auch ein Nein kommt mit Begründung</li>
                <li>Modell und Umfang werden gemeinsam festgelegt</li>
                <li>Mehr Vertrieb als Kampagne? Dann passt die <Link href="/stellenangebote/pixel56-marketing-agentur-in-koblenz-sucht-vertriebsprofi-in">Vertriebsstelle</Link></li>
              </ul>
            </div>
          </div>
        </section>

        <section className="band theme-light" id="faq">
          <div className="band-head reveal">
            <div>
              <span className="band-tag">04 — Häufige Fragen</span>
              <h2 className="band-title">
                Was Bewerber <em>vorher fragen</em>
              </h2>
            </div>
          </div>
          <FaqList items={faqs} />
        </section>

          </div>
        </div>

        <div className="sheet service-ending">
          <ContactStrip />
          <section className="close-cta reveal">
            <div className="close-glow" />
            <h2>Kampagnen und Kunden? <em>Melde dich direkt.</em></h2>
            <a className="btn-primary" href={bewerbungEmail}>Bewerbung per E-Mail senden <ArrowIcon /></a>
          </section>
          <SiteFooter />
        </div>
      </main>
    </>
  );
}
