import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import TimetableContent from "@/components/TimetableContent";
import { getWeek } from "@/lib/timetable";

export const metadata: Metadata = pageMetadata(
    "/timetable",
    "This Week's Menu: What Mama DD Is Cooking in Enschede",
    "See which Nigerian dishes Mama DD is cooking each day this week in Enschede, and order ahead on WhatsApp."
);

// Kept ready near the visitor and refreshed every hour, or at once after a change in the admin.
export const revalidate = 3600;

export default async function TimetablePage() {
    // The database can be asleep, so try twice.
    const initial = await getWeek().catch(() => getWeek());
    return <TimetableContent initial={initial} />;
}
