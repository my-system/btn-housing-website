import { BenefitsSection } from "@/components/BenefitsSection";
import { DeveloperSection } from "@/components/DeveloperSection";
import { FaqSection } from "@/components/FaqSection";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { GallerySection } from "@/components/GallerySection";
import { HeroSection } from "@/components/HeroSection";
import { HouseTypesSection } from "@/components/HouseTypesSection";
import { KprSimulationSection } from "@/components/KprSimulationSection";
import { LocationSection } from "@/components/LocationSection";
import { OverviewSection } from "@/components/OverviewSection";
import { PromoUrgencySection } from "@/components/PromoUrgencySection";
import { ProgressSection } from "@/components/ProgressSection";
import { PurchaseFlowSection } from "@/components/PurchaseFlowSection";
import { QuickAnchorNav } from "@/components/QuickAnchorNav";
import { SiteplanSection } from "@/components/SiteplanSection";
import { StatsSection } from "@/components/StatsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { TrustSection } from "@/components/TrustSection";
import { UnitAvailabilitySection } from "@/components/UnitAvailabilitySection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <QuickAnchorNav />
      <OverviewSection />
      <PromoUrgencySection />
      <BenefitsSection />
      <HouseTypesSection />
      <UnitAvailabilitySection />
      <KprSimulationSection />
      <PurchaseFlowSection />
      <TrustSection />
      <SiteplanSection />
      <LocationSection />
      <GallerySection />
      <ProgressSection />
      <DeveloperSection />
      <TestimonialsSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
