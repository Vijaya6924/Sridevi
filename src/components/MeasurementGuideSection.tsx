import { useState, type FormEvent } from 'react';
import {
  Ruler,
  MessageCircle,
  RotateCcw,
  CheckCircle2,
} from 'lucide-react';
import {
  CUSTOM_MEASURE_FIELDS,
  MEASURE_STEPS,
  STANDARD_SIZE_TABLES,
  formatDimension,
  type MeasureGarment,
  type MeasureUnit,
} from '../data/measurementData';
import { MeasurementDiagram } from './MeasurementDiagram';
import { buildWhatsAppUrl } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';
import {
  AGE_RANGE_TE,
  CUSTOM_MEASURE_FIELDS_TE,
  MEASURE_STEPS_TE,
  SIZE_TABLE_CAPTIONS_TE,
  SIZE_TABLE_COLUMNS_TE,
} from '../i18n/catalogTranslations';

type GuideMode = 'standard' | 'custom';

export function MeasurementGuideSection() {
  const { language, t } = useLanguage();
  const [garment, setGarment] = useState<MeasureGarment>('blouse');
  const [mode, setMode] = useState<GuideMode>('standard');
  const [unit, setUnit] = useState<MeasureUnit>('in');

  // Custom measurement sheet state per garment
  const [customerName, setCustomerName] = useState('');
  const [fitPreference, setFitPreference] = useState<'Snug' | 'Comfortable' | 'Slightly Loose'>('Comfortable');
  const [measureSource, setMeasureSource] = useState<'Body measurements' | 'Sample garment laid flat'>('Body measurements');
  const [values, setValues] = useState<Record<string, string>>({});
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<boolean>(false);
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  const garmentTabs: { id: MeasureGarment; label: string }[] = [
    { id: 'blouse', label: t.measurements.tabBlouse },
    { id: 'dress', label: t.measurements.tabDress },
    { id: 'frock', label: t.measurements.tabFrock },
  ];

  const sizeTable = STANDARD_SIZE_TABLES[garment];
  const steps = MEASURE_STEPS[garment];
  const fields = CUSTOM_MEASURE_FIELDS[garment];

  const garmentDisplayName =
    garment === 'blouse'
      ? t.measurements.displayBlouse
      : garment === 'dress'
        ? t.measurements.displayDress
        : t.measurements.displayFrock;

  const sourceLabel = (val: 'Body measurements' | 'Sample garment laid flat') =>
    val === 'Body measurements' ? t.measurements.sourceBody : t.measurements.sourceGarment;

  const fitLabel = (val: 'Snug' | 'Comfortable' | 'Slightly Loose') =>
    val === 'Snug'
      ? t.measurements.fitSnug
      : val === 'Slightly Loose'
        ? t.measurements.fitSlightlyLoose
        : t.measurements.fitComfortable;

  const handleFieldChange = (key: string, val: string) => {
    setValues((prev) => ({ ...prev, [key]: val }));
    if (formError) setFormError(false);
    if (preparedUrl) setPreparedUrl(null);
  };

  const handleClear = () => {
    setValues({});
    setNotes('');
    setFormError(false);
    setPreparedUrl(null);
  };

  const handleSubmitCustom = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const entered = fields.filter((f) => (values[f.key] ?? '').trim().length > 0);
    if (entered.length === 0) {
      setFormError(true);
      return;
    }

    const unitLabel = unit === 'in' ? t.measurements.unitWordIn : t.measurements.unitWordCm;
    const msg = t.measurements.whatsappMessage({
      customerName: customerName.trim(),
      garment: garmentDisplayName,
      unitLabel,
      source: sourceLabel(measureSource),
      fit: fitLabel(fitPreference),
      items: entered.map((field) => ({
        label:
          language === 'te'
            ? (CUSTOM_MEASURE_FIELDS_TE[garment][field.key]?.label ?? field.label)
            : field.label,
        value: values[field.key].trim(),
      })),
      notes: notes.trim(),
    });

    const url = buildWhatsAppUrl(msg);
    setPreparedUrl(url);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <section
      id="measurements"
      className="bg-[#FFF5F8] py-20 md:py-28 border-t border-[#E8C6D3]/70"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header & Top Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <div className="max-w-2xl">
            <p className="text-[13px] tracking-[0.06em] text-[#8B652B] font-medium mb-3">
              {t.measurements.eyebrow}
            </p>
            <h2 className="font-display text-4xl md:text-[2.85rem] leading-[1.1] font-semibold text-[#C94F7C] text-balance">
              {t.measurements.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#633A4C] leading-relaxed mt-3">
              {t.measurements.description}
            </p>
          </div>

          {/* Unit Toggle */}
          <div className="flex flex-wrap items-center gap-3 self-start lg:self-end">
            <div
              className="inline-flex items-center p-1 bg-[#FCE8EF] border border-[#E8C6D3] rounded-xl"
              role="group"
              aria-label={t.measurements.unitsAria}
            >
              <button
                type="button"
                onClick={() => setUnit('in')}
                aria-pressed={unit === 'in'}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-xl transition-colors ${
                  unit === 'in'
                    ? 'bg-[#B53F6A] text-white'
                    : 'text-[#633A4C] hover:text-[#C94F7C]'
                }`}
              >
                {t.measurements.inchesBtn}
              </button>
              <button
                type="button"
                onClick={() => setUnit('cm')}
                aria-pressed={unit === 'cm'}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-xl transition-colors ${
                  unit === 'cm'
                    ? 'bg-[#B53F6A] text-white'
                    : 'text-[#633A4C] hover:text-[#C94F7C]'
                }`}
              >
                {t.measurements.cmBtn}
              </button>
            </div>
          </div>
        </div>

        {/* Garment Tabs + Mode Toggle Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-dashed border-[#D8B477]/50 mb-10">
          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-[#FCE8EF] border border-[#E8C6D3] rounded-xl self-start"
            role="tablist"
            aria-label={t.measurements.garmentTabAria}
          >
            {garmentTabs.map((tab) => {
              const active = garment === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setGarment(tab.id);
                    setFormError(false);
                    setPreparedUrl(null);
                  }}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-xl transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C] ${
                    active
                      ? 'bg-[#B53F6A] text-white'
                      : 'text-[#633A4C] hover:text-[#C94F7C] hover:bg-[#FFF5F8]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 bg-[#FFFFFF] border border-[#E8C6D3] rounded-xl self-start"
            role="tablist"
            aria-label={t.measurements.modeTabAria}
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'standard'}
              onClick={() => setMode('standard')}
              className={`px-3.5 py-2 text-xs sm:text-[13px] font-medium rounded-xl transition-colors whitespace-nowrap ${
                mode === 'standard'
                  ? 'bg-[#FCE8EF] text-[#C94F7C]'
                  : 'text-[#7D5366] hover:text-[#C94F7C]'
              }`}
            >
              {t.measurements.modeStandard}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'custom'}
              onClick={() => setMode('custom')}
              className={`px-3.5 py-2 text-xs sm:text-[13px] font-medium rounded-xl transition-colors whitespace-nowrap ${
                mode === 'custom'
                  ? 'bg-[#FCE8EF] text-[#C94F7C]'
                  : 'text-[#7D5366] hover:text-[#C94F7C]'
              }`}
            >
              {t.measurements.modeCustom}
            </button>
          </div>
        </div>

        {/* Main 2-column content: Visual Guide + Active Chart / Custom Sheet */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Numbered Visual Measuring Diagram & Steps */}
          <aside className="lg:col-span-4 bg-[#FFFFFF] border border-[#E8C6D3] rounded-xl p-6">
            <div className="flex items-center gap-2 text-xs tracking-[0.06em] text-[#8B652B] font-medium mb-4">
              <Ruler className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              {t.measurements.howToMeasurePrefix} {garmentDisplayName}
            </div>

            <div className="py-3 bg-[#FFF5F8] border border-dashed border-[#D8B477]/50 rounded-xl mb-5">
              <MeasurementDiagram garment={garment} />
            </div>

            <ol className="space-y-3 text-sm">
              {steps.map((step) => {
                const loc = language === 'te' ? MEASURE_STEPS_TE[garment][step.num] : null;
                return (
                  <li key={step.num} className="flex items-start gap-3">
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#B53F6A] text-white text-[11px] font-semibold shrink-0 mt-0.5 tabular-nums">
                      {step.num}
                    </span>
                    <div>
                      <p className="font-medium text-[#4A2334] leading-snug">
                        {loc?.label ?? step.label}
                      </p>
                      <p className="text-xs text-[#7D5366] leading-relaxed mt-0.5">
                        {loc?.tip ?? step.tip}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </aside>

          {/* Right: Standard Size Table OR Interactive Custom Measurement Sheet */}
          <div className="lg:col-span-8">
            {mode === 'standard' ? (
              <div className="bg-[#FFFFFF] border border-[#E8C6D3] rounded-xl p-5 sm:p-7 animate-soft-fade">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#C94F7C]">
                    {language === 'te' ? SIZE_TABLE_CAPTIONS_TE[garment] : sizeTable.caption}
                  </h3>
                  <span className="text-xs text-[#7D5366]">
                    {t.measurements.valuesShownPrefix}{' '}
                    {unit === 'in' ? t.measurements.unitWordIn : t.measurements.unitWordCm}
                  </span>
                </div>

                <div className="overflow-x-auto -mx-2 px-2">
                  <table className="w-full min-w-[540px] text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-[#B53F6A]/25 text-left">
                        {sizeTable.columns.map((col) => (
                          <th
                            key={col.key}
                            scope="col"
                            className="py-3 pr-4 text-xs font-semibold tracking-[0.03em] text-[#C94F7C] whitespace-nowrap"
                          >
                            {language === 'te' ? (SIZE_TABLE_COLUMNS_TE[col.key] ?? col.label) : col.label}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-dashed divide-[#D9CBBA]">
                      {sizeTable.rows.map((row) => (
                        <tr
                          key={String(row.size)}
                          className="hover:bg-[#FFF5F8] transition-colors"
                        >
                          {sizeTable.columns.map((col, idx) => {
                            const rawVal = row[col.key];
                            const cellVal =
                              idx === 0 && language === 'te' && typeof rawVal === 'string'
                                ? (AGE_RANGE_TE[rawVal] ?? rawVal)
                                : formatDimension(rawVal, unit);
                            return (
                              <td
                                key={col.key}
                                className={`py-3 pr-4 tabular-nums whitespace-nowrap ${
                                  idx === 0
                                    ? 'font-semibold text-[#C94F7C]'
                                    : 'text-[#633A4C]'
                                }`}
                              >
                                {cellVal}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-6 pt-5 border-t border-dashed border-[#D8B477]/45 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#7D5366] leading-relaxed max-w-lg">
                    {t.measurements.standardNote}
                  </p>
                  <button
                    type="button"
                    onClick={() => setMode('custom')}
                    className="px-5 py-2.5 text-xs sm:text-sm font-medium bg-[#B53F6A] text-white hover:bg-[#9D325A] rounded-xl transition-colors whitespace-nowrap shrink-0"
                  >
                    {t.measurements.enterCustomBtn}
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmitCustom}
                noValidate
                className="bg-[#FFFFFF] border border-[#E8C6D3] rounded-xl p-5 sm:p-7 animate-soft-fade"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#C94F7C]">
                      {t.measurements.customHeading(garmentDisplayName)}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#7D5366] mt-1">
                      {t.measurements.customIntroPrefix}{' '}
                      <span className="font-medium text-[#4A2334]">
                        {unit === 'in' ? t.measurements.unitWordIn : t.measurements.unitWordCm}
                      </span>{' '}
                      {t.measurements.customIntroSuffix}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleClear}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7D5366] hover:text-[#C94F7C] py-1"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    {t.measurements.clearBtn}
                  </button>
                </div>

                {/* Top Meta Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  <div>
                    <label
                      htmlFor="measure-name"
                      className="block text-xs font-medium text-[#4A2334] mb-1.5"
                    >
                      {t.measurements.customerNameLabel}
                    </label>
                    <input
                      id="measure-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={t.measurements.customerNamePlaceholder}
                      className="w-full px-3 py-2 text-sm bg-[#FFF5F8] border border-[#D9CBBA] rounded-xl focus:outline-none focus:border-[#B53F6A]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="measure-source"
                      className="block text-xs font-medium text-[#4A2334] mb-1.5"
                    >
                      {t.measurements.measuredFromLabel}
                    </label>
                    <select
                      id="measure-source"
                      value={measureSource}
                      onChange={(e) =>
                        setMeasureSource(
                          e.target.value as 'Body measurements' | 'Sample garment laid flat'
                        )
                      }
                      className="w-full px-3 py-2 text-sm bg-[#FFF5F8] border border-[#D9CBBA] rounded-xl focus:outline-none focus:border-[#B53F6A]"
                    >
                      <option value="Body measurements">{t.measurements.sourceBody}</option>
                      <option value="Sample garment laid flat">{t.measurements.sourceGarment}</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="fit-pref"
                      className="block text-xs font-medium text-[#4A2334] mb-1.5"
                    >
                      {t.measurements.fitPreferenceLabel}
                    </label>
                    <select
                      id="fit-pref"
                      value={fitPreference}
                      onChange={(e) =>
                        setFitPreference(
                          e.target.value as 'Snug' | 'Comfortable' | 'Slightly Loose'
                        )
                      }
                      className="w-full px-3 py-2 text-sm bg-[#FFF5F8] border border-[#D9CBBA] rounded-xl focus:outline-none focus:border-[#B53F6A]"
                    >
                      <option value="Snug">{t.measurements.fitSnug}</option>
                      <option value="Comfortable">{t.measurements.fitComfortable}</option>
                      <option value="Slightly Loose">{t.measurements.fitSlightlyLoose}</option>
                    </select>
                  </div>
                </div>

                {/* Dynamic Garment Measurement Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {fields.map((field) => {
                    const loc = language === 'te' ? CUSTOM_MEASURE_FIELDS_TE[garment][field.key] : null;
                    return (
                      <div key={field.key}>
                        <label
                          htmlFor={`field-${garment}-${field.key}`}
                          className="block text-xs font-medium text-[#4A2334] mb-1"
                        >
                          {loc?.label ?? field.label}
                        </label>
                        <div className="relative">
                          <input
                            id={`field-${garment}-${field.key}`}
                            type="text"
                            inputMode="decimal"
                            value={values[field.key] ?? ''}
                            onChange={(e) => handleFieldChange(field.key, e.target.value)}
                            placeholder={
                              unit === 'in'
                                ? (loc?.placeholderIn ?? field.placeholderIn)
                                : t.measurements.enterCmPlaceholder
                            }
                            className="w-full pl-3 pr-10 py-2 text-sm bg-[#FFF5F8] text-[#4A2334] border border-[#D9CBBA] rounded-xl tabular-nums focus:outline-none focus:border-[#B53F6A]"
                          />
                          <span
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#8E6377] pointer-events-none"
                            aria-hidden="true"
                          >
                            {unit}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#7D5366] mt-1">{loc?.note ?? field.note}</p>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="measure-notes"
                    className="block text-xs font-medium text-[#4A2334] mb-1"
                  >
                    {t.measurements.extraNotesLabel}
                  </label>
                  <textarea
                    id="measure-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.measurements.extraNotesPlaceholder}
                    className="w-full px-3 py-2 text-sm bg-[#FFF5F8] border border-[#D9CBBA] rounded-xl focus:outline-none focus:border-[#B53F6A]"
                  />
                </div>

                {formError && (
                  <p role="alert" className="mt-3 text-xs text-[#8C1D2C]">
                    {t.measurements.errorAtLeastOne}
                  </p>
                )}

                <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-[#B53F6A] text-white hover:bg-[#9D325A] rounded-xl transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    {t.measurements.submitBtn}
                  </button>
                  <p className="text-[11px] text-[#7D5366] leading-relaxed">
                    {t.measurements.privacyNote}
                  </p>
                </div>

                {preparedUrl && (
                  <div
                    role="status"
                    className="mt-4 p-3.5 bg-[#F4ECE4] border border-[#D8B477]/60 rounded-xl flex flex-wrap items-center justify-between gap-3"
                  >
                    <span className="inline-flex items-center gap-2 text-xs text-[#C94F7C] font-medium">
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      {t.measurements.preparedStatus}
                    </span>
                    <a
                      href={preparedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-[#C94F7C] underline underline-offset-4"
                    >
                      {t.measurements.openWhatsApp}
                    </a>
                  </div>
                )}
              </form>
            )}

            {/* Helpful Measuring Tips Strip */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#633A4C]">
              <div className="p-4 bg-[#F4ECE4]/80 border border-[#E8C6D3] rounded-xl">
                <p className="font-semibold text-[#C94F7C] mb-1">{t.measurements.tip1Title}</p>
                <p className="leading-relaxed">{t.measurements.tip1Body}</p>
              </div>
              <div className="p-4 bg-[#F4ECE4]/80 border border-[#E8C6D3] rounded-xl">
                <p className="font-semibold text-[#C94F7C] mb-1">{t.measurements.tip2Title}</p>
                <p className="leading-relaxed">{t.measurements.tip2Body}</p>
              </div>
              <div className="p-4 bg-[#F4ECE4]/80 border border-[#E8C6D3] rounded-xl">
                <p className="font-semibold text-[#C94F7C] mb-1">{t.measurements.tip3Title}</p>
                <p className="leading-relaxed">{t.measurements.tip3Body}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
