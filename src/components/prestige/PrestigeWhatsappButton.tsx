import { MessageCircle } from "lucide-react";
import { getCopy, type Locale } from "@/content";
import { SITE_CONFIG } from "@/lib/site-config";

interface PrestigeWhatsappButtonProps {
  locale: Locale;
}

export function PrestigeWhatsappButton({ locale }: PrestigeWhatsappButtonProps) {
  const label = getCopy(locale).ui.contact.whatsapp;
  const number = SITE_CONFIG.contactPhone.replace(/\D/g, "");

  return (
    <a
      href={`https://wa.me/${number}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="group inline-flex h-12 w-12 items-center justify-center rounded-full bg-lux-ink text-lux-gold shadow-xl shadow-black/25 transition-transform hover:scale-105 dark:bg-lux-gold dark:text-lux-ink"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </a>
  );
}
