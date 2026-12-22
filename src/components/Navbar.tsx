import { useState, useEffect } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { LanguageSwitcher } from './LanguageSwitcher';
import { buildWhatsAppUrl, STUDIO_INFO } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';

export function Navbar() {
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { href: '#about', label: t.nav.about },
    { href: '#services', label: t.nav.services },
    { href: '#design-blouse', label: t.nav.designer },
    { href: '#trending-designs', label: t.nav.trending },
    { href: '#designs', label: t.nav.gallery },
    { href: '#contact', label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const whatsAppHref = buildWhatsAppUrl(t.whatsapp.defaultMessage);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FFF5F8]/95 backdrop-blur-md border-b border-[#D8B477]/55 shadow-[0_6px_24px_-16px_rgba(150,46,87,0.2)]'
          : 'bg-[#FFF5F8]/90 backdrop-blur-sm border-b border-[#E8A0B5]/40'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-[4.25rem] md:h-[5rem] flex items-center justify-between gap-3 lg:gap-6">
        {/* Zone 1: Exact Brand Logo */}
        <a
          href="#home"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF5F8] rounded-lg shrink-0"
          aria-label={t.brandHomeAria}
        >
          <BrandMark />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav className="hidden md:flex items-center gap-3.5 lg:gap-6" aria-label={t.nav.mainNavAria}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] lg:text-sm font-medium text-[#633A4C] hover:text-[#C94F7C] transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-gradient-to-r after:from-[#D8B477] after:to-[#C94F7C] hover:after:w-full after:transition-[width] after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language switcher + WhatsApp enquiry CTA */}
        <div className="hidden md:flex items-center gap-2.5 lg:gap-3 shrink-0">
          <LanguageSwitcher />
          <a
            href={whatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 lg:px-5 py-2.5 text-xs lg:text-sm font-medium bg-[#B53F6A] text-white hover:bg-[#9D325A] transition-colors rounded-full shadow-[0_8px_20px_-8px_rgba(201,79,124,0.5)] border border-[#D8B477]/45 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF5F8]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            {t.nav.whatsappEnquiry}
          </a>
        </div>

        {/* Mobile controls: visible language switcher + menu button */}
        <div className="md:hidden flex items-center gap-2 shrink-0">
          <LanguageSwitcher compact />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? t.nav.closeMenuAria : t.nav.openMenuAria}
            className="inline-flex items-center justify-center w-10 h-10 text-[#C94F7C] hover:bg-[#FCE8EF] rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="md:hidden bg-[#FFF5F8]/98 backdrop-blur-md border-t border-[#D8B477]/45 px-5 pt-3 pb-5 shadow-[0_12px_28px_-14px_rgba(150,46,87,0.2)]"
        >
          <nav className="flex flex-col" aria-label={t.nav.mobileNavAria}>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-[#4A2334] hover:text-[#C94F7C] border-b border-dashed border-[#D8B477]/45 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5">
            <a
              href={whatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium bg-[#B53F6A] text-white hover:bg-[#9D325A] rounded-full shadow-[0_8px_18px_-8px_rgba(201,79,124,0.45)] transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              {t.nav.whatsappEnquiry}
            </a>
            <a
              href={STUDIO_INFO.phoneHref}
              className="w-full inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#C94F7C] bg-white/85 border border-[#D8B477]/70 hover:bg-[#FCE8EF] rounded-full transition-colors tabular-nums"
            >
              {t.nav.callPrefix} {STUDIO_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
