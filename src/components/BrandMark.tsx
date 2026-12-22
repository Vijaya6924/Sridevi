interface BrandMarkProps {
  layout?: 'inline' | 'stacked';
}

export const UPLOADED_LOGO_PATH = '/brand/sridevi-logo.png';

/**
 * Renders the exact original uploaded Sridevi Classy & Stylish Boutique logo image.
 * Preserves original 1536x1024 (3:2) aspect ratio with object-contain; no HTML/CSS text recreation.
 */
export function BrandMark({ layout = 'inline' }: BrandMarkProps) {
  if (layout === 'stacked') {
    return (
      <img
        src={UPLOADED_LOGO_PATH}
        width={1536}
        height={1024}
        alt="Sridevi Classy & Stylish Boutique – Tailoring with Elegance"
        className="block h-32 sm:h-36 md:h-40 w-auto max-w-full object-contain rounded-2xl border border-[#D8B477]/55 shadow-[0_12px_28px_-14px_rgba(201,79,124,0.24)]"
        decoding="async"
      />
    );
  }

  return (
    <img
      src={UPLOADED_LOGO_PATH}
      width={1536}
      height={1024}
      alt="Sridevi Classy & Stylish Boutique – Tailoring with Elegance"
      className="block h-12 sm:h-14 md:h-[3.75rem] w-auto max-w-none object-contain rounded-lg"
      decoding="async"
    />
  );
}
