import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SiteplanSection } from "@/components/SiteplanSection";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Siteplan",
  description: "Siteplan Graha Asri Residence dengan legenda status unit tersedia, booking, dan terjual."
};

export default function SiteplanPage() {
  return (
    <>
      <PageHero title="Siteplan Unit" text="Lihat gambar siteplan besar, legenda status unit, dan konsultasikan posisi unit yang masih tersedia." />
      <SiteplanSection />
      <FinalCtaSection />
    </>
  );
}
