import { ogBild, ogContentType, ogGroesse } from "@/lib/og-bild";

export const alt = "Stellenangebot: Google Ads und Meta Ads Profi bei Pixel56 | Pixel56";
export const size = ogGroesse;
export const contentType = ogContentType;

export default function Image() {
  return ogBild({
    kicker: "Stellenangebot",
    titel: "Google Ads & Meta Ads Profi (m/w/d) bei Pixel56",
    text: "Kampagnen für Handwerker und KMU aufsetzen, betreuen und neue Kunden für Pixel56 gewinnen. Remote oder Region Koblenz, Modell nach Absprache.",
    motiv: "meta-ads",
  });
}
