import React, { useState, useMemo } from 'react';
import {
  RotateCcw,
  Trash2,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  AlertCircle,
} from 'lucide-react';

interface EMICalculatorProps {
  onNavigateToApply?: (loanType?: string) => void;
}

type CalculatorMode = 'calculate' | 'manual';
type TenureUnit = 'years' | 'months';

const MAX_LOAN_AMOUNT = 10_000_000_000; // ₹1,000 Cr safe ceiling
const MAX_INTEREST_RATE = 60; // 60% p.a. safe ceiling
const MAX_TENURE_YEARS = 40;
const MAX_TENURE_MONTHS = 480;
const MAX_MANUAL_EMI = 1_000_000_000; // ₹100 Cr/month safe ceiling

const SLIDER_MAX_AMOUNT = 100_000_000; // ₹10 Cr slider range (manual input allows up to ₹1,000 Cr)
const SLIDER_MAX_RATE = 30;
const SLIDER_MAX_MANUAL_EMI = 2_000_000; // ₹20 L/month slider range

function parsePositiveNumber(raw: string): number | null {
  const cleaned = raw.replace(/,/g, '').trim();
  if (cleaned === '') return null;
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : NaN;
}

function formatINR(val: number): string {
  if (!Number.isFinite(val)) return '—';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(val);
}

function formatIndianNumber(val: number): string {
  if (!Number.isFinite(val)) return '';
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 2,
  }).format(val);
}

export const EMICalculatorSection: React.FC<EMICalculatorProps> = ({ onNavigateToApply }) => {
  const [mode, setMode] = useState<CalculatorMode>('calculate');

  // String states allow clearing, typing decimals, and editing freely via keyboard
  const [loanAmountInput, setLoanAmountInput] = useState<string>('5000000');
  const [interestRateInput, setInterestRateInput] = useState<string>('8.5');
  const [tenureUnit, setTenureUnit] = useState<TenureUnit>('years');
  const [tenureInput, setTenureInput] = useState<string>('20');
  const [manualEmiInput, setManualEmiInput] = useState<string>('45000');
  const [showAmortization, setShowAmortization] = useState<boolean>(false);

  // Parsed numeric values & validation
  const validation = useMemo(() => {
    const amountRaw = parsePositiveNumber(loanAmountInput);
    const rateRaw = parsePositiveNumber(interestRateInput);
    const tenureRaw = parsePositiveNumber(tenureInput);
    const manualEmiRaw = parsePositiveNumber(manualEmiInput);

    let amountError: string | null = null;
    if (amountRaw === null) {
      amountError = 'Enter a loan amount.';
    } else if (Number.isNaN(amountRaw) || amountRaw <= 0) {
      amountError = 'Loan amount must be greater than zero.';
    } else if (amountRaw > MAX_LOAN_AMOUNT) {
      amountError = 'Maximum supported amount is ₹1,000 Cr.';
    }

    let rateError: string | null = null;
    if (rateRaw === null) {
      rateError = 'Enter an interest rate (0 or higher).';
    } else if (Number.isNaN(rateRaw) || rateRaw < 0) {
      rateError = 'Interest rate cannot be negative.';
    } else if (rateRaw > MAX_INTEREST_RATE) {
      rateError = `Enter a rate between 0% and ${MAX_INTEREST_RATE}%.`;
    }

    const maxTenure = tenureUnit === 'years' ? MAX_TENURE_YEARS : MAX_TENURE_MONTHS;
    let tenureError: string | null = null;
    if (tenureRaw === null) {
      tenureError = 'Enter a loan tenure.';
    } else if (Number.isNaN(tenureRaw) || tenureRaw <= 0) {
      tenureError = 'Tenure must be greater than zero.';
    } else if (tenureRaw > maxTenure) {
      tenureError = `Maximum tenure is ${maxTenure} ${tenureUnit}.`;
    }

    let manualEmiError: string | null = null;
    if (mode === 'manual') {
      if (manualEmiRaw === null) {
        manualEmiError = 'Enter your desired monthly EMI.';
      } else if (Number.isNaN(manualEmiRaw) || manualEmiRaw <= 0) {
        manualEmiError = 'Monthly EMI must be greater than zero.';
      } else if (manualEmiRaw > MAX_MANUAL_EMI) {
        manualEmiError = 'Entered EMI exceeds the supported maximum.';
      }
    }

    const amount = !amountError && amountRaw !== null ? amountRaw : null;
    const rate = !rateError && rateRaw !== null ? rateRaw : null;
    const tenureVal = !tenureError && tenureRaw !== null ? tenureRaw : null;
    const totalMonths =
      tenureVal !== null
        ? Math.max(1, Math.round(tenureUnit === 'years' ? tenureVal * 12 : tenureVal))
        : null;
    const manualEmi =
      mode === 'manual' && !manualEmiError && manualEmiRaw !== null ? manualEmiRaw : null;

    return {
      amount,
      rate,
      tenureVal,
      totalMonths,
      manualEmi,
      amountError,
      rateError,
      tenureError,
      manualEmiError,
      isBaseValid: amount !== null && rate !== null && totalMonths !== null,
      isManualValid:
        amount !== null && rate !== null && totalMonths !== null && manualEmi !== null,
    };
  }, [loanAmountInput, interestRateInput, tenureUnit, tenureInput, manualEmiInput, mode]);

  // Standard reducing-balance EMI calculation (handles r = 0 cleanly)
  const calcResult = useMemo(() => {
    if (!validation.isBaseValid || validation.amount === null || validation.rate === null || validation.totalMonths === null) {
      return null;
    }

    const p = validation.amount;
    const annualRate = validation.rate;
    const n = validation.totalMonths;
    const r = annualRate / 12 / 100;

    const exactEmi =
      r === 0
        ? p / n
        : (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

    if (!Number.isFinite(exactEmi)) return null;

    const totalPay = exactEmi * n;
    const totalInt = Math.max(0, totalPay - p);
    const pPercent = totalPay > 0 ? Math.max(0, Math.min(100, Math.round((p / totalPay) * 100))) : 100;
    const iPercent = 100 - pPercent;

    // Year-wise Amortization Schedule (handles 0% interest properly)
    const schedule: Array<{
      year: number;
      principalPaid: number;
      interestPaid: number;
      totalPaid: number;
      remainingBalance: number;
    }> = [];

    let balance = p;
    const totalYears = Math.ceil(n / 12);
    for (let y = 1; y <= totalYears; y++) {
      let yearlyInterest = 0;
      let yearlyPrincipal = 0;
      const monthsInYear = y === totalYears ? n - (y - 1) * 12 : 12;

      for (let m = 1; m <= monthsInYear; m++) {
        const interestForMonth = r === 0 ? 0 : balance * r;
        const principalForMonth = Math.min(balance, exactEmi - interestForMonth);
        yearlyInterest += interestForMonth;
        yearlyPrincipal += principalForMonth;
        balance = Math.max(0, balance - principalForMonth);
      }

      schedule.push({
        year: y,
        principalPaid: Math.round(yearlyPrincipal),
        interestPaid: Math.round(yearlyInterest),
        totalPaid: Math.round(yearlyPrincipal + yearlyInterest),
        remainingBalance: Math.round(balance),
      });
    }

    return {
      monthlyEMI: exactEmi,
      totalInterest: totalInt,
      totalPayment: totalPay,
      principalPercent: pPercent,
      interestPercent: iPercent,
      amortizationSchedule: schedule,
    };
  }, [validation]);

  // Manual EMI comparison stats
  const manualStats = useMemo(() => {
    if (mode !== 'manual' || !validation.isManualValid || validation.manualEmi === null || validation.totalMonths === null || !calcResult) {
      return null;
    }

    const totalRepayment = validation.manualEmi * validation.totalMonths;
    const diff = validation.manualEmi - calcResult.monthlyEMI;

    return {
      manualEmi: validation.manualEmi,
      instalments: validation.totalMonths,
      totalRepayment,
      calculatedEmi: calcResult.monthlyEMI,
      difference: diff,
      absDifference: Math.abs(diff),
      status:
        Math.abs(diff) < 1
          ? 'exact'
          : diff > 0
          ? 'above'
          : 'below',
    };
  }, [mode, validation, calcResult]);

  const handleToggleUnit = (nextUnit: TenureUnit) => {
    if (nextUnit === tenureUnit) return;
    const current = parsePositiveNumber(tenureInput);
    if (current !== null && !Number.isNaN(current) && current > 0) {
      if (nextUnit === 'months') {
        const converted = Math.min(MAX_TENURE_MONTHS, Math.max(1, Math.round(current * 12)));
        setTenureInput(String(converted));
      } else {
        const converted = Math.min(MAX_TENURE_YEARS, Math.max(1, Number((current / 12).toFixed(1))));
        setTenureInput(String(converted));
      }
    }
    setTenureUnit(nextUnit);
  };

  const handleNumericInputChange = (
    raw: string,
    setter: (v: string) => void,
    allowDecimal: boolean
  ) => {
    const cleaned = raw.replace(/,/g, '');
    const regex = allowDecimal ? /^\d*\.?\d*$/ : /^\d*$/;
    if (cleaned === '' || regex.test(cleaned)) {
      setter(cleaned);
    }
  };

  const handleClearAll = () => {
    setLoanAmountInput('');
    setInterestRateInput('');
    setTenureInput('');
    setManualEmiInput('');
    setShowAmortization(false);
  };

  const handleReset = () => {
    setLoanAmountInput('5000000');
    setInterestRateInput('8.5');
    setTenureUnit('years');
    setTenureInput('20');
    setManualEmiInput('45000');
    setShowAmortization(false);
  };

  // Clamped slider values so sliders stay graceful even if user clears or types beyond slider max
  const sliderAmount = Math.min(
    SLIDER_MAX_AMOUNT,
    Math.max(0, validation.amount ?? 0)
  );
  const sliderRate = Math.min(
    SLIDER_MAX_RATE,
    Math.max(0, validation.rate ?? 0)
  );
  const sliderTenureMax = tenureUnit === 'years' ? 30 : 360;
  const sliderTenure = Math.min(
    sliderTenureMax,
    Math.max(1, Math.round(validation.tenureVal ?? 1))
  );
  const sliderManualEmi = Math.min(
    SLIDER_MAX_MANUAL_EMI,
    Math.max(0, parsePositiveNumber(manualEmiInput) || 0)
  );

  const tenureSummary =
    validation.totalMonths !== null
      ? `${validation.totalMonths} ${validation.totalMonths === 1 ? 'Month' : 'Months'} (${(
          validation.totalMonths / 12
        ).toFixed(1)} ${validation.totalMonths === 12 ? 'Year' : 'Years'})`
      : '—';

  return (
    <section
      className="w-full bg-[#FBF7EE] py-16 px-4 lg:px-8 border-b border-[#E8E2D5]"
      id="emi-calculator"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B88827]">
            Financial Planning Tool
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173B5E] text-balance">
            Advanced Loan EMI Calculator
          </h2>
          <p className="text-sm sm:text-base text-[#56697A] leading-relaxed">
            Type any value directly using your keyboard or adjust the sliders to estimate your monthly instalment, total interest, and repayment breakdown—or switch to Manual EMI mode to compare your preferred monthly budget.
          </p>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="flex justify-center">
          <div
            className="inline-flex p-1 rounded-xl bg-[#FFFDF8] border border-[#E8E2D5]"
            role="tablist"
            aria-label="EMI Calculator Modes"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'calculate'}
              onClick={() => setMode('calculate')}
              className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'calculate'
                  ? 'bg-[#173B5E] text-[#FFFDF8] shadow-xs'
                  : 'text-[#56697A] hover:text-[#173B5E]'
              }`}
              id="emi-tab-calculate"
            >
              Calculate EMI
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'manual'}
              onClick={() => setMode('manual')}
              className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'manual'
                  ? 'bg-[#173B5E] text-[#FFFDF8] shadow-xs'
                  : 'text-[#56697A] hover:text-[#173B5E]'
              }`}
              id="emi-tab-manual"
            >
              Manual EMI
            </button>
          </div>
        </div>

        {/* Main Calculator Panel */}
        <div className="bg-[#FFFDF8] rounded-2xl p-6 sm:p-8 lg:p-10 border border-[#E8E2D5] shadow-sm grid lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Controls Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* 1. Loan Amount */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="emi-loan-amount"
                  className="text-xs font-semibold uppercase tracking-wider text-[#173B5E]"
                >
                  Loan Amount (₹)
                </label>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#56697A]">
                      ₹
                    </span>
                    <input
                      id="emi-loan-amount"
                      type="text"
                      inputMode="numeric"
                      value={loanAmountInput}
                      onChange={(e) =>
                        handleNumericInputChange(e.target.value, setLoanAmountInput, false)
                      }
                      placeholder="e.g. 5000000"
                      className={`w-40 sm:w-44 pl-7 pr-3 py-2 text-sm font-bold text-right rounded-lg border bg-[#FBF7EE] text-[#173B5E] tabular-nums focus:outline-none focus:ring-2 ${
                        validation.amountError
                          ? 'border-red-400 focus:ring-red-300'
                          : 'border-[#E8E2D5] focus:ring-[#D5A33A]'
                      }`}
                    />
                  </div>
                </div>
              </div>

              <input
                type="range"
                aria-label="Loan Amount Slider"
                min={0}
                max={SLIDER_MAX_AMOUNT}
                step={50000}
                value={sliderAmount}
                onChange={(e) => setLoanAmountInput(String(Number(e.target.value)))}
                className="w-full h-2 bg-[#E8E2D5] rounded-lg appearance-none cursor-pointer accent-[#D5A33A]"
              />

              <div className="flex items-center justify-between text-[11px] text-[#7E90A0] tabular-nums">
                <span>₹0</span>
                <span>
                  {validation.amount !== null ? formatINR(validation.amount) : 'Enter amount'}
                </span>
                <span>₹10 Cr (slider) · up to ₹1,000 Cr typed</span>
              </div>

              {validation.amountError && (
                <p className="text-xs text-red-700 flex items-center gap-1.5" role="alert">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{validation.amountError}</span>
                </p>
              )}
            </div>

            {/* 2. Annual Interest Rate */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="emi-interest-rate"
                  className="text-xs font-semibold uppercase tracking-wider text-[#173B5E]"
                >
                  Annual Interest Rate (%)
                </label>
                <div className="relative">
                  <input
                    id="emi-interest-rate"
                    type="text"
                    inputMode="decimal"
                    value={interestRateInput}
                    onChange={(e) =>
                      handleNumericInputChange(e.target.value, setInterestRateInput, true)
                    }
                    placeholder="e.g. 8.50"
                    className={`w-32 sm:w-36 pl-3 pr-8 py-2 text-sm font-bold text-right rounded-lg border bg-[#FBF7EE] text-[#173B5E] tabular-nums focus:outline-none focus:ring-2 ${
                      validation.rateError
                        ? 'border-red-400 focus:ring-red-300'
                        : 'border-[#E8E2D5] focus:ring-[#D5A33A]'
                    }`}
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#56697A]">
                    %
                  </span>
                </div>
              </div>

              <input
                type="range"
                aria-label="Annual Interest Rate Slider"
                min={0}
                max={SLIDER_MAX_RATE}
                step={0.05}
                value={sliderRate}
                onChange={(e) => setInterestRateInput(String(Number(e.target.value)))}
                className="w-full h-2 bg-[#E8E2D5] rounded-lg appearance-none cursor-pointer accent-[#D5A33A]"
              />

              <div className="flex items-center justify-between text-[11px] text-[#7E90A0] tabular-nums">
                <span>0% (Zero interest supported)</span>
                <span>15%</span>
                <span>30% (up to {MAX_INTEREST_RATE}% typed)</span>
              </div>

              {validation.rateError && (
                <p className="text-xs text-red-700 flex items-center gap-1.5" role="alert">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{validation.rateError}</span>
                </p>
              )}
            </div>

            {/* 3. Loan Tenure + Unit Switch */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <label
                    htmlFor="emi-tenure"
                    className="text-xs font-semibold uppercase tracking-wider text-[#173B5E]"
                  >
                    Loan Tenure
                  </label>
                  <div
                    className="inline-flex rounded-lg border border-[#E8E2D5] bg-[#FBF7EE] p-0.5 text-[11px] font-semibold"
                    role="group"
                    aria-label="Tenure unit"
                  >
                    <button
                      type="button"
                      onClick={() => handleToggleUnit('months')}
                      aria-pressed={tenureUnit === 'months'}
                      className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                        tenureUnit === 'months'
                          ? 'bg-[#173B5E] text-[#FFFDF8]'
                          : 'text-[#56697A] hover:text-[#173B5E]'
                      }`}
                    >
                      Months
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleUnit('years')}
                      aria-pressed={tenureUnit === 'years'}
                      className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                        tenureUnit === 'years'
                          ? 'bg-[#173B5E] text-[#FFFDF8]'
                          : 'text-[#56697A] hover:text-[#173B5E]'
                      }`}
                    >
                      Years
                    </button>
                  </div>
                </div>

                <div className="relative">
                  <input
                    id="emi-tenure"
                    type="text"
                    inputMode={tenureUnit === 'years' ? 'decimal' : 'numeric'}
                    value={tenureInput}
                    onChange={(e) =>
                      handleNumericInputChange(
                        e.target.value,
                        setTenureInput,
                        tenureUnit === 'years'
                      )
                    }
                    placeholder={tenureUnit === 'years' ? 'e.g. 20' : 'e.g. 240'}
                    className={`w-36 pl-3 pr-16 py-2 text-sm font-bold text-right rounded-lg border bg-[#FBF7EE] text-[#173B5E] tabular-nums focus:outline-none focus:ring-2 ${
                      validation.tenureError
                        ? 'border-red-400 focus:ring-red-300'
                        : 'border-[#E8E2D5] focus:ring-[#D5A33A]'
                    }`}
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-[#56697A]">
                    {tenureUnit === 'years' ? 'Yrs' : 'Mos'}
                  </span>
                </div>
              </div>

              <input
                type="range"
                aria-label="Loan Tenure Slider"
                min={1}
                max={sliderTenureMax}
                step={1}
                value={sliderTenure}
                onChange={(e) => setTenureInput(String(Number(e.target.value)))}
                className="w-full h-2 bg-[#E8E2D5] rounded-lg appearance-none cursor-pointer accent-[#D5A33A]"
              />

              <div className="flex items-center justify-between text-[11px] text-[#7E90A0] tabular-nums">
                <span>{tenureUnit === 'years' ? '1 Year' : '1 Month'}</span>
                <span>{tenureSummary}</span>
                <span>{tenureUnit === 'years' ? '30 Years' : '360 Months'}</span>
              </div>

              {validation.tenureError && (
                <p className="text-xs text-red-700 flex items-center gap-1.5" role="alert">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{validation.tenureError}</span>
                </p>
              )}
            </div>

            {/* 4. Manual EMI Input (Visible in Manual EMI Mode) */}
            {mode === 'manual' && (
              <div className="space-y-2.5 pt-4 border-t border-[#E8E2D5]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <label
                      htmlFor="emi-manual-amount"
                      className="text-xs font-semibold uppercase tracking-wider text-[#173B5E] block"
                    >
                      Desired Monthly EMI (₹)
                    </label>
                    <span className="text-[11px] text-[#56697A]">
                      Manually entered EMI estimate — compare against calculated EMI
                    </span>
                  </div>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#56697A]">
                      ₹
                    </span>
                    <input
                      id="emi-manual-amount"
                      type="text"
                      inputMode="numeric"
                      value={manualEmiInput}
                      onChange={(e) =>
                        handleNumericInputChange(e.target.value, setManualEmiInput, false)
                      }
                      placeholder="e.g. 45000"
                      className={`w-40 sm:w-44 pl-7 pr-3 py-2 text-sm font-bold text-right rounded-lg border bg-[#FBF7EE] text-[#173B5E] tabular-nums focus:outline-none focus:ring-2 ${
                        validation.manualEmiError
                          ? 'border-red-400 focus:ring-red-300'
                          : 'border-[#D5A33A] focus:ring-[#D5A33A]'
                      }`}
                    />
                  </div>
                </div>

                <input
                  type="range"
                  aria-label="Desired Monthly EMI Slider"
                  min={0}
                  max={SLIDER_MAX_MANUAL_EMI}
                  step={1000}
                  value={sliderManualEmi}
                  onChange={(e) => setManualEmiInput(String(Number(e.target.value)))}
                  className="w-full h-2 bg-[#E8E2D5] rounded-lg appearance-none cursor-pointer accent-[#2BAE9B]"
                />

                <div className="flex items-center justify-between text-[11px] text-[#7E90A0] tabular-nums">
                  <span>₹0</span>
                  <span>
                    {validation.manualEmi !== null ? formatINR(validation.manualEmi) : 'Enter EMI'}
                  </span>
                  <span>₹20 Lakh/mo (slider)</span>
                </div>

                {validation.manualEmiError && (
                  <p className="text-xs text-red-700 flex items-center gap-1.5" role="alert">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{validation.manualEmiError}</span>
                  </p>
                )}
              </div>
            )}

            {/* Presets + Clear All + Reset */}
            <div className="pt-4 border-t border-[#E8E2D5] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-[#56697A]">Quick Presets:</span>
                <button
                  type="button"
                  onClick={() => {
                    setLoanAmountInput('3000000');
                    setInterestRateInput('7.2');
                    setTenureUnit('years');
                    setTenureInput('20');
                  }}
                  className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#FBF7EE] border border-[#E8E2D5] hover:border-[#D5A33A] text-[#173B5E] transition-colors cursor-pointer"
                >
                  Home 30L
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLoanAmountInput('7500000');
                    setInterestRateInput('8.5');
                    setTenureUnit('years');
                    setTenureInput('15');
                  }}
                  className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#FBF7EE] border border-[#E8E2D5] hover:border-[#D5A33A] text-[#173B5E] transition-colors cursor-pointer"
                >
                  LAP 75L
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLoanAmountInput('2500000');
                    setInterestRateInput('14');
                    setTenureUnit('years');
                    setTenureInput('5');
                  }}
                  className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#FBF7EE] border border-[#E8E2D5] hover:border-[#D5A33A] text-[#173B5E] transition-colors cursor-pointer"
                >
                  MSME 25L
                </button>
              </div>

              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#56697A] hover:text-red-700 transition-colors cursor-pointer"
                  id="emi-clear-all-btn"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear All</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#56697A] hover:text-[#173B5E] transition-colors cursor-pointer"
                  id="emi-reset-btn"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>
          </div>

          {/* Results Summary Column (5 cols) */}
          <div className="lg:col-span-5 bg-[#FBF7EE] rounded-xl p-6 border border-[#E8E2D5] flex flex-col justify-between space-y-6">
            {mode === 'calculate' ? (
              <div className="space-y-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#56697A] block">
                  Calculated Repayment Summary
                </span>

                <div className="bg-[#FFFDF8] rounded-xl p-5 border border-[#E8E2D5] space-y-1">
                  <span className="text-xs font-medium text-[#56697A]">Monthly EMI</span>
                  <div
                    className="text-2xl sm:text-3xl font-extrabold text-[#173B5E] tabular-nums"
                    id="emi-result-monthly"
                  >
                    {calcResult ? formatINR(Math.round(calcResult.monthlyEMI)) : '—'}
                  </div>
                  <span className="text-[11px] text-[#56697A] block">
                    {validation.rate === 0
                      ? 'Calculated at 0% interest (principal ÷ instalments)'
                      : 'Reducing-balance indicative estimate'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl bg-[#FFFDF8] border border-[#E8E2D5]">
                    <span className="text-[#56697A] block">Principal Amount</span>
                    <span className="text-sm font-bold text-[#173B5E] tabular-nums block mt-0.5">
                      {validation.amount !== null ? formatINR(validation.amount) : '—'}
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#FFFDF8] border border-[#E8E2D5]">
                    <span className="text-[#56697A] block">Total Interest</span>
                    <span className="text-sm font-bold text-[#B88827] tabular-nums block mt-0.5">
                      {calcResult ? formatINR(Math.round(calcResult.totalInterest)) : '—'}
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#FFFDF8] border border-[#E8E2D5]">
                    <span className="text-[#56697A] block">Total Repayment</span>
                    <span className="text-sm font-bold text-[#173B5E] tabular-nums block mt-0.5">
                      {calcResult ? formatINR(Math.round(calcResult.totalPayment)) : '—'}
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#FFFDF8] border border-[#E8E2D5]">
                    <span className="text-[#56697A] block">Loan Tenure</span>
                    <span className="text-sm font-bold text-[#173B5E] tabular-nums block mt-0.5">
                      {validation.totalMonths !== null
                        ? `${formatIndianNumber(validation.totalMonths)} mos`
                        : '—'}
                    </span>
                  </div>
                </div>

                {calcResult && (
                  <div className="space-y-2 pt-1">
                    <div className="flex justify-between text-xs font-semibold text-[#173B5E] tabular-nums">
                      <span>Principal: {calcResult.principalPercent}%</span>
                      <span>Interest: {calcResult.interestPercent}%</span>
                    </div>
                    <div className="h-2.5 w-full bg-[#D5A33A] rounded-full overflow-hidden flex">
                      <div
                        style={{ width: `${calcResult.principalPercent}%` }}
                        className="h-full bg-[#173B5E] transition-all duration-200"
                      />
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#B88827] block">
                    Manual EMI Comparison
                  </span>
                  <p className="text-[11px] text-[#56697A]">
                    Manually entered EMI estimate — not a lender-approved repayment schedule.
                  </p>
                </div>

                <div className="bg-[#FFFDF8] rounded-xl p-5 border border-[#D5A33A]/60 space-y-1">
                  <span className="text-xs font-medium text-[#56697A]">
                    Manually Entered Monthly EMI
                  </span>
                  <div
                    className="text-2xl sm:text-3xl font-extrabold text-[#173B5E] tabular-nums"
                    id="emi-manual-result"
                  >
                    {manualStats ? formatINR(manualStats.manualEmi) : '—'}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl bg-[#FFFDF8] border border-[#E8E2D5]">
                    <span className="text-[#56697A] block">Scheduled Instalments</span>
                    <span className="text-sm font-bold text-[#173B5E] tabular-nums block mt-0.5">
                      {manualStats ? `${formatIndianNumber(manualStats.instalments)} months` : '—'}
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#FFFDF8] border border-[#E8E2D5]">
                    <span className="text-[#56697A] block">Manual Total Repayment</span>
                    <span className="text-sm font-bold text-[#173B5E] tabular-nums block mt-0.5">
                      {manualStats ? formatINR(Math.round(manualStats.totalRepayment)) : '—'}
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#FFFDF8] border border-[#E8E2D5]">
                    <span className="text-[#56697A] block">Calculated Standard EMI</span>
                    <span className="text-sm font-bold text-[#B88827] tabular-nums block mt-0.5">
                      {manualStats ? formatINR(Math.round(manualStats.calculatedEmi)) : '—'}
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#FFFDF8] border border-[#E8E2D5]">
                    <span className="text-[#56697A] block">Variance vs Calculated</span>
                    <span className="text-sm font-bold text-[#173B5E] tabular-nums block mt-0.5">
                      {manualStats
                        ? manualStats.status === 'exact'
                          ? 'Exact match'
                          : `${manualStats.status === 'above' ? '+' : '−'}${formatINR(
                              Math.round(manualStats.absDifference)
                            )}/mo`
                        : '—'}
                    </span>
                  </div>
                </div>

                {manualStats && (
                  <div
                    className={`p-3 rounded-lg text-xs border ${
                      manualStats.status === 'below'
                        ? 'bg-amber-50 border-amber-200 text-amber-900'
                        : 'bg-[#E8F8F5] border-[#2BAE9B]/40 text-[#173B5E]'
                    }`}
                  >
                    {manualStats.status === 'exact'
                      ? 'Your manually entered EMI matches the calculated reducing-balance EMI.'
                      : manualStats.status === 'above'
                      ? `Your manual EMI is ${formatINR(
                          Math.round(manualStats.absDifference)
                        )}/month higher than the calculated EMI for this tenure and rate.`
                      : `Your manual EMI is ${formatINR(
                          Math.round(manualStats.absDifference)
                        )}/month lower than the calculated EMI required to amortize this loan in ${manualStats.instalments} months.`}
                  </div>
                )}
              </div>
            )}

            {/* CTA & Amortization Toggle */}
            <div className="space-y-2.5 pt-2">
              <button
                type="button"
                onClick={() => onNavigateToApply?.()}
                className="w-full py-3 rounded-lg font-semibold text-sm text-[#FFFDF8] bg-[#173B5E] hover:bg-[#0F263D] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                id="emi-calc-apply-now"
              >
                <span>Apply for this Loan Amount</span>
                <ArrowRight className="w-4 h-4 text-[#D5A33A]" />
              </button>

              {mode === 'calculate' && calcResult && (
                <button
                  type="button"
                  onClick={() => setShowAmortization((v) => !v)}
                  className="w-full py-2 text-xs font-semibold text-[#173B5E] hover:text-[#B88827] inline-flex items-center justify-center gap-1 transition-colors cursor-pointer"
                >
                  <span>
                    {showAmortization ? 'Hide' : 'View'} Year-wise Repayment Schedule
                  </span>
                  {showAmortization ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Amortization Table */}
        {mode === 'calculate' && showAmortization && calcResult && (
          <div className="bg-[#FFFDF8] rounded-2xl p-6 sm:p-8 border border-[#E8E2D5] space-y-4">
            <h3 className="font-bold text-base text-[#173B5E]">
              Year-wise Principal vs. Interest Breakdown
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left text-[#56697A] tabular-nums">
                <thead className="text-[11px] font-semibold text-[#173B5E] bg-[#FBF7EE] border-b border-[#E8E2D5]">
                  <tr>
                    <th className="py-2.5 px-4">Year</th>
                    <th className="py-2.5 px-4">Principal Paid (₹)</th>
                    <th className="py-2.5 px-4">Interest Paid (₹)</th>
                    <th className="py-2.5 px-4">Total Paid (₹)</th>
                    <th className="py-2.5 px-4">Ending Balance (₹)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0ECE2]">
                  {calcResult.amortizationSchedule.map((row) => (
                    <tr key={row.year} className="hover:bg-[#FBF7EE]/60 transition-colors">
                      <td className="py-2.5 px-4 font-semibold text-[#173B5E]">
                        Year {row.year}
                      </td>
                      <td className="py-2.5 px-4">{formatINR(row.principalPaid)}</td>
                      <td className="py-2.5 px-4">{formatINR(row.interestPaid)}</td>
                      <td className="py-2.5 px-4 font-semibold text-[#173B5E]">
                        {formatINR(row.totalPaid)}
                      </td>
                      <td className="py-2.5 px-4 text-[#7E90A0]">
                        {formatINR(row.remainingBalance)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Mandatory Financial Disclaimer */}
        <p className="text-xs text-[#7E90A0] text-center max-w-3xl mx-auto leading-relaxed">
          EMI results are indicative estimates based on the information entered. Actual repayment amounts may vary according to lender terms, applicable fees, interest calculation methods, disbursement dates and other conditions.
        </p>
      </div>
    </section>
  );
};
