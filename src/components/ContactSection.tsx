import { useState, useEffect, type FormEvent } from 'react';
import {
  Phone,
  MapPin,
  MessageCircle,
  ExternalLink,
  CheckCircle2,
  Eye,
  EyeOff,
} from 'lucide-react';
import { STUDIO_INFO, buildWhatsAppUrl } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';

export type GarmentTypeOption = 'Blouse' | "Ladies' Dress" | "Girls' Frock";
type ContactMethod = 'WhatsApp' | 'Phone Call';

export interface PreselectedEnquiry {
  garmentType: GarmentTypeOption;
  selectedDesign: string;
  timestamp: number;
}

interface ContactSectionProps {
  preselected?: PreselectedEnquiry | null;
}

interface FormValues {
  name: string;
  mobile: string;
  garmentType: GarmentTypeOption;
  selectedDesign: string;
  preferredDate: string;
  requirements: string;
  preferredContact: ContactMethod;
}

interface FormErrors {
  name?: boolean;
  mobile?: boolean;
  requirements?: boolean;
}

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function ContactSection({ preselected }: ContactSectionProps) {
  const { language, t } = useLanguage();
  const [values, setValues] = useState<FormValues>({
    name: '',
    mobile: '',
    garmentType: 'Blouse',
    selectedDesign: '',
    preferredDate: '',
    requirements: '',
    preferredContact: 'WhatsApp',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [readyWhatsAppUrl, setReadyWhatsAppUrl] = useState<string | null>(null);
  const [showMessagePreview, setShowMessagePreview] = useState(false);

  const getGarmentLabel = (g: GarmentTypeOption) =>
    g === 'Blouse'
      ? t.contact.garmentBlouse
      : g === "Ladies' Dress"
        ? t.contact.garmentDress
        : t.contact.garmentFrock;

  const getContactMethodLabel = (m: ContactMethod) =>
    m === 'WhatsApp' ? t.contact.methodWhatsApp : t.contact.methodPhone;

  // Sync incoming selection from Design Your Blouse or Style Inspiration Gallery
  useEffect(() => {
    if (!preselected) return;
    setValues((prev) => ({
      ...prev,
      garmentType: preselected.garmentType,
      selectedDesign: preselected.selectedDesign,
    }));
    setReadyWhatsAppUrl(null);
  }, [preselected]);

  const buildFormattedMessage = (current: FormValues): string =>
    t.contact.whatsappMessage({
      name: current.name.trim(),
      mobile: current.mobile.trim(),
      garment: getGarmentLabel(current.garmentType),
      selectedDesign: current.selectedDesign.trim(),
      preferredDate: current.preferredDate,
      preferredContact: getContactMethodLabel(current.preferredContact),
      requirements: current.requirements.trim(),
    });

  const validate = (current: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (current.name.trim().length < 2) {
      next.name = true;
    }
    const digitsOnly = current.mobile.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 12) {
      next.mobile = true;
    }
    if (current.requirements.trim().length < 3 && !current.selectedDesign.trim()) {
      next.requirements = true;
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setReadyWhatsAppUrl(null);
      return;
    }

    const message = buildFormattedMessage(values);
    const url = buildWhatsAppUrl(message);
    setReadyWhatsAppUrl(url);

    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const livePreviewMessage = buildFormattedMessage(values);

  return (
    <section id="contact" className="bg-[#FFF5F8] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Contact Details Column */}
          <div className="lg:col-span-5">
            <p className="text-[13px] tracking-[0.06em] text-[#8B652B] font-medium mb-3">
              {t.contact.eyebrow}
            </p>
            <h2 className="font-display text-4xl md:text-[2.85rem] leading-[1.1] font-semibold text-[#C94F7C] text-balance">
              {t.contact.heading}
            </h2>
            <p className="text-base text-[#633A4C] leading-relaxed mt-4 max-w-md">
              {t.contact.description}
            </p>

            <div className="stitch-rule w-20 my-8" aria-hidden="true" />

            <dl className="space-y-6 text-sm sm:text-base">
              <div>
                <dt className="text-xs tracking-[0.06em] text-[#8B652B] font-medium mb-1">
                  {t.contact.ownerLabel}
                </dt>
                <dd className="font-display text-2xl font-semibold text-[#4A2334]">
                  {language === 'te' ? 'శ్రీదేవి' : STUDIO_INFO.owner}
                </dd>
              </div>

              <div>
                <dt className="text-xs tracking-[0.06em] text-[#8B652B] font-medium mb-1">
                  {t.contact.phoneLabel}
                </dt>
                <dd>
                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="font-display text-2xl font-semibold text-[#C94F7C] hover:underline underline-offset-4 decoration-[#D8B477] tabular-nums"
                  >
                    {STUDIO_INFO.phoneDisplay}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs tracking-[0.06em] text-[#8B652B] font-medium mb-1.5">
                  {t.contact.addressLabel}
                </dt>
                <dd className="text-[#633A4C] leading-relaxed flex items-start gap-2.5">
                  <MapPin
                    className="w-4 h-4 text-[#D8B477] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <address className="not-italic">
                    {t.contact.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </dd>
              </div>
            </dl>

            <div className="mt-9 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
              <a
                href={buildWhatsAppUrl(t.whatsapp.defaultMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#B53F6A] text-white hover:bg-[#9D325A] transition-colors rounded-xl whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF5F8]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                {t.contact.enquireWhatsApp}
              </a>
              <a
                href={STUDIO_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-[#C94F7C] border border-[#B53F6A]/35 hover:border-[#B53F6A] hover:bg-[#FCE8EF] transition-colors rounded-xl whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF5F8]"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                {t.contact.callPrefix} {STUDIO_INFO.phoneDisplay}
              </a>
            </div>

            <a
              href={STUDIO_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#C94F7C] hover:text-[#B03E68] underline underline-offset-4 decoration-[#D8B477]"
            >
              {t.contact.viewOnMaps}
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>

          {/* Create Your Stitching Enquiry Form */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E8C6D3] rounded-xl p-6 sm:p-9">
            <h3 className="font-display text-3xl font-semibold text-[#C94F7C]">
              {t.contact.formTitle}
            </h3>
            <p className="text-sm text-[#7D5366] mt-1.5">
              {t.contact.formSubtitle}
            </p>

            {preselected && (
              <div className="mt-4 p-3 bg-[#FCE8EF] border border-[#E8A0B5] rounded-xl text-xs text-[#633A4C] animate-soft-fade">
                {t.contact.addedFromSelection}{' '}
                <span className="font-medium text-[#C94F7C]">
                  {getGarmentLabel(preselected.garmentType)} · {preselected.selectedDesign}
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="customer-name"
                    className="block text-sm font-medium text-[#4A2334] mb-1.5"
                  >
                    {t.contact.nameLabel} <span className="text-[#C94F7C]" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="customer-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(event) => {
                      setValues((prev) => ({ ...prev, name: event.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    placeholder={t.contact.namePlaceholder}
                    className={`w-full px-3.5 py-2.5 text-sm bg-[#FFF5F8] text-[#4A2334] placeholder:text-[#8E6377] border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C94F7C]/40 transition-colors ${
                      errors.name ? 'border-[#8C1D2C]' : 'border-[#D9CBBA] focus:border-[#B53F6A]'
                    }`}
                  />
                  {errors.name && (
                    <p id="error-name" role="alert" className="mt-1.5 text-xs text-[#8C1D2C]">
                      {t.contact.errName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="mobile-number"
                    className="block text-sm font-medium text-[#4A2334] mb-1.5"
                  >
                    {t.contact.mobileLabel} <span className="text-[#C94F7C]" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="mobile-number"
                    name="mobile"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={values.mobile}
                    onChange={(event) => {
                      setValues((prev) => ({ ...prev, mobile: event.target.value }));
                      if (errors.mobile) setErrors((prev) => ({ ...prev, mobile: undefined }));
                    }}
                    aria-invalid={Boolean(errors.mobile)}
                    aria-describedby={errors.mobile ? 'error-mobile' : undefined}
                    placeholder={t.contact.mobilePlaceholder}
                    className={`w-full px-3.5 py-2.5 text-sm bg-[#FFF5F8] text-[#4A2334] placeholder:text-[#8E6377] border rounded-xl tabular-nums focus:outline-none focus:ring-2 focus:ring-[#C94F7C]/40 transition-colors ${
                      errors.mobile ? 'border-[#8C1D2C]' : 'border-[#D9CBBA] focus:border-[#B53F6A]'
                    }`}
                  />
                  {errors.mobile && (
                    <p id="error-mobile" role="alert" className="mt-1.5 text-xs text-[#8C1D2C]">
                      {t.contact.errMobile}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="garment-type"
                    className="block text-sm font-medium text-[#4A2334] mb-1.5"
                  >
                    {t.contact.garmentTypeLabel}
                  </label>
                  <select
                    id="garment-type"
                    name="garmentType"
                    value={values.garmentType}
                    onChange={(event) =>
                      setValues((prev) => ({
                        ...prev,
                        garmentType: event.target.value as GarmentTypeOption,
                      }))
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFF5F8] text-[#4A2334] border border-[#D9CBBA] rounded-xl focus:outline-none focus:border-[#B53F6A] focus:ring-2 focus:ring-[#C94F7C]/40 transition-colors"
                  >
                    <option value="Blouse">{t.contact.garmentBlouse}</option>
                    <option value="Ladies' Dress">{t.contact.garmentDress}</option>
                    <option value="Girls' Frock">{t.contact.garmentFrock}</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="preferred-date"
                    className="block text-sm font-medium text-[#4A2334] mb-1.5"
                  >
                    {t.contact.preferredDateLabel}
                  </label>
                  <input
                    id="preferred-date"
                    name="preferredDate"
                    type="date"
                    min={getTodayIsoDate()}
                    value={values.preferredDate}
                    onChange={(event) =>
                      setValues((prev) => ({
                        ...prev,
                        preferredDate: event.target.value,
                      }))
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFF5F8] text-[#4A2334] border border-[#D9CBBA] rounded-xl tabular-nums focus:outline-none focus:border-[#B53F6A] focus:ring-2 focus:ring-[#C94F7C]/40 transition-colors"
                  />
                  <p className="mt-1 text-[11px] text-[#7D5366]">
                    {t.contact.preferredDateHint}
                  </p>
                </div>
              </div>

              <div>
                <label
                  htmlFor="selected-design"
                  className="block text-sm font-medium text-[#4A2334] mb-1.5"
                >
                  {t.contact.selectedDesignLabel}
                </label>
                <input
                  id="selected-design"
                  name="selectedDesign"
                  type="text"
                  value={values.selectedDesign}
                  onChange={(event) => {
                    setValues((prev) => ({
                      ...prev,
                      selectedDesign: event.target.value,
                    }));
                    if (errors.requirements)
                      setErrors((prev) => ({ ...prev, requirements: undefined }));
                  }}
                  placeholder={t.contact.selectedDesignPlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FFF5F8] text-[#4A2334] placeholder:text-[#8E6377] border border-[#D9CBBA] rounded-xl focus:outline-none focus:border-[#B53F6A] focus:ring-2 focus:ring-[#C94F7C]/40 transition-colors"
                />
              </div>

              <fieldset>
                <legend className="block text-sm font-medium text-[#4A2334] mb-1.5">
                  {t.contact.preferredContactLabel}
                </legend>
                <div className="grid grid-cols-2 gap-2.5 max-w-sm">
                  {(['WhatsApp', 'Phone Call'] as ContactMethod[]).map((method) => {
                    const active = values.preferredContact === method;
                    return (
                      <label
                        key={method}
                        className={`flex items-center justify-center px-3 py-2.5 text-sm font-medium border rounded-xl cursor-pointer transition-colors ${
                          active
                            ? 'bg-[#B53F6A] text-white border-[#B53F6A]'
                            : 'bg-[#FFF5F8] text-[#633A4C] border-[#D9CBBA] hover:border-[#B53F6A]/60'
                        }`}
                      >
                        <input
                          type="radio"
                          name="preferredContact"
                          value={method}
                          checked={active}
                          onChange={() =>
                            setValues((prev) => ({ ...prev, preferredContact: method }))
                          }
                          className="sr-only"
                        />
                        {getContactMethodLabel(method)}
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div>
                <label
                  htmlFor="design-requirements"
                  className="block text-sm font-medium text-[#4A2334] mb-1.5"
                >
                  {t.contact.requirementsLabel}
                </label>
                <textarea
                  id="design-requirements"
                  name="requirements"
                  rows={3}
                  value={values.requirements}
                  onChange={(event) => {
                    setValues((prev) => ({ ...prev, requirements: event.target.value }));
                    if (errors.requirements)
                      setErrors((prev) => ({ ...prev, requirements: undefined }));
                  }}
                  aria-invalid={Boolean(errors.requirements)}
                  aria-describedby={errors.requirements ? 'error-requirements' : undefined}
                  placeholder={t.contact.requirementsPlaceholder}
                  className={`w-full px-3.5 py-2.5 text-sm bg-[#FFF5F8] text-[#4A2334] placeholder:text-[#8E6377] border rounded-xl resize-y focus:outline-none focus:ring-2 focus:ring-[#C94F7C]/40 transition-colors ${
                    errors.requirements
                      ? 'border-[#8C1D2C]'
                      : 'border-[#D9CBBA] focus:border-[#B53F6A]'
                  }`}
                />
                {errors.requirements && (
                  <p id="error-requirements" role="alert" className="mt-1.5 text-xs text-[#8C1D2C]">
                    {t.contact.errRequirements}
                  </p>
                )}
              </div>

              {/* Optional Live WhatsApp Message Preview */}
              <div>
                <button
                  type="button"
                  onClick={() => setShowMessagePreview((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C94F7C] hover:underline underline-offset-4"
                >
                  {showMessagePreview ? (
                    <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  {showMessagePreview ? t.contact.previewToggleHide : t.contact.previewToggleShow}
                </button>
                {showMessagePreview && (
                  <pre className="mt-2.5 p-3.5 bg-[#FFF5F8] border border-dashed border-[#D8B477]/60 rounded-xl text-xs text-[#633A4C] whitespace-pre-wrap font-sans leading-relaxed animate-soft-fade">
                    {livePreviewMessage}
                  </pre>
                )}
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#B53F6A] text-white hover:bg-[#9D325A] transition-colors rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C] focus-visible:ring-offset-2"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                {t.contact.submitBtn}
              </button>

              <p className="text-xs text-[#7D5366] leading-relaxed">
                {t.contact.formDisclaimer}
              </p>

              {readyWhatsAppUrl && (
                <div
                  role="status"
                  className="mt-4 p-4 bg-[#F4ECE4] border border-[#D8B477]/60 rounded-xl space-y-3 animate-soft-fade"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#C94F7C] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="text-sm text-[#4A2334]">
                      <p className="font-medium text-[#C94F7C]">
                        {t.contact.readyTitle}
                      </p>
                      <p className="text-xs text-[#633A4C] mt-0.5">
                        {t.contact.readySubtitle}
                      </p>
                    </div>
                  </div>
                  <a
                    href={readyWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#B53F6A] text-white hover:bg-[#9D325A] rounded-xl transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    {t.contact.openWhatsApp}
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
