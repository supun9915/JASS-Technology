import { MessageCircle } from "lucide-react";
import { whatsappLink } from "../data/site";

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Jass Technology on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
    >
      <span className="absolute inset-0 animate-pulseRing rounded-full bg-[#25D366]" aria-hidden="true" />
      <MessageCircle className="relative" />
    </a>
  );
}
