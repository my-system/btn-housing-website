import Image from "next/image";
import type { Metadata } from "next";
import { BadgeCheck, Banknote, CalendarCheck, CheckCircle2, ClipboardList, Clock, FileText, Home, MapPin, MessageCircle, MonitorPlay, Users } from "lucide-react";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { PageHero } from "@/components/PageHero";
import { SectionTitle } from "@/components/SectionTitle";
import { whatsappLink } from "@/lib/data";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Studio Marketing",
  description: "Studio marketing Graha Asri Residence untuk konsultasi KPR BTN, cek siteplan, simulasi cicilan, galeri unit, dan booking kunjungan show unit."
};

const studioServices = [
  { title: "Konsultasi Tipe Rumah", text: "Bandingkan Type 36/72 dan Type 45/90 sesuai kebutuhan keluarga dan rencana anggaran.", icon: Home },
  { title: "Simulasi KPR BTN", text: "Hitung estimasi DP, plafon, tenor, dan cicilan sebelum menyiapkan dokumen pengajuan.", icon: Banknote },
  { title: "Cek Siteplan Unit", text: "Lihat posisi blok, status tersedia, booking, dan unit yang paling cocok untuk dikunjungi.", icon: MapPin },
  { title: "Review Dokumen Awal", text: "Dapatkan arahan dokumen dasar agar proses pengajuan KPR lebih siap sejak awal.", icon: ClipboardList }
];

const visitFlow = [
  ["01", "Booking Jadwal", "Pilih waktu kunjungan dan sampaikan tipe rumah yang diminati."],
  ["02", "Konsultasi Studio", "Tim marketing menjelaskan harga, unit, siteplan, dan skema KPR."],
  ["03", "Preview Visual", "Lihat foto unit, area lingkungan, progress, dan peta lokasi."],
  ["04", "Kunjungan Lokasi", "Jika cocok, lanjut survey lokasi atau cek unit yang tersedia."]
];

const studioFacilities = [
  "Area konsultasi marketing",
  "Preview siteplan dan lokasi",
  "Simulasi cicilan KPR BTN",
  "QR WhatsApp dan Google Maps",
  "Materi galeri unit",
  "Checklist dokumen KPR"
];

const scheduleSlots = [
  ["Senin-Jumat", "09.00-16.00 WIB", "Konsultasi reguler"],
  ["Sabtu", "09.00-14.00 WIB", "Kunjungan keluarga"],
  ["Minggu", "By Appointment", "Booking terlebih dahulu"]
];

const studioFaqs = [
  ["Apakah harus booking sebelum datang?", "Disarankan booking agar tim marketing dapat menyiapkan data unit, siteplan, dan simulasi sesuai kebutuhan Anda."],
  ["Apakah bisa konsultasi KPR di studio?", "Bisa. Anda dapat berdiskusi tentang estimasi DP, tenor, dokumen awal, dan proses pengajuan KPR BTN."],
  ["Apakah bisa langsung survey lokasi?", "Bisa jika jadwal marketing dan akses lokasi tersedia. Konfirmasi terlebih dahulu melalui WhatsApp."],
  ["Dokumen apa yang sebaiknya dibawa?", "KTP, KK, NPWP, slip gaji atau bukti usaha, dan informasi kemampuan DP sebagai bahan konsultasi awal."]
];

export default function StudioPage() {
  return (
    <>
      <PageHero title="Studio Marketing" text="Ruang konsultasi terpadu untuk melihat tipe rumah, memahami siteplan, menghitung estimasi KPR BTN, dan menjadwalkan kunjungan ke Graha Asri Residence." />

      <section className="section-pad bg-white">
        <Container className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <SectionTitle align="left" eyebrow="Pengalaman Studio" title="Konsultasi Rumah Pertama dengan Data yang Lebih Jelas" text="Studio marketing membantu calon pembeli mendapatkan gambaran menyeluruh sebelum booking unit: mulai dari tipe rumah, lokasi, siteplan, progress, sampai estimasi KPR." />
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                ["30 Menit", "Estimasi sesi konsultasi"],
                ["2 Tipe", "Pilihan rumah tersedia"],
                ["KPR BTN", "Simulasi pembiayaan"],
                ["By Appointment", "Survey lokasi"]
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl bg-soft p-5">
                  <p className="font-heading text-2xl font-bold text-primary">{value}</p>
                  <p className="mt-1 text-sm font-semibold text-slate-600">{label}</p>
                </div>
              ))}
            </div>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button href={whatsappLink} variant="whatsapp" className="gap-2"><MessageCircle size={18} /> Booking Jadwal Studio</Button>
              <Button href="/siteplan">Lihat Siteplan</Button>
            </div>
          </div>
          <div className="grid gap-4">
            <Image src="/assets/images/developer/developer-office.jpg" alt="Studio marketing Graha Asri Residence" width={820} height={520} className="h-80 w-full rounded-2xl object-cover shadow-soft" priority />
            <div className="grid grid-cols-2 gap-4">
              <Image src="/assets/images/home/overview-gate.jpg" alt="Preview gerbang perumahan" width={400} height={280} className="h-44 rounded-2xl object-cover shadow-sm" />
              <Image src="/assets/images/siteplan/siteplan-master.png" alt="Preview siteplan studio" width={400} height={280} className="h-44 rounded-2xl bg-white object-cover shadow-sm" />
            </div>
          </div>
        </Container>
      </section>

      <section className="section-pad bg-light">
        <Container>
          <SectionTitle eyebrow="Layanan Studio" title="Semua Informasi Penting dalam Satu Sesi" text="Datang dengan pertanyaan dasar pun tidak masalah. Tim marketing akan membantu menyusun gambaran pembelian yang lebih realistis." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {studioServices.map((service) => (
              <article key={service.title} className="rounded-2xl bg-white p-6 shadow-sm">
                <service.icon className="mb-5 text-primary" size={30} />
                <h2 className="font-heading text-xl font-bold text-deep">{service.title}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">{service.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-pad bg-white">
        <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionTitle align="left" eyebrow="Alur Kunjungan" title="Dari Booking sampai Survey Lokasi" text="Alur dibuat sederhana agar calon pembeli bisa datang dengan persiapan yang cukup dan pulang membawa keputusan yang lebih jelas." />
            <div className="rounded-2xl bg-soft p-5">
              <h3 className="font-heading text-lg font-bold text-deep">Checklist sebelum datang</h3>
              <div className="mt-4 grid gap-3">
                {studioFacilities.map((item) => (
                  <span key={item} className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-slate-700"><CheckCircle2 size={18} className="text-primary" /> {item}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="grid gap-4">
            {visitFlow.map(([number, title, text]) => (
              <article key={title} className="grid gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:grid-cols-[auto_1fr]">
                <span className="grid size-12 place-items-center rounded-full bg-primary font-heading text-lg font-bold text-white">{number}</span>
                <div>
                  <h3 className="font-heading text-xl font-bold text-deep">{title}</h3>
                  <p className="mt-2 leading-7 text-slate-600">{text}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-pad bg-soft">
        <Container className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-2xl bg-deep p-6 text-white shadow-soft md:p-8">
            <div className="mb-6 flex items-center gap-3">
              <CalendarCheck className="text-accent" />
              <h2 className="font-heading text-2xl font-bold">Jadwal Studio</h2>
            </div>
            <div className="grid gap-4">
              {scheduleSlots.map(([day, time, note]) => (
                <div key={day} className="grid gap-2 rounded-2xl bg-white/10 p-4 sm:grid-cols-[1fr_auto]">
                  <div>
                    <p className="font-heading text-lg font-bold">{day}</p>
                    <p className="text-sm text-white/70">{note}</p>
                  </div>
                  <p className="inline-flex items-center gap-2 font-bold text-accent"><Clock size={18} /> {time}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-soft md:p-8">
            <h2 className="font-heading text-2xl font-bold text-deep">Yang Bisa Dibahas</h2>
            <div className="mt-5 grid gap-4">
              {[
                [MonitorPlay, "Preview visual unit dan lingkungan"],
                [FileText, "Persiapan dokumen pengajuan KPR"],
                [BadgeCheck, "Status unit dan prioritas booking"],
                [Users, "Rencana kebutuhan keluarga"]
              ].map(([Icon, text]) => (
                <div key={text as string} className="flex items-center gap-3 rounded-xl bg-light px-4 py-3 font-semibold text-slate-700">
                  <Icon className="text-primary" size={20} /> {text as string}
                </div>
              ))}
            </div>
            <Button href={whatsappLink} variant="whatsapp" className="mt-6 w-full gap-2"><MessageCircle size={18} /> Atur Jadwal Konsultasi</Button>
          </div>
        </Container>
      </section>

      <section className="section-pad bg-white">
        <Container>
          <SectionTitle eyebrow="FAQ Studio" title="Pertanyaan Seputar Studio Marketing" />
          <div className="mx-auto grid max-w-4xl gap-4">
            {studioFaqs.map(([question, answer]) => (
              <article key={question} className="rounded-2xl bg-light p-5">
                <h2 className="font-heading text-lg font-bold text-deep">{question}</h2>
                <p className="mt-2 leading-7 text-slate-600">{answer}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 rounded-2xl bg-soft p-6 text-center">
            <p className="font-heading text-xl font-bold text-deep">{siteConfig.contact.address}</p>
            <p className="mt-2 text-slate-600">{siteConfig.contact.hours}</p>
            <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href={whatsappLink} variant="whatsapp" className="gap-2"><MessageCircle size={18} /> Chat Marketing</Button>
              <Button href="/lokasi">Lihat Lokasi</Button>
            </div>
          </div>
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
