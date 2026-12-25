import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { holidayFor, todayInNetherlands } from "@/lib/holidays";
import HomeContent from "@/components/HomeContent";

export const metadata: Metadata = pageMetadata(
    "/nl",
    "Fufu, Jollof & Afrikaans eten in Enschede | Mama DD's",
    "Huisgemaakt Nigeriaans eten in Enschede: fufu met egusi, jollof rijst, asun en bakbanaan. Bestel via WhatsApp: afhalen of bezorgen binnen 10 km."
);

// Refreshed every hour so the holiday scene starts and ends on the right day.
export const revalidate = 3600;

export default function DutchHomePage() {
  return <HomeContent holiday={holidayFor(todayInNetherlands())} />;
}
