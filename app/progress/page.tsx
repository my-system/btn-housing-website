import { PageHero } from "@/components/PageHero";
import { ProgressSection } from "@/components/ProgressSection";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export default function ProgressPage() {
  return (
    <>
      <PageHero title="Progress Pembangunan" text="Pantau tahapan pekerjaan kawasan dan unit dari lahan, pondasi, dinding, atap, hingga finishing." />
      <ProgressSection />
      <FinalCtaSection />
    </>
  );
}
