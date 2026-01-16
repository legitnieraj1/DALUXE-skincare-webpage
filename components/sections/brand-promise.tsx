export function BrandPromiseSection() {
    return (
        <section className="py-24 bg-white/5 relative overflow-hidden">
            <div className="absolute inset-0 opacity-5 pointer-events-none">
                {/* Subtle watermark image simulation */}
                <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gold via-transparent to-transparent opacity-20"></div>
            </div>
            <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-8">
                    Our Brand Promise
                    <span className="block mt-4 w-16 h-1 bg-gold mx-auto"></span>
                </h2>
                <p className="text-xl md:text-2xl text-white/90 font-medium max-w-4xl mx-auto leading-relaxed">
                    We promise to deliver skincare that honors your skin&apos;s natural intelligence while providing scientifically-proven results. Each formula is crafted with premium ingredients, tested for safety, and designed to make you feel truly special.
                </p>
            </div>
        </section>
    );
}
