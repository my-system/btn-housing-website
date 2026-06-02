import { benefits } from "@/lib/data";
import { Container } from "./Container";
import { SectionTitle } from "./SectionTitle";
import { Reveal } from "./Reveal";

export function BenefitsSection() {
  return (
    <section className="section-pad bg-light">
      <Container>
        <SectionTitle eyebrow="Keunggulan" title="Rumah Pertama Lebih Mudah dengan KPR BTN" text="Paket hunian yang mengutamakan fungsi, rasa aman, dan proses pembelian yang mudah dipahami." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((item) => (
            <Reveal key={item.title} className="rounded-2xl bg-white p-6 shadow-sm">
              <item.icon className="mb-5 text-primary" size={30} />
              <h3 className="font-heading text-xl font-bold text-deep">{item.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
