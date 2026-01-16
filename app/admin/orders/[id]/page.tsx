import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import OrderStatusDropdown from "@/components/admin/OrderStatusDropdown";
import Link from "next/link";
import { ArrowLeft, MapPin, Mail, User } from "lucide-react";
import { format } from "date-fns";

export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const order = await prisma.order.findUnique({
        where: { id },
        include: { items: { include: { product: true } } },
    });

    if (!order) notFound();

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link href="/admin/orders" className="p-2 hover:bg-[#222] rounded-lg transition-colors">
                        <ArrowLeft className="w-5 h-5 text-[#888]" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-serif text-[#f5f5f5]">Order #{order.id.slice(0, 8)}</h1>
                        <p className="text-sm text-[#666]">{format(order.createdAt, "PPP p")}</p>
                    </div>
                </div>
                <OrderStatusDropdown orderId={order.id} currentStatus={order.status} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-6">
                    <div className="bg-[#1a1a1a] rounded-xl border border-[#333] overflow-hidden">
                        <div className="p-4 border-b border-[#333] bg-[#111]">
                            <h3 className="text-sm font-medium text-[#f5f5f5] uppercase tracking-wider">Order Items</h3>
                        </div>
                        <table className="w-full text-left">
                            <tbody className="divide-y divide-[#222]">
                                {order.items.map((item) => (
                                    <tr key={item.id}>
                                        <td className="p-4">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-[#222] rounded overflow-hidden">
                                                    {/* Thumbnail would act here if we stored it in OrderItem, but we rely on product relation. 
                                  If product is deleted, this might break if relation cascade deletes or sets null. 
                                  In real app, we should snapshot product data in OrderItem. */}
                                                    <img
                                                        src={(() => {
                                                            try { return JSON.parse(item.product.images)[0] } catch { return "/placeholder.png" }
                                                        })()}
                                                        alt={item.product.name}
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                                <div>
                                                    <p className="text-sm text-[#f5f5f5]">{item.product.name}</p>
                                                    <p className="text-xs text-[#666]">Qty: {item.quantity}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4 text-right text-sm font-medium text-[#D4AF37]">
                                            ₹{item.price.toLocaleString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                            <tfoot className="bg-[#111] border-t border-[#222]">
                                <tr>
                                    <td className="p-4 text-right text-sm text-[#888]">Total Amount</td>
                                    <td className="p-4 text-right text-lg font-bold text-[#D4AF37]">
                                        ₹{order.total.toLocaleString()}
                                    </td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-[#1a1a1a] p-6 rounded-xl border border-[#333] space-y-4">
                        <h3 className="text-sm font-medium text-[#f5f5f5] uppercase tracking-wider mb-4 border-b border-[#333] pb-2">Customer</h3>
                        <div className="flex items-center gap-3">
                            <User className="w-4 h-4 text-[#666]" />
                            <div>
                                <p className="text-sm text-[#f5f5f5]">{order.customerName}</p>
                                <p className="text-xs text-[#666]">Customer</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Mail className="w-4 h-4 text-[#666]" />
                            <div className="overflow-hidden">
                                <p className="text-sm text-[#f5f5f5] truncate">{order.customerEmail}</p>
                                <p className="text-xs text-[#666]">Email</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <MapPin className="w-4 h-4 text-[#666] mt-1" />
                            <div>
                                <p className="text-sm text-[#f5f5f5]">{order.address}</p>
                                <p className="text-xs text-[#666]">Shipping Address</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
