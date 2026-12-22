import React, { useState, useEffect } from 'react';
import {
  User,
  ShieldCheck,
  Phone,
  FileText,
  Upload,
  CheckCircle2,
  Clock,
  AlertCircle,
  LogOut,
  Send,
  Bell,
  RefreshCw,
  Info,
  Layers,
  MessageSquare,
  History,
  FileCheck,
  AlertTriangle,
  Download,
  Star,
  Quote,
  LifeBuoy,
  Check,
} from 'lucide-react';
import { authService } from '../services/auth';
import { supabaseService } from '../services/supabaseService';
import {
  CustomerDashboardData,
  LoanStage,
  DocumentRecord,
  LoanApplication,
  ReviewRecord,
} from '../types';
import { BRAND_CONFIG, TWELVE_STAGE_JOURNEY } from '../config';

interface CustomerDashboardPageProps {
  onNavigate: (path: string) => void;
  onOpenAIAdvisor: () => void;
  onOpenApplyModal: () => void;
}

type DashboardTab =
  | 'stages'
  | 'timeline'
  | 'documents'
  | 'messages'
  | 'notifications'
  | 'support'
  | 'reviews'
  | 'profile';

export const CustomerDashboardPage: React.FC<CustomerDashboardPageProps> = ({
  onNavigate,
  onOpenApplyModal,
}) => {
  const [dashboardData, setDashboardData] = useState<CustomerDashboardData | null>(null);
  const [applications, setApplications] = useState<LoanApplication[]>([]);
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isServiceNotConnected, setIsServiceNotConnected] = useState(false);
  const [activeTab, setActiveTab] = useState<DashboardTab>('stages');

  // Reviews State
  const [myReviews, setMyReviews] = useState<ReviewRecord[]>([]);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [reviewResult, setReviewResult] = useState<{ success?: boolean; message?: string; error?: string } | null>(null);

  // Document Upload & Signed Download State
  const [uploadDocType, setUploadDocType] = useState('Income Proof (Salary Slip / ITR)');
  const [uploadCategory, setUploadCategory] = useState<'KYC' | 'Income' | 'Property' | 'Business' | 'Financials' | 'Other'>('Income');
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState<{ success?: boolean; text: string } | null>(null);
  const [downloadingDocId, setDownloadingDocId] = useState<string | null>(null);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  // Chat State
  const [chatInput, setChatInput] = useState('');
  const [isSendingMsg, setIsSendingMsg] = useState(false);

  // Support Centre State
  const [supportTickets, setSupportTickets] = useState<any[]>([]);
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketCategory, setTicketCategory] = useState<'General' | 'Documents' | 'Status' | 'Linking' | 'Technical'>('General');
  const [ticketMessage, setTicketMessage] = useState('');
  const [isSubmittingTicket, setIsSubmittingTicket] = useState(false);
  const [ticketResult, setTicketResult] = useState<{ success?: boolean; text: string } | null>(null);

  const fetchCustomerReviews = async (custId?: string, custName?: string) => {
    const targetCustId = custId || dashboardData?.customer.customerId;
    const targetCustName = custName || dashboardData?.customer.fullName;
    if (targetCustId || targetCustName) {
      const reviews = await supabaseService.getCustomerReviews(targetCustId, targetCustName);
      setMyReviews(reviews);
    }
  };

  const fetchSupportTickets = async (custId?: string, appId?: string) => {
    const targetCustId = custId || dashboardData?.customer.customerId;
    const targetAppId = appId || dashboardData?.application.id;
    if (targetCustId || targetAppId) {
      const tickets = await supabaseService.getSupportTickets(targetCustId, targetAppId);
      setSupportTickets(tickets);
    }
  };

  const fetchDashboard = async (targetAppId?: string, isSilent = false) => {
    if (!isSilent) setIsLoading(true);
    else setIsRefreshing(true);

    setError(null);
    setIsServiceNotConnected(false);

    if (!authService.isAuthenticated()) {
      setIsLoading(false);
      setIsRefreshing(false);
      onNavigate('/login');
      return;
    }

    const res = await authService.getDashboardData(targetAppId || selectedAppId || undefined);
    setIsLoading(false);
    setIsRefreshing(false);

    if (res.isNotConnected) {
      setIsServiceNotConnected(true);
      setError(res.error || 'Customer authentication service is not connected yet.');
      return;
    }

    if (!res.success || !res.data) {
      if (res.error?.includes('session has expired') || res.error?.includes('Not authenticated')) {
        onNavigate('/login');
        return;
      }
      setError(res.error || 'Customer record could not be loaded.');
      return;
    }

    setDashboardData(res.data);
    if (res.applications) {
      setApplications(res.applications);
    }
    if (res.data.application?.id) {
      setSelectedAppId(res.data.application.id);
    }

    fetchCustomerReviews(res.data.customer.customerId, res.data.customer.fullName);
    fetchSupportTickets(res.data.customer.customerId, res.data.application.id);
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  // Realtime Supabase Sync Subscription
  useEffect(() => {
    if (!selectedAppId) return;

    const unsubscribeApp = supabaseService.subscribeToApplication(selectedAppId, () => {
      fetchDashboard(selectedAppId, true);
    });

    const unsubscribeReviews = supabaseService.subscribeToReviews(() => {
      fetchCustomerReviews();
    });

    return () => {
      unsubscribeApp();
      unsubscribeReviews();
    };
  }, [selectedAppId]);

  const handleSelectApplication = (appId: string) => {
    setSelectedAppId(appId);
    fetchDashboard(appId);
  };

  const handleLogout = async () => {
    await authService.logout();
    onNavigate('/login');
  };

  const handleMarkNotificationRead = async (notificationId: string) => {
    await supabaseService.markNotificationRead(notificationId);
    setDashboardData((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        notifications: prev.notifications.map((n) =>
          n.id === notificationId ? { ...n, read: true } : n
        ),
      };
    });
  };

  const handleSecureDownload = async (doc: DocumentRecord) => {
    setDownloadError(null);
    if (!doc.storagePath) {
      setDownloadError('Secure file path is not available yet for this record.');
      return;
    }

    setDownloadingDocId(doc.id);
    const res = await supabaseService.getSignedDocumentUrl(doc.storagePath, 300);
    setDownloadingDocId(null);

    if (!res.success || !res.signedUrl) {
      setDownloadError(res.error || 'Could not generate a secure download link.');
      return;
    }

    const link = document.createElement('a');
    link.href = res.signedUrl;
    link.download = doc.fileName || 'document';
    link.rel = 'noopener noreferrer';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleCustomerReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewText.trim() || !dashboardData) return;

    setIsSubmittingReview(true);
    setReviewResult(null);

    const res = await supabaseService.submitReview({
      customerName: dashboardData.customer.fullName,
      rating: reviewRating,
      reviewText: reviewText.trim(),
      loanType: dashboardData.customer.loanType || dashboardData.application.loanType,
      city: dashboardData.application.city || 'Pan-India',
      customerId: dashboardData.customer.customerId,
      applicationId: dashboardData.application.id || undefined,
    });

    setIsSubmittingReview(false);

    if (res.error) {
      setReviewResult({ error: res.error });
    } else {
      setReviewResult({
        success: true,
        message: 'Thank you for your feedback! It is pending verification by our team before appearing publicly.',
      });
      setReviewText('');
      fetchCustomerReviews();
    }
  };

  const handleDocUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadFile || !dashboardData || !dashboardData.application.id) return;

    const ext = (uploadFile.name.split('.').pop() || '').toLowerCase();
    if (!['pdf', 'jpg', 'jpeg', 'png'].includes(ext)) {
      setUploadMessage({ success: false, text: 'Only PDF, JPG, and PNG files are allowed.' });
      return;
    }
    if (uploadFile.size > 10 * 1024 * 1024) {
      setUploadMessage({ success: false, text: 'File size exceeds the 10 MB limit.' });
      return;
    }

    setIsUploading(true);
    setUploadMessage(null);

    const res = await authService.uploadDocument({
      applicationId: dashboardData.application.id,
      documentType: uploadDocType,
      fileName: uploadFile.name,
      category: uploadCategory,
      file: uploadFile,
    });

    setIsUploading(false);

    if (res.error) {
      setUploadMessage({ success: false, text: res.error });
    } else {
      setUploadMessage({
        success: true,
        text: `Document "${uploadFile.name}" uploaded securely to private storage.`,
      });
      setUploadFile(null);
      fetchDashboard(selectedAppId || undefined, true);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isSendingMsg || !dashboardData || !dashboardData.application.id) return;

    setIsSendingMsg(true);
    const msgText = chatInput.trim();
    setChatInput('');

    const res = await authService.sendMessage(msgText, dashboardData.application.id);
    setIsSendingMsg(false);

    if (!res.error) {
      fetchDashboard(selectedAppId || undefined, true);
    }
  };

  const handleSupportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject.trim() || !ticketMessage.trim() || !dashboardData) return;

    setIsSubmittingTicket(true);
    setTicketResult(null);

    const res = await supabaseService.submitSupportTicket({
      customerId: dashboardData.customer.customerId,
      applicationId: dashboardData.application.id || undefined,
      subject: ticketSubject.trim(),
      message: ticketMessage.trim(),
      category: ticketCategory,
    });

    setIsSubmittingTicket(false);

    if (!res.success) {
      setTicketResult({
        success: false,
        text: res.error || 'Could not submit support request. Please call +91 8010886625.',
      });
      return;
    }

    setTicketResult({
      success: true,
      text: 'Your support request has been logged. Our advisory desk will respond shortly.',
    });
    setTicketSubject('');
    setTicketMessage('');
    fetchSupportTickets(dashboardData.customer.customerId, dashboardData.application.id);
  };

  const formatINR = (val?: number) => {
    if (!val) return '₹0';
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  if (isLoading) {
    return (
      <div className="w-full min-h-[60vh] flex flex-col items-center justify-center bg-[#FBF7EE] p-8 space-y-4">
        <RefreshCw className="w-8 h-8 text-[#D5A33A] animate-spin" />
        <p className="text-sm font-bold text-[#173B5E]">Loading Your Customer Portal...</p>
        <p className="text-xs text-[#56697A]">Synchronizing your live loan status and secure documents.</p>
      </div>
    );
  }

  if (isServiceNotConnected || (!dashboardData && error)) {
    return (
      <div className="w-full bg-[#FBF7EE] py-16 px-4 lg:px-8">
        <div className="max-w-xl mx-auto bg-[#FFFDF8] rounded-3xl p-8 border border-[#E8E2D5] shadow-md text-center space-y-6">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#FBF7EE] border border-[#E8E2D5] flex items-center justify-center text-[#D5A33A]">
            <Info className="w-7 h-7" />
          </div>

          <div className="space-y-2">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#1E8274] bg-[#E8F8F5] px-2.5 py-1 rounded-md">
              Customer Portal
            </span>
            <h2 className="text-xl font-extrabold text-[#173B5E]">
              {isServiceNotConnected ? 'Portal Service Unavailable' : 'Unable to Access Customer Dashboard'}
            </h2>
            <p className="text-xs text-[#56697A] leading-relaxed">
              {error || 'Please sign in again or contact Capitabee Financial Services.'}
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/login')}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-bold text-[#173B5E] bg-[#FBF7EE] hover:bg-[#E8E2D5] transition-colors border border-[#E8E2D5] cursor-pointer"
            >
              Back to Login
            </button>
            <button
              type="button"
              onClick={onOpenApplyModal}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-extrabold text-[#FFFDF8] bg-[#173B5E] hover:bg-[#0F263D] transition-colors shadow-xs cursor-pointer"
            >
              Submit New Application
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!dashboardData) return null;

  const { customer, application, documents, messages, notifications, timeline } = dashboardData;
  const hasApplication = Boolean(application && application.id);
  const currentStageNum = hasApplication ? (application.currentStage || customer.currentStage || 1) : 0;

  // Merge 12 stages (ensuring stage 12 reads POD)
  const dbStages = application.stages || [];
  const mergedStages: LoanStage[] = TWELVE_STAGE_JOURNEY.map((baseStage) => {
    const fromDb = dbStages.find((s) => s.stageNumber === baseStage.stageNumber);
    if (fromDb) {
      return {
        ...fromDb,
        name: baseStage.stageNumber === 12 ? 'POD (Post-Disbursement Documentation)' : fromDb.name,
      };
    }
    let defaultStatus: LoanStage['status'] = 'Pending';
    if (hasApplication) {
      if (baseStage.stageNumber < currentStageNum) defaultStatus = 'Completed';
      else if (baseStage.stageNumber === currentStageNum) defaultStatus = 'In Progress';
    }
    return {
      stageNumber: baseStage.stageNumber,
      name: baseStage.name,
      description: baseStage.description,
      status: defaultStatus,
    };
  });

  // Compute Pending Actions
  const pendingDocs = (documents || []).filter((d) =>
    ['Requested', 'Pending Upload', 'Rejected', 'Re-upload Required'].includes(d.status)
  );
  const actionStages = mergedStages.filter((s) => s.status === 'Action Required');
  const unreadNotificationsCount = (notifications || []).filter((n) => !n.read).length;

  const tabs: { key: DashboardTab; label: string; icon: React.ElementType; count?: number }[] = [
    { key: 'stages', label: '12-Stage Tracker', icon: CheckCircle2 },
    { key: 'documents', label: 'Documents', icon: FileCheck, count: pendingDocs.length || undefined },
    { key: 'timeline', label: 'Timeline', icon: History, count: timeline?.length || undefined },
    { key: 'messages', label: 'Advisor Chat', icon: MessageSquare, count: messages?.length || undefined },
    { key: 'notifications', label: 'Notifications', icon: Bell, count: unreadNotificationsCount || undefined },
    { key: 'support', label: 'Support Centre', icon: LifeBuoy, count: supportTickets.length || undefined },
    { key: 'reviews', label: 'Feedback', icon: Star },
    { key: 'profile', label: 'Settings', icon: User },
  ];

  return (
    <div className="w-full bg-[#FBF7EE] py-8 sm:py-12 px-4 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Header Card */}
        <div className="bg-[#FFFDF8] rounded-3xl p-6 sm:p-8 border border-[#E8E2D5] shadow-xs flex flex-wrap items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold text-[#1E8274] uppercase tracking-wider bg-[#E8F8F5] px-2.5 py-0.5 rounded-md border border-[#2BAE9B]/20">
                Verified Session
              </span>
              <span className="text-[11px] font-bold text-[#173B5E] bg-[#FBF7EE] px-2.5 py-0.5 rounded-md border border-[#E8E2D5]">
                ID: <strong className="font-mono">{customer.customerId}</strong>
              </span>
              {isRefreshing && (
                <span className="text-[11px] font-bold text-[#B88827] flex items-center gap-1">
                  <RefreshCw className="w-3 h-3 animate-spin" />
                  <span>Syncing...</span>
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#173B5E]">
              Welcome, {customer.fullName}
            </h1>
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#56697A]">
              <span>
                Active File:{' '}
                <strong className="font-mono text-[#173B5E]">
                  {hasApplication ? application.id : 'No File Linked Yet'}
                </strong>
              </span>
              {hasApplication && (
                <>
                  <span>•</span>
                  <span>
                    Product: <strong className="text-[#173B5E]">{application.loanType}</strong>
                  </span>
                  <span>•</span>
                  <span>
                    Amount: <strong className="text-[#B88827]">{formatINR(application.requiredLoanAmount)}</strong>
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => fetchDashboard(selectedAppId || undefined, true)}
              title="Refresh Portal Data"
              className="p-2.5 rounded-xl text-[#173B5E] bg-[#FBF7EE] border border-[#E8E2D5] hover:border-[#D5A33A] transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            </button>
            <button
              type="button"
              onClick={onOpenApplyModal}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-[#FFFDF8] bg-[#173B5E] hover:bg-[#0F263D] transition-colors cursor-pointer"
            >
              New Application
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="px-3.5 py-2.5 rounded-xl text-xs font-bold text-red-700 bg-red-50 hover:bg-red-100 transition-colors flex items-center gap-1.5 border border-red-200 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log Out</span>
            </button>
          </div>
        </div>

        {/* Multi-Application Switcher */}
        {applications.length > 1 && (
          <div className="bg-[#FFFDF8] rounded-2xl p-3.5 border border-[#E8E2D5] flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-[#173B5E] flex items-center gap-1.5 mr-2">
              <Layers className="w-4 h-4 text-[#D5A33A]" />
              <span>My Applications:</span>
            </span>
            {applications.map((app) => (
              <button
                key={app.id}
                type="button"
                onClick={() => handleSelectApplication(app.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  app.id === selectedAppId
                    ? 'bg-[#173B5E] text-[#FFFDF8]'
                    : 'bg-[#FBF7EE] text-[#173B5E] border border-[#E8E2D5] hover:border-[#D5A33A]'
                }`}
              >
                <span className="font-mono">{app.id}</span> • {app.loanType}
              </button>
            ))}
          </div>
        )}

        {/* Pending Actions Banner */}
        {(pendingDocs.length > 0 || actionStages.length > 0) && (
          <div className="bg-[#FAF3DE] border border-[#D5A33A]/50 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-[#B88827] flex-shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <h3 className="text-sm font-extrabold text-[#173B5E]">Pending Actions Required</h3>
                <p className="text-xs text-[#56697A]">
                  {pendingDocs.length > 0
                    ? `${pendingDocs.length} document${pendingDocs.length > 1 ? 's' : ''} requested or needing re-upload.`
                    : ''}
                  {pendingDocs.length > 0 && actionStages.length > 0 ? ' ' : ''}
                  {actionStages.length > 0
                    ? `${actionStages.length} stage${actionStages.length > 1 ? 's' : ''} marked Action Required.`
                    : ''}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab(pendingDocs.length > 0 ? 'documents' : 'stages')}
              className="px-4 py-2 rounded-xl bg-[#173B5E] text-[#FFFDF8] text-xs font-bold hover:bg-[#0F263D] transition-colors whitespace-nowrap cursor-pointer"
            >
              Review Actions
            </button>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-[#E8E2D5] pb-3">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  active
                    ? 'bg-[#173B5E] text-[#FFFDF8] shadow-xs'
                    : 'bg-[#FFFDF8] text-[#173B5E] border border-[#E8E2D5] hover:border-[#D5A33A]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
                {tab.count !== undefined && tab.count > 0 && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-md font-extrabold ${
                      active ? 'bg-[#D5A33A] text-[#173B5E]' : 'bg-[#2BAE9B]/15 text-[#1E8274]'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* TAB: 12-Stage Tracker */}
        {activeTab === 'stages' && (
          <div className="bg-[#FFFDF8] rounded-3xl p-6 sm:p-8 border border-[#E8E2D5] shadow-xs space-y-6">
            {!hasApplication ? (
              <div className="text-center py-10 space-y-4">
                <FileText className="w-12 h-12 text-[#D5A33A] mx-auto" />
                <div className="space-y-1">
                  <h3 className="text-lg font-extrabold text-[#173B5E]">No Active Application Linked Yet</h3>
                  <p className="text-xs text-[#56697A] max-w-lg mx-auto leading-relaxed">
                    Your account is verified. If you already applied offline or earlier on our website, open the <strong>Support Centre</strong> tab and request manual lead linking with your Application ID. Never worry—we never auto-link loan records without verification.
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setTicketCategory('Linking');
                      setTicketSubject('Request to link my existing loan application');
                      setActiveTab('support');
                    }}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold text-[#173B5E] bg-[#FBF7EE] border border-[#D5A33A] hover:bg-[#FAF3DE] transition-colors cursor-pointer"
                  >
                    Request Lead Linking
                  </button>
                  <button
                    type="button"
                    onClick={onOpenApplyModal}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold text-[#FFFDF8] bg-[#173B5E] hover:bg-[#0F263D] transition-colors cursor-pointer"
                  >
                    Start New Application
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between border-b border-[#E8E2D5] pb-4 gap-3">
                  <div>
                    <h3 className="text-lg font-extrabold text-[#173B5E]">
                      12-Stage Loan Journey Tracker
                    </h3>
                    <p className="text-xs text-[#56697A] mt-0.5">
                      Current Milestone:{' '}
                      <strong className="text-[#B88827]">
                        Stage {currentStageNum}: {mergedStages[currentStageNum - 1]?.name || 'In Progress'}
                      </strong>
                    </p>
                  </div>
                  <span className="text-xs font-bold text-[#1E8274] bg-[#E8F8F5] px-3 py-1 rounded-lg border border-[#2BAE9B]/30">
                    Status: {application.status}
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] font-bold text-[#56697A]">
                    <span>Overall Progress</span>
                    <span className="text-[#173B5E]">{Math.min(100, Math.round((currentStageNum / 12) * 100))}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-[#E8E2D5] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#2BAE9B] transition-all duration-300"
                      style={{ width: `${Math.min(100, Math.round((currentStageNum / 12) * 100))}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
                  {mergedStages.map((stg) => {
                    const isCompleted = stg.status === 'Completed' || (!stg.status && stg.stageNumber < currentStageNum);
                    const isCurrent = stg.status === 'In Progress' || (!stg.status && stg.stageNumber === currentStageNum);
                    const isActionRequired = stg.status === 'Action Required';
                    const isRejected = stg.status === 'Rejected';

                    return (
                      <div
                        key={stg.stageNumber}
                        className={`p-4 rounded-2xl border flex flex-col justify-between space-y-2.5 ${
                          isActionRequired
                            ? 'bg-amber-50 border-amber-300'
                            : isRejected
                            ? 'bg-red-50 border-red-300'
                            : isCurrent
                            ? 'bg-[#FAF3DE] border-[#D5A33A]'
                            : isCompleted
                            ? 'bg-[#E8F8F5] border-[#2BAE9B]/40'
                            : 'bg-[#FBF7EE]/60 border-[#E8E2D5] opacity-75'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md ${
                              isActionRequired
                                ? 'bg-amber-600 text-white'
                                : isRejected
                                ? 'bg-red-600 text-white'
                                : isCompleted
                                ? 'bg-[#2BAE9B] text-white'
                                : isCurrent
                                ? 'bg-[#173B5E] text-[#D5A33A]'
                                : 'bg-[#E8E2D5] text-[#56697A]'
                            }`}
                          >
                            STAGE {stg.stageNumber.toString().padStart(2, '0')}
                          </span>
                          {isCompleted && <CheckCircle2 className="w-4 h-4 text-[#2BAE9B]" />}
                          {isCurrent && <Clock className="w-4 h-4 text-[#B88827]" />}
                          {isActionRequired && <AlertTriangle className="w-4 h-4 text-amber-600" />}
                          {isRejected && <AlertCircle className="w-4 h-4 text-red-600" />}
                        </div>

                        <div>
                          <h4 className="text-xs font-bold leading-tight text-[#173B5E]">{stg.name}</h4>
                          <p className="text-[11px] leading-snug line-clamp-2 mt-1 text-[#56697A]">
                            {stg.description}
                          </p>
                          {stg.remarks && (
                            <div className="mt-2 p-2 bg-white rounded-lg text-[10px] text-[#173B5E] border border-[#E8E2D5]">
                              <strong>Note:</strong> {stg.remarks}
                            </div>
                          )}
                          {stg.actionRequiredReason && (
                            <div className="mt-2 p-2 bg-amber-100 rounded-lg text-[10px] text-amber-900 border border-amber-200">
                              <strong>Action:</strong> {stg.actionRequiredReason}
                            </div>
                          )}
                        </div>

                        <div className="text-[10px] font-bold uppercase tracking-wider text-right">
                          <span
                            className={
                              isCompleted
                                ? 'text-[#1E8274]'
                                : isCurrent
                                ? 'text-[#B88827]'
                                : isActionRequired
                                ? 'text-amber-700'
                                : isRejected
                                ? 'text-red-700'
                                : 'text-[#7E90A0]'
                            }
                          >
                            {stg.status}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        )}

        {/* TAB: Documents (Private Storage + Signed Download URLs) */}
        {activeTab === 'documents' && (
          <div className="grid md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-5 bg-[#FFFDF8] rounded-3xl p-6 border border-[#E8E2D5] shadow-xs space-y-4">
              <div className="flex items-center gap-2 border-b border-[#E8E2D5] pb-3">
                <Upload className="w-5 h-5 text-[#D5A33A]" />
                <h3 className="text-base font-extrabold text-[#173B5E]">Upload Secure Document</h3>
              </div>

              <div className="p-3 rounded-xl bg-[#E8F8F5] border border-[#2BAE9B]/30 text-[11px] text-[#173B5E] flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[#2BAE9B] flex-shrink-0 mt-0.5" />
                <span>Files are stored in a private encrypted vault. Only PDF, JPG, and PNG up to 10 MB are accepted.</span>
              </div>

              {uploadMessage && (
                <div
                  className={`p-3 rounded-xl text-xs flex items-center gap-2 ${
                    uploadMessage.success
                      ? 'bg-[#E8F8F5] border border-[#2BAE9B]/40 text-[#173B5E]'
                      : 'bg-red-50 border border-red-200 text-red-800'
                  }`}
                >
                  {uploadMessage.success ? (
                    <CheckCircle2 className="w-4 h-4 text-[#2BAE9B] flex-shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                  )}
                  <span>{uploadMessage.text}</span>
                </div>
              )}

              <form onSubmit={handleDocUpload} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-[#173B5E] mb-1">Category</label>
                  <select
                    value={uploadCategory}
                    onChange={(e) => setUploadCategory(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8E2D5] rounded-xl text-[#173B5E] focus:outline-none"
                  >
                    <option value="KYC">KYC (PAN / Aadhaar)</option>
                    <option value="Income">Income (Salary Slips / Form 16 / ITR)</option>
                    <option value="Financials">Financials (Bank Statements / GST)</option>
                    <option value="Property">Property Chain / Title Deeds / OC</option>
                    <option value="Business">Business Registration / MOA / Deed</option>
                    <option value="Other">Other Documents</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#173B5E] mb-1">Document Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Last 6 Months Bank Statement"
                    value={uploadDocType}
                    onChange={(e) => setUploadDocType(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8E2D5] rounded-xl text-[#173B5E] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#173B5E] mb-1">
                    Select File (PDF, JPG, PNG — Max 10 MB)
                  </label>
                  <input
                    type="file"
                    required
                    accept=".pdf,.png,.jpg,.jpeg"
                    onChange={(e) => setUploadFile(e.target.files ? e.target.files[0] : null)}
                    className="w-full text-xs text-[#56697A] file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#173B5E] file:text-white hover:file:bg-[#0F263D] cursor-pointer"
                  />
                </div>

                <button
                  type="submit"
                  disabled={!uploadFile || isUploading || !hasApplication}
                  className="w-full py-3 px-4 rounded-xl text-xs font-extrabold text-[#173B5E] bg-[#D5A33A] hover:bg-[#B88827] disabled:bg-gray-200 disabled:text-gray-500 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Upload className="w-4 h-4" />
                  <span>{isUploading ? 'Uploading Securely...' : 'Upload Document'}</span>
                </button>
                {!hasApplication && (
                  <p className="text-[11px] text-[#7E90A0]">Link or submit a loan application to enable document uploads.</p>
                )}
              </form>
            </div>

            <div className="md:col-span-7 bg-[#FFFDF8] rounded-3xl p-6 border border-[#E8E2D5] shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-[#E8E2D5] pb-3">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#2BAE9B]" />
                  <h3 className="text-base font-extrabold text-[#173B5E]">Document Centre</h3>
                </div>
                <span className="text-xs font-bold text-[#56697A]">{documents.length} Files</span>
              </div>

              {downloadError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800">
                  {downloadError}
                </div>
              )}

              {documents.length > 0 ? (
                <div className="space-y-2.5 max-h-[28rem] overflow-y-auto">
                  {documents.map((doc) => (
                    <div
                      key={doc.id}
                      className="p-3.5 rounded-xl bg-[#FBF7EE] border border-[#E8E2D5] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-[#173B5E]">{doc.documentType}</span>
                          <span className="text-[10px] text-[#56697A] bg-white px-1.5 py-0.5 rounded border border-[#E8E2D5]">
                            {doc.category}
                          </span>
                        </div>
                        <span className="text-[11px] text-[#56697A] block">
                          {doc.fileName || 'Pending upload'} {doc.fileSize ? `(${doc.fileSize})` : ''}
                        </span>
                        {doc.rejectionReason && (
                          <div className="p-2 bg-red-50 border border-red-200 rounded-lg text-[11px] text-red-800 mt-1">
                            <strong>Reason:</strong> {doc.rejectionReason}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[10px] font-bold px-2.5 py-1 rounded-md border whitespace-nowrap ${
                            doc.status === 'Verified'
                              ? 'text-[#1E8274] bg-[#E8F8F5] border-[#2BAE9B]/30'
                              : doc.status === 'Uploaded' || doc.status === 'Under Review'
                              ? 'text-[#173B5E] bg-white border-[#E8E2D5]'
                              : doc.status === 'Rejected' || doc.status === 'Re-upload Required'
                              ? 'text-red-700 bg-red-50 border-red-200'
                              : 'text-[#B88827] bg-[#FAF3DE] border-[#D5A33A]/40'
                          }`}
                        >
                          {doc.status}
                        </span>

                        {doc.storagePath && (
                          <button
                            type="button"
                            onClick={() => handleSecureDownload(doc)}
                            disabled={downloadingDocId === doc.id}
                            title="Download via temporary signed link"
                            className="p-2 rounded-lg bg-white border border-[#E8E2D5] text-[#173B5E] hover:border-[#D5A33A] cursor-pointer disabled:opacity-50"
                          >
                            {downloadingDocId === doc.id ? (
                              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <Download className="w-3.5 h-3.5" />
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 text-xs text-[#56697A] space-y-1">
                  <p>No documents uploaded yet for this application.</p>
                  <p className="text-[11px] text-[#7E90A0]">Upload requested PDF, JPG, or PNG files using the form on the left.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB: Timeline */}
        {activeTab === 'timeline' && (
          <div className="bg-[#FFFDF8] rounded-3xl p-6 sm:p-8 border border-[#E8E2D5] shadow-xs space-y-5">
            <div className="border-b border-[#E8E2D5] pb-3">
              <h3 className="text-lg font-extrabold text-[#173B5E]">Application Status Timeline</h3>
              <p className="text-xs text-[#56697A]">Customer-facing milestone updates recorded by our loan desk.</p>
            </div>
            {timeline && timeline.length > 0 ? (
              <div className="space-y-3.5">
                {timeline.map((item, idx) => (
                  <div key={item.id || idx} className="flex items-start gap-3 p-4 rounded-2xl bg-[#FBF7EE] border border-[#E8E2D5]">
                    <div className="w-8 h-8 rounded-xl bg-[#173B5E] text-[#D5A33A] flex items-center justify-center font-bold text-xs flex-shrink-0">
                      {item.stage}
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-xs font-bold text-[#173B5E]">{item.stageName || `Stage ${item.stage}`}</h4>
                        <span className="text-[10px] text-[#7E90A0]">
                          {new Date(item.updatedAt).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                        </span>
                      </div>
                      <p className="text-xs text-[#56697A] leading-relaxed">{item.customerMessage}</p>
                      <div className="flex items-center gap-2 text-[10px] text-[#7E90A0]">
                        <span>Status: <strong className="text-[#1E8274]">{item.newStatus}</strong></span>
                        <span>•</span>
                        <span>Updated by: <strong>{item.updatedBy}</strong></span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 space-y-2">
                <Clock className="w-8 h-8 text-[#D5A33A] mx-auto" />
                <p className="text-xs font-bold text-[#173B5E]">No timeline entries yet</p>
                <p className="text-xs text-[#56697A]">Updates will appear here as your application moves through verification and review.</p>
              </div>
            )}
          </div>
        )}

        {/* TAB: Advisor Chat */}
        {activeTab === 'messages' && (
          <div className="bg-[#FFFDF8] rounded-3xl p-6 sm:p-8 border border-[#E8E2D5] shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between border-b border-[#E8E2D5] pb-3 gap-2">
              <div>
                <h3 className="text-base font-extrabold text-[#173B5E]">Direct Messaging with Your Loan Desk</h3>
                <p className="text-xs text-[#56697A]">Assigned Advisor: {customer.assignedLoanOfficer || 'Capitabee Advisory Desk'}</p>
              </div>
              {customer.associateName && (
                <span className="text-xs font-bold text-[#56697A]">
                  Associate: <strong className="text-[#173B5E]">{customer.associateName}</strong>
                </span>
              )}
            </div>

            <div className="space-y-2.5 max-h-72 overflow-y-auto p-4 bg-[#FBF7EE] rounded-2xl border border-[#E8E2D5]">
              {messages.length > 0 ? (
                messages.map((m) => (
                  <div
                    key={m.id}
                    className={`p-3 rounded-xl max-w-lg text-xs ${
                      m.sender === 'customer'
                        ? 'ml-auto bg-[#173B5E] text-[#FFFDF8]'
                        : 'mr-auto bg-white text-[#173B5E] border border-[#E8E2D5]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 text-[10px] opacity-75 mb-1">
                      <span className="font-bold">{m.senderName}</span>
                      <span>{new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                    <p className="leading-relaxed">{m.message}</p>
                  </div>
                ))
              ) : (
                <p className="text-xs text-center text-[#56697A] py-6">No messages yet. Start a conversation below.</p>
              )}
            </div>

            <form onSubmit={handleSendMessage} className="flex gap-2">
              <input
                type="text"
                placeholder="Type your question or update..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                disabled={!hasApplication}
                className="flex-1 px-3.5 py-2.5 text-xs bg-white border border-[#E8E2D5] rounded-xl text-[#173B5E] focus:ring-2 focus:ring-[#D5A33A] focus:outline-none disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isSendingMsg || !chatInput.trim() || !hasApplication}
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-[#173B5E] bg-[#D5A33A] hover:bg-[#B88827] disabled:bg-gray-200 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send</span>
              </button>
            </form>
          </div>
        )}

        {/* TAB: Notifications */}
        {activeTab === 'notifications' && (
          <div className="bg-[#FFFDF8] rounded-3xl p-6 sm:p-8 border border-[#E8E2D5] shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-[#E8E2D5] pb-3">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-[#D5A33A]" />
                <h3 className="text-base font-extrabold text-[#173B5E]">Notifications &amp; Alerts</h3>
              </div>
              <span className="text-xs text-[#56697A]">{unreadNotificationsCount} unread</span>
            </div>

            {notifications.length === 0 ? (
              <p className="text-xs text-[#56697A] py-8 text-center">You have no notifications at the moment.</p>
            ) : (
              <div className="space-y-2.5">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs ${
                      n.read ? 'bg-[#FBF7EE]/60 border-[#E8E2D5]' : 'bg-[#FAF3DE] border-[#D5A33A]/50'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-[#173B5E]">{n.title}</span>
                        <span className="text-[10px] text-[#7E90A0]">
                          {new Date(n.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                        </span>
                      </div>
                      <p className="text-[#56697A] leading-relaxed">{n.message}</p>
                    </div>
                    {!n.read && (
                      <button
                        type="button"
                        onClick={() => handleMarkNotificationRead(n.id)}
                        className="px-3 py-1.5 rounded-lg bg-white border border-[#E8E2D5] text-[11px] font-bold text-[#173B5E] hover:border-[#2BAE9B] flex items-center gap-1 self-start sm:self-center cursor-pointer"
                      >
                        <Check className="w-3 h-3 text-[#2BAE9B]" />
                        <span>Mark Read</span>
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB: Support Centre */}
        {activeTab === 'support' && (
          <div className="grid md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-5 bg-[#FFFDF8] rounded-3xl p-6 border border-[#E8E2D5] shadow-xs space-y-4">
              <div className="flex items-center gap-2 border-b border-[#E8E2D5] pb-3">
                <LifeBuoy className="w-5 h-5 text-[#D5A33A]" />
                <h3 className="text-base font-extrabold text-[#173B5E]">Raise Support Request</h3>
              </div>

              {ticketResult && (
                <div
                  className={`p-3 rounded-xl text-xs ${
                    ticketResult.success
                      ? 'bg-[#E8F8F5] border border-[#2BAE9B]/40 text-[#173B5E]'
                      : 'bg-red-50 border border-red-200 text-red-800'
                  }`}
                >
                  {ticketResult.text}
                </div>
              )}

              <form onSubmit={handleSupportSubmit} className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-[#173B5E] mb-1">Category</label>
                  <select
                    value={ticketCategory}
                    onChange={(e) => setTicketCategory(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8E2D5] rounded-xl text-[#173B5E] focus:outline-none"
                  >
                    <option value="General">General Query</option>
                    <option value="Status">Application Status</option>
                    <option value="Documents">Document Assistance</option>
                    <option value="Linking">Link Existing Lead / Application</option>
                    <option value="Technical">Portal Access Issue</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#173B5E] mb-1">Subject</label>
                  <input
                    type="text"
                    required
                    placeholder="Brief subject line"
                    value={ticketSubject}
                    onChange={(e) => setTicketSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8E2D5] rounded-xl text-[#173B5E] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#173B5E] mb-1">Message</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe your request (for lead linking, include your Application ID)..."
                    value={ticketMessage}
                    onChange={(e) => setTicketMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8E2D5] rounded-xl text-[#173B5E] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmittingTicket}
                  className="w-full py-3 rounded-xl text-xs font-extrabold text-[#FFFDF8] bg-[#173B5E] hover:bg-[#0F263D] transition-colors cursor-pointer disabled:opacity-60"
                >
                  {isSubmittingTicket ? 'Submitting...' : 'Submit Support Request'}
                </button>
              </form>
            </div>

            <div className="md:col-span-7 bg-[#FFFDF8] rounded-3xl p-6 border border-[#E8E2D5] shadow-xs space-y-4">
              <div className="border-b border-[#E8E2D5] pb-3 flex items-center justify-between">
                <h3 className="text-base font-extrabold text-[#173B5E]">My Support Requests</h3>
                <span className="text-xs text-[#56697A]">{supportTickets.length} records</span>
              </div>
              {supportTickets.length === 0 ? (
                <p className="text-xs text-[#56697A] py-8 text-center">No support requests submitted yet.</p>
              ) : (
                <div className="space-y-2.5">
                  {supportTickets.map((t) => (
                    <div key={t.id} className="p-4 rounded-xl bg-[#FBF7EE] border border-[#E8E2D5] text-xs space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-bold text-[#173B5E]">{t.subject}</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white border border-[#E8E2D5] text-[#1E8274]">
                          {t.status}
                        </span>
                      </div>
                      <p className="text-[#56697A] leading-relaxed">{t.message}</p>
                      {t.response && (
                        <div className="p-2.5 rounded-lg bg-[#E8F8F5] border border-[#2BAE9B]/30 text-[#173B5E]">
                          <strong>Desk Response:</strong> {t.response}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB: Reviews */}
        {activeTab === 'reviews' && (
          <div className="space-y-6">
            <div className="bg-[#FFFDF8] rounded-3xl p-6 sm:p-8 border border-[#E8E2D5] shadow-xs space-y-5">
              <div className="border-b border-[#E8E2D5] pb-3">
                <h3 className="text-lg font-extrabold text-[#173B5E]">Share Your Experience</h3>
                <p className="text-xs text-[#56697A]">Submitted reviews are moderated before publication on our website.</p>
              </div>
              {reviewResult && (
                <div
                  className={`p-3.5 rounded-xl text-xs ${
                    reviewResult.success
                      ? 'bg-[#E8F8F5] border border-[#2BAE9B]/40 text-[#173B5E]'
                      : 'bg-red-50 border border-red-200 text-red-800'
                  }`}
                >
                  {reviewResult.message || reviewResult.error}
                </div>
              )}
              <form onSubmit={handleCustomerReviewSubmit} className="space-y-4">
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setReviewRating(star)}
                      className="p-1 cursor-pointer"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= reviewRating ? 'text-[#D5A33A] fill-[#D5A33A]' : 'text-gray-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <textarea
                  rows={4}
                  required
                  placeholder="Share how our advisory desk assisted you..."
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8E2D5] rounded-xl text-[#173B5E] focus:ring-2 focus:ring-[#D5A33A] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isSubmittingReview || !reviewText.trim()}
                  className="px-6 py-2.5 rounded-xl text-xs font-bold text-[#173B5E] bg-[#D5A33A] hover:bg-[#B88827] transition-colors cursor-pointer disabled:opacity-60"
                >
                  {isSubmittingReview ? 'Submitting...' : 'Submit Feedback'}
                </button>
              </form>
            </div>

            {myReviews.length > 0 && (
              <div className="bg-[#FFFDF8] rounded-3xl p-6 border border-[#E8E2D5] space-y-3">
                <h4 className="text-sm font-extrabold text-[#173B5E]">My Submitted Reviews</h4>
                {myReviews.map((rev) => (
                  <div key={rev.id} className="p-4 rounded-xl bg-[#FBF7EE] border border-[#E8E2D5] text-xs space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-[#173B5E]">{rev.loanType}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white border border-[#E8E2D5] text-[#1E8274]">
                        {rev.status}
                      </span>
                    </div>
                    <p className="italic text-[#56697A] flex items-start gap-1.5">
                      <Quote className="w-3.5 h-3.5 text-[#D5A33A] flex-shrink-0 mt-0.5" />
                      <span>{rev.reviewText}</span>
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB: Settings / Profile */}
        {activeTab === 'profile' && (
          <div className="bg-[#FFFDF8] rounded-3xl p-6 sm:p-8 border border-[#E8E2D5] shadow-xs space-y-6">
            <div className="border-b border-[#E8E2D5] pb-3">
              <h3 className="text-lg font-extrabold text-[#173B5E]">Account Settings &amp; Profile</h3>
              <p className="text-xs text-[#56697A]">Registered customer identity and advisor assignment details.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-[#FBF7EE] border border-[#E8E2D5] space-y-1">
                <span className="text-[10px] text-[#7E90A0] uppercase font-bold">Customer ID</span>
                <p className="text-sm font-mono font-extrabold text-[#173B5E]">{customer.customerId}</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#FBF7EE] border border-[#E8E2D5] space-y-1">
                <span className="text-[10px] text-[#7E90A0] uppercase font-bold">Full Name</span>
                <p className="text-sm font-extrabold text-[#173B5E]">{customer.fullName}</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#FBF7EE] border border-[#E8E2D5] space-y-1">
                <span className="text-[10px] text-[#7E90A0] uppercase font-bold">Mobile Number</span>
                <p className="text-sm font-extrabold text-[#173B5E]">{customer.mobileNumber || 'Not Specified'}</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#FBF7EE] border border-[#E8E2D5] space-y-1">
                <span className="text-[10px] text-[#7E90A0] uppercase font-bold">Email</span>
                <p className="text-sm font-extrabold text-[#173B5E]">{customer.email || 'Not Specified'}</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#FBF7EE] border border-[#E8E2D5] space-y-1">
                <span className="text-[10px] text-[#7E90A0] uppercase font-bold">Assigned Associate</span>
                <p className="text-sm font-extrabold text-[#173B5E]">{customer.associateName || 'Direct Capitabee Desk'}</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#FBF7EE] border border-[#E8E2D5] space-y-1">
                <span className="text-[10px] text-[#7E90A0] uppercase font-bold">Assigned Advisor</span>
                <p className="text-sm font-extrabold text-[#173B5E]">{customer.assignedLoanOfficer || 'Capitabee Advisory Desk'}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E8E2D5] flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[#56697A]">
                Need to update contact details or unlink an account? Please contact our advisory desk directly.
              </p>
              <button
                type="button"
                onClick={handleLogout}
                className="px-4 py-2 rounded-xl text-xs font-bold text-red-700 bg-red-50 border border-red-200 hover:bg-red-100 cursor-pointer"
              >
                Sign Out of This Device
              </button>
            </div>
          </div>
        )}

        {/* Assigned Advisor Contact Strip */}
        <div className="bg-[#173B5E] text-[#FFFDF8] rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#D5A33A]">
              Assigned Advisory Desk
            </span>
            <h4 className="font-extrabold text-base">
              {customer.assignedLoanOfficer || 'CAPITABEE FINANCIAL SERVICES Desk'}
            </h4>
            <p className="text-xs text-[#FAF3DE]/80">
              Reach out for document verification updates, sanction terms, or general queries.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`tel:${BRAND_CONFIG.contact.phoneRaw}`}
              className="px-4 py-2.5 rounded-xl bg-[#D5A33A] text-[#173B5E] text-xs font-extrabold hover:bg-[#B88827] transition-colors flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{BRAND_CONFIG.contact.phone}</span>
            </a>
            <a
              href={BRAND_CONFIG.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-[#2BAE9B] text-white text-xs font-bold hover:bg-[#1E8274] transition-colors flex items-center gap-1.5"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
