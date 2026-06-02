import { Calculator, Home, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/data";

export function MobileBottomCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/96 px-3 py-2 shadow-soft backdrop-blur lg:hidden">
      <div className="grid grid-cols-3 gap-2">
        <a href={whatsappLink} className="flex min-h-12 flex-col items-center justify-center rounded-xl bg-whatsapp text-[11px] font-bold text-white">
          <MessageCircle size={18} /> Chat
        </a>
        <a href="#unit-tersedia" className="flex min-h-12 flex-col items-center justify-center rounded-xl bg-soft text-[11px] font-bold text-primary">
          <Home size={18} /> Cek Unit
        </a>
        <a href="#kpr" className="flex min-h-12 flex-col items-center justify-center rounded-xl bg-deep text-[11px] font-bold text-white">
          <Calculator size={18} /> Simulasi
        </a>
      </div>
    </div>
  );
}
