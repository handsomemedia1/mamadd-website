import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
    "/register",
    "Join the Loyalty Programme | Mama DD's Enschede",
    "Register for free with Mama DD's African Kitchen in Enschede and earn 1 point for every €1 you spend."
);

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
    return children;
}
