/**
 * Im Code gezeichnete Grafiken für Blogartikel (Block { typ: "grafik", name }).
 * Alles SVG mit CSS-Animation, ohne externe Bilder, ohne Skript. Bei
 * „Bewegung reduzieren“ stehen die Grafiken still (siehe globals.css).
 * Neue Grafik: Komponente unten ergänzen und in `grafiken` eintragen.
 */

function KiAntwort() {
  const quellen = [
    { y: 40, label: "Google-Unternehmensprofil", sub: "Adresse, Bewertungen, Fotos" },
    { y: 110, label: "Deine Website", sub: "Leistungen, Preise, Fragen" },
    { y: 180, label: "Belege von außen", sub: "Innung, Verzeichnisse, Presse" },
  ];
  return (
    <svg className="bg-ki-antwort" viewBox="0 0 720 240" role="img" aria-label="Drei Quellen fließen in eine KI-Antwort: Unternehmensprofil, Website und Belege von außen.">
      <defs>
        <linearGradient id="bgka-strom" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#ff3951" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ff3951" />
          <stop offset="1" stopColor="#ff3951" stopOpacity="0" />
        </linearGradient>
      </defs>
      {quellen.map((q, i) => (
        <g key={q.label} className="bgka-quelle" style={{ animationDelay: `${i * 0.6}s` }}>
          <rect x="8" y={q.y} width="228" height="54" rx="12" />
          <text x="24" y={q.y + 24} className="bgka-t1">{q.label}</text>
          <text x="24" y={q.y + 43} className="bgka-t2">{q.sub}</text>
          <path className="bgka-linie" d={`M236 ${q.y + 27} C 330 ${q.y + 27}, 330 120, 420 120`} />
          <circle className="bgka-punkt" r="5" style={{ animationDelay: `${i * 0.6}s` }}>
            <animateMotion dur="2.4s" repeatCount="indefinite" begin={`${i * 0.6}s`} path={`M236 ${q.y + 27} C 330 ${q.y + 27}, 330 120, 420 120`} />
          </circle>
        </g>
      ))}
      <g className="bgka-ki">
        <rect x="420" y="78" width="110" height="84" rx="16" />
        <text x="475" y="113" textAnchor="middle" className="bgka-t1">KI liest</text>
        <text x="475" y="135" textAnchor="middle" className="bgka-t2">und vergleicht</text>
      </g>
      <path className="bgka-linie bgka-linie-aus" d="M530 120 L 560 120" />
      <g className="bgka-antwort">
        <rect x="560" y="60" width="152" height="120" rx="16" />
        <text x="576" y="88" className="bgka-t1">Antwort</text>
        <text x="576" y="110" className="bgka-t2">„Empfehlenswert ist</text>
        <text x="576" y="128" className="bgka-t2">Müller Bedachungen:</text>
        <text x="576" y="146" className="bgka-t2">4,9 Sterne, Flachdach,</text>
        <text x="576" y="164" className="bgka-t2">Meisterbetrieb …“</text>
      </g>
    </svg>
  );
}

function KlickVerlauf() {
  // Schematisch, keine Messwerte: Wissensfragen verlieren Klicks, lokale Fragen behalten Anfragen.
  return (
    <svg className="bg-klick-verlauf" viewBox="0 0 720 260" role="img" aria-label="Schema: Bei Wissensfragen sinken die Klicks auf Websites, bei lokalen Fragen bleibt der Anruf beim genannten Betrieb.">
      <g className="bgkv-spalte">
        <rect x="10" y="10" width="340" height="240" rx="16" />
        <text x="30" y="42" className="bgka-t1">Wissensfrage</text>
        <text x="30" y="64" className="bgka-t2">„Wie oft Dachrinne reinigen?“</text>
        <rect x="30" y="86" width="300" height="40" rx="10" className="bgkv-box" />
        <text x="46" y="111" className="bgka-t2">KI-Übersicht beantwortet es direkt</text>
        <path className="bgkv-pfeil bgkv-schwach" d="M180 126 L180 164" />
        <rect x="30" y="166" width="300" height="40" rx="10" className="bgkv-box bgkv-blass" />
        <text x="46" y="191" className="bgka-t2">Klick auf eine Website: seltener</text>
        <text x="30" y="236" className="bgka-t3">Weniger Besucher, aber auch vorher kaum Aufträge</text>
      </g>
      <g className="bgkv-spalte">
        <rect x="370" y="10" width="340" height="240" rx="16" />
        <text x="390" y="42" className="bgka-t1">Lokale Frage</text>
        <text x="390" y="64" className="bgka-t2">„Wer macht das in Koblenz?“</text>
        <rect x="390" y="86" width="300" height="40" rx="10" className="bgkv-box" />
        <text x="406" y="111" className="bgka-t2">KI nennt zwei, drei Betriebe mit Quelle</text>
        <path className="bgkv-pfeil" d="M540 126 L540 164" />
        <rect x="390" y="166" width="300" height="40" rx="10" className="bgkv-box bgkv-stark" />
        <text x="406" y="191" className="bgka-t2">Anruf beim genannten Betrieb</text>
        <text x="390" y="236" className="bgka-t3">Wer genannt wird, bekommt den Auftrag</text>
      </g>
    </svg>
  );
}


function SeoZeitverlauf() {
  // Schematische Kurven über zwölf Monate: Technik schnell, Inhalte mittel, Vertrauen langsam.
  const monate = [0, 2, 4, 6, 8, 10, 12];
  const x = (m: number) => 60 + (m / 12) * 620;
  return (
    <svg className="bg-seo-zeit" viewBox="0 0 720 260" role="img" aria-label="Schema: Technische Verbesserungen wirken in den ersten Wochen, Inhalte nach Monaten, Vertrauen baut sich über ein Jahr auf.">
      <line x1="60" y1="210" x2="690" y2="210" className="bgsz-achse" />
      <line x1="60" y1="30" x2="60" y2="210" className="bgsz-achse" />
      {monate.map((m) => (
        <g key={m}>
          <line x1={x(m)} y1="210" x2={x(m)} y2="215" className="bgsz-achse" />
          <text x={x(m)} y="232" textAnchor="middle" className="bgka-t2">{m === 0 ? "Start" : `Monat ${m}`}</text>
        </g>
      ))}
      <text x="60" y="20" className="bgka-t2">Wirkung</text>
      <path className="bgsz-kurve bgsz-technik" d="M60 200 C 110 120, 150 95, 200 90 S 500 80, 690 78" />
      <path className="bgsz-kurve bgsz-inhalt" d="M60 205 C 160 205, 220 190, 300 150 S 500 95, 690 70" />
      <path className="bgsz-kurve bgsz-vertrauen" d="M60 207 C 250 205, 400 180, 520 140 S 650 95, 690 85" />
      <g className="bgsz-legende">
        <rect x="470" y="22" width="220" height="62" rx="10" />
        <line x1="482" y1="38" x2="506" y2="38" className="bgsz-kurve bgsz-technik bgsz-mini" /><text x="514" y="42" className="bgka-t2">Technik: Wochen</text>
        <line x1="482" y1="56" x2="506" y2="56" className="bgsz-kurve bgsz-inhalt bgsz-mini" /><text x="514" y="60" className="bgka-t2">Inhalte: Monate</text>
        <line x1="482" y1="74" x2="506" y2="74" className="bgsz-kurve bgsz-vertrauen bgsz-mini" /><text x="514" y="78" className="bgka-t2">Vertrauen: ein Jahr</text>
      </g>
      <g className="bgsz-marke">
        <line x1={x(3)} y1="30" x2={x(3)} y2="210" />
        <text x={x(3) + 6} y="46" className="bgka-t3">Hier geben die meisten auf</text>
      </g>
    </svg>
  );
}

function BewerberWeg() {
  const schritte = [
    { x: 10, t1: "Anzeige", t2: "echte Kollegen, klarer Ort" },
    { x: 192, t1: "Kurzformular", t2: "fünf Felder, in der App" },
    { x: 374, t1: "Rückruf", t2: "am selben Tag" },
    { x: 556, t1: "Kennenlernen", t2: "Probetag, Entscheidung" },
  ];
  return (
    <svg className="bg-bewerber-weg" viewBox="0 0 720 200" role="img" aria-label="Vier Schritte einer Bewerberkampagne: Anzeige, Kurzformular, Rückruf am selben Tag, Kennenlernen. Zwischen den Schritten gehen Bewerber verloren, wenn der nächste Schritt zu lange dauert.">
      {schritte.map((s, i) => (
        <g key={s.t1}>
          <rect x={s.x} y="60" width="154" height="70" rx="14" className={i === 2 ? "bgbw-box bgbw-wichtig" : "bgbw-box"} />
          <text x={s.x + 16} y="88" className="bgka-t1">{s.t1}</text>
          <text x={s.x + 16} y="110" className="bgka-t2">{s.t2}</text>
          {i < 3 && <path className="bgbw-pfeil" d={`M${s.x + 156} 95 L${s.x + 190} 95`} />}
          {i < 3 && <text x={s.x + 173} y="152" textAnchor="middle" className="bgka-t3">{i === 1 ? "hier verlieren viele" : "Abbruch möglich"}</text>}
        </g>
      ))}
      <circle className="bgka-punkt" r="6">
        <animateMotion dur="4s" repeatCount="indefinite" path="M20 95 L 700 95" />
      </circle>
      <text x="360" y="30" textAnchor="middle" className="bgka-t2">Vom Scrollen zum Probearbeiten, jeder Schritt gemessen</text>
    </svg>
  );
}

function KarriereseiteAufbau() {
  // Handy-Rahmen mit den Abschnitten einer Karriereseite, nacheinander eingeblendet.
  const teile = [
    { t1: "Offene Stellen, Ort, Weg", t2: "in drei Sekunden klar" },
    { t1: "Eine Seite pro Stelle", t2: "Titel, Alltag, Angebot" },
    { t1: "Echte Kollegen", t2: "Video und Fotos vom Alltag" },
    { t1: "Bewerbung in 2 Minuten", t2: "Name, Telefon, Stelle" },
  ];
  return (
    <svg className="bg-karriere" viewBox="0 0 720 300" role="img" aria-label="Aufbau einer Karriereseite auf dem Handy: oben offene Stellen und Ort, dann je Stelle eine Seite, dann echte Kollegen, unten die Bewerbung in zwei Minuten, mit fester Kontaktleiste.">
      <rect x="250" y="8" width="220" height="284" rx="28" className="bgkr-handy" />
      <rect x="300" y="18" width="120" height="8" rx="4" className="bgkr-kerbe" />
      {teile.map((t, i) => (
        <g key={t.t1} className="bgkr-teil" style={{ animationDelay: `${i * 0.5}s` }}>
          <rect x="266" y={38 + i * 52} width="188" height="44" rx="10" className={i === 3 ? "bgkr-box bgkr-ziel" : "bgkr-box"} />
          <text x="278" y={56 + i * 52} className="bgkr-t1">{t.t1}</text>
          <text x="278" y={72 + i * 52} className="bgkr-t2">{t.t2}</text>
        </g>
      ))}
      <rect x="266" y="250" width="188" height="30" rx="15" className="bgkr-leiste" />
      <text x="360" y="270" textAnchor="middle" className="bgkr-leiste-t">Anrufen · WhatsApp</text>
      <text x="20" y="70" className="bgka-t1">Was Bewerber</text>
      <text x="20" y="90" className="bgka-t1">zuerst sehen</text>
      <text x="20" y="114" className="bgka-t2">Stelle, Ort, Weg zur Bewerbung.</text>
      <text x="20" y="132" className="bgka-t2">Kein Leitbild, keine Chronik.</text>
      <text x="500" y="210" className="bgka-t1">Kontakt immer</text>
      <text x="500" y="230" className="bgka-t1">in Reichweite</text>
      <text x="500" y="254" className="bgka-t2">Feste Leiste unten,</text>
      <text x="500" y="272" className="bgka-t2">Rückruf am selben Tag.</text>
    </svg>
  );
}

function AnfrageHebel() {
  const stationen = [
    { x: 10, t: "Gefunden werden", h: "Hebel 1 · Profil" },
    { x: 190, t: "Überzeugen", h: "Hebel 2 · Bewertungen" },
    { x: 370, t: "Kontakt aufnehmen", h: "Hebel 3 + 4 · Handy, Kontakt" },
    { x: 550, t: "Antwort bekommen", h: "Hebel 5 · Tempo" },
  ];
  // Schematisch: Wer übrig bleibt, wird von Station zu Station weniger.
  const rest = [140, 112, 84, 56];
  return (
    <svg className="bg-anfrage" viewBox="0 0 720 240" role="img" aria-label="Vier Stationen bis zur Anfrage, gefunden werden, überzeugen, Kontakt aufnehmen, Antwort bekommen. An jeder Station steigen Menschen aus, die fünf Hebel holen sie zurück.">
      <text x="360" y="30" textAnchor="middle" className="bgka-t2">Von der Suche bis zum Anruf: an jeder Station steigen Menschen aus</text>
      {stationen.map((s, i) => (
        <g key={s.t}>
          <rect x={s.x + 2} y="52" width="156" height="58" rx="12" className={i === 3 ? "bgah-box bgah-ziel" : "bgah-box"} />
          <text x={s.x + 80} y="78" textAnchor="middle" className="bgka-t1">{s.t}</text>
          <text x={s.x + 80} y="97" textAnchor="middle" className="bgka-t2">Station {i + 1}</text>
          {i < 3 && <path className="bgah-pfeil" d={`M${s.x + 162} 81 L${s.x + 188} 81`} />}
          <rect x={s.x + 80 - rest[i] / 2} y="126" width={rest[i]} height="12" rx="6" className="bgah-rest" />
          <text x={s.x + 80} y="170" textAnchor="middle" className="bgka-t3">{s.h}</text>
        </g>
      ))}
      <text x="10" y="156" className="bgka-t2" style={{ fontSize: 10.5 }}>übrig</text>
      <text x="360" y="222" textAnchor="middle" className="bgka-t2">Erst die Stationen schließen, dann Reichweite kaufen.</text>
    </svg>
  );
}

function KanalWahl() {
  // Eine Frage entscheidet den Kanal: Sucht der Kunde schon danach? Links Google (Nachfrage abholen), rechts Meta (Nachfrage wecken).
  const google = ["Kunde tippt „Dachdecker Notdienst“ + Ort", "Anzeige steht über den Treffern", "Anruf noch heute"];
  const meta = ["Kunde scrollt im Feed, sucht nichts", "Anzeige zeigt Betrieb, Team, Angebot", "Anfrage oder Bewerbung später"];
  return (
    <svg className="bg-kanal-wahl" viewBox="0 0 720 300" role="img" aria-label="Entscheidungsschema: Sucht der Kunde schon danach? Ja führt zu Google Ads, Nachfrage abholen. Nein führt zu Meta Ads, Nachfrage wecken.">
      <rect x="210" y="14" width="300" height="52" rx="26" className="bgkw-frage" />
      <text x="360" y="37" textAnchor="middle" className="bgka-t1">Sucht dein Kunde schon danach?</text>
      <text x="360" y="56" textAnchor="middle" className="bgka-t2">mit Ort, mit konkretem Anliegen</text>
      <path className="bgkw-pfeil" d="M300 66 C 300 100, 180 90, 180 118" />
      <path className="bgkw-pfeil bgkw-pfeil-meta" d="M420 66 C 420 100, 540 90, 540 118" />
      <text x="150" y="108" textAnchor="end" className="bgka-t3">ja</text>
      <text x="568" y="108" className="bgka-t3">nein, noch nicht</text>
      <g>
        <rect x="20" y="120" width="320" height="160" rx="16" className="bgkw-box bgkw-google" />
        <text x="40" y="150" className="bgka-t1">Google Ads: Nachfrage abholen</text>
        {google.map((t, i) => (
          <g key={t} className="bgkw-zeile" style={{ animationDelay: `${i * 0.5}s` }}>
            <circle cx="48" cy={178 + i * 30} r="4" className="bgkw-punkt" />
            <text x="62" y={182 + i * 30} className="bgka-t2">{t}</text>
          </g>
        ))}
      </g>
      <g>
        <rect x="380" y="120" width="320" height="160" rx="16" className="bgkw-box bgkw-meta" />
        <text x="400" y="150" className="bgka-t1">Meta Ads: Nachfrage wecken</text>
        {meta.map((t, i) => (
          <g key={t} className="bgkw-zeile" style={{ animationDelay: `${0.25 + i * 0.5}s` }}>
            <circle cx="408" cy={178 + i * 30} r="4" className="bgkw-punkt bgkw-punkt-meta" />
            <text x="422" y={182 + i * 30} className="bgka-t2">{t}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}

function KiFreigabe() {
  // Das Muster hinter jeder sinnvollen KI-Aufgabe: Eingang, KI bereitet vor, Mensch gibt frei.
  const schritte = [
    { x: 10, t1: "Eingang", t2: "Mail, Formular, WhatsApp", t3: "oft unvollständig" },
    { x: 262, t1: "KI sortiert und entwirft", t2: "Anliegen, Dringlichkeit, Lücken", t3: "Entwurf in deinem Ton" },
    { x: 514, t1: "Du prüfst und schickst ab", t2: "lesen, ändern, senden", t3: "unter einer Minute" },
  ];
  return (
    <svg className="bg-ki-freigabe" viewBox="0 0 720 230" role="img" aria-label="Drei Schritte: Eine Anfrage kommt an, die KI sortiert sie und schreibt einen Entwurf, du prüfst und schickst ab. Preis, Zusage und Absage bleiben beim Menschen.">
      {schritte.map((s, i) => (
        <g key={s.t1} className={i === 1 ? "bgkf-ki" : undefined}>
          <rect x={s.x} y="44" width="196" height="92" rx="14" className={i === 2 ? "bgkf-box bgkf-ziel" : "bgkf-box"} />
          <text x={s.x + 16} y="72" className="bgka-t1">{s.t1}</text>
          <text x={s.x + 16} y="94" className="bgka-t2">{s.t2}</text>
          <text x={s.x + 16} y="116" className="bgka-t3">{s.t3}</text>
          {i < 2 && <path className="bgkf-pfeil" d={`M${s.x + 200} 90 L${s.x + 258} 90`} />}
        </g>
      ))}
      <path className="bgkf-klammer" d="M262 156 L262 170 L710 170 L710 156" />
      <text x="486" y="196" textAnchor="middle" className="bgka-t1">Entscheidung bleibt bei dir</text>
      <text x="486" y="216" textAnchor="middle" className="bgka-t2">Preis, Zusage, Absage, schwierige Gespräche: schreibt der Mensch</text>
      <text x="360" y="24" textAnchor="middle" className="bgka-t2">Nichts geht raus, bevor du es gesehen hast</text>
    </svg>
  );
}

function RelaunchWeiterleitung() {
  // Alte Adressen links, neue rechts, jede mit dauerhafter Weiterleitung. Die letzte ohne Ziel kostet das Ranking.
  const paare = [
    { alt: "/leistungen/webdesign.html", neu: "/webdesign" },
    { alt: "/blog/seo-dauer-kurz", neu: "/blog/seo-dauer" },
    { alt: "/standorte/koblenz", neu: "/standorte/koblenz (bleibt)" },
  ];
  return (
    <svg className="bg-relaunch" viewBox="0 0 720 260" role="img" aria-label="Schema: Drei alte Adressen werden dauerhaft auf ihre neuen Seiten weitergeleitet, eine alte Adresse ohne Weiterleitung endet als Fehlerseite und verliert ihr Ranking.">
      <text x="24" y="30" className="bgka-t1">Alte Website</text>
      <text x="456" y="30" className="bgka-t1">Neue Website</text>
      {paare.map((p, i) => (
        <g key={p.alt}>
          <rect x="16" y={48 + i * 50} width="250" height="36" rx="10" className="bgrw-alt" />
          <text x="30" y={71 + i * 50} className="bgrw-code">{p.alt}</text>
          <path className="bgrw-pfeil" d={`M268 ${66 + i * 50} L 444 ${66 + i * 50}`} />
          <text x="356" y={60 + i * 50} textAnchor="middle" className="bgka-t3">301 dauerhaft</text>
          <rect x="448" y={48 + i * 50} width="256" height="36" rx="10" className="bgrw-neu" />
          <text x="462" y={71 + i * 50} className="bgrw-code">{p.neu}</text>
          <circle className="bgka-punkt" r="5">
            <animateMotion dur="2.6s" repeatCount="indefinite" begin={`${i * 0.5}s`} path={`M268 ${66 + i * 50} L 444 ${66 + i * 50}`} />
          </circle>
        </g>
      ))}
      <rect x="16" y="198" width="250" height="36" rx="10" className="bgrw-alt bgrw-tot" />
      <text x="30" y="221" className="bgrw-code">/angebot-2019</text>
      <path className="bgrw-pfeil bgrw-pfeil-tot" d="M268 216 L 444 216" />
      <text x="356" y="210" textAnchor="middle" className="bgrw-warn">keine Weiterleitung</text>
      <rect x="448" y="198" width="256" height="36" rx="10" className="bgrw-neu bgrw-404" />
      <text x="462" y="221" className="bgrw-code">404 · Ranking und Links weg</text>
    </svg>
  );
}

function MetaAdsKreislauf() {
  const schritte = [
    { x: 10, t1: "Angebot", t2: "eins, mit Ort und Frist" },
    { x: 152, t1: "Motiv", t2: "aus dem Betrieb" },
    { x: 294, t1: "Zielseite", t2: "ein Angebot, ein Weg" },
    { x: 436, t1: "Anfrage", t2: "Anruf, WhatsApp" },
    { x: 578, t1: "Messung", t2: "Kosten je Anfrage" },
  ];
  return (
    <svg className="bg-meta-kreislauf" viewBox="0 0 720 220" role="img" aria-label="Kreislauf einer Meta-Kampagne: Angebot, Motiv, Zielseite, Anfrage, Messung, und von der Messung zurück zum Motiv.">
      <text x="360" y="26" textAnchor="middle" className="bgka-t2">Kein einmaliger Beitrag, sondern ein Kreislauf, der aus Daten lernt</text>
      {schritte.map((s, i) => (
        <g key={s.t1}>
          <rect x={s.x} y="52" width="132" height="72" rx="12" className={i === 3 ? "bgmk-box bgmk-ziel" : "bgmk-box"} />
          <text x={s.x + 66} y="80" textAnchor="middle" className="bgka-t1">{s.t1}</text>
          <text x={s.x + 66} y="100" textAnchor="middle" className="bgmk-t2">{s.t2}</text>
          {i < 4 && <path className="bgmk-pfeil" d={`M${s.x + 134} 88 L${s.x + 150} 88`} />}
        </g>
      ))}
      <path className="bgmk-pfeil bgmk-rueck" d="M644 126 L644 168 L218 168 L218 128" />
      <text x="431" y="190" textAnchor="middle" className="bgka-t3">Was die Messung zeigt, ändert das Motiv, nicht das Budget</text>
      <circle className="bgka-punkt" r="5">
        <animateMotion dur="6s" repeatCount="indefinite" path="M76 88 L 644 88 L 644 168 L 218 168 L 218 128" />
      </circle>
    </svg>
  );
}

function LandingpageWebsite() {
  // Links: Website mit vielen Wegen. Rechts: Landingpage mit einem Weg zu einem Ziel.
  const wege = [
    { x: 40, t: "Leistungen" },
    { x: 122, t: "Projekte" },
    { x: 204, t: "Über uns" },
    { x: 286, t: "Blog" },
  ];
  const lp = ["Angebot aus der Anzeige", "Fragen vor dem Schritt", "Belege: Fotos, Bewertungen"];
  return (
    <svg className="bg-lp-website" viewBox="0 0 720 280" role="img" aria-label="Vergleich: Eine Website bietet viele Wege, Besucher wählen selbst. Eine Landingpage führt mit einem Angebot über einen Weg zu genau einem Ziel.">
      <text x="185" y="28" textAnchor="middle" className="bgka-t1">Website: viele Wege</text>
      <rect x="40" y="46" width="290" height="40" rx="10" className="bglw-box" />
      <text x="185" y="71" textAnchor="middle" className="bgka-t2">Startseite</text>
      {wege.map((w) => (
        <g key={w.t}>
          <path className="bglw-ast" d={`M185 86 C 185 110, ${w.x + 36} 106, ${w.x + 36} 128`} />
          <rect x={w.x} y="130" width="72" height="34" rx="8" className="bglw-box" />
          <text x={w.x + 36} y="152" textAnchor="middle" className="bglw-klein">{w.t}</text>
        </g>
      ))}
      <path className="bglw-ast" d="M76 164 L76 196" />
      <path className="bglw-ast" d="M240 164 L240 196" />
      <rect x="40" y="198" width="290" height="40" rx="10" className="bglw-box bglw-blass" />
      <text x="185" y="223" textAnchor="middle" className="bgka-t2">Kontakt, irgendwann</text>
      <text x="185" y="262" textAnchor="middle" className="bgka-t3">Gut zum Kennenlernen, schlecht für eine Anzeige</text>

      <text x="545" y="28" textAnchor="middle" className="bgka-t1">Landingpage: ein Weg</text>
      {lp.map((t, i) => (
        <g key={t} className="bglw-zeile" style={{ animationDelay: `${i * 0.45}s` }}>
          <rect x="420" y={46 + i * 46} width="250" height="36" rx="10" className="bglw-box bglw-lp" />
          <text x="545" y={69 + i * 46} textAnchor="middle" className="bgka-t2">{t}</text>
          <path className="bglw-pfeil" d={`M545 ${82 + i * 46} L545 ${92 + i * 46}`} />
        </g>
      ))}
      <rect x="420" y="190" width="250" height="44" rx="12" className="bglw-ziel" />
      <text x="545" y="217" textAnchor="middle" className="bglw-ziel-t">Ein Ziel: anfragen</text>
      <text x="545" y="262" textAnchor="middle" className="bgka-t3">Jeder bezahlte Klick landet am richtigen Ort</text>
    </svg>
  );
}

function BudgetLernphase() {
  // Zwei schematische Verläufe: gleichmäßiges Budget verlässt die Lernphase, Stop-and-go startet immer neu.
  return (
    <svg className="bg-budget" viewBox="0 0 720 280" role="img" aria-label="Schema: Ein gleichmäßiges Budget verlässt nach der Lernphase das Schwanken und wird stabil. Ein Budget mit Pausen startet bei jedem Neustart wieder in der Lernphase.">
      <text x="24" y="28" className="bgka-t1">Gleichmäßig</text>
      <rect x="120" y="40" width="150" height="80" rx="8" className="bgbl-lern" />
      <text x="195" y="56" textAnchor="middle" className="bgbl-lern-t">Lernphase</text>
      <path className="bgbl-kurve" d="M120 100 C 140 70, 155 112, 175 82 S 210 104, 230 80 S 262 90, 280 72 L 690 66" />
      <text x="480" y="56" className="bgka-t3">stabil, planbar</text>
      <line x1="120" y1="120" x2="690" y2="120" className="bgbl-achse" />

      <text x="24" y="168" className="bgka-t1">Stop-and-go</text>
      {[120, 330, 540].map((x, i) => (
        <g key={x}>
          <rect x={x} y="180" width="120" height="80" rx="8" className="bgbl-lern" />
          <text x={x + 60} y="196" textAnchor="middle" className="bgbl-lern-t">{i === 0 ? "Lernphase" : "wieder Lernphase"}</text>
          <path className="bgbl-kurve bgbl-kurve-stopp" d={`M${x} 240 C ${x + 20} 210, ${x + 35} 250, ${x + 55} 222 S ${x + 90} 246, ${x + 120} 226`} />
          {i < 2 && <text x={x + 165} y="232" textAnchor="middle" className="bgbl-pause">Pause</text>}
        </g>
      ))}
      <line x1="120" y1="260" x2="690" y2="260" className="bgbl-achse" />
      <text x="690" y="276" textAnchor="end" className="bgka-t2">Zeit</text>
    </svg>
  );
}

function BewertungAntwort() {
  // Drei Bausteine einer Antwort: oben Lob, unten Kritik.
  const reihen = [
    { y: 44, titel: "Bei Lob", farbe: "bgba-lob", teile: ["Dank mit Bezug", "ein konkreter Satz", "nächster Anlass"] },
    { y: 164, titel: "Bei Kritik", farbe: "bgba-kritik", teile: ["Verständnis zeigen", "sachlich einordnen", "persönlich klären"] },
  ];
  return (
    <svg className="bg-bewertung-antwort" viewBox="0 0 720 280" role="img" aria-label="Aufbau einer Antwort auf eine Bewertung: Bei Lob Dank mit Bezug, ein konkreter Satz und ein nächster Anlass. Bei Kritik Verständnis zeigen, sachlich einordnen und anbieten, es persönlich zu klären.">
      {reihen.map((r) => (
        <g key={r.titel}>
          <text x="20" y={r.y + 36} className="bgka-t1">{r.titel}</text>
          {r.teile.map((t, i) => (
            <g key={t} className="bgba-teil" style={{ animationDelay: `${(r.y > 100 ? 1.4 : 0) + i * 0.45}s` }}>
              <rect x={140 + i * 196} y={r.y} width="176" height="58" rx="12" className={`bgba-box ${r.farbe}`} />
              <text x={140 + i * 196 + 16} y={r.y + 24} className="bgba-nr">{i + 1}</text>
              <text x={140 + i * 196 + 16} y={r.y + 44} className="bgka-t2">{t}</text>
              {i < 2 && <path className="bgba-pfeil" d={`M${140 + i * 196 + 178} ${r.y + 29} L${140 + i * 196 + 194} ${r.y + 29}`} />}
            </g>
          ))}
        </g>
      ))}
      <text x="360" y="140" textAnchor="middle" className="bgka-t3">zwei bis vier Sätze, im Ton deines Betriebs</text>
      <text x="360" y="262" textAnchor="middle" className="bgka-t2">Nie: private Daten, Details aus dem Auftrag, Gegenleistung für Änderung</text>
    </svg>
  );
}

function BewertungWeg() {
  const schritte = [
    { x: 10, t1: "Auftrag fertig", t2: "Abnahme, Übergabe" },
    { x: 188, t1: "Persönlich fragen", t2: "ein Satz, vor Ort" },
    { x: 366, t1: "Link aufs Handy", t2: "WhatsApp, noch heute" },
    { x: 544, t1: "Bewertung da", t2: "und beantworten" },
  ];
  return (
    <svg className="bg-bewertung-weg" viewBox="0 0 720 200" role="img" aria-label="Vier Schritte zur Bewertung: Auftrag fertig, persönlich fragen, Link aufs Handy schicken, Bewertung beantworten.">
      <text x="360" y="30" textAnchor="middle" className="bgka-t2">Je weniger der Kunde selbst tun muss, desto öfter bewertet er</text>
      {schritte.map((s, i) => (
        <g key={s.t1}>
          <rect x={s.x} y="62" width="166" height="70" rx="14" className={i === 3 ? "bgbw-box bgbw-wichtig" : "bgbw-box"} />
          <text x={s.x + 16} y="90" className="bgka-t1">{s.t1}</text>
          <text x={s.x + 16} y="112" className="bgka-t2">{s.t2}</text>
          {i < 3 && <path className="bgbw-pfeil" d={`M${s.x + 168} 97 L${s.x + 186} 97`} />}
        </g>
      ))}
      <g className="bgbwg-sterne">
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} transform={`translate(${574 + i * 22} 152)`}>
            <path className="bgbwg-stern" style={{ animationDelay: `${2 + i * 0.25}s` }} d="M8 0l2.4 5 5.6.8-4 3.9 1 5.5L8 12.6 3 15.2l1-5.5-4-3.9 5.6-.8z" />
          </g>
        ))}
      </g>
      <circle className="bgka-punkt" r="6">
        <animateMotion dur="4s" repeatCount="indefinite" path="M20 97 L 700 97" />
      </circle>
    </svg>
  );
}

function WhatsappAblauf() {
  const schritte = [
    { x: 10, t1: "Klick auf WhatsApp", t2: "Website, Google-Profil" },
    { x: 188, t1: "Begrüßung", t2: "nennt die Antwortzeit" },
    { x: 366, t1: "Rückfragen", t2: "Fotos, Ort, Wunschtermin" },
    { x: 544, t1: "Termin, Angebot", t2: "klar vereinbart" },
  ];
  const regeln = ["Geschäftsnummer statt Privathandy", "Antwortzeit festlegen", "Werbung nur mit Einwilligung"];
  return (
    <svg className="bg-whatsapp-ablauf" viewBox="0 0 720 230" role="img" aria-label="Weg einer Anfrage über WhatsApp: Klick auf der Website oder im Google-Profil, automatische Begrüßung mit Antwortzeit, Rückfragen mit Fotos, Ort und Wunschtermin, dann Termin oder Angebot. Darunter drei Regeln: Geschäftsnummer statt Privathandy, Antwortzeit festlegen, Werbung nur mit Einwilligung.">
      <text x="360" y="30" textAnchor="middle" className="bgka-t2">Von der ersten Nachricht zum Auftrag</text>
      {schritte.map((s, i) => (
        <g key={s.t1} className="bgwa-teil" style={{ animationDelay: `${i * 0.45}s` }}>
          <rect x={s.x} y="56" width="166" height="72" rx="14" className={i === 3 ? "bgbw-box bgbw-wichtig" : "bgbw-box"} />
          <text x={s.x + 14} y="86" className="bgka-t1">{s.t1}</text>
          <text x={s.x + 14} y="108" className="bgka-t2">{s.t2}</text>
          {i < 3 && <path className="bgbw-pfeil" d={`M${s.x + 168} 92 L${s.x + 186} 92`} />}
        </g>
      ))}
      <circle className="bgka-punkt" r="6">
        <animateMotion dur="4s" repeatCount="indefinite" path="M20 144 L 700 144" />
      </circle>
      {regeln.map((r, i) => (
        <g key={r} className="bgwa-teil" style={{ animationDelay: `${2 + i * 0.3}s` }}>
          <rect x={10 + i * 238} y="160" width="224" height="44" rx="22" className="bgwa-regel" />
          <text x={10 + i * 238 + 112} y="187" textAnchor="middle" className="bgka-t3">{r}</text>
        </g>
      ))}
    </svg>
  );
}

function LadezeitAmpel() {
  const zeilen = [
    { y: 56, t1: "Hauptinhalt sichtbar", t2: "LCP", gut: "bis 2,5 s", mittel: "bis 4 s", schlecht: "über 4 s" },
    { y: 122, t1: "Reaktion auf Tippen", t2: "INP", gut: "bis 200 ms", mittel: "bis 500 ms", schlecht: "über 500 ms" },
    { y: 188, t1: "Nichts springt", t2: "CLS", gut: "bis 0,1", mittel: "bis 0,25", schlecht: "über 0,25" },
  ];
  const x0 = 250;
  const teile = [
    { w: 200, k: "bgla-gut", key: "gut" as const },
    { w: 120, k: "bgla-mittel", key: "mittel" as const },
    { w: 140, k: "bgla-schlecht", key: "schlecht" as const },
  ];
  return (
    <svg className="bg-ladezeit-ampel" viewBox="0 0 720 250" role="img" aria-label="Die drei Core Web Vitals von Google mit Grenzwerten: Hauptinhalt sichtbar (LCP) gut bis 2,5 Sekunden, schlecht über 4 Sekunden. Reaktion auf Tippen (INP) gut bis 200 Millisekunden, schlecht über 500. Nichts springt (CLS) gut bis 0,1, schlecht über 0,25.">
      <text x="360" y="28" textAnchor="middle" className="bgka-t2">Googles Grenzwerte, gemessen bei echten Besuchern</text>
      {zeilen.map((z, i) => (
        <g key={z.t2} className="bgwa-teil" style={{ animationDelay: `${i * 0.5}s` }}>
          <text x="20" y={z.y + 20} className="bgka-t1">{z.t1}</text>
          <text x="20" y={z.y + 40} className="bgla-kurz">{z.t2}</text>
          {teile.map((t, j) => {
            const x = x0 + teile.slice(0, j).reduce((a, b) => a + b.w + 4, 0);
            return (
              <g key={t.key}>
                <rect x={x} y={z.y} width={t.w} height="44" rx="10" className={t.k} />
                <text x={x + t.w / 2} y={z.y + 27} textAnchor="middle" className="bgla-wert">{z[t.key]}</text>
              </g>
            );
          })}
        </g>
      ))}
    </svg>
  );
}

const grafiken: Record<string, () => React.JSX.Element> = {
  "whatsapp-ablauf": WhatsappAblauf,
  "ladezeit-ampel": LadezeitAmpel,
  "bewertung-antwort": BewertungAntwort,
  "bewertung-weg": BewertungWeg,
  "landingpage-website": LandingpageWebsite,
  "budget-lernphase": BudgetLernphase,
  "relaunch-weiterleitung": RelaunchWeiterleitung,
  "meta-ads-kreislauf": MetaAdsKreislauf,
  "kanal-wahl": KanalWahl,
  "ki-freigabe": KiFreigabe,
  "ki-antwort": KiAntwort,
  "klick-verlauf": KlickVerlauf,
  "seo-zeitverlauf": SeoZeitverlauf,
  "bewerber-weg": BewerberWeg,
  "karriereseite-aufbau": KarriereseiteAufbau,
  "anfrage-hebel": AnfrageHebel,
};

export const grafikNamen = Object.keys(grafiken);

export default function BlogGrafik({ name }: { name: string }) {
  const G = grafiken[name];
  if (!G) return null;
  return <G />;
}
