import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { FaqSection } from "@/components/FaqSection";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { KprSimulationSection } from "@/components/KprSimulationSection";
import { PageHero } from "@/components/PageHero";
import { kprSteps } from "@/lib/data";

export const metadata: Metadata = {
  title: "KPR BTN",
  description: "Informasi KPR BTN Graha Asri Residence, syarat dokumen, tahapan pengajuan, dan kalkulator estimasi cicilan."
};

export default function KprBtnPage() {
  const documents = ["KTP dan KK", "NPWP", "Slip gaji atau surat keterangan usaha", "Rekening koran", "Surat nikah jika sudah menikah", "Dokumen tambahan sesuai permintaan bank"];
  return (
    <>
      <PageHero title="KPR BTN" text="Pahami syarat dokumen, tahapan pengajuan, dan estimasi cicilan untuk membantu mempersiapkan pembelian rumah pertama." />
      <section className="section-pad bg-white">
        <Container>
          <div className="grid gap-5 md:grid-cols-4">
            {kprSteps.map((step) => (
              <article key={step.title} className="rounded-2xl bg-light p-6 shadow-sm">
                <step.icon className="mb-4 text-primary" />
                <h2 className="font-heading text-lg font-bold text-deep">{step.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{step.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 rounded-2xl bg-soft p-6">
            <h2 className="font-heading text-2xl font-bold text-deep">Syarat Dokumen Umum</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {documents.map((item) => <div key={item} className="rounded-xl bg-white px-4 py-3 font-semibold text-slate-700">{item}</div>)}
            </div>
          </div>
        </Container>
      </section>
      <KprSimulationSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
