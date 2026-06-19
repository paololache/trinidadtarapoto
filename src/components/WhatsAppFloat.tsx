import { MessageCircle } from "lucide-react";

const WHATSAPP_PHONE = "51942868247";
const WHATSAPP_MESSAGE = "Hola, quisiera separar una cita en Clínica Trinidad Tarapoto.";

const getWhatsAppUrl = () => {
  const text = encodeURIComponent(WHATSAPP_MESSAGE);
  if (typeof navigator !== "undefined" && /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)) {
    return `https://wa.me/${WHATSAPP_PHONE}?text=${text}`;
  }
  return `https://web.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${text}`;
};

const WhatsAppFloat = () => (
  <a
    href={getWhatsAppUrl()}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chatea con nosotros por WhatsApp"
    className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-[#25D366] text-white shadow-glow grid place-items-center hover:scale-110 transition-transform animate-fade-in"
  >
    <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-60 animate-ping" />
    <MessageCircle className="h-7 w-7 relative" />
  </a>
);

export default WhatsAppFloat;
