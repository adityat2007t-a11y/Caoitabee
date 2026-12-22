import React from 'react';
import {
  Factory,
  Truck,
  Stethoscope,
  Building2,
  Package,
  Briefcase,
  ShoppingBag,
  Globe2,
} from 'lucide-react';

interface SegmentItem {
  title: string;
  description: string;
  facilities: string;
  icon: React.ElementType;
}

const SEGMENTS: SegmentItem[] = [
  {
    title: 'Manufacturing & Industrial Units',
    description:
      'Funding support for industrial premises, plant expansion, machinery acquisition, and raw material working capital cycles.',
    facilities: 'Industrial Finance · CC/OD · Machinery Loan',
    icon: Factory,
  },
  {
    title: 'Trading, Distribution & Wholesalers',
    description:
      'Structured liquidity lines tailored for high-velocity inventory turnover, dealer receivables, and supplier payments.',
    facilities: 'Working Capital · Channel Financing · Bill Discounting',
    icon: Package,
  },
  {
    title: 'Exporters & Importers',
    description:
      'Trade-aligned credit facilities supporting cross-border purchase orders, LC requirements, and export receivables.',
    facilities: 'PCFC · Bank Guarantee · Export Finance',
    icon: Globe2,
  },
  {
    title: 'Logistics, Warehousing & Supply Chain',
    description:
      'Property and asset-backed financing for warehouse acquisition, storage expansion, and fleet operations.',
    facilities: 'Warehouse Finance · LAP · Commercial Loan',
    icon: Truck,
  },
  {
    title: 'Healthcare, Clinics & Diagnostics',
    description:
      'Financing assistance for hospital spaces, diagnostic equipment upgrades, and clinic expansion projects.',
    facilities: 'Equipment Finance · LAP · Business Loan',
    icon: Stethoscope,
  },
  {
    title: 'Real Estate & Commercial Offices',
    description:
      'Long-tenure mortgage assistance for commercial office spaces, showrooms, residential purchases, and construction.',
    facilities: 'Commercial Purchase · Home Loan · Construction',
    icon: Building2,
  },
  {
    title: 'Retail, Consumer & FMCG Brands',
    description:
      'Capital support for store expansion, seasonal stocking, and multi-location working capital management.',
    facilities: 'Unsecured Business Loan · Overdraft · LAP',
    icon: ShoppingBag,
  },
  {
    title: 'Professionals & Service Enterprises',
    description:
      'Advisory-led financing for CAs, architects, consultants, IT firms, and established service businesses.',
    facilities: 'Business Loan · Home Loan · Balance Transfer',
    icon: Briefcase,
  },
];

export const IndustriesSection: React.FC = () => {
  return (
    <section
      className="w-full bg-[#FFFDF8] py-16 px-4 lg:px-8 border-b border-[#E8E2D5]"
      id="industries-served"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="max-w-3xl space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D5A33A]">
            Segments We Assist
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#173B5E] tracking-tight text-balance">
            Industries &amp; Business Segments Served
          </h2>
          <p className="text-sm sm:text-base text-[#56697A] leading-relaxed">
            Our loan facilitation desk structures proposals across manufacturing, trade, commercial real estate, healthcare, and professional services nationwide.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SEGMENTS.map((seg, idx) => {
            const Icon = seg.icon;
            return (
              <div
                key={seg.title}
                className="bg-[#FBF7EE] rounded-2xl p-6 border border-[#E8E2D5] hover:border-[#D5A33A]/60 transition-colors flex flex-col justify-between gap-5"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-[#FFFDF8] border border-[#E8E2D5] flex items-center justify-center text-[#173B5E]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono tabular-nums text-[#7E90A0]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#173B5E] leading-snug">
                    {seg.title}
                  </h3>
                  <p className="text-xs text-[#56697A] leading-relaxed">
                    {seg.description}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#E8E2D5] text-[11px] font-medium text-[#2BAE9B]">
                  {seg.facilities}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
