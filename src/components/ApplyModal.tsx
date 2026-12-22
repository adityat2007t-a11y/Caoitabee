import React, { useState, useEffect } from 'react';
import {
  X,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  User,
  Briefcase,
  FileText,
  ClipboardCheck,
} from 'lucide-react';
import { LOAN_PRODUCTS } from '../config';
import { api } from '../services/api';

interface ApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialLoanType?: string;
}

const STEPS = [
  { id: 1, title: 'Personal', icon: User },
  { id: 2, title: 'Loan Info', icon: FileText },
  { id: 3, title: 'Profile', icon: Briefcase },
  { id: 4, title: 'Review', icon: ClipboardCheck },
];

export const ApplyModal: React.FC<ApplyModalProps> = ({
  isOpen,
  onClose,
  initialLoanType,
}) => {
  const [step, setStep] = useState(1);

  // Step 1: Personal
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('Maharashtra');

  // Step 2: Loan Info
  const [loanType, setLoanType] = useState(initialLoanType || 'Working Capital (MSME)');
  const [requiredLoanAmount, setRequiredLoanAmount] = useState('');
  const [loanPurpose, setLoanPurpose] = useState('');
  const [preferredContactMethod, setPreferredContactMethod] = useState<'Phone Call' | 'WhatsApp' | 'Email'>('Phone Call');

  // Step 3: Business / Employment
  const [employmentType, setEmploymentType] = useState('Self-Employed');
  const [companyOrBusinessName, setCompanyOrBusinessName] = useState('');
  const [incomeRange, setIncomeRange] = useState('');
  const [experienceYears, setExperienceYears] = useState('');
  const [associateName, setAssociateName] = useState('');

  // Step 4: Consent
  const [consentContact, setConsentContact] = useState(false);
  const [consentDisclosure, setConsentDisclosure] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [stepError, setStepError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    success?: boolean;
    applicationId?: string;
    error?: string;
  } | null>(null);

  useEffect(() => {
    if (initialLoanType) {
      setLoanType(initialLoanType);
    }
  }, [initialLoanType]);

  useEffect(() => {
    if (isOpen) {
      setStepError(null);
      setResult(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const formatCurrency = (val: string) => {
    const num = parseFloat(val.replace(/,/g, ''));
    if (isNaN(num) || num <= 0) return '—';
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(num);
  };

  const validateStep = (targetStep: number): boolean => {
    setStepError(null);
    if (targetStep === 1) {
      const cleanPhone = mobileNumber.replace(/\D/g, '').slice(-10);
      if (!fullName.trim()) {
        setStepError('Please enter your full name.');
        return false;
      }
      if (cleanPhone.length !== 10) {
        setStepError('Please enter a valid 10-digit mobile number.');
        return false;
      }
      if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setStepError('Please enter a valid email address.');
        return false;
      }
      if (!city.trim()) {
        setStepError('Please enter your city.');
        return false;
      }
    }
    if (targetStep === 2) {
      const numericAmount = parseFloat(requiredLoanAmount.replace(/,/g, ''));
      if (isNaN(numericAmount) || numericAmount < 50000) {
        setStepError('Please enter a valid required loan amount (minimum ₹50,000).');
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(4, s + 1));
    }
  };

  const handleBack = () => {
    setStepError(null);
    setStep((s) => Math.max(1, s - 1));
  };

  const handleResetAndClose = () => {
    setStep(1);
    setFullName('');
    setMobileNumber('');
    setEmail('');
    setCity('');
    setRequiredLoanAmount('');
    setLoanPurpose('');
    setCompanyOrBusinessName('');
    setIncomeRange('');
    setExperienceYears('');
    setAssociateName('');
    setConsentContact(false);
    setConsentDisclosure(false);
    setStepError(null);
    setResult(null);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consentContact || !consentDisclosure) {
      setStepError('Please accept both consent confirmations before submitting.');
      return;
    }

    const numericAmount = parseFloat(requiredLoanAmount.replace(/,/g, ''));
    const cleanPhone = mobileNumber.replace(/\D/g, '').slice(-10);

    setIsSubmitting(true);
    setStepError(null);
    setResult(null);

    const metaNotes = [
      'Submitted via 4-step website wizard',
      loanPurpose ? `Purpose: ${loanPurpose.trim()}` : '',
      companyOrBusinessName ? `Entity: ${companyOrBusinessName.trim()}` : '',
      incomeRange ? `Income/Turnover: ${incomeRange.trim()}` : '',
      experienceYears ? `Vintage/Exp: ${experienceYears.trim()}` : '',
    ]
      .filter(Boolean)
      .join(' | ');

    const res = await api.submitApplication({
      fullName: fullName.trim(),
      mobileNumber: cleanPhone,
      email: email.trim() || undefined,
      loanType,
      requiredLoanAmount: numericAmount,
      employmentType,
      city: city.trim(),
      state: state.trim() || 'Maharashtra',
      preferredContactMethod,
      associateName: associateName.trim() || undefined,
      notes: metaNotes,
    });

    setIsSubmitting(false);

    if (res.error || !res.success) {
      setResult({
        success: false,
        error: res.error || 'Submission failed. Please retry or call +91 8010886625.',
      });
    } else {
      setResult({
        success: true,
        applicationId: res.applicationId,
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F263D]/60 backdrop-blur-xs">
      <div className="bg-[#FFFDF8] rounded-3xl w-full max-w-xl border border-[#E8E2D5] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 bg-[#FBF7EE] border-b border-[#E8E2D5] flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#B88827]">
              Pan-India Loan Assistance
            </span>
            <h3 className="font-extrabold text-lg text-[#173B5E]">
              Apply for Loan Assistance
            </h3>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close application form"
            className="p-2 rounded-xl text-[#56697A] hover:text-[#173B5E] hover:bg-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stepper Bar (hidden after success) */}
        {!result?.success && (
          <div className="px-6 py-3.5 bg-white border-b border-[#E8E2D5]">
            <div className="grid grid-cols-4 gap-2">
              {STEPS.map((item) => {
                const Icon = item.icon;
                const isActive = step === item.id;
                const isDone = step > item.id;
                return (
                  <div key={item.id} className="flex flex-col items-center gap-1.5">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border transition-colors ${
                        isDone
                          ? 'bg-[#2BAE9B] border-[#2BAE9B] text-white'
                          : isActive
                          ? 'bg-[#173B5E] border-[#173B5E] text-[#D5A33A]'
                          : 'bg-[#FBF7EE] border-[#E8E2D5] text-[#7E90A0]'
                      }`}
                    >
                      {isDone ? <CheckCircle2 className="w-4 h-4" /> : <Icon className="w-3.5 h-3.5" />}
                    </div>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider ${
                        isActive ? 'text-[#173B5E]' : isDone ? 'text-[#1E8274]' : 'text-[#7E90A0]'
                      }`}
                    >
                      {item.id}. {item.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          {/* Privacy Guardrail Notice */}
          {!result?.success && (
            <div className="flex items-start gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#E8F8F5] border border-[#2BAE9B]/30 text-[11px] text-[#173B5E]">
              <ShieldCheck className="w-4 h-4 text-[#2BAE9B] flex-shrink-0 mt-0.5" />
              <span>
                <strong>Privacy First:</strong> Do not enter Aadhaar, PAN, or upload bank statements in this public enquiry form. Documents are collected securely later via the verified Customer Portal.
              </span>
            </div>
          )}

          {stepError && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
              <span>{stepError}</span>
            </div>
          )}

          {result && !result.success && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-bold">Registration Failed</div>
                <div className="mt-0.5">{result.error}</div>
              </div>
            </div>
          )}

          {result?.success ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#E8F8F5] border border-[#2BAE9B]/40 flex items-center justify-center text-[#2BAE9B]">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xl font-extrabold text-[#173B5E]">
                  Application Enquiry Registered
                </h4>
                <p className="text-xs text-[#56697A]">
                  Your reference ID has been created with CAPITABEE FINANCIAL SERVICES.
                </p>
              </div>
              <div className="inline-block px-5 py-3 rounded-2xl bg-[#FBF7EE] border border-[#E8E2D5]">
                <span className="text-[10px] uppercase tracking-widest text-[#7E90A0] font-bold block">
                  Application Reference ID
                </span>
                <span className="font-mono font-extrabold text-lg text-[#173B5E]">
                  {result.applicationId}
                </span>
              </div>
              <p className="text-xs text-[#56697A] max-w-md mx-auto leading-relaxed">
                Our advisory team will reach out to you via <strong>{preferredContactMethod}</strong> to discuss suitable bank/NBFC options and next steps.
              </p>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-6 py-2.5 rounded-xl text-xs font-bold text-[#FFFDF8] bg-[#173B5E] hover:bg-[#0F263D] transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* STEP 1: Personal Info */}
              {step === 1 && (
                <div className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-bold text-[#173B5E] mb-1">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Enter your full name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E8E2D5] rounded-xl text-[#173B5E] focus:ring-2 focus:ring-[#D5A33A] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#173B5E] mb-1">
                        Mobile Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        placeholder="10-digit mobile number"
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E8E2D5] rounded-xl text-[#173B5E] focus:ring-2 focus:ring-[#D5A33A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#173B5E] mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="name@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E8E2D5] rounded-xl text-[#173B5E] focus:ring-2 focus:ring-[#D5A33A] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#173B5E] mb-1">
                        City <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Thane, Mumbai, Pune"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E8E2D5] rounded-xl text-[#173B5E] focus:ring-2 focus:ring-[#D5A33A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#173B5E] mb-1">
                        State
                      </label>
                      <input
                        type="text"
                        placeholder="Maharashtra"
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E8E2D5] rounded-xl text-[#173B5E] focus:ring-2 focus:ring-[#D5A33A] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: Loan Info */}
              {step === 2 && (
                <div className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-bold text-[#173B5E] mb-1">
                      Loan Product <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={loanType}
                      onChange={(e) => setLoanType(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E8E2D5] rounded-xl text-[#173B5E] focus:ring-2 focus:ring-[#D5A33A] focus:outline-none font-medium"
                    >
                      {LOAN_PRODUCTS.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name} {p.startingRate ? `(${p.startingRate})` : ''}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#173B5E] mb-1">
                        Required Amount (₹) <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 5000000"
                        value={requiredLoanAmount}
                        onChange={(e) => setRequiredLoanAmount(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E8E2D5] rounded-xl text-[#173B5E] focus:ring-2 focus:ring-[#D5A33A] focus:outline-none font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#173B5E] mb-1">
                        Preferred Contact
                      </label>
                      <select
                        value={preferredContactMethod}
                        onChange={(e) =>
                          setPreferredContactMethod(e.target.value as 'Phone Call' | 'WhatsApp' | 'Email')
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E8E2D5] rounded-xl text-[#173B5E] focus:ring-2 focus:ring-[#D5A33A] focus:outline-none"
                      >
                        <option value="Phone Call">Phone Call</option>
                        <option value="WhatsApp">WhatsApp</option>
                        <option value="Email">Email</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#173B5E] mb-1">
                      Brief Purpose / Requirement (Optional)
                    </label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Working capital OD enhancement, home purchase, factory expansion..."
                      value={loanPurpose}
                      onChange={(e) => setLoanPurpose(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E8E2D5] rounded-xl text-[#173B5E] focus:ring-2 focus:ring-[#D5A33A] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* STEP 3: Business / Employment */}
              {step === 3 && (
                <div className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#173B5E] mb-1">
                        Employment / Entity Type
                      </label>
                      <select
                        value={employmentType}
                        onChange={(e) => setEmploymentType(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E8E2D5] rounded-xl text-[#173B5E] focus:ring-2 focus:ring-[#D5A33A] focus:outline-none"
                      >
                        <option value="Self-Employed">Self-Employed</option>
                        <option value="Business Owner">Business Owner (MSME / Corp)</option>
                        <option value="Salaried">Salaried</option>
                        <option value="Professional">Professional (CA / Doctor / Architect)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#173B5E] mb-1">
                        Business Vintage / Experience
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 5 Years"
                        value={experienceYears}
                        onChange={(e) => setExperienceYears(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E8E2D5] rounded-xl text-[#173B5E] focus:ring-2 focus:ring-[#D5A33A] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#173B5E] mb-1">
                      Company / Business Name (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="Enter entity or employer name"
                      value={companyOrBusinessName}
                      onChange={(e) => setCompanyOrBusinessName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E8E2D5] rounded-xl text-[#173B5E] focus:ring-2 focus:ring-[#D5A33A] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#173B5E] mb-1">
                        Approx. Annual Turnover / Income
                      </label>
                      <select
                        value={incomeRange}
                        onChange={(e) => setIncomeRange(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E8E2D5] rounded-xl text-[#173B5E] focus:ring-2 focus:ring-[#D5A33A] focus:outline-none"
                      >
                        <option value="">Select range</option>
                        <option value="Below ₹25 Lakh">Below ₹25 Lakh</option>
                        <option value="₹25 Lakh – ₹1 Crore">₹25 Lakh – ₹1 Crore</option>
                        <option value="₹1 Crore – ₹5 Crore">₹1 Crore – ₹5 Crore</option>
                        <option value="₹5 Crore – ₹25 Crore">₹5 Crore – ₹25 Crore</option>
                        <option value="Above ₹25 Crore">Above ₹25 Crore</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#173B5E] mb-1">
                        Associate / Referral Name
                      </label>
                      <input
                        type="text"
                        placeholder="Optional referral"
                        value={associateName}
                        onChange={(e) => setAssociateName(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E8E2D5] rounded-xl text-[#173B5E] focus:ring-2 focus:ring-[#D5A33A] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 4: Review & Consent */}
              {step === 4 && (
                <div className="space-y-4">
                  <div className="rounded-2xl bg-[#FBF7EE] border border-[#E8E2D5] p-4 space-y-2.5 text-xs">
                    <div className="font-extrabold text-[#173B5E] uppercase tracking-wider text-[10px] border-b border-[#E8E2D5] pb-1.5">
                      Application Summary
                    </div>
                    <div className="grid grid-cols-2 gap-y-2 gap-x-4">
                      <div>
                        <span className="text-[#7E90A0] block">Applicant</span>
                        <span className="font-bold text-[#173B5E]">{fullName}</span>
                      </div>
                      <div>
                        <span className="text-[#7E90A0] block">Mobile</span>
                        <span className="font-bold text-[#173B5E]">{mobileNumber}</span>
                      </div>
                      <div>
                        <span className="text-[#7E90A0] block">Loan Product</span>
                        <span className="font-bold text-[#173B5E]">{loanType}</span>
                      </div>
                      <div>
                        <span className="text-[#7E90A0] block">Amount Required</span>
                        <span className="font-bold text-[#B88827]">{formatCurrency(requiredLoanAmount)}</span>
                      </div>
                      <div>
                        <span className="text-[#7E90A0] block">Location</span>
                        <span className="font-bold text-[#173B5E]">{city}, {state}</span>
                      </div>
                      <div>
                        <span className="text-[#7E90A0] block">Profile</span>
                        <span className="font-bold text-[#173B5E]">{employmentType}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5 text-xs text-[#56697A]">
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={consentContact}
                        onChange={(e) => setConsentContact(e.target.checked)}
                        className="mt-0.5 rounded border-[#E8E2D5] accent-[#173B5E]"
                      />
                      <span>
                        I authorize CAPITABEE FINANCIAL SERVICES to contact me via {preferredContactMethod}, SMS, or Email regarding this enquiry.
                      </span>
                    </label>
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={consentDisclosure}
                        onChange={(e) => setConsentDisclosure(e.target.checked)}
                        className="mt-0.5 rounded border-[#E8E2D5] accent-[#173B5E]"
                      />
                      <span>
                        I understand that CAPITABEE FINANCIAL SERVICES is a loan facilitation company (not a bank or direct lender) and that final approval, rates, and terms are subject to the respective lender’s assessment.
                      </span>
                    </label>
                  </div>
                </div>
              )}

              {/* Footer Actions */}
              <div className="pt-3 border-t border-[#E8E2D5] flex items-center justify-between gap-3">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="px-4 py-2.5 rounded-xl text-xs font-bold text-[#173B5E] bg-[#FBF7EE] border border-[#E8E2D5] hover:border-[#D5A33A] transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="px-4 py-2.5 rounded-xl text-xs font-bold text-[#56697A] hover:bg-[#FBF7EE] transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                )}

                {step < 4 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-5 py-2.5 rounded-xl text-xs font-extrabold text-[#FFFDF8] bg-[#173B5E] hover:bg-[#0F263D] transition-colors shadow-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-4 h-4 text-[#D5A33A]" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-2.5 rounded-xl text-xs font-extrabold text-[#173B5E] bg-[#D5A33A] hover:bg-[#B88827] disabled:opacity-60 transition-colors shadow-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>{isSubmitting ? 'Submitting...' : 'Submit Enquiry'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
