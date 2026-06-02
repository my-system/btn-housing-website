import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { navItems, whatsappLink } from "@/lib/data";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="bg-deep text-white">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="grid size-12 place-items-center rounded-xl bg-white font-heading text-lg font-bold text-primary">GA</span>
            <span className="font-heading text-xl font-bold">Graha Asri Residence</span>
          </div>
          <p className="max-w-md leading-7 text-white/75">Perumahan subsidi modern dengan lingkungan tertata, lokasi strategis, dan pilihan KPR BTN untuk pembeli rumah pertama.</p>
          <p className="mt-5 text-sm leading-6 text-white/60">Harga, promo, dan simulasi KPR dapat berubah mengikuti kebijakan developer dan hasil verifikasi bank.</p>
        </div>
        <div>
          <h3 className="mb-4 font-heading text-lg font-semibold">Kontak</h3>
          <div className="space-y-3 text-sm text-white/75">
            <p className="flex gap-3"><MapPin size={18} /> Jl. Perumahan Asri, Indonesia</p>
            <a className="flex gap-3 hover:text-white" href={whatsappLink}><Phone size={18} /> +62 812-3456-7890</a>
            <p className="flex gap-3"><Mail size={18} /> marketing@grahaasri.id</p>
            <p>Senin-Sabtu, 08.00-17.00 WIB</p>
          </div>
        </div>
        <div>
          <h3 className="mb-4 font-heading text-lg font-semibold">Menu</h3>
          <div className="grid grid-cols-2 gap-3 text-sm text-white/75">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-white">{item.label}</Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
