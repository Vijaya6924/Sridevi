import { useState } from 'react';
import { Scissors } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface BoutiqueImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'lazy' | 'eager';
  fallbackTitle?: string;
}

export function BoutiqueImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = 'relative overflow-hidden bg-[#FCE8EF]',
  loading = 'lazy',
  fallbackTitle,
}: BoutiqueImageProps) {
  const { t } = useLanguage();
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`${containerClassName} flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#FCE8EF] via-[#FFF5F8] to-[#FCE8EF]`}
        role="img"
        aria-label={alt}
      >
        <Scissors className="w-7 h-7 text-[#D8B477] mb-3 stroke-[1.4]" aria-hidden="true" />
        <p className="font-display text-lg text-[#C94F7C]">
          {fallbackTitle ?? 'Sridevi Classy & Stylish Boutique'}
        </p>
        <p className="text-xs text-[#7D5366] mt-1">{t.imageUnavailable}</p>
      </div>
    );
  }

  return (
    <div className={containerClassName}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
    </div>
  );
}
