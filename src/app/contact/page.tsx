import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import ContactContent from "@/components/ContactContent";

export const metadata: Metadata = pageMetadata(
    "/contact",
    "Contact & Opening Hours | Mama DD's Enschede",
    "Open Tuesday to Thursday and Saturday, 18:00 to 20:00, on Waalstraat in Enschede. WhatsApp, call or email Mama DD's to order or ask a question."
);

export default function ContactPage() {
    return <ContactContent />;
}
