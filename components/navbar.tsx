"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { useState } from "react";
import { CartModal } from "@/components/cart-modal";

import { useCart } from "@/context/cart-context";

export function Navbar() {
    const [isCartOpen, setIsCartOpen] = useState(false);
    const { totalItems } = useCart();

    return (
        <>
            <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12">
                {/* Logo */}
                <div className="flex-shrink-0">
                    <Logo />
                </div>

                {/* Center Pill Navigation */}
                <nav className="hidden md:flex items-center gap-8 px-8 py-3 rounded-full bg-white/5 backdrop-blur-md border border-white/10 shadow-lg shadow-black/20">
                    <Link
                        href="/"
                        className="text-sm font-medium text-white/80 hover:text-gold transition-colors duration-300"
                    >
                        Home
                    </Link>
                    <Link
                        href="/products"
                        className="text-sm font-medium text-white/80 hover:text-gold transition-colors duration-300"
                    >
                        Products
                    </Link>
                    <Link
                        href="/about"
                        className="text-sm font-medium text-white/80 hover:text-gold transition-colors duration-300"
                    >
                        About
                    </Link>
                    <Link
                        href="/contact"
                        className="text-sm font-medium text-white/80 hover:text-gold transition-colors duration-300"
                    >
                        Contact
                    </Link>
                </nav>

                {/* Right Actions */}
                <div className="flex items-center gap-4">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="text-white hover:text-gold hover:bg-transparent relative"
                        onClick={() => setIsCartOpen(true)}
                    >
                        <ShoppingCart className="w-5 h-5" />
                        {totalItems > 0 && (
                            <span className="absolute -top-1 -right-1 bg-gold text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                                {totalItems}
                            </span>
                        )}
                        <span className="sr-only">Cart</span>
                    </Button>
                </div>
            </header>

            <CartModal
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
            />
        </>
    );
}
