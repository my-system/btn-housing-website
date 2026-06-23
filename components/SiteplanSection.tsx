"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Maximize2, X } from "lucide-react";
import { Container } from "./Container";
import { SectionTitle } from "./SectionTitle";

export function SiteplanSection() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <section id="siteplan" className="section-pad bg-light">
      <Container>
        <SectionTitle eyebrow="Siteplan" title="Cek Lokasi dan Siteplan Unit Tersedia" text="Lihat gambaran blok kawasan, posisi unit, dan legenda status untuk membantu memilih rumah yang paling sesuai." />
        <button type="button" className="group relative block w-full overflow-hidden rounded-2xl bg-white shadow-soft" onClick={() => setOpen(true)}>
          <Image src="/assets/images/siteplan/siteplan-master.png" alt="Siteplan Graha Asri Residence" width={1400} height={900} className="w-full object-cover" />
          <span className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-deep shadow-sm"><Maximize2 size={18} /> Zoom</span>
        </button>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          {[["Tersedia", "bg-emerald-500"], ["Booking", "bg-accent"], ["Terjual", "bg-slate-400"]].map(([label, color]) => (
            <span key={label} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700"><span className={`size-3 rounded-full ${color}`} /> {label}</span>
          ))}
        </div>
      </Container>
      {open ? (
        <div className="fixed inset-0 z-[70] bg-slate-950/90 p-4" role="dialog" aria-modal="true" aria-label="Preview siteplan besar" onClick={() => setOpen(false)}>
          <button type="button" aria-label="Tutup siteplan" className="absolute right-5 top-5 z-10 grid size-11 place-items-center rounded-full bg-white text-deep" onClick={(event) => { event.stopPropagation(); setOpen(false); }}><X /></button>
          <div className="relative mx-auto h-full max-w-7xl overflow-auto rounded-2xl bg-white p-3" onClick={(event) => event.stopPropagation()}>
            <Image src="/assets/images/siteplan/siteplan-master.png" alt="Siteplan besar" width={1800} height={1200} className="mx-auto max-w-none" />
          </div>
        </div>
      ) : null}
    </section>
  );
}
