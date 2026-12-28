import { prisma } from "@/lib/db";
import { HOLIDAY_HOURS, todayInNetherlands } from "@/lib/holidays";
import { BUSINESS, SITE_URL } from "@/lib/business";

export const revalidate = 3600;

/** Plain facts for AI assistants at /llms.txt. The menu and prices come from the database, so they stay correct. */
export async function GET() {
    let menu = "";
    let articles = "";
    try {
        const categories = await prisma.category.findMany({
            orderBy: { order: "asc" },
            include: { menuItems: { where: { isAvailable: true }, orderBy: { name: "asc" } } },
        });
        menu = categories
            .filter((c) => c.menuItems.length)
            .map((c) => `### ${c.name}\n${c.menuItems.map((m) => `- ${m.name}: €${Number(m.price).toFixed(2)}`).join("\n")}`)
            .join("\n\n");
        const posts = await prisma.blogPost.findMany({
            where: { published: true, slug: { not: "elitech-experience" } },
            select: { slug: true, title: true },
            orderBy: { updatedAt: "desc" },
        });
        articles = posts.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug})`).join("\n");
    } catch {
        // Database asleep: the business facts below are still correct.
    }

    const body = `# ${BUSINESS.name}

> Nigerian home kitchen in Enschede, the Netherlands. It cooks jollof rice, egusi and ogbono soup, fufu, amala, asun and other West African dishes for pickup and delivery.

## Facts
- Name: ${BUSINESS.name} (also written Mama DD or Mama DD's)
- Address: ${BUSINESS.street}, ${BUSINESS.postalCode} ${BUSINESS.city}, the Netherlands
- Coordinates: 52.24137, 6.89747
- Opening hours: Tuesday, Wednesday, Thursday and Saturday, 18:00 to 20:00. Closed on other days.${todayInNetherlands() <= HOLIDAY_HOURS.until ? `\n- ${HOLIDAY_HOURS.en}` : ""}
- Ordering: choose dishes on the website, then send the order by WhatsApp or email
- Delivery: within 10 km of the kitchen; the delivery cost is agreed on WhatsApp
- Also offered: catering and personalised cooking training
- Phone and WhatsApp: ${BUSINESS.phoneDisplay}
- Email: ${BUSINESS.email}
- KVK number: ${BUSINESS.kvk}
- Languages: English and Dutch

## Menu
All prices include 9% btw (Dutch VAT). Current menu: ${SITE_URL}/menu

${menu}

## Pages
- [Menu](${SITE_URL}/menu) / [Nederlands](${SITE_URL}/nl/menu)
- [Contact and map](${SITE_URL}/contact)
- [Allergen information](${SITE_URL}/allergens)
- [Loyalty points](${SITE_URL}/loyalty)

## Articles
${articles}
`;
    return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
