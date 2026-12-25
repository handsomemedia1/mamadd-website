import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { prisma } from "@/lib/db";
import MenuContent from "@/components/MenuContent";

export const metadata: Metadata = pageMetadata(
    "/nl/menu",
    "Fufu en egusi bestellen in Enschede | Menu Mama DD's",
    "Bekijk alle gerechten en prijzen: fufu met egusi of ogbono, jollof rijst, amala, asun en vegetarisch. Bestel via WhatsApp in Enschede."
);

export const dynamic = "force-dynamic";

export default async function DutchMenuPage() {
    const load = () =>
        prisma.category.findMany({
            orderBy: { order: "asc" },
            include: { menuItems: { where: { isAvailable: true }, orderBy: { name: "asc" } } },
        });
    // The database can be asleep, so try a second time before showing an empty menu.
    const categories = await load().catch(load).catch(() => []);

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

    return <MenuContent categories={serialized} />;
}
