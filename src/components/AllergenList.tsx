"use client";

import Link from "next/link";
import { allergenLines } from "@/lib/allergens";
import { useTranslation } from "@/lib/i18n/useTranslation";

/** Allergens under a dish on the menu, with a reminder to ask when the exact recipe has not been checked. */
export default function AllergenList({ dish }: { dish: string }) {
    const { language } = useTranslation();
    const lines = allergenLines(dish, language);
    if (!lines) return null;

    return (
        <p className="text-xs mt-2 leading-relaxed" style={{ color: "#FFCC80" }}>
            {lines.join(". ")}.{" "}
            <Link href="/allergens" className="underline">
                {language === "nl" ? "Allergie? Vraag het ons eerst" : "Allergy? Ask us first"}
            </Link>
        </p>
    );
}
