import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { prisma } from "@/lib/db";
import MenuContent from "@/components/MenuContent";
import { menuSchema } from "@/lib/menuSchema";

export const metadata: Metadata = pageMetadata(
    "/nl/menu",
    "Fufu en egusi bestellen in Enschede | Menu Mama DD's",
    "Bekijk alle gerechten en prijzen: fufu met egusi of ogbono, jollof rijst, amala, asun en vegetarisch. Bestel via WhatsApp in Enschede."
);

// Kept ready near the visitor and refreshed every hour, or at once after a change in the admin.
export const revalidate = 3600;

export default async function DutchMenuPage() {
    const load = () =>
        prisma.category.findMany({
            orderBy: { order: "asc" },
            include: { menuItems: { where: { isAvailable: true }, orderBy: { name: "asc" } } },
        });
    // The database can be asleep, so try twice. If that fails, visitors keep seeing the last good menu.
    const categories = await load().catch(load);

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
                dangerouslySetInnerHTML={{ __html: JSON.stringify(menuSchema(serialized, "/nl/menu", "nl")).replace(/</g, "\\u003c") }}
            />
            <MenuContent categories={serialized} />
        </>
    );
}
