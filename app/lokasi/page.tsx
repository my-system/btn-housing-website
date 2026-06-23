import Image from "next/image";
import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { LocationSection } from "@/components/LocationSection";
import { PageHero } from "@/components/PageHero";
import { nearbyPlaces } from "@/lib/data";

export const metadata: Metadata = {
  title: "Lokasi",
  description: "Detail lokasi Graha Asri Residence, peta, akses jalan, fasilitas sekitar, dan QR Google Maps."
};

export default function LokasiPage() {
  return (
    <>
      <PageHero title="Lokasi Strategis" text="Detail akses kawasan, fasilitas sekitar, peta lokasi, dan QR Google Maps untuk memudahkan kunjungan." />
      <LocationSection />
      <section className="section-pad bg-light">
        <Container className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-3xl font-bold text-deep">Fasilitas Sekitar Kawasan</h2>
            <div className="mt-6 grid gap-3">
              {nearbyPlaces.map(([place, time]) => (
                <div key={place} className="flex justify-between rounded-xl bg-white px-5 py-4 font-semibold shadow-sm"><span>{place}</span><span className="text-primary">{time}</span></div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-white p-6 text-center shadow-soft">
            <Image src="/assets/social-media/qr-google-maps.png" alt="QR Google Maps" width={360} height={360} className="mx-auto" />
            <p className="mt-4 font-semibold text-slate-600">Scan untuk membuka lokasi</p>
          </div>
        </Container>
      </section>
      <FinalCtaSection />
    </>
  );
}
