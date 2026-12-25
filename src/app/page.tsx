import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { holidayFor, todayInNetherlands } from "@/lib/holidays";
import HomeContent from "@/components/HomeContent";

export const metadata: Metadata = pageMetadata(
    "/",
    "Fufu, Jollof & African Food in Enschede | Mama DD's",
    "Home-cooked Nigerian food in Enschede: fufu with egusi, jollof rice, asun and plantain. Order on WhatsApp for pickup, or delivery within 10 km."
);

// Refreshed every hour so the holiday scene starts and ends on the right day.
export const revalidate = 3600;

export default function HomePage() {
  return <HomeContent holiday={holidayFor(todayInNetherlands())} />;
}
