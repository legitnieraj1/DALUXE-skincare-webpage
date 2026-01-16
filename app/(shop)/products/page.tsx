import { prisma } from "@/lib/db";
import { ProductCard } from "@/components/product-card";

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
    const products = await prisma.product.findMany({
        orderBy: { createdAt: "desc" },
    });

    return (
        <main className="min-h-screen bg-background text-foreground pt-24 pb-16 px-4 md:px-6">
            <div className="container mx-auto">
                <div className="text-center mb-16 space-y-4">
                    <h1 className="text-4xl md:text-6xl font-serif font-bold text-white">
                        Shop Collection
                    </h1>
                    <p className="text-white/60 max-w-2xl mx-auto">
                        Explore our exclusive range of luxury skincare.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {products.length === 0 ? (
                        <div className="col-span-full text-center py-20 text-white/40">
                            Comparatively empty... Check back soon.
                        </div>
                    ) : (
                        products.map((product) => {
                            const parsedImages = (() => {
                                try { return JSON.parse(product.images) } catch { return [] }
                            })();
                            const image = Array.isArray(parsedImages) && parsedImages.length > 0 ? parsedImages[0] : '/placeholder.png';

                            return (
                                <ProductCard
                                    key={product.id}
                                    id={product.id}
                                    image={image}
                                    title={product.name}
                                    price={product.price}
                                />
                            );
                        })
                    )}
                </div>
            </div>
        </main>
    );
}
