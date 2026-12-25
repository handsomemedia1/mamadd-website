import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import HomeContent from "@/components/HomeContent";

export const metadata: Metadata = pageMetadata(
    "/",
    "Fufu, Jollof & African Food in Enschede | Mama DD's",
    "Home-cooked Nigerian food in Enschede: fufu with egusi, jollof rice, asun and plantain. Order on WhatsApp for pickup, or delivery within 10 km."
);

export default function HomePage() {
  return <HomeContent />;
}
