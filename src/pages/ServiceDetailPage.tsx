import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  FileText,
  ArrowRight,
  Phone,
  AlertCircle,
  UserCheck,
  ArrowLeft,
  MessageSquare,
} from 'lucide-react';
import {
  LOAN_PRODUCTS,
  WORKING_CAPITAL_FACILITIES,
  BRAND_CONFIG,
  findProductBySlug,
} from '../config';
import { api } from '../services/api';
import { ProductVisual } from '../components/ProductVisual';
import { ProductCard } from '../components/ProductCard';
import {
  fetchProductImageOverrides,
  ProductImageOverrideMap,
} from '../services/productImageService';

interface ServiceDetailPageProps {
  slug: string;
  onOpenAIAdvisor: () => void;
  onNavigateToAllServices: () => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  slug,
  onOpenAIAdvisor,
  onNavigateToAllServices,
}) => {
  const product = findProductBySlug(slug) || LOAN_PRODUCTS[0];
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

  // Form State
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [loanAmount, setLoanAmount] = useState('');
  const [employmentType, setEmploymentType] = useState('Self-Employed');
  const [city, setCity] = useState('');
  const [associateName, setAssociateName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<{
    success?: boolean;
    applicationId?: string;
    message?: string;
    error?: string;
  } | null>(null);

  const navigateToSlug = (nextSlug: string) => {
    window.history.pushState({}, '', `/services/${nextSlug}`);
    window.dispatchEvent(new PopStateEvent('popstate'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !mobileNumber.trim() || !loanAmount) {
      setSubmissionResult({ error: 'Please enter Name, Mobile Number, and Loan Amount.' });
      return;
    }

    const numericAmount = parseFloat(loanAmount.replace(/,/g, ''));
    if (isNaN(numericAmount) || numericAmount <= 0) {
      setSubmissionResult({ error: 'Please enter a valid numeric loan amount.' });
      return;
    }

    setIsSubmitting(true);
    setSubmissionResult(null);

    const res = await api.submitApplication({
      fullName,
      mobileNumber,
      email: email.trim() || undefined,
      loanType: product.name,
      requiredLoanAmount: numericAmount,
      employmentType,
      city: city.trim() || undefined,
      associateName: associateName.trim() || undefined,
    });

    setIsSubmitting(false);

    if (res.error) {
      setSubmissionResult({ error: res.error });
    } else {
      setSubmissionResult({
        success: true,
        applicationId: res.applicationId,
        message: 'Your application has been registered with our loan desk.',
      });
      setFullName('');
      setMobileNumber('');
      setEmail('');
      setLoanAmount('');
      setAssociateName('');
    }
  };

  const documentList = [
    ...(product.typicalDocuments?.common || []),
    ...(product.typicalDocuments?.salaried || []),
    ...(product.typicalDocuments?.selfEmployed || []),
  ];

  const isWorkingCapitalRoot = product.id === 'working-capital';

  return (
    <div className="w-full bg-[#FBF7EE] py-10 sm:py-14 px-4 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#56697A]">
          <button
            type="button"
            onClick={onNavigateToAllServices}
            className="inline-flex items-center gap-1 hover:text-[#173B5E] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Loan Products</span>
          </button>
          <span aria-hidden="true">/</span>
          {product.isFacility && product.parentSlug && (
            <>
              <button
                type="button"
                onClick={() => navigateToSlug(product.parentSlug!)}
                className="hover:text-[#173B5E] cursor-pointer"
              >
                Working Capital (MSME)
              </button>
              <span aria-hidden="true">/</span>
            </>
          )}
          <span className="text-[#173B5E] font-semibold">{product.name}</span>
        </div>

        {/* Hero Split */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7 space-y-7">
            {/* Dedicated 16:9 Product Hero Image */}
            <div className="rounded-2xl overflow-hidden border border-[#E8E2D5] shadow-sm bg-[#173B5E]">
              <ProductVisual
                product={product}
                adminOverrideUrl={imageOverrides[product.id]?.imageUrl}
                adminOverrideAlt={imageOverrides[product.id]?.altText}
                aspectClassName="aspect-video"
                priority
              />
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#56697A]">
                <span className="font-semibold text-[#B88827]">
                  {product.isFacility ? 'Working Capital Facility' : `${product.category} Finance`}
                </span>
                {product.maxTenure && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Tenure: {product.maxTenure}</span>
                  </>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#173B5E] text-balance">
                {product.name}
              </h1>

              <p className="text-sm sm:text-base text-[#56697A] leading-relaxed">
                {product.description}
              </p>

              {/* Indicative Rate Box */}
              <div className="bg-[#FFFDF8] p-4 rounded-xl border border-[#E8E2D5] flex flex-col sm:flex-row sm:items-center gap-3">
                <div>
                  <span className="text-[11px] font-medium text-[#56697A] block">
                    Indicative Starting Rate
                  </span>
                  <span className="text-xl font-extrabold text-[#B88827] tabular-nums">
                    {product.startingRate || 'Competitive Multi-Bank Rates'}
                  </span>
                </div>
                <span className="text-xs text-[#56697A] sm:border-l sm:border-[#E8E2D5] sm:pl-4 leading-snug">
                  Subject to lender credit policy, applicant profile, and final sanction approval.
                </span>
              </div>
            </div>

            {/* Key Benefits */}
            <div className="bg-[#FFFDF8] rounded-2xl p-6 border border-[#E8E2D5] space-y-4">
              <h2 className="text-base font-bold text-[#173B5E]">Key Benefits &amp; Highlights</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {[...product.benefits, ...product.keyHighlights].slice(0, 8).map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#173B5E]">
                    <CheckCircle2 className="w-4 h-4 text-[#2BAE9B] shrink-0 mt-0.5" />
                    <span className="leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Eligibility Overview */}
            <div className="bg-[#FFFDF8] rounded-2xl p-6 border border-[#E8E2D5] space-y-3">
              <div className="flex items-center gap-2 text-base font-bold text-[#173B5E]">
                <UserCheck className="w-4 h-4 text-[#D5A33A]" />
                <h2>Eligibility Overview</h2>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-[#56697A]">
                {product.eligibility.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D5A33A] shrink-0 mt-2" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Required Documentation */}
            <div className="bg-[#FFFDF8] rounded-2xl p-6 border border-[#E8E2D5] space-y-3">
              <div className="flex items-center gap-2 text-base font-bold text-[#173B5E]">
                <FileText className="w-4 h-4 text-[#173B5E]" />
                <h2>Required Documentation</h2>
              </div>
              <ul className="grid sm:grid-cols-2 gap-2.5 text-xs text-[#56697A]">
                {documentList.map((doc, dIdx) => (
                  <li key={dIdx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2BAE9B] shrink-0 mt-1.5" />
                    <span className="leading-snug">{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={onOpenAIAdvisor}
              className="px-4 py-2.5 rounded-lg text-xs font-semibold text-[#173B5E] bg-[#FFFDF8] border border-[#E8E2D5] hover:border-[#D5A33A] transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-[#2BAE9B]" />
              <span>Ask Loan Advisor about {product.name}</span>
            </button>
          </div>

          {/* Right Column: Direct Apply Form */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 bg-[#FFFDF8] rounded-2xl p-6 sm:p-7 border border-[#E8E2D5] shadow-sm space-y-5">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B88827]">
                Direct Application
              </p>
              <h2 className="text-xl font-bold text-[#173B5E]">Apply for {product.name}</h2>
              <p className="text-xs text-[#56697A] leading-relaxed">
                Submit your requirement below. Our team will evaluate options across our {BRAND_CONFIG.metrics.partnerNetwork} banking &amp; NBFC partner network.
              </p>
            </div>

            {submissionResult && (
              <div
                className={`p-4 rounded-xl text-xs border ${
                  submissionResult.success
                    ? 'bg-[#E8F8F5] border-[#2BAE9B]/50 text-[#173B5E]'
                    : 'bg-red-50 border-red-200 text-red-800'
                }`}
              >
                {submissionResult.success ? (
                  <div className="space-y-1.5">
                    <div className="font-bold text-sm text-[#173B5E] flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-[#2BAE9B]" />
                      <span>Application Registered</span>
                    </div>
                    <div className="font-mono text-xs font-bold text-[#173B5E]">
                      App ID: <span className="text-[#B88827]">{submissionResult.applicationId}</span>
                    </div>
                    <p className="text-[11px]">{submissionResult.message}</p>
                  </div>
                ) : (
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <span>{submissionResult.error}</span>
                  </div>
                )}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#173B5E] mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FFFDF8] border border-[#E8E2D5] rounded-lg text-[#173B5E] focus:ring-2 focus:ring-[#D5A33A] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#173B5E] mb-1">
                    Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="10-digit mobile"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFFDF8] border border-[#E8E2D5] rounded-lg text-[#173B5E] focus:ring-2 focus:ring-[#D5A33A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#173B5E] mb-1">Email</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFFDF8] border border-[#E8E2D5] rounded-lg text-[#173B5E] focus:ring-2 focus:ring-[#D5A33A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#173B5E] mb-1">
                    Loan Amount (₹) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 5000000"
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFFDF8] border border-[#E8E2D5] rounded-lg text-[#173B5E] focus:ring-2 focus:ring-[#D5A33A] focus:outline-none tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#173B5E] mb-1">Profile</label>
                  <select
                    value={employmentType}
                    onChange={(e) => setEmploymentType(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFFDF8] border border-[#E8E2D5] rounded-lg text-[#173B5E] focus:ring-2 focus:ring-[#D5A33A] focus:outline-none"
                  >
                    <option value="Self-Employed">Self-Employed</option>
                    <option value="Business Owner">Business Owner</option>
                    <option value="Salaried">Salaried</option>
                    <option value="Professional">Professional</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#173B5E] mb-1">City</label>
                  <input
                    type="text"
                    placeholder="City / location"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFFDF8] border border-[#E8E2D5] rounded-lg text-[#173B5E] focus:ring-2 focus:ring-[#D5A33A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#173B5E] mb-1">
                    Associate Name
                  </label>
                  <input
                    type="text"
                    placeholder="Optional"
                    value={associateName}
                    onChange={(e) => setAssociateName(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFFDF8] border border-[#E8E2D5] rounded-lg text-[#173B5E] focus:ring-2 focus:ring-[#D5A33A] focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-1 py-3 px-4 rounded-lg text-sm font-semibold text-[#FFFDF8] bg-[#173B5E] hover:bg-[#0F263D] transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
              >
                <span>{isSubmitting ? 'Submitting...' : `Apply for ${product.name}`}</span>
                <ArrowRight className="w-4 h-4 text-[#D5A33A]" />
              </button>
            </form>

            <div className="pt-2 text-center border-t border-[#F0ECE2]">
              <a
                href={`tel:${BRAND_CONFIG.contact.phoneRaw}`}
                className="text-xs text-[#173B5E] font-semibold hover:text-[#B88827] inline-flex items-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5 text-[#D5A33A]" />
                <span>Call Advisory Desk: {BRAND_CONFIG.contact.phone}</span>
              </a>
            </div>
          </div>
        </div>

        {/* If viewing Working Capital overview, show its 6 individual facility cards */}
        {isWorkingCapitalRoot && (
          <div className="space-y-6 pt-8 border-t border-[#E8E2D5]">
            <div className="max-w-2xl space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B88827]">
                Included Facilities
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#173B5E]">
                Explore Working Capital Sub-Products
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {WORKING_CAPITAL_FACILITIES.map((facility) => (
                <ProductCard
                  key={facility.id}
                  product={facility}
                  adminOverrideUrl={imageOverrides[facility.id]?.imageUrl}
                  adminOverrideAlt={imageOverrides[facility.id]?.altText}
                  onExplore={navigateToSlug}
                  onApply={() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Financial Disclaimer */}
        <p className="text-xs text-[#7E90A0] text-center max-w-3xl mx-auto leading-relaxed">
          {BRAND_CONFIG.rateDisclaimer}
        </p>
      </div>
    </div>
  );
};
