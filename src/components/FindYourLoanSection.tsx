import React, { useState } from 'react';
import {
  Compass,
  Home,
  Briefcase,
  Coins,
  Building,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import { LOAN_PRODUCTS } from '../config';

interface FindYourLoanProps {
  onApplyForProduct?: (loanName: string) => void;
}

type LoanPurpose = 'Home' | 'Business' | 'Working Capital' | 'Property' | 'Personal';

interface PurposeOption {
  id: LoanPurpose;
  title: string;
  icon: React.ElementType;
  description: string;
  recommendedProducts: string[];
  guidanceNote: string;
}

const PURPOSES: PurposeOption[] = [
  {
    id: 'Working Capital',
    title: 'Working Capital (MSME)',
    icon: Coins,
    description: 'Operational liquidity, inventory financing, purchase orders, or managing payroll and seasonal spikes.',
    recommendedProducts: [
      'Working Capital (MSME)',
      'Overdraft & Cash Credit (OD/CC)',
      'Invoice & Bill Discounting',
      'Inventory / Stock Funding',
    ],
    guidanceNote: 'Best structured via revolving credit lines or invoice discounting to minimize ongoing interest charges.',
  },
  {
    id: 'Home',
    title: 'Home & Housing',
    icon: Home,
    description: 'Purchasing an under-construction flat, ready residential property, plot construction, or home renovation.',
    recommendedProducts: [
      'Home Loan',
      'Balance Transfer & Top-Up',
      'Construction Finance',
    ],
    guidanceNote: 'Sanction limits depend on applicant income, CIBIL score, and clear title legal clearance of the residential unit.',
  },
  {
    id: 'Business',
    title: 'Business Expansion',
    icon: Briefcase,
    description: 'Funding equipment, setting up a new branch, marketing initiatives, or scaling enterprise capacity.',
    recommendedProducts: [
      'Unsecured Business Loan',
      'Machinery & Equipment Loan',
      'Working Capital (MSME)',
    ],
    guidanceNote: 'Collateral-free and asset-backed options available based on business vintage and audited balance sheets.',
  },
  {
    id: 'Property',
    title: 'Commercial & Property',
    icon: Building,
    description: 'Commercial shop/office purchase, industrial plots, or unlocking liquidity by pledging existing owned real estate.',
    recommendedProducts: [
      'Loan Against Property (LAP)',
      'Commercial Property Purchase',
      'Industrial Property & Plot Purchase',
    ],
    guidanceNote: 'High loan-to-value (LTV) options with long tenures (up to 20–25 years) to keep monthly EMIs manageable.',
  },
  {
    id: 'Personal',
    title: 'Personal / Other Assets',
    icon: ShieldCheck,
    description: 'Urgent liquidity against listed shares, demat mutual funds, or gold jewelry with insured vault storage.',
    recommendedProducts: [
      'Gold Loan',
      'Loan Against Shares (LAS)',
    ],
    guidanceNote: 'Instant liquidity against pledged assets with zero income-document hurdles for standard regulatory limits.',
  },
];

export const FindYourLoanSection: React.FC<FindYourLoanProps> = ({ onApplyForProduct }) => {
  const [selectedPurpose, setSelectedPurpose] = useState<LoanPurpose>('Working Capital');

  const currentOption = PURPOSES.find((p) => p.id === selectedPurpose) || PURPOSES[0];

  // Resolve full loan product details from LOAN_PRODUCTS
  const recommendedProductDetails = LOAN_PRODUCTS.filter((lp) =>
    currentOption.recommendedProducts.includes(lp.name)
  );

  return (
    <section className="w-full bg-[#FFFDF8] py-14 px-4 lg:px-8 border-b border-[#E8E2D5]" id="find-your-loan">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Banner Card Header */}
        <div className="bg-[#FBF7EE] rounded-3xl p-6 sm:p-8 border border-[#E8E2D5] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#D5A33A] uppercase tracking-wider">
              <Compass className="w-4 h-4 text-[#D5A33A]" />
              <span>Interactive Decision Guide</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#173B5E]">
              Not sure which loan fits your requirement?
            </h3>
            <p className="text-sm text-[#56697A] leading-relaxed">
              Select your financing purpose below. Our advisory matrix maps your requirement to the most appropriate structured loan product and partner bank category.
            </p>
          </div>

          <div className="flex-shrink-0">
            <a
              href="#purpose-selector"
              className="px-6 py-3 rounded-xl font-bold text-xs sm:text-sm text-[#FFFDF8] bg-[#173B5E] hover:bg-[#0F263D] transition-all shadow-sm flex items-center gap-2"
            >
              <span>Explore Recommendations</span>
              <ArrowRight className="w-4 h-4 text-[#D5A33A]" />
            </a>
          </div>
        </div>

        {/* Guided Selector */}
        <div id="purpose-selector" className="space-y-6 pt-2">
          {/* Purpose Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {PURPOSES.map((purpose) => {
              const Icon = purpose.icon;
              const isSelected = selectedPurpose === purpose.id;

              return (
                <button
                  key={purpose.id}
                  onClick={() => setSelectedPurpose(purpose.id)}
                  className={`p-4 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between space-y-3 relative ${
                    isSelected
                      ? 'bg-[#173B5E] text-[#FFFDF8] border-[#173B5E] shadow-md ring-2 ring-[#D5A33A]/40'
                      : 'bg-[#FFFDF8] text-[#173B5E] border-[#E8E2D5] hover:border-[#D5A33A] hover:bg-[#FBF7EE]'
                  }`}
                  aria-pressed={isSelected}
                >
                  <div className="flex items-center justify-between w-full">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                        isSelected ? 'bg-[#244C73] text-[#D5A33A]' : 'bg-[#FBF7EE] text-[#173B5E]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    {isSelected && (
                      <span className="w-2 h-2 rounded-full bg-[#D5A33A] animate-pulse" />
                    )}
                  </div>

                  <div>
                    <span className="font-extrabold text-sm block leading-tight">
                      {purpose.title}
                    </span>
                    <span
                      className={`text-[11px] leading-tight block mt-1 line-clamp-2 ${
                        isSelected ? 'text-[#FAF3DE]' : 'text-[#56697A]'
                      }`}
                    >
                      {purpose.description}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Recommendation Display */}
          <div className="bg-[#FBF7EE] rounded-3xl p-6 sm:p-8 border border-[#E8E2D5] space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E8E2D5]">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#D5A33A] block">
                  Recommended Financing Solutions For
                </span>
                <h4 className="text-xl sm:text-2xl font-extrabold text-[#173B5E]">
                  {currentOption.title}
                </h4>
              </div>
              <div className="text-xs text-[#56697A] max-w-md bg-[#FFFDF8] px-4 py-2.5 rounded-xl border border-[#E8E2D5]">
                <strong className="text-[#173B5E]">Advisory Insight:</strong> {currentOption.guidanceNote}
              </div>
            </div>

            {/* Suggested Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {recommendedProductDetails.map((prod) => (
                <div
                  key={prod.id}
                  className="bg-[#FFFDF8] rounded-2xl p-5 border border-[#E8E2D5] hover:border-[#D5A33A] hover:shadow-md transition-all flex flex-col justify-between space-y-4 group"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#2BAE9B] bg-[#E8F8F5] px-2 py-0.5 rounded-md border border-[#2BAE9B]/30">
                        {prod.category}
                      </span>
                      {prod.startingRate && (
                        <span className="text-xs font-bold text-[#D5A33A]">
                          From {prod.startingRate}
                        </span>
                      )}
                    </div>

                    <h5 className="font-extrabold text-base text-[#173B5E] group-hover:text-[#D5A33A] transition-colors">
                      {prod.name}
                    </h5>

                    <p className="text-xs text-[#56697A] leading-relaxed line-clamp-2">
                      {prod.tagline || prod.description}
                    </p>

                    <div className="space-y-1 pt-1">
                      {prod.keyHighlights?.slice(0, 2).map((kh, kidx) => (
                        <div key={kidx} className="flex items-start gap-1.5 text-[11px] text-[#173B5E]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#2BAE9B] flex-shrink-0 mt-0.5" />
                          <span>{kh}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#F0ECE2] flex items-center justify-between">
                    <span className="text-[11px] text-[#7E90A0]">
                      {prod.maxTenure ? `Tenure: ${prod.maxTenure}` : 'Multi-bank quotes'}
                    </span>
                    <button
                      onClick={() => onApplyForProduct && onApplyForProduct(prod.name)}
                      className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-[#FFFDF8] bg-[#D5A33A] hover:bg-[#B88827] transition-all flex items-center gap-1 shadow-2xs"
                    >
                      <span>Apply Now</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Regulatory Disclaimer Note */}
            <p className="text-[11px] text-[#7E90A0] text-center pt-2">
              Note: Loan recommendations are based on stated financing purpose and do not guarantee final approval or rates. Lender sanction is subject to independent credit appraisal and verification.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
