import React from 'react';
import { Hero } from '../components/Hero';
import { TrustStrip } from '../components/TrustStrip';
import { LenderTicker } from '../components/LenderTicker';
import { HappyCustomersSection } from '../components/HappyCustomersSection';
import { FindYourLoanSection } from '../components/FindYourLoanSection';
import { ServicesSection } from '../components/ServicesSection';
import { PartnerNetworkSection } from '../components/PartnerNetworkSection';
import { WhyCapitabeeSection } from '../components/WhyCapitabeeSection';
import { IndustriesSection } from '../components/IndustriesSection';
import { TrustProcessSection } from '../components/TrustProcessSection';
import { TwelveStageJourneySection } from '../components/TwelveStageJourneySection';
import { EMICalculatorSection } from '../components/EMICalculatorSection';
import { FAQSection } from '../components/FAQSection';
import { FinalCTASection } from '../components/FinalCTASection';

interface HomePageProps {
  onOpenApplyModal: (loanType?: string) => void;
  onOpenEMICalculator: () => void;
  onOpenAIAdvisor: () => void;
  onOpenWriteReview: () => void;
  onOpenShareModal: () => void;
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onOpenApplyModal,
  onOpenEMICalculator,
  onOpenAIAdvisor,
  onOpenWriteReview,
  onOpenShareModal,
  onNavigate,
}) => {
  const handleScrollToApply = (loanName?: string) => {
    onOpenApplyModal(loanName);
    const el = document.getElementById('apply-card');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="w-full flex flex-col">
      {/* 1. HERO SECTION (Headline, Copy, 4.5s Carousel, Ken Burns, Application Form) */}
      <Hero
        onOpenApplyModal={onOpenApplyModal}
        onOpenEMICalculator={onOpenEMICalculator}
        onOpenAIAdvisor={onOpenAIAdvisor}
        onNavigate={onNavigate}
      />

      {/* 2. HERO TRUST STAT STRIP (Count-Up Animations for Verified Metrics) */}
      <TrustStrip />

      {/* 3. INFINITE BANK / LENDER TICKER (Duplicate Track, Pause on Hover, Verified 35+ Lenders) */}
      <LenderTicker />

      {/* 4. CUSTOMER EXPERIENCES & REVIEWS (Real Supabase Reviews Only, Auto-Rotation, Exact Empty State) */}
      <HappyCustomersSection
        onOpenWriteReview={onOpenWriteReview}
        onOpenShareModal={onOpenShareModal}
        onNavigate={onNavigate}
      />

      {/* 5. "FIND YOUR LOAN" GUIDED EXPERIENCE (Home, Business, Working Capital, Property, Personal) */}
      <FindYourLoanSection
        onApplyForProduct={(loanName) => handleScrollToApply(loanName)}
      />

      {/* 6. SERVICES SECTION (17 Loan Products, Working Capital First, Gold Accent, Elevation) */}
      <ServicesSection
        onSelectLoanForApply={(loanName) => handleScrollToApply(loanName)}
        onNavigateToService={(slug) => onNavigate(`/services/${slug}`)}
      />

      {/* 7. PARTNER NETWORK SECTION (Verified 35+ Banks & NBFCs Ecosystem with Logos) */}
      <PartnerNetworkSection onNavigateToApply={() => onOpenApplyModal()} />

      {/* 7.5 INDUSTRIES & BUSINESS SEGMENTS SERVED */}
      <IndustriesSection />

      {/* 8. "WHY CAPITABEE" PREMIUM SECTION (6 Polished Cards, Line Icons, Subtle Border Glow) */}
      <WhyCapitabeeSection onNavigateToApply={() => onOpenApplyModal()} />

      {/* 9. TRUST / PROCESS SECTION ("From Application to Disbursement": Understand -> Apply -> Document -> Assess -> Sanction -> Disburse) */}
      <TrustProcessSection onStartApplication={() => handleScrollToApply()} />

      {/* 10. 12-STAGE TRANSPARENT LOAN JOURNEY (Desktop Stepper, Mobile Vertical Timeline) */}
      <TwelveStageJourneySection onNavigateToApply={() => onOpenApplyModal()} />

      {/* 11. INTERACTIVE EMI CALCULATOR (Precise Mathematics, Breakdown Bar, Amortization, Reset) */}
      <EMICalculatorSection onNavigateToApply={(l) => onOpenApplyModal(l)} />

      {/* 12. FAQ ACCORDION (10 Questions, Accurate Policies, Mandatory Legal Disclosures) */}
      <FAQSection onOpenAIAdvisor={onOpenAIAdvisor} />

      {/* 13. HIGH-END FINAL CTA SECTION ("Let's Find the Right Financing Route for You.") */}
      <FinalCTASection onApplyNow={() => handleScrollToApply()} />
    </div>
  );
};
