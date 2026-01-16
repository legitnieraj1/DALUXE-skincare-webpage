import { ProductCard } from "@/components/product-card";

interface Product {
    id: string;
    name: string;
    price: number;
    images: string;
}

export function BestSellersSection({ products }: { products: Product[] }) {
    return (
        <section id="best-sellers" className="py-20 container mx-auto px-4 md:px-6 relative">
            <div className="text-center mb-16 space-y-4">
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-white">
                    Best Sellers
                </h2>
                <p className="text-white/60">Our most loved products</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.length === 0 ? (
                    <div className="col-span-3 text-center text-white/40">No products available.</div>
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
        </section>
    );
}
