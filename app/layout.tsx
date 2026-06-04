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
  metadataBase: new URL("https://btn-housing-website.vercel.app"),
  applicationName: "Graha Asri Residence",
  title: {
    default: "Graha Asri Residence | Website Perumahan KPR BTN",
    template: "%s | Graha Asri Residence"
  },
  description: "Website perumahan KPR BTN dengan tipe rumah, siteplan, simulasi cicilan, progress pembangunan, galeri, dan konsultasi marketing.",
  keywords: [
    "Graha Asri Residence",
    "perumahan KPR BTN",
    "rumah subsidi",
    "simulasi cicilan rumah",
    "siteplan perumahan",
    "website perumahan"
  ],
  authors: [{ name: "Yusuf Darwis" }],
  creator: "Yusuf Darwis",
  alternates: {
    canonical: "/"
  },
  robots: {
    index: true,
    follow: true
  },
  icons: {
    icon: "/favicon.svg"
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://btn-housing-website.vercel.app/",
    siteName: "Graha Asri Residence",
    title: "Graha Asri Residence | Website Perumahan KPR BTN",
    description: "Landing page properti untuk calon pembeli rumah pertama: tipe rumah, KPR BTN, siteplan, lokasi, galeri, progress, dan CTA WhatsApp marketing.",
    images: [
      {
        url: "/assets/social-media/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Preview Graha Asri Residence untuk perumahan KPR BTN"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Graha Asri Residence | Website Perumahan KPR BTN",
    description: "Website perumahan KPR BTN dengan tipe rumah, siteplan, simulasi cicilan, progress, galeri, dan konsultasi marketing.",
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
