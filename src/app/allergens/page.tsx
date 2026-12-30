import type { Metadata } from "next";
import { ALLERGENS, allergenLines } from "@/lib/allergens";
import { BUSINESS } from "@/lib/business";
import { prisma } from "@/lib/db";
import { dishSlug } from "@/lib/dishSlug";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
    "/allergens",
    "Allergen Information | Mama DD's African Kitchen",
    "Food allergy? See which allergens each Mama DD's dish usually contains, and how to check yours before you order. Ook in het Nederlands."
);

export const revalidate = 3600;

const ask = (text: string) => `https://wa.me/${BUSINESS.phone.replace("+", "")}?text=${encodeURIComponent(text)}`;

const sections = [
    {
        lang: "en" as const,
        title: "Allergen information",
        intro: "Tell us about any allergy or intolerance before you order. We then check the ingredients of your dish, including stock cubes and drinks, and send you the answer in writing on WhatsApp.",
        kitchen: "All dishes are cooked in one home kitchen, so we cannot promise that a dish is completely free of traces of another ingredient.",
        dishTitle: "Allergens per dish",
        dishNote: "This list shows what these dishes usually contain in a traditional recipe. It is a guide, not a guarantee: stock cubes, spice mixes and your choice of meat or fish change it. If you have an allergy, always ask us about your dish before you order.",
        listTitle: "The 14 allergens",
        cta: "Ask about a dish on WhatsApp",
        message: "Hi Mama DD's! I have a food allergy. Can you tell me which allergens are in this dish: ",
    },
    {
        lang: "nl" as const,
        title: "Allergeneninformatie",
        intro: "Laat ons weten of je een allergie of intolerantie hebt voordat je bestelt. We controleren dan de ingrediënten van je gerecht, ook bouillonblokjes en drankjes, en sturen je het antwoord schriftelijk via WhatsApp.",
        kitchen: "Alle gerechten worden in één thuiskeuken bereid. We kunnen daarom niet beloven dat een gerecht helemaal vrij is van sporen van andere ingrediënten.",
        dishTitle: "Allergenen per gerecht",
        dishNote: "Deze lijst laat zien wat er meestal in deze gerechten zit volgens een traditioneel recept. Het is een hulpmiddel en geen garantie: bouillonblokjes, kruidenmixen en je keuze voor vlees of vis maken verschil. Heb je een allergie? Vraag ons dan altijd naar je gerecht voordat je bestelt.",
        listTitle: "De 14 allergenen",
        cta: "Vraag naar een gerecht via WhatsApp",
        message: "Hoi Mama DD's! Ik heb een voedselallergie. Welke allergenen zitten er in dit gerecht: ",
    },
];

export default async function AllergensPage() {
    const dishes = await prisma.menuItem.findMany({ where: { isAvailable: true }, select: { name: true }, orderBy: { name: "asc" } });
    return (
        <div className="max-w-3xl mx-auto px-6 pt-20 pb-12 space-y-16">
            {sections.map((s, i) => {
                const Heading = i === 0 ? "h1" : "h2";
                const SubHeading = i === 0 ? "h2" : "h3";
                return (
                    <section key={s.lang} lang={s.lang}>
                        <Heading className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "var(--font-heading)" }}>
                            {s.title}
                        </Heading>
                        <p className="leading-relaxed mb-4" style={{ color: "var(--color-text-light)" }}>{s.intro}</p>
                        <p className="leading-relaxed mb-8" style={{ color: "var(--color-text-light)" }}>{s.kitchen}</p>
                        <SubHeading className="text-xl font-bold mb-3" style={{ fontFamily: "var(--font-heading)" }}>{s.dishTitle}</SubHeading>
                        <p className="leading-relaxed mb-5" style={{ color: "var(--color-text-light)" }}>{s.dishNote}</p>
                        <dl className="mb-10 text-sm">
                            {dishes.map(({ name }) => {
                                const lines = allergenLines(dishSlug(name), s.lang);
                                return (
                                    <div key={name} className="grid sm:grid-cols-2 gap-x-8 gap-y-1 py-3 border-t" style={{ borderColor: "rgba(255,255,255,0.12)" }}>
                                        <dt className="font-semibold">{name}</dt>
                                        <dd style={{ color: "var(--color-text-light)" }}>
                                            {lines ? lines.map((line) => <span key={line} className="block">{line}</span>) : s.lang === "nl" ? "Vraag het ons" : "Please ask us"}
                                        </dd>
                                    </div>
                                );
                            })}
                        </dl>
                        <SubHeading className="text-xl font-bold mb-3" style={{ fontFamily: "var(--font-heading)" }}>{s.listTitle}</SubHeading>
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
