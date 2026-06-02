import { MessageCircle } from "lucide-react";
import { unitAvailability, whatsappLink } from "@/lib/data";
import { Button } from "./Button";
import { Container } from "./Container";
import { SectionTitle } from "./SectionTitle";
import { Reveal } from "./Reveal";

export function UnitAvailabilitySection() {
  return (
    <section id="unit-tersedia" className="section-pad bg-white">
      <Container>
        <div className="grid items-end gap-6 lg:grid-cols-[1fr_auto]">
          <SectionTitle align="left" eyebrow="Unit Tersedia" title="Cek Status Unit Sebelum Booking" text="Status unit membantu calon pembeli memilih posisi terbaik dan memperkirakan prioritas booking dengan lebih tenang." />
          <Button href={whatsappLink} variant="whatsapp" className="mb-10 gap-2"><MessageCircle size={18} /> Tanya Unit Tersedia</Button>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {unitAvailability.map((unit) => {
            const total = unit.available + unit.booking + unit.sold;
            return (
              <Reveal key={unit.block} className="rounded-2xl bg-light p-6 shadow-sm">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-deep">{unit.block}</h3>
                    <p className="mt-1 text-sm font-semibold text-slate-500">{unit.note}</p>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-primary">{total} unit</span>
                </div>
                <div className="mt-6 h-3 overflow-hidden rounded-full bg-white">
                  <div className="flex h-full">
                    <span className="bg-emerald-500" style={{ width: `${(unit.available / total) * 100}%` }} />
                    <span className="bg-accent" style={{ width: `${(unit.booking / total) * 100}%` }} />
                    <span className="bg-slate-400" style={{ width: `${(unit.sold / total) * 100}%` }} />
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-xl bg-white p-3">
                    <p className="font-heading text-xl font-bold text-emerald-600">{unit.available}</p>
                    <p className="text-xs font-semibold text-slate-500">Tersedia</p>
                  </div>
                  <div className="rounded-xl bg-white p-3">
                    <p className="font-heading text-xl font-bold text-yellow-500">{unit.booking}</p>
                    <p className="text-xs font-semibold text-slate-500">Booking</p>
                  </div>
                  <div className="rounded-xl bg-white p-3">
                    <p className="font-heading text-xl font-bold text-slate-500">{unit.sold}</p>
                    <p className="text-xs font-semibold text-slate-500">Terjual</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
