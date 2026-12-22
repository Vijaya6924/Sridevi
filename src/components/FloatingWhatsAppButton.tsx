import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';

export function FloatingWhatsAppButton() {
  const { t } = useLanguage();

  return (
    <a
      href={buildWhatsAppUrl(t.whatsapp.defaultMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsapp.floatingAria}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 h-12 sm:h-[3.15rem] px-4 sm:px-5 rounded-full bg-[#227A4E] text-white border border-[#D8B477]/70 hover:bg-[#1A623E] shadow-[0_10px_28px_-8px_rgba(34,122,78,0.45)] transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF5F8]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="text-sm font-medium whitespace-nowrap">{t.whatsapp.floatingLabel}</span>
    </a>
  );
}
