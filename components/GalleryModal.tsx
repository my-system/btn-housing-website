"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useEffect } from "react";

export function GalleryModal({ image, onClose }: { image: { src: string; title: string } | null; onClose: () => void }) {
  useEffect(() => {
    if (!image) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-slate-950/85 p-4" role="dialog" aria-modal="true" aria-label={`Preview ${image.title}`} onClick={onClose}>
      <button type="button" aria-label="Tutup preview" className="absolute right-5 top-5 grid size-11 place-items-center rounded-full bg-white text-deep" onClick={(event) => { event.stopPropagation(); onClose(); }}><X /></button>
      <div className="relative h-[78vh] w-full max-w-5xl overflow-hidden rounded-2xl bg-white" onClick={(event) => event.stopPropagation()}>
        <Image src={image.src} alt={image.title} fill sizes="(min-width: 1024px) 1024px, 100vw" className="object-contain" />
      </div>
    </div>
  );
}
