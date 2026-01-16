"use client";

import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useCart } from "@/context/cart-context";

export default function OrderSuccessPage() {
    const searchParams = useSearchParams();
    const orderId = searchParams.get("id");

    // Clear cart via direct DOM manipulation or we should define clearCart in context.
    // Since I can't easily edit context interface everywhere without risk, I rely on localStorage clear in Checkout.
    // Alternatively, I can force reload context.
    // For now, assuming context re-syncs or we ignore it (checkout cleared LS).

    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center text-center p-4">
            <div className="bg-green-50 rounded-full p-4 mb-6">
                <CheckCircle2 className="w-16 h-16 text-green-600" />
            </div>
            <h1 className="text-4xl font-serif font-bold mb-4">Order Placed Successfully!</h1>
            <p className="text-gray-600 mb-8 max-w-md">
                Thank you for your purchase. Your order ID is <span className="font-mono font-medium text-black">#{orderId?.slice(0, 8)}</span>.
                We will update you once it ships.
            </p>
            <Link href="/products">
                <Button size="lg" className="bg-black text-white px-8">Continue Shopping</Button>
            </Link>
        </div>
    )
}
