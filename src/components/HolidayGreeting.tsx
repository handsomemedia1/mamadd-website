"use client";

import { useSyncExternalStore } from "react";
import { holidayFor, todayInNetherlands, type Holiday } from "@/lib/holidays";
import { useTranslation } from "@/lib/i18n/useTranslation";

const greetings: Record<Exclude<Holiday, "lights">, { background: string; color: string; en: [string, string]; nl: [string, string] }> = {
    christmas: {
        background: "#0E3B2A",
        color: "#F6E7CC",
        en: ["Merry Christmas!", "Thank you for letting us cook for you this year."],
        nl: ["Fijne kerstdagen!", "Bedankt dat we dit jaar voor je mochten koken."],
    },
    "boxing-day": {
        background: "#F0953A",
        color: "#3A1D14",
        en: ["Happy Boxing Day!", "Enjoy the leftovers and the good company."],
        nl: ["Fijne Tweede Kerstdag!", "Geniet van de restjes en van elkaar."],
    },
    "new-year": {
        background: "#2A0F1C",
        color: "#F7C548",
        en: ["Happy New Year!", "We look forward to cooking for you again."],
        nl: ["Gelukkig nieuwjaar!", "We koken graag weer voor je."],
    },
};

const names: Holiday[] = ["christmas", "boxing-day", "new-year", "lights"];
const bulbs = ["#D0343C", "#F0953A", "#3F8F5A", "#F7C548"];
const subscribe = () => () => {};

function currentHoliday(): Holiday | null {
    // Add ?holiday=new-year (or christmas, boxing-day, lights) to the homepage address to preview a design.
    const preview = new URLSearchParams(window.location.search).get("holiday") as Holiday | null;
    return preview && names.includes(preview) ? preview : holidayFor(todayInNetherlands());
}

export default function HolidayGreeting() {
    const { language } = useTranslation();
    const holiday = useSyncExternalStore(subscribe, currentHoliday, () => null);
    if (!holiday) return null;

    const greeting = holiday === "lights" ? null : greetings[holiday];
    return (
        <>
            <svg className="absolute top-20 left-0 w-full h-10 z-20 pointer-events-none" aria-hidden="true">
                <defs>
                    <pattern id="holiday-lights" width="160" height="40" patternUnits="userSpaceOnUse">
                        <path d="M0 4Q80 34 160 4" fill="none" stroke="#F6E7CC" strokeOpacity="0.5" strokeWidth="1.5" />
                        {bulbs.map((color, i) => (
                            <circle key={color} cx={20 + i * 40} cy={i === 0 || i === 3 ? 16 : 23} r="5" fill={color} />
                        ))}
                    </pattern>
                </defs>
                <rect width="100%" height="40" fill="url(#holiday-lights)" />
            </svg>
            {greeting && (
                <div
                    className="relative z-20 inline-block mb-8 px-8 py-4 rounded-2xl"
                    style={{ background: greeting.background, color: greeting.color }}
                >
                    <p className="text-2xl md:text-3xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>
                        {greeting[language][0]}
                    </p>
                    <p className="text-sm md:text-base mt-1">{greeting[language][1]}</p>
                </div>
            )}
        </>
    );
}
