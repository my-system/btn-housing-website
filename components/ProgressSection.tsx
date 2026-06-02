import Image from "next/image";
import { progressItems } from "@/lib/data";
import { Container } from "./Container";
import { SectionTitle } from "./SectionTitle";

export function ProgressSection() {
  return (
    <section id="progress" className="section-pad bg-white">
      <Container>
        <SectionTitle eyebrow="Progress" title="Timeline Progress Pembangunan" text="Pantau tahapan pembangunan dari persiapan lahan hingga finishing unit." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {progressItems.map((item, index) => (
            <article key={item.title} className="overflow-hidden rounded-2xl bg-light shadow-sm">
              <Image src={item.image} alt={item.title} width={520} height={360} className="h-44 w-full object-cover" />
              <div className="p-5">
                <p className="mb-3 grid size-9 place-items-center rounded-full bg-primary text-sm font-bold text-white">{index + 1}</p>
                <h3 className="font-heading text-lg font-bold text-deep">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
