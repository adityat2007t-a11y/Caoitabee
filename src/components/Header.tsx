import React, { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  User,
  ChevronDown,
  Menu,
  X,
  Instagram,
  ArrowRight,
  ShieldCheck,
  Building,
  Coins,
  Home,
  Briefcase,
  FileText,
  Calculator,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { BRAND_CONFIG, LOAN_PRODUCTS } from '../config';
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
  onOpenAIAdvisor,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [resourcesDropdownOpen, setResourcesDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (path: string) => {
    onNavigate(path);
    setIsMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    setResourcesDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="w-full z-50 sticky top-0 transition-all duration-300">
      {/* 1. TOP CONTACT BAR */}
      <div className="bg-[#173B5E] text-[#FFFDF8] text-xs py-2 px-4 border-b border-[#0F263D]">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Left: Direct Clickable Contacts */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href={`tel:${BRAND_CONFIG.contact.phoneRaw}`}
              className="flex items-center gap-1.5 hover:text-[#D5A33A] transition-colors"
              id="header-top-phone"
            >
              <Phone className="w-3.5 h-3.5 text-[#D5A33A]" />
              <span className="font-semibold">{BRAND_CONFIG.contact.phone}</span>
            </a>

            <a
              href={BRAND_CONFIG.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[#2BAE9B] transition-colors"
              id="header-top-whatsapp"
            >
              <span className="w-2 h-2 rounded-full bg-[#2BAE9B] animate-pulse"></span>
              <span className="font-medium">WhatsApp Assistance</span>
            </a>

            <a
              href={BRAND_CONFIG.contact.mailto}
              className="hidden md:flex items-center gap-1.5 hover:text-[#D5A33A] transition-colors"
              id="header-top-email"
            >
              <Mail className="w-3.5 h-3.5 text-[#D5A33A]" />
              <span>{BRAND_CONFIG.contact.email}</span>
            </a>
          </div>

          {/* Right: Social & Positioning */}
          <div className="flex items-center gap-4">
            <span className="text-[#FAF3DE]/70 hidden sm:inline text-[11px] font-medium">
              Pan-India Loan Assistance
            </span>
            <a
              href={BRAND_CONFIG.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-[#FAF3DE] hover:text-[#D5A33A] transition-colors text-xs font-medium"
              id="header-top-instagram"
              aria-label="Capitabee Financial Services Instagram"
            >
              <Instagram className="w-3.5 h-3.5 text-[#D5A33A]" />
              <span className="text-[11px]">Instagram</span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. MAIN NAVIGATION */}
      <div
        className={`px-4 lg:px-8 py-3.5 border-b transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FFFDF8]/95 backdrop-blur-md border-[#E8E2D5] shadow-sm'
            : 'bg-[#FFFDF8] border-[#E8E2D5]'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            onClick={() => handleNavClick('/')}
            className="flex items-center text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173B5E] rounded-lg cursor-pointer"
            id="brand-logo-button"
          >
            <Logo size="md" />
          </button>

          {/* Desktop Center Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-7 text-sm font-semibold text-[#173B5E]">
            <button
              onClick={() => handleNavClick('/')}
              className={`hover:text-[#D5A33A] transition-colors py-1 cursor-pointer relative ${
                currentPath === '/' ? 'text-[#D5A33A] font-bold' : ''
              }`}
              id="nav-home"
            >
              <span>Home</span>
              {currentPath === '/' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D5A33A] rounded-full" />
              )}
            </button>

            <button
              onClick={() => handleNavClick('/about')}
              className={`hover:text-[#D5A33A] transition-colors py-1 cursor-pointer relative ${
                currentPath === '/about' ? 'text-[#D5A33A] font-bold' : ''
              }`}
              id="nav-about"
            >
              <span>About Us</span>
              {currentPath === '/about' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D5A33A] rounded-full" />
              )}
            </button>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <button
                onClick={() => handleNavClick('/services')}
                className={`flex items-center gap-1 hover:text-[#D5A33A] transition-colors py-1 cursor-pointer ${
                  currentPath.startsWith('/services') ? 'text-[#D5A33A] font-bold' : ''
                }`}
                id="nav-services"
              >
                <span>Services</span>
                <ChevronDown className="w-4 h-4 text-[#D5A33A]" />
              </button>

              {servicesDropdownOpen && (
                <div className="absolute top-full left-0 w-84 bg-[#FFFDF8] rounded-2xl shadow-xl border border-[#E8E2D5] p-3 grid gap-1.5 animate-in fade-in slide-in-from-top-2 duration-150 z-50">
                  <div className="px-3 py-1.5 border-b border-[#F0ECE2] flex items-center justify-between text-xs font-bold text-[#56697A] uppercase tracking-wider">
                    <span>All Loan Solutions</span>
                    <span className="text-[#D5A33A]">17 Products</span>
                  </div>
                  <div className="max-h-96 overflow-y-auto pr-1 space-y-1">
                    {LOAN_PRODUCTS.map((prod, idx) => (
                      <button
                        key={prod.id}
                        onClick={() => handleNavClick(`/services/${prod.slug}`)}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between hover:bg-[#FBF7EE] transition-colors cursor-pointer ${
                          idx === 0 ? 'bg-[#FBF7EE] font-bold text-[#173B5E]' : 'text-[#173B5E]'
                        }`}
                      >
                        <div className="flex flex-col">
                          <span className="font-semibold text-[#173B5E]">{prod.name}</span>
                          {prod.startingRate && (
                            <span className="text-[10px] text-[#D5A33A] font-medium">
                              From {prod.startingRate}
                            </span>
                          )}
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-[#7E90A0] opacity-50" />
                      </button>
                    ))}
                  </div>
                  <div className="pt-2 border-t border-[#F0ECE2]">
                    <button
                      onClick={() => handleNavClick('/services')}
                      className="w-full text-center py-2 text-xs font-bold text-[#173B5E] hover:text-[#D5A33A] bg-[#FBF7EE] rounded-xl transition-colors cursor-pointer"
                    >
                      View All 17 Loan Products →
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Resources Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setResourcesDropdownOpen(true)}
              onMouseLeave={() => setResourcesDropdownOpen(false)}
            >
              <button
                onClick={() => handleNavClick('/resources')}
                className={`flex items-center gap-1 hover:text-[#D5A33A] transition-colors py-1 cursor-pointer ${
                  currentPath.startsWith('/resources') ? 'text-[#D5A33A] font-bold' : ''
                }`}
                id="nav-resources"
              >
                <span>Resources</span>
                <ChevronDown className="w-4 h-4 text-[#D5A33A]" />
              </button>

              {resourcesDropdownOpen && (
                <div className="absolute top-full left-0 w-64 bg-[#FFFDF8] rounded-2xl shadow-xl border border-[#E8E2D5] p-2 grid gap-1 animate-in fade-in slide-in-from-top-2 duration-150 z-50">
                  <button
                    onClick={() => handleNavClick('/resources/documents')}
                    className="text-left px-3 py-2 rounded-xl text-xs font-medium text-[#173B5E] hover:bg-[#FBF7EE] flex items-center gap-2.5 transition-colors cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-[#D5A33A]" />
                    <div>
                      <div className="font-bold">Document Checklist</div>
                      <div className="text-[10px] text-[#56697A]">Salaried & Self-Employed</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleNavClick('/emi-calculator')}
                    className="text-left px-3 py-2 rounded-xl text-xs font-medium text-[#173B5E] hover:bg-[#FBF7EE] flex items-center gap-2.5 transition-colors cursor-pointer"
                  >
                    <Calculator className="w-4 h-4 text-[#2BAE9B]" />
                    <div>
                      <div className="font-bold">EMI Calculator</div>
                      <div className="text-[10px] text-[#56697A]">Principal & Interest Math</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleNavClick('/about')}
                    className="text-left px-3 py-2 rounded-xl text-xs font-medium text-[#173B5E] hover:bg-[#FBF7EE] flex items-center gap-2.5 transition-colors cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#D5A33A]" />
                    <div>
                      <div className="font-bold">12-Stage Journey</div>
                      <div className="text-[10px] text-[#56697A]">Transparent Process</div>
                    </div>
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={() => handleNavClick('/partners')}
              className={`hover:text-[#D5A33A] transition-colors py-1 cursor-pointer relative ${
                currentPath === '/partners' ? 'text-[#D5A33A] font-bold' : ''
              }`}
              id="nav-partners"
            >
              <span>Partners</span>
              {currentPath === '/partners' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D5A33A] rounded-full" />
              )}
            </button>

            <button
              onClick={() => handleNavClick('/reviews')}
              className={`hover:text-[#D5A33A] transition-colors py-1 cursor-pointer relative ${
                currentPath.startsWith('/reviews') ? 'text-[#D5A33A] font-bold' : ''
              }`}
              id="nav-reviews"
            >
              <span>Reviews</span>
              {currentPath.startsWith('/reviews') && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D5A33A] rounded-full" />
              )}
            </button>

            <button
              onClick={() => handleNavClick('/contact')}
              className={`hover:text-[#D5A33A] transition-colors py-1 cursor-pointer relative ${
                currentPath === '/contact' ? 'text-[#D5A33A] font-bold' : ''
              }`}
              id="nav-contact"
            >
              <span>Contact</span>
              {currentPath === '/contact' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D5A33A] rounded-full" />
              )}
            </button>
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            {/* AI Advisor Button */}
            {onOpenAIAdvisor && (
              <button
                onClick={onOpenAIAdvisor}
                className="px-3.5 py-2 rounded-xl text-xs font-bold text-[#173B5E] bg-[#FBF7EE] border border-[#E8E2D5] hover:bg-[#FAF3DE] hover:border-[#D5A33A] flex items-center gap-1.5 transition-all shadow-2xs cursor-pointer"
                id="header-ai-advisor-btn"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#D5A33A]" />
                <span>AI Advisor</span>
              </button>
            )}

            {/* Customer Login Button (Public website's Customer Portal) */}
            <button
              onClick={() => handleNavClick('/login')}
              className="px-4 py-2 rounded-xl text-xs font-bold text-[#173B5E] bg-[#FFFDF8] border-2 border-[#173B5E] hover:bg-[#173B5E] hover:text-[#FFFDF8] flex items-center gap-1.5 transition-all shadow-2xs cursor-pointer"
              id="header-customer-login-btn"
            >
              <User className="w-3.5 h-3.5" />
              <span>Customer Login</span>
            </button>

            {/* Premium Apply Now CTA */}
            <button
              onClick={onOpenApplyModal ? () => onOpenApplyModal() : () => handleNavClick('/#apply-card')}
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-[#FFFDF8] bg-[#D5A33A] hover:bg-[#B88827] transition-all shadow-sm active:scale-95 flex items-center gap-1.5 cursor-pointer"
              id="header-apply-now-btn"
            >
              <span>Apply Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Right Controls: Apply Now + Hamburger */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onOpenApplyModal ? () => onOpenApplyModal() : () => handleNavClick('/#apply-card')}
              className="px-3.5 py-1.5 rounded-lg text-xs font-bold text-[#FFFDF8] bg-[#D5A33A] hover:bg-[#B88827]"
              id="mobile-header-apply-btn"
            >
              Apply Now
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-[#173B5E] hover:bg-[#FBF7EE] focus:outline-none"
              aria-label="Toggle navigation menu"
              id="mobile-menu-toggle"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-down Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden pt-4 pb-6 border-t border-[#E8E2D5] mt-3 space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex flex-col space-y-2 text-sm font-semibold text-[#173B5E]">
              <button
                onClick={() => handleNavClick('/')}
                className="text-left py-2 px-3 rounded-lg hover:bg-[#FBF7EE]"
              >
                Home
              </button>
              <button
                onClick={() => handleNavClick('/about')}
                className="text-left py-2 px-3 rounded-lg hover:bg-[#FBF7EE]"
              >
                About Us
              </button>
              <button
                onClick={() => handleNavClick('/services')}
                className="text-left py-2 px-3 rounded-lg hover:bg-[#FBF7EE] flex items-center justify-between"
              >
                <span>Loan Services (17)</span>
                <ArrowRight className="w-4 h-4 text-[#D5A33A]" />
              </button>
              <button
                onClick={() => handleNavClick('/partners')}
                className="text-left py-2 px-3 rounded-lg hover:bg-[#FBF7EE]"
              >
                Lending Partners
              </button>
              <button
                onClick={() => handleNavClick('/reviews')}
                className="text-left py-2 px-3 rounded-lg hover:bg-[#FBF7EE]"
              >
                Customer Reviews
              </button>
              <button
                onClick={() => handleNavClick('/contact')}
                className="text-left py-2 px-3 rounded-lg hover:bg-[#FBF7EE]"
              >
                Contact
              </button>
            </div>

            <div className="pt-2 border-t border-[#E8E2D5] flex flex-col gap-2.5">
              <button
                onClick={() => handleNavClick('/login')}
                className="w-full py-2.5 rounded-xl text-xs font-bold text-[#173B5E] bg-[#FFFDF8] border-2 border-[#173B5E] flex items-center justify-center gap-2"
              >
                <User className="w-4 h-4" />
                <span>Customer Portal Login</span>
              </button>

              {onOpenAIAdvisor && (
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenAIAdvisor();
                  }}
                  className="w-full py-2.5 rounded-xl text-xs font-bold text-[#173B5E] bg-[#FBF7EE] border border-[#E8E2D5] flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-[#D5A33A]" />
                  <span>Ask AI Advisor</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
