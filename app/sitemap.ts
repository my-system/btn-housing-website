import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

const routes = ["", "/studio", "/tipe-rumah", "/lokasi", "/siteplan", "/galeri", "/kpr-btn", "/progress", "/kontak"];
const lastModified = new Date("2026-06-23");

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8
  }));
}
