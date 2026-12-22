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

type GuideMode = 'standard' | 'custom';

const GARMENT_TABS: { id: MeasureGarment; label: string }[] = [
  { id: 'blouse', label: 'Blouse' },
  { id: 'dress', label: "Ladies' Dress" },
  { id: 'frock', label: "Girls' Frock" },
];

export function MeasurementGuideSection() {
  const [garment, setGarment] = useState<MeasureGarment>('blouse');
  const [mode, setMode] = useState<GuideMode>('standard');
  const [unit, setUnit] = useState<MeasureUnit>('in');

  // Custom measurement sheet state per garment
  const [customerName, setCustomerName] = useState('');
  const [fitPreference, setFitPreference] = useState<'Snug' | 'Comfortable' | 'Slightly Loose'>('Comfortable');
  const [measureSource, setMeasureSource] = useState<'Body measurements' | 'Sample garment laid flat'>('Body measurements');
  const [values, setValues] = useState<Record<string, string>>({});
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  const sizeTable = STANDARD_SIZE_TABLES[garment];
  const steps = MEASURE_STEPS[garment];
  const fields = CUSTOM_MEASURE_FIELDS[garment];

  const garmentDisplayName =
    garment === 'blouse'
      ? 'Ladies Blouse'
      : garment === 'dress'
        ? "Ladies' Dress"
        : "Girls' Frock";

  const handleFieldChange = (key: string, val: string) => {
    setValues((prev) => ({ ...prev, [key]: val }));
    if (formError) setFormError(null);
    if (preparedUrl) setPreparedUrl(null);
  };

  const handleClear = () => {
    setValues({});
    setNotes('');
    setFormError(null);
    setPreparedUrl(null);
  };

  const handleSubmitCustom = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const entered = fields.filter((f) => (values[f.key] ?? '').trim().length > 0);
    if (entered.length === 0) {
      setFormError('Please enter at least one measurement before sending on WhatsApp.');
      return;
    }

    const unitLabel = unit === 'in' ? 'inches' : 'cm';
    const lines = [
      `Hello Sridevi Garu, here are my custom ${garmentDisplayName} measurements for Sridevi Classy & Stylish Boutique.`,
      '',
      `Customer Name: ${customerName.trim() || '(To share on chat)'}`,
      `Garment: ${garmentDisplayName}`,
      `Units: ${unitLabel}`,
      `Measured From: ${measureSource}`,
      `Fit Preference: ${fitPreference}`,
      '',
      'Measurements:',
      ...entered.map(
        (field) =>
          `- ${field.label}: ${values[field.key].trim()} ${unitLabel}`
      ),
    ];

    if (notes.trim()) {
      lines.push('', `Notes: ${notes.trim()}`);
    }
    lines.push('', 'Please confirm if any extra measurement is needed.');

    const url = buildWhatsAppUrl(lines.join('\n'));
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
              Fit &amp; Sizing Reference
            </p>
            <h2 className="font-display text-4xl md:text-[2.85rem] leading-[1.1] font-semibold text-[#C94F7C] text-balance">
              Standard &amp; Custom Measurement Guide
            </h2>
            <p className="text-sm sm:text-base text-[#633A4C] leading-relaxed mt-3">
              Check general reference sizes or submit your exact blouse, dress, or
              girls&rsquo; frock measurements directly to Sridevi on WhatsApp.
            </p>
          </div>

          {/* Unit Toggle */}
          <div className="flex flex-wrap items-center gap-3 self-start lg:self-end">
            <div
              className="inline-flex items-center p-1 bg-[#FCE8EF] border border-[#E8C6D3] rounded-xl"
              role="group"
              aria-label="Measurement units"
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
                Inches (in)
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
                Centimetres (cm)
              </button>
            </div>
          </div>
        </div>

        {/* Garment Tabs + Mode Toggle Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-dashed border-[#D8B477]/50 mb-10">
          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-[#FCE8EF] border border-[#E8C6D3] rounded-xl self-start"
            role="tablist"
            aria-label="Select garment type"
          >
            {GARMENT_TABS.map((tab) => {
              const active = garment === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setGarment(tab.id);
                    setFormError(null);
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
            aria-label="Measurement view mode"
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
              Standard Size Chart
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
              Custom Measurement Sheet
            </button>
          </div>
        </div>

        {/* Main 2-column content: Visual Guide + Active Chart / Custom Sheet */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Numbered Visual Measuring Diagram & Steps */}
          <aside className="lg:col-span-4 bg-[#FFFFFF] border border-[#E8C6D3] rounded-xl p-6">
            <div className="flex items-center gap-2 text-xs tracking-[0.06em] text-[#8B652B] font-medium mb-4">
              <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
              How to Measure · {garmentDisplayName}
            </div>

            <div className="py-3 bg-[#FFF5F8] border border-dashed border-[#D8B477]/50 rounded-xl mb-5">
              <MeasurementDiagram garment={garment} />
            </div>

            <ol className="space-y-3 text-sm">
              {steps.map((step) => (
                <li key={step.num} className="flex items-start gap-3">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#B53F6A] text-white text-[11px] font-semibold shrink-0 mt-0.5 tabular-nums">
                    {step.num}
                  </span>
                  <div>
                    <p className="font-medium text-[#4A2334] leading-snug">
                      {step.label}
                    </p>
                    <p className="text-xs text-[#7D5366] leading-relaxed mt-0.5">
                      {step.tip}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </aside>

          {/* Right: Standard Size Table OR Interactive Custom Measurement Sheet */}
          <div className="lg:col-span-8">
            {mode === 'standard' ? (
              <div className="bg-[#FFFFFF] border border-[#E8C6D3] rounded-xl p-5 sm:p-7 animate-soft-fade">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#C94F7C]">
                    {sizeTable.caption}
                  </h3>
                  <span className="text-xs text-[#7D5366]">
                    Values shown in {unit === 'in' ? 'inches' : 'centimetres'}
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
                            {col.label}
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
                          {sizeTable.columns.map((col, idx) => (
                            <td
                              key={col.key}
                              className={`py-3 pr-4 tabular-nums whitespace-nowrap ${
                                idx === 0
                                  ? 'font-semibold text-[#C94F7C]'
                                  : 'text-[#633A4C]'
                              }`}
                            >
                              {formatDimension(row[col.key], unit)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-6 pt-5 border-t border-dashed border-[#D8B477]/45 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#7D5366] leading-relaxed max-w-lg">
                    Note: Standard sizes are general reference ranges only and vary by
                    brand and fabric. For the most comfortable custom fit, Sridevi
                    recommends submitting custom measurements or sharing a well-fitting
                    sample garment.
                  </p>
                  <button
                    type="button"
                    onClick={() => setMode('custom')}
                    className="px-5 py-2.5 text-xs sm:text-sm font-medium bg-[#B53F6A] text-white hover:bg-[#9D325A] rounded-xl transition-colors whitespace-nowrap shrink-0"
                  >
                    Enter Custom Measurements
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
                      Custom {garmentDisplayName} Measurements
                    </h3>
                    <p className="text-xs sm:text-sm text-[#7D5366] mt-1">
                      Enter the measurements you have in{' '}
                      <span className="font-medium text-[#4A2334]">
                        {unit === 'in' ? 'inches' : 'centimetres'}
                      </span>{' '}
                      — blank fields are fine if you want to confirm them with Sridevi.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleClear}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7D5366] hover:text-[#C94F7C] py-1"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    Clear
                  </button>
                </div>

                {/* Top Meta Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  <div>
                    <label
                      htmlFor="measure-name"
                      className="block text-xs font-medium text-[#4A2334] mb-1.5"
                    >
                      Customer Name
                    </label>
                    <input
                      id="measure-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-3 py-2 text-sm bg-[#FFF5F8] border border-[#D9CBBA] rounded-xl focus:outline-none focus:border-[#B53F6A]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="measure-source"
                      className="block text-xs font-medium text-[#4A2334] mb-1.5"
                    >
                      Measured From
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
                      <option value="Body measurements">Body measurements</option>
                      <option value="Sample garment laid flat">Sample garment laid flat</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="fit-pref"
                      className="block text-xs font-medium text-[#4A2334] mb-1.5"
                    >
                      Fit Preference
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
                      <option value="Snug">Snug</option>
                      <option value="Comfortable">Comfortable</option>
                      <option value="Slightly Loose">Slightly Loose</option>
                    </select>
                  </div>
                </div>

                {/* Dynamic Garment Measurement Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {fields.map((field) => (
                    <div key={field.key}>
                      <label
                        htmlFor={`field-${garment}-${field.key}`}
                        className="block text-xs font-medium text-[#4A2334] mb-1"
                      >
                        {field.label}
                      </label>
                      <div className="relative">
                        <input
                          id={`field-${garment}-${field.key}`}
                          type="text"
                          inputMode="decimal"
                          value={values[field.key] ?? ''}
                          onChange={(e) => handleFieldChange(field.key, e.target.value)}
                          placeholder={unit === 'in' ? field.placeholderIn : 'Enter cm'}
                          className="w-full pl-3 pr-10 py-2 text-sm bg-[#FFF5F8] text-[#4A2334] border border-[#D9CBBA] rounded-xl tabular-nums focus:outline-none focus:border-[#B53F6A]"
                        />
                        <span
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#8E6377] pointer-events-none"
                          aria-hidden="true"
                        >
                          {unit}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#7D5366] mt-1">{field.note}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="measure-notes"
                    className="block text-xs font-medium text-[#4A2334] mb-1"
                  >
                    Extra Notes
                  </label>
                  <textarea
                    id="measure-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Example: Prefer extra seam margin, padded cups, side zip, or bringing fabric tomorrow."
                    className="w-full px-3 py-2 text-sm bg-[#FFF5F8] border border-[#D9CBBA] rounded-xl focus:outline-none focus:border-[#B53F6A]"
                  />
                </div>

                {formError && (
                  <p role="alert" className="mt-3 text-xs text-[#8C1D2C]">
                    {formError}
                  </p>
                )}

                <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-[#B53F6A] text-white hover:bg-[#9D325A] rounded-xl transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Send Measurements on WhatsApp
                  </button>
                  <p className="text-[11px] text-[#7D5366] leading-relaxed">
                    Opens WhatsApp directly with your measurements — nothing is stored on
                    this website.
                  </p>
                </div>

                {preparedUrl && (
                  <div
                    role="status"
                    className="mt-4 p-3.5 bg-[#F4ECE4] border border-[#D8B477]/60 rounded-xl flex flex-wrap items-center justify-between gap-3"
                  >
                    <span className="inline-flex items-center gap-2 text-xs text-[#C94F7C] font-medium">
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      Measurement sheet prepared for WhatsApp.
                    </span>
                    <a
                      href={preparedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-[#C94F7C] underline underline-offset-4"
                    >
                      Open in WhatsApp
                    </a>
                  </div>
                )}
              </form>
            )}

            {/* Helpful Measuring Tips Strip */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#633A4C]">
              <div className="p-4 bg-[#F4ECE4]/80 border border-[#E8C6D3] rounded-xl">
                <p className="font-semibold text-[#C94F7C] mb-1">1. Keep Tape Level</p>
                <p className="leading-relaxed">
                  Use a soft cloth tape held flat and parallel to the floor without pulling tight.
                </p>
              </div>
              <div className="p-4 bg-[#F4ECE4]/80 border border-[#E8C6D3] rounded-xl">
                <p className="font-semibold text-[#C94F7C] mb-1">2. Measure Your Favourite Fit</p>
                <p className="leading-relaxed">
                  You can also lay a comfortable stitched blouse or dress flat to take widths and lengths.
                </p>
              </div>
              <div className="p-4 bg-[#F4ECE4]/80 border border-[#E8C6D3] rounded-xl">
                <p className="font-semibold text-[#C94F7C] mb-1">3. Unsure? Ask Sridevi</p>
                <p className="leading-relaxed">
                  Leave uncertain boxes blank or bring a sample garment during measurement discussion.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
