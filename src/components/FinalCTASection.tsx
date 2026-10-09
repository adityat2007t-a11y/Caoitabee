import React from 'react';
import { ArrowRight, MessageCircle, ShieldCheck, Phone } from 'lucide-react';
import { BRAND_CONFIG } from '../config';

interface FinalCTAProps {
  onApplyNow?: () => void;
}

export const FinalCTASection: React.FC<FinalCTAProps> = ({ onApplyNow }) => {
  return (
    <section className="w-full bg-[#173B5E] text-[#FFFDF8] py-16 sm:py-20 px-4 lg:px-8 relative overflow-hidden" id="final-cta">
      {/* Subtle luxury ambient pattern overlay */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#D5A33A_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="max-w-5xl mx-auto relative z-10 text-center space-y-8">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#244C73] border border-[#D5A33A]/40 text-[#D5A33A] text-xs font-bold uppercase tracking-wider">
          <ShieldCheck className="w-3.5 h-3.5 text-[#D5A33A]" />
          <span>Pan-India Loan Advisory Desk</span>
        </div>

        {/* Headings */}
        <div className="space-y-4 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#FFFDF8] leading-tight">
            Let's Find the Right Financing Route for You.
          </h2>
          <p className="text-base sm:text-lg text-[#FAF3DE]/90 leading-relaxed max-w-2xl mx-auto">
            Tell us what you need and our team can guide you through the available financing options.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            onClick={() => {
              if (onApplyNow) {
                onApplyNow();
              } else {
                const el = document.getElementById('apply-card');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="px-8 py-3.5 rounded-xl font-bold text-sm text-[#173B5E] bg-[#D5A33A] hover:bg-[#B88827] transition-all shadow-lg active:scale-95 flex items-center gap-2"
            id="final-cta-apply-btn"
          >
            <span>Apply Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <a
            href={BRAND_CONFIG.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 rounded-xl font-bold text-sm text-[#FFFDF8] bg-[#2BAE9B] hover:bg-[#1E8274] transition-all shadow-lg active:scale-95 flex items-center gap-2"
            id="final-cta-whatsapp-btn"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Talk on WhatsApp</span>
          </a>
        </div>

        {/* Supporting micro text */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-[#FAF3DE]/80">
          <span className="flex items-center gap-1.5 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D5A33A]" />
            ₹1,000 Cr+ Disbursed
          </span>
          <span className="flex items-center gap-1.5 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2BAE9B]" />
            5,000+ Happy Borrowers
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D5A33A]" />
            35+ Lending Partners Network
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2BAE9B]" />
            Official Assistance: +91 8010886625
          </span>
        </div>
      </div>
    </section>
  );
};
