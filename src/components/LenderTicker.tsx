import React from 'react';
import { PartnerLogo } from './PartnerLogo';
import { ShieldCheck } from 'lucide-react';

// Verified 35 Lending Partners as specified
const TICKER_PARTNERS = [
  { name: 'HDFC Bank', type: 'Bank' },
  { name: 'ICICI Bank', type: 'Bank' },
  { name: 'Axis Bank', type: 'Bank' },
  { name: 'Kotak Mahindra Bank', type: 'Bank' },
  { name: 'IDFC FIRST Bank', type: 'Bank' },
  { name: 'Federal Bank', type: 'Bank' },
  { name: 'IndusInd Bank', type: 'Bank' },
  { name: 'Yes Bank', type: 'Bank' },
  { name: 'RBL Bank', type: 'Bank' },
  { name: 'Bank of Baroda', type: 'Bank' },
  { name: 'State Bank of India', type: 'Bank' },
  { name: 'Punjab National Bank', type: 'Bank' },
  { name: 'Canara Bank', type: 'Bank' },
  { name: 'Union Bank of India', type: 'Bank' },
  { name: 'Indian Bank', type: 'Bank' },
  { name: 'UCO Bank', type: 'Bank' },
  { name: 'Bank of Maharashtra', type: 'Bank' },
  { name: 'Central Bank of India', type: 'Bank' },
  { name: 'Bajaj Finance', type: 'NBFC' },
  { name: 'Tata Capital', type: 'NBFC' },
  { name: 'L&T Finance', type: 'NBFC' },
  { name: 'Aditya Birla Finance', type: 'NBFC' },
  { name: 'Piramal Finance', type: 'NBFC' },
  { name: 'IIFL Finance', type: 'NBFC' },
  { name: 'Shriram Finance', type: 'NBFC' },
  { name: 'Cholamandalam Finance', type: 'NBFC' },
  { name: 'Mahindra Finance', type: 'NBFC' },
  { name: 'Muthoot Finance', type: 'NBFC' },
  { name: 'Manappuram Finance', type: 'NBFC' },
  { name: 'Poonawalla Fincorp', type: 'NBFC' },
  { name: 'Fullerton India', type: 'NBFC' },
  { name: 'Hero FinCorp', type: 'NBFC' },
  { name: 'LIC Housing Finance', type: 'HFC' },
  { name: 'PNB Housing Finance', type: 'HFC' },
  { name: 'Aavas Financiers', type: 'HFC' },
];

export const LenderTicker: React.FC = () => {
  return (
    <div className="w-full bg-[#FFFDF8] border-b border-[#E8E2D5] overflow-hidden py-3 select-none">
      {/* Ticker Header / Micro-label */}
      <div className="max-w-7xl mx-auto px-4 mb-2 flex items-center justify-between text-[11px] text-[#56697A]">
        <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[#173B5E]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#D5A33A]" />
          <span>Institutional Lending Network (35+ Verified Partners)</span>
        </div>
        <span className="hidden sm:inline text-[#7E90A0]">
          Pan-India appraisal across banks & NBFCs • Terms subject to lender credit policy
        </span>
      </div>

      {/* Infinite Scrolling Track */}
      <div className="relative w-full overflow-hidden flex items-center group">
        {/* Left & Right subtle edge fade gradient */}
        <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-r from-[#FFFDF8] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-l from-[#FFFDF8] to-transparent z-10 pointer-events-none" />

        {/* Duplicate-track container for seamless zero-jump loop */}
        <div className="ticker-track flex items-center gap-3 sm:gap-4 py-1">
          {/* Primary List */}
          {TICKER_PARTNERS.map((partner, idx) => (
            <div
              key={`ticker-1-${idx}`}
              className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#FBF7EE] border border-[#E8E2D5] hover:border-[#D5A33A] hover:bg-[#FFFDF8] hover:shadow-xs transition-all flex-shrink-0 cursor-default"
            >
              <div className="h-6 w-auto max-w-[100px] flex items-center justify-center">
                <PartnerLogo name={partner.name} className="h-5 w-auto max-w-[90px]" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-xs font-bold text-[#173B5E] whitespace-nowrap leading-tight">
                  {partner.name}
                </span>
                <span className="text-[9px] font-semibold text-[#56697A] uppercase tracking-wider">
                  {partner.type}
                </span>
              </div>
            </div>
          ))}

          {/* Duplicate List for seamless wrap */}
          {TICKER_PARTNERS.map((partner, idx) => (
            <div
              key={`ticker-2-${idx}`}
              className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#FBF7EE] border border-[#E8E2D5] hover:border-[#D5A33A] hover:bg-[#FFFDF8] hover:shadow-xs transition-all flex-shrink-0 cursor-default"
            >
              <div className="h-6 w-auto max-w-[100px] flex items-center justify-center">
                <PartnerLogo name={partner.name} className="h-5 w-auto max-w-[90px]" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-xs font-bold text-[#173B5E] whitespace-nowrap leading-tight">
                  {partner.name}
                </span>
                <span className="text-[9px] font-semibold text-[#56697A] uppercase tracking-wider">
                  {partner.type}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
