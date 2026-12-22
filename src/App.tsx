import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { FloatingReviewNotification } from './components/FloatingReviewNotification';
import { ApplyModal } from './components/ApplyModal';
import { AIAdvisorModal } from './components/AIAdvisorModal';
import { ReviewModal } from './components/ReviewModal';
import { ShareReviewModal } from './components/ShareReviewModal';

// Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { DocumentsPage } from './pages/DocumentsPage';
import { PartnersPage } from './pages/PartnersPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { ContactPage } from './pages/ContactPage';
import { LoginPage } from './pages/LoginPage';
import { CustomerDashboardPage } from './pages/CustomerDashboardPage';
import { LegalPage } from './pages/LegalPage';
import { EMICalculatorSection } from './components/EMICalculatorSection';
import { TrustProcessSection } from './components/TrustProcessSection';
import { TwelveStageJourneySection } from './components/TwelveStageJourneySection';
import { SEOHead } from './components/SEOHead';
import { supabase } from './config/supabase';

export function App() {
  const [currentPath, setCurrentPath] = useState<string>(
    window.location.pathname || '/'
  );

  // Modal States
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [selectedLoanForApply, setSelectedLoanForApply] = useState<string | undefined>(undefined);
  const [aiAdvisorOpen, setAIAdvisorOpen] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);

  // Handle browser popstate for back/forward buttons
  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  // Safely handle Supabase OAuth redirect callback (?code= or #access_token=)
  useEffect(() => {
    const hash = window.location.hash || '';
    const search = window.location.search || '';
    const isOAuthCallback =
      hash.includes('access_token=') ||
      search.includes('code=');

    if (!isOAuthCallback) return;

    supabase.auth.getSession().then(({ data }) => {
      if (data?.session) {
        window.history.replaceState({}, '', '/dashboard');
        setCurrentPath('/dashboard');
      }
    }).catch(() => {
      // Non-fatal: LoginPage will handle auth errors
    });
  }, []);

  const navigate = (path: string) => {
    if (path === '/ai-advisor') {
      setAIAdvisorOpen(true);
      return;
    }
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenApply = (loanType?: string) => {
    setSelectedLoanForApply(loanType);
    setApplyModalOpen(true);
  };

  // Render Page Content based on path
  const renderContent = () => {
    if (currentPath === '/' || currentPath === '') {
      return (
        <HomePage
          onOpenApplyModal={handleOpenApply}
          onOpenEMICalculator={() => navigate('/emi-calculator')}
          onOpenAIAdvisor={() => setAIAdvisorOpen(true)}
          onOpenWriteReview={() => setReviewModalOpen(true)}
          onOpenShareModal={() => setShareModalOpen(true)}
          onNavigate={navigate}
        />
      );
    }

    if (currentPath === '/about' || currentPath === '/leadership' || currentPath === '/team' || currentPath === '/our-team') {
      return <AboutPage onOpenApplyModal={() => handleOpenApply()} onNavigate={navigate} />;
    }

    if (currentPath === '/services') {
      return (
        <ServicesPage
          onSelectLoanForApply={(l) => handleOpenApply(l)}
          onNavigateToDetail={(slug) => navigate(`/services/${slug}`)}
        />
      );
    }

    if (currentPath.startsWith('/services/')) {
      const slug = currentPath.replace('/services/', '');
      return (
        <ServiceDetailPage
          slug={slug}
          onOpenAIAdvisor={() => setAIAdvisorOpen(true)}
          onNavigateToAllServices={() => navigate('/services')}
        />
      );
    }

    if (currentPath === '/how-it-works') {
      return (
        <div className="w-full bg-[#FFFDF8]">
          <section className="w-full bg-[#FBF7EE] border-b border-[#E8E2D5] py-14 px-4 lg:px-8">
            <div className="max-w-4xl mx-auto text-center space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B88827]">
                Process &amp; Transparency
              </p>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-[#173B5E] tracking-tight">
                How Capitabee Works
              </h1>
              <p className="text-sm sm:text-base text-[#56697A] max-w-2xl mx-auto leading-relaxed">
                A clear, structured 12-stage journey from your initial requirement check to bank sanction, disbursement, and post-disbursement documentation.
              </p>
            </div>
          </section>
          <TrustProcessSection onStartApplication={() => handleOpenApply()} />
          <TwelveStageJourneySection onNavigateToApply={() => handleOpenApply()} onNavigate={navigate} />
        </div>
      );
    }

    if (currentPath === '/resources/documents' || currentPath === '/resources') {
      return <DocumentsPage onOpenApplyModal={() => handleOpenApply()} />;
    }

    if (currentPath === '/emi-calculator') {
      return (
        <div className="w-full bg-[#FFFDF8] py-8">
          <EMICalculatorSection onNavigateToApply={(l) => handleOpenApply(l)} />
        </div>
      );
    }

    if (currentPath === '/partners') {
      return <PartnersPage onOpenApplyModal={() => handleOpenApply()} />;
    }

    if (currentPath === '/reviews') {
      return (
        <ReviewsPage
          onOpenWriteModal={() => setReviewModalOpen(true)}
          onOpenShareModal={() => setShareModalOpen(true)}
        />
      );
    }

    if (currentPath === '/reviews/write') {
      return (
        <ReviewsPage
          onOpenWriteModal={() => setReviewModalOpen(true)}
          onOpenShareModal={() => setShareModalOpen(true)}
          isWriteView={true}
        />
      );
    }

    if (currentPath === '/contact') {
      return <ContactPage />;
    }

    if (currentPath === '/login') {
      return (
        <LoginPage
          onOpenApplyModal={() => handleOpenApply()}
          onOpenAIAdvisor={() => setAIAdvisorOpen(true)}
          onNavigate={navigate}
        />
      );
    }

    if (currentPath === '/customer/dashboard' || currentPath === '/customer' || currentPath === '/dashboard') {
      return (
        <CustomerDashboardPage
          onNavigate={navigate}
          onOpenAIAdvisor={() => setAIAdvisorOpen(true)}
          onOpenApplyModal={() => handleOpenApply()}
        />
      );
    }

    if (currentPath === '/privacy-policy') {
      return <LegalPage type="privacy" />;
    }

    if (currentPath === '/terms') {
      return <LegalPage type="terms" />;
    }

    if (currentPath === '/disclaimer') {
      return <LegalPage type="disclaimer" />;
    }

    if (currentPath === '/cookie-policy') {
      return <LegalPage type="cookie" />;
    }

    // Default Fallback
    return (
      <HomePage
        onOpenApplyModal={handleOpenApply}
        onOpenEMICalculator={() => navigate('/emi-calculator')}
        onOpenAIAdvisor={() => setAIAdvisorOpen(true)}
        onOpenWriteReview={() => setReviewModalOpen(true)}
        onOpenShareModal={() => setShareModalOpen(true)}
        onNavigate={navigate}
      />
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF7EE] text-[#173B5E] antialiased">
      {/* Dynamic SEO & OpenGraph Management */}
      <SEOHead currentPath={currentPath} />

      {/* 1. STICKY HEADER */}
      <Header
        currentPath={currentPath}
        onNavigate={navigate}
        onOpenApplyModal={handleOpenApply}
        onOpenAIAdvisor={() => setAIAdvisorOpen(true)}
      />

      {/* 2. MAIN BODY */}
      <main className="flex-1 w-full">{renderContent()}</main>

      {/* 3. FOOTER */}
      <Footer onNavigate={navigate} />

      {/* 4. FLOATING WHATSAPP BUTTON */}
      <FloatingWhatsApp />

      {/* FLOATING VERIFIED REVIEW NOTIFICATION */}
      <FloatingReviewNotification />

      {/* 5. MODALS */}
      <ApplyModal
        isOpen={applyModalOpen}
        onClose={() => setApplyModalOpen(false)}
        initialLoanType={selectedLoanForApply}
      />

      <AIAdvisorModal
        isOpen={aiAdvisorOpen}
        onClose={() => setAIAdvisorOpen(false)}
        onNavigateToApply={handleOpenApply}
      />

      <ReviewModal
        isOpen={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
      />

      <ShareReviewModal
        isOpen={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
      />
    </div>
  );
}

export default App;
