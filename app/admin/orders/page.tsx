import { prisma } from "@/lib/db";
import Link from "next/link";
import { format } from "date-fns";
import { Eye } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function OrdersPage() {
    const orders = await prisma.order.findMany({
        orderBy: { createdAt: "desc" },
        include: { items: true },
    });

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-serif tracking-tight">Orders</h2>

            <div className="bg-[#1a1a1a] rounded-xl border border-[#333] overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-[#111] border-b border-[#222]">
                        <tr>
                            <th className="p-4 text-xs font-medium text-[#666] uppercase tracking-wider">Order ID</th>
                            <th className="p-4 text-xs font-medium text-[#666] uppercase tracking-wider">Customer</th>
                            <th className="p-4 text-xs font-medium text-[#666] uppercase tracking-wider">Date</th>
                            <th className="p-4 text-xs font-medium text-[#666] uppercase tracking-wider">Total</th>
                            <th className="p-4 text-xs font-medium text-[#666] uppercase tracking-wider">Status</th>
                            <th className="p-4 text-xs font-medium text-[#666] uppercase tracking-wider text-right">View</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#222]">
                        {orders.map((order) => (
                            <tr key={order.id} className="group hover:bg-[#222] transition-colors">
                                <td className="p-4 text-sm font-mono text-[#888]">{order.id.slice(0, 8)}...</td>
                                <td className="p-4 text-sm text-[#f5f5f5]">
                                    <div>{order.customerName}</div>
                                    <div className="text-xs text-[#666]">{order.customerEmail}</div>
                                </td>
                                <td className="p-4 text-sm text-[#888]">{format(order.createdAt, "MMM dd, yyyy")}</td>
                                <td className="p-4 text-sm font-medium text-[#D4AF37]">₹{order.total.toLocaleString()}</td>
                                <td className="p-4">
                                    <span className={`text-xs px-2 py-1 rounded-full ${order.status === 'Delivered' ? 'bg-green-900/30 text-green-400' :
                                            order.status === 'Processing' ? 'bg-blue-900/30 text-blue-400' :
                                                order.status === 'Cancelled' ? 'bg-red-900/30 text-red-400' :
                                                    'bg-yellow-900/30 text-yellow-400'
                                        }`}>
                                        {order.status}
                                    </span>
                                </td>
                                <td className="p-4 text-right">
                                    <Link href={`/admin/orders/${order.id}`}>
                                        <button className="p-2 text-[#666] hover:text-[#f5f5f5] hover:bg-[#333] rounded-lg transition-colors">
                                            <Eye className="w-4 h-4" />
                                        </button>
                                    </Link>
                                </td>
                            </tr>
                        ))}
                        {orders.length === 0 && (
                            <tr>
                                <td colSpan={6} className="p-8 text-center text-[#666]">
                                    No orders found yet.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
