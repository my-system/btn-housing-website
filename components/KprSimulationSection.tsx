"use client";

import { useMemo, useState } from "react";
import { Calculator, MessageCircle } from "lucide-react";
import { houseTypes, whatsappBaseLink } from "@/lib/data";
import { Container } from "./Container";
import { SectionTitle } from "./SectionTitle";

const defaults = { "Type 36/72": 166000000, "Type 45/90": 250000000 };

export function KprSimulationSection() {
  const [type, setType] = useState("Type 36/72");
  const [price, setPrice] = useState(defaults["Type 36/72"]);
  const [dp, setDp] = useState(10000000);
  const [tenor, setTenor] = useState(15);
  const [rate, setRate] = useState(5);
  const installment = useMemo(() => {
    const principal = Math.max(price - dp, 0);
    const monthlyRate = rate / 100 / 12;
    const months = tenor * 12;
    if (!principal || !months) return 0;
    if (!monthlyRate) return principal / months;
    return principal * (monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
  }, [price, dp, tenor, rate]);
  const principal = Math.max(price - dp, 0);
  const simulationMessage = encodeURIComponent(
    `Halo, saya ingin konsultasi simulasi KPR Graha Asri Residence.

Tipe: ${type}
Harga: Rp ${price.toLocaleString("id-ID")}
DP: Rp ${dp.toLocaleString("id-ID")}
Plafon: Rp ${principal.toLocaleString("id-ID")}
Tenor: ${tenor} tahun
Bunga estimasi: ${rate}%
Estimasi cicilan: Rp ${Math.round(installment || 0).toLocaleString("id-ID")} per bulan`
  );

  return (
    <section id="kpr" className="section-pad bg-soft">
      <Container className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionTitle align="left" eyebrow="Simulasi KPR" title="Cek Estimasi Cicilan Bulanan" text="Gunakan kalkulator sederhana ini untuk melihat gambaran awal cicilan sebelum konsultasi lanjutan dengan tim marketing." />
          <p className="rounded-2xl bg-white p-5 text-sm leading-7 text-slate-600 shadow-sm">Simulasi bersifat estimasi dan mengikuti hasil verifikasi bank. Suku bunga, tenor, biaya, dan persetujuan akhir mengikuti ketentuan BTN.</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-soft">
          <div className="mb-5 flex items-center gap-3 font-heading text-xl font-bold text-deep"><Calculator className="text-primary" /> Kalkulator Cicilan</div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-semibold text-slate-700">Tipe Rumah
              <select className="rounded-xl border border-slate-200 px-4 py-3" value={type} onChange={(e) => { setType(e.target.value); setPrice(defaults[e.target.value as keyof typeof defaults]); }}>
                {houseTypes.map((house) => <option key={house.name}>{house.name}</option>)}
              </select>
            </label>
            <label className="grid gap-2 text-sm font-semibold text-slate-700">Tenor
              <select className="rounded-xl border border-slate-200 px-4 py-3" value={tenor} onChange={(e) => setTenor(Number(e.target.value))}>
                {[10, 15, 20].map((year) => <option key={year} value={year}>{year} tahun</option>)}
              </select>
            </label>
            <label className="grid gap-2 text-sm font-semibold text-slate-700">Bunga Estimasi (%)
              <input className="rounded-xl border border-slate-200 px-4 py-3" type="number" value={rate} min={1} max={15} step={0.1} onChange={(e) => setRate(Number(e.target.value))} />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-slate-700">Harga Rumah
              <input className="rounded-xl border border-slate-200 px-4 py-3" type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-slate-700 sm:col-span-2">DP
              <input className="rounded-xl border border-slate-200 px-4 py-3" type="number" value={dp} onChange={(e) => setDp(Number(e.target.value))} />
            </label>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {[
              ["Harga", price],
              ["DP", dp],
              ["Plafon", principal]
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl bg-light p-4">
                <p className="text-xs font-bold uppercase text-slate-500">{label}</p>
                <p className="mt-1 font-heading text-lg font-bold text-deep">Rp {Number(value).toLocaleString("id-ID")}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl bg-deep p-6 text-white" aria-live="polite">
            <p className="text-sm text-white/70">Estimasi cicilan per bulan</p>
            <p className="mt-2 font-heading text-3xl font-bold">Rp {Math.round(installment || 0).toLocaleString("id-ID")}</p>
          </div>
          <a href={`${whatsappBaseLink}?text=${simulationMessage}`} className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 py-3 text-sm font-bold text-white transition hover:bg-[#1fb85a]">
            <MessageCircle size={18} /> Kirim Simulasi ke Marketing
          </a>
        </div>
      </Container>
    </section>
  );
}
