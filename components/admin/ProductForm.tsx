"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Upload, X, Save, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface ProductFormProps {
    initialData?: any;
}

export default function ProductForm({ initialData }: ProductFormProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [images, setImages] = useState<string[]>(
        initialData?.images ? JSON.parse(initialData.images) : []
    );
    const [uploading, setUploading] = useState(false);

    const [formData, setFormData] = useState({
        name: initialData?.name || "",
        description: initialData?.description || "",
        price: initialData?.price || "",
        discount: initialData?.discount || 0,
        stock: initialData?.stock || 0,
        category: initialData?.category || "",
        isFeatured: initialData?.isFeatured || false,
    });

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files?.length) return;
        setUploading(true);

        const formData = new FormData();
        formData.append("file", e.target.files[0]);

        try {
            const res = await fetch("/api/upload", {
                method: "POST",
                body: formData,
            });
            const data = await res.json();
            if (data.url) {
                setImages([...images, data.url]);
            }
        } catch (error) {
            console.error("Upload failed", error);
        } finally {
            setUploading(false);
        }
    };

    const removeImage = (index: number) => {
        setImages(images.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const url = initialData
                ? `/api/admin/products/${initialData.id}`
                : "/api/admin/products";

            const method = initialData ? "PUT" : "POST";

            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...formData,
                    images, // Pass array directly, backend stringifies it? No, API expects array and stringifies it according to my API implementation.
                    // Wait, in my API POST I did: images: JSON.stringify(body.images).
                    // So I send array here.
                    price: parseFloat(formData.price),
                    stock: parseInt(formData.stock),
                    discount: parseFloat(formData.discount),
                }),
            });

            if (!res.ok) throw new Error("Failed to save");

            router.push("/admin/products");
            router.refresh();
        } catch (error) {
            console.error(error);
            alert("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-8 max-w-4xl mx-auto">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link href="/admin/products" className="p-2 hover:bg-[#222] rounded-lg transition-colors">
                        <ArrowLeft className="w-5 h-5 text-[#888]" />
                    </Link>
                    <h1 className="text-2xl font-serif text-[#f5f5f5]">
                        {initialData ? "Edit Product" : "New Product"}
                    </h1>
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className="bg-[#D4AF37] hover:bg-[#c5a028] text-[#121212] font-semibold px-6 py-2 rounded-lg flex items-center gap-2 transition-colors disabled:opacity-50"
                >
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                    Save Product
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-[#1a1a1a] p-6 rounded-xl border border-[#333] space-y-4">
                        <div>
                            <label className="block text-xs font-medium text-[#666] uppercase mb-2">Product Name</label>
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full bg-[#111] border border-[#333] rounded-lg p-3 text-[#ddd] focus:border-[#D4AF37]/50 focus:outline-none"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-[#666] uppercase mb-2">Description</label>
                            <textarea
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                className="w-full bg-[#111] border border-[#333] rounded-lg p-3 text-[#ddd] h-32 focus:border-[#D4AF37]/50 focus:outline-none"
                                required
                            />
                        </div>
                    </div>

                    <div className="bg-[#1a1a1a] p-6 rounded-xl border border-[#333] space-y-4">
                        <h3 className="text-sm font-medium text-[#f5f5f5] mb-4">Pricing & Inventory</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-medium text-[#666] uppercase mb-2">Price (₹)</label>
                                <input
                                    type="number"
                                    value={formData.price}
                                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                    className="w-full bg-[#111] border border-[#333] rounded-lg p-3 text-[#ddd] focus:border-[#D4AF37]/50 focus:outline-none"
                                    required
                                    min="0"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-[#666] uppercase mb-2">Discount (%)</label>
                                <input
                                    type="number"
                                    value={formData.discount}
                                    onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                                    className="w-full bg-[#111] border border-[#333] rounded-lg p-3 text-[#ddd] focus:border-[#D4AF37]/50 focus:outline-none"
                                    min="0"
                                    max="100"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-[#666] uppercase mb-2">Stock</label>
                                <input
                                    type="number"
                                    value={formData.stock}
                                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                                    className="w-full bg-[#111] border border-[#333] rounded-lg p-3 text-[#ddd] focus:border-[#D4AF37]/50 focus:outline-none"
                                    required
                                    min="0"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-[#666] uppercase mb-2">Category</label>
                                <select
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    className="w-full bg-[#111] border border-[#333] rounded-lg p-3 text-[#ddd] focus:border-[#D4AF37]/50 focus:outline-none"
                                    required
                                >
                                    <option value="">Select Category</option>
                                    <option value="Clothing">Clothing</option>
                                    <option value="Accessories">Accessories</option>
                                    <option value="Footwear">Footwear</option>
                                    <option value="Collections">Collections</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-[#1a1a1a] p-6 rounded-xl border border-[#333]">
                        <h3 className="text-sm font-medium text-[#f5f5f5] mb-4">Media</h3>
                        <div className="grid grid-cols-2 gap-2 mb-4">
                            {images.map((img, idx) => (
                                <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border border-[#333] group">
                                    <Image src={img} alt="Product" fill className="object-cover" />
                                    <button
                                        type="button"
                                        onClick={() => removeImage(idx)}
                                        className="absolute top-1 right-1 bg-black/50 p-1 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500"
                                    >
                                        <X className="w-3 h-3" />
                                    </button>
                                    {idx === 0 && (
                                        <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-[10px] text-center text-white py-1">
                                            Main Image
                                        </div>
                                    )}
                                </div>
                            ))}
                            <label className="aspect-square rounded-lg border-2 border-dashed border-[#333] hover:border-[#D4AF37]/50 flex flex-col items-center justify-center cursor-pointer transition-colors">
                                {uploading ? (
                                    <Loader2 className="w-6 h-6 text-[#666] animate-spin" />
                                ) : (
                                    <>
                                        <Upload className="w-6 h-6 text-[#666] mb-2" />
                                        <span className="text-xs text-[#666]">Upload</span>
                                    </>
                                )}
                                <input type="file" className="hidden" accept="image/*" onChange={handleUpload} disabled={uploading} />
                            </label>
                        </div>
                        <p className="text-[10px] text-[#555]">First image will be used as the main cover.</p>
                    </div>

                    <div className="bg-[#1a1a1a] p-6 rounded-xl border border-[#333]">
                        <h3 className="text-sm font-medium text-[#f5f5f5] mb-4">Status</h3>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-[#888]">Featured Product</span>
                            <button
                                type="button"
                                onClick={() => setFormData({ ...formData, isFeatured: !formData.isFeatured })}
                                className={`w-12 h-6 rounded-full transition-colors relative ${formData.isFeatured ? 'bg-[#D4AF37]' : 'bg-[#333]'}`}
                            >
                                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${formData.isFeatured ? 'left-7' : 'left-1'}`} />
                            </button>
                        </div>
                        <p className="text-[10px] text-[#555] mt-2">Featued products appear on the homepage.</p>
                    </div>
                </div>
            </div>
        </form>
    );
}
