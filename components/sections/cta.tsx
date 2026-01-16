import { Button } from "@/components/ui/button";

export function CTASection() {
    return (
        <section className="py-24 bg-gradient-to-b from-background to-black border-t border-white/5">
            <div className="container mx-auto px-4 md:px-6 text-center space-y-8">
                <h2 className="text-4xl md:text-6xl font-serif font-bold text-white">
                    Ready to Transform Your Skin?
                </h2>
                <p className="text-white/60">Join thousands of satisfied customers experiencing the DALUXE difference</p>
                <Button
                    size="lg"
                    className="bg-gold text-black hover:bg-gold-dark font-bold text-lg px-8 py-6 rounded-full shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:shadow-[0_0_40px_rgba(212,175,55,0.6)] transition-all duration-300"
                >
                    Explore Collection
                </Button>
            </div>
        </section>
    );
}
