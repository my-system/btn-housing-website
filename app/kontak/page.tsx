import Image from "next/image";
import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontak Marketing",
  description: "Hubungi marketing Graha Asri Residence melalui form WhatsApp, QR WhatsApp, QR Google Maps, email, dan telepon."
};

export default function KontakPage() {
  return (
    <>
      <PageHero title="Kontak Marketing" text="Hubungi tim marketing, scan QR WhatsApp, atau kirim data singkat untuk konsultasi ketersediaan unit dan simulasi KPR." />
      <section className="section-pad bg-light">
        <Container className="grid gap-8 lg:grid-cols-[1fr_0.8fr]">
          <ContactForm />
          <div className="space-y-5">
            <div className="rounded-2xl bg-white p-6 shadow-soft">
              <h2 className="font-heading text-2xl font-bold text-deep">Marketing Office</h2>
              <div className="mt-5 space-y-3 text-slate-600">
                <p className="flex gap-3"><MapPin className="text-primary" /> {siteConfig.contact.address}</p>
                <a className="flex gap-3 transition hover:text-primary" href={siteConfig.contact.phoneHref}><Phone className="text-primary" /> {siteConfig.contact.phone}</a>
                <a className="flex gap-3 transition hover:text-primary" href={siteConfig.contact.emailHref}><Mail className="text-primary" /> {siteConfig.contact.email}</a>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div className="rounded-2xl bg-white p-5 text-center shadow-sm">
                <Image src="/assets/social-media/qr-whatsapp-marketing.png" alt="QR WhatsApp Marketing" width={260} height={260} className="mx-auto" />
                <p className="mt-3 font-semibold">QR WhatsApp</p>
              </div>
              <div className="rounded-2xl bg-white p-5 text-center shadow-sm">
                <Image src="/assets/social-media/qr-google-maps.png" alt="QR Google Maps" width={260} height={260} className="mx-auto" />
                <p className="mt-3 font-semibold">QR Google Maps</p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
