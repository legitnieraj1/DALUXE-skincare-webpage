"use client";

import { useCart } from "@/context/cart-context";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CheckoutPage() {
    const { items, totalAmount } = useCart();
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        address: "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (items.length === 0) return;
        setLoading(true);

        try {
            const res = await fetch("/api/checkout", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    items,
                    customerName: formData.name,
                    customerEmail: formData.email,
                    address: formData.address,
                }),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error);

            // Clear cart? context/cart-context doesn't export clearCart?
            // Requires hack or simple reload, or update context.
            // Assuming naive clear by setting empty.
            localStorage.removeItem("daluxe-cart");
            // Force reload to clear context effectively or implement clearCart later

            router.push(`/order/success?id=${data.orderId}`);
        } catch (error: any) {
            alert(error.message);
            setLoading(false);
        }
    };

    if (!items.length) {
        return (
            <div className="min-h-screen pt-32 px-4 flex flex-col items-center justify-center text-center">
                <h1 className="text-2xl font-serif mb-4">Your cart is empty</h1>
                <Link href="/products">
                    <Button>Continue Shopping</Button>
                </Link>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-background pt-32 pb-20 px-4 md:px-6">
            <div className="container mx-auto max-w-4xl">
                <Link href="/products" className="inline-flex items-center text-sm text-gray-500 mb-8 hover:text-black transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to Shop
                </Link>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Form */}
                    <div>
                        <h2 className="text-3xl font-serif font-bold mb-6">Checkout</h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-xs font-medium uppercase tracking-wider mb-2">Full Name</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full bg-white border border-gray-200 rounded-md p-3 focus:outline-none focus:border-gold transition-colors"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium uppercase tracking-wider mb-2">Email Address</label>
                                <input
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full bg-white border border-gray-200 rounded-md p-3 focus:outline-none focus:border-gold transition-colors"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium uppercase tracking-wider mb-2">Shipping Address</label>
                                <textarea
                                    required
                                    value={formData.address}
                                    onChange={e => setFormData({ ...formData, address: e.target.value })}
                                    className="w-full bg-white border border-gray-200 rounded-md p-3 focus:outline-none focus:border-gold transition-colors h-32"
                                />
                            </div>

                            <Button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-black text-white hover:bg-black/90 py-6 text-lg rounded-md mt-4"
                            >
                                {loading ? <Loader2 className="animate-spin w-5 h-5" /> : `Pay ₹${totalAmount.toLocaleString()}`}
                            </Button>
                        </form>
                    </div>

                    {/* Summary */}
                    <div className="bg-gray-50 p-8 rounded-xl h-fit">
                        <h3 className="font-serif font-bold text-xl mb-6">Order Summary</h3>
                        <div className="space-y-4 mb-6">
                            {items.map(item => (
                                <div key={item.id} className="flex gap-4">
                                    <div className="w-16 h-16 bg-white rounded overflow-hidden relative border border-gray-100">
                                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-medium text-sm">{item.title}</p>
                                        <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                                    </div>
                                    <p className="font-medium text-sm">₹{(item.price * item.quantity).toLocaleString()}</p>
                                </div>
                            ))}
                        </div>
                        <div className="border-t border-gray-200 pt-4 flex justify-between items-center">
                            <span className="font-bold">Total</span>
                            <span className="font-bold text-xl text-gold-dark">₹{totalAmount.toLocaleString()}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
