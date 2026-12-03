import { MessageCircle } from "lucide-react";

import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { site, whatsappLink } from "@/lib/site";

export function WhatsAppButton({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const message =
    locale === "id"
      ? "Halo PT Hardo Soloplast, saya ingin bertanya tentang produk dan penawaran."
      : "Hello PT Hardo Soloplast, I would like to ask about products and quotations.";

  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${t.actions.whatsapp} — ${site.whatsappDisplay}`}
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-3 py-3 text-white shadow-card transition hover:bg-[#1ebe5b] sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-6 w-6" aria-hidden />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap pr-0 text-sm font-semibold transition-all duration-300 group-hover:max-w-[12rem] group-hover:pr-2 sm:inline">
        {t.actions.whatsapp}
      </span>
    </a>
  );
}
