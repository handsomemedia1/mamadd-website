import { prisma } from "@/lib/db";

/** Published cooking days for one week. Without a date it returns the current week (Monday first). */
export async function getWeek(weekStartDate?: string | null) {
    let weekStart: Date;
    if (weekStartDate) {
        weekStart = new Date(weekStartDate + "T00:00:00Z");
    } else {
        const now = new Date();
        const day = now.getUTCDay(); // 0 = Sunday
        weekStart = new Date(now);
        weekStart.setUTCDate(now.getUTCDate() + (day === 0 ? -6 : 1 - day));
        weekStart.setUTCHours(0, 0, 0, 0);
    }
    const weekEnd = new Date(weekStart);
    weekEnd.setUTCDate(weekEnd.getUTCDate() + 7);

    const days = await prisma.foodTimetable.findMany({
        where: { date: { gte: weekStart, lt: weekEnd }, isPublished: true },
        include: {
            items: {
                include: {
                    menuItem: { select: { id: true, name: true, description: true, price: true, imageUrl: true } },
                },
            },
        },
        orderBy: { date: "asc" },
    });

    return {
        weekStart: weekStart.toISOString(),
        weekEnd: weekEnd.toISOString(),
        days: days.map((day) => ({
            id: day.id,
            date: day.date.toISOString(),
            dayOfWeek: day.dayOfWeek,
            note: day.note,
            items: day.items.map((item) => ({
                id: item.id,
                specialPrice: item.specialPrice ? Number(item.specialPrice) : null,
                note: item.note,
                menuItem: { ...item.menuItem, price: Number(item.menuItem.price) },
            })),
        })),
    };
}
