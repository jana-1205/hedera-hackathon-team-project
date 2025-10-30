import { HeroSection } from "@/components/hero-section"
import { ImpactVisualization } from "@/components/impact-visualization"
import { DonationCategories } from "@/components/donation-categories"
import { TokenSystem } from "@/components/token-system"
import { CommunityStats } from "@/components/community-stats"
import ImpactFlow from '../components/ImpactFlow';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <ImpactVisualization />
      <DonationCategories />
      <ImpactFlow />
      <TokenSystem />
      <CommunityStats />
    </main>
  )
}
