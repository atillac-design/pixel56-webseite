import { ogBild, ogContentType, ogGroesse } from "@/lib/og-bild";

export const alt = "Karriere: Jobs bei Pixel56 in Koblenz und remote | Pixel56";
export const size = ogGroesse;
export const contentType = ogContentType;

export default function Image() {
  return ogBild({
    kicker: "Karriere",
    titel: "Jobs bei Pixel56, remote und in Koblenz",
    text: "Pixel56 sucht Vertriebsprofis und Google- und Meta-Ads-Profis, die Kunden gewinnen. Remote oder Region Koblenz, Bewerbung per E-Mail ohne Anschreiben.",
    motiv: "soziale-medien",
  });
}
