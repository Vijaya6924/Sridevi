import { useState, useEffect, useCallback, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, MessageCircle, Upload, RotateCcw, ArrowRight } from 'lucide-react';
import { BoutiqueImage } from './BoutiqueImage';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
  buildWhatsAppUrl,
} from '../data/studioData';

interface GallerySectionProps {
  onSelectStyle?: (garmentType: 'Blouse' | "Ladies' Dress" | "Girls' Frock", styleName: string) => void;
}

export function GallerySection({ onSelectStyle }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  // Client-side local preview map so Sridevi can preview her own actual photos inside any slot
  const [customPreviews, setCustomPreviews] = useState<Record<string, string>>({});
  const objectUrlsRef = useRef<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const urls = objectUrlsRef.current;
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const filteredItems =
    activeCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const selectedItem = selectedIndex !== null ? filteredItems[selectedIndex] : null;

  const closeModal = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeModal();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex, closeModal, showPrev, showNext]);

  const handleCategoryChange = (category: GalleryCategory) => {
    setActiveCategory(category);
    setSelectedIndex(null);
  };

  const handlePreviewFile = (itemId: string, file: File | undefined) => {
    if (!file || !file.type.startsWith('image/')) return;
    const previewUrl = URL.createObjectURL(file);
    objectUrlsRef.current.push(previewUrl);
    setCustomPreviews((prev) => ({ ...prev, [itemId]: previewUrl }));
  };

  const resetPreview = (itemId: string) => {
    setCustomPreviews((prev) => {
      const next = { ...prev };
      delete next[itemId];
      return next;
    });
  };

  return (
    <section
      id="designs"
      className="bg-[#FCE8EF]/60 py-20 md:py-28 border-t border-[#E8C6D3]/70"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header & Interactive Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <div className="max-w-xl">
            <p className="text-[13px] tracking-[0.06em] text-[#8B652B] font-medium mb-3">
              Design Inspiration
            </p>
            <h2 className="font-display text-4xl md:text-[2.85rem] leading-[1.1] font-semibold text-[#C94F7C] text-balance">
              Style Inspiration Gallery
            </h2>
            <p className="text-sm sm:text-base text-[#633A4C] leading-relaxed mt-3">
              Filter sample patterns for blouses, ladies&rsquo; dresses, frocks, and sleeve
              details. These are <span className="font-medium text-[#4A2334]">illustrative style inspiration images</span> — not completed customer orders.
            </p>
          </div>

          {/* Interactive category filter controls */}
          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-[#FFF5F8] border border-[#E8C6D3] rounded-xl self-start lg:self-end"
            role="tablist"
            aria-label="Filter design categories"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category.id)}
                  className={`px-3.5 py-2 text-xs sm:text-[13px] font-medium rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C] ${
                    isActive
                      ? 'bg-[#B53F6A] text-white'
                      : 'text-[#633A4C] hover:text-[#C94F7C] hover:bg-[#FCE8EF]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Gallery Grid */}
        <div
          key={activeCategory}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8 animate-soft-fade"
        >
          {filteredItems.map((item, idx) => {
            const displaySrc = customPreviews[item.id] ?? item.image;
            const isLocalPreview = Boolean(customPreviews[item.id]);

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className="group text-left flex flex-col bg-[#FFFFFF] border border-[#E8C6D3] rounded-xl overflow-hidden transition-shadow duration-200 hover:shadow-[0_14px_34px_-18px_rgba(91,24,41,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF5F8]"
              >
                <BoutiqueImage
                  src={displaySrc}
                  alt={isLocalPreview ? `Local preview photo for ${item.title}` : item.imageAlt}
                  containerClassName="relative aspect-[4/3] w-full overflow-hidden bg-[#FCE8EF]"
                  className={`w-full h-full object-cover ${item.imagePosition ?? 'object-center'} transition-transform duration-500 ease-out group-hover:scale-[1.035]`}
                  fallbackTitle={item.title}
                />

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-[#8B652B] font-medium">
                      {item.categoryLabel}
                      <span aria-hidden="true" className="mx-1.5 text-[#D8B477]">·</span>
                      <span className="text-[#7D5366] font-normal">
                        {isLocalPreview ? 'Local Preview' : 'Style Reference'}
                      </span>
                    </p>
                    <h3 className="font-display text-[1.45rem] font-semibold text-[#C94F7C] mt-1 leading-snug group-hover:underline underline-offset-4 decoration-[#D8B477]/70">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs text-[#7D5366] mt-3 pt-3 border-t border-dashed border-[#D8B477]/40">
                    Click to view details &amp; enquire
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {selectedItem && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#4A2334]/85 p-4 sm:p-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-4xl bg-[#FFF5F8] rounded-xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12 max-h-[92vh]"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close design viewer"
              className="absolute top-3 right-3 z-10 inline-flex items-center justify-center w-10 h-10 bg-[#FFF5F8]/95 text-[#4A2334] hover:bg-[#B53F6A] hover:text-white rounded-xl transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C]"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Lightbox Photo Panel */}
            <div className="md:col-span-7 relative bg-[#FCE8EF] flex items-center justify-center max-h-[50vh] md:max-h-[85vh] overflow-hidden">
              <img
                src={customPreviews[selectedItem.id] ?? selectedItem.image}
                alt={selectedItem.imageAlt}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover ${selectedItem.imagePosition ?? 'object-center'}`}
              />
              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous design"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 bg-[#FFF5F8]/90 text-[#4A2334] hover:bg-[#B53F6A] hover:text-white rounded-xl transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C]"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next design"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 bg-[#FFF5F8]/90 text-[#4A2334] hover:bg-[#B53F6A] hover:text-white rounded-xl transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C]"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Lightbox Details Panel */}
            <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
              <div>
                <p className="text-xs tracking-[0.06em] text-[#8B652B] font-medium">
                  {selectedItem.categoryLabel}
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span className="tabular-nums">
                    {selectedIndex + 1} / {filteredItems.length}
                  </span>
                </p>

                <h3
                  id="lightbox-title"
                  className="font-display text-3xl font-semibold text-[#C94F7C] mt-2 leading-tight"
                >
                  {selectedItem.title}
                </h3>

                <div className="stitch-rule w-16 my-5" aria-hidden="true" />

                <p className="text-sm text-[#633A4C] leading-relaxed">
                  {selectedItem.description}
                </p>

                <p className="text-xs text-[#7D5366] mt-4">
                  {customPreviews[selectedItem.id]
                    ? 'Showing a temporary local photo preview. Refreshing the page restores the default reference image.'
                    : selectedItem.details}
                </p>
              </div>

              <div className="mt-8 space-y-2.5">
                {onSelectStyle && (
                  <button
                    type="button"
                    onClick={() => {
                      const mappedType =
                        selectedItem.category === 'dresses'
                          ? "Ladies' Dress"
                          : selectedItem.category === 'frocks'
                            ? "Girls' Frock"
                            : 'Blouse';
                      onSelectStyle(mappedType, selectedItem.title);
                      closeModal();
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium bg-[#B53F6A] text-white hover:bg-[#9D325A] rounded-xl transition-colors"
                  >
                    Use in Stitching Enquiry
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                )}

                <a
                  href={buildWhatsAppUrl(
                    `Hello Sridevi Garu, I am interested in a style similar to "${selectedItem.title}" (${selectedItem.categoryLabel}). Please share stitching details.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#C94F7C] border border-[#B53F6A]/35 hover:bg-[#FCE8EF] hover:border-[#B53F6A] rounded-xl transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Enquire About This Style
                </a>

                <div className="pt-3 border-t border-dashed border-[#D8B477]/40 flex flex-wrap items-center justify-between gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(event) => {
                      handlePreviewFile(selectedItem.id, event.target.files?.[0]);
                      event.target.value = '';
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7D5366] hover:text-[#C94F7C] transition-colors"
                  >
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    Preview own photo here
                  </button>

                  {customPreviews[selectedItem.id] && (
                    <button
                      type="button"
                      onClick={() => resetPreview(selectedItem.id)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#C94F7C] hover:underline"
                    >
                      <RotateCcw className="w-3 h-3" aria-hidden="true" />
                      Reset
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
