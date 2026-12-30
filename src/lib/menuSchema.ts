import { SITE_URL } from "./business";
import { dishSlug } from "./dishSlug";

type Category = { name: string; menuItems: { name: string; description: string | null; price: number }[] };

/** The menu as search engines and AI assistants read it: same dishes and prices as on the page. */
export function menuSchema(categories: Category[], path: string, inLanguage: string) {
    return {
        "@context": "https://schema.org",
        "@type": "Menu",
        "@id": `${SITE_URL}${path}#menu`,
        name: "Mama DD's African Kitchen",
        url: `${SITE_URL}${path}`,
        inLanguage,
        hasMenuSection: categories
            .filter((category) => category.menuItems.length > 0)
            .map((category) => ({
                "@type": "MenuSection",
                name: category.name,
                hasMenuItem: category.menuItems.map((item) => ({
                    "@type": "MenuItem",
                    name: item.name,
                    ...(item.description ? { description: item.description.replace(/\*\*/g, "") } : {}),
                    url: `${SITE_URL}${path}#${dishSlug(item.name)}`,
                    offers: { "@type": "Offer", price: item.price.toFixed(2), priceCurrency: "EUR" },
                })),
            })),
    };
}
