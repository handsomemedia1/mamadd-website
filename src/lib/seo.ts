import type { Metadata } from "next";
import { SITE_URL } from "./business";
import { EN_TO_NL, NL_TO_EN, isDutchPath } from "./routes";

/** Lets Google show large pictures, which Google Discover needs. */
export const INDEX: Metadata["robots"] = {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
};

const abs = (path: string) => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);

/** Canonical plus hreflang, only pointing at a translation that exists. */
export function pageAlternates(path: string): Metadata["alternates"] {
    const en = isDutchPath(path) ? NL_TO_EN[path] : path;
    const nl = isDutchPath(path) ? path : EN_TO_NL[path];
    return {
        canonical: abs(path),
        ...(en && nl ? { languages: { en: abs(en), nl: abs(nl), "x-default": abs(en) } } : {}),
    };
}

export function pageMetadata(path: string, title: string, description: string): Metadata {
    return {
        title,
        description,
        alternates: pageAlternates(path),
        openGraph: {
            type: "website",
            siteName: "Mama DD's African Kitchen",
            locale: isDutchPath(path) ? "nl_NL" : "en_NL",
            url: abs(path),
            title,
            description,
            images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Mama DD's African Kitchen, Enschede" }],
        },
        twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
    };
}
