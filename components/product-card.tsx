"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useState } from "react";
import { ProductQuickView } from "./product-quick-view";

interface ProductCardProps {
    id: string;
    image: string;
    title: string;
    price: number;
}

import { useCart } from "@/context/cart-context";

export function ProductCard({ id, image, title, price }: ProductCardProps) {
    const [showQuickView, setShowQuickView] = useState(false);
    const { addToCart } = useCart();

    const handleAddToCart = (e: React.MouseEvent) => {
        e.stopPropagation(); // Prevent opening modal
        addToCart({
            id,
            title,
            price,
            image,
            desc: "Luxury Product",
            rating: 5.0,
            reviews: 0
        });
    };

    return (
        <>
            <div
                className="group relative flex flex-col items-center bg-white p-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 w-full max-w-sm mx-auto cursor-pointer"
                onClick={() => setShowQuickView(true)}
            >
                {/* Image Container */}
                <div className="relative w-full aspect-square mb-4 overflow-hidden rounded-lg bg-gray-100">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        unoptimized
                    />
                </div>

                {/* Info */}
                <div className="w-full flex items-center justify-between mb-4 px-2">
                    <h3 className="font-serif font-medium text-black text-lg">{title}</h3>
                    <span className="font-bold text-black">₹{price}</span>
                </div>

                {/* CTA */}
                <Button
                    className="w-full bg-black text-white hover:bg-black/90 rounded-md transition-all duration-300 opacity-90 group-hover:opacity-100"
                    onClick={handleAddToCart}
                >
                    Add to cart
                </Button>
            </div>

            <ProductQuickView
                isOpen={showQuickView}
                onClose={() => setShowQuickView(false)}
                product={{
                    title,
                    price,
                    image
                }}
            />
        </>
    );
}
