import React from 'react';
import {
  ShieldCheck,
  Building,
  CheckCircle2,
  Users2,
  TrendingUp,
  Globe2,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
} from 'lucide-react';
import { BRAND_CONFIG, TWELVE_STAGE_JOURNEY } from '../config';
import { LeadershipTeamSection } from '../components/LeadershipTeamSection';

interface AboutPageProps {
  onOpenApplyModal: () => void;
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenApplyModal, onNavigate }) => {
  return (
    <div className="w-full bg-[#FFFDF8] py-12 sm:py-16 px-4 lg:px-8 space-y-16">
      <div className="max-w-7xl mx-auto space-y-14">
        {/* Hero Banner */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FBF7EE] border border-[#D5A33A]/35 text-[#B88827] text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-[#D5A33A]" />
            <span>Official Profile</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#173B5E]">
            About Capitabee Financial Services
          </h1>
          <p className="text-base sm:text-lg text-[#56697A] leading-relaxed">
            Pan-India Loan Assistance for Home Loans, LAP, Business Loans, Working Capital, Commercial &amp; Industrial Property Loans, Gold Loans, and {BRAND_CONFIG.metrics.partnerNetwork} partner banks &amp; NBFCs.
          </p>
        </div>

        {/* Core Vision & Mission Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#E8E2D5] shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#FBF7EE] border border-[#E8E2D5] flex items-center justify-center text-[#D5A33A]">
              <Globe2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-[#173B5E]">Our Mission</h3>
            <p className="text-xs sm:text-sm text-[#56697A] leading-relaxed">
              To simplify access to institutional credit for Indian families, MSME entrepreneurs, and commercial enterprises through transparent coordination and multi-lender comparison.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#E8E2D5] shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#E8F8F5] border border-[#2BAE9B]/20 flex items-center justify-center text-[#2BAE9B]">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-[#173B5E]">Our Reach</h3>
            <p className="text-xs sm:text-sm text-[#56697A] leading-relaxed">
              Delivering structured loan facilitation across Indian states and union territories, bridging Tier-1 metros and emerging industrial corridors.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#E8E2D5] shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#FBF7EE] border border-[#E8E2D5] flex items-center justify-center text-[#173B5E]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-[#173B5E]">Transparent Process</h3>
            <p className="text-xs sm:text-sm text-[#56697A] leading-relaxed">
              We reduce administrative friction with structured file preparation, legal search coordination, technical property valuation follow-up, and lender logins.
            </p>
          </div>
        </div>

        {/* Facilitation Disclosure */}
        <div className="bg-[#FBF7EE] border-l-4 border-[#D5A33A] rounded-r-2xl p-5 text-xs sm:text-sm text-[#56697A] leading-relaxed">
          <strong className="text-[#173B5E]">Important Disclosure: </strong>
          {BRAND_CONFIG.companyDisclosure} All final sanction decisions, interest rates, fees, and terms rest solely with the respective lending institution.
        </div>

        {/* Leadership & Advisory Team Section */}
        <LeadershipTeamSection />

        {/* 12-Stage Journey Breakdown */}
        <div className="bg-[#FBF7EE] rounded-3xl p-8 sm:p-10 border border-[#E8E2D5] space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#173B5E]">
              The 12-Stage Transparent Journey
            </h2>
            <p className="text-xs sm:text-sm text-[#56697A]">
              Every customer file is tracked with complete transparency through each phase.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {TWELVE_STAGE_JOURNEY.map((stage) => (
              <div
                key={stage.stageNumber}
                className="bg-white rounded-xl p-4 border border-[#E8E2D5] space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-[#B88827]">
                    STAGE {stage.stageNumber.toString().padStart(2, '0')}
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-[#2BAE9B]" />
                </div>
                <h4 className="font-bold text-sm text-[#173B5E]">{stage.name}</h4>
                <p className="text-xs text-[#56697A] leading-tight">{stage.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Office & Operations Card */}
        <div className="bg-white rounded-3xl p-8 border border-[#E8E2D5] grid md:grid-cols-2 gap-8 items-center shadow-xs">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#B88827]">
              Corporate Office
            </span>
            <h3 className="text-2xl font-extrabold text-[#173B5E]">
              Capitabee Financial Services
            </h3>
            <p className="text-xs sm:text-sm text-[#56697A] leading-relaxed">
              Our central loan advisory office is located in Thane West, Maharashtra, coordinating with bank branch managers and regional credit hubs nationwide.
            </p>

            <div className="space-y-2 text-xs text-[#173B5E] pt-2">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D5A33A] flex-shrink-0 mt-0.5" />
                <a
                  href={BRAND_CONFIG.office.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline text-[#56697A]"
                >
                  {BRAND_CONFIG.office.address}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D5A33A] flex-shrink-0" />
                <a href={`tel:${BRAND_CONFIG.contact.phoneRaw}`} className="font-bold">
                  {BRAND_CONFIG.contact.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D5A33A] flex-shrink-0" />
                <span>{BRAND_CONFIG.contact.email}</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenApplyModal}
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-[#FFFDF8] bg-[#173B5E] hover:bg-[#0F263D] transition-colors flex items-center gap-2 shadow-xs cursor-pointer"
              >
                <span>Apply for Loan Consultation</span>
                <ArrowRight className="w-4 h-4 text-[#D5A33A]" />
              </button>
            </div>
          </div>

          <div className="bg-[#FBF7EE] rounded-2xl p-6 border border-[#E8E2D5] space-y-4">
            <h4 className="font-extrabold text-sm text-[#173B5E]">Lending Highlights</h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-center">
              <div className="bg-white p-3 rounded-xl border border-[#E8E2D5]">
                <div className="text-lg sm:text-xl font-extrabold text-[#B88827]">{BRAND_CONFIG.metrics.disbursedAmount}</div>
                <div className="text-[10px] text-[#56697A] font-medium">Loans Disbursed</div>
              </div>
              <div className="bg-white p-3 rounded-xl border border-[#E8E2D5]">
                <div className="text-lg sm:text-xl font-extrabold text-[#2BAE9B]">{BRAND_CONFIG.metrics.happyCustomersCount}</div>
                <div className="text-[10px] text-[#56697A] font-medium">Happy Customers</div>
              </div>
              <div className="bg-white p-3 rounded-xl border border-[#E8E2D5]">
                <div className="text-lg sm:text-xl font-extrabold text-[#173B5E]">{BRAND_CONFIG.metrics.partnerNetwork}</div>
                <div className="text-[10px] text-[#56697A] font-medium">Bank &amp; NBFC Network</div>
              </div>
              <div className="bg-white p-3 rounded-xl border border-[#E8E2D5]">
                <div className="text-lg sm:text-xl font-extrabold text-[#173B5E]">17</div>
                <div className="text-[10px] text-[#56697A] font-medium">Loan Products</div>
              </div>
              <div className="bg-white p-3 rounded-xl border border-[#E8E2D5]">
                <div className="text-lg sm:text-xl font-extrabold text-[#2BAE9B]">12-Stage</div>
                <div className="text-[10px] text-[#56697A] font-medium">Transparent Journey</div>
              </div>
              <div className="bg-white p-3 rounded-xl border border-[#E8E2D5]">
                <div className="text-lg sm:text-xl font-extrabold text-[#B88827]">Pan-India</div>
                <div className="text-[10px] text-[#56697A] font-medium">Nationwide Coverage</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
