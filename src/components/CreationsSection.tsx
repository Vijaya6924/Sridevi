import { useState, useRef, useEffect } from 'react';
import { Upload, RotateCcw, ImagePlus, X } from 'lucide-react';
import { INITIAL_CREATION_SLOTS, type CreationSlot } from '../data/studioData';

export function CreationsSection() {
  const [slots, setSlots] = useState<CreationSlot[]>(INITIAL_CREATION_SLOTS);
  const [lightboxSlot, setLightboxSlot] = useState<CreationSlot | null>(null);
  const fileInputsRef = useRef<Record<string, HTMLInputElement | null>>({});
  const createdUrlsRef = useRef<string[]>([]);

  useEffect(() => {
    const urls = createdUrlsRef.current;
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  useEffect(() => {
    if (!lightboxSlot) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxSlot(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxSlot]);

  const handleUpload = (slotId: string, file: File | undefined) => {
    if (!file || !file.type.startsWith('image/')) return;
    const objectUrl = URL.createObjectURL(file);
    createdUrlsRef.current.push(objectUrl);

    setSlots((prev) =>
      prev.map((slot) =>
        slot.id === slotId
          ? {
              ...slot,
              imageSrc: objectUrl,
              caption: 'Uploaded locally for preview — replace in studioData.ts to publish permanently.',
            }
          : slot
      )
    );
  };

  const handleResetSlot = (slotId: string) => {
    const initial = INITIAL_CREATION_SLOTS.find((item) => item.id === slotId);
    if (!initial) return;
    setSlots((prev) => prev.map((slot) => (slot.id === slotId ? initial : slot)));
    if (lightboxSlot?.id === slotId) setLightboxSlot(null);
  };

  const handleCaptionChange = (slotId: string, caption: string) => {
    setSlots((prev) =>
      prev.map((slot) => (slot.id === slotId ? { ...slot, caption } : slot))
    );
  };

  return (
    <section
      id="creations"
      className="bg-[#F4ECE4] py-20 md:py-28 border-t border-[#E8C6D3]/70"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-[13px] tracking-[0.06em] text-[#8B652B] font-medium mb-3">
            Studio Portfolio
          </p>
          <h2 className="font-display text-4xl md:text-[2.85rem] leading-[1.1] font-semibold text-[#C94F7C] text-balance">
            Our Handmade Creations
          </h2>
          <p className="text-sm sm:text-base text-[#633A4C] leading-relaxed mt-3">
            This space is reserved exclusively for real photographs of Sridevi&rsquo;s
            completed stitching work. No sample or AI-generated images are presented as
            finished customer garments here.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {slots.map((slot) => {
            const hasPhoto = Boolean(slot.imageSrc);
            return (
              <article
                key={slot.id}
                className="flex flex-col bg-[#FFFFFF] border border-[#E8C6D3] rounded-xl overflow-hidden"
              >
                <input
                  ref={(el) => {
                    fileInputsRef.current[slot.id] = el;
                  }}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(event) => {
                    handleUpload(slot.id, event.target.files?.[0]);
                    event.target.value = '';
                  }}
                />

                {hasPhoto && slot.imageSrc ? (
                  <button
                    type="button"
                    onClick={() => setLightboxSlot(slot)}
                    className="relative aspect-[4/5] w-full overflow-hidden bg-[#FCE8EF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C] group"
                  >
                    <img
                      src={slot.imageSrc}
                      alt={slot.title}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputsRef.current[slot.id]?.click()}
                    className="aspect-[4/5] w-full p-6 flex flex-col items-center justify-center text-center bg-[#FFF5F8] border-b border-dashed border-[#D8B477]/55 hover:bg-[#FCE8EF]/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C94F7C]"
                  >
                    <span className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-dashed border-[#D8B477] text-[#8B652B] mb-4">
                      <ImagePlus className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
                    </span>
                    <p className="font-display text-xl font-semibold text-[#C94F7C] leading-snug">
                      Add Studio Photo
                    </p>
                    <p className="text-xs text-[#7D5366] mt-1.5 leading-relaxed max-w-[180px]">
                      Ready for real completed garment photography
                    </p>
                  </button>
                )}

                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-xs text-[#8B652B] font-medium">
                    {slot.categoryLabel}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-[#C94F7C] mt-1 leading-snug">
                    {slot.title}
                  </h3>

                  {hasPhoto ? (
                    <input
                      type="text"
                      value={slot.caption}
                      aria-label={`Caption for ${slot.title}`}
                      onChange={(event) => handleCaptionChange(slot.id, event.target.value)}
                      className="mt-2.5 w-full px-2.5 py-1.5 text-xs bg-[#FFF5F8] text-[#633A4C] border border-[#E8C6D3] rounded-xl focus:outline-none focus:border-[#B53F6A]"
                    />
                  ) : (
                    <p className="text-xs text-[#7D5366] leading-relaxed mt-2">
                      {slot.caption}
                    </p>
                  )}

                  <div className="mt-auto pt-4 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputsRef.current[slot.id]?.click()}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C94F7C] hover:underline underline-offset-4 py-1"
                    >
                      <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                      {hasPhoto ? 'Replace photo' : 'Upload photo'}
                    </button>

                    {hasPhoto && (
                      <button
                        type="button"
                        onClick={() => handleResetSlot(slot.id)}
                        className="inline-flex items-center gap-1 text-xs text-[#7D5366] hover:text-[#C94F7C] py-1"
                      >
                        <RotateCcw className="w-3 h-3" aria-hidden="true" />
                        Clear
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-8 text-xs text-[#7D5366] leading-relaxed max-w-3xl">
          Owner note: Uploading here previews photographs locally in your browser without
          saving to a server. To display completed work photos permanently for every
          visitor, save them in <code className="font-mono text-[11px]">/src/assets/images/</code> and add their paths inside <code className="font-mono text-[11px]">INITIAL_CREATION_SLOTS</code> in <code className="font-mono text-[11px]">src/data/studioData.ts</code>.
        </p>
      </div>

      {/* Creation Photo Viewer */}
      {lightboxSlot && lightboxSlot.imageSrc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#4A2334]/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxSlot.title}
          onClick={() => setLightboxSlot(null)}
        >
          <div
            className="relative max-w-2xl w-full bg-[#FFF5F8] rounded-xl overflow-hidden shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxSlot(null)}
              aria-label="Close photo viewer"
              className="absolute top-3 right-3 z-10 inline-flex items-center justify-center w-10 h-10 bg-[#FFF5F8]/95 text-[#4A2334] hover:bg-[#B53F6A] hover:text-white rounded-xl transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxSlot.imageSrc}
              alt={lightboxSlot.title}
              className="w-full max-h-[75vh] object-contain bg-[#4A2334]"
            />
            <div className="p-5">
              <p className="text-xs text-[#8B652B] font-medium">
                {lightboxSlot.categoryLabel}
              </p>
              <p className="font-display text-2xl font-semibold text-[#C94F7C] mt-0.5">
                {lightboxSlot.title}
              </p>
              <p className="text-xs text-[#633A4C] mt-1">{lightboxSlot.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
