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
