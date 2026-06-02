import { trustItems } from "@/lib/data";
import { Container } from "./Container";
import { SectionTitle } from "./SectionTitle";

export function TrustSection() {
  return (
    <section className="section-pad bg-white">
      <Container>
        <SectionTitle eyebrow="Kepercayaan" title="Transaksi Lebih Tenang dengan Informasi yang Jelas" text="Calon pembeli mendapatkan gambaran legalitas, pembiayaan, siteplan, dan progress sebelum mengambil keputusan." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {trustItems.map((item) => (
            <article key={item.title} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
              <item.icon className="mb-5 text-primary" size={30} />
              <h3 className="font-heading text-xl font-bold text-deep">{item.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
