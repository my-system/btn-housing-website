import Image from "next/image";
import { CheckCircle2, MessageCircle, Sparkles } from "lucide-react";
import { promoItems, whatsappLink } from "@/lib/data";
import { Button } from "./Button";
import { Container } from "./Container";

export function PromoUrgencySection() {
  return (
    <section className="bg-light py-10">
      <Container>
        <div className="relative overflow-hidden rounded-2xl bg-deep p-6 text-white shadow-soft md:p-8">
          <Image src="/assets/social-media/promo-whatsapp-banner.jpg" alt="Promo booking Graha Asri" fill sizes="100vw" className="object-cover opacity-24" />
          <div className="absolute inset-0 bg-gradient-to-r from-deep via-deep/88 to-primary/50" />
          <div className="relative grid items-center gap-7 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-bold text-deep"><Sparkles size={17} /> Promo Booking Bulan Ini</p>
              <h2 className="font-heading text-3xl font-bold">Amankan Unit Subsidi Sebelum Kuota Berubah</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {promoItems.map((item) => (
                  <span key={item} className="inline-flex items-center gap-2 text-sm font-semibold text-white/86"><CheckCircle2 size={17} className="text-accent" /> {item}</span>
                ))}
              </div>
            </div>
            <Button href={whatsappLink} variant="whatsapp" className="gap-2"><MessageCircle size={18} /> Klaim Konsultasi</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
