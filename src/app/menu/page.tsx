import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { prisma } from "@/lib/db";
import MenuContent from "@/components/MenuContent";

export const metadata: Metadata = pageMetadata(
    "/menu",
    "Menu & Prices: Fufu, Egusi, Jollof Rice | Mama DD's",
    "See every dish and price: jollof rice, egusi and ogbono soup, fufu, amala, asun and vegetarian plates. Cooked in Enschede, order on WhatsApp."
);

export const dynamic = "force-dynamic";

export default async function MenuPage() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let categories: any[] = [];
    try {
        categories = await prisma.category.findMany({
            orderBy: { order: "asc" },
            include: {
                menuItems: {
                    where: { isAvailable: true },
                    orderBy: { name: "asc" },
                },
            },
        });
    } catch {
        // Retry once on cold-start / connection drop
        try {
            categories = await prisma.category.findMany({
                orderBy: { order: "asc" },
                include: {
                    menuItems: {
                        where: { isAvailable: true },
                        orderBy: { name: "asc" },
                    },
                },
            });
        } catch {
            categories = [];
        }
    }

    // Serialize for client component (Prisma Decimal → number)
    const serialized = categories.map((cat) => ({
        id: cat.id,
        name: cat.name,
        order: cat.order,
        menuItems: cat.menuItems.map((item: any) => ({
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
