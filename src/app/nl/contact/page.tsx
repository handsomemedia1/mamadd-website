import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import ContactContent from "@/components/ContactContent";

export const metadata: Metadata = pageMetadata(
    "/nl/contact",
    "Contact en openingstijden | Mama DD's Enschede",
    "Open van maandag tot en met zaterdag van 18:00 tot 20:00 aan de Waalstraat in Enschede. App, bel of mail Mama DD's."
);

export default function DutchContactPage() {
    return <ContactContent />;
}
