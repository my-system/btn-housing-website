"use client";

import { FormEvent, useMemo, useState } from "react";
import { MessageCircle } from "lucide-react";
import { whatsappNumber } from "@/lib/data";

const interests = ["Minat Type 36/72", "Minat Type 45/90", "Konsultasi KPR BTN"];

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState(interests[0]);
  const [message, setMessage] = useState("");

  const whatsappHref = useMemo(() => {
    const text = encodeURIComponent(
      `Halo, saya ingin konsultasi Graha Asri Residence.

Nama: ${name || "-"}
Nomor WhatsApp: ${phone || "-"}
Minat: ${interest}
Pesan: ${message || "-"}`
    );

    return `https://wa.me/${whatsappNumber}?text=${text}`;
  }, [interest, message, name, phone]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.location.href = whatsappHref;
  }

  return (
    <form className="grid gap-4 rounded-2xl bg-white p-6 shadow-soft" onSubmit={handleSubmit}>
      <h2 className="font-heading text-2xl font-bold text-deep">Form Kontak</h2>
      <label className="grid gap-2 text-sm font-semibold text-slate-700" htmlFor="contact-name">
        Nama lengkap
        <input id="contact-name" name="name" className="rounded-xl border border-slate-200 px-4 py-3 font-normal" placeholder="Contoh: Budi Santoso" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} required />
      </label>
      <label className="grid gap-2 text-sm font-semibold text-slate-700" htmlFor="contact-phone">
        Nomor WhatsApp
        <input id="contact-phone" name="phone" className="rounded-xl border border-slate-200 px-4 py-3 font-normal" placeholder="Contoh: 0812 3456 7890" autoComplete="tel" inputMode="tel" value={phone} onChange={(event) => setPhone(event.target.value)} required />
      </label>
      <label className="grid gap-2 text-sm font-semibold text-slate-700" htmlFor="contact-interest">
        Minat konsultasi
        <select id="contact-interest" name="interest" className="rounded-xl border border-slate-200 px-4 py-3 font-normal" value={interest} onChange={(event) => setInterest(event.target.value)}>
          {interests.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-2 text-sm font-semibold text-slate-700" htmlFor="contact-message">
        Pesan
        <textarea id="contact-message" name="message" className="min-h-32 rounded-xl border border-slate-200 px-4 py-3 font-normal" placeholder="Tulis kebutuhan rumah atau pertanyaan Anda" value={message} onChange={(event) => setMessage(event.target.value)} />
      </label>
      <button type="submit" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 py-3 text-sm font-bold text-white transition hover:bg-[#1fb85a]">
        <MessageCircle size={18} /> Kirim via WhatsApp
      </button>
    </form>
  );
}
