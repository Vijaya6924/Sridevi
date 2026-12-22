import { MessageCircle, Phone } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { STUDIO_INFO, buildWhatsAppUrl } from '../data/studioData';

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#FCE8EF] to-[#F8DAE5] text-[#4A2334] border-t border-[#D8B477]/60 pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              aria-label="Sridevi Classy & Stylish Boutique Home"
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C] rounded-xl"
            >
              <BrandMark layout="stacked" />
            </a>
            <p className="font-display italic text-lg text-[#8B652B] mt-4">
              {STUDIO_INFO.tagline}
            </p>
            <p className="text-sm text-[#633A4C] leading-relaxed mt-3 max-w-sm">
              Owner: <span className="text-[#4A2334] font-semibold">{STUDIO_INFO.owner}</span>.
              Custom ladies&rsquo; blouse, dress, and girls&rsquo; frock stitching with
              personal care in Thummapala, Anakapalli.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs tracking-[0.08em] text-[#8B652B] font-semibold mb-4 font-sans">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-[#633A4C]">
              <li>
                <a href="#about" className="hover:text-[#C94F7C] transition-colors">
                  Meet Sridevi
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#C94F7C] transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#design-blouse" className="hover:text-[#C94F7C] transition-colors">
                  Design Your Blouse
                </a>
              </li>
              <li>
                <a href="#trending-designs" className="hover:text-[#C94F7C] transition-colors">
                  Trending Designs
                </a>
              </li>
              <li>
                <a href="#designs" className="hover:text-[#C94F7C] transition-colors">
                  Style Inspiration Gallery
                </a>
              </li>
              <li>
                <a href="#creations" className="hover:text-[#C94F7C] transition-colors">
                  Our Handmade Creations
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-[#C94F7C] transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#measurements" className="hover:text-[#C94F7C] transition-colors">
                  Measurement Guide
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#C94F7C] transition-colors">
                  Contact &amp; Enquiry
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h3 className="text-xs tracking-[0.08em] text-[#8B652B] font-semibold mb-4 font-sans">
              Visit &amp; Contact
            </h3>
            <address className="not-italic text-sm text-[#633A4C] leading-relaxed space-y-0.5">
              {STUDIO_INFO.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
              <a
                href={STUDIO_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-[#4A2334] font-medium hover:text-[#C94F7C] transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#C94F7C]" aria-hidden="true" />
                {STUDIO_INFO.phoneDisplay}
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#C94F7C] font-medium hover:text-[#4A2334] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="stitch-rule" aria-hidden="true" />

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#7D5366]">
          <p>&copy; {new Date().getFullYear()} {STUDIO_INFO.name}. All rights reserved.</p>
          <p>Exclusively Ladies &amp; Girls Tailoring Services</p>
        </div>
      </div>
    </footer>
  );
}
