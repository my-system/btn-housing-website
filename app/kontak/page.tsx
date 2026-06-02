import Image from "next/image";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { whatsappLink } from "@/lib/data";

export default function KontakPage() {
  return (
    <>
      <PageHero title="Kontak Marketing" text="Hubungi tim marketing, scan QR WhatsApp, atau kirim data singkat untuk konsultasi ketersediaan unit dan simulasi KPR." />
      <section className="section-pad bg-light">
        <Container className="grid gap-8 lg:grid-cols-[1fr_0.8fr]">
          <form className="grid gap-4 rounded-2xl bg-white p-6 shadow-soft">
            <h2 className="font-heading text-2xl font-bold text-deep">Form Kontak</h2>
            <input className="rounded-xl border border-slate-200 px-4 py-3" placeholder="Nama lengkap" />
            <input className="rounded-xl border border-slate-200 px-4 py-3" placeholder="Nomor WhatsApp" />
            <select className="rounded-xl border border-slate-200 px-4 py-3">
              <option>Minat Type 36/72</option>
              <option>Minat Type 45/90</option>
              <option>Konsultasi KPR BTN</option>
            </select>
            <textarea className="min-h-32 rounded-xl border border-slate-200 px-4 py-3" placeholder="Pesan" />
            <Button href={whatsappLink} variant="whatsapp" className="gap-2"><MessageCircle size={18} /> Kirim via WhatsApp</Button>
          </form>
          <div className="space-y-5">
            <div className="rounded-2xl bg-white p-6 shadow-soft">
              <h2 className="font-heading text-2xl font-bold text-deep">Marketing Office</h2>
              <div className="mt-5 space-y-3 text-slate-600">
                <p className="flex gap-3"><MapPin className="text-primary" /> Jl. Perumahan Asri, Indonesia</p>
                <p className="flex gap-3"><Phone className="text-primary" /> +62 812-3456-7890</p>
                <p className="flex gap-3"><Mail className="text-primary" /> marketing@grahaasri.id</p>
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
