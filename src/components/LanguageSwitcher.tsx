import { useLanguage } from '../i18n/LanguageContext';

interface LanguageSwitcherProps {
  compact?: boolean;
}

export function LanguageSwitcher({ compact = false }: LanguageSwitcherProps) {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.switchLangAria}
      className={`inline-flex items-center rounded-full bg-[#FCE8EF]/90 border border-[#D8B477]/75 shadow-[0_4px_12px_-8px_rgba(201,79,124,0.35)] shrink-0 ${
        compact ? 'p-0.5 text-[11px]' : 'p-0.5 text-xs'
      }`}
    >
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        lang="en"
        className={`rounded-full font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C] ${
          compact ? 'px-2 py-1' : 'px-2.5 py-1'
        } ${
          language === 'en'
            ? 'bg-[#B53F6A] text-white shadow-sm'
            : 'text-[#633A4C] hover:text-[#C94F7C]'
        }`}
      >
        EN
      </button>
      <span aria-hidden="true" className="text-[#D8B477] select-none text-[10px] leading-none px-0.5">
        |
      </span>
      <button
        type="button"
        onClick={() => setLanguage('te')}
        aria-pressed={language === 'te'}
        lang="te"
        className={`rounded-full font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C] ${
          compact ? 'px-2 py-1' : 'px-2.5 py-1'
        } ${
          language === 'te'
            ? 'bg-[#B53F6A] text-white shadow-sm'
            : 'text-[#633A4C] hover:text-[#C94F7C]'
        }`}
      >
        తెలుగు
      </button>
    </div>
  );
}
