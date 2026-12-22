import React, { useState, useEffect } from 'react';
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  FileText,
  Calculator,
  CheckCircle2,
} from 'lucide-react';
import { LOAN_PRODUCTS } from '../config';
import { Logo } from './Logo';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenApplyModal?: (loanType?: string) => void;
  onOpenAIAdvisor?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPath,
  onNavigate,
  onOpenApplyModal,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (path: string) => {
    onNavigate(path);
    setIsMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinkClass = (isActive: boolean) =>
    `text-sm font-medium transition-colors py-1.5 whitespace-nowrap shrink-0 cursor-pointer relative ${
      isActive
        ? 'text-[#173B5E] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#D5A33A]'
        : 'text-[#56697A] hover:text-[#173B5E]'
    }`;

  return (
    <header
      className={`w-full z-50 sticky top-0 transition-all duration-200 border-b ${
        isScrolled
          ? 'bg-[#FFFDF8]/95 backdrop-blur-md border-[#E8E2D5] shadow-xs'
          : 'bg-[#FFFDF8] border-[#E8E2D5]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-6">
        {/* Zone 1: Official Capitabee Logo */}
        <button
          onClick={() => handleNavClick('/')}
          className="flex items-center text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173B5E] rounded-lg cursor-pointer shrink-0"
          id="brand-logo-button"
          aria-label="Capitabee Financial Services Home"
        >
          <Logo size="sm" />
        </button>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-7" aria-label="Main navigation">
          <button
            onClick={() => handleNavClick('/')}
            className={navLinkClass(currentPath === '/' || currentPath === '')}
            id="nav-home"
          >
            Home
          </button>

          <button
            onClick={() => handleNavClick('/about')}
            className={navLinkClass(currentPath === '/about')}
            id="nav-about"
          >
            About Us
          </button>

          {/* Loan Products Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesDropdownOpen(true)}
            onMouseLeave={() => setServicesDropdownOpen(false)}
          >
            <button
              onClick={() => handleNavClick('/services')}
              className={`${navLinkClass(currentPath.startsWith('/services'))} inline-flex items-center gap-1`}
              id="nav-services"
            >
              <span>Loan Products</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#D5A33A]" />
            </button>

            {servicesDropdownOpen && (
              <div className="absolute top-full left-0 w-80 bg-[#FFFDF8] rounded-xl shadow-lg border border-[#E8E2D5] p-2.5 grid gap-1 z-50">
                <div className="px-3 py-1.5 border-b border-[#F0ECE2] flex items-center justify-between text-[11px] font-semibold text-[#56697A]">
                  <span>Financing Solutions</span>
                  <span className="text-[#D5A33A] tabular-nums">{LOAN_PRODUCTS.length} Products</span>
                </div>
                <div className="max-h-80 overflow-y-auto pr-1 space-y-0.5">
                  {LOAN_PRODUCTS.map((prod, idx) => (
                    <button
                      key={prod.id}
                      onClick={() => handleNavClick(`/services/${prod.slug}`)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between hover:bg-[#FBF7EE] transition-colors cursor-pointer ${
                        idx === 0 ? 'bg-[#FBF7EE] font-semibold text-[#173B5E]' : 'text-[#173B5E]'
                      }`}
                    >
                      <span className="truncate pr-2">{prod.name}</span>
                      {prod.startingRate && (
                        <span className="text-[11px] text-[#56697A] tabular-nums whitespace-nowrap shrink-0">
                          From {prod.startingRate}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
                <div className="pt-2 border-t border-[#F0ECE2] grid grid-cols-2 gap-1.5">
                  <button
                    onClick={() => handleNavClick('/emi-calculator')}
                    className="py-1.5 px-2.5 text-[11px] font-semibold text-[#173B5E] bg-[#FBF7EE] hover:bg-[#FAF3DE] rounded-lg transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Calculator className="w-3.5 h-3.5 text-[#2BAE9B]" />
                    <span>EMI Calculator</span>
                  </button>
                  <button
                    onClick={() => handleNavClick('/resources/documents')}
                    className="py-1.5 px-2.5 text-[11px] font-semibold text-[#173B5E] bg-[#FBF7EE] hover:bg-[#FAF3DE] rounded-lg transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#D5A33A]" />
                    <span>Documents</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => handleNavClick('/partners')}
            className={navLinkClass(currentPath === '/partners')}
            id="nav-partners"
          >
            Banking Partners
          </button>

          <button
            onClick={() => handleNavClick('/how-it-works')}
            className={navLinkClass(currentPath === '/how-it-works')}
            id="nav-how-it-works"
          >
            How It Works
          </button>

          <button
            onClick={() => handleNavClick('/contact')}
            className={navLinkClass(currentPath === '/contact')}
            id="nav-contact"
          >
            Contact Us
          </button>
        </nav>

        {/* Zone 3: Customer Login & Primary CTA (Zero internal/CRM links) */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <button
            onClick={() => handleNavClick('/login')}
            className="px-4 py-2 rounded-lg text-xs font-semibold text-[#173B5E] border border-[#173B5E]/25 hover:border-[#173B5E] hover:bg-[#FBF7EE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            id="header-customer-login-btn"
          >
            Customer Login
          </button>

          <button
            onClick={
              onOpenApplyModal ? () => onOpenApplyModal() : () => handleNavClick('/#apply-card')
            }
            className="px-5 py-2 rounded-lg text-xs font-semibold text-[#FFFDF8] bg-[#173B5E] hover:bg-[#0F263D] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            id="header-apply-now-btn"
          >
            <span>Apply Now</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#D5A33A]" />
          </button>
        </div>

        {/* Mobile Right Controls */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <button
            onClick={
              onOpenApplyModal ? () => onOpenApplyModal() : () => handleNavClick('/#apply-card')
            }
            className="px-3.5 py-2 rounded-lg text-xs font-semibold text-[#FFFDF8] bg-[#173B5E] hover:bg-[#0F263D] whitespace-nowrap"
            id="mobile-header-apply-btn"
          >
            Apply Now
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-lg text-[#173B5E] hover:bg-[#FBF7EE] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173B5E]"
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
            id="mobile-menu-toggle"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-down Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden px-4 pb-5 pt-3 border-t border-[#E8E2D5] bg-[#FFFDF8] space-y-3">
          <div className="flex flex-col space-y-1 text-sm font-medium text-[#173B5E]">
            {[
              { label: 'Home', path: '/' },
              { label: 'About Us', path: '/about' },
              { label: 'Loan Products', path: '/services' },
              { label: 'Banking Partners', path: '/partners' },
              { label: 'How It Works', path: '/how-it-works' },
              { label: 'EMI Calculator', path: '/emi-calculator' },
              { label: 'Contact Us', path: '/contact' },
            ].map((item) => (
              <button
                key={item.path}
                onClick={() => handleNavClick(item.path)}
                className={`text-left py-2.5 px-3 rounded-lg transition-colors flex items-center justify-between ${
                  currentPath === item.path ? 'bg-[#FBF7EE] font-semibold text-[#173B5E]' : 'hover:bg-[#FBF7EE]'
                }`}
              >
                <span>{item.label}</span>
                {currentPath === item.path && <CheckCircle2 className="w-4 h-4 text-[#D5A33A]" />}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-[#E8E2D5]">
            <button
              onClick={() => handleNavClick('/login')}
              className="w-full py-2.5 rounded-lg text-xs font-semibold text-[#173B5E] border border-[#173B5E]/30 hover:bg-[#FBF7EE] transition-colors"
            >
              Customer Login
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
