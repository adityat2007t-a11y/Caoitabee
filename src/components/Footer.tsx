import React from 'react';
import { Phone, Mail, MapPin, Instagram, MessageCircle } from 'lucide-react';
import { BRAND_CONFIG } from '../config';
import { Logo } from './Logo';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (path: string) => {
    onNavigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#173B5E] text-[#FFFDF8] border-t border-[#0F263D] pt-14 pb-8 px-4 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Top Brand & Direct Contact Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-[#244C73]">
          <div className="space-y-2.5">
            <button
              onClick={() => handleNav('/')}
              className="text-left focus:outline-none cursor-pointer"
              aria-label="Capitabee Financial Services Home"
            >
              <Logo size="md" variant="dark" />
            </button>
            <p className="text-xs text-[#FAF3DE]/80 max-w-lg leading-relaxed">
              {BRAND_CONFIG.companyDisclosure}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
            <a
              href={`tel:${BRAND_CONFIG.contact.phoneRaw}`}
              className="px-4 py-2 rounded-lg bg-[#244C73] hover:bg-[#D5A33A] hover:text-[#173B5E] transition-colors inline-flex items-center gap-2 whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{BRAND_CONFIG.contact.phone}</span>
            </a>
            <a
              href={BRAND_CONFIG.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-[#2BAE9B] hover:bg-[#1E8274] text-[#FFFDF8] transition-colors inline-flex items-center gap-2 whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
            <a
              href={BRAND_CONFIG.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-[#244C73] hover:text-[#D5A33A] transition-colors inline-flex items-center gap-2 whitespace-nowrap"
            >
              <Instagram className="w-3.5 h-3.5 text-[#D5A33A]" />
              <span>{BRAND_CONFIG.social.instagramHandle}</span>
            </a>
          </div>
        </div>

        {/* Multi-Column Footer matching Section 24 */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 text-xs">
          {/* Company */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-[#D5A33A]">Company</h4>
            <ul className="space-y-2 text-[#FAF3DE]/80">
              <li>
                <button onClick={() => handleNav('/about')} className="hover:text-[#FFFDF8] text-left cursor-pointer">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/services')} className="hover:text-[#FFFDF8] text-left cursor-pointer">
                  Our Services
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/how-it-works')} className="hover:text-[#FFFDF8] text-left cursor-pointer">
                  How It Works
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/partners')} className="hover:text-[#FFFDF8] text-left cursor-pointer">
                  Banking Partners
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/contact')} className="hover:text-[#FFFDF8] text-left cursor-pointer">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-[#D5A33A]">Products</h4>
            <ul className="space-y-2 text-[#FAF3DE]/80">
              <li>
                <button onClick={() => handleNav('/services/working-capital')} className="hover:text-[#FFFDF8] text-left cursor-pointer">
                  Working Capital
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/services/home-loan')} className="hover:text-[#FFFDF8] text-left cursor-pointer">
                  Home Loan
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/services/loan-against-property')} className="hover:text-[#FFFDF8] text-left cursor-pointer">
                  Loan Against Property
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/services/unsecured-business-loan')} className="hover:text-[#FFFDF8] text-left cursor-pointer">
                  Business Loan
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/services/commercial-property-purchase')} className="hover:text-[#FFFDF8] text-left cursor-pointer">
                  Commercial &amp; Industrial Finance
                </button>
              </li>
            </ul>
          </div>

          {/* Customer */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-[#D5A33A]">Customer</h4>
            <ul className="space-y-2 text-[#FAF3DE]/80">
              <li>
                <button onClick={() => handleNav('/login')} className="hover:text-[#FFFDF8] text-left cursor-pointer">
                  Customer Login
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/dashboard')} className="hover:text-[#FFFDF8] text-left cursor-pointer">
                  Track Application
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/resources/documents')} className="hover:text-[#FFFDF8] text-left cursor-pointer">
                  Document Centre
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/emi-calculator')} className="hover:text-[#FFFDF8] text-left cursor-pointer">
                  EMI Calculator
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/contact')} className="hover:text-[#FFFDF8] text-left cursor-pointer">
                  Support
                </button>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-[#D5A33A]">Legal</h4>
            <ul className="space-y-2 text-[#FAF3DE]/80">
              <li>
                <button onClick={() => handleNav('/privacy-policy')} className="hover:text-[#FFFDF8] text-left cursor-pointer">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/terms')} className="hover:text-[#FFFDF8] text-left cursor-pointer">
                  Terms and Conditions
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/disclaimer')} className="hover:text-[#FFFDF8] text-left cursor-pointer">
                  Disclaimer
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/cookie-policy')} className="hover:text-[#FFFDF8] text-left cursor-pointer">
                  Cookie Policy
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/contact')} className="hover:text-[#FFFDF8] text-left cursor-pointer">
                  Grievance / Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Office & Reach */}
          <div className="space-y-3 col-span-2 md:col-span-3 lg:col-span-1">
            <h4 className="text-xs font-semibold text-[#D5A33A]">Office Address</h4>
            <div className="space-y-2.5 text-[#FAF3DE]/80 leading-relaxed">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#D5A33A] flex-shrink-0 mt-0.5" />
                <a
                  href={BRAND_CONFIG.office.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FFFDF8]"
                >
                  {BRAND_CONFIG.office.address}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#D5A33A] flex-shrink-0" />
                <a href={`tel:${BRAND_CONFIG.contact.phoneRaw}`} className="hover:text-[#FFFDF8]">
                  {BRAND_CONFIG.contact.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#D5A33A] flex-shrink-0" />
                <a href={BRAND_CONFIG.contact.mailto} className="hover:text-[#FFFDF8] break-all">
                  {BRAND_CONFIG.contact.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimers */}
        <div className="pt-6 border-t border-[#244C73] text-[11px] text-[#FAF3DE]/70 leading-relaxed space-y-1.5">
          <p>{BRAND_CONFIG.financialDisclaimer}</p>
          <p>{BRAND_CONFIG.rateDisclaimer}</p>
        </div>

        {/* Copyright */}
        <div className="pt-4 border-t border-[#244C73] flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#FAF3DE]/70">
          <div>
            &copy; {new Date().getFullYear()} {BRAND_CONFIG.name}. All rights reserved.
          </div>
          <div>Pan-India Loan Assistance · Thane West, Maharashtra</div>
        </div>
      </div>
    </footer>
  );
};
