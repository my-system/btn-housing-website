"use client";

import Image from "next/image";
import { useState } from "react";
import { galleryImages } from "@/lib/data";
import { Container } from "./Container";
import { SectionTitle } from "./SectionTitle";
import { GalleryModal } from "./GalleryModal";

export function GallerySection({ filterable = false }: { filterable?: boolean }) {
  const categories = ["Semua", "Eksterior", "Interior", "Lingkungan", "Progress"];
  const [category, setCategory] = useState("Semua");
  const [selected, setSelected] = useState<{ src: string; title: string } | null>(null);
  const images = galleryImages.filter((image) => category === "Semua" || image.category === category);

  return (
    <section id="galeri" className="section-pad bg-light">
      <Container>
        <SectionTitle eyebrow="Galeri" title="Lihat Detail Rumah dan Lingkungan" text="Foto eksterior, interior, area belakang, dan progres kawasan untuk memberi gambaran yang lebih nyata." />
        {filterable ? (
          <div className="mb-7 flex flex-wrap justify-center gap-2">
            {categories.map((item) => (
              <button key={item} type="button" onClick={() => setCategory(item)} className={`rounded-full px-4 py-2 text-sm font-bold transition ${category === item ? "bg-primary text-white" : "bg-white text-slate-600 hover:bg-soft"}`}>{item}</button>
            ))}
          </div>
        ) : null}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((image) => (
            <button key={image.src} type="button" className="group relative h-72 overflow-hidden rounded-2xl bg-white text-left shadow-sm" onClick={() => setSelected(image)}>
              <Image src={image.src} alt={image.title} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/85 to-transparent p-5 font-heading text-lg font-bold text-white">{image.title}</span>
            </button>
          ))}
        </div>
      </Container>
      <GalleryModal image={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
