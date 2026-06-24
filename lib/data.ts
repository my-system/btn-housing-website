import { Banknote, Building2, CalendarCheck, Car, CheckCircle2, Clock, FileCheck, Handshake, Home, KeyRound, MapPin, ShieldCheck, Trees, Users } from "lucide-react";

export const whatsappNumber = "6281234567890";
export const whatsappBaseLink = `https://wa.me/${whatsappNumber}`;
export const whatsappLink = `${whatsappBaseLink}?text=${encodeURIComponent("Halo, saya ingin konsultasi tentang Graha Asri Residence.")}`;

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Studio", href: "/studio" },
  { label: "Tipe Rumah", href: "/tipe-rumah" },
  { label: "Lokasi", href: "/lokasi" },
  { label: "Siteplan", href: "/siteplan" },
  { label: "Galeri", href: "/galeri" },
  { label: "Progress", href: "/progress" },
  { label: "KPR BTN", href: "/kpr-btn" },
  { label: "Kontak", href: "/kontak" }
];

export const stats = [
  ["72+", "Unit Rumah"],
  ["2", "Tipe Rumah"],
  ["24 Jam", "Keamanan"],
  ["10 Menit", "ke Pusat Kota"]
];

export const benefits = [
  { title: "Lokasi Strategis", text: "Dekat akses utama, fasilitas umum, dan pusat aktivitas keluarga.", icon: MapPin },
  { title: "KPR Lebih Mudah", text: "Dibantu proses konsultasi, simulasi, hingga persiapan dokumen KPR BTN.", icon: Banknote },
  { title: "Lingkungan Tertata", text: "Kawasan dirancang rapi dengan drainase, ruang jalan, dan blok hunian jelas.", icon: Trees },
  { title: "Jalan Lebar", text: "Akses kendaraan lebih nyaman untuk aktivitas harian penghuni.", icon: Car },
  { title: "Dekat Fasilitas Umum", text: "Sekolah, pasar, masjid, klinik, dan pusat kota mudah dijangkau.", icon: Building2 },
  { title: "Cocok untuk Keluarga Muda", text: "Rumah pertama yang fungsional, hangat, dan tetap terjangkau.", icon: Users }
];

export const heroHighlights = [
  { label: "Mulai Harga", value: "Rp 166 Jutaan" },
  { label: "Program", value: "KPR BTN" },
  { label: "Booking", value: "Mudah & Cepat" }
];

export const houseTypes = [
  {
    slug: "type-36",
    name: "Type 36/72",
    price: "Rp 166 Jutaan",
    image: "/assets/images/house-types/type-36-front.jpg",
    angle: "/assets/images/house-types/type-36-angle.jpg",
    building: "36 m²",
    land: "72 m²",
    beds: "2 Kamar Tidur",
    baths: "1 Kamar Mandi",
    carport: "1 Carport",
    badge: "Favorit Rumah Pertama",
    description: "Pilihan ideal untuk rumah pertama dengan ruang yang efisien, pencahayaan baik, dan halaman yang masih lega."
  },
  {
    slug: "type-45",
    name: "Type 45/90",
    price: "Rp 250 Jutaan",
    image: "/assets/images/house-types/type-45-front.jpg",
    angle: "/assets/images/house-types/type-45-angle.jpg",
    building: "45 m²",
    land: "90 m²",
    beds: "3 Kamar Tidur",
    baths: "1/2 Kamar Mandi",
    carport: "1 Carport",
    badge: "Lebih Luas",
    description: "Ruang keluarga lebih lapang untuk kebutuhan keluarga berkembang dengan lahan lebih luas."
  }
];

export const unitAvailability = [
  { block: "Blok A", available: 12, booking: 5, sold: 19, note: "Dekat gerbang utama" },
  { block: "Blok B", available: 8, booking: 6, sold: 24, note: "Akses tengah kawasan" },
  { block: "Blok C", available: 15, booking: 4, sold: 20, note: "Area lebih tenang" }
];

export const purchaseFlow = [
  { title: "Konsultasi", icon: Users, text: "Diskusi kebutuhan, anggaran, dan tipe rumah yang cocok." },
  { title: "Pilih Unit", icon: Home, text: "Cek posisi unit, status blok, dan ketersediaan terbaru." },
  { title: "Booking", icon: CalendarCheck, text: "Amankan unit pilihan dengan proses booking yang jelas." },
  { title: "Pengajuan KPR", icon: FileCheck, text: "Lengkapi dokumen dan ajukan pembiayaan KPR BTN." },
  { title: "Akad", icon: Handshake, text: "Proses akad setelah verifikasi dan persetujuan bank." },
  { title: "Serah Terima", icon: KeyRound, text: "Unit siap ditempati sesuai jadwal serah terima." }
];

export const trustItems = [
  { title: "Legalitas Jelas", text: "Informasi proyek dan proses transaksi dijelaskan sejak awal.", icon: ShieldCheck },
  { title: "Dibantu KPR BTN", text: "Tim membantu simulasi, dokumen, dan tahapan pengajuan.", icon: Banknote },
  { title: "Developer Berpengalaman", text: "Dikelola tim yang memahami kebutuhan pembeli rumah pertama.", icon: Building2 },
  { title: "Siteplan Tersedia", text: "Posisi unit dan status ketersediaan mudah dikonsultasikan.", icon: MapPin },
  { title: "Marketing Resmi", text: "Konsultasi langsung melalui kanal WhatsApp resmi marketing.", icon: CheckCircle2 },
  { title: "Progress Transparan", text: "Tahapan pembangunan ditampilkan berkala untuk calon pembeli.", icon: Clock }
];

export const promoItems = [
  "Gratis konsultasi simulasi KPR",
  "Kuota unit subsidi terbatas",
  "Bantuan cek dokumen awal",
  "Booking unit pilihan bulan ini"
];

export const quickAnchors = [
  { label: "Tipe", href: "#tipe-rumah" },
  { label: "KPR", href: "#kpr" },
  { label: "Unit", href: "#unit-tersedia" },
  { label: "Siteplan", href: "#siteplan" },
  { label: "Lokasi", href: "#lokasi" },
  { label: "Galeri", href: "#galeri" }
];

export const nearbyPlaces = [
  ["Sekolah", "5 menit"],
  ["Masjid", "3 menit"],
  ["Pasar", "7 menit"],
  ["Klinik", "8 menit"],
  ["Pusat Kota", "10 menit"]
];

export const galleryImages = [
  { src: "/assets/images/gallery/gallery-front-house-01.jpg", title: "Fasad Rumah", category: "Eksterior" },
  { src: "/assets/images/gallery/gallery-living-room-01.jpg", title: "Ruang Keluarga", category: "Interior" },
  { src: "/assets/images/gallery/gallery-bedroom-01.jpg", title: "Kamar Tidur", category: "Interior" },
  { src: "/assets/images/gallery/gallery-kitchen-01.jpg", title: "Dapur", category: "Interior" },
  { src: "/assets/images/gallery/gallery-bathroom-01.jpg", title: "Kamar Mandi", category: "Interior" },
  { src: "/assets/images/gallery/gallery-back-area-01.jpg", title: "Area Belakang", category: "Eksterior" },
  { src: "/assets/images/home/overview-road.jpg", title: "Jalan Lingkungan", category: "Lingkungan" },
  { src: "/assets/images/progress/progress-foundation.jpg", title: "Pondasi", category: "Progress" }
];

export const progressItems = [
  { title: "Persiapan Lahan", image: "/assets/images/progress/progress-land-clearing.jpg", text: "Pembersihan area, pematangan lahan, dan penataan blok awal." },
  { title: "Pekerjaan Pondasi", image: "/assets/images/progress/progress-foundation.jpg", text: "Pekerjaan struktur dasar unit untuk kesiapan pembangunan dinding." },
  { title: "Pemasangan Dinding", image: "/assets/images/progress/progress-wall.jpg", text: "Penyusunan dinding, kusen awal, dan pembagian ruang utama." },
  { title: "Pemasangan Atap", image: "/assets/images/progress/progress-roof.jpg", text: "Pekerjaan rangka dan penutup atap untuk melindungi struktur rumah." },
  { title: "Tahap Finishing", image: "/assets/images/progress/progress-finishing.jpg", text: "Plester, cat, keramik, sanitasi, dan pengecekan akhir unit." }
];

export const testimonials = [
  { name: "Rina & Dimas", role: "Pembeli Type 36", image: "/assets/images/testimonials/testimonial-buyer-01.jpg", quote: "Proses konsultasinya jelas dan kami dibantu memahami simulasi cicilan sejak awal." },
  { name: "Pak Hendra", role: "Pembeli Type 45", image: "/assets/images/testimonials/testimonial-buyer-02.jpg", quote: "Lokasinya mudah dijangkau, lingkungan terlihat rapi, dan cocok untuk keluarga saya." },
  { name: "Sari", role: "Pembeli Rumah Pertama", image: "/assets/images/testimonials/testimonial-buyer-03.jpg", quote: "Tim marketing responsif, pilihan unit dijelaskan lengkap, dan proses booking terasa mudah." }
];

export const faqs = [
  ["Apa saja syarat KPR BTN?", "Umumnya KTP, KK, NPWP, slip gaji atau bukti usaha, rekening koran, dan dokumen pendukung sesuai hasil verifikasi bank."],
  ["Berapa DP yang perlu disiapkan?", "Besaran DP mengikuti tipe rumah, program yang berlaku, dan hasil analisis bank. Tim marketing dapat membantu membuat simulasi awal."],
  ["Apakah bisa booking unit?", "Bisa, selama unit masih tersedia. Status booking dikonfirmasi oleh tim marketing setelah data calon pembeli diterima."],
  ["Apakah harga bisa berubah?", "Harga dapat berubah mengikuti kebijakan developer, ketersediaan unit, dan program pembiayaan yang sedang berlaku."],
  ["Bagaimana proses akad?", "Setelah dokumen lengkap dan pengajuan disetujui bank, pembeli akan dijadwalkan untuk proses akad sesuai ketentuan KPR."],
  ["Apakah bisa pilih unit?", "Bisa memilih unit yang masih tersedia. Tim marketing akan membantu melihat posisi unit dan status terbaru di siteplan."]
];

export const developerCards = [
  { title: "Legalitas Jelas", icon: FileCheck },
  { title: "Tim Profesional", icon: Users },
  { title: "Proyek Berkembang", icon: Home },
  { title: "Layanan Konsultasi", icon: CheckCircle2 }
];

export const kprSteps = [
  { title: "Konsultasi Awal", icon: Users, text: "Diskusi kebutuhan rumah, kemampuan DP, dan estimasi cicilan." },
  { title: "Lengkapi Dokumen", icon: FileCheck, text: "Siapkan dokumen pribadi, pekerjaan, dan data pendukung." },
  { title: "Verifikasi Bank", icon: ShieldCheck, text: "Bank menilai kelayakan berdasarkan data dan kebijakan pembiayaan." },
  { title: "Akad & Serah Terima", icon: Clock, text: "Akad dilakukan setelah pengajuan disetujui dan unit siap sesuai jadwal." }
];
