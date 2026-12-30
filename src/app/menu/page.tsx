import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { prisma } from "@/lib/db";
import MenuContent from "@/components/MenuContent";
import { menuSchema } from "@/lib/menuSchema";

export const metadata: Metadata = pageMetadata(
    "/menu",
    "Menu & Prices: Fufu, Egusi, Jollof Rice | Mama DD's",
    "See every dish and price: jollof rice, egusi and ogbono soup, fufu, amala, asun and vegetarian plates. Cooked in Enschede, order on WhatsApp."
);

// Kept ready near the visitor and refreshed every hour, or at once after a change in the admin.
export const revalidate = 3600;

export default async function MenuPage() {
    const load = () =>
        prisma.category.findMany({
            orderBy: { order: "asc" },
            include: { menuItems: { where: { isAvailable: true }, orderBy: { name: "asc" } } },
        });
    // The database can be asleep, so try twice. If that fails, visitors keep seeing the last good menu.
    const categories = await load().catch(load);

    // Serialize for client component (Prisma Decimal → number)
    const serialized = categories.map((cat) => ({
        id: cat.id,
        name: cat.name,
        order: cat.order,
        menuItems: cat.menuItems.map((item) => ({
            id: item.id,
            name: item.name,
            description: item.description,
            price: Number(item.price),
            imageUrl: item.imageUrl,
            isFeatured: item.isFeatured,
            isAvailable: item.isAvailable,
        })),
    }));

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(menuSchema(serialized, "/menu", "en")).replace(/</g, "\\u003c") }}
            />
            <MenuContent categories={serialized} />
        </>
    );
}
