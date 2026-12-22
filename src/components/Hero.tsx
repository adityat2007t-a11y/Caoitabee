import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Phone,
  CheckCircle2,
  AlertCircle,
  Calculator,
  Building2,
} from 'lucide-react';
import { BRAND_CONFIG, LOAN_PRODUCTS } from '../config';
import { api } from '../services/api';
import heroAdvisoryImg from '../assets/images/hero_business_advisory_1797932168070.jpg';
import heroCommercialImg from '../assets/images/hero_commercial_growth_1797932165559.jpg';
import heroMsmeImg from '../assets/images/hero_msme_enterprise_1797932167057.jpg';
import heroResidentialImg from '../assets/images/hero_residential_property_1797932166925.jpg';

interface HeroProps {
  onOpenApplyModal?: (loanType?: string) => void;
  onOpenEMICalculator?: () => void;
  onOpenAIAdvisor?: () => void;
  onNavigate?: (path: string) => void;
  preselectedLoan?: string;
}

const HERO_SCENES = [
  {
    title: 'Corporate & Business Loan Advisory',
    description:
      'Structured consultation connecting Indian entrepreneurs with banks and NBFCs for growth financing.',
    image: heroAdvisoryImg,
    tag: 'Advisory Desk',
  },
  {
    title: 'Working Capital & MSME Enterprise Credit',
    description:
      'Cash Credit, Overdraft, Bill Discounting, PCFC, Bank Guarantees, and Channel Financing solutions.',
    image: heroMsmeImg,
    tag: 'Working Capital',
  },
  {
    title: 'Commercial & Industrial Property Finance',
    description:
      'Long-tenure financing solutions for commercial offices, warehouses, and industrial premises.',
    image: heroCommercialImg,
    tag: 'Commercial Finance',
  },
  {
    title: 'Home Loans & Loan Against Property',
    description:
      'Assisted residential property financing, balance transfer, and LAP up to 25 years indicative tenure.',
    image: heroResidentialImg,
    tag: 'Home Loan & LAP',
  },
];

export const Hero: React.FC<HeroProps> = ({
  onOpenApplyModal,
  onOpenEMICalculator,
  onNavigate,
  preselectedLoan,
}) => {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches || isPaused) return;

    const timer = setInterval(() => {
      setActiveSceneIndex((prev) => (prev + 1) % HERO_SCENES.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isPaused]);

  // Quick Enquiry Form State (preserved working flow)
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [loanType, setLoanType] = useState(preselectedLoan || 'Working Capital (MSME)');
  const [requiredLoanAmount, setRequiredLoanAmount] = useState('');
  const [employmentType, setEmploymentType] = useState('Business Owner');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [preferredContactMethod, setPreferredContactMethod] = useState<
    'Phone Call' | 'WhatsApp' | 'Email'
  >('Phone Call');
  const [associateName, setAssociateName] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<{
    success?: boolean;
    applicationId?: string;
    message?: string;
    error?: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedLoan) setLoanType(preselectedLoan);
  }, [preselectedLoan]);

  const handleApplicationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = mobileNumber.replace(/[^0-9]/g, '');
    if (!fullName.trim() || cleanPhone.length < 10 || !loanType || !requiredLoanAmount) {
      setSubmissionResult({
        error: 'Please enter a valid full name, 10-digit mobile number, loan type, and amount.',
      });
      return;
    }

    const numericAmount = parseFloat(requiredLoanAmount.replace(/,/g, ''));
    if (isNaN(numericAmount) || numericAmount <= 0) {
      setSubmissionResult({
        error: 'Please enter a valid numeric loan amount.',
      });
      return;
    }

    setIsSubmitting(true);
    setSubmissionResult(null);

    const res = await api.submitApplication({
      fullName: fullName.trim(),
      mobileNumber: mobileNumber.trim(),
      email: email.trim() || undefined,
      loanType,
      requiredLoanAmount: numericAmount,
      employmentType,
      city: city.trim() || undefined,
      state: state.trim() || undefined,
      preferredContactMethod,
      associateName: associateName.trim() || undefined,
    });

    setIsSubmitting(false);

    if (res.error || !res.success) {
      setSubmissionResult({
        success: false,
        error:
          res.error ||
          'Submission failed. Please verify your details or call +91 8010886625.',
      });
    } else {
      setSubmissionResult({
        success: true,
        applicationId: res.applicationId,
        message: res.message || 'Application registered successfully.',
      });
      setFullName('');
      setMobileNumber('');
      setEmail('');
      setRequiredLoanAmount('');
      setAssociateName('');
    }
  };

  return (
    <section className="relative w-full bg-[#FBF7EE] pt-10 pb-14 px-4 lg:px-8 border-b border-[#E8E2D5]">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Left Column: Headline, CTAs & Editorial Imagery */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <p className="text-xs font-semibold text-[#D5A33A] tracking-wide">
              Pan-India Loan Assistance · 35+ Banking &amp; NBFC Partners
            </p>

            <h1 className="text-3xl sm:text-4xl xl:text-[50px] font-bold tracking-tight text-[#173B5E] leading-[1.12] text-balance">
              {BRAND_CONFIG.heroMainHeadingFirst}{' '}
              <span className="text-[#173B5E]">{BRAND_CONFIG.heroMainHeadingSecond}</span>
            </h1>

            <p className="text-[#56697A] text-base sm:text-lg leading-relaxed max-w-2xl">
              {BRAND_CONFIG.heroSubheading}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() =>
                  onNavigate ? onNavigate('/services') : onOpenApplyModal?.()
                }
                className="px-6 py-3 rounded-lg font-semibold text-sm text-[#FFFDF8] bg-[#173B5E] hover:bg-[#0F263D] transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                id="hero-primary-explore-cta"
              >
                <span>Explore Loan Solutions</span>
                <ArrowRight className="w-4 h-4 text-[#D5A33A]" />
              </button>

              <button
                onClick={() =>
                  onOpenApplyModal
                    ? onOpenApplyModal()
                    : document.getElementById('apply-card')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="px-6 py-3 rounded-lg font-semibold text-sm text-[#173B5E] bg-[#FFFDF8] border border-[#D5A33A] hover:bg-[#FAF3DE] transition-colors whitespace-nowrap cursor-pointer"
                id="hero-secondary-apply-cta"
              >
                Apply Now
              </button>

              {onOpenEMICalculator && (
                <button
                  onClick={onOpenEMICalculator}
                  className="px-3 py-2 text-xs font-semibold text-[#56697A] hover:text-[#173B5E] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <Calculator className="w-4 h-4 text-[#2BAE9B]" />
                  <span>EMI Calculator</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#56697A] pt-1">
              <span className="tabular-nums font-medium text-[#173B5E]">
                {BRAND_CONFIG.metrics.disbursedAmountLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums font-medium text-[#173B5E]">
                {BRAND_CONFIG.metrics.happyCustomersLabel}
              </span>
              <span aria-hidden="true">·</span>
              <a
                href={`tel:${BRAND_CONFIG.contact.phoneRaw}`}
                className="inline-flex items-center gap-1 hover:text-[#173B5E] font-medium"
              >
                <Phone className="w-3 h-3 text-[#D5A33A]" />
                <span>{BRAND_CONFIG.contact.phone}</span>
              </a>
            </div>
          </div>

          {/* Photorealistic Corporate Carousel */}
          <div
            className="relative w-full h-64 sm:h-80 lg:h-[340px] rounded-2xl overflow-hidden border border-[#E8E2D5] bg-[#173B5E]"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {HERO_SCENES.map((scene, idx) => {
              const isActive = idx === activeSceneIndex;
              return (
                <div
                  key={scene.title}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                    isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                  aria-hidden={!isActive}
                >
                  {failedImages[idx] ? (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-[#173B5E] text-[#FFFDF8] p-6 text-center">
                      <Building2 className="w-10 h-10 text-[#D5A33A] mb-3" />
                      <p className="font-semibold text-sm">{scene.title}</p>
                    </div>
                  ) : (
                    <img
                      src={scene.image}
                      alt={scene.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [idx]: true }))
                      }
                      className="w-full h-full object-cover"
                      loading={idx === 0 ? 'eager' : 'lazy'}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F263D]/85 via-[#0F263D]/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 flex flex-col gap-1 text-[#FFFDF8]">
                    <span className="text-[11px] font-medium text-[#D5A33A]">
                      {scene.tag}
                    </span>
                    <p className="text-base sm:text-lg font-semibold leading-snug">
                      {scene.title}
                    </p>
                    <p className="text-xs text-[#FAF3DE]/85 max-w-xl hidden sm:block">
                      {scene.description}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* Slide Controls */}
            <div className="absolute bottom-5 right-5 flex items-center gap-1.5 z-10">
              {HERO_SCENES.map((s, idx) => (
                <button
                  key={s.tag}
                  onClick={() => setActiveSceneIndex(idx)}
                  aria-label={`View slide ${idx + 1}: ${s.title}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === activeSceneIndex
                      ? 'w-6 bg-[#D5A33A]'
                      : 'w-2 bg-[#FFFDF8]/50 hover:bg-[#FFFDF8]'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Quick Enquiry Card */}
        <div
          id="apply-card"
          className="lg:col-span-5 bg-[#FFFDF8] rounded-2xl border border-[#E8E2D5] p-6 sm:p-7 flex flex-col justify-between shadow-sm"
        >
          <div className="space-y-4">
            <div className="space-y-1 border-b border-[#F0ECE2] pb-3.5">
              <p className="text-[11px] font-semibold text-[#2BAE9B]">
                Direct Enquiry Desk
              </p>
              <h2 className="text-xl font-bold text-[#173B5E]">
                Request Loan Assistance
              </h2>
              <p className="text-xs text-[#56697A]">
                Share your requirement. Do not enter Aadhaar, PAN, or bank account numbers here.
              </p>
            </div>

            {submissionResult && (
              <div
                className={`p-3.5 rounded-xl text-xs border ${
                  submissionResult.success
                    ? 'bg-[#E8F8F5] border-[#2BAE9B]/40 text-[#173B5E]'
                    : 'bg-red-50 border-red-200 text-red-800'
                }`}
              >
                {submissionResult.success ? (
                  <div className="space-y-1">
                    <div className="font-semibold flex items-center gap-1.5 text-[#1E8274]">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Enquiry Registered</span>
                    </div>
                    <p className="font-mono text-xs text-[#173B5E]">
                      Reference ID: <strong>{submissionResult.applicationId}</strong>
                    </p>
                    <p className="text-[11px] text-[#56697A]">
                      Our advisory team will connect with you regarding eligibility and next steps.
                    </p>
                  </div>
                ) : (
                  <div className="flex items-start gap-1.5">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <span>{submissionResult.error}</span>
                  </div>
                )}
              </div>
            )}

            <form onSubmit={handleApplicationSubmit} className="space-y-3">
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
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FFFDF8] border border-[#E8E2D5] rounded-lg text-[#173B5E] focus:outline-none focus:ring-2 focus:ring-[#173B5E]/20 focus:border-[#173B5E]"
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
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFFDF8] border border-[#E8E2D5] rounded-lg text-[#173B5E] focus:outline-none focus:ring-2 focus:ring-[#173B5E]/20 focus:border-[#173B5E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#173B5E] mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFFDF8] border border-[#E8E2D5] rounded-lg text-[#173B5E] focus:outline-none focus:ring-2 focus:ring-[#173B5E]/20 focus:border-[#173B5E]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#173B5E] mb-1">
                  Loan Product <span className="text-red-500">*</span>
                </label>
                <select
                  value={loanType}
                  onChange={(e) => setLoanType(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FFFDF8] border border-[#E8E2D5] rounded-lg text-[#173B5E] focus:outline-none focus:ring-2 focus:ring-[#173B5E]/20 focus:border-[#173B5E]"
                >
                  {LOAN_PRODUCTS.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name} {p.startingRate ? `(from ${p.startingRate})` : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#173B5E] mb-1">
                    Required Amount (₹) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 5000000"
                    value={requiredLoanAmount}
                    onChange={(e) => setRequiredLoanAmount(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFFDF8] border border-[#E8E2D5] rounded-lg text-[#173B5E] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#173B5E]/20 focus:border-[#173B5E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#173B5E] mb-1">
                    Profile Type
                  </label>
                  <select
                    value={employmentType}
                    onChange={(e) => setEmploymentType(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFFDF8] border border-[#E8E2D5] rounded-lg text-[#173B5E] focus:outline-none focus:ring-2 focus:ring-[#173B5E]/20 focus:border-[#173B5E]"
                  >
                    <option value="Business Owner">Business Owner</option>
                    <option value="Self-Employed">Self-Employed</option>
                    <option value="Salaried">Salaried</option>
                    <option value="Professional">Professional</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#173B5E] mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Thane / Mumbai"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFFDF8] border border-[#E8E2D5] rounded-lg text-[#173B5E] focus:outline-none focus:ring-2 focus:ring-[#173B5E]/20 focus:border-[#173B5E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#173B5E] mb-1">
                    Preferred Contact
                  </label>
                  <select
                    value={preferredContactMethod}
                    onChange={(e) =>
                      setPreferredContactMethod(
                        e.target.value as 'Phone Call' | 'WhatsApp' | 'Email'
                      )
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFFDF8] border border-[#E8E2D5] rounded-lg text-[#173B5E] focus:outline-none focus:ring-2 focus:ring-[#173B5E]/20 focus:border-[#173B5E]"
                  >
                    <option value="Phone Call">Phone Call</option>
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="Email">Email</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-lg text-sm font-semibold text-[#FFFDF8] bg-[#D5A33A] hover:bg-[#B88827] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                id="hero-enquiry-submit-btn"
              >
                <span>{isSubmitting ? 'Submitting Enquiry...' : 'Submit Loan Enquiry'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          <p className="text-[11px] text-[#7E90A0] leading-relaxed pt-3 mt-3 border-t border-[#F0ECE2]">
            Loan facilitation service only. Approval, interest rate, and tenure are subject to lender credit assessment. Need the full multi-step form?{' '}
            <button
              type="button"
              onClick={() => onOpenApplyModal?.(loanType)}
              className="text-[#173B5E] font-semibold hover:underline cursor-pointer"
            >
              Open guided application
            </button>
          </p>
        </div>
      </div>
    </section>
  );
};
