import { Mail, MessageCircle, Phone } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { STUDIO_INFO, buildWhatsAppUrl } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';

const INFOMITS_EMAIL = 'infomits.team@gmail.com';
const INFOMITS_MAILTO = `mailto:${INFOMITS_EMAIL}`;

export function Footer() {
  const { language, t } = useLanguage();
  const infomitsEnquiryMailto = `mailto:${INFOMITS_EMAIL}?subject=${encodeURIComponent(
    t.infomits.mailSubject
  )}`;

  return (
    <footer className="bg-gradient-to-b from-[#FCE8EF] to-[#F8DAE5] text-[#4A2334] border-t border-[#D8B477]/60 pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              aria-label={t.brandHomeAria}
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C] rounded-xl"
            >
              <BrandMark layout="stacked" />
            </a>
            <p className="font-display italic text-lg text-[#8B652B] mt-4">
              {t.footer.tagline}
            </p>
            <p className="text-sm text-[#633A4C] leading-relaxed mt-3 max-w-sm">
              {t.footer.ownerPrefix}{' '}
              <span className="text-[#4A2334] font-semibold">
                {language === 'te' ? 'శ్రీదేవి' : STUDIO_INFO.owner}
              </span>
              . {t.footer.description}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs tracking-[0.08em] text-[#8B652B] font-semibold mb-4 font-sans">
              {t.footer.quickLinksHeading}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#633A4C]">
              <li>
                <a href="#about" className="hover:text-[#C94F7C] transition-colors">
                  {t.footer.linkAbout}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#C94F7C] transition-colors">
                  {t.footer.linkServices}
                </a>
              </li>
              <li>
                <a href="#design-blouse" className="hover:text-[#C94F7C] transition-colors">
                  {t.footer.linkDesigner}
                </a>
              </li>
              <li>
                <a href="#trending-designs" className="hover:text-[#C94F7C] transition-colors">
                  {t.footer.linkTrending}
                </a>
              </li>
              <li>
                <a href="#designs" className="hover:text-[#C94F7C] transition-colors">
                  {t.footer.linkGallery}
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-[#C94F7C] transition-colors">
                  {t.footer.linkHowItWorks}
                </a>
              </li>
              <li>
                <a href="#measurements" className="hover:text-[#C94F7C] transition-colors">
                  {t.footer.linkMeasurements}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#C94F7C] transition-colors">
                  {t.footer.linkContact}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h3 className="text-xs tracking-[0.08em] text-[#8B652B] font-semibold mb-4 font-sans">
              {t.footer.visitContactHeading}
            </h3>
            <address className="not-italic text-sm text-[#633A4C] leading-relaxed space-y-0.5">
              {t.contact.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
              <a
                href={STUDIO_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-[#4A2334] font-medium hover:text-[#C94F7C] transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#C94F7C]" aria-hidden="true" />
                {STUDIO_INFO.phoneDisplay}
              </a>
              <a
                href={buildWhatsAppUrl(t.whatsapp.defaultMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#C94F7C] font-medium hover:text-[#4A2334] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="stitch-rule" aria-hidden="true" />

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#7D5366]">
          <p>&copy; {new Date().getFullYear()} {STUDIO_INFO.name}. {t.footer.copyrightSuffix}</p>
          <p>{t.footer.exclusivelyLine}</p>
        </div>

        {/* Subtle Website Credit & Lead Generation — Clearly Separated from Primary Brand */}
        <div className="stitch-rule mt-7" aria-hidden="true" />
        <div className="pt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          {/* Developer Credit */}
          <div className="text-center md:text-left">
            <p className="text-[11px] tracking-[0.06em] text-[#8B652B]">
              {t.infomits.creditLabel}
            </p>
            <p className="font-display text-lg font-semibold tracking-[0.08em] text-[#4A2334] mt-0.5 leading-snug">
              INFOMITS TECHNOLOGIES
            </p>
            <p className="text-xs italic text-[#7D5366] mt-0.5">
              {t.infomits.tagline}
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-1.5 text-xs">
              <a
                href={INFOMITS_MAILTO}
                className="inline-flex items-center gap-1.5 text-[#633A4C] hover:text-[#B53F6A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C] rounded-sm"
              >
                <Mail className="w-3.5 h-3.5 text-[#8B652B] shrink-0" aria-hidden="true" />
                {INFOMITS_EMAIL}
              </a>
              <span aria-hidden="true" className="hidden sm:inline text-[#D8B477]">·</span>
              <a
                href={infomitsEnquiryMailto}
                className="text-[#8B652B] hover:text-[#B53F6A] font-medium underline underline-offset-4 decoration-[#D8B477]/70 hover:decoration-[#B53F6A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C] rounded-sm"
              >
                {t.infomits.buildLink}
              </a>
            </div>
          </div>

          {/* Subtle Business Website Lead Generation */}
          <div className="rounded-xl bg-white/60 border border-[#D8B477]/45 px-4 py-3.5 flex flex-col sm:flex-row sm:items-center gap-3 md:max-w-lg text-center sm:text-left">
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-[#4A2334]">
                {t.infomits.leadHeading}
              </p>
              <p className="text-[11px] text-[#633A4C] mt-0.5 leading-relaxed">
                {t.infomits.leadDescription}
              </p>
            </div>
            <a
              href={infomitsEnquiryMailto}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium text-[#B53F6A] bg-white/90 border border-[#D8B477]/75 hover:bg-[#FFF5F8] hover:border-[#B53F6A]/60 rounded-full transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C]"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              {t.infomits.contactButton}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
