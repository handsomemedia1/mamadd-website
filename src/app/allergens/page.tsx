import type { Metadata } from "next";
import { ALLERGENS } from "@/lib/allergens";
import { BUSINESS } from "@/lib/business";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
    "/allergens",
    "Allergen Information | Mama DD's African Kitchen",
    "Food allergy? See the 14 allergens we ask about, and how to check any Mama DD's dish before you order. Ook in het Nederlands."
);

const ask = (text: string) => `https://wa.me/${BUSINESS.phone.replace("+", "")}?text=${encodeURIComponent(text)}`;

const sections = [
    {
        lang: "en" as const,
        title: "Allergen information",
        intro: "Tell us about any allergy or intolerance before you order. We then check the ingredients of your dish, including stock cubes and drinks, and send you the answer in writing on WhatsApp.",
        kitchen: "All dishes are cooked in one home kitchen, so we cannot promise that a dish is completely free of traces of another ingredient.",
        listTitle: "The 14 allergens",
        cta: "Ask about a dish on WhatsApp",
        message: "Hi Mama DD's! I have a food allergy. Can you tell me which allergens are in this dish: ",
    },
    {
        lang: "nl" as const,
        title: "Allergeneninformatie",
        intro: "Laat ons weten of je een allergie of intolerantie hebt voordat je bestelt. We controleren dan de ingrediënten van je gerecht, ook bouillonblokjes en drankjes, en sturen je het antwoord schriftelijk via WhatsApp.",
        kitchen: "Alle gerechten worden in één thuiskeuken bereid. We kunnen daarom niet beloven dat een gerecht helemaal vrij is van sporen van andere ingrediënten.",
        listTitle: "De 14 allergenen",
        cta: "Vraag naar een gerecht via WhatsApp",
        message: "Hoi Mama DD's! Ik heb een voedselallergie. Welke allergenen zitten er in dit gerecht: ",
    },
];

export default function AllergensPage() {
    return (
        <div className="max-w-3xl mx-auto px-6 pt-20 pb-12 space-y-16">
            {sections.map((s, i) => {
                const Heading = i === 0 ? "h1" : "h2";
                return (
                    <section key={s.lang} lang={s.lang}>
                        <Heading className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "var(--font-heading)" }}>
                            {s.title}
                        </Heading>
                        <p className="leading-relaxed mb-4" style={{ color: "var(--color-text-light)" }}>{s.intro}</p>
                        <p className="leading-relaxed mb-8" style={{ color: "var(--color-text-light)" }}>{s.kitchen}</p>
                        <h3 className="text-xl font-bold mb-3" style={{ fontFamily: "var(--font-heading)" }}>{s.listTitle}</h3>
                        <ul className="list-disc list-inside grid sm:grid-cols-2 gap-x-8 gap-y-1 mb-8" style={{ color: "var(--color-text-light)" }}>
                            {Object.entries(ALLERGENS).map(([key, name]) => (
                                <li key={key}>{name[s.lang]}</li>
                            ))}
                        </ul>
                        <a href={ask(s.message)} target="_blank" rel="noopener noreferrer" className="clay-button clay-button-whatsapp text-sm">
                            {s.cta}
                        </a>
                    </section>
                );
            })}
        </div>
    );
}
