import { MessageCircle } from "lucide-react";

interface WhatsAppButtonProps {
  readonly phoneNumber?: string;
  readonly message?: string;
}

export function WhatsAppButton({
  phoneNumber = "5511999999999",
  message = "Olá! Gostaria de agendar uma consultoria com a Act Sistemas.",
}: WhatsAppButtonProps) {
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <aside aria-label="Atendimento via WhatsApp" className="fixed bottom-6 right-6 z-40">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com um especialista no WhatsApp"
        className="group flex h-14 w-14 items-center justify-center rounded-full bg-theme-accent text-theme-cta-text shadow-xl shadow-black/40 transition-all duration-300 hover:scale-105 hover:bg-theme-hover focus:outline-none focus:ring-2 focus:ring-theme-accent focus:ring-offset-2 focus:ring-offset-theme-bg"
      >
        <MessageCircle className="h-7 w-7 transition-transform group-hover:scale-110" />
      </a>
    </aside>
  );
}

export default WhatsAppButton;
