import Image from "next/image";
import { MapPin } from "lucide-react";
import { nearbyPlaces } from "@/lib/data";
import { Container } from "./Container";
import { SectionTitle } from "./SectionTitle";

export function LocationSection() {
  return (
    <section id="lokasi" className="section-pad bg-white">
      <Container>
        <SectionTitle eyebrow="Lokasi" title="Akses Harian Lebih Praktis" text="Posisi kawasan dirancang dekat dengan fasilitas penting untuk kebutuhan sekolah, ibadah, belanja, kesehatan, dan aktivitas kota." />
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="overflow-hidden rounded-2xl bg-light shadow-soft">
            <Image src="/assets/images/location/google-map-location.png" alt="Peta lokasi Graha Asri Residence" width={1100} height={720} className="h-full min-h-96 w-full object-cover" />
          </div>
          <div className="grid gap-5">
            <Image src="/assets/images/location/location-aerial.jpg" alt="Aerial lokasi" width={760} height={380} className="h-48 w-full rounded-2xl object-cover shadow-soft" />
            <Image src="/assets/images/location/location-main-road.jpg" alt="Akses jalan utama" width={760} height={380} className="h-48 w-full rounded-2xl object-cover shadow-soft" />
            <div className="grid gap-3 rounded-2xl bg-soft p-5">
              {nearbyPlaces.map(([place, time]) => (
                <div key={place} className="flex items-center justify-between rounded-xl bg-white px-4 py-3 text-sm font-semibold text-slate-700">
                  <span className="flex items-center gap-2"><MapPin size={17} className="text-primary" /> {place}</span>
                  <span className="text-primary">{time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
