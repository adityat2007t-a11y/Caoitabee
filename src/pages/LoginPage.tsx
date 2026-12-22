import React, { useState, useEffect } from 'react';
import {
  Lock,
  ShieldCheck,
  AlertCircle,
  ArrowRight,
  HelpCircle,
  CheckCircle2,
  RefreshCw,
  Mail,
  KeyRound,
} from 'lucide-react';
import { Logo } from '../components/Logo';
import { authService } from '../services/auth';
import { supabase } from '../config/supabase';

interface LoginPageProps {
  onOpenApplyModal: () => void;
  onOpenAIAdvisor: () => void;
  onNavigate?: (path: string) => void;
}

type AuthTab = 'otp' | 'customerId';

export const LoginPage: React.FC<LoginPageProps> = ({
  onOpenApplyModal,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<AuthTab>('otp');

  // Email OTP State
  const [otpEmail, setOtpEmail] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);

  // Customer ID + Password State (preserved for CRM-issued accounts)
  const [customerId, setCustomerId] = useState('');
  const [password, setPassword] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  // Forgot password inline state (Customer ID tab)
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetCustomerId, setResetCustomerId] = useState('');
  const [isResetting, setIsResetting] = useState(false);
  const [resetResult, setResetResult] = useState<{ success?: boolean; text: string } | null>(null);

  const navigate = (path: string) => {
    if (onNavigate) {
      onNavigate(path);
    } else {
      window.history.pushState({}, '', path);
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  // Redirect if already authenticated or completing Google OAuth callback
  useEffect(() => {
    if (authService.isAuthenticated()) {
      navigate('/dashboard');
      return;
    }

    if (!supabase) return;
    const { data: listener } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        const refreshed = await authService.refreshSession();
        if (refreshed?.success && refreshed.customer) {
          navigate('/dashboard');
        }
      }
    });

    return () => {
      listener?.subscription?.unsubscribe();
    };
  }, [onNavigate]);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfoMessage(null);

    const cleanEmail = otpEmail.trim().toLowerCase();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setIsLoading(true);
    const res = await authService.sendEmailOtp(cleanEmail);
    setIsLoading(false);

    if (res.success) {
      setOtpSent(true);
      setInfoMessage(`A 6-digit verification code has been sent to ${cleanEmail}. Please check your inbox (and spam folder).`);
    } else {
      setError(res.error || 'Could not send verification code. Please try again.');
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfoMessage(null);

    if (otpCode.trim().length < 6) {
      setError('Please enter the 6-digit verification code sent to your email.');
      return;
    }

    setIsLoading(true);
    const res = await authService.verifyEmailOtp(otpEmail.trim().toLowerCase(), otpCode.trim());
    setIsLoading(false);

    if (res.success && res.customer) {
      navigate('/dashboard');
      return;
    }

    setError(res.error || 'Invalid or expired verification code. Please request a new code.');
  };

  const handleGoogleSignIn = async () => {
    setError(null);
    setInfoMessage(null);
    setIsGoogleLoading(true);

    const res = await authService.signInWithGoogle();
    if (!res.success) {
      setIsGoogleLoading(false);
      setError(res.error || 'Google Sign-In is currently unavailable. Please use Email OTP or Customer ID login.');
    }
  };

  const handleCustomerIdLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfoMessage(null);
    setIsLoading(true);

    const cleanId = customerId.trim();
    const cleanPassword = password.trim();

    if (!cleanId || !cleanPassword) {
      setError('Please enter both your Customer ID and Password.');
      setIsLoading(false);
      return;
    }

    try {
      const res = await authService.login({
        customerId: cleanId,
        password: cleanPassword,
      });

      if (res.success && res.customer) {
        navigate('/dashboard');
        return;
      }

      setError(
        res.error ||
          'Invalid Customer ID or Password. Credentials must be issued by an authorized Capitabee Loan Associate.'
      );
    } catch {
      setError('System error during authentication. Please retry or contact support at +91 8010886625.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanId = resetCustomerId.trim();
    if (!cleanId) {
      setResetResult({
        success: false,
        text: 'Please enter your assigned Customer ID to check password recovery status.',
      });
      return;
    }

    setIsResetting(true);
    setResetResult(null);

    const res = await authService.requestPasswordReset(cleanId);
    setIsResetting(false);

    if (res.error) {
      setResetResult({
        success: false,
        text: res.error,
      });
    } else {
      setResetResult({
        success: true,
        text: res.message || 'Password recovery instructions have been initiated by your loan associate.',
      });
    }
  };

  return (
    <div className="w-full bg-[#FBF7EE] py-12 sm:py-16 px-4 lg:px-8">
      <div className="max-w-lg mx-auto space-y-6">
        <div className="bg-[#FFFDF8] rounded-3xl p-6 sm:p-9 border border-[#E8E2D5] shadow-lg space-y-6">
          <div className="text-center space-y-3">
            <div className="flex justify-center mb-1">
              <Logo layout="stacked" size="md" />
            </div>
            <h1 className="text-2xl font-extrabold text-[#173B5E]">Customer Portal Login</h1>
            <p className="text-xs text-[#56697A] max-w-sm mx-auto leading-relaxed">
              Sign in securely to view your loan applications, 12-stage progress tracker, private documents, and advisor updates.
            </p>
          </div>

          {/* Auth Method Tabs */}
          <div className="grid grid-cols-2 p-1 rounded-xl bg-[#FBF7EE] border border-[#E8E2D5]">
            <button
              type="button"
              onClick={() => {
                setActiveTab('otp');
                setError(null);
                setInfoMessage(null);
              }}
              className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                activeTab === 'otp'
                  ? 'bg-[#173B5E] text-[#FFFDF8] shadow-xs'
                  : 'text-[#56697A] hover:text-[#173B5E]'
              }`}
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email OTP</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('customerId');
                setError(null);
                setInfoMessage(null);
              }}
              className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                activeTab === 'customerId'
                  ? 'bg-[#173B5E] text-[#FFFDF8] shadow-xs'
                  : 'text-[#56697A] hover:text-[#173B5E]'
              }`}
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>Customer ID</span>
            </button>
          </div>

          {/* Feedback messages */}
          {error && (
            <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <span className="font-bold block">Authentication Notice</span>
                <span className="leading-relaxed">{error}</span>
              </div>
            </div>
          )}

          {infoMessage && (
            <div className="p-3.5 rounded-2xl bg-[#E8F8F5] border border-[#2BAE9B]/40 text-[#173B5E] text-xs flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#2BAE9B] flex-shrink-0 mt-0.5" />
              <span className="leading-relaxed">{infoMessage}</span>
            </div>
          )}

          {/* TAB 1: Email OTP + Google Sign-In */}
          {activeTab === 'otp' && (
            <div className="space-y-4">
              {!otpSent ? (
                <form onSubmit={handleSendOtp} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#173B5E] mb-1.5">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="name@company.com"
                      value={otpEmail}
                      onChange={(e) => setOtpEmail(e.target.value)}
                      className="w-full px-4 py-3 text-sm bg-white border border-[#E8E2D5] rounded-xl text-[#173B5E] focus:ring-2 focus:ring-[#D5A33A] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3.5 px-4 rounded-xl text-xs font-extrabold text-[#FFFDF8] bg-[#173B5E] hover:bg-[#0F263D] transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
                  >
                    {isLoading ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Sending Code...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Verification Code</span>
                        <ArrowRight className="w-4 h-4 text-[#D5A33A]" />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVerifyOtp} className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-xs font-bold text-[#173B5E]">
                        6-Digit Verification Code <span className="text-red-500">*</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setOtpSent(false);
                          setOtpCode('');
                          setInfoMessage(null);
                        }}
                        className="text-[11px] font-bold text-[#B88827] hover:underline cursor-pointer"
                      >
                        Change Email
                      </button>
                    </div>
                    <input
                      type="text"
                      required
                      inputMode="numeric"
                      maxLength={8}
                      placeholder="Enter code from email"
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                      className="w-full px-4 py-3 text-center tracking-widest text-base font-mono font-bold bg-white border border-[#E8E2D5] rounded-xl text-[#173B5E] focus:ring-2 focus:ring-[#D5A33A] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3.5 px-4 rounded-xl text-xs font-extrabold text-[#173B5E] bg-[#D5A33A] hover:bg-[#B88827] transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
                  >
                    {isLoading ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Verifying...</span>
                      </>
                    ) : (
                      <>
                        <span>Verify &amp; Sign In</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}

              {/* Divider */}
              <div className="relative py-1">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-[#E8E2D5]" />
                </div>
                <div className="relative flex justify-center text-[10px] uppercase tracking-widest">
                  <span className="bg-[#FFFDF8] px-3 text-[#7E90A0] font-bold">or continue with</span>
                </div>
              </div>

              {/* Google Sign-In */}
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={isGoogleLoading}
                className="w-full py-3 px-4 rounded-xl border border-[#E8E2D5] bg-white hover:bg-[#FBF7EE] hover:border-[#D5A33A] text-xs font-bold text-[#173B5E] transition-all flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-70"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                  />
                </svg>
                <span>{isGoogleLoading ? 'Redirecting to Google...' : 'Continue with Google'}</span>
              </button>
            </div>
          )}

          {/* TAB 2: Customer ID + Password (preserved for existing CRM-issued accounts) */}
          {activeTab === 'customerId' && (
            <div className="space-y-4">
              <form onSubmit={handleCustomerIdLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#173B5E] mb-1.5">
                    Customer ID <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    autoComplete="username"
                    placeholder="e.g. CUST-2026-000001"
                    value={customerId}
                    onChange={(e) => setCustomerId(e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-white border border-[#E8E2D5] rounded-xl text-[#173B5E] focus:ring-2 focus:ring-[#D5A33A] focus:outline-none uppercase placeholder:normal-case font-mono"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-bold text-[#173B5E]">
                      Password <span className="text-red-500">*</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setShowForgotPassword(!showForgotPassword);
                        setResetResult(null);
                      }}
                      className="text-[11px] font-bold text-[#B88827] hover:underline cursor-pointer"
                    >
                      Forgot Password?
                    </button>
                  </div>
                  <input
                    type="password"
                    required
                    autoComplete="current-password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-white border border-[#E8E2D5] rounded-xl text-[#173B5E] focus:ring-2 focus:ring-[#D5A33A] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 px-4 rounded-xl text-xs font-extrabold text-[#FFFDF8] bg-[#173B5E] hover:bg-[#0F263D] transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
                >
                  {isLoading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Authenticating with Portal...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In</span>
                      <ArrowRight className="w-4 h-4 text-[#D5A33A]" />
                    </>
                  )}
                </button>
              </form>

              {showForgotPassword && (
                <div className="p-4 rounded-2xl bg-[#FBF7EE] border border-[#E8E2D5] space-y-3">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#173B5E]">
                    <HelpCircle className="w-4 h-4 text-[#D5A33A]" />
                    <span>Password Recovery Assistance</span>
                  </div>
                  <p className="text-[11px] text-[#56697A] leading-relaxed">
                    Enter your Customer ID to check recovery status with the loan processing desk.
                  </p>

                  {resetResult && (
                    <div
                      className={`p-2.5 rounded-xl text-xs flex items-start gap-2 ${
                        resetResult.success
                          ? 'bg-[#E8F8F5] border border-[#2BAE9B]/40 text-[#173B5E]'
                          : 'bg-red-50 border border-red-200 text-red-800'
                      }`}
                    >
                      {resetResult.success ? (
                        <CheckCircle2 className="w-4 h-4 text-[#2BAE9B] flex-shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                      )}
                      <span>{resetResult.text}</span>
                    </div>
                  )}

                  <form onSubmit={handleForgotPassword} className="flex gap-2">
                    <input
                      type="text"
                      required
                      placeholder="Enter Customer ID"
                      value={resetCustomerId}
                      onChange={(e) => setResetCustomerId(e.target.value)}
                      className="flex-1 px-3 py-2 text-xs bg-white border border-[#E8E2D5] rounded-xl text-[#173B5E] focus:outline-none font-mono"
                    />
                    <button
                      type="submit"
                      disabled={isResetting}
                      className="px-3 py-2 rounded-xl text-xs font-bold text-white bg-[#173B5E] hover:bg-[#0F263D] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {isResetting ? 'Checking...' : 'Request Reset'}
                    </button>
                  </form>
                </div>
              )}
            </div>
          )}

          {/* Security & Linking Information */}
          <div className="p-4 rounded-2xl bg-[#FBF7EE] border border-[#E8E2D5] space-y-1.5 text-xs text-[#173B5E]">
            <div className="flex items-center gap-1.5 font-bold text-[#1E8274]">
              <Lock className="w-3.5 h-3.5" />
              <span>Secure Account Verification</span>
            </div>
            <p className="text-[11px] text-[#56697A] leading-relaxed">
              For your protection, existing loan files are linked only after verification by our advisory desk—never automatically from an unverified email or phone number.
            </p>
          </div>

          {/* New Application Link */}
          <div className="pt-2 text-center border-t border-[#E8E2D5] text-xs text-[#56697A]">
            Haven&apos;t registered your loan requirement yet?{' '}
            <button
              type="button"
              onClick={onOpenApplyModal}
              className="font-bold text-[#B88827] hover:underline cursor-pointer"
            >
              Submit New Application
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
