import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import TimetableContent from "@/components/TimetableContent";

export const metadata: Metadata = pageMetadata(
    "/timetable",
    "This Week's Menu: What Mama DD Is Cooking in Enschede",
    "See which Nigerian dishes Mama DD is cooking each day this week in Enschede, and order ahead on WhatsApp."
);

// Kept ready near the visitor and refreshed every hour, or at once after a change in the admin.
export const revalidate = 3600;

export default function TimetablePage() {
    return <TimetableContent />;
}
