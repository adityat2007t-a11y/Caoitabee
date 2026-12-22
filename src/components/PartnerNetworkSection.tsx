import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { PARTNER_NETWORK, BRAND_CONFIG } from '../config';
import { PartnerLogo } from './PartnerLogo';

interface PartnerNetworkProps {
  onNavigateToApply?: () => void;
}

export const PartnerNetworkSection: React.FC<PartnerNetworkProps> = ({ onNavigateToApply }) => {
  const [filter, setFilter] = useState<'All' | 'Private' | 'Public' | 'NBFC' | 'HFC'>('All');

  const displayList = PARTNER_NETWORK.filter((p) => {
    if (filter === 'All') return true;
    if (filter === 'Private') return p.type === 'Bank' && p.category.toLowerCase().includes('private');
    if (filter === 'Public') return p.type === 'Bank' && p.category.toLowerCase().includes('public');
    if (filter === 'HFC') return p.category.toLowerCase().includes('housing');
    if (filter === 'NBFC') return p.type === 'NBFC' && !p.category.toLowerCase().includes('housing');
    return true;
  });

  const filters: { key: 'All' | 'Private' | 'Public' | 'NBFC' | 'HFC'; label: string }[] = [
    { key: 'All', label: `All Partners (${PARTNER_NETWORK.length}+)` },
    { key: 'Private', label: 'Private Sector Banks' },
    { key: 'Public', label: 'Public Sector Banks' },
    { key: 'NBFC', label: 'NBFCs' },
    { key: 'HFC', label: 'HFCs' },
  ];

  return (
    <section className="w-full bg-[#FFFDF8] py-16 px-4 lg:px-8 border-b border-[#E8E2D5]" id="partners">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FBF7EE] border border-[#D5A33A]/35 text-[#B88827] text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D5A33A]" />
            <span>Banking &amp; NBFC Network</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173B5E]">
            {PARTNER_NETWORK.length}+ Leading Bank &amp; NBFC Partners
          </h2>
          <p className="text-sm sm:text-base text-[#56697A] leading-relaxed">
            We facilitate financing through premier public and private sector banks, housing finance companies, and NBFCs to help align your requirement with suitable lender policies.
          </p>

          {/* Filter Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-3">
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  filter === f.key
                    ? 'bg-[#173B5E] text-[#FFFDF8] shadow-xs'
                    : 'bg-[#FBF7EE] text-[#173B5E] border border-[#E8E2D5] hover:border-[#D5A33A]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Partner Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5 sm:gap-4">
          {displayList.map((partner) => (
            <div
              key={partner.name}
              className="bg-white rounded-2xl p-4 sm:p-4.5 border border-[#E8E2D5] hover:border-[#D5A33A] hover:shadow-md transition-all duration-200 flex flex-col items-center justify-between text-center group min-h-[135px]"
            >
              {/* Official Brand Logo */}
              <div className="w-full h-11 flex items-center justify-center py-1">
                <PartnerLogo name={partner.name} className="h-8 w-auto max-w-[125px]" />
              </div>

              {/* Exact Partner Name & Category */}
              <div className="w-full pt-2 border-t border-[#FBF7EE] mt-1">
                <span className="text-xs font-extrabold text-[#173B5E] group-hover:text-[#B88827] transition-colors line-clamp-1 leading-snug block">
                  {partner.name}
                </span>
                <span className="inline-block text-[10px] font-bold text-[#7E90A0] uppercase tracking-wider mt-0.5 line-clamp-1">
                  {partner.category}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <p className="text-[11px] text-[#7E90A0] text-center max-w-3xl mx-auto">
          {BRAND_CONFIG.companyDisclosure} Partner logos are displayed solely for identification of institutions within our sourcing network.
        </p>

        {/* Pan-India Banner */}
        <div className="bg-[#FBF7EE] rounded-2xl p-6 sm:p-8 border border-[#E8E2D5] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl font-extrabold text-[#173B5E]">
              Looking for Multiple Bank Options on Your Requirement?
            </h3>
            <p className="text-xs sm:text-sm text-[#56697A] max-w-2xl">
              One enquiry connects you with our loan advisory desk to evaluate eligible indicative terms across our partner network.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              const el = document.getElementById('apply-card');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
              else if (onNavigateToApply) onNavigateToApply();
            }}
            className="px-6 py-3 rounded-xl text-xs sm:text-sm font-bold text-[#FFFDF8] bg-[#173B5E] hover:bg-[#0F263D] transition-all shadow-sm flex items-center gap-2 flex-shrink-0 cursor-pointer"
          >
            <span>Compare Options &amp; Apply</span>
            <ArrowRight className="w-4 h-4 text-[#D5A33A]" />
          </button>
        </div>
      </div>
    </section>
  );
};
