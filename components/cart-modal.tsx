"use client";

import { X, ChevronDown, ChevronRight, ChevronLeft, Star, ShoppingCart } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";

interface CartModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function CartModal({ isOpen, onClose }: CartModalProps) {
    const { items, totalItems, totalAmount, updateQuantity, removeFromCart } = useCart();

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

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
            {/* Overlay */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className="relative bg-[#e5e5e5] w-full max-w-lg max-h-[90vh] rounded-xl shadow-2xl z-10 flex flex-col pt-6 pb-8 px-6">

                {/* Header */}
                <div className="relative text-center mb-1">
                    <h2 className="text-3xl font-serif text-black tracking-wide">Cart</h2>
                    <button
                        onClick={onClose}
                        className="absolute top-1 right-0 p-0.5 rounded-sm border border-red-500 text-red-500 hover:bg-red-50 transition-colors"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>

                {/* Stats Row */}
                <div className="flex justify-between text-xs font-medium text-black mb-4 px-1">
                    <span>Total items in Cart : {totalItems}</span>
                    <span>Total Amount : {totalAmount}</span>
                </div>

                {/* Scrollable List */}
                <div className="flex-1 overflow-y-auto space-y-3 mb-4 pr-1 scrollbar-hide">
                    {items.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-gray-500 gap-2">
                            <ShoppingCart className="w-8 h-8 opacity-20" />
                            <span className="text-sm">Your cart is empty</span>
                        </div>
                    ) : (
                        items.map((item) => (
                            <div key={item.id} className="bg-white p-3 rounded-md flex gap-4 shadow-sm">
                                {/* Left: Image */}
                                <div className="relative w-20 h-20 flex-shrink-0 bg-gray-100 rounded-sm overflow-hidden">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        className="object-cover"
                                        unoptimized
                                    />
                                </div>

                                {/* Middle: Details */}
                                <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                                    <div>
                                        <h3 className="text-black font-bold text-sm leading-tight mb-1">{item.title}</h3>
                                        <p className="text-[10px] text-gray-500 leading-tight line-clamp-2">{item.desc || "Product description"}</p>
                                    </div>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="text-black font-bold text-sm">₹ {item.price}</span>
                                        <div className="flex items-center text-[10px] text-gray-500">
                                            <Star className="w-3 h-3 text-yellow-500 fill-yellow-500 mr-0.5" />
                                            {item.rating || 5.0} ({item.reviews || 10} Reviews)
                                        </div>
                                    </div>
                                </div>

                                {/* Right: Actions */}
                                <div className="flex flex-col justify-between items-end py-0.5">
                                    <span className="text-[10px] text-green-600 font-medium">In Stock</span>

                                    <div className="flex items-center border border-gray-300 rounded-sm h-7">
                                        <button
                                            className="px-2 text-gray-500 hover:text-black hover:bg-gray-50 h-full border-r border-gray-300 transition-colors"
                                            onClick={() => item.quantity > 1 ? updateQuantity(item.id, -1) : removeFromCart(item.id)}
                                        >
                                            -
                                        </button>
                                        <span className="px-3 text-xs text-black font-medium w-8 text-center">{item.quantity}</span>
                                        <button
                                            className="px-2 text-gray-500 hover:text-black hover:bg-gray-50 h-full border-l border-gray-300 transition-colors"
                                            onClick={() => updateQuantity(item.id, 1)}
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Bottom Actions */}
                <div className="flex flex-col items-center gap-4 mt-auto">
                    <ChevronDown className="w-6 h-6 text-gray-400" />
                    <Button
                        className="w-48 bg-[#1a1a1a] hover:bg-black text-white py-6 text-lg font-normal rounded-md shadow-lg transition-transform active:scale-95"
                        onClick={() => {
                            onClose();
                            window.location.href = "/checkout";
                        }}
                    >
                        Proceed
                    </Button>
                </div>

            </div>
        </div>
    );
}
