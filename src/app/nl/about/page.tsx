import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import AboutContent from "@/components/AboutContent";

export const metadata: Metadata = pageMetadata(
    "/nl/about",
    "Over Mama DD's: Nigeriaanse thuiskeuken in Enschede",
    "Wie kookt er voor je? Maak kennis met Mama DD, de Nigeriaanse thuiskeuken aan de Waalstraat in Enschede. Afhalen, bezorgen en catering."
);

export default function DutchAboutPage() {
    return <AboutContent />;
}
