"use client";

import { X, Heart, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { useCart } from "@/context/cart-context";

interface ProductQuickViewProps {
    isOpen: boolean;
    onClose: () => void;
    product: {
        title: string;
        price: number;
        image: string;
    };
}

export function ProductQuickView({ isOpen, onClose, product }: ProductQuickViewProps) {
    const [quantity, setQuantity] = useState(1);
    const { addToCart } = useCart();

    // Prevent background scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isOpen]);

    const handleAddToCart = () => {
        addToCart({
            id: product.title,
            title: product.title,
            price: product.price,
            image: product.image,
            desc: "New York Fit Me Matte+Poreless Liquid Foundation",
            rating: 5.0,
            reviews: 10,
            quantity: quantity
        });
        // Optional: Close modal or just give feedback (not requested, but good UX)
        // onClose(); 
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
            {/* Overlay */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className="relative bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-lg shadow-2xl z-10 flex flex-col">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-1 rounded-sm border border-red-500 text-red-500 hover:bg-red-50 transition-colors z-20"
                >
                    <X className="w-4 h-4" />
                </button>

                {/* Top Section - White Background */}
                <div className="flex flex-col md:flex-row p-8 gap-8">
                    {/* Left Column: Image & Thumbnails */}
                    <div className="w-full md:w-1/2 flex flex-col items-center">
                        {/* Main Image */}
                        <div className="relative w-full aspect-square bg-gray-50 rounded-lg overflow-hidden mb-4 shadow-sm border border-gray-100">
                            <Image
                                src={product.image}
                                alt={product.title}
                                fill
                                className="object-cover"
                                unoptimized
                            />
                        </div>

                        {/* Thumbnails Navigation */}
                        <div className="flex items-center gap-2 w-full justify-center">
                            <button className="p-1 text-gray-400 hover:text-gray-600">
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="w-16 h-16 bg-gray-100 rounded-md cursor-pointer hover:ring-2 hover:ring-gray-300 transition-all text-center flex items-center justify-center text-xs text-gray-400">
                                    {i === 1 ? "Side\nView" : i === 2 ? "Side\nView" : i === 3 ? "Side\nView" : "Side\nView"}
                                </div>
                            ))}
                            <button className="p-1 text-gray-400 hover:text-gray-600">
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    {/* Right Column: Details */}
                    <div className="w-full md:w-1/2 space-y-6 pt-4">
                        <div>
                            <h2 className="text-4xl font-serif text-black font-bold mb-2">
                                {product.title} <span className="text-green-600 text-lg font-sans font-medium">( Instock )</span>
                            </h2>
                            <p className="text-gray-500 text-xs leading-relaxed">
                                New York Fit Me Matte+Poreless Liquid Foundation Tube, 128 Warm Nude, 18 ml | sample text |
                            </p>
                        </div>

                        <div className="space-y-3 pt-2">
                            <Button
                                className="w-full bg-[#d97706] hover:bg-[#b45309] text-white text-lg font-medium py-6 rounded-sm shadow-md transition-colors"
                                onClick={handleAddToCart}
                            >
                                Add to cart
                            </Button>
                            <Button className="w-full bg-black text-white hover:bg-black/90 font-medium py-6 rounded-sm flex items-center justify-center gap-2 shadow-md transition-colors">
                                <Heart className="w-4 h-4" /> Wishlist
                            </Button>
                        </div>

                        <div className="flex items-center gap-4 pt-2">
                            <span className="text-black text-lg">Quantity</span>
                            <div className="flex items-center gap-2">
                                <button className="text-gray-400 hover:text-black" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                                    <ChevronLeft className="w-4 h-4" />
                                </button>
                                <div className="w-10 h-8 border border-gray-300 flex items-center justify-center text-black font-medium text-sm rounded-sm">
                                    {quantity}
                                </div>
                                <button className="text-gray-400 hover:text-black" onClick={() => setQuantity(quantity + 1)}>
                                    <ChevronRight className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Section - Light Grey Background */}
                <div className="bg-[#e5e7eb] px-8 py-8 mt-auto">
                    <h3 className="text-black font-bold text-xl mb-4 font-serif">About this item</h3>
                    <ul className="list-disc pl-5 space-y-2 text-gray-600 text-sm font-light">
                        <li>Deeply nourishes skin overnight to restore natural moisture balance</li>
                        <li>Lightweight, non-greasy formula that absorbs quickly</li>
                        <li>Helps improve skin texture, leaving it soft and smooth by morning</li>
                        <li>Supports skin repair and renewal while you sleep</li>
                        <li>Provides long-lasting hydration for a fresh, healthy glow</li>
                        <li>Suitable for daily night-time use on all skin types</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
