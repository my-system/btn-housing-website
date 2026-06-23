import Image from "next/image";
import { testimonials } from "@/lib/data";
import { Container } from "./Container";
import { SectionTitle } from "./SectionTitle";

export function TestimonialsSection() {
  return (
    <section className="section-pad bg-white">
      <Container>
        <SectionTitle eyebrow="Testimoni" title="Cerita Pembeli Graha Asri" text="Pengalaman calon penghuni yang terbantu memahami pilihan unit dan proses KPR." />
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.name} className="rounded-2xl bg-light p-6 shadow-sm">
              <Image src={item.image} alt={item.name} width={120} height={120} className="size-16 rounded-full object-cover" />
              <p className="mt-5 leading-7 text-slate-600">
                <span aria-hidden="true">&ldquo;</span>
                {item.quote}
                <span aria-hidden="true">&rdquo;</span>
              </p>
              <h3 className="mt-5 font-heading font-bold text-deep">{item.name}</h3>
              <p className="text-sm text-primary">{item.role}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
