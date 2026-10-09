import React, { useState, useEffect } from 'react';
import {
  Star,
  MessageSquarePlus,
  Share2,
  Quote,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Users,
  Coins,
  ShieldCheck,
} from 'lucide-react';
import { ReviewRecord } from '../types';
import { api } from '../services/api';
import { supabaseService } from '../services/supabaseService';

interface HappyCustomersProps {
  onOpenWriteReview?: () => void;
  onOpenShareModal?: () => void;
  onNavigate?: (path: string) => void;
}

export const HappyCustomersSection: React.FC<HappyCustomersProps> = ({
  onOpenWriteReview,
  onOpenShareModal,
  onNavigate,
}) => {
  const [approvedReviews, setApprovedReviews] = useState<ReviewRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const fetchReviews = () => {
    api.getApprovedReviews().then((reviews) => {
      setApprovedReviews(reviews || []);
      setIsLoading(false);
    });
  };

  useEffect(() => {
    fetchReviews();

    // Subscribe to realtime Supabase review changes
    const unsubscribe = supabaseService.subscribeToReviews(() => {
      fetchReviews();
    });

    return () => {
      unsubscribe();
    };
  }, []);

  // 4.5 second auto-rotation if approved reviews exist
  useEffect(() => {
    if (approvedReviews.length <= 1 || isPaused) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % approvedReviews.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [approvedReviews.length, isPaused]);

  return (
    <section className="w-full bg-[#FFFDF8] py-16 px-4 lg:px-8 border-b border-[#E8E2D5]" id="customer-experiences">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E8E2D5] pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FBF7EE] border border-[#D5A33A]/30 text-[#D5A33A] text-xs font-bold uppercase tracking-wider">
              <Star className="w-3.5 h-3.5 fill-[#D5A33A]" />
              <span>Verified Client Feedback & Milestones</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173B5E]">
              Customer Experiences & Achievements
            </h2>
            <p className="text-sm sm:text-base text-[#56697A] max-w-2xl leading-relaxed">
              Serving 5,000+ borrowers and businesses across India with over ₹1,000 Crore+ in cumulative loan disbursements.
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenWriteReview ? onOpenWriteReview : () => onNavigate && onNavigate('/reviews/write')}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-[#173B5E] bg-[#FBF7EE] border border-[#E8E2D5] hover:border-[#D5A33A] hover:bg-[#FAF3DE] transition-all flex items-center gap-2 shadow-2xs"
              id="happy-cust-write-review-btn"
            >
              <MessageSquarePlus className="w-4 h-4 text-[#D5A33A]" />
              <span>Write a Review</span>
            </button>

            <button
              onClick={onOpenShareModal ? onOpenShareModal : () => onNavigate && onNavigate('/reviews')}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-[#173B5E] hover:bg-[#0F263D] transition-all flex items-center gap-2 shadow-2xs"
              id="happy-cust-share-btn"
            >
              <Share2 className="w-4 h-4 text-[#D5A33A]" />
              <span>Share Experience</span>
            </button>
          </div>
        </div>

        {/* Verified Business Achievements Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-[#FBF7EE] p-5 sm:p-6 rounded-3xl border border-[#E8E2D5]">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#FFFDF8] border border-[#E8E2D5] flex items-center justify-center text-[#D5A33A] shadow-2xs flex-shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="block text-xl sm:text-2xl font-black text-[#173B5E] leading-tight">5,000+</span>
              <span className="block text-xs font-bold text-[#173B5E]">Happy Customers</span>
              <span className="block text-[11px] text-[#56697A] truncate">Pan-India Borrowers</span>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#FFFDF8] border border-[#E8E2D5] flex items-center justify-center text-[#2BAE9B] shadow-2xs flex-shrink-0">
              <Coins className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="block text-xl sm:text-2xl font-black text-[#173B5E] leading-tight">₹1,000 Cr+</span>
              <span className="block text-xs font-bold text-[#173B5E]">Disbursed</span>
              <span className="block text-[11px] text-[#56697A] truncate">Cumulative Facilitation</span>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#FFFDF8] border border-[#E8E2D5] flex items-center justify-center text-[#173B5E] shadow-2xs flex-shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#173B5E]" />
            </div>
            <div className="min-w-0">
              <span className="block text-xl sm:text-2xl font-black text-[#173B5E] leading-tight">35+</span>
              <span className="block text-xs font-bold text-[#173B5E]">Lending Partners</span>
              <span className="block text-[11px] text-[#56697A] truncate">Banks & NBFCs</span>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#FFFDF8] border border-[#E8E2D5] flex items-center justify-center text-[#D5A33A] shadow-2xs flex-shrink-0">
              <Star className="w-5 h-5 fill-[#D5A33A]" />
            </div>
            <div className="min-w-0">
              <span className="block text-xl sm:text-2xl font-black text-[#173B5E] leading-tight">Pan-India</span>
              <span className="block text-xs font-bold text-[#173B5E]">Assisted Journey</span>
              <span className="block text-[11px] text-[#56697A] truncate">End-to-End Support</span>
            </div>
          </div>
        </div>

        {/* Content Area */}
        {isLoading ? (
          <div className="py-12 text-center text-sm text-[#7E90A0]">
            Checking for verified reviews...
          </div>
        ) : approvedReviews.length > 0 ? (
          /* Approved Reviews Display with 4.5s Auto Rotation & Progress Indicators */
          <div
            className="space-y-6"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Grid of up to 3 reviews (or rotated active spotlight on mobile) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {approvedReviews.map((review, idx) => {
                const isSpotlight = idx === activeIndex;

                return (
                  <div
                    key={review.id}
                    className={`bg-[#FBF7EE] rounded-3xl p-6 sm:p-7 border transition-all duration-300 flex flex-col justify-between space-y-4 relative ${
                      isSpotlight
                        ? 'border-[#D5A33A] shadow-md ring-1 ring-[#D5A33A]/30'
                        : 'border-[#E8E2D5] hover:border-[#D5A33A]/60'
                    }`}
                  >
                    <Quote className="w-8 h-8 text-[#D5A33A]/20 absolute top-5 right-5" />

                    <div className="space-y-3">
                      {/* Star Rating */}
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating ? 'text-[#D5A33A] fill-[#D5A33A]' : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>

                      {/* Review Text */}
                      <p className="text-xs sm:text-sm text-[#173B5E] italic leading-relaxed">
                        "{review.reviewText}"
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#E8E2D5] flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-bold text-[#173B5E]">
                          {review.customerName}
                        </h4>
                        <span className="text-[11px] text-[#56697A] font-medium block">
                          {review.loanType} {review.city ? `• ${review.city}` : ''}
                        </span>
                      </div>
                      <span className="text-[10px] text-[#2BAE9B] font-bold bg-[#E8F8F5] px-2 py-0.5 rounded-md border border-[#2BAE9B]/30 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        Verified
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Rotation Progress Indicators */}
            {approvedReviews.length > 1 && (
              <div className="flex items-center justify-center gap-2 pt-2">
                <button
                  onClick={() => setActiveIndex((prev) => (prev > 0 ? prev - 1 : approvedReviews.length - 1))}
                  className="p-1.5 rounded-lg border border-[#E8E2D5] hover:border-[#D5A33A] text-[#173B5E] transition-colors"
                  aria-label="Previous review"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-1.5">
                  {approvedReviews.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveIndex(i)}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        i === activeIndex ? 'w-6 bg-[#D5A33A]' : 'w-2 bg-[#E8E2D5] hover:bg-[#D5A33A]/50'
                      }`}
                      aria-label={`Go to review ${i + 1}`}
                    />
                  ))}
                </div>

                <button
                  onClick={() => setActiveIndex((prev) => (prev + 1) % approvedReviews.length)}
                  className="p-1.5 rounded-lg border border-[#E8E2D5] hover:border-[#D5A33A] text-[#173B5E] transition-colors"
                  aria-label="Next review"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Exact Verified Empty State (Requirement 10) */
          <div className="bg-[#FBF7EE] rounded-3xl p-8 sm:p-12 border border-[#E8E2D5] text-center max-w-2xl mx-auto space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#FFFDF8] border border-[#E8E2D5] text-[#D5A33A] flex items-center justify-center mx-auto shadow-2xs">
              <Star className="w-6 h-6 fill-[#D5A33A]" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-extrabold text-[#173B5E]">
                Trusted by 5,000+ Happy Customers & Borrowers
              </h3>
              <p className="text-xs sm:text-sm text-[#56697A] max-w-md mx-auto leading-relaxed">
                Over ₹1,000 Crore+ in cumulative loan facilitation. Client review testimonials appear here as verified borrower submissions are approved.
              </p>
            </div>
            <div className="pt-2">
              <button
                onClick={onOpenWriteReview ? onOpenWriteReview : () => onNavigate && onNavigate('/reviews/write')}
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-[#173B5E] bg-[#FFFDF8] border border-[#E8E2D5] hover:border-[#D5A33A] transition-all inline-flex items-center gap-2 shadow-2xs"
              >
                <MessageSquarePlus className="w-4 h-4 text-[#D5A33A]" />
                <span>Be the first to share your experience</span>
              </button>
            </div>
          </div>
        )}

        <div className="text-center pt-2">
          <button
            onClick={() => onNavigate && onNavigate('/reviews')}
            className="text-xs font-bold text-[#173B5E] hover:text-[#D5A33A] inline-flex items-center gap-1.5 transition-colors"
          >
            <span>Explore all customer experiences & reviews</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#D5A33A]" />
          </button>
        </div>
      </div>
    </section>
  );
};
