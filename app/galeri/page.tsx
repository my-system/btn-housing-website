import { GallerySection } from "@/components/GallerySection";
import { PageHero } from "@/components/PageHero";

export default function GaleriPage() {
  return (
    <>
      <PageHero title="Galeri Foto" text="Jelajahi foto eksterior, interior, lingkungan, dan progress pembangunan dalam tampilan yang bisa difilter." />
      <GallerySection filterable />
    </>
  );
}
