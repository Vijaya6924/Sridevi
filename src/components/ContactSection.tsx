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
  name?: string;
  mobile?: string;
  requirements?: string;
}

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function ContactSection({ preselected }: ContactSectionProps) {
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

  const buildFormattedMessage = (current: FormValues): string => {
    const lines = [
      'Hello Sridevi Garu, I would like to enquire about custom tailoring services.',
      '',
      `Customer Name: ${current.name.trim() || '(Not entered yet)'}`,
      `Mobile Number: ${current.mobile.trim() || '(Not entered yet)'}`,
      `Garment Type: ${current.garmentType}`,
    ];
    if (current.selectedDesign.trim()) {
      lines.push(`Selected Design: ${current.selectedDesign.trim()}`);
    }
    if (current.preferredDate) {
      lines.push(`Preferred Delivery Date (to confirm): ${current.preferredDate}`);
    }
    lines.push(`Preferred Contact Method: ${current.preferredContact}`);
    if (current.requirements.trim()) {
      lines.push(`Additional Requirements: ${current.requirements.trim()}`);
    }
    lines.push('', 'Please let me know availability and how we can discuss measurements.');
    return lines.join('\n');
  };

  const validate = (current: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (current.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    const digitsOnly = current.mobile.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 12) {
      next.mobile = 'Please enter a valid 10-digit mobile number.';
    }
    if (current.requirements.trim().length < 3 && !current.selectedDesign.trim()) {
      next.requirements =
        'Please select a design above or share a brief note about your stitching need.';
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
              Contact &amp; Enquiry
            </p>
            <h2 className="font-display text-4xl md:text-[2.85rem] leading-[1.1] font-semibold text-[#C94F7C] text-balance">
              Visit or Message Sridevi
            </h2>
            <p className="text-base text-[#633A4C] leading-relaxed mt-4 max-w-md">
              Call directly, message on WhatsApp, or prepare your custom stitching
              enquiry using the form beside this section.
            </p>

            <div className="stitch-rule w-20 my-8" aria-hidden="true" />

            <dl className="space-y-6 text-sm sm:text-base">
              <div>
                <dt className="text-xs tracking-[0.06em] text-[#8B652B] font-medium mb-1">
                  Owner
                </dt>
                <dd className="font-display text-2xl font-semibold text-[#4A2334]">
                  {STUDIO_INFO.owner}
                </dd>
              </div>

              <div>
                <dt className="text-xs tracking-[0.06em] text-[#8B652B] font-medium mb-1">
                  Phone / WhatsApp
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
                  Studio Address
                </dt>
                <dd className="text-[#633A4C] leading-relaxed flex items-start gap-2.5">
                  <MapPin
                    className="w-4 h-4 text-[#D8B477] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <address className="not-italic">
                    {STUDIO_INFO.addressLines.map((line) => (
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
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#B53F6A] text-white hover:bg-[#9D325A] transition-colors rounded-xl whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF5F8]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                Enquire on WhatsApp
              </a>
              <a
                href={STUDIO_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-[#C94F7C] border border-[#B53F6A]/35 hover:border-[#B53F6A] hover:bg-[#FCE8EF] transition-colors rounded-xl whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF5F8]"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                Call {STUDIO_INFO.phoneDisplay}
              </a>
            </div>

            <a
              href={STUDIO_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#C94F7C] hover:text-[#B03E68] underline underline-offset-4 decoration-[#D8B477]"
            >
              View Location on Google Maps
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>

          {/* Create Your Stitching Enquiry Form */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E8C6D3] rounded-xl p-6 sm:p-9">
            <h3 className="font-display text-3xl font-semibold text-[#C94F7C]">
              Create Your Stitching Enquiry
            </h3>
            <p className="text-sm text-[#7D5366] mt-1.5">
              Choose your garment, review the selected design, and generate a ready-to-send
              WhatsApp message for Sridevi.
            </p>

            {preselected && (
              <div className="mt-4 p-3 bg-[#FCE8EF] border border-[#E8A0B5] rounded-xl text-xs text-[#633A4C] animate-soft-fade">
                Added from website selection:{' '}
                <span className="font-medium text-[#C94F7C]">
                  {preselected.garmentType} · {preselected.selectedDesign}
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
                    Customer Name <span className="text-[#C94F7C]" aria-hidden="true">*</span>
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
                    placeholder="Your full name"
                    className={`w-full px-3.5 py-2.5 text-sm bg-[#FFF5F8] text-[#4A2334] placeholder:text-[#8E6377] border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C94F7C]/40 transition-colors ${
                      errors.name ? 'border-[#8C1D2C]' : 'border-[#D9CBBA] focus:border-[#B53F6A]'
                    }`}
                  />
                  {errors.name && (
                    <p id="error-name" role="alert" className="mt-1.5 text-xs text-[#8C1D2C]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="mobile-number"
                    className="block text-sm font-medium text-[#4A2334] mb-1.5"
                  >
                    Mobile Number <span className="text-[#C94F7C]" aria-hidden="true">*</span>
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
                    placeholder="10-digit mobile number"
                    className={`w-full px-3.5 py-2.5 text-sm bg-[#FFF5F8] text-[#4A2334] placeholder:text-[#8E6377] border rounded-xl tabular-nums focus:outline-none focus:ring-2 focus:ring-[#C94F7C]/40 transition-colors ${
                      errors.mobile ? 'border-[#8C1D2C]' : 'border-[#D9CBBA] focus:border-[#B53F6A]'
                    }`}
                  />
                  {errors.mobile && (
                    <p id="error-mobile" role="alert" className="mt-1.5 text-xs text-[#8C1D2C]">
                      {errors.mobile}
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
                    Garment Type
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
                    <option value="Blouse">Blouse</option>
                    <option value="Ladies' Dress">Ladies&rsquo; Dress</option>
                    <option value="Girls' Frock">Girls&rsquo; Frock</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="preferred-date"
                    className="block text-sm font-medium text-[#4A2334] mb-1.5"
                  >
                    Preferred Delivery Date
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
                    Optional preference — availability is confirmed on WhatsApp.
                  </p>
                </div>
              </div>

              <div>
                <label
                  htmlFor="selected-design"
                  className="block text-sm font-medium text-[#4A2334] mb-1.5"
                >
                  Selected Design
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
                  placeholder="Pick from Design Your Blouse or Gallery, or type here"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FFF5F8] text-[#4A2334] placeholder:text-[#8E6377] border border-[#D9CBBA] rounded-xl focus:outline-none focus:border-[#B53F6A] focus:ring-2 focus:ring-[#C94F7C]/40 transition-colors"
                />
              </div>

              <fieldset>
                <legend className="block text-sm font-medium text-[#4A2334] mb-1.5">
                  Preferred Contact Method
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
                        {method}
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
                  Additional Requirements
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
                  placeholder="Fabric type, lining preference, piping colour, sleeve notes, or any questions."
                  className={`w-full px-3.5 py-2.5 text-sm bg-[#FFF5F8] text-[#4A2334] placeholder:text-[#8E6377] border rounded-xl resize-y focus:outline-none focus:ring-2 focus:ring-[#C94F7C]/40 transition-colors ${
                    errors.requirements
                      ? 'border-[#8C1D2C]'
                      : 'border-[#D9CBBA] focus:border-[#B53F6A]'
                  }`}
                />
                {errors.requirements && (
                  <p id="error-requirements" role="alert" className="mt-1.5 text-xs text-[#8C1D2C]">
                    {errors.requirements}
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
                  {showMessagePreview ? 'Hide message preview' : 'Preview generated WhatsApp message'}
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
                Generate &amp; Open WhatsApp Enquiry
              </button>

              <p className="text-xs text-[#7D5366] leading-relaxed">
                This form opens WhatsApp directly with your details pre-filled. Enquiries are
                not saved to a website database or sent by email.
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
                        Your WhatsApp enquiry is ready.
                      </p>
                      <p className="text-xs text-[#633A4C] mt-0.5">
                        If WhatsApp did not open automatically, tap the button below.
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
                    Open in WhatsApp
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
