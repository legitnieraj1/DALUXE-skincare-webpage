import { FeatureCard } from "@/components/feature-card";
import { Crown, ShieldCheck, Droplet, Star } from "lucide-react";

export function WhyChooseSection() {
    return (
        <section className="py-24 container mx-auto px-4 md:px-6">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-white">Why Choose DALUXE</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <FeatureCard
                    icon={Crown}
                    title="Premium Quality"
                    description="We never compromise on the quality of our ingredients"
                />
                <FeatureCard
                    icon={ShieldCheck}
                    title="Natural & Safe"
                    description="Ayurvedic wisdom combined with modern research"
                />
                <FeatureCard
                    icon={Droplet}
                    title="Dermat Tested"
                    description="All products rigorously tested for safety and efficacy"
                />
                <FeatureCard
                    icon={Star}
                    title="Award Winning"
                    description="Recognized for excellence in premium skincare innovation"
                />
            </div>
        </section>
    );
}
