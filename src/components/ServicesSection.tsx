import React, { useState } from 'react';
import {
  Coins,
  Home,
  Building2,
  Briefcase,
  Landmark,
  Factory,
  Warehouse,
  MapPin,
  Hammer,
  RefreshCw,
  TrendingUp,
  Cog,
  Cpu,
  Package,
  Layers,
  PieChart,
  ShieldCheck,
  ArrowRight,
  CheckCircle,
} from 'lucide-react';
import { LOAN_PRODUCTS, BRAND_CONFIG } from '../config';

interface ServicesSectionProps {
  onSelectLoanForApply?: (loanName: string) => void;
  onNavigateToService?: (slug: string) => void;
}

const iconMap: Record<string, React.ElementType> = {
  Coins,
  Home,
  Building2,
  Briefcase,
  Landmark,
  Factory,
  Warehouse,
  MapPin,
  Hammer,
  RefreshCw,
  TrendingUp,
  Cog,
  Cpu,
  Package,
  Layers,
  PieChart,
  ShieldCheck,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectLoanForApply,
  onNavigateToService,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'MSME' | 'Retail' | 'Commercial' | 'Specialized'>('All');

  const filteredProducts =
    selectedCategory === 'All'
      ? LOAN_PRODUCTS
      : LOAN_PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <section className="w-full bg-[#FFFDF8] py-16 px-4 lg:px-8 border-b border-[#E8E2D5]" id="services">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FBF7EE] border border-[#D5A33A]/30 text-[#D5A33A] text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D5A33A]" />
            <span>Structured Financial Products</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173B5E]">
            Comprehensive Loan Solutions Across India
          </h2>
          <p className="text-sm sm:text-base text-[#56697A] leading-relaxed">
            From MSME Working Capital credit to residential mortgages and specialized industrial real estate funding, we deliver structured credit assistance across 35+ banking institutions.
          </p>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-3">
            {(['All', 'MSME', 'Retail', 'Commercial', 'Specialized'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#173B5E] text-[#FFFDF8] shadow-xs'
                    : 'bg-[#FBF7EE] text-[#173B5E] border border-[#E8E2D5] hover:bg-[#FAF3DE] hover:border-[#D5A33A]'
                }`}
                aria-pressed={selectedCategory === cat}
              >
                {cat === 'All' ? 'All 17 Loan Products' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => {
            const Icon = iconMap[product.iconName] || Coins;
            const isWorkingCapital = product.id === 'working-capital';

            return (
              <div
                key={product.id}
                className="bg-[#FBF7EE] rounded-3xl p-6 sm:p-7 border border-[#E8E2D5] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-[#D5A33A] flex flex-col justify-between space-y-5 relative overflow-hidden group"
              >
                {/* Gold Accent Line that illuminates on hover */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-[#E8E2D5] group-hover:bg-[#D5A33A] transition-colors duration-300" />

                {isWorkingCapital && (
                  <div className="absolute top-3 right-6 bg-[#D5A33A] text-white text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full tracking-wider shadow-2xs">
                    Priority MSME Solution
                  </div>
                )}

                <div className="space-y-4 pt-1">
                  {/* Top Bar: Icon & Category */}
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-[#FFFDF8] border border-[#E8E2D5] flex items-center justify-center text-[#173B5E] group-hover:text-[#D5A33A] group-hover:border-[#D5A33A]/40 transition-all duration-300 shadow-2xs">
                      <Icon className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
                    </div>
                    <span className="text-[11px] font-bold text-[#56697A] uppercase tracking-wider bg-[#FFFDF8] border border-[#E8E2D5] px-2.5 py-1 rounded-md">
                      {product.category}
                    </span>
                  </div>

                  {/* Title & Starting Rate */}
                  <div>
                    <h3 className="text-xl font-extrabold text-[#173B5E] group-hover:text-[#D5A33A] transition-colors leading-snug">
                      {product.name}
                    </h3>
                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="text-xs font-semibold text-[#56697A]">Starting Rate:</span>
                      <span className="text-sm font-extrabold text-[#D5A33A]">
                        {product.startingRate || 'Competitive Market Rates'}
                      </span>
                    </div>
                  </div>

                  {/* Short Description */}
                  <p className="text-xs sm:text-sm text-[#56697A] leading-relaxed line-clamp-3">
                    {product.description}
                  </p>

                  {/* Sub-products (for Working Capital & specialized) */}
                  {product.subProducts && (
                    <div className="pt-2 border-t border-[#E8E2D5]">
                      <span className="text-[11px] font-bold text-[#173B5E] block mb-1.5">Includes:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {product.subProducts.map((sub, sIdx) => (
                          <span
                            key={sIdx}
                            className="text-[10px] bg-[#FFFDF8] text-[#173B5E] font-medium px-2 py-0.5 rounded border border-[#E8E2D5]"
                          >
                            {sub}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Key Highlights */}
                  <div className="space-y-1.5 pt-1">
                    {product.keyHighlights.slice(0, 2).map((h, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2 text-xs text-[#173B5E]">
                        <CheckCircle className="w-3.5 h-3.5 text-[#2BAE9B] flex-shrink-0 mt-0.5" />
                        <span className="leading-tight">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Actions: Explore CTA & Apply Now CTA */}
                <div className="pt-4 border-t border-[#E8E2D5] grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => onNavigateToService && onNavigateToService(product.slug)}
                    className="w-full py-2.5 px-3 rounded-xl text-xs font-bold text-[#173B5E] bg-[#FFFDF8] border border-[#E8E2D5] hover:bg-[#FAF3DE] hover:border-[#D5A33A] transition-all text-center"
                  >
                    Explore
                  </button>

                  <button
                    onClick={() => onSelectLoanForApply && onSelectLoanForApply(product.name)}
                    className="w-full py-2.5 px-3 rounded-xl text-xs font-bold text-[#FFFDF8] bg-[#D5A33A] hover:bg-[#B88827] active:scale-95 transition-all flex items-center justify-center gap-1 shadow-2xs"
                  >
                    <span>Apply Now</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Rate & Eligibility Disclaimer */}
        <div className="bg-[#FAF3DE]/70 rounded-2xl p-4 border border-[#D5A33A]/30 text-xs text-[#56697A] text-center max-w-4xl mx-auto leading-relaxed">
          <strong className="text-[#173B5E]">Disclaimer:</strong> {BRAND_CONFIG.rateDisclaimer}
        </div>
      </div>
    </section>
  );
};
