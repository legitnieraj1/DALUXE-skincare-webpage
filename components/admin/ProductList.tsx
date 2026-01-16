"use client";

import Link from "next/link";
import { Edit, Trash2, Plus } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface Product {
    id: string;
    name: string;
    price: number;
    stock: number;
    category: string;
    images: string; // JSON string
}

export default function ProductList({ initialProducts }: { initialProducts: Product[] }) {
    const [products, setProducts] = useState(initialProducts);
    const router = useRouter();
    const [deletingId, setDeletingId] = useState<string | null>(null);

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure?")) return;
        setDeletingId(id);
        await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
        setProducts(products.filter((p) => p.id !== id));
        setDeletingId(null);
        router.refresh();
    };

    return (
        <div className="bg-[#1a1a1a] rounded-xl border border-[#333] overflow-hidden">
            <table className="w-full text-left">
                <thead className="bg-[#111] border-b border-[#222]">
                    <tr>
                        <th className="p-4 text-xs font-medium text-[#666] uppercase tracking-wider">Product</th>
                        <th className="p-4 text-xs font-medium text-[#666] uppercase tracking-wider">Category</th>
                        <th className="p-4 text-xs font-medium text-[#666] uppercase tracking-wider">Price</th>
                        <th className="p-4 text-xs font-medium text-[#666] uppercase tracking-wider">Stock</th>
                        <th className="p-4 text-xs font-medium text-[#666] uppercase tracking-wider text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-[#222]">
                    {products.map((product) => (
                        <tr key={product.id} className="group hover:bg-[#222] transition-colors">
                            <td className="p-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded bg-[#333] overflow-hidden">
                                        {/* Parse first image safely */}
                                        <img
                                            src={(() => {
                                                try {
                                                    const imgs = JSON.parse(product.images);
                                                    return Array.isArray(imgs) ? imgs[0] : '/placeholder.png';
                                                } catch { return '/placeholder.png'; }
                                            })()}
                                            alt={product.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-medium text-[#f5f5f5]">{product.name}</h3>
                                    </div>
                                </div>
                            </td>
                            <td className="p-4 text-sm text-[#888]">{product.category}</td>
                            <td className="p-4 text-sm font-medium text-[#D4AF37]">₹{product.price.toLocaleString()}</td>
                            <td className="p-4">
                                <span className={`text-xs px-2 py-1 rounded-full ${product.stock === 0 ? 'bg-red-900/30 text-red-400' :
                                        product.stock < 10 ? 'bg-yellow-900/30 text-yellow-400' :
                                            'bg-green-900/30 text-green-400'
                                    }`}>
                                    {product.stock} in stock
                                </span>
                            </td>
                            <td className="p-4 text-right">
                                <div className="flex items-center justify-end gap-2">
                                    <Link href={`/admin/products/${product.id}`}>
                                        <button className="p-2 text-[#666] hover:text-[#f5f5f5] hover:bg-[#333] rounded-lg transition-colors">
                                            <Edit className="w-4 h-4" />
                                        </button>
                                    </Link>
                                    <button
                                        onClick={() => handleDelete(product.id)}
                                        disabled={deletingId === product.id}
                                        className="p-2 text-[#666] hover:text-red-400 hover:bg-red-900/10 rounded-lg transition-colors disabled:opacity-50"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                    {products.length === 0 && (
                        <tr>
                            <td colSpan={5} className="p-8 text-center text-[#666]">
                                No products found. Add one to get started.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
