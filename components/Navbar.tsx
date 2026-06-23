"use client";

import { Menu, MessageCircle, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navItems, whatsappLink } from "@/lib/data";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition ${scrolled || open ? "bg-white/95 shadow-sm backdrop-blur" : "bg-white/10 backdrop-blur-sm"}`}>
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-xl bg-primary font-heading text-lg font-bold text-white">GA</span>
          <span className={`font-heading text-base font-bold leading-tight ${scrolled || open ? "text-deep" : "text-white drop-shadow"}`}>
            Graha Asri<br />Residence
          </span>
        </Link>
        <div className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className={`text-sm font-semibold transition hover:text-primary ${scrolled ? "text-slate-700" : "text-white"}`}>
              {item.label}
            </Link>
          ))}
        </div>
        <a href={whatsappLink} className="hidden items-center gap-2 rounded-xl bg-whatsapp px-4 py-3 text-sm font-bold text-white transition hover:bg-[#1fb85a] lg:inline-flex">
          <MessageCircle size={18} /> Hubungi Marketing
        </a>
        <button type="button" aria-label={open ? "Tutup menu" : "Buka menu"} aria-expanded={open} aria-controls="mobile-navigation" className={`grid size-11 place-items-center rounded-xl lg:hidden ${scrolled || open ? "bg-soft text-deep" : "bg-white/20 text-white"}`} onClick={() => setOpen((value) => !value)}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open ? (
        <div id="mobile-navigation" className="border-t border-slate-100 bg-white px-4 pb-5 shadow-soft lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-1 pt-3">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-soft" onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <a href={whatsappLink} className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp px-4 py-3 text-sm font-bold text-white">
              <MessageCircle size={18} /> Hubungi Marketing
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
