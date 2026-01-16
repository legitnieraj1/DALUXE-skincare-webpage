import { prisma } from "@/lib/db";

export async function getDashboardStats() {
    const [
        totalProducts,
        totalOrders,
        lowStockProducts,
        outOfStockProducts,
        recentOrders,
        salesData
    ] = await Promise.all([
        prisma.product.count(),
        prisma.order.count(),
        prisma.product.count({ where: { stock: { gt: 0, lte: 10 } } }),
        prisma.product.count({ where: { stock: 0 } }),
        prisma.order.findMany({
            take: 5,
            orderBy: { createdAt: "desc" },
            include: { items: true }
        }),
        prisma.order.groupBy({
            by: ['createdAt'], // SQLite limitation: groupBy support might be limited for dates.
            _sum: {
                total: true,
            },
            where: {
                status: { in: ["Processing", "Shipped", "Delivered"] },
            },
        })
    ]);

    // Calculate Total Revenue
    // Note: Prisma groupBy date formatting is tricky with SQLite.
    // We'll fetch all orders and aggregate manually for the chart if volume is low, 
    // or just use groupBy if SQLite supports it comfortably. 
    // For DALUXE Luxury (expected low volume, high value), manual aggregation is fine.

    const allPaidOrders = await prisma.order.findMany({
        where: { status: { in: ["Processing", "Shipped", "Delivered"] } },
        select: { total: true, createdAt: true }
    });

    const totalRevenue = allPaidOrders.reduce((sum, order) => sum + order.total, 0);

    // Chart Data: Last 7 days
    const last7Days = Array.from({ length: 7 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - i);
        return d.toISOString().split("T")[0]; // YYYY-MM-DD
    }).reverse();

    const chartData = last7Days.map(date => {
        const dayTotal = allPaidOrders
            .filter(o => o.createdAt.toISOString().startsWith(date))
            .reduce((sum, o) => sum + o.total, 0);
        return { date, sales: dayTotal };
    });

    return {
        totalProducts,
        totalOrders,
        lowStockProducts,
        outOfStockProducts,
        totalRevenue,
        recentOrders,
        chartData
    };
}
