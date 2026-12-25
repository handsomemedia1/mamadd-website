import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import ContactContent from "@/components/ContactContent";

export const metadata: Metadata = pageMetadata(
    "/nl/contact",
    "Contact en openingstijden | Mama DD's Enschede",
    "Open op dinsdag, woensdag, donderdag en zaterdag van 18:00 tot 20:00 aan de Waalstraat in Enschede. App, bel of mail Mama DD's."
);

export default function DutchContactPage() {
    return <ContactContent />;
}
