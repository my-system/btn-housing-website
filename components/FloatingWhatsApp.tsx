import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/data";

export function FloatingWhatsApp() {
  return (
    <a href={whatsappLink} aria-label="Chat WhatsApp" className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-soft transition hover:scale-105">
      <MessageCircle size={27} />
    </a>
  );
}
