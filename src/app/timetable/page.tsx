import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import TimetableContent from "@/components/TimetableContent";

export const metadata: Metadata = pageMetadata(
    "/timetable",
    "This Week's Menu: What Mama DD Is Cooking in Enschede",
    "See which Nigerian dishes Mama DD is cooking each day this week in Enschede, and order ahead on WhatsApp."
);

// Without this, the week shown is frozen at the moment of the last deploy.
export const dynamic = "force-dynamic";

export default function TimetablePage() {
    return <TimetableContent />;
}
