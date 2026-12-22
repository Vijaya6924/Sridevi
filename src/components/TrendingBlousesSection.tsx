import { useState } from 'react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { BoutiqueImage } from './BoutiqueImage';
import {
  TRENDING_BLOUSES_2026,
  TRENDING_CATEGORIES,
  type TrendingCategory,
} from '../data/trendingBlouses';
import type { BlouseDesignConfig } from '../blouse3d/types';
import { useLanguage } from '../i18n/LanguageContext';
import {
  TRENDING_BLOUSES_TE,
  TRENDING_CATEGORIES_TE,
} from '../i18n/catalogTranslations';

interface TrendingBlousesSectionProps {
  onSelectDesign: (config: BlouseDesignConfig, title: string) => void;
}

export function TrendingBlousesSection({
  onSelectDesign,
}: TrendingBlousesSectionProps) {
  const { language, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] =
    useState<TrendingCategory>('All');

  const filteredDesigns =
    selectedCategory === 'All'
      ? TRENDING_BLOUSES_2026
      : TRENDING_BLOUSES_2026.filter((d) => d.category === selectedCategory);

  const getCategoryLabel = (category: TrendingCategory) => {
    if (language === 'te') return TRENDING_CATEGORIES_TE[category];
    return category === 'All' ? t.trending.viewAll : category;
  };

  return (
    <section
      id="trending-designs"
      className="bg-[#FFFFFF] py-16 md:py-24 border-t border-[#E8C6D3]/70"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-9">
          <div className="max-w-2xl">
            <p className="text-[13px] tracking-[0.06em] text-[#8B652B] font-medium mb-2.5">
              {t.trending.eyebrow}
            </p>
            <h2 className="font-display text-4xl md:text-[3rem] leading-[1.08] font-semibold text-[#C94F7C] text-balance">
              {t.trending.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#633A4C] leading-relaxed mt-3">
              {t.trending.descriptionPrefix}{' '}
              <span className="font-medium text-[#4A2334]">{t.trending.descriptionButtonRef}</span>{' '}
              {t.trending.descriptionSuffix}
            </p>
          </div>
          {selectedCategory !== 'All' && (
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#C94F7C] border border-[#B53F6A]/35 hover:bg-[#FCE8EF] rounded-xl transition-colors whitespace-nowrap self-start md:self-auto"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              {t.trending.viewAllCount}
            </button>
          )}
        </div>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label={t.trending.filterAria}
          className="mb-9 overflow-x-auto pb-2"
        >
          <div className="flex items-center gap-2 min-w-max">
            {TRENDING_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-xl border transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C] ${
                    active
                      ? 'bg-[#B53F6A] text-white border-[#B53F6A]'
                      : 'bg-[#FFF5F8] text-[#633A4C] border-[#E8C6D3] hover:border-[#D8B477] hover:text-[#C94F7C]'
                  }`}
                >
                  {getCategoryLabel(category)}
                </button>
              );
            })}
          </div>
        </div>

        {/* 16 Unique Blouse Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredDesigns.map((item) => {
            const loc = language === 'te' ? TRENDING_BLOUSES_TE[item.id] : null;
            const displayName = loc?.name ?? item.name;
            const displayCategory =
              language === 'te' ? TRENDING_CATEGORIES_TE[item.category] : item.category;
            const displayCompat = loc?.fabricCompatibility ?? item.fabricCompatibility;
            const displayAlt = loc?.imageAlt ?? item.imageAlt;

            return (
              <article
                key={item.id}
                className="flex flex-col bg-[#FFF5F8] border border-[#E8C6D3] rounded-xl overflow-hidden group transition-[border-color,box-shadow] duration-200 hover:border-[#D8B477] hover:shadow-[0_14px_30px_-18px_rgba(91,24,41,0.28)]"
              >
                <div className="overflow-hidden bg-[#FCE8EF]">
                  <BoutiqueImage
                    src={item.image}
                    alt={displayAlt}
                    containerClassName="relative w-full aspect-[3/4] overflow-hidden bg-[#FCE8EF]"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    fallbackTitle={displayName}
                  />
                </div>

                <div className="flex-1 flex flex-col p-4">
                  <p className="text-[11px] font-medium text-[#8B652B] tracking-[0.03em]">
                    {displayCategory}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-[#C94F7C] mt-1 leading-snug">
                    {displayName}
                  </h3>
                  <p className="text-xs text-[#7D5366] mt-1.5 leading-relaxed">
                    {t.trending.compatiblePrefix} {displayCompat}
                  </p>

                  <div className="mt-auto pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectDesign(item.presetConfig, item.id)}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-medium bg-[#B53F6A] text-white hover:bg-[#9D325A] rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C]"
                    >
                      {t.trending.selectCta}
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-7 text-[11px] text-[#7D5366] leading-relaxed">
          {t.trending.disclaimer}
        </p>
      </div>
    </section>
  );
}
