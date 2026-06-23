"use client";

import Image from "next/image";
import { X } from "lucide-react";

export function GalleryModal({ image, onClose }: { image: { src: string; title: string } | null; onClose: () => void }) {
  if (!image) return null;
  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-slate-950/85 p-4" onClick={onClose}>
      <button aria-label="Tutup preview" className="absolute right-5 top-5 grid size-11 place-items-center rounded-full bg-white text-deep" onClick={onClose}><X /></button>
      <div className="relative h-[78vh] w-full max-w-5xl overflow-hidden rounded-2xl bg-white" onClick={(e) => e.stopPropagation()}>
        <Image src={image.src} alt={image.title} fill sizes="(min-width: 1024px) 1024px, 100vw" className="object-contain" />
      </div>
    </div>
  );
}
