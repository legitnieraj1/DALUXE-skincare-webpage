import { AnimatedStatistic } from "@/components/ui/animated-statistic";

export function StatsSection() {
    return (
        <section className="py-20 border-y border-white/5 bg-white/5 backdrop-blur-sm">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
                    <AnimatedStatistic value={100} suffix="%" label="Dermatologically Tested" />
                    <AnimatedStatistic value={5000} suffix="+" label="Happy Customers" />
                    <AnimatedStatistic value={50} suffix="+" label="Premium Products" />
                </div>
            </div>
        </section>
    );
}
