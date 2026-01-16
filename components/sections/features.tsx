import { FeatureCard } from "@/components/feature-card";
import { Microscope, ClipboardCheck, Leaf, Award } from "lucide-react";

export function FeaturesSection() {
    return (
        <section className="container mx-auto px-4 md:px-6 py-12 relative">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <FeatureCard
                    icon={Microscope}
                    title="Ayurvedic + Scientific"
                    description="Ancient wisdom meets modern science"
                />
                <FeatureCard
                    icon={ClipboardCheck}
                    title="Dermatologically Tested"
                    description="Safe for all skin types"
                />
                <FeatureCard
                    icon={Leaf}
                    title="Premium Ingredients"
                    description="Only the finest natural extracts"
                />
                <FeatureCard
                    icon={Award}
                    title="Quality Assured"
                    description="Global standard formulations"
                />
            </div>
        </section>
    );
}
