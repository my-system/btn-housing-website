import Image from "next/image";
import { Download, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/data";
import { Button } from "./Button";
import { Container } from "./Container";

export function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden py-20 text-white">
      <Image src="/assets/social-media/promo-whatsapp-banner.jpg" alt="Promo konsultasi WhatsApp" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-deep/95 via-primary/80 to-deep/45" />
      <Container className="relative">
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl font-bold sm:text-4xl">Siap Punya Rumah Pertama?</h2>
          <p className="mt-4 text-lg leading-8 text-white/85">Konsultasikan kebutuhan rumah Anda dengan tim marketing kami sekarang.</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button href={whatsappLink} variant="whatsapp" className="gap-2"><MessageCircle size={18} /> Chat WhatsApp</Button>
            <Button href="/assets/social-media/promo-whatsapp-banner.jpg" variant="ghost" className="gap-2"><Download size={18} /> Download Brosur</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
