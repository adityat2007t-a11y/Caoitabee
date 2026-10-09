import React from 'react';
import {
  FileSearch,
  FileSignature,
  FileCheck2,
  Scale,
  Award,
  BadgeCheck,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

interface TrustProcessProps {
  onStartApplication?: () => void;
}

const PROCESS_STEPS = [
  {
    step: 1,
    title: 'Understand',
    subtitle: 'Profile & Need Analysis',
    description: 'We evaluate your financing requirement, existing obligations, and determine optimal bank match.',
    icon: FileSearch,
  },
  {
    step: 2,
    title: 'Apply',
    subtitle: 'Application Registration',
    description: 'Formal application lodged with basic KYC details and assigned a unique tracked tracking ID.',
    icon: FileSignature,
  },
  {
    step: 3,
    title: 'Document',
    subtitle: 'File Preparation',
    description: 'Verification of income statements, GST returns, property chain documents, and legal titles.',
    icon: FileCheck2,
  },
  {
    step: 4,
    title: 'Assess',
    subtitle: 'Lender Underwriting',
    description: 'Credit assessment, risk rating, cash-flow vetting, and technical property valuation with the lender.',
    icon: Scale,
  },
  {
    step: 5,
    title: 'Sanction',
    subtitle: 'Formal Offer Letter',
    description: 'Lender issues sanction letter specifying eligible loan quantum, tenure, and approved interest rate.',
    icon: Award,
  },
  {
    step: 6,
    title: 'Disburse',
    subtitle: 'Fund Credit & PDD',
    description: 'Execution of loan agreement, over-the-counter compliance, and direct disbursement to borrower.',
    icon: BadgeCheck,
  },
];

export const TrustProcessSection: React.FC<TrustProcessProps> = ({ onStartApplication }) => {
  return (
    <section className="w-full bg-[#FBF7EE] py-16 px-4 lg:px-8 border-b border-[#E8E2D5]" id="process-flow">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFFDF8] border border-[#D5A33A]/40 text-[#D5A33A] text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D5A33A]" />
            <span>Structured Sourcing Flow</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173B5E]">
            From Application to Disbursement
          </h2>
          <p className="text-sm sm:text-base text-[#56697A] leading-relaxed">
            A clear, predictable roadmap from your initial inquiry to final fund credit. Every step is managed transparently without hidden delays.
          </p>
        </div>

        {/* Process Steps Grid with Connecting Line */}
        <div className="relative">
          {/* Subtle horizontal connecting line on desktop */}
          <div className="hidden lg:block absolute top-1/2 left-8 right-8 h-0.5 bg-[#E8E2D5] -translate-y-8 z-0 pointer-events-none" />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5 relative z-10">
            {PROCESS_STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.step}
                  className="bg-[#FFFDF8] rounded-2xl p-5 border border-[#E8E2D5] hover:border-[#D5A33A] hover:shadow-md transition-all flex flex-col justify-between space-y-4 group relative"
                >
                  {/* Step Number Badge */}
                  <div className="flex items-center justify-between">
                    <span className="w-8 h-8 rounded-xl bg-[#173B5E] text-[#FFFDF8] font-black text-xs flex items-center justify-center shadow-2xs group-hover:bg-[#D5A33A] transition-colors">
                      0{step.step}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-[#FAF3DE] text-[#D5A33A] flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Step Info */}
                  <div className="space-y-1.5 pt-1">
                    <h3 className="text-base font-extrabold text-[#173B5E] group-hover:text-[#D5A33A] transition-colors">
                      {step.title}
                    </h3>
                    <span className="text-[11px] font-bold text-[#2BAE9B] block">
                      {step.subtitle}
                    </span>
                    <p className="text-xs text-[#56697A] leading-relaxed pt-1">
                      {step.description}
                    </p>
                  </div>

                  {/* Flow Arrow (Mobile / Tablet indicator) */}
                  <div className="pt-2 border-t border-[#F0ECE2] flex items-center justify-between text-[11px] font-semibold text-[#7E90A0]">
                    <span>Step {step.step} of 6</span>
                    {idx < PROCESS_STEPS.length - 1 && (
                      <span className="text-[#D5A33A] font-bold lg:hidden">↓ Next</span>
                    )}
                    {idx === PROCESS_STEPS.length - 1 && (
                      <span className="text-[#2BAE9B] font-bold">Disbursed</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA Bar */}
        <div className="bg-[#FFFDF8] rounded-2xl p-6 border border-[#E8E2D5] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left max-w-4xl mx-auto shadow-2xs">
          <div>
            <h4 className="font-extrabold text-base text-[#173B5E]">Ready to begin your loan process?</h4>
            <p className="text-xs text-[#56697A] mt-0.5">
              Submit your preliminary details online and an authorized loan officer will review your requirement.
            </p>
          </div>
          <button
            onClick={onStartApplication}
            className="px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#D5A33A] hover:bg-[#B88827] transition-all shadow-xs flex items-center gap-2 whitespace-nowrap active:scale-95"
            id="trust-process-start-app-btn"
          >
            <span>Start Your Application</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
