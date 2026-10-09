import React, { useState, useMemo } from 'react';
import { Calculator, RotateCcw, ArrowRight, PieChart, ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';

interface EMICalculatorProps {
  onNavigateToApply?: (loanType?: string) => void;
}

export const EMICalculatorSection: React.FC<EMICalculatorProps> = ({ onNavigateToApply }) => {
  const [loanAmount, setLoanAmount] = useState<number>(5000000); // Default ₹50 Lakhs
  const [interestRate, setInterestRate] = useState<number>(8.5); // Default 8.5%
  const [tenureYears, setTenureYears] = useState<number>(20); // Default 20 years
  const [showAmortization, setShowAmortization] = useState(false);

  // Accurate EMI Mathematics: E = P * r * (1 + r)^n / ((1 + r)^n - 1)
  const { monthlyEMI, totalInterest, totalPayment, principalPercent, interestPercent, amortizationSchedule } =
    useMemo(() => {
      const p = Math.max(10000, loanAmount || 0);
      const annualRate = Math.max(0.1, interestRate || 0.1);
      const r = annualRate / 12 / 100;
      const n = Math.max(1, tenureYears * 12);

      const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const totalPay = emi * n;
      const totalInt = Math.max(0, totalPay - p);

      const pPercent = Math.max(1, Math.min(99, Math.round((p / totalPay) * 100)));
      const iPercent = 100 - pPercent;

      // Year-wise Amortization
      const schedule = [];
      let balance = p;
      for (let y = 1; y <= tenureYears; y++) {
        let yearlyInterest = 0;
        let yearlyPrincipal = 0;

        for (let m = 1; m <= 12; m++) {
          const interestForMonth = balance * r;
          const principalForMonth = emi - interestForMonth;
          yearlyInterest += interestForMonth;
          yearlyPrincipal += principalForMonth;
          balance -= principalForMonth;
          if (balance < 0) balance = 0;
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
        monthlyEMI: Math.round(emi),
        totalInterest: Math.round(totalInt),
        totalPayment: Math.round(totalPay),
        principalPercent: pPercent,
        interestPercent: iPercent,
        amortizationSchedule: schedule,
      };
    }, [loanAmount, interestRate, tenureYears]);

  const handleReset = () => {
    setLoanAmount(5000000);
    setInterestRate(8.5);
    setTenureYears(20);
    setShowAmortization(false);
  };

  const formatINR = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <section className="w-full bg-[#FBF7EE] py-16 px-4 lg:px-8 border-b border-[#E8E2D5]" id="emi-calculator">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFFDF8] border border-[#D5A33A]/30 text-[#D5A33A] text-xs font-bold uppercase tracking-wider">
            <Calculator className="w-3.5 h-3.5 text-[#D5A33A]" />
            <span>Interactive Financial Tool</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173B5E]">
            Interactive Loan EMI Calculator
          </h2>
          <p className="text-sm sm:text-base text-[#56697A] leading-relaxed">
            Estimate your monthly installments, total interest outgo, and complete year-wise repayment schedule with precise mathematical accuracy.
          </p>
        </div>

        {/* Main Box */}
        <div className="bg-[#FFFDF8] rounded-3xl p-6 sm:p-8 lg:p-10 border border-[#E8E2D5] shadow-sm grid lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Controls Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Loan Amount Slider */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-[#56697A]">
                  Loan Amount
                </label>
                <span className="text-lg font-black text-[#173B5E]">
                  {formatINR(loanAmount)}
                </span>
              </div>
              <input
                type="range"
                min={100000}
                max={100000000} // up to 10 Cr
                step={50000}
                value={loanAmount}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                className="w-full h-2 bg-[#E8E2D5] rounded-lg appearance-none cursor-pointer accent-[#D5A33A]"
              />
              <div className="flex justify-between text-[11px] text-[#7E90A0]">
                <span>₹1 Lakh</span>
                <span>₹50 Lakh</span>
                <span>₹10 Crore</span>
              </div>
            </div>

            {/* Interest Rate Slider */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-[#56697A]">
                  Annual Interest Rate (% p.a.)
                </label>
                <span className="text-lg font-black text-[#173B5E]">
                  {interestRate.toFixed(2)}%
                </span>
              </div>
              <input
                type="range"
                min={6.5}
                max={24}
                step={0.1}
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full h-2 bg-[#E8E2D5] rounded-lg appearance-none cursor-pointer accent-[#D5A33A]"
              />
              <div className="flex justify-between text-[11px] text-[#7E90A0]">
                <span>6.5% (Home Loans)</span>
                <span>12%</span>
                <span>24% (Commercial/Unsecured)</span>
              </div>
            </div>

            {/* Tenure Slider */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-[#56697A]">
                  Loan Tenure
                </label>
                <span className="text-lg font-black text-[#173B5E]">
                  {tenureYears} Years ({tenureYears * 12} Months)
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={30}
                step={1}
                value={tenureYears}
                onChange={(e) => setTenureYears(Number(e.target.value))}
                className="w-full h-2 bg-[#E8E2D5] rounded-lg appearance-none cursor-pointer accent-[#D5A33A]"
              />
              <div className="flex justify-between text-[11px] text-[#7E90A0]">
                <span>1 Year</span>
                <span>15 Years</span>
                <span>30 Years</span>
              </div>
            </div>

            {/* Reset & Quick Presets */}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#E8E2D5]">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[#56697A]">Quick Presets:</span>
                <button
                  onClick={() => {
                    setLoanAmount(3000000);
                    setInterestRate(7.2);
                    setTenureYears(20);
                  }}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[#FBF7EE] border border-[#E8E2D5] hover:border-[#D5A33A] text-[#173B5E] transition-colors"
                >
                  Home 30L
                </button>
                <button
                  onClick={() => {
                    setLoanAmount(7500000);
                    setInterestRate(8.5);
                    setTenureYears(15);
                  }}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[#FBF7EE] border border-[#E8E2D5] hover:border-[#D5A33A] text-[#173B5E] transition-colors"
                >
                  LAP 75L
                </button>
                <button
                  onClick={() => {
                    setLoanAmount(2500000);
                    setInterestRate(14);
                    setTenureYears(5);
                  }}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[#FBF7EE] border border-[#E8E2D5] hover:border-[#D5A33A] text-[#173B5E] transition-colors"
                >
                  MSME 25L
                </button>
              </div>

              <button
                onClick={handleReset}
                className="flex items-center gap-1.5 text-xs font-bold text-[#7E90A0] hover:text-[#173B5E] transition-colors"
                title="Reset to default calculator values"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Values</span>
              </button>
            </div>
          </div>

          {/* Results & Visual Chart Column (5 cols) */}
          <div className="lg:col-span-5 bg-[#FBF7EE] rounded-2xl p-6 border border-[#E8E2D5] flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#56697A] block">
                Calculated Repayment Summary
              </span>

              {/* Monthly EMI Big Display */}
              <div className="bg-[#FFFDF8] rounded-2xl p-5 border border-[#E8E2D5] space-y-1">
                <span className="text-xs font-semibold text-[#56697A]">Estimated Monthly EMI:</span>
                <div className="text-2xl sm:text-3xl font-black text-[#173B5E]">
                  {formatINR(monthlyEMI)}
                </div>
                <span className="text-[11px] text-[#2BAE9B] font-semibold block">
                  Subject to lender credit review & sanctioned terms
                </span>
              </div>

              {/* Total Interest & Total Payment */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-[#FFFDF8] border border-[#E8E2D5]">
                  <span className="text-[#56697A] block">Total Interest Outgo</span>
                  <span className="text-sm font-extrabold text-[#D5A33A] block mt-0.5">
                    {formatINR(totalInterest)}
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FFFDF8] border border-[#E8E2D5]">
                  <span className="text-[#56697A] block">Total Repayment</span>
                  <span className="text-sm font-extrabold text-[#173B5E] block mt-0.5">
                    {formatINR(totalPayment)}
                  </span>
                </div>
              </div>

              {/* Visual Breakdown Bar */}
              <div className="space-y-2 pt-2">
                <div className="flex justify-between text-xs font-bold text-[#173B5E]">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#173B5E]" />
                    Principal: {principalPercent}%
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#D5A33A]" />
                    Interest: {interestPercent}%
                  </span>
                </div>

                <div className="h-3 w-full bg-[#D5A33A] rounded-full overflow-hidden flex shadow-inner">
                  <div
                    style={{ width: `${principalPercent}%` }}
                    className="h-full bg-[#173B5E] transition-all duration-300"
                  />
                </div>
              </div>
            </div>

            {/* Action CTA */}
            <div className="space-y-3 pt-2">
              <button
                onClick={() => onNavigateToApply && onNavigateToApply()}
                className="w-full py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#D5A33A] hover:bg-[#B88827] transition-all flex items-center justify-center gap-2 shadow-xs active:scale-98"
                id="emi-calc-apply-now"
              >
                <span>Apply for this Loan Amount</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setShowAmortization(!showAmortization)}
                className="w-full py-2 text-xs font-bold text-[#173B5E] hover:text-[#D5A33A] flex items-center justify-center gap-1 transition-colors"
              >
                <span>{showAmortization ? 'Hide' : 'View'} Year-wise Repayment Schedule</span>
                {showAmortization ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Amortization Table Toggle */}
        {showAmortization && (
          <div className="bg-[#FFFDF8] rounded-3xl p-6 sm:p-8 border border-[#E8E2D5] space-y-4 animate-in fade-in duration-200">
            <h4 className="font-extrabold text-base text-[#173B5E]">
              Year-wise Principal vs. Interest Breakdown
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left text-[#56697A]">
                <thead className="text-[11px] font-bold text-[#173B5E] uppercase bg-[#FBF7EE] border-b border-[#E8E2D5]">
                  <tr>
                    <th className="py-2.5 px-4">Year</th>
                    <th className="py-2.5 px-4">Principal Paid (₹)</th>
                    <th className="py-2.5 px-4">Interest Paid (₹)</th>
                    <th className="py-2.5 px-4">Total Paid (₹)</th>
                    <th className="py-2.5 px-4">Ending Balance (₹)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8E2D5]">
                  {amortizationSchedule.map((row) => (
                    <tr key={row.year} className="hover:bg-[#FBF7EE]/60 transition-colors">
                      <td className="py-2.5 px-4 font-bold text-[#173B5E]">Year {row.year}</td>
                      <td className="py-2.5 px-4">{formatINR(row.principalPaid)}</td>
                      <td className="py-2.5 px-4">{formatINR(row.interestPaid)}</td>
                      <td className="py-2.5 px-4 font-semibold text-[#173B5E]">{formatINR(row.totalPaid)}</td>
                      <td className="py-2.5 px-4 font-medium text-[#7E90A0]">{formatINR(row.remainingBalance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
