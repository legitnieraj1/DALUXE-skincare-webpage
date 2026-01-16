import { prisma } from "@/lib/db";
import ProductList from "@/components/admin/ProductList";
import Link from "next/link";
import { Plus } from "lucide-react";

export const dynamic = "force-dynamic"; // Ensure real-time data

export default async function ProductsPage() {
    const products = await prisma.product.findMany({
        orderBy: { createdAt: "desc" },
    });

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-serif tracking-tight">Products</h2>
                <Link href="/admin/products/new">
                    <button className="bg-[#D4AF37] hover:bg-[#c5a028] text-[#121212] font-semibold px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
                        <Plus className="w-4 h-4" />
                        Add Product
                    </button>
                </Link>
            </div>

            <ProductList initialProducts={products} />
        </div>
    );
}
