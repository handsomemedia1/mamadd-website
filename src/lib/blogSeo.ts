export interface BlogImageMeta {
    file: string;
    placement: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
    url?: string;
}

export interface ExtendedBlogMeta {
    slug: string;
    author: string;
    coAuthor?: string;
    authorBio: string;
    plannedPublished: string;
    plannedUpdated: string;
    readingTime: string;
    ogTitle: string;
    ogDescription: string;
    ogImage: string;
    canonical: string;
    schemas: string[];
    orderDeadline?: string;
    publishCondition?: string;
    images: BlogImageMeta[];
}

const DEFAULT_AUTHOR_BIO =
    "Mama DD is the cook behind Mama DD's African Kitchen, a registered home kitchen (KVK 88468704) on Waalstraat in Enschede, cooking Nigerian dishes for customers across the city. She learned to cook in Nigeria, has 30 years of party cooking and catering experience, and has lived in the Netherlands for nearly five years.";

const PLACEHOLDER_PATTERNS: RegExp[] = [
    /\[CONFIRM\b/i,
    /\[MAMA DD TO\b/i,
    /\[ADD:/i,
    /\[OPTIONAL\b/i,
];

export const STUDENT_CLUSTER_META: Record<string, ExtendedBlogMeta> = {
    "african-food-enschede-international-students": {
        slug: "african-food-enschede-international-students",
        author: "Mama DD",
        authorBio:
            "Mama DD is the cook behind Mama DD's African Kitchen, a registered home kitchen (KVK 88468704) on Waalstraat in Enschede, cooking Nigerian dishes for customers across the city. She learned to cook in Nigeria, has 30 years of party cooking and catering experience, and has lived in the Netherlands for nearly five years.",
        plannedPublished: "2026-12-04",
        plannedUpdated: "2026-12-04",
        readingTime: "8 min",
        ogTitle: "A Taste of Home: African Food in Enschede for Students",
        ogDescription:
            "Missing food from home? Here is where international students in Enschede find real African meals, and how to make it work on a student budget.",
        ogImage:
            "https://res.cloudinary.com/qu7xmojs/image/upload/v1796389349/blog/student-cluster/african-food-enschede-students-hero.webp",
        canonical: "https://mamadd.com/blog/african-food-enschede-international-students",
        schemas: ["BlogPosting", "FAQPage", "BreadcrumbList"],
        images: [
            {
                file: "african-food-enschede-students-hero.jpg",
                placement: "Hero / top of article",
                alt: "Group of international students sharing jollof rice and soup with swallow around a table in a student flat",
                caption: "Food from home tastes better when you share it.",
                width: 1600,
                height: 900,
                url: "https://res.cloudinary.com/qu7xmojs/image/upload/v1796389349/blog/student-cluster/african-food-enschede-students-hero.webp",
            },
            {
                file: "african-food-enschede-students-delivery.jpg",
                placement: "Section: Option 1 - Order home-cooked Nigerian food",
                alt: "Home-cooked Nigerian meal in takeaway containers being handed over at a student housing door in the evening",
                caption: "Delivery within 10 km of Waalstraat, Tuesday to Thursday and Saturday evenings.",
                width: 1200,
                height: 900,
                url: "https://res.cloudinary.com/qu7xmojs/image/upload/v1796350076/blog/student-cluster/african-food-enschede-students-delivery.webp",
            },
            {
                file: "african-food-enschede-students-ingredients.jpg",
                placement: "Section: Option 2 - Cook it yourself",
                alt: "West African cooking ingredients on a kitchen counter: scotch bonnet peppers, tomatoes, onions, long-grain rice and palm oil",
                caption: "Cooking yourself? Some ingredients are easy to find in Enschede, others take some hunting.",
                width: 1200,
                height: 900,
                url: "https://res.cloudinary.com/qu7xmojs/image/upload/v1796350077/blog/student-cluster/african-food-enschede-students-ingredients.webp",
            },
        ],
    },
    "christmas-away-from-home-enschede-international-students": {
        slug: "christmas-away-from-home-enschede-international-students",
        author: "Mama DD",
        authorBio:
            "Mama DD is the cook behind Mama DD's African Kitchen, a registered home kitchen (KVK 88468704) on Waalstraat in Enschede, cooking Nigerian dishes for customers across the city. She learned to cook in Nigeria, has 30 years of party cooking and catering experience, and has lived in the Netherlands for nearly five years.",
        plannedPublished: "2026-12-04",
        plannedUpdated: "2026-12-04",
        readingTime: "7 min",
        ogTitle: "Spending Christmas in Enschede? A Guide for Students Far From Home",
        ogDescription:
            "Can't fly home this Christmas? How international students in Enschede can make the holidays feel like home, including a real Christmas jollof on 24 December.",
        ogImage:
            "https://res.cloudinary.com/qu7xmojs/image/upload/v1796350074/blog/student-cluster/christmas-away-from-home-enschede-hero.webp",
        canonical: "https://mamadd.com/blog/christmas-away-from-home-enschede-international-students",
        schemas: ["BlogPosting", "FAQPage", "BreadcrumbList"],
        orderDeadline: "Friday 18 December 2026",
        images: [
            {
                file: "christmas-away-from-home-enschede-hero.jpg",
                placement: "Hero / top of article",
                alt: "International students celebrating Christmas together in a student flat in Enschede with a small tree and a shared Nigerian meal",
                caption: "You don't have to spend Christmas alone, even far from home.",
                width: 1600,
                height: 900,
                url: "https://res.cloudinary.com/qu7xmojs/image/upload/v1796350074/blog/student-cluster/christmas-away-from-home-enschede-hero.webp",
            },
            {
                file: "christmas-away-from-home-enschede-video-call.jpg",
                placement: "Section: Call home at the right time",
                alt: "Student on a video call with family abroad on Christmas Eve, holding a plate of jollof rice up to the laptop camera",
                caption: "In winter, Enschede and Lagos are on the same clock.",
                width: 1200,
                height: 900,
                url: "https://res.cloudinary.com/qu7xmojs/image/upload/v1796389352/blog/student-cluster/christmas-away-from-home-enschede-video-call.webp",
            },
            {
                file: "christmas-away-from-home-enschede-christmas-table.jpg",
                placement: "Section: A Nigerian Christmas table, made in Enschede",
                alt: "Nigerian Christmas table with jollof rice, fried rice, chicken and fried plantain in serving dishes",
                caption: "Jollof rice, fried rice and chicken: the classic Nigerian Christmas table.",
                width: 1200,
                height: 900,
                url: "https://res.cloudinary.com/qu7xmojs/image/upload/v1796389351/blog/student-cluster/christmas-away-from-home-enschede-christmas-table.webp",
            },
        ],
    },
    "student-budget-food-enschede-cook-or-order": {
        slug: "student-budget-food-enschede-cook-or-order",
        author: "Mama DD",
        authorBio:
            "Mama DD is the cook behind Mama DD's African Kitchen, a registered home kitchen (KVK 88468704) on Waalstraat in Enschede, cooking Nigerian dishes for customers across the city. She learned to cook in Nigeria, has 30 years of party cooking and catering experience, and has lived in the Netherlands for nearly five years.",
        plannedPublished: "2026-12-04",
        plannedUpdated: "2026-12-04",
        readingTime: "7 min",
        ogTitle: "Cook or Order? The Honest Student Guide to Eating Well in Enschede",
        ogDescription:
            "When cooking your own jollof saves money, when ordering does, and the mix most students end up using.",
        ogImage:
            "https://res.cloudinary.com/qu7xmojs/image/upload/v1796418104/blog/student-cluster/student-budget-food-enschede-hero.webp",
        canonical: "https://mamadd.com/blog/student-budget-food-enschede-cook-or-order",
        schemas: ["BlogPosting", "FAQPage", "BreadcrumbList"],
        images: [
            {
                file: "student-budget-food-enschede-hero.jpg",
                placement: "Hero / top of article",
                alt: "Student in a small shared kitchen stirring a pot of tomato stew with a laptop open on the counter",
                caption: "Cooking yourself saves money, if you have the time.",
                width: 1600,
                height: 900,
                url: "https://res.cloudinary.com/qu7xmojs/image/upload/v1796418104/blog/student-cluster/student-budget-food-enschede-hero.webp",
            },
            {
                file: "student-budget-food-enschede-soup-and-swallow.jpg",
                placement: "Section: The mix most students end up using",
                alt: "Bowl of egusi soup next to freshly made eba on a plate in a student kitchen",
                caption: "Order the soup, make the swallow yourself: one of the cheapest ways to eat well.",
                width: 1200,
                height: 900,
                url: "https://res.cloudinary.com/qu7xmojs/image/upload/v1796418106/blog/student-cluster/student-budget-food-enschede-soup-and-swallow.webp",
            },
            {
                file: "student-budget-food-enschede-meal-prep.jpg",
                placement: "Section: Store and reheat safely",
                alt: "Portions of jollof rice and soup packed into labelled freezer containers",
                caption: "Portion it, label it, freeze it: one order can become several meals.",
                width: 1200,
                height: 900,
                url: "https://res.cloudinary.com/qu7xmojs/image/upload/v1796418108/blog/student-cluster/student-budget-food-enschede-meal-prep.webp",
            },
        ],
    },
    "student-house-group-order-nigerian-food-enschede": {
        slug: "student-house-group-order-nigerian-food-enschede",
        author: "Mama DD",
        authorBio:
            "Mama DD is the cook behind Mama DD's African Kitchen, a registered home kitchen (KVK 88468704) on Waalstraat in Enschede, cooking Nigerian dishes for customers across the city. She learned to cook in Nigeria, has 30 years of party cooking and catering experience, and has lived in the Netherlands for nearly five years.",
        plannedPublished: "2026-12-05",
        plannedUpdated: "2026-12-05",
        readingTime: "6 min",
        ogTitle: "Sharing a Pot: How to Order Nigerian Food for Your Student House",
        ogDescription:
            "Birthdays, end of exams, a housemate's goodbye: how much Nigerian food to order for your corridor, and how to split the bill.",
        ogImage:
            "https://res.cloudinary.com/qu7xmojs/image/upload/v1796503713/blog/student-cluster/student-house-group-order-hero.webp",
        canonical: "https://mamadd.com/blog/student-house-group-order-nigerian-food-enschede",
        schemas: ["BlogPosting", "FAQPage", "BreadcrumbList"],
        images: [
            {
                file: "student-house-group-order-hero.jpg",
                placement: "Hero / top of article",
                alt: "Students from different countries sharing a Nigerian meal around a long table in a student house corridor kitchen",
                caption: "The fastest way to turn housemates into friends: a shared pot.",
                width: 1600,
                height: 900,
                url: "https://res.cloudinary.com/qu7xmojs/image/upload/v1796503713/blog/student-cluster/student-house-group-order-hero.webp",
            },
            {
                file: "student-house-group-order-first-taste.jpg",
                placement: "Section: Feeding first-timers",
                alt: "Student trying fufu with soup for the first time while a friend shows how to eat it by hand",
                caption: "Someone at the table has never tried swallow. Show them how.",
                width: 1200,
                height: 900,
                url: "https://res.cloudinary.com/qu7xmojs/image/upload/v1796503715/blog/student-cluster/student-house-group-order-first-taste.webp",
            },
            {
                file: "student-house-group-order-splitting-bill.jpg",
                placement: "Section: Splitting the cost",
                alt: "Students around a table with food, one holding a phone to send a payment request to split the bill",
                caption: "One person orders, everyone pays their share.",
                width: 1200,
                height: 900,
                url: "https://res.cloudinary.com/qu7xmojs/image/upload/v1796503717/blog/student-cluster/student-house-group-order-splitting-bill.webp",
            },
        ],
    },
    "moving-to-enschede-from-nigeria-or-ghana": {
        slug: "moving-to-enschede-from-nigeria-or-ghana",
        author: "Mama DD",
        authorBio:
            "Mama DD is the cook behind Mama DD's African Kitchen, a registered home kitchen (KVK 88468704) on Waalstraat in Enschede, cooking Nigerian dishes for customers across the city. She learned to cook in Nigeria, has 30 years of party cooking and catering experience, and has lived in the Netherlands for nearly five years.",
        plannedPublished: "2026-12-08",
        plannedUpdated: "2026-12-08",
        readingTime: "9 min",
        ogTitle: "Moving to Enschede From Nigeria or Ghana? Read This First",
        ogDescription:
            "Weather, bikes, registration, community and food from home: the practical guide for African students starting in Enschede.",
        ogImage:
            "https://res.cloudinary.com/qu7xmojs/image/upload/v1796733953/blog/student-cluster/moving-to-enschede-hero.webp",
        canonical: "https://mamadd.com/blog/moving-to-enschede-from-nigeria-or-ghana",
        schemas: ["BlogPosting", "FAQPage", "BreadcrumbList"],
        images: [
            {
                file: "moving-to-enschede-hero.jpg",
                placement: "Hero / top of article",
                alt: "Young African student with a suitcase and winter coat arriving at a Dutch train station on a grey day",
                caption: "Day one in Enschede: cold, grey, and the start of something big.",
                width: 1600,
                height: 900,
                url: "https://res.cloudinary.com/qu7xmojs/image/upload/v1796733953/blog/student-cluster/moving-to-enschede-hero.webp",
            },
            {
                file: "moving-to-enschede-cycling.jpg",
                placement: "Section: 2. Learn to cycle (properly)",
                alt: "International student cycling along a red bike path in Enschede in light rain wearing a rain jacket",
                caption: "Your bike is your car now. Get good lights and a good lock.",
                width: 1200,
                height: 900,
                url: "https://res.cloudinary.com/qu7xmojs/image/upload/v1796733956/blog/student-cluster/moving-to-enschede-cycling.webp",
            },
            {
                file: "moving-to-enschede-community.jpg",
                placement: "Section: 6. Find your community early",
                alt: "African and international students talking and laughing at a community welcome event",
                caption: "Find your people in the first month. It makes everything easier.",
                width: 1200,
                height: 900,
                url: "https://res.cloudinary.com/qu7xmojs/image/upload/v1796733959/blog/student-cluster/moving-to-enschede-community.webp",
            },
        ],
    },
    "send-food-to-your-child-in-enschede": {
        slug: "send-food-to-your-child-in-enschede",
        author: "Mama DD",
        authorBio:
            "Mama DD is the cook behind Mama DD's African Kitchen, a registered home kitchen (KVK 88468704) on Waalstraat in Enschede, cooking Nigerian dishes for customers across the city. [MAMA DD TO ADD: years cooking, where she learned, how long she has lived in the Netherlands.]",
        plannedPublished: "2027-01-26",
        plannedUpdated: "2027-01-26",
        readingTime: "6 min",
        ogTitle: "Parents Abroad: Send a Home-Cooked Meal to Your Child in Enschede",
        ogDescription:
            "Your child is studying in Enschede and missing home. Here's how to send them a real Nigerian meal, from anywhere in the world.",
        ogImage:
            "https://res.cloudinary.com/qu7xmojs/image/upload/v1796771745/blog/student-cluster/send-food-to-child-enschede-hero.webp",
        canonical: "https://mamadd.com/blog/send-food-to-your-child-in-enschede",
        schemas: ["BlogPosting", "FAQPage", "HowTo", "BreadcrumbList"],
        publishCondition:
            "DO NOT PUBLISH until it is confirmed that customers can order for a different delivery address and pay from abroad. Fill in the [CONFIRM: payment] section first.",
        images: [
            {
                file: "send-food-to-child-enschede-hero.jpg",
                placement: "Hero / top of article",
                alt: "Smiling student opening the door to receive a surprise home-cooked meal delivery in the evening",
                caption: "A surprise from home, delivered to the door.",
                width: 1600,
                height: 900,
                url: "https://res.cloudinary.com/qu7xmojs/image/upload/v1796771745/blog/student-cluster/send-food-to-child-enschede-hero.webp",
            },
            {
                file: "send-food-to-child-enschede-parent-phone.jpg",
                placement: "Section: How it works",
                alt: "Parent at home abroad sending a message on a smartphone to arrange a meal for their child overseas",
                caption: "Order by message from wherever you are.",
                width: 1200,
                height: 900,
                url: "https://res.cloudinary.com/qu7xmojs/image/upload/v1796771748/blog/student-cluster/send-food-to-child-enschede-parent-phone.webp",
            },
            {
                file: "send-food-to-child-enschede-video-call.jpg",
                placement: "Section: Make it a moment",
                alt: "Student on a video call with their mother, showing the meal she sent from abroad",
                caption: "The best part: eating it together on a video call.",
                width: 1200,
                height: 900,
                url: "https://res.cloudinary.com/qu7xmojs/image/upload/v1796771750/blog/student-cluster/send-food-to-child-enschede-video-call.webp",
            },
        ],
    },
};

export function getExtendedBlogMeta(slug: string): ExtendedBlogMeta | null {
    return STUDENT_CLUSTER_META[slug] ?? null;
}

export function getDefaultAuthorBio(): string {
    return DEFAULT_AUTHOR_BIO;
}

export function findPublishingBlockers(input: {
    slug?: string;
    title?: string;
    excerpt?: string | null;
    content: string;
    metaTitle?: string | null;
    metaDescription?: string | null;
}): { canPublish: boolean; reasons: string[] } {
    const reasons: string[] = [];
    const ext = input.slug ? getExtendedBlogMeta(input.slug) : null;

    const fieldsToScan: Array<[string, string | null | undefined]> = [
        ["title", input.title],
        ["excerpt", input.excerpt],
        ["content", input.content],
        ["metaTitle", input.metaTitle],
        ["metaDescription", input.metaDescription],
        ["author_bio", ext?.authorBio],
        ["order_deadline", ext?.orderDeadline],
    ];

    for (const [field, value] of fieldsToScan) {
        if (!value) continue;
        for (const pattern of PLACEHOLDER_PATTERNS) {
            const match = value.match(pattern);
            if (match) {
                reasons.push(`Unresolved placeholder "${match[0]}..." in ${field}`);
            }
        }
    }

    if (ext?.publishCondition) {
        reasons.push(`Publish condition active: ${ext.publishCondition}`);
    }

    return {
        canPublish: reasons.length === 0,
        reasons: Array.from(new Set(reasons)),
    };
}

export function stripMarkdownFormatting(text: string): string {
    return text
        .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .replace(/\*\*([^*]+)\*\*/g, "$1")
        .replace(/\*([^*]+)\*/g, "$1")
        .replace(/`([^`]+)`/g, "$1")
        .trim();
}

export function extractFaqItems(content: string): Array<{ question: string; answer: string }> {
    const faqSectionMatch = content.match(
        /##\s+Frequently asked questions\s*\r?\n([\s\S]*?)(?=\r?\n##\s+|$)/i
    );
    if (!faqSectionMatch) return [];

    const section = faqSectionMatch[1].trim();
    const blocks = section.split(/\r?\n\r?\n+/);
    const items: Array<{ question: string; answer: string }> = [];

    for (let i = 0; i < blocks.length; i++) {
        const block = blocks[i].trim();
        if (!block) continue;

        // Pattern A: **Question?**\nAnswer paragraph in the same block
        const inlineMatch = block.match(/^\*\*(.+?)\*\*\s*\r?\n([\s\S]+)$/);
        if (inlineMatch) {
            items.push({
                question: stripMarkdownFormatting(inlineMatch[1]),
                answer: stripMarkdownFormatting(inlineMatch[2]),
            });
            continue;
        }

        // Pattern B: **Question?** followed by next paragraph block
        const standaloneMatch = block.match(/^\*\*(.+?)\*\*$/);
        if (standaloneMatch && i + 1 < blocks.length) {
            items.push({
                question: stripMarkdownFormatting(standaloneMatch[1]),
                answer: stripMarkdownFormatting(blocks[i + 1]),
            });
            i++;
        }
    }

    return items;
}

export function extractHowToSteps(content: string): Array<{ name: string; text: string }> {
    const sectionMatch = content.match(/##\s+How it works\s*\r?\n([\s\S]*?)(?=\r?\n##\s+|$)/i);
    if (!sectionMatch) return [];

    const lines = sectionMatch[1].split(/\r?\n/);
    const steps: Array<{ name: string; text: string }> = [];

    for (const rawLine of lines) {
        const line = rawLine.trim();
        const m = line.match(/^\d+\.\s+(.+)$/);
        if (!m) continue;
        const clean = stripMarkdownFormatting(m[1]);
        const boldTitle = m[1].match(/^\*\*([^*]+)\*\*/);
        steps.push({
            name: boldTitle ? stripMarkdownFormatting(boldTitle[1]).replace(/[.:]$/, "") : `Step ${steps.length + 1}`,
            text: clean,
        });
    }

    return steps;
}

export function toAbsoluteUrl(urlOrPath: string): string {
    if (/^https?:\/\//i.test(urlOrPath)) return urlOrPath;
    const normalized = urlOrPath.startsWith("/") ? urlOrPath : `/${urlOrPath}`;
    return `https://mamadd.com${normalized}`;
}

export function extractAllImageUrls(content: string, coverImage?: string | null): string[] {
    const urls: string[] = [];
    if (coverImage) urls.push(toAbsoluteUrl(coverImage));

    const regex = /!\[[^\]]*\]\(([^)]+)\)/g;
    let m: RegExpExecArray | null;
    while ((m = regex.exec(content)) !== null) {
        const abs = toAbsoluteUrl(m[1].trim());
        if (!urls.includes(abs)) urls.push(abs);
    }
    return urls;
}
