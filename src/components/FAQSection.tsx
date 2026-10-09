import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Phone, MessageSquare } from 'lucide-react';
import { BRAND_CONFIG } from '../config';

interface FAQItem {
  q: string;
  a: string;
}

const FAQ_LIST: FAQItem[] = [
  {
    q: 'What loan products does Capitabee assist with?',
    a: 'We provide structured loan assistance for 17 specialized products including Working Capital (MSME, OD, CC, Bill Discounting), Home Loans, Loan Against Property (LAP), Unsecured Business Loans, Commercial Property Purchase, Industrial Property Loans, Machinery Loans, Construction Finance, Loan Against Shares, and Gold Loans.',
  },
  {
    q: 'Who can apply?',
    a: 'Salaried employees, self-employed professionals (doctors, CAs, architects, consultants), proprietorships, partnerships, LLPs, private limited companies, and public entities with regular income and serviceability can apply. Eligibility parameters differ by loan category.',
  },
  {
    q: 'What documents may be required?',
    a: 'Standard documentation includes KYC (PAN Card, Aadhaar Card), recent bank account statements (6–12 months), salary slips & Form 16 for salaried applicants, or 2–3 years audited balance sheets, P&L, ITRs, and GST returns for business applicants. Property documents are required for mortgage products.',
  },
  {
    q: 'How does the loan application process work?',
    a: 'Our process follows a 12-stage structured journey: Inquiry, Application, Documentation, Bank Login/Verification, Credit Assessment, In-Principle Sanction, Legal Verification, Technical Valuation, Final Sanction, OTC, Disbursement, and PDD compliance.',
  },
  {
    q: 'How long can processing take?',
    a: 'Turnaround time depends on the loan type and lender appraisal process. Unsecured business loans may be appraised within 3–7 business days, while secured mortgage and commercial loans typically require 10–21 business days due to legal title search and physical valuation procedures.',
  },
  {
    q: 'Can I track my application?',
    a: 'Yes. Upon registering an application, you are assigned a unique Application ID (e.g., CAP-2026-XXXXX). Authorized customers can log into the website Customer Portal to view real-time stage progress, document status, and loan officer updates.',
  },
  {
    q: 'How do I access the Customer Portal?',
    a: 'The Customer Portal is accessed directly on this website under the Customer Login link. Your login credentials (Customer ID and Password) are issued directly by an authorized Capitabee Loan Associate or CRM Processing Desk after your application is logged.',
  },
  {
    q: 'Are interest rates fixed?',
    a: 'Interest rates can be fixed, floating, or hybrid (fixed for an initial period and floating thereafter), depending on the lender and chosen product. Home loans are generally floating benchmarks linked to RBI repo rate (EBLR/RLLR).',
  },
  {
    q: 'Is loan approval guaranteed?',
    a: 'No. Loan approval, pricing, eligibility and disbursement are subject to the respective lender\'s policies and final assessment. Capitabee Financial Services acts as a professional loan facilitator to optimize your file structure and maximize sanction probabilities.',
  },
  {
    q: 'Which lenders may process my application?',
    a: 'We evaluate files across our network of 35+ partner banks and NBFCs, including premier institutions such as HDFC Bank, ICICI Bank, Axis Bank, State Bank of India, Kotak Mahindra Bank, IDFC FIRST Bank, Bajaj Finance, Tata Capital, and L&T Finance, aligning each file with the most suitable underwriting criteria.',
  },
];

interface FAQSectionProps {
  onOpenAIAdvisor?: () => void;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ onOpenAIAdvisor }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="w-full bg-[#FFFDF8] py-16 px-4 lg:px-8 border-b border-[#E8E2D5]" id="faq">
      <div className="max-w-4xl mx-auto space-y-10">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FBF7EE] border border-[#D5A33A]/30 text-[#D5A33A] text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5 text-[#D5A33A]" />
            <span>Clear & Honest Guidance</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173B5E]">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-[#56697A] leading-relaxed">
            Essential information regarding loan eligibility, documentation requirements, processing timelines, and customer portal access.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {FAQ_LIST.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-[#FBF7EE] rounded-2xl border border-[#E8E2D5] overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full px-5 py-4 text-left font-bold text-sm sm:text-base text-[#173B5E] flex items-center justify-between gap-4 hover:bg-[#FAF3DE]/50 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="leading-snug">{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#D5A33A] flex-shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#56697A] leading-relaxed border-t border-[#E8E2D5]/70">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Legal Disclaimer Box */}
        <div className="bg-[#FAF3DE]/70 rounded-2xl p-4.5 border border-[#D5A33A]/40 text-xs text-[#173B5E] leading-relaxed text-center">
          <strong>Mandatory Disclosure:</strong> Loan approval, pricing, eligibility and disbursement are subject to the respective lender's policies and final assessment.
        </div>

        {/* Quick Contact Box */}
        <div className="bg-[#173B5E] text-[#FFFDF8] rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md text-center sm:text-left">
          <div className="space-y-1">
            <h4 className="font-extrabold text-base sm:text-lg">Still have questions regarding your profile?</h4>
            <p className="text-xs sm:text-sm text-[#FAF3DE]">
              Connect with our loan officers for a one-on-one eligibility review.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={`tel:${BRAND_CONFIG.contact.phoneRaw}`}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-[#173B5E] bg-[#D5A33A] hover:bg-[#B88827] transition-all flex items-center gap-1.5 shadow-xs"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call +91 8010886625</span>
            </a>
            {onOpenAIAdvisor && (
              <button
                onClick={onOpenAIAdvisor}
                className="px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-[#244C73] hover:bg-[#2BAE9B] transition-all flex items-center gap-1.5 border border-[#FFFDF8]/20"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Ask AI Advisor</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
