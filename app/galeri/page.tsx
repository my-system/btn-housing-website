import type { Metadata } from "next";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { GallerySection } from "@/components/GallerySection";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Galeri",
  description: "Galeri foto Graha Asri Residence meliputi eksterior, interior, lingkungan, dan progress pembangunan."
};

export default function GaleriPage() {
  return (
    <>
      <PageHero title="Galeri Foto" text="Jelajahi foto eksterior, interior, lingkungan, dan progress pembangunan dalam tampilan yang bisa difilter." />
      <GallerySection filterable />
      <FinalCtaSection />
    </>
  );
}
