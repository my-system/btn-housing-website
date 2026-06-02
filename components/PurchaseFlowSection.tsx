import { purchaseFlow } from "@/lib/data";
import { Container } from "./Container";
import { SectionTitle } from "./SectionTitle";

export function PurchaseFlowSection() {
  return (
    <section className="section-pad bg-soft">
      <Container>
        <SectionTitle eyebrow="Alur Pembelian" title="Proses Beli Rumah Dibuat Lebih Jelas" text="Dari konsultasi pertama sampai serah terima, setiap tahap bisa dikonsultasikan bersama tim marketing." />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {purchaseFlow.map((step, index) => (
            <article key={step.title} className="relative rounded-2xl bg-white p-5 shadow-sm">
              <span className="mb-5 grid size-10 place-items-center rounded-full bg-primary text-sm font-bold text-white">{index + 1}</span>
              <step.icon className="mb-4 text-primary" />
              <h3 className="font-heading text-lg font-bold text-deep">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{step.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
