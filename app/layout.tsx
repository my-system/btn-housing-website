import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { MobileBottomCta } from "@/components/MobileBottomCta";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--font-poppins" });

export const metadata: Metadata = {
  title: "Graha Asri Residence | Perumahan Subsidi KPR BTN",
  description: "Perumahan subsidi modern dengan lingkungan tertata, lokasi strategis, dan simulasi KPR BTN.",
  openGraph: {
    title: "Graha Asri Residence",
    description: "Hunian nyaman untuk keluarga Indonesia dengan KPR BTN.",
    images: ["/assets/social-media/og-image.jpg"]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body className={`${inter.variable} ${poppins.variable} bg-white font-body text-text antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <MobileBottomCta />
      </body>
    </html>
  );
}
