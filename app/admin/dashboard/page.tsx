import { getDashboardStats } from "@/lib/analytics";
import { OverviewChart } from "@/components/admin/OverviewChart";
import { CreditCard, DollarSign, Package, Activity } from "lucide-react";
import Link from "next/link";
import { format } from "date-fns";

export default async function DashboardPage() {
    const stats = await getDashboardStats();

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-serif tracking-tight">Dashboard</h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div className="bg-[#1a1a1a] p-6 rounded-xl border border-[#333] hover:border-[#D4AF37]/30 transition-colors">
                    <div className="flex items-center justify-between space-y-0 pb-2">
                        <h3 className="tracking-tight text-sm font-medium text-[#888]">Total Revenue</h3>
                        <DollarSign className="h-4 w-4 text-[#D4AF37]" />
                    </div>
                    <div className="text-2xl font-bold">₹{stats.totalRevenue.toLocaleString()}</div>
                </div>
                <div className="bg-[#1a1a1a] p-6 rounded-xl border border-[#333] hover:border-[#D4AF37]/30 transition-colors">
                    <div className="flex items-center justify-between space-y-0 pb-2">
                        <h3 className="tracking-tight text-sm font-medium text-[#888]">Orders</h3>
                        <CreditCard className="h-4 w-4 text-[#D4AF37]" />
                    </div>
                    <div className="text-2xl font-bold">{stats.totalOrders}</div>
                </div>
                <div className="bg-[#1a1a1a] p-6 rounded-xl border border-[#333] hover:border-[#D4AF37]/30 transition-colors">
                    <div className="flex items-center justify-between space-y-0 pb-2">
                        <h3 className="tracking-tight text-sm font-medium text-[#888]">Products</h3>
                        <Package className="h-4 w-4 text-[#D4AF37]" />
                    </div>
                    <div className="text-2xl font-bold">{stats.totalProducts}</div>
                </div>
                <div className="bg-[#1a1a1a] p-6 rounded-xl border border-[#333] hover:border-[#D4AF37]/30 transition-colors">
                    <div className="flex items-center justify-between space-y-0 pb-2">
                        <h3 className="tracking-tight text-sm font-medium text-[#888]">Low Stock</h3>
                        <Activity className="h-4 w-4 text-red-400" />
                    </div>
                    <div className="text-2xl font-bold text-red-400">{stats.lowStockProducts}</div>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <div className="col-span-4 bg-[#1a1a1a] p-6 rounded-xl border border-[#333]">
                    <div className="mb-4">
                        <h3 className="text-lg font-medium">Overview</h3>
                    </div>
                    <OverviewChart data={stats.chartData} />
                </div>

                <div className="col-span-3 bg-[#1a1a1a] p-6 rounded-xl border border-[#333]">
                    <div className="mb-4">
                        <h3 className="text-lg font-medium">Recent Orders</h3>
                    </div>
                    <div className="space-y-4">
                        {stats.recentOrders.length === 0 ? (
                            <p className="text-sm text-[#666]">No orders yet.</p>
                        ) : (
                            stats.recentOrders.map((order) => (
                                <div key={order.id} className="flex items-center justify-between border-b border-[#333] pb-4 last:border-0 last:pb-0">
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium text-[#f5f5f5]">{order.customerName}</p>
                                        <p className="text-xs text-[#666]">{order.customerEmail}</p>
                                        <p className="text-xs text-[#444]">{format(order.createdAt, "MMM dd, yyyy")}</p>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-sm font-bold text-[#D4AF37]">₹{order.total.toLocaleString()}</div>
                                        <span className={`text-[10px] px-2 py-0.5 rounded-full ${order.status === 'Completed' ? 'bg-green-900/30 text-green-400' :
                                                order.status === 'Processing' ? 'bg-blue-900/30 text-blue-400' :
                                                    'bg-yellow-900/30 text-yellow-400'
                                            }`}>
                                            {order.status}
                                        </span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
