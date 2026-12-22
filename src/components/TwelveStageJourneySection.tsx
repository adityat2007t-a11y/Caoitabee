import React, { useState } from 'react';
import { CheckCircle2, Clock, ArrowRight, ShieldCheck, UserCheck } from 'lucide-react';
import { TWELVE_STAGE_JOURNEY } from '../config';

interface TwelveStageJourneyProps {
  onNavigateToApply?: () => void;
  onNavigate?: (path: string) => void;
}

const STAGES = [
  { stageNumber: 1, name: 'Inquiry', description: 'Customer expresses requirements and receives preliminary eligibility guidance.' },
  { stageNumber: 2, name: 'Application', description: 'Application registered and assigned a unique Application ID.' },
  { stageNumber: 3, name: 'Documentation', description: 'Collection and checklist verification of KYC, financial statements, and property documents.' },
  { stageNumber: 4, name: 'Login / Customer Verification', description: 'File formally logged into the lender system with FI and verification initiated.' },
  { stageNumber: 5, name: 'Credit Assessment', description: 'Lender underwriter evaluates cash flows, banking patterns, and repayment capacity.' },
  { stageNumber: 6, name: 'In-Principle Sanction', description: 'Approval in principle issued with indicative loan quantum and terms.' },
  { stageNumber: 7, name: 'Legal Verification', description: 'Bank-empanelled advocate conducts title search and non-encumbrance vetting.' },
  { stageNumber: 8, name: 'Technical Valuation', description: 'Physical property inspection and fair market valuation report by empanelled engineers.' },
  { stageNumber: 9, name: 'Final Sanction', description: 'Final credit committee sanction letter issued with definitive terms and rate.' },
  { stageNumber: 10, name: 'OTC', description: 'One-Time Conditions compliance, loan agreement execution, and pre-disbursal formalities.' },
  { stageNumber: 11, name: 'Disbursement', description: 'Loan amount disbursed directly to borrower or builder/seller via RTGS/NEFT.' },
  { stageNumber: 12, name: 'POD', description: 'Post-Disbursement Documentation, original title deed custody, and final docket closure.' },
];

export const TwelveStageJourneySection: React.FC<TwelveStageJourneyProps> = ({ onNavigateToApply, onNavigate }) => {
  const [activeStage, setActiveStage] = useState<number>(1);

  return (
    <section className="w-full bg-[#FFFDF8] py-16 px-4 lg:px-8 border-b border-[#E8E2D5]" id="12-stage-journey">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FBF7EE] border border-[#D5A33A]/30 text-[#D5A33A] text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D5A33A]" />
            <span>End-to-End Transparency</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173B5E]">
            Our 12-Stage Transparent Loan Journey
          </h2>
          <p className="text-sm sm:text-base text-[#56697A] leading-relaxed">
            From your very first consultation to fund credit and post-disbursal documentation, every file follows our structured 12-stage milestone roadmap.
          </p>
        </div>

        {/* Desktop Horizontal Milestone Stepper */}
        <div className="hidden lg:block bg-[#FBF7EE] rounded-3xl p-6 border border-[#E8E2D5] space-y-6">
          <div className="relative">
            {/* Progress line */}
            <div className="absolute top-5 left-4 right-4 h-1 bg-[#E8E2D5] -z-0" />
            <div
              className="absolute top-5 left-4 h-1 bg-gradient-to-r from-[#D5A33A] to-[#2BAE9B] transition-all duration-300 -z-0"
              style={{ width: `${((activeStage - 1) / 11) * 100}%` }}
            />

            {/* Stepper Nodes */}
            <div className="flex justify-between items-center relative z-10">
              {STAGES.map((s) => {
                const isSelected = activeStage === s.stageNumber;
                const isPassed = s.stageNumber <= activeStage;

                return (
                  <button
                    key={s.stageNumber}
                    onClick={() => setActiveStage(s.stageNumber)}
                    className="flex flex-col items-center group cursor-pointer focus:outline-none"
                    aria-label={`Stage ${s.stageNumber}: ${s.name}`}
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-xs transition-all duration-300 ${
                        isSelected
                          ? 'bg-[#173B5E] text-[#D5A33A] ring-4 ring-[#D5A33A]/30 scale-110 shadow-md'
                          : isPassed
                          ? 'bg-[#2BAE9B] text-[#FFFDF8]'
                          : 'bg-[#FFFDF8] text-[#7E90A0] border-2 border-[#E8E2D5] group-hover:border-[#D5A33A]'
                      }`}
                    >
                      {s.stageNumber.toString().padStart(2, '0')}
                    </div>
                    <span
                      className={`text-[10px] font-bold mt-2 max-w-[70px] text-center leading-tight truncate ${
                        isSelected ? 'text-[#173B5E]' : 'text-[#7E90A0]'
                      }`}
                    >
                      {s.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Stage Detail Spotlight */}
          {(() => {
            const current = STAGES.find((s) => s.stageNumber === activeStage) || STAGES[0];
            return (
              <div className="bg-[#FFFDF8] rounded-2xl p-6 border border-[#E8E2D5] flex items-center justify-between gap-6 shadow-2xs">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black px-2.5 py-0.5 rounded-md bg-[#FAF3DE] text-[#D5A33A] uppercase tracking-wider">
                      Stage {current.stageNumber} of 12
                    </span>
                    <span className="text-xs text-[#2BAE9B] font-bold">• Tracked in Customer Portal</span>
                  </div>
                  <h4 className="text-xl font-extrabold text-[#173B5E]">{current.name}</h4>
                  <p className="text-xs sm:text-sm text-[#56697A] max-w-3xl leading-relaxed">
                    {current.description}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <button
                    onClick={() => {
                      if (activeStage < 12) setActiveStage((prev) => prev + 1);
                      else setActiveStage(1);
                    }}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-[#173B5E] bg-[#FBF7EE] border border-[#E8E2D5] hover:border-[#D5A33A] transition-colors flex items-center gap-1.5"
                  >
                    <span>{activeStage < 12 ? 'Next Stage' : 'Restart Tour'}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#D5A33A]" />
                  </button>
                </div>
              </div>
            );
          })()}
        </div>

        {/* Mobile & Tablet Vertical / Card Timeline */}
        <div className="lg:hidden space-y-3 relative pl-6 border-l-2 border-[#D5A33A]/40 ml-2">
          {STAGES.map((s) => (
            <div
              key={s.stageNumber}
              className="bg-[#FBF7EE] rounded-2xl p-4 border border-[#E8E2D5] relative group"
            >
              {/* Dot on vertical timeline */}
              <div className="absolute -left-[31px] top-4 w-4 h-4 rounded-full bg-[#173B5E] border-2 border-[#D5A33A]" />

              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#D5A33A]">
                  Stage {s.stageNumber}
                </span>
                <span className="text-[10px] font-bold text-[#2BAE9B] bg-[#E8F8F5] px-2 py-0.5 rounded">
                  Milestone
                </span>
              </div>
              <h3 className="text-sm font-bold text-[#173B5E]">{s.name}</h3>
              <p className="text-xs text-[#56697A] mt-1 leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>

        {/* Tracking CTA Banner */}
        <div className="bg-[#173B5E] text-[#FFFDF8] rounded-3xl p-6 sm:p-8 text-center max-w-3xl mx-auto space-y-3 shadow-md">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#D5A33A] uppercase tracking-wider">
            <UserCheck className="w-4 h-4 text-[#D5A33A]" />
            <span>Customer Portal Integration</span>
          </div>
          <h4 className="text-xl sm:text-2xl font-extrabold">
            Already Applied? Track Real-Time Milestones in Your Customer Portal
          </h4>
          <p className="text-xs sm:text-sm text-[#FAF3DE]/90 max-w-xl mx-auto leading-relaxed">
            Log in with Email OTP, Google Sign-In, or your associate-issued Customer ID &amp; Password to track stage progression, upload documents securely, and message your loan desk.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                if (onNavigate) onNavigate('/login');
                else window.location.assign('/login');
              }}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-[#173B5E] bg-[#D5A33A] hover:bg-[#B88827] transition-all shadow-xs cursor-pointer"
            >
              <span>Go to Customer Portal Login</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
