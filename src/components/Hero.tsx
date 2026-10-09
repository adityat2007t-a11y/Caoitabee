import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  ArrowRight,
  Phone,
  Calculator,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Building,
} from 'lucide-react';
import { BRAND_CONFIG, LOAN_PRODUCTS } from '../config';
import { api } from '../services/api';

interface HeroProps {
  onOpenApplyModal?: (loanType?: string) => void;
  onOpenEMICalculator?: () => void;
  onOpenAIAdvisor?: () => void;
  onNavigate?: (path: string) => void;
  preselectedLoan?: string;
}

// Photorealistic high-resolution financial & business imagery
const HERO_SCENES = [
  {
    title: 'Home & Property Financing',
    description: 'Competitive home loan solutions with doorstep document assistance and pan-bank legal appraisal.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80',
    fallback: '/images/hero/home-loan.jpg',
    tag: 'Home Loan & LAP',
  },
  {
    title: 'MSME & Working Capital Credit',
    description: 'Structured credit facilities (OD/CC, Bill Discounting) to ensure uninterrupted business liquidity.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    fallback: '/images/hero/msme-business.jpg',
    tag: 'Working Capital & OD/CC',
  },
  {
    title: 'Commercial & Industrial Real Estate',
    description: 'Funding commercial offices, warehousing parks, and industrial factory plots across India.',
    image: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1200&q=80',
    fallback: '/images/hero/commercial-property.jpg',
    tag: 'Commercial Purchase',
  },
  {
    title: 'Dedicated Loan Advisory Desk',
    description: 'Experienced loan associates guiding your file through multi-lender underwriting and prompt sanction.',
    image: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1200&q=80',
    fallback: '/images/hero/loan-consultation.jpg',
    tag: 'Pan-India Assistance',
  },
  {
    title: 'Transparent Multi-Bank Evaluation',
    description: 'Direct evaluation across 35+ partner banks and NBFCs for the most favorable sanction terms.',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80',
    fallback: '/images/hero/finance-documents.jpg',
    tag: '35+ Lending Partners',
  },
];

export const Hero: React.FC<HeroProps> = ({
  onOpenApplyModal,
  onOpenEMICalculator,
  onOpenAIAdvisor,
  onNavigate,
  preselectedLoan,
}) => {
  // Carousel state
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    if (isPaused) return;

    // 4.5 second auto-rotation
    const timer = setInterval(() => {
      setActiveSceneIndex((prev) => (prev + 1) % HERO_SCENES.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [isPaused]);

  // Loan Application Form State (Existing Flow Preserved)
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [loanType, setLoanType] = useState(preselectedLoan || 'Working Capital (MSME)');
  const [requiredLoanAmount, setRequiredLoanAmount] = useState('');
  const [employmentType, setEmploymentType] = useState('Salaried');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [preferredContactMethod, setPreferredContactMethod] = useState<'Phone Call' | 'WhatsApp' | 'Email'>('Phone Call');
  const [associateName, setAssociateName] = useState('');

  // Submission Status
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<{
    success?: boolean;
    applicationId?: string;
    message?: string;
    notifications?: { whatsapp: string; sms: string };
    error?: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedLoan) {
      setLoanType(preselectedLoan);
    }
  }, [preselectedLoan]);

  const handleApplicationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !mobileNumber.trim() || !loanType || !requiredLoanAmount) {
      setSubmissionResult({
        error: 'Please fill in all mandatory fields (Full Name, Mobile Number, Loan Type, and Loan Amount).',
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
      fullName,
      mobileNumber,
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
        error: res.error || 'Submission failed. Please verify your details or call our loan desk.',
      });
    } else {
      setSubmissionResult({
        success: true,
        applicationId: res.applicationId,
        message: res.message || 'Application registered successfully.',
        notifications: res.notifications,
      });
      // Reset form fields
      setFullName('');
      setMobileNumber('');
      setEmail('');
      setRequiredLoanAmount('');
      setAssociateName('');
    }
  };

  return (
    <section className="relative w-full bg-[#FBF7EE] pt-8 pb-14 px-4 lg:px-8 border-b border-[#E8E2D5]">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* ================= LEFT COLUMN ================= */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFDF8] border border-[#D5A33A]/40 text-[#173B5E] text-xs font-semibold self-start shadow-2xs">
            <ShieldCheck className="w-4 h-4 text-[#D5A33A]" />
            <span>₹1,000 Cr+ Disbursed • 5,000+ Happy Customers • 35+ Partner Banks</span>
          </div>

          {/* Primary Headline & Supporting Copy */}
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl xl:text-5xl font-extrabold tracking-tight text-[#173B5E] leading-[1.15]">
              Smarter Loan Assistance.{' '}
              <span className="text-[#D5A33A] block sm:inline">Built Around Your Needs.</span>
            </h1>
            <p className="text-[#56697A] text-base sm:text-lg leading-relaxed pt-1 max-w-2xl">
              Explore tailored financing solutions through a wide network of banks and lending institutions, with assistance from application to disbursement.
            </p>
          </div>

          {/* Hero CTAs: Primary & Secondary */}
          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <button
              onClick={() => {
                const el = document.getElementById('apply-card');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
                else if (onOpenApplyModal) onOpenApplyModal();
              }}
              className="px-7 py-3 rounded-xl font-bold text-sm text-[#FFFDF8] bg-[#D5A33A] hover:bg-[#B88827] transition-all shadow-md flex items-center gap-2 active:scale-95"
              id="hero-primary-apply-cta"
            >
              <span>Apply Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={`tel:${BRAND_CONFIG.contact.phoneRaw}`}
              className="px-6 py-3 rounded-xl font-bold text-sm text-[#173B5E] bg-[#FFFDF8] border border-[#173B5E]/30 hover:bg-[#FAF3DE] hover:border-[#D5A33A] transition-all shadow-2xs flex items-center gap-2"
              id="hero-talk-expert-cta"
            >
              <Phone className="w-4 h-4 text-[#D5A33A]" />
              <span>Talk to an Expert</span>
            </a>

            {onOpenEMICalculator && (
              <button
                onClick={onOpenEMICalculator}
                className="px-5 py-3 rounded-xl font-semibold text-xs text-[#56697A] hover:text-[#173B5E] hover:bg-[#FFFDF8] border border-transparent hover:border-[#E8E2D5] transition-all flex items-center gap-1.5"
              >
                <Calculator className="w-4 h-4 text-[#2BAE9B]" />
                <span>EMI Calculator</span>
              </button>
            )}
          </div>

          {/* Quick Metrics Bar */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs font-bold text-[#173B5E] pt-1">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#D5A33A]" />
              <span>₹1,000 Cr+ Disbursed</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#2BAE9B]" />
              <span>5,000+ Happy Customers</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#173B5E]" />
              <span>35+ Partner Banks & NBFCs</span>
            </div>
          </div>

          {/* Automatic Photorealistic Image Carousel with Subtle Ken Burns Effect */}
          <div
            className="relative w-full h-64 sm:h-80 rounded-2xl overflow-hidden border border-[#E8E2D5] shadow-sm bg-[#173B5E]"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
          >
            {HERO_SCENES.map((scene, idx) => {
              const isActive = idx === activeSceneIndex;

              return (
                <div
                  key={scene.title}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${
                    isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                  aria-hidden={!isActive}
                >
                  <img
                    src={scene.image}
                    alt={scene.title}
                    className={`w-full h-full object-cover transition-transform duration-5000 ease-out motion-reduce:transform-none ${
                      isActive ? 'scale-105' : 'scale-100'
                    }`}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                  {/* Subtle Navy / Gold Readability Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F263D]/90 via-[#173B5E]/40 to-transparent flex flex-col justify-end p-5 sm:p-6 text-white select-none">
                    <span className="text-[11px] font-bold tracking-wider text-[#D5A33A] uppercase bg-[#173B5E]/85 backdrop-blur-xs px-2.5 py-1 rounded-md self-start mb-2 border border-[#D5A33A]/30">
                      {scene.tag}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">{scene.title}</h3>
                    <p className="text-xs sm:text-sm text-[#FAF3DE]/90 mt-1 line-clamp-2">{scene.description}</p>
                  </div>
                </div>
              );
            })}

            {/* Carousel Slide Indicators */}
            <div className="absolute bottom-3 right-4 flex items-center gap-1.5 z-10">
              {HERO_SCENES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveSceneIndex(i)}
                  className={`h-1.5 rounded-full transition-all motion-reduce:transition-none cursor-pointer ${
                    i === activeSceneIndex ? 'w-6 bg-[#D5A33A]' : 'w-2 bg-white/60 hover:bg-white'
                  }`}
                  aria-label={`View hero slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ================= RIGHT COLUMN: FAST APPLICATION FORM ================= */}
        <div className="lg:col-span-5" id="apply-card">
          <div className="bg-[#FFFDF8] rounded-3xl p-6 sm:p-8 border border-[#E8E2D5] shadow-md relative">
            <div className="border-b border-[#E8E2D5] pb-4 mb-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#D5A33A]">
                  Direct Loan Desk
                </span>
                <span className="text-[11px] text-[#2BAE9B] font-semibold bg-[#E8F8F5] px-2 py-0.5 rounded-md">
                  No Advance Fees
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#173B5E] mt-1">
                Apply for Loan Assistance
              </h2>
              <p className="text-xs text-[#56697A] mt-1">
                Submit basic information to check multi-bank eligibility and receive personal loan desk consultation.
              </p>
            </div>

            {/* Form Success Notification */}
            {submissionResult?.success && (
              <div className="p-4 mb-5 rounded-2xl bg-[#E8F8F5] border border-[#2BAE9B]/40 text-[#173B5E] space-y-2">
                <div className="flex items-center gap-2 text-[#2BAE9B] font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                  <span>Application Successfully Registered!</span>
                </div>
                <p className="text-xs text-[#56697A]">{submissionResult.message}</p>
                {submissionResult.applicationId && (
                  <div className="text-xs font-mono font-bold bg-[#FFFDF8] p-2 rounded-lg border border-[#2BAE9B]/30 flex items-center justify-between">
                    <span>Application ID:</span>
                    <span className="text-[#173B5E]">{submissionResult.applicationId}</span>
                  </div>
                )}
                <p className="text-[11px] text-[#7E90A0]">
                  Our loan officer will contact you shortly to review your required paperwork.
                </p>
              </div>
            )}

            {/* Form Error Notification */}
            {submissionResult?.error && (
              <div className="p-3.5 mb-5 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-600" />
                <span>{submissionResult.error}</span>
              </div>
            )}

            {/* Form Inputs */}
            <form onSubmit={handleApplicationSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#173B5E] mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Rajesh Kumar Sharma"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D5] bg-[#FBF7EE] text-[#173B5E] placeholder-[#7E90A0] text-sm focus:outline-none focus:ring-2 focus:ring-[#D5A33A]/50 focus:bg-[#FFFDF8] transition-all"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-[#173B5E] mb-1">
                    Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-xs font-bold text-[#7E90A0]">+91</span>
                    <input
                      type="tel"
                      required
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="9876543210"
                      maxLength={10}
                      className="w-full pl-11 pr-3.5 py-2.5 rounded-xl border border-[#E8E2D5] bg-[#FBF7EE] text-[#173B5E] placeholder-[#7E90A0] text-sm focus:outline-none focus:ring-2 focus:ring-[#D5A33A]/50 focus:bg-[#FFFDF8] transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#173B5E] mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="rajesh@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D5] bg-[#FBF7EE] text-[#173B5E] placeholder-[#7E90A0] text-sm focus:outline-none focus:ring-2 focus:ring-[#D5A33A]/50 focus:bg-[#FFFDF8] transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-[#173B5E] mb-1">
                    Loan Requirement <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={loanType}
                    onChange={(e) => setLoanType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D5] bg-[#FBF7EE] text-[#173B5E] text-sm focus:outline-none focus:ring-2 focus:ring-[#D5A33A]/50 focus:bg-[#FFFDF8] transition-all"
                  >
                    {LOAN_PRODUCTS.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#173B5E] mb-1">
                    Required Amount (₹) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={requiredLoanAmount}
                    onChange={(e) => setRequiredLoanAmount(e.target.value)}
                    placeholder="e.g. 50,00,000"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E2D5] bg-[#FBF7EE] text-[#173B5E] placeholder-[#7E90A0] text-sm focus:outline-none focus:ring-2 focus:ring-[#D5A33A]/50 focus:bg-[#FFFDF8] transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#173B5E] mb-1">
                    Employment
                  </label>
                  <select
                    value={employmentType}
                    onChange={(e) => setEmploymentType(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#E8E2D5] bg-[#FBF7EE] text-[#173B5E] text-xs focus:outline-none focus:ring-2 focus:ring-[#D5A33A]/50"
                  >
                    <option value="Salaried">Salaried</option>
                    <option value="Self-Employed">Self-Employed</option>
                    <option value="Business Owner">Business Owner</option>
                    <option value="Professional">Professional</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#173B5E] mb-1">City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Thane / Mumbai"
                    className="w-full px-3 py-2 rounded-xl border border-[#E8E2D5] bg-[#FBF7EE] text-[#173B5E] text-xs focus:outline-none focus:ring-2 focus:ring-[#D5A33A]/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#173B5E] mb-1">Contact Via</label>
                  <select
                    value={preferredContactMethod}
                    onChange={(e) => setPreferredContactMethod(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-[#E8E2D5] bg-[#FBF7EE] text-[#173B5E] text-xs focus:outline-none focus:ring-2 focus:ring-[#D5A33A]/50"
                  >
                    <option value="Phone Call">Phone Call</option>
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="Email">Email</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#7E90A0] mb-1">
                  Associate / Partner Referral Code (Optional)
                </label>
                <input
                  type="text"
                  value={associateName}
                  onChange={(e) => setAssociateName(e.target.value)}
                  placeholder="Referral associate name or ID (if applicable)"
                  className="w-full px-3 py-1.5 rounded-xl border border-[#E8E2D5] bg-[#FBF7EE] text-[#173B5E] text-xs focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-4 rounded-xl font-bold text-sm text-[#FFFDF8] bg-[#173B5E] hover:bg-[#0F263D] active:scale-98 transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                id="hero-form-submit-button"
              >
                {isSubmitting ? (
                  <span>Registering Application...</span>
                ) : (
                  <>
                    <span>Submit Loan Request</span>
                    <ArrowRight className="w-4 h-4 text-[#D5A33A]" />
                  </>
                )}
              </button>

              <p className="text-[10px] text-[#7E90A0] text-center leading-tight">
                By submitting, you authorize Capitabee Financial Services to contact you regarding loan assistance. Terms subject to lender assessment.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
