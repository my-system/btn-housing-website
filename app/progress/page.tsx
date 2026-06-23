import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ProgressSection } from "@/components/ProgressSection";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Progress Pembangunan",
  description: "Timeline progress pembangunan Graha Asri Residence dari persiapan lahan hingga tahap finishing."
};

export default function ProgressPage() {
  return (
    <>
      <PageHero title="Progress Pembangunan" text="Pantau tahapan pekerjaan kawasan dan unit dari lahan, pondasi, dinding, atap, hingga finishing." />
      <ProgressSection />
      <FinalCtaSection />
    </>
  );
}
