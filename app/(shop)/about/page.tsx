import { StatsSection } from "@/components/sections/stats";
import { StorySection } from "@/components/sections/story";
import { BrandPromiseSection } from "@/components/sections/brand-promise";
import { WhyChooseSection } from "@/components/sections/why-choose";
import { MissionSection } from "@/components/sections/mission";

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-background text-foreground pt-20">
            <StatsSection />
            <StorySection />
            <BrandPromiseSection />
            <WhyChooseSection />
            <MissionSection />
        </main>
    );
}
