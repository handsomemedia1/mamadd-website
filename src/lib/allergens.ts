/** The 14 allergens that Dutch and EU food law requires sellers to declare. */
export const ALLERGENS = {
    gluten: { en: "Gluten (wheat, barley, rye, oats)", nl: "Gluten (tarwe, gerst, rogge, haver)" },
    crustaceans: { en: "Crustaceans (such as crayfish and shrimp)", nl: "Schaaldieren (zoals rivierkreeft en garnalen)" },
    egg: { en: "Egg", nl: "Ei" },
    fish: { en: "Fish", nl: "Vis" },
    peanuts: { en: "Peanuts", nl: "Pinda" },
    soy: { en: "Soy", nl: "Soja" },
    milk: { en: "Milk (including lactose)", nl: "Melk (inclusief lactose)" },
    nuts: { en: "Nuts", nl: "Noten" },
    celery: { en: "Celery", nl: "Selderij" },
    mustard: { en: "Mustard", nl: "Mosterd" },
    sesame: { en: "Sesame", nl: "Sesam" },
    sulphites: { en: "Sulphur dioxide and sulphites", nl: "Zwaveldioxide en sulfieten" },
    lupin: { en: "Lupin", nl: "Lupine" },
    molluscs: { en: "Molluscs (such as mussels)", nl: "Weekdieren (zoals mosselen)" },
} as const;

export type Allergen = keyof typeof ALLERGENS;

/**
 * Allergens per dish, keyed by the dish's address on the menu page (for example "egusi-soup").
 *
 * Only add a dish after Mama DD has checked every ingredient, including stock cubes and drinks.
 * An empty list means "checked, contains none of the 14". A dish that is missing here has not been checked,
 * and the site then tells the customer to ask. See content/legal/allergen-checklist.md.
 */
export const DISH_ALLERGENS: Record<string, Allergen[]> = {};

/** Stock cubes differ per brand. These four are the ones they most often contain. */
const STOCK: Allergen[] = ["gluten", "soy", "milk", "celery"];
const SOUP: Allergen[] = ["crustaceans", "fish"];

/**
 * What each dish usually contains, based on how it is normally cooked in Nigeria and Ghana, NOT on Mama DD's own recipe.
 * `usual` is part of the normal recipe; `possible` depends on the stock cube, spice mix, frying oil or protein.
 * A dish in DISH_ALLERGENS has been checked, and that answer replaces this one.
 */
export const USUAL_ALLERGENS: Record<string, { usual: Allergen[]; possible: Allergen[] }> = {
    "egusi-soup": { usual: SOUP, possible: STOCK },
    "ogbono-soup": { usual: SOUP, possible: STOCK },
    "fish-peppersoup": { usual: ["fish"], possible: ["crustaceans", ...STOCK] },
    "jollof-rice": { usual: [], possible: ["fish", "mustard", ...STOCK] },
    "fried-rice": { usual: [], possible: ["fish", "crustaceans", "mustard", ...STOCK] },
    "jollof-spaghetti": { usual: ["gluten"], possible: ["egg", "fish", "mustard", "soy", "milk", "celery"] },
    "amala-soup-beef-chicken-fish": { usual: SOUP, possible: STOCK },
    "banku-ghanaian-fufu-soup-beef-chicken-fish": { usual: SOUP, possible: STOCK },
    "eba-garri-fufu-soup-beef-chicken-fish": { usual: SOUP, possible: STOCK },
    "plantain-fufu": { usual: SOUP, possible: ["sulphites", ...STOCK] },
    "poundo-yam-fufu-soup-beef-chicken-fish": { usual: SOUP, possible: ["sulphites", ...STOCK] },
    "semolina-semo-soup-beef-chicken-fish": { usual: ["gluten", ...SOUP], possible: ["soy", "milk", "celery"] },
    "asun-peppered-meat": { usual: [], possible: STOCK },
    "boli-roasted-plantain": { usual: [], possible: ["peanuts", ...STOCK] },
    "fried-plantain": { usual: [], possible: ["gluten", "fish"] },
    "grilled-chicken": { usual: [], possible: ["mustard", ...STOCK] },
    "peppered-meat": { usual: [], possible: STOCK },
    "jollof-combo": { usual: [], possible: ["mustard", ...STOCK] },
    "plantain-asun-combo": { usual: [], possible: STOCK },
    "beans-sweet-corn": { usual: [], possible: ["crustaceans", ...STOCK] },
    "beans-yam-potatoes": { usual: [], possible: ["crustaceans", ...STOCK] },
    "jollof-beans-fried-plantain": { usual: [], possible: ["crustaceans", ...STOCK] },
    "rice-beans-fried-plantain": { usual: [], possible: ["crustaceans", ...STOCK] },
    "yam-fried-egg-sauce": { usual: ["egg"], possible: STOCK },
};

/** The allergen lines for one dish, or null when nothing is known about it. */
export function allergenLines(dish: string, language: "en" | "nl"): string[] | null {
    const nl = language === "nl";
    const names = (list: Allergen[]) => list.map((a) => ALLERGENS[a][language].replace(/ \(.*/, "").toLowerCase()).join(", ");
    const checked = DISH_ALLERGENS[dish];
    if (checked) {
        if (checked.length) return [`${nl ? "Bevat" : "Contains"}: ${names(checked)}`];
        return [nl ? "Bevat geen van de 14 wettelijke allergenen" : "Contains none of the 14 listed allergens"];
    }
    const typical = USUAL_ALLERGENS[dish];
    if (!typical) return null;
    return [
        ...(typical.usual.length ? [`${nl ? "Bevat meestal" : "Usually contains"}: ${names(typical.usual)}`] : []),
        `${nl ? "Kan ook bevatten" : typical.usual.length ? "May also contain" : "May contain"}: ${names(typical.possible)}`.replace("Kan ook", typical.usual.length ? "Kan ook" : "Kan"),
    ];
}
