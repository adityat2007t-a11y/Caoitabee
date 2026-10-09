import React from 'react';
import {
  Building2,
  SlidersHorizontal,
  FileCheck,
  Globe2,
  SearchCheck,
  UserCheck,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

interface WhyCapitabeeProps {
  onNavigateToApply?: () => void;
}

const WHY_CARDS = [
  {
    number: '01',
    title: 'Multiple Lending Partners',
    copy: 'Explore financing options across a wide network of banks and lending institutions.',
    icon: Building2,
    tag: 'Institutional Reach',
  },
  {
    number: '02',
    title: 'Tailored Loan Assistance',
    copy: 'Solutions aligned with your financial requirement and profile.',
    icon: SlidersHorizontal,
    tag: 'Custom Structuring',
  },
  {
    number: '03',
    title: 'End-to-End Support',
    copy: 'Assistance from application and documentation through lender processing.',
    icon: FileCheck,
    tag: 'Frictionless Flow',
  },
  {
    number: '04',
    title: 'Pan-India Assistance',
    copy: 'Loan assistance available across India, subject to lender serviceability.',
    icon: Globe2,
    tag: 'National Coverage',
  },
  {
    number: '05',
    title: 'Transparent Process',
    copy: 'Clear communication around documentation, process and lender requirements.',
    icon: SearchCheck,
    tag: 'Zero Surprises',
  },
  {
    number: '06',
    title: 'Dedicated Assistance',
    copy: 'Get guidance throughout your loan journey.',
    icon: UserCheck,
    tag: 'Personal Advisory',
  },
];

export const WhyCapitabeeSection: React.FC<WhyCapitabeeProps> = ({ onNavigateToApply }) => {
  return (
    <section className="w-full bg-[#FFFDF8] py-16 px-4 lg:px-8 border-b border-[#E8E2D5]" id="why-capitabee">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FBF7EE] border border-[#D5A33A]/30 text-[#D5A33A] text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D5A33A]" />
            <span>Borrower Advantages</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173B5E]">
            Why Choose Capitabee?
          </h2>
          <p className="text-sm sm:text-base text-[#56697A] leading-relaxed">
            Backed by over ₹1,000 Cr+ in cumulative loan disbursements and 5,000+ satisfied borrowers across India, we bridge the gap between borrowers and financial institutions by combining deep underwriting insights, multi-lender access, and dedicated file coordination.
          </p>
        </div>

        {/* 6 Advantage Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.number}
                className="bg-[#FBF7EE] rounded-3xl p-6 sm:p-7 border border-[#E8E2D5] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:border-[#D5A33A]/60 hover:ring-2 hover:ring-[#D5A33A]/20 flex flex-col justify-between space-y-5 group relative"
              >
                <div className="space-y-4">
                  {/* Top Bar with Number & Icon */}
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-[#FFFDF8] border border-[#E8E2D5] flex items-center justify-center text-[#173B5E] group-hover:text-[#D5A33A] group-hover:border-[#D5A33A]/50 transition-all duration-300 shadow-2xs">
                      <Icon className="w-6 h-6 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-0.5" />
                    </div>
                    <span className="text-xs font-black text-[#7E90A0] tracking-widest font-mono">
                      {card.number}
                    </span>
                  </div>

                  {/* Title & Copy */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#2BAE9B] bg-[#E8F8F5] px-2 py-0.5 rounded-md border border-[#2BAE9B]/30 inline-block">
                      {card.tag}
                    </span>
                    <h3 className="text-lg font-extrabold text-[#173B5E] group-hover:text-[#D5A33A] transition-colors leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#56697A] leading-relaxed">
                      {card.copy}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E8E2D5]/80 flex items-center text-xs font-semibold text-[#173B5E] group-hover:text-[#D5A33A] transition-colors">
                  <span>Learn more</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Prompt */}
        <div className="text-center pt-2">
          <p className="text-xs text-[#56697A]">
            Have questions about your borrowing profile?{' '}
            <button
              onClick={onNavigateToApply}
              className="font-bold text-[#173B5E] hover:text-[#D5A33A] underline transition-colors cursor-pointer"
            >
              Connect with our loan officers for a file appraisal
            </button>
          </p>
        </div>
      </div>
    </section>
  );
};
