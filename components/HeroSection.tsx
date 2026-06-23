import Image from "next/image";
import { CheckCircle2, FileCheck, Home, MessageCircle, ShieldCheck } from "lucide-react";
import { Button } from "./Button";
import { Container } from "./Container";
import { heroHighlights, whatsappLink } from "@/lib/data";

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-[760px] overflow-hidden pt-20 text-white">
      <Image src="/assets/images/home/home-hero-perumahan.jpg" alt="Perumahan Graha Asri Residence" fill priority sizes="100vw" className="hidden object-cover md:block" />
      <Image src="/assets/images/home/home-hero-alt.jpg" alt="Rumah subsidi Graha Asri Residence" fill priority sizes="100vw" className="object-cover md:hidden" />
      <div className="absolute inset-0 bg-gradient-to-r from-deep/90 via-deep/65 to-primary/20" />
      <Container className="relative grid min-h-[680px] items-center">
        <div className="max-w-3xl py-16">
          <div className="mb-5 inline-flex flex-wrap gap-2 rounded-full bg-white/14 px-4 py-2 text-sm font-semibold backdrop-blur">
            {["KPR BTN", "DP Ringan", "Lokasi Strategis", "Lingkungan Nyaman"].map((badge) => (
              <span key={badge} className="inline-flex items-center gap-1"><CheckCircle2 size={16} /> {badge}</span>
            ))}
          </div>
          <h1 className="font-heading text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">Hunian Nyaman untuk Keluarga Indonesia</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85">Perumahan subsidi modern dengan lingkungan tertata, lokasi strategis, dan pilihan KPR yang lebih ringan untuk pembeli rumah pertama.</p>
          <div className="mt-7 grid max-w-2xl gap-3 sm:grid-cols-3">
            {heroHighlights.map((item) => (
              <div key={item.label} className="rounded-2xl bg-white/14 p-4 backdrop-blur">
                <p className="text-xs font-semibold uppercase text-white/65">{item.label}</p>
                <p className="mt-1 font-heading text-lg font-bold">{item.value}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#unit-tersedia" variant="secondary">Cek Unit Tersedia</Button>
            <Button href={whatsappLink} variant="whatsapp" className="gap-2"><MessageCircle size={18} /> Konsultasi via WhatsApp</Button>
          </div>
          <div className="mt-8 grid max-w-2xl gap-3 text-sm font-semibold text-white/82 sm:grid-cols-3">
            <span className="inline-flex items-center gap-2"><ShieldCheck size={18} className="text-accent" /> Legalitas aman</span>
            <span className="inline-flex items-center gap-2"><FileCheck size={18} className="text-accent" /> Dibantu dokumen KPR</span>
            <span className="inline-flex items-center gap-2"><Home size={18} className="text-accent" /> Booking mudah</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
