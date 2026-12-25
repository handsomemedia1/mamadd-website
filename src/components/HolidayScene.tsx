"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { currentHoliday, type Holiday } from "@/lib/holidays";
import { localePath } from "@/lib/routes";
import { useTranslation } from "@/lib/i18n/useTranslation";

type Scene = {
    background: string;
    ground: string;
    text: string;
    accent: string;
    art: { src: string; className: string }[];
    en: [string, string, string];
    nl: [string, string, string];
};

const scenes: Record<Exclude<Holiday, "lights">, Scene> = {
    christmas: {
        background: "linear-gradient(#0A2C1F, #14513A)",
        ground: "#F6E7CC",
        text: "#F6E7CC",
        accent: "#F0953A",
        art: [
            { src: "/art/tree.svg", className: "w-[74%] left-[2%] bottom-0" },
            { src: "/art/gift.svg", className: "w-[46%] right-0 bottom-[-3%] holiday-bob" },
        ],
        en: ["Merry", "Christmas!", "Thank you for letting us cook for you this year. From Mama DD's kitchen to your table: enjoy good food and good company."],
        nl: ["Fijne", "kerstdagen!", "Bedankt dat we dit jaar voor je mochten koken. Vanuit de keuken van Mama DD: geniet van lekker eten en van elkaar."],
    },
    "boxing-day": {
        background: "linear-gradient(#F0953A, #F3A656)",
        ground: "#F6E7CC",
        text: "#3A1D14",
        accent: "#7A1218",
        art: [
            { src: "/art/tree.svg", className: "w-[38%] right-[2%] bottom-[6%]" },
            { src: "/art/gift.svg", className: "w-[84%] left-0 bottom-0 holiday-bob" },
        ],
        en: ["Happy", "Boxing Day!", "Open the box, share the leftovers and keep the good company going."],
        nl: ["Fijne Tweede", "Kerstdag!", "Open de doos, deel de restjes en geniet nog even van elkaar."],
    },
    "new-year": {
        background: "linear-gradient(#12070D, #2A0F1C)",
        ground: "#3A1D14",
        text: "#F7C548",
        accent: "#F0953A",
        art: [{ src: "/art/fireworks.svg", className: "w-[86%] left-[7%] bottom-0 holiday-burst" }],
        en: ["Happy", "New Year!", "Thank you for eating with us. We look forward to cooking for you again."],
        nl: ["Gelukkig", "nieuwjaar!", "Bedankt dat je met ons mee at. We koken graag weer voor je."],
    },
};

const subscribe = () => () => {};

/** Opening scene of the homepage on Christmas, Boxing Day and New Year. */
export default function HolidayScene({ initial }: { initial: Holiday | null }) {
    const { language, t } = useTranslation();
    const holiday = useSyncExternalStore(subscribe, currentHoliday, () => initial);
    if (!holiday || holiday === "lights") return null;

    const scene = scenes[holiday];
    const [first, second, message] = scene[language];
    return (
        <section className="relative overflow-hidden -mt-36 pt-48 md:pt-52" style={{ background: scene.background, color: scene.text }}>
            <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-6 md:gap-10 items-center">
                <div className="text-center md:text-left md:pb-24">
                    <p className="holiday-lettering text-7xl sm:text-8xl lg:text-9xl">
                        {first}
                        <br />
                        {second}
                    </p>
                    <p className="text-lg md:text-xl leading-relaxed mt-6 mb-8 max-w-md mx-auto md:mx-0" style={{ color: scene.text }}>
                        {message}
                    </p>
                    <Link href={localePath("/menu", language)} className="clay-button text-base px-8 py-3.5" style={{ background: scene.accent, color: holiday === "boxing-day" ? "#F6E7CC" : "#3A1D14" }}>
                        {t("home.viewMenu")}
                    </Link>
                </div>
                <div className="relative w-full max-w-[540px] mx-auto aspect-[1/1]" aria-hidden="true">
                    {scene.art.map((art) => (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img key={art.src} src={art.src} alt="" className={`absolute h-auto ${art.className}`} />
                    ))}
                </div>
            </div>
            <svg className="absolute bottom-0 left-0 w-full h-16 md:h-28" viewBox="0 0 1200 110" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 58C200 4 380 16 590 50S1010 92 1200 30V110H0Z" fill={scene.ground} />
            </svg>
        </section>
    );
}
