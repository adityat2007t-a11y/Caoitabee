import React from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Instagram,
  ArrowRight,
  ShieldCheck,
  Building,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react';
import { BRAND_CONFIG, LOAN_PRODUCTS } from '../config';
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
    <footer className="w-full bg-[#173B5E] text-[#FFFDF8] border-t border-[#0F263D] pt-16 pb-8 px-4 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Top Company Brand & Positioning Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-10 border-b border-[#244C73]">
          <div className="space-y-2">
            <button onClick={() => handleNav('/')} className="text-left focus:outline-none cursor-pointer">
              <Logo size="md" />
            </button>
            <p className="text-xs text-[#FAF3DE]/80 max-w-md pt-1">
              <strong>{BRAND_CONFIG.name}</strong> • Over ₹1,000 Cr+ in cumulative loan disbursements and 5,000+ happy customers assisted across 35+ partner banks, housing finance corporations, and NBFCs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
            <a
              href={`tel:${BRAND_CONFIG.contact.phoneRaw}`}
              className="px-4 py-2 rounded-xl bg-[#244C73] hover:bg-[#D5A33A] hover:text-[#173B5E] transition-all flex items-center gap-2"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{BRAND_CONFIG.contact.phone}</span>
            </a>
            <a
              href={BRAND_CONFIG.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-[#2BAE9B] hover:bg-[#1E8274] text-[#FFFDF8] transition-all flex items-center gap-2"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp: +91 8010886625</span>
            </a>
            <a
              href={BRAND_CONFIG.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-[#244C73] hover:text-[#D5A33A] transition-all flex items-center gap-2"
            >
              <Instagram className="w-3.5 h-3.5 text-[#D5A33A]" />
              <span>@capitabee.fin</span>
            </a>
          </div>
        </div>

        {/* 7 Footer Columns (Requirement 18) */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-8 text-xs">
          {/* Col 1: Loan Solutions */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-extrabold uppercase tracking-widest text-[#D5A33A]">
              Loan Solutions
            </h4>
            <ul className="space-y-2 text-[#FAF3DE]/80">
              <li>
                <button onClick={() => handleNav('/services')} className="hover:text-[#FFFDF8] text-left">
                  All 17 Products
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/services/working-capital')} className="hover:text-[#FFFDF8] text-left">
                  Working Capital
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/services/home-loan')} className="hover:text-[#FFFDF8] text-left">
                  Home Loan
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/services/loan-against-property')} className="hover:text-[#FFFDF8] text-left">
                  Loan Against Property
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/services/unsecured-business-loan')} className="hover:text-[#FFFDF8] text-left">
                  Business Loan
                </button>
              </li>
            </ul>
          </div>

          {/* Col 2: Business & Working Capital */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-extrabold uppercase tracking-widest text-[#D5A33A]">
              Business & WC
            </h4>
            <ul className="space-y-2 text-[#FAF3DE]/80">
              <li>
                <button onClick={() => handleNav('/services/overdraft-cash-credit')} className="hover:text-[#FFFDF8] text-left">
                  OD / CC Facilities
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/services/invoice-bill-discounting')} className="hover:text-[#FFFDF8] text-left">
                  Bill Discounting
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/services/machinery-equipment-loan')} className="hover:text-[#FFFDF8] text-left">
                  Machinery Loan
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/services/inventory-stock-funding')} className="hover:text-[#FFFDF8] text-left">
                  Inventory Funding
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Home & Property */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-extrabold uppercase tracking-widest text-[#D5A33A]">
              Home & Property
            </h4>
            <ul className="space-y-2 text-[#FAF3DE]/80">
              <li>
                <button onClick={() => handleNav('/services/home-loan')} className="hover:text-[#FFFDF8] text-left">
                  Home Purchase
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/services/balance-transfer-topup')} className="hover:text-[#FFFDF8] text-left">
                  Balance Transfer
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/services/construction-finance')} className="hover:text-[#FFFDF8] text-left">
                  Construction Loan
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/emi-calculator')} className="hover:text-[#FFFDF8] text-left">
                  EMI Calculator
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Commercial Finance */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-extrabold uppercase tracking-widest text-[#D5A33A]">
              Commercial
            </h4>
            <ul className="space-y-2 text-[#FAF3DE]/80">
              <li>
                <button onClick={() => handleNav('/services/commercial-property-purchase')} className="hover:text-[#FFFDF8] text-left">
                  Commercial Purchase
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/services/industrial-property-purchase')} className="hover:text-[#FFFDF8] text-left">
                  Industrial Property
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/services/warehouse-financing')} className="hover:text-[#FFFDF8] text-left">
                  Warehouse Finance
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/partners')} className="hover:text-[#FFFDF8] text-left">
                  35+ Lending Partners
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Customer Support */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-extrabold uppercase tracking-widest text-[#D5A33A]">
              Support
            </h4>
            <ul className="space-y-2 text-[#FAF3DE]/80">
              <li>
                <button onClick={() => handleNav('/resources/documents')} className="hover:text-[#FFFDF8] text-left">
                  Document Checklist
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/about')} className="hover:text-[#FFFDF8] text-left">
                  12-Stage Journey
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/reviews')} className="hover:text-[#FFFDF8] text-left">
                  Customer Experiences
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/reviews/write')} className="hover:text-[#FFFDF8] text-left">
                  Write a Review
                </button>
              </li>
            </ul>
          </div>

          {/* Col 6: Customer Portal */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-extrabold uppercase tracking-widest text-[#D5A33A]">
              Customer Portal
            </h4>
            <ul className="space-y-2 text-[#FAF3DE]/80">
              <li>
                <button onClick={() => handleNav('/login')} className="hover:text-[#D5A33A] text-left font-bold text-[#FFFDF8]">
                  Customer Login
                </button>
              </li>
              <li>
                <span className="text-[#FAF3DE]/60 block text-[10px]">
                  Requires Customer ID + Password issued by Capitabee Loan Desk
                </span>
              </li>
              <li>
                <button onClick={() => handleNav('/login')} className="hover:text-[#FFFDF8] text-left">
                  Track Application
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/login')} className="hover:text-[#FFFDF8] text-left">
                  Upload Documents
                </button>
              </li>
            </ul>
          </div>

          {/* Col 7: Contact Us */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-extrabold uppercase tracking-widest text-[#D5A33A]">
              Contact Us
            </h4>
            <div className="space-y-2 text-[#FAF3DE]/80">
              <div className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#D5A33A] flex-shrink-0 mt-0.5" />
                <span className="leading-tight text-[11px]">
                  101, Ganesh Tower, Dada Patil Wadi, Thane (W), Maharashtra - 400602
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#D5A33A] flex-shrink-0" />
                <a href={`tel:${BRAND_CONFIG.contact.phoneRaw}`} className="hover:text-[#D5A33A]">
                  +91 8010886625
                </a>
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#D5A33A] flex-shrink-0" />
                <a href={BRAND_CONFIG.contact.mailto} className="hover:text-[#D5A33A] truncate">
                  info.capitabee@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer */}
        <div className="pt-6 border-t border-[#244C73] text-[11px] text-[#FAF3DE]/70 leading-relaxed space-y-2">
          <p>
            <strong>Financial Disclaimer:</strong> {BRAND_CONFIG.financialDisclaimer}
          </p>
          <p>
            {BRAND_CONFIG.rateDisclaimer}
          </p>
        </div>

        {/* Bottom Bar: Copyright & Legal Policy Links */}
        <div className="pt-4 border-t border-[#244C73] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF3DE]/70">
          <div>
            © {new Date().getFullYear()} <strong>{BRAND_CONFIG.name}</strong>. All rights reserved.
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[11px]">
            <button onClick={() => handleNav('/privacy-policy')} className="hover:text-[#FFFDF8]">
              Privacy Policy
            </button>
            <span>•</span>
            <button onClick={() => handleNav('/terms')} className="hover:text-[#FFFDF8]">
              Terms & Conditions
            </button>
            <span>•</span>
            <button onClick={() => handleNav('/disclaimer')} className="hover:text-[#FFFDF8]">
              Disclaimer
            </button>
            <span>•</span>
            <button onClick={() => handleNav('/cookie-policy')} className="hover:text-[#FFFDF8]">
              Cookie Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
