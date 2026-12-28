"use client";

import { useSyncExternalStore } from "react";
import { HOLIDAY_HOURS, todayInNetherlands } from "@/lib/holidays";
import { useTranslation } from "@/lib/i18n/useTranslation";

const subscribe = () => () => {};

/** Says that the kitchen is open every day in the holiday period. Disappears by itself after the last day. */
export default function HolidayHours() {
    const { language } = useTranslation();
    const show = useSyncExternalStore(subscribe, () => todayInNetherlands() <= HOLIDAY_HOURS.until, () => false);
    if (!show) return null;
    return (
        <>
            <p className="font-semibold mb-1.5" style={{ color: "#FFB74D" }}>
                {HOLIDAY_HOURS[language]}
            </p>
            <p className="text-xs opacity-60">{language === "nl" ? "Daarna weer onze normale tijden:" : "After that, our normal hours:"}</p>
        </>
    );
}
