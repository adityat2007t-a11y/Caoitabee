import React, { useState, useEffect } from 'react';
import { Star, X, Quote, CheckCircle2 } from 'lucide-react';
import { ReviewRecord } from '../types';
import { api } from '../services/api';
import { supabaseService } from '../services/supabaseService';

export const FloatingReviewNotification: React.FC = () => {
  const [approvedReviews, setApprovedReviews] = useState<ReviewRecord[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    // Fetch only verified approved reviews from production Supabase backend
    api.getApprovedReviews().then((reviews) => {
      if (reviews && reviews.length > 0) {
        setApprovedReviews(reviews);
        // Initial delay before showing
        const initialTimer = setTimeout(() => {
          setIsVisible(true);
        }, 3000);
        return () => clearTimeout(initialTimer);
      }
    });

    // Subscribe to realtime review approvals
    const unsubscribe = supabaseService.subscribeToReviews(() => {
      api.getApprovedReviews().then((reviews) => {
        if (reviews && reviews.length > 0) {
          setApprovedReviews(reviews);
        }
      });
    });

    return () => {
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (approvedReviews.length === 0 || isDismissed) return;

    // Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    // Show for 5 seconds, fade out for 1 second, then switch to next review
    const cycleTimer = setInterval(() => {
      setIsVisible(false);

      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % approvedReviews.length);
        setIsVisible(true);
      }, 800);
    }, 6000);

    return () => clearInterval(cycleTimer);
  }, [approvedReviews.length, isDismissed]);

  // NEVER show if no approved reviews exist or user dismissed
  if (approvedReviews.length === 0 || isDismissed) {
    return null;
  }

  const currentReview = approvedReviews[currentIndex] || approvedReviews[0];
  if (!currentReview) return null;

  return (
    <div
      className={`fixed bottom-6 left-6 z-40 max-w-sm transition-all duration-500 transform ${
        isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-4 opacity-0 scale-95 pointer-events-none'
      }`}
      role="status"
      aria-live="polite"
    >
      <div className="bg-[#FFFDF8] rounded-2xl p-4 border border-[#D5A33A]/50 shadow-lg text-[#173B5E] relative flex items-start gap-3 backdrop-blur-xs">
        {/* Subtle Star Rating Icon */}
        <div className="w-8 h-8 rounded-xl bg-[#FAF3DE] text-[#D5A33A] flex items-center justify-center flex-shrink-0 mt-0.5">
          <Star className="w-4 h-4 fill-[#D5A33A]" />
        </div>

        {/* Content */}
        <div className="flex-1 pr-4 space-y-1">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-extrabold text-[#173B5E] line-clamp-1">
              {currentReview.customerName}
            </span>
            <span className="text-[10px] text-[#2BAE9B] font-bold bg-[#E8F8F5] px-1.5 py-0.2 rounded border border-[#2BAE9B]/30 flex items-center gap-0.5">
              <CheckCircle2 className="w-2.5 h-2.5" />
              Verified
            </span>
          </div>

          <p className="text-[11px] text-[#56697A] italic line-clamp-2 leading-relaxed">
            "{currentReview.reviewText}"
          </p>

          <div className="flex items-center gap-2 pt-0.5">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${
                    i < currentReview.rating ? 'text-[#D5A33A] fill-[#D5A33A]' : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            {currentReview.loanType && (
              <span className="text-[10px] text-[#7E90A0] font-medium">
                • {currentReview.loanType}
              </span>
            )}
          </div>
        </div>

        {/* Dismiss Button */}
        <button
          onClick={() => setIsDismissed(true)}
          className="absolute top-2.5 right-2.5 text-[#7E90A0] hover:text-[#173B5E] p-1 rounded-lg hover:bg-[#FBF7EE] transition-colors"
          aria-label="Close notification"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
