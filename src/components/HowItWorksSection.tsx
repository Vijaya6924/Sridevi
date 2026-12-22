import { HOW_IT_WORKS_STEPS } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';
import { HOW_IT_WORKS_TE } from '../i18n/catalogTranslations';

export function HowItWorksSection() {
  const { language, t } = useLanguage();

  return (
    <section
      id="how-it-works"
      className="bg-[#FFF5F8] py-20 md:py-24 border-t border-[#E8C6D3]/70"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-[13px] tracking-[0.06em] text-[#8B652B] font-medium mb-3">
            {t.howItWorks.eyebrow}
          </p>
          <h2 className="font-display text-4xl md:text-[2.75rem] leading-[1.1] font-semibold text-[#C94F7C] text-balance">
            {t.howItWorks.heading}
          </h2>
          <p className="text-sm sm:text-base text-[#633A4C] leading-relaxed mt-3">
            {t.howItWorks.description}
          </p>
        </div>

        {/* 5-step responsive horizontal flow with dashed running-stitch line */}
        <ol className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
          {HOW_IT_WORKS_STEPS.map((step, idx) => {
            const loc = language === 'te' ? HOW_IT_WORKS_TE[step.number] : null;
            return (
              <li
                key={step.number}
                className="relative flex flex-col pt-4 lg:pt-0"
              >
                {/* Subtle gold running-stitch connector on desktop */}
                {idx < HOW_IT_WORKS_STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden lg:block absolute top-[1.35rem] left-12 right-[-1.25rem] border-t border-dashed border-[#D8B477]/65"
                  />
                )}

                <span className="relative z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#FFFFFF] border border-[#D8B477]/70 font-display text-lg font-semibold text-[#C94F7C] tabular-nums mb-5">
                  {step.number}
                </span>

                <h3 className="font-display text-[1.4rem] font-semibold text-[#C94F7C] leading-snug">
                  {loc?.title ?? step.title}
                </h3>

                <p className="text-sm text-[#633A4C] leading-relaxed mt-2">
                  {loc?.description ?? step.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
