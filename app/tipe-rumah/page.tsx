import Image from "next/image";
import type { Metadata } from "next";
import { HouseTypeCard } from "@/components/HouseTypeCard";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/Container";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { houseTypes } from "@/lib/data";

export const metadata: Metadata = {
  title: "Tipe Rumah",
  description: "Detail Type 36/72 dan Type 45/90 Graha Asri Residence lengkap dengan spesifikasi, foto, harga estimasi, dan CTA WhatsApp."
};

export default function TipeRumahPage() {
  return (
    <>
      <PageHero title="Detail Tipe Rumah" text="Bandingkan Type 36/72 dan Type 45/90 lengkap dengan foto, spesifikasi, dan estimasi harga awal." />
      <section className="section-pad bg-light">
        <Container className="grid gap-8 lg:grid-cols-2">
          {houseTypes.map((house) => (
            <div id={house.slug} key={house.slug} className="scroll-mt-28 space-y-5">
              <HouseTypeCard house={house} />
              <Image src={house.angle} alt={`${house.name} tampak sudut`} width={760} height={480} className="h-72 w-full rounded-2xl object-cover shadow-soft" />
            </div>
          ))}
        </Container>
      </section>
      <FinalCtaSection />
    </>
  );
}
