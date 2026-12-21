/**
 * Datenschicht für die Standortseiten (/locations/<slug>).
 *
 * Alle 291 alten Standort-URLs bleiben 1:1 erreichbar (siehe
 * data/legacy-locations.json). Indexiert werden nur die Städte im echten
 * Einzugsgebiet von Bendorf bei Koblenz sowie Städte mit belegter Nachfrage
 * aus der Search Console (Bonn, Mainz seit 7.11.2026): Für sie liegen lokale Fakten vor, und
 * nur dort kann Pixel56 Vor-Ort-Termine glaubwürdig anbieten. Alle anderen
 * Städte (Hamburg, Wien, Zürich …) werden mit `noindex, follow` ausgeliefert
 * und stehen nicht in der Sitemap. Das vermeidet Doorway-/Thin-Content-Signale.
 *
 * Die Liste ist bewusst klein und per GSC-Daten erweiterbar: Zeigt die Search
 * Console für eine weitere Stadt echte Impressionen und Klicks, kommt sie mit
 * eigenen lokalen Angaben hierher und wird damit automatisch indexierbar.
 */

import { legacyLocations, type LegacyLocation } from "@/lib/legacy-locations";

export type RegionStadt = {
  /** Schreibweise exakt wie im Feld `stadt` von data/legacy-locations.json. */
  stadt: string;
  /** Anzeigename, falls er von der Datenschreibweise abweicht. */
  anzeige?: string;
  landkreis: string;
  /** Straßenentfernung ab Hüttenstraße 100, Bendorf (gerundet). */
  entfernungKm: number;
  fahrzeitMin: number;
  /** Ortsmitte (gerundet), nur für die Sortierung der Nachbarorte. */
  lat: number;
  lon: number;
  /** Zwei Sätze lokaler Kontext, ohne erfundene Zahlen. */
  kontext: string;
};

export const regionStaedte: RegionStadt[] = [
  { stadt: "Bendorf", lat: 50.4236, lon: 7.5694, landkreis: "Landkreis Mayen-Koblenz", entfernungKm: 0, fahrzeitMin: 0, kontext: "Bendorf ist unser Sitz, wenige Minuten vom Rhein entfernt, zwischen Vallendar und Neuwied. Für Betriebe aus Bendorf, Sayn und Mülhofen sind wir in wenigen Minuten vor Ort." },
  { stadt: "Koblenz", lat: 50.3569, lon: 7.589, landkreis: "Kreisfreie Stadt Koblenz", entfernungKm: 10, fahrzeitMin: 15, kontext: "Koblenz ist das Oberzentrum der Region, am Zusammenfluss von Rhein und Mosel. Hier konkurrieren Dienstleister, Handwerksbetriebe, Praxen und Kanzleien um dieselben Suchanfragen, und ein klarer Auftritt entscheidet, wer angefragt wird." },
  { stadt: "Vallendar", lat: 50.3986, lon: 7.62, landkreis: "Landkreis Mayen-Koblenz", entfernungKm: 4, fahrzeitMin: 8, kontext: "Vallendar liegt direkt neben Bendorf am rechten Rheinufer, bekannt durch die WHU. Viele kleine Betriebe und Selbstständige arbeiten hier eng mit Koblenz verzahnt und brauchen einen Auftritt, der in der ganzen Region gefunden wird." },
  { stadt: "Neuwied", lat: 50.4286, lon: 7.4614, landkreis: "Landkreis Neuwied", entfernungKm: 6, fahrzeitMin: 10, kontext: "Neuwied ist Kreisstadt und mit seinen Stadtteilen am Rhein ein eigener Markt mit Handel, Handwerk und Industrie. Wer hier gesucht wird, konkurriert mit Anbietern aus Koblenz und Andernach um dieselben Kunden." },
  { stadt: "Andernach", lat: 50.4392, lon: 7.4017, landkreis: "Landkreis Mayen-Koblenz", entfernungKm: 15, fahrzeitMin: 20, kontext: "Andernach am linken Rheinufer ist Gewerbe- und Industriestandort mit vielen Handwerks- und Baubetrieben. Für Recruiting-Kampagnen in der Region ist die Stadt ein wichtiger Einzugsbereich." },
  { stadt: "Höhr-Grenzhausen", lat: 50.435, lon: 7.668, landkreis: "Westerwaldkreis", entfernungKm: 9, fahrzeitMin: 15, kontext: "Höhr-Grenzhausen ist das Zentrum des Kannenbäckerlands, geprägt von Keramik, Handwerk und Mittelstand. Viele Betriebe arbeiten überregional, werden aber lokal gesucht." },
  { stadt: "Ransbach-Baumbach", lat: 50.465, lon: 7.727, landkreis: "Westerwaldkreis", entfernungKm: 14, fahrzeitMin: 18, kontext: "Ransbach-Baumbach liegt verkehrsgünstig an A3 und A48 im Kannenbäckerland. Produzierende Betriebe, Logistik und Handwerk sind hier stark vertreten." },
  { stadt: "Montabaur", lat: 50.4375, lon: 7.8258, landkreis: "Westerwaldkreis", entfernungKm: 24, fahrzeitMin: 25, kontext: "Montabaur ist Kreisstadt des Westerwaldkreises, mit ICE-Halt und Outlet ein Anziehungspunkt für die ganze Region. Dienstleister und Handwerker aus dem Westerwald werden hier und in Koblenz gesucht." },
  { stadt: "Lahnstein", lat: 50.3086, lon: 7.6077, landkreis: "Rhein-Lahn-Kreis", entfernungKm: 15, fahrzeitMin: 22, kontext: "Lahnstein liegt an der Mündung der Lahn in den Rhein, südlich von Koblenz. Betriebe aus Lahnstein bedienen oft Kunden bis Koblenz und ins Rhein-Lahn-Tal." },
  { stadt: "Mülheim-Kärlich", lat: 50.3853, lon: 7.4983, landkreis: "Landkreis Mayen-Koblenz", entfernungKm: 10, fahrzeitMin: 15, kontext: "Mülheim-Kärlich hat eines der größten Gewerbegebiete der Region. Handel, Handwerk und Dienstleister sitzen hier Tür an Tür und konkurrieren um Kunden aus dem gesamten Raum Koblenz." },
  { stadt: "Weissenthurm", lat: 50.417, lon: 7.45, anzeige: "Weißenthurm", landkreis: "Landkreis Mayen-Koblenz", entfernungKm: 12, fahrzeitMin: 18, kontext: "Weißenthurm liegt am linken Rheinufer gegenüber von Neuwied, mit Gewerbe entlang der B9. Viele Betriebe hier arbeiten für Kunden auf beiden Rheinseiten." },
  { stadt: "Mayen", lat: 50.3275, lon: 7.2236, landkreis: "Landkreis Mayen-Koblenz", entfernungKm: 32, fahrzeitMin: 30, kontext: "Mayen am Rand der Eifel ist Mittelzentrum für ein großes Umland. Handwerk, Bau und regionale Dienstleister sind hier stark vertreten und werden meist lokal gesucht." },
  { stadt: "Limburg", lat: 50.3836, lon: 8.0503, landkreis: "Landkreis Limburg-Weilburg (Hessen)", entfernungKm: 50, fahrzeitMin: 40, kontext: "Limburg an der Lahn ist Kreisstadt mit ICE-Anschluss und ein eigener Wirtschaftsraum zwischen Westerwald und Taunus. Die Zusammenarbeit läuft hier meist per Video-Call, Vor-Ort-Termine sind nach Absprache möglich." },
  // Seit 7.11.2026 nach Search-Console-Daten: belegte Nachfrage, eigene Texte in lib/standort-texte.
  { stadt: "Bonn", lat: 50.7374, lon: 7.0982, landkreis: "Kreisfreie Stadt Bonn (Nordrhein-Westfalen)", entfernungKm: 70, fahrzeitMin: 55, kontext: "Bonn ist Bundesstadt, UN-Standort und Universitätsstadt mit vier Stadtbezirken und dem Rhein-Sieg-Kreis als Umland. Praxen, Kanzleien, Handwerk und Mittelstand stehen online im Wettbewerb mit Anbietern aus Köln." },
  { stadt: "Mainz", lat: 49.9929, lon: 8.2473, landkreis: "Kreisfreie Stadt Mainz", entfernungKm: 100, fahrzeitMin: 70, kontext: "Mainz ist Landeshauptstadt, Universitäts- und Medienstadt im Rhein-Main-Gebiet, mit Rheinhessen als Umland. Betriebe konkurrieren online mit Anbietern aus Wiesbaden und Frankfurt." },
];

const regionByStadt = new Map(regionStaedte.map((r) => [r.stadt, r]));

export function getRegionStadt(stadt: string): RegionStadt | undefined {
  return regionByStadt.get(stadt);
}

export function stadtAnzeige(location: Pick<LegacyLocation, "stadt">): string {
  return getRegionStadt(location.stadt)?.anzeige ?? location.stadt;
}

/**
 * Meta Ads und Social Media sucht kaum jemand mit Ortsnamen. Diese Seiten
 * hatten in kleinen Orten in drei Monaten keine oder fast keine Impressionen
 * (Search Console bis 19.12.2026) und verwässern das Gesamtbild für Google.
 * Sie bleiben erreichbar, aber mit noindex. Ausnahmen mit echter Nachfrage
 * stehen in `ortsVariantenMitNachfrage`.
 */
const schwacheOrtsLeistungen = new Set(["Meta Ads", "Social-Media Betreuung"]);
const ortsVariantenMitNachfrage = new Set(["Koblenz", "Bonn", "Mainz", "Montabaur"]);

/** Indexierbar sind nur Standortseiten aus dem Einzugsgebiet. */
export function isIndexableLocation(location: Pick<LegacyLocation, "stadt"> & Partial<Pick<LegacyLocation, "leistung">>): boolean {
  if (!regionByStadt.has(location.stadt)) return false;
  if (location.leistung && schwacheOrtsLeistungen.has(location.leistung) && !ortsVariantenMitNachfrage.has(location.stadt)) return false;
  return true;
}

export const indexableLocations = legacyLocations.filter(isIndexableLocation);
export const noindexLocations = legacyLocations.filter((location) => !isIndexableLocation(location));

/** Alle Standortseiten derselben Stadt (für die Querverlinkung). */
export function locationsOfCity(stadt: string): LegacyLocation[] {
  return legacyLocations.filter((location) => location.stadt === stadt);
}

/** Luftlinie in Kilometern zwischen zwei Städten des Einzugsgebiets. */
function abstandKm(a: RegionStadt, b: RegionStadt): number {
  const rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad;
  const dLon = (b.lon - a.lon) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

/**
 * Dieselbe Leistung in den anderen Städten des Einzugsgebiets, die nächsten
 * zuerst. Vorher galt die Listenreihenfolge, dadurch bekamen Montabaur,
 * Lahnstein, Mayen und Limburg fast keine Links von Nachbarseiten.
 */
export function neighbouringLocations(location: LegacyLocation): LegacyLocation[] {
  const hier = getRegionStadt(location.stadt);
  const andere = indexableLocations.filter((other) => other.leistung === location.leistung && other.stadt !== location.stadt);
  if (!hier) return andere;
  return andere
    .map((other) => ({ other, km: abstandKm(hier, getRegionStadt(other.stadt)!) }))
    .sort((x, y) => x.km - y.km)
    .map(({ other }) => other);
}
