/** English pages that also exist in Dutch. Used for links, hreflang, the sitemap and the language switch. */
export const EN_TO_NL: Record<string, string> = {
    "/": "/nl",
    "/menu": "/nl/menu",
    "/about": "/nl/about",
    "/contact": "/nl/contact",
    "/blog": "/nl/blog",
    "/blog/nigerian-food-in-enschede-where-to-start": "/nl/blog/nigeriaans-eten-enschede",
    "/blog/nigerian-food-delivery-in-enschede-what-can-you-order": "/nl/blog/afrikaans-eten-bestellen-enschede",
    "/blog/where-to-get-jollof-rice-in-enschede": "/nl/blog/jollof-rijst-bestellen-enschede",
};

/** Pages without an English version. */
export const ONE_LANGUAGE_PAGES = ["/nl/blog/fufu-egusi-bestellen-enschede", "/de/fufu-essen"];

export const NL_TO_EN: Record<string, string> = Object.fromEntries(
    Object.entries(EN_TO_NL).map(([en, nl]) => [nl, en])
);

export function isDutchPath(pathname: string | null | undefined): boolean {
    return pathname === "/nl" || Boolean(pathname?.startsWith("/nl/"));
}

/** Returns the Dutch address for a link when the visitor reads Dutch and that page exists. */
export function localePath(href: string, language: "en" | "nl"): string {
    return language === "nl" ? EN_TO_NL[href] ?? href : href;
}
