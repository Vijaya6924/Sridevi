import { ArrowRight, Phone } from 'lucide-react';
import { UPLOADED_LOGO_PATH } from './BrandMark';
import { HERO_SPECIALTIES, STUDIO_INFO } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';
import { HERO_SPECIALTIES_TE } from '../i18n/catalogTranslations';

export function HeroSection() {
  const { language, t } = useLanguage();
  const specialties = language === 'te' ? HERO_SPECIALTIES_TE : HERO_SPECIALTIES;

  return (
    <section
      id="home"
      className="bg-gradient-to-b from-[#FFF5F8] via-[#FCE8EF]/45 to-[#FFF5F8] pt-8 pb-12 md:pt-12 md:pb-16 overflow-hidden relative"
    >
      {/* Subtle delicate floral/peacock corner sheen — ultra lightweight CSS only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-40"
        style={{
          background:
            'radial-gradient(circle, rgba(232,160,181,0.35) 0%, rgba(216,180,119,0.12) 48%, transparent 72%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative">
        {/* Split-screen editorial hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Typographic Column */}
          <div className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-6">
            <p className="text-[13px] tracking-[0.06em] text-[#8B652B] font-medium mb-4">
              {STUDIO_INFO.name} <span aria-hidden="true" className="mx-1.5 text-[#D8B477]">·</span> {t.hero.locationLine}
            </p>

            <h1 className="font-display text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.08] font-semibold text-[#C94F7C] text-balance tracking-[-0.015em] max-w-xl">
              {t.hero.tagline}
            </h1>

            <p className="font-display italic text-xl sm:text-[1.75rem] text-[#4A2334] mt-4 leading-snug max-w-lg">
              {t.hero.subhead}
            </p>

            <p className="text-base text-[#633A4C] leading-relaxed mt-6 max-w-lg">
              {t.hero.introPrefix}{' '}
              <span className="font-semibold text-[#4A2334]">{STUDIO_INFO.name}</span>{' '}
              {t.hero.introMid}{' '}
              <span className="font-semibold text-[#4A2334]">
                {language === 'te' ? 'శ్రీదేవి' : STUDIO_INFO.owner}
              </span>
              {t.hero.introSuffix}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#design-blouse"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium bg-[#B53F6A] text-white hover:bg-[#9D325A] transition-colors rounded-full shadow-[0_10px_24px_-10px_rgba(201,79,124,0.55)] border border-[#D8B477]/50 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF5F8]"
              >
                {t.hero.ctaDesign3D}
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href="#trending-designs"
                className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-medium text-[#C94F7C] bg-white/85 border border-[#D8B477]/75 hover:bg-[#FCE8EF] hover:border-[#B53F6A]/60 transition-colors rounded-full shadow-[0_6px_16px_-10px_rgba(150,46,87,0.18)] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF5F8]"
              >
                {t.hero.ctaTrending}
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-[#D8B477]/45 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-[#7D5366]">
              <a
                href={STUDIO_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-[#4A2334] hover:text-[#C94F7C] font-medium transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#D8B477]" aria-hidden="true" />
                {STUDIO_INFO.phoneDisplay}
              </a>
              <span aria-hidden="true" className="hidden sm:inline text-[#D8B477]">·</span>
              <span>
                {t.hero.ownerLabel} {language === 'te' ? 'శ్రీదేవి' : STUDIO_INFO.owner}
              </span>
            </div>
          </div>

          {/* Right Official Uploaded Logo Showcase Column */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative w-full max-w-[580px] mx-auto">
              <div className="relative w-full overflow-hidden rounded-2xl bg-[#FFF5F8] border border-[#D8B477]/65 p-1.5 sm:p-2 shadow-[0_24px_54px_-22px_rgba(201,79,124,0.28)]">
                <img
                  src={UPLOADED_LOGO_PATH}
                  width={1536}
                  height={1024}
                  alt={t.hero.logoAlt}
                  className="block w-full h-auto aspect-[3/2] object-contain rounded-xl"
                />
              </div>
              <p className="mt-3 text-[11px] text-[#7D5366] text-center">
                {t.hero.logoCaption}
              </p>
            </div>
          </div>
        </div>

        {/* Full-width specialty strip below split hero */}
        <div className="mt-12 md:mt-16 pt-7 border-t border-[#D8B477]/50 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {specialties.map((item) => (
            <div
              key={item.label}
              className="rounded-xl bg-white/75 backdrop-blur-sm border border-[#E8A0B5]/35 px-4 py-3.5 shadow-[0_6px_18px_-14px_rgba(150,46,87,0.22)] space-y-1"
            >
              <p className="font-display text-xl font-semibold text-[#C94F7C] leading-tight">
                {item.label}
              </p>
              <p className="text-[13px] text-[#633A4C] leading-snug">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
