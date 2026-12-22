import { MessageCircle } from 'lucide-react';
import { BoutiqueImage } from './BoutiqueImage';
import { SERVICES, buildWhatsAppUrl } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';
import { SERVICES_TE } from '../i18n/catalogTranslations';

export function ServicesSection() {
  const { language, t } = useLanguage();

  return (
    <section id="services" className="bg-[#FFF5F8] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-14">
          <p className="text-[13px] tracking-[0.06em] text-[#8B652B] font-medium mb-3">
            {t.services.eyebrow}
          </p>
          <h2 className="font-display text-4xl md:text-[2.85rem] leading-[1.1] font-semibold text-[#C94F7C] text-balance">
            {t.services.heading}
          </h2>
          <p className="text-base text-[#633A4C] leading-relaxed mt-4">
            {t.services.description}
          </p>
        </div>

        {/* 3 Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-stretch">
          {SERVICES.map((service) => {
            const loc = language === 'te' ? SERVICES_TE[service.id] : null;
            const title = loc?.title ?? service.title;
            const subtitle = loc?.subtitle ?? service.subtitle;
            const description = loc?.description ?? service.description;
            const offerings = loc?.offerings ?? service.offerings;
            const imageAlt = loc?.imageAlt ?? service.imageAlt;
            const waMessage = loc?.whatsappMessage ?? service.whatsappMessage;

            return (
              <article
                key={service.id}
                className="group flex flex-col bg-[#FFFFFF] border border-[#E8C6D3] rounded-xl overflow-hidden transition-shadow duration-200 hover:shadow-[0_16px_38px_-20px_rgba(91,24,41,0.2)]"
              >
                <BoutiqueImage
                  src={service.image}
                  alt={imageAlt}
                  containerClassName="relative aspect-[4/5] w-full overflow-hidden bg-[#FCE8EF]"
                  className={`w-full h-full object-cover ${service.imagePosition ?? 'object-center'} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                  fallbackTitle={title}
                />

                <div className="flex flex-col flex-1 p-6 lg:p-7">
                  <p className="text-xs tracking-[0.06em] text-[#8B652B] font-medium mb-2 tabular-nums">
                    {service.index}. <span className="ml-1">{subtitle}</span>
                  </p>

                  <h3 className="font-display text-[1.75rem] leading-tight font-semibold text-[#C94F7C]">
                    {title}
                  </h3>

                  <p className="text-sm text-[#633A4C] leading-relaxed mt-3">
                    {description}
                  </p>

                  <ul className="mt-5 pt-4 border-t border-dashed border-[#D8B477]/45 space-y-1.5 text-sm text-[#4A2334]">
                    {offerings.map((item) => (
                      <li key={item} className="flex items-baseline gap-2.5">
                        <span
                          className="text-[#D8B477] text-xs select-none"
                          aria-hidden="true"
                        >
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6">
                    <a
                      href={buildWhatsAppUrl(waMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#C94F7C] border border-[#B53F6A]/35 hover:bg-[#B53F6A] hover:text-white hover:border-[#B53F6A] transition-colors rounded-xl whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C] focus-visible:ring-offset-2"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      {t.services.enquireCta}
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-10 text-xs text-[#7D5366]">
          {t.services.disclaimer}
        </p>
      </div>
    </section>
  );
}
