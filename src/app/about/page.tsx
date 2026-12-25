import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import AboutContent from "@/components/AboutContent";

export const metadata: Metadata = pageMetadata(
    "/about",
    "About Mama DD's: Home-Cooked Nigerian Food in Enschede",
    "Who cooks your food? Meet Mama DD, the Nigerian home kitchen on Waalstraat in Enschede, and see how pickup, delivery and catering work."
);

export default function AboutPage() {
    return <AboutContent />;
}
