import { WHY_CHOOSE_ITEMS } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';
import { WHY_CHOOSE_ITEMS_TE } from '../i18n/catalogTranslations';

export function WhyChooseSection() {
  const { language, t } = useLanguage();

  return (
    <section
      id="why-choose"
      className="bg-gradient-to-b from-[#FCE8EF] via-[#FFF5F8] to-[#FCE8EF] text-[#4A2334] border-y border-[#D8B477]/45 py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-[13px] tracking-[0.06em] text-[#8B652B] font-medium mb-3">
            {t.whyChoose.eyebrow}
          </p>
          <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.12] font-semibold text-[#C94F7C] text-balance">
            {t.whyChoose.heading}
          </h2>
          <p className="text-base text-[#633A4C] leading-relaxed mt-4 max-w-xl">
            {t.whyChoose.description}
          </p>
        </div>

        <div className="stitch-rule mt-10 mb-12" aria-hidden="true" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_ITEMS.map((item) => {
            const loc = language === 'te' ? WHY_CHOOSE_ITEMS_TE[item.number] : null;
            return (
              <div
                key={item.number}
                className="rounded-2xl bg-white/85 backdrop-blur-sm border border-[#D8B477]/45 p-6 shadow-[0_12px_28px_-18px_rgba(201,79,124,0.2)] hover:border-[#B53F6A]/45 hover:-translate-y-0.5 transition-[transform,border-color,box-shadow] duration-200 flex flex-col"
              >
                <span
                  className="w-7 h-[1.5px] bg-gradient-to-r from-[#D8B477] to-[#E8A0B5] mb-4"
                  aria-hidden="true"
                />
                <h3 className="font-display text-2xl font-semibold text-[#C94F7C] leading-snug">
                  {loc?.title ?? item.title}
                </h3>
                <p className="text-sm text-[#633A4C] leading-relaxed mt-2.5">
                  {loc?.description ?? item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
