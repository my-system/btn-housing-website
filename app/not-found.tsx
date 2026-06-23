import { Home, MessageCircle } from "lucide-react";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { whatsappLink } from "@/lib/data";

export default function NotFound() {
  return (
    <section className="bg-light pt-32">
      <Container className="grid min-h-[62vh] place-items-center py-16 text-center">
        <div className="max-w-2xl">
          <p className="mb-4 font-heading text-7xl font-extrabold text-primary">404</p>
          <h1 className="font-heading text-3xl font-bold text-deep sm:text-4xl">Halaman tidak ditemukan</h1>
          <p className="mt-4 leading-8 text-slate-600">Halaman yang Anda buka mungkin sudah berpindah atau alamatnya kurang tepat. Anda bisa kembali ke beranda atau langsung konsultasi dengan marketing.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/" className="gap-2"><Home size={18} /> Kembali ke Beranda</Button>
            <Button href={whatsappLink} variant="whatsapp" className="gap-2"><MessageCircle size={18} /> Chat Marketing</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
