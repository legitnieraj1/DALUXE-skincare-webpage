import { Hero } from "@/components/hero";
import { FeaturesSection } from "@/components/sections/features";
import { BestSellersSection } from "@/components/sections/best-sellers";
import { StatsSection } from "@/components/sections/stats";
import { StorySection } from "@/components/sections/story";
import { BrandPromiseSection } from "@/components/sections/brand-promise";
import { WhyChooseSection } from "@/components/sections/why-choose";
import { MissionSection } from "@/components/sections/mission";
import { CTASection } from "@/components/sections/cta";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function Home() {
  const featuredProducts = await prisma.product.findMany({
    where: { isFeatured: true },
    take: 3,
  });

  // Fallback to recent if no featured
  const displayProducts = featuredProducts.length > 0
    ? featuredProducts
    : await prisma.product.findMany({ take: 3, orderBy: { createdAt: "desc" } });

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <Hero />

      {/* Feature Cards */}
      <FeaturesSection />

      {/* Best Sellers */}
      <BestSellersSection products={displayProducts} />
    </main>
  );
}
