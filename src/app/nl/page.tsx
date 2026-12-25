import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import HomeContent from "@/components/HomeContent";

export const metadata: Metadata = pageMetadata(
    "/nl",
    "Fufu, Jollof & Afrikaans eten in Enschede | Mama DD's",
    "Huisgemaakt Nigeriaans eten in Enschede: fufu met egusi, jollof rijst, asun en bakbanaan. Bestel via WhatsApp: afhalen of bezorgen binnen 10 km."
);

export default function DutchHomePage() {
  return <HomeContent />;
}
