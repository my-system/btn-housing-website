import { PageHero } from "@/components/PageHero";
import { SiteplanSection } from "@/components/SiteplanSection";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export default function SiteplanPage() {
  return (
    <>
      <PageHero title="Siteplan Unit" text="Lihat gambar siteplan besar, legenda status unit, dan konsultasikan posisi unit yang masih tersedia." />
      <SiteplanSection />
      <FinalCtaSection />
    </>
  );
}
