"use client";

import { ALLERGENS, DISH_ALLERGENS } from "@/lib/allergens";
import { useTranslation } from "@/lib/i18n/useTranslation";

/** Shows allergens only for dishes whose ingredients have been checked. */
export default function AllergenList({ dish }: { dish: string }) {
    const { language } = useTranslation();
    const allergens = DISH_ALLERGENS[dish];
    if (!allergens) return null;

    const nl = language === "nl";
    const text = allergens.length
        ? `${nl ? "Bevat" : "Contains"}: ${allergens.map((a) => ALLERGENS[a][language].replace(/ \(.*/, "")).join(", ")}`
        : nl
            ? "Bevat geen van de 14 wettelijke allergenen"
            : "Contains none of the 14 listed allergens";

    return (
        <p className="text-xs mt-2 font-medium" style={{ color: "var(--color-accent-light)" }}>
            {text}
        </p>
    );
}
