import React, { useState, useEffect } from 'react';
import { ShieldCheck, Globe2, Coins, Users, CheckCircle2 } from 'lucide-react';
import { BRAND_CONFIG, PARTNER_NETWORK } from '../config';

interface MetricItem {
  id: string;
  icon: React.ElementType;
  numericTarget?: number;
  prefix?: string;
  suffix?: string;
  staticValue?: string;
  label: string;
  detail: string;
}

const VERIFIED_METRICS: MetricItem[] = [
  {
    id: 'disbursed',
    icon: Coins,
    numericTarget: 1000,
    prefix: '₹',
    suffix: ' Cr+',
    label: '₹1,000 Cr+ Disbursed',
    detail: 'Cumulative Loan Facilitation',
  },
  {
    id: 'customers',
    icon: Users,
    numericTarget: 5000,
    suffix: '+',
    label: '5,000+ Happy Customers',
    detail: 'Borrowers & MSMEs Assisted',
  },
  {
    id: 'partners',
    icon: ShieldCheck,
    numericTarget: PARTNER_NETWORK.length, // 35+
    suffix: '+',
    label: '35+ Lending Partners',
    detail: 'Banks, HFCs & NBFCs Network',
  },
  {
    id: 'coverage',
    icon: Globe2,
    staticValue: 'Pan-India',
    label: 'Pan-India Assistance',
    detail: '12-Stage End-to-End Support',
  },
];

export const TrustStrip: React.FC = () => {
  const [disbursedCount, setDisbursedCount] = useState(0);
  const [happyCount, setHappyCount] = useState(0);
  const [partnerCount, setPartnerCount] = useState(0);

  useEffect(() => {
    // Check reduced motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setDisbursedCount(1000);
      setHappyCount(5000);
      setPartnerCount(PARTNER_NETWORK.length);
      return;
    }

    const duration = 1500;
    const steps = 30;
    const intervalTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setDisbursedCount(Math.min(1000, Math.round(progress * 1000)));
      setHappyCount(Math.min(5000, Math.round(progress * 5000)));
      setPartnerCount(Math.min(PARTNER_NETWORK.length, Math.round(progress * PARTNER_NETWORK.length)));

      if (step >= steps) {
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full bg-[#FFFDF8] border-b border-[#E8E2D5] py-6 px-4 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
        {VERIFIED_METRICS.map((item) => {
          const Icon = item.icon;

          let displayVal = item.staticValue || '';
          if (item.id === 'disbursed') {
            displayVal = `${item.prefix || ''}${disbursedCount.toLocaleString('en-IN')}${item.suffix || ''}`;
          } else if (item.id === 'customers') {
            displayVal = `${happyCount.toLocaleString('en-IN')}${item.suffix || ''}`;
          } else if (item.id === 'partners') {
            displayVal = `${partnerCount}${item.suffix || ''}`;
          }

          return (
            <div
              key={item.id}
              className="flex items-center gap-3.5 p-3.5 sm:p-4 rounded-2xl bg-[#FBF7EE] border border-[#E8E2D5] hover:border-[#D5A33A]/60 transition-all shadow-2xs group"
            >
              <div className="p-2.5 rounded-xl bg-[#FFFDF8] border border-[#E8E2D5] text-[#173B5E] group-hover:text-[#D5A33A] group-hover:border-[#D5A33A]/40 transition-colors flex-shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-base sm:text-lg font-black text-[#173B5E] leading-tight truncate">
                  {displayVal}
                </span>
                <span className="text-xs font-bold text-[#173B5E] leading-tight mt-0.5 truncate">
                  {item.label}
                </span>
                <span className="text-[10px] text-[#7E90A0] leading-tight mt-0.5 truncate hidden sm:block">
                  {item.detail}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
