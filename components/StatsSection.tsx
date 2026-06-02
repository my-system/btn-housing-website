import { stats } from "@/lib/data";
import { Container } from "./Container";
import { Reveal } from "./Reveal";

export function StatsSection() {
  return (
    <section className="-mt-16 relative z-10">
      <Container>
        <Reveal className="grid gap-4 rounded-2xl bg-white p-5 shadow-soft sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(([value, label]) => (
            <div key={label} className="rounded-xl bg-light px-5 py-6 text-center">
              <p className="font-heading text-3xl font-bold text-primary">{value}</p>
              <p className="mt-2 text-sm font-semibold text-slate-600">{label}</p>
            </div>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
