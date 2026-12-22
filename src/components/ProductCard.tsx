import React from 'react';
import { ArrowRight, CheckCircle2, FileText, UserCheck } from 'lucide-react';
import { LoanProduct } from '../types';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: LoanProduct;
  adminOverrideUrl?: string;
  adminOverrideAlt?: string;
  onExplore: (slug: string) => void;
  onApply: (loanName: string) => void;
  isFeatured?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  adminOverrideUrl,
  adminOverrideAlt,
  onExplore,
  onApply,
  isFeatured = false,
}) => {
  const combinedDocs = [
    ...(product.typicalDocuments?.common || []),
    ...(product.typicalDocuments?.selfEmployed || []),
    ...(product.typicalDocuments?.salaried || []),
  ];

  const primaryEligibility = product.eligibility?.[0] || 'Subject to lender policy';
  const primaryDocs = combinedDocs.slice(0, 2).join(' · ') || 'KYC, income & banking records';

  return (
    <article
      className={`group flex flex-col bg-[#FFFDF8] rounded-2xl border overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
        isFeatured
          ? 'border-[#D5A33A]/70'
          : 'border-[#E8E2D5] hover:border-[#D5A33A]/70'
      }`}
    >
      {/* 16:9 Unique Product Visual */}
      <button
        type="button"
        onClick={() => onExplore(product.slug)}
        className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173B5E] cursor-pointer"
        aria-label={`Explore ${product.name}`}
      >
        <ProductVisual
          product={product}
          adminOverrideUrl={adminOverrideUrl}
          adminOverrideAlt={adminOverrideAlt}
          aspectClassName="aspect-video"
        />
      </button>

      {/* Card Content */}
      <div className="flex flex-1 flex-col justify-between p-6 space-y-5">
        <div className="space-y-3.5">
          {/* Quiet unboxed metadata line */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#56697A]">
            <span className="font-semibold text-[#173B5E]">
              {product.isFacility ? 'Working Capital Facility' : product.category}
            </span>
            {product.maxTenure && (
              <>
                <span aria-hidden="true">·</span>
                <span>{product.maxTenure}</span>
              </>
            )}
          </div>

          {/* Product Name & Indicative Rate */}
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-[#173B5E] group-hover:text-[#0F263D] leading-snug">
              {product.name}
            </h3>
            {product.startingRate && (
              <p className="text-xs text-[#56697A]">
                Indicative rate:{' '}
                <span className="font-bold text-[#B88827] tabular-nums">
                  {product.startingRate}
                </span>
              </p>
            )}
          </div>

          {/* Short Description */}
          <p className="text-sm text-[#56697A] leading-relaxed line-clamp-2">
            {product.description}
          </p>

          {/* Key Benefits */}
          {product.benefits && product.benefits.length > 0 && (
            <div className="space-y-1.5 pt-2 border-t border-[#F0ECE2]">
              <p className="text-xs font-semibold text-[#173B5E]">Key Benefits</p>
              <ul className="space-y-1.5">
                {product.benefits.slice(0, 2).map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-[#56697A]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2BAE9B] shrink-0 mt-0.5" />
                    <span className="leading-snug">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Eligibility & Required Documentation Overview */}
          <div className="space-y-2 pt-2 border-t border-[#F0ECE2] text-xs text-[#56697A]">
            <div className="flex items-start gap-2">
              <UserCheck className="w-3.5 h-3.5 text-[#D5A33A] shrink-0 mt-0.5" />
              <span className="leading-snug">
                <strong className="text-[#173B5E] font-semibold">Eligibility:</strong>{' '}
                {primaryEligibility}
              </span>
            </div>
            <div className="flex items-start gap-2">
              <FileText className="w-3.5 h-3.5 text-[#173B5E] shrink-0 mt-0.5" />
              <span className="leading-snug line-clamp-2">
                <strong className="text-[#173B5E] font-semibold">Documents:</strong>{' '}
                {primaryDocs}
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="pt-4 border-t border-[#F0ECE2] grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onExplore(product.slug)}
            className="w-full py-2.5 px-3 rounded-lg text-xs font-semibold text-[#173B5E] bg-[#FBF7EE] border border-[#E8E2D5] hover:border-[#D5A33A] hover:bg-[#FAF3DE] transition-colors whitespace-nowrap cursor-pointer"
          >
            Explore Details
          </button>
          <button
            type="button"
            onClick={() => onApply(product.name)}
            className="w-full py-2.5 px-3 rounded-lg text-xs font-semibold text-[#FFFDF8] bg-[#173B5E] hover:bg-[#0F263D] transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <span>Apply Now</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#D5A33A]" />
          </button>
        </div>
      </div>
    </article>
  );
};
