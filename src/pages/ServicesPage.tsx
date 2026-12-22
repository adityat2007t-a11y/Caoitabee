import React, { useState, useEffect } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { LOAN_PRODUCTS, WORKING_CAPITAL_FACILITIES, BRAND_CONFIG } from '../config';
import { ProductCard } from '../components/ProductCard';
import { AdminProductImageModal } from '../components/AdminProductImageModal';
import {
  fetchProductImageOverrides,
  getAdminAccessToken,
  ProductImageOverrideMap,
} from '../services/productImageService';

interface ServicesPageProps {
  onSelectLoanForApply: (loanName: string) => void;
  onNavigateToDetail: (slug: string) => void;
}

type CatalogFilter = 'All' | 'Facilities' | 'MSME' | 'Retail' | 'Commercial' | 'Specialized';

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onSelectLoanForApply,
  onNavigateToDetail,
}) => {
  const [filter, setFilter] = useState<CatalogFilter>('All');
  const [imageOverrides, setImageOverrides] = useState<ProductImageOverrideMap>({});
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);

  const loadOverrides = (force = false) => {
    fetchProductImageOverrides(force).then(setImageOverrides);
  };

  useEffect(() => {
    loadOverrides();
    getAdminAccessToken().then((token) => setIsAdmin(Boolean(token)));
  }, []);

  const filtered =
    filter === 'All'
      ? LOAN_PRODUCTS
      : filter === 'Facilities'
      ? WORKING_CAPITAL_FACILITIES
      : LOAN_PRODUCTS.filter((p) => p.category === filter);

  const tabs: { key: CatalogFilter; label: string }[] = [
    { key: 'All', label: `All ${LOAN_PRODUCTS.length} Products` },
    { key: 'Facilities', label: 'Working Capital Facilities (6)' },
    { key: 'MSME', label: 'MSME' },
    { key: 'Retail', label: 'Retail' },
    { key: 'Commercial', label: 'Commercial' },
    { key: 'Specialized', label: 'Specialized' },
  ];

  return (
    <div className="w-full bg-[#FBF7EE] py-12 sm:py-16 px-4 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B88827]">
            Loan Product Catalogue
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#173B5E] text-balance">
            Structured Loan Solutions &amp; Trade Facilities
          </h1>
          <p className="text-sm sm:text-base text-[#56697A] leading-relaxed">
            Capitabee Financial Services assists with eligibility evaluation, documentation, and lender coordination across {BRAND_CONFIG.metrics.partnerNetwork} partner banks and NBFCs.
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-4">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                aria-pressed={filter === tab.key}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  filter === tab.key
                    ? 'bg-[#173B5E] text-[#FFFDF8] shadow-xs'
                    : 'bg-[#FFFDF8] text-[#173B5E] border border-[#E8E2D5] hover:border-[#D5A33A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Authorized admin-only product image manager trigger */}
          {isAdmin && (
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setAdminModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-[#173B5E] bg-[#FFFDF8] border border-[#D5A33A] hover:bg-[#FAF3DE] transition-colors cursor-pointer"
              >
                <ImageIcon className="w-3.5 h-3.5 text-[#D5A33A]" />
                <span>Manage Product Images</span>
              </button>
            </div>
          )}
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              adminOverrideUrl={imageOverrides[product.id]?.imageUrl}
              adminOverrideAlt={imageOverrides[product.id]?.altText}
              isFeatured={product.id === 'working-capital'}
              onExplore={onNavigateToDetail}
              onApply={onSelectLoanForApply}
            />
          ))}
        </div>

        {/* Dedicated Working Capital Facilities Section when viewing All */}
        {filter === 'All' && (
          <div className="space-y-6 pt-8 border-t border-[#E8E2D5]">
            <div className="max-w-2xl space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B88827]">
                Working Capital &amp; Trade Finance
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#173B5E]">
                Dedicated Credit Facilities
              </h2>
              <p className="text-sm text-[#56697A]">
                Explore Cash Credit (CC), Overdraft (OD), Bill Discounting, PCFC Export Credit, Bank Guarantee (BG), and Channel Financing with individual eligibility and documentation checklists.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {WORKING_CAPITAL_FACILITIES.map((facility) => (
                <ProductCard
                  key={facility.id}
                  product={facility}
                  adminOverrideUrl={imageOverrides[facility.id]?.imageUrl}
                  adminOverrideAlt={imageOverrides[facility.id]?.altText}
                  onExplore={onNavigateToDetail}
                  onApply={onSelectLoanForApply}
                />
              ))}
            </div>
          </div>
        )}

        {/* Rate Disclaimer */}
        <div className="bg-[#FFFDF8] rounded-xl p-4 border border-[#E8E2D5] text-xs text-[#56697A] text-center max-w-4xl mx-auto leading-relaxed">
          <strong className="text-[#173B5E]">Disclaimer:</strong> {BRAND_CONFIG.rateDisclaimer}
        </div>
      </div>

      {/* Authorized Admin Product Image Override Modal */}
      {isAdmin && (
        <AdminProductImageModal
          isOpen={adminModalOpen}
          onClose={() => setAdminModalOpen(false)}
          overrides={imageOverrides}
          onUpdated={() => loadOverrides(true)}
        />
      )}
    </div>
  );
};
