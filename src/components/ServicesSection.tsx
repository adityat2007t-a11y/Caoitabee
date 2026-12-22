import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { LOAN_PRODUCTS, WORKING_CAPITAL_FACILITIES, BRAND_CONFIG } from '../config';
import { ProductCard } from './ProductCard';
import {
  fetchProductImageOverrides,
  ProductImageOverrideMap,
} from '../services/productImageService';

interface ServicesSectionProps {
  onSelectLoanForApply?: (loanName: string) => void;
  onNavigateToService?: (slug: string) => void;
}

type CategoryFilter = 'All' | 'MSME' | 'Retail' | 'Commercial' | 'Specialized' | 'Facilities';

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectLoanForApply,
  onNavigateToService,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [imageOverrides, setImageOverrides] = useState<ProductImageOverrideMap>({});

  useEffect(() => {
    let active = true;
    fetchProductImageOverrides().then((map) => {
      if (active) setImageOverrides(map);
    });
    return () => {
      active = false;
    };
  }, []);

  const filteredProducts =
    selectedCategory === 'All'
      ? LOAN_PRODUCTS
      : selectedCategory === 'Facilities'
      ? WORKING_CAPITAL_FACILITIES
      : LOAN_PRODUCTS.filter((p) => p.category === selectedCategory);

  const tabs: { key: CategoryFilter; label: string }[] = [
    { key: 'All', label: `All ${LOAN_PRODUCTS.length} Products` },
    { key: 'Facilities', label: 'Working Capital Facilities (6)' },
    { key: 'MSME', label: 'MSME' },
    { key: 'Retail', label: 'Retail' },
    { key: 'Commercial', label: 'Commercial' },
    { key: 'Specialized', label: 'Specialized' },
  ];

  return (
    <section
      className="w-full bg-[#FBF7EE] py-16 px-4 lg:px-8 border-b border-[#E8E2D5]"
      id="services"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B88827]">
            Structured Financial Products
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173B5E] text-balance">
            Comprehensive Loan Solutions Across India
          </h2>
          <p className="text-sm sm:text-base text-[#56697A] leading-relaxed">
            Explore tailored financing solutions across {BRAND_CONFIG.metrics.partnerNetwork} banking institutions and NBFCs—each with dedicated documentation guidance and transparent sanction tracking.
          </p>

          {/* Interactive Category Filter Controls */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-3">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setSelectedCategory(tab.key)}
                aria-pressed={selectedCategory === tab.key}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === tab.key
                    ? 'bg-[#173B5E] text-[#FFFDF8] shadow-xs'
                    : 'bg-[#FFFDF8] text-[#173B5E] border border-[#E8E2D5] hover:border-[#D5A33A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Core Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              adminOverrideUrl={imageOverrides[product.id]?.imageUrl}
              adminOverrideAlt={imageOverrides[product.id]?.altText}
              isFeatured={product.id === 'working-capital'}
              onExplore={(slug) => onNavigateToService?.(slug)}
              onApply={(name) => onSelectLoanForApply?.(name)}
            />
          ))}
        </div>

        {/* Dedicated Working Capital Facilities Showcase when viewing All */}
        {selectedCategory === 'All' && (
          <div className="space-y-6 pt-6 border-t border-[#E8E2D5]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5 max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#B88827]">
                  Working Capital Suite
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#173B5E] text-balance">
                  Specialized MSME &amp; Trade Credit Facilities
                </h3>
                <p className="text-sm text-[#56697A]">
                  Individual product guides and financing structures for revolving credit, receivables, export finance, and contractual guarantees.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigateToService?.('working-capital')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#173B5E] hover:text-[#B88827] whitespace-nowrap cursor-pointer"
              >
                <span>View Working Capital Overview</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {WORKING_CAPITAL_FACILITIES.map((facility) => (
                <ProductCard
                  key={facility.id}
                  product={facility}
                  adminOverrideUrl={imageOverrides[facility.id]?.imageUrl}
                  adminOverrideAlt={imageOverrides[facility.id]?.altText}
                  onExplore={(slug) => onNavigateToService?.(slug)}
                  onApply={(name) => onSelectLoanForApply?.(name)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Indicative Rate Disclaimer */}
        <div className="bg-[#FFFDF8] rounded-xl p-4 border border-[#E8E2D5] text-xs text-[#56697A] text-center max-w-4xl mx-auto leading-relaxed">
          <strong className="text-[#173B5E]">Disclaimer:</strong> {BRAND_CONFIG.rateDisclaimer}
        </div>
      </div>
    </section>
  );
};
