"use client";

import { useMemo, useState } from "react";
import { Calculator, MessageCircle } from "lucide-react";
import { houseTypes, whatsappBaseLink } from "@/lib/data";
import { Container } from "./Container";
import { SectionTitle } from "./SectionTitle";

const defaults = { "Type 36/72": 166000000, "Type 45/90": 250000000 };
const toSafeNumber = (value: string, fallback = 0) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? Math.max(parsed, 0) : fallback;
};

export function KprSimulationSection() {
  const [type, setType] = useState("Type 36/72");
  const [price, setPrice] = useState(defaults["Type 36/72"]);
  const [dp, setDp] = useState(10000000);
  const [tenor, setTenor] = useState(15);
  const [rate, setRate] = useState(5);
  const sanitizedRate = Math.min(Math.max(rate, 0), 15);
  const principal = Math.max(price - dp, 0);
  const isDpTooHigh = dp > price;
  const installment = useMemo(() => {
    const principalValue = Math.max(price - dp, 0);
    const monthlyRate = sanitizedRate / 100 / 12;
    const months = tenor * 12;
    if (!principalValue || !months) return 0;
    if (!monthlyRate) return principalValue / months;
    return principalValue * (monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
  }, [price, dp, tenor, sanitizedRate]);
  const simulationMessage = encodeURIComponent(
    `Halo, saya ingin konsultasi simulasi KPR Graha Asri Residence.

Tipe: ${type}
Harga: Rp ${price.toLocaleString("id-ID")}
DP: Rp ${dp.toLocaleString("id-ID")}
Plafon: Rp ${principal.toLocaleString("id-ID")}
Tenor: ${tenor} tahun
Bunga estimasi: ${sanitizedRate}%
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
              <input className="rounded-xl border border-slate-200 px-4 py-3" type="number" value={rate} min={0} max={15} step={0.1} inputMode="decimal" onChange={(e) => setRate(toSafeNumber(e.target.value, 5))} />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-slate-700">Harga Rumah
              <input className="rounded-xl border border-slate-200 px-4 py-3" type="number" value={price} min={0} step={1000000} inputMode="numeric" onChange={(e) => setPrice(toSafeNumber(e.target.value, defaults[type as keyof typeof defaults]))} />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-slate-700 sm:col-span-2">DP
              <input className="rounded-xl border border-slate-200 px-4 py-3" type="number" value={dp} min={0} step={1000000} inputMode="numeric" onChange={(e) => setDp(toSafeNumber(e.target.value))} />
            </label>
          </div>
          {isDpTooHigh ? <p className="mt-3 rounded-xl bg-accent/25 px-4 py-3 text-sm font-semibold text-deep">DP lebih besar dari harga rumah, sehingga plafon pinjaman dihitung Rp 0.</p> : null}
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
