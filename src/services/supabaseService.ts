import { supabase, supabaseConfig } from '../config/supabase';
import {
  LoanApplication,
  LoanStage,
  ApplicationTimelineItem,
  DocumentRecord,
  ChatMessage,
  AppNotification,
  CustomerUser,
  ReviewRecord,
  CallbackRequest,
  ContactMessage,
} from '../types';

export interface SupabaseCustomerSession {
  user: any;
  profile: any;
  customer?: any;
}

export const supabaseService = {
  isConfigured(): boolean {
    return Boolean(supabase && supabaseConfig.isConfigured);
  },

  /**
   * Send free Email OTP via Supabase Auth (no paid SMS/WhatsApp OTP).
   */
  async sendEmailOtp(email: string): Promise<{ success: boolean; error?: string }> {
    if (!supabase) {
      return { success: false, error: 'Authentication service is not initialized.' };
    }
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return { success: false, error: 'Please enter a valid email address.' };
    }
    try {
      const { error } = await supabase.auth.signInWithOtp({
        email: cleanEmail,
        options: {
          shouldCreateUser: true,
        },
      });
      if (error) return { success: false, error: error.message };
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Unable to send verification code.' };
    }
  },

  /**
   * Verify 6-digit Email OTP code via Supabase Auth.
   */
  async verifyEmailOtp(email: string, token: string): Promise<{
    success: boolean;
    user?: any;
    token?: string;
    customer?: CustomerUser;
    error?: string;
    needsLinking?: boolean;
  }> {
    if (!supabase) {
      return { success: false, error: 'Authentication service is not initialized.' };
    }
    const cleanEmail = email.trim().toLowerCase();
    const cleanToken = token.trim();
    if (!cleanEmail || cleanToken.length < 6) {
      return { success: false, error: 'Please enter the 6-digit verification code sent to your email.' };
    }
    try {
      const { data, error } = await supabase.auth.verifyOtp({
        email: cleanEmail,
        token: cleanToken,
        type: 'email',
      });
      if (error || !data?.user || !data?.session) {
        return { success: false, error: error?.message || 'Invalid or expired verification code.' };
      }
      return await this.buildCustomerUserFromSession(data.user, data.session.access_token, undefined, true);
    } catch (err: any) {
      return { success: false, error: err?.message || 'Unable to verify code.' };
    }
  },

  /**
   * Google Sign-In via Supabase Auth OAuth.
   */
  async signInWithGoogle(): Promise<{ success: boolean; error?: string }> {
    if (!supabase) {
      return { success: false, error: 'Authentication service is not initialized.' };
    }
    try {
      const redirectTo = `${window.location.origin}/login`;
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo,
        },
      });
      if (error) return { success: false, error: error.message };
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Unable to initiate Google Sign-In.' };
    }
  },

  /**
   * Customer Login via Customer ID & Password linked to Supabase Auth.
   * Enforces:
   * 1. Secure lookup of customer by customer_id
   * 2. customers.auth_user_id IS NOT NULL AND customers.portal_access_enabled = true
   * 3. Resolves linked Supabase Auth identity and authenticates
   * 4. Enforces applications.customer_id = customers.customer_id data isolation
   */
  async login(identifier: string, password: string): Promise<{
    success: boolean;
    user?: any;
    token?: string;
    customer?: CustomerUser;
    error?: string;
  }> {
    if (!supabase) {
      return { success: false, error: 'Capitabee database client is not initialized.' };
    }

    const cleanIdentifier = identifier.trim();
    const cleanPassword = password.trim();

    if (!cleanIdentifier || !cleanPassword) {
      return { success: false, error: 'Please enter both your Customer ID and Password.' };
    }

    try {
      // 1. Secure lookup in customers table by customer_id
      const { data: customerRecord, error: lookupErr } = await supabase
        .from('customers')
        .select('*')
        .ilike('customer_id', cleanIdentifier)
        .maybeSingle();

      if (lookupErr || !customerRecord) {
        return {
          success: false,
          error: 'Invalid Customer ID or Password. Credentials must be issued by an authorized Capitabee Loan Associate.',
        };
      }

      // 2. Customer Access Validation (Requirement 3)
      // Verify: customers.auth_user_id IS NOT NULL AND customers.portal_access_enabled = true
      if (!customerRecord.auth_user_id || customerRecord.portal_access_enabled !== true) {
        return {
          success: false,
          error: 'Customer Portal access is currently inactive. Please contact Capitabee Financial Services.',
        };
      }

      // 3. Resolve linked Supabase Auth identity candidates
      const candidateEmails: string[] = [];
      if (customerRecord.email && customerRecord.email.includes('@')) {
        candidateEmails.push(customerRecord.email.trim().toLowerCase());
      }
      candidateEmails.push(`${customerRecord.customer_id.toLowerCase()}@customer.capitabee.com`);
      candidateEmails.push(`${customerRecord.customer_id.toLowerCase()}@capitabee.com`);
      if (customerRecord.mobile_number) {
        const cleanMobile = customerRecord.mobile_number.replace(/[^0-9]/g, '');
        if (cleanMobile) {
          candidateEmails.push(`${cleanMobile}@customer.capitabee.com`);
        }
      }

      let authData: any = null;
      for (const email of candidateEmails) {
        const res = await supabase.auth.signInWithPassword({
          email,
          password: cleanPassword,
        });

        if (res.data?.session && res.data?.user) {
          // Enforce linked customer.auth_user_id identity match
          if (customerRecord.auth_user_id && res.data.user.id !== customerRecord.auth_user_id) {
            continue;
          }
          authData = res.data;
          break;
        }
      }

      if (!authData?.session || !authData?.user) {
        return {
          success: false,
          error: 'Invalid Customer ID or Password. Credentials must be issued by an authorized Capitabee Loan Associate.',
        };
      }

      return await this.buildCustomerUserFromSession(authData.user, authData.session?.access_token, customerRecord.customer_id);
    } catch (err: any) {
      return {
        success: false,
        error: err?.message || 'Unable to connect to Capitabee authentication service.',
      };
    }
  },

  /**
   * Build CustomerUser object from Supabase Auth user & public.customers / public.applications
   */
  async buildCustomerUserFromSession(
    user: any,
    token?: string,
    requestedCustomerId?: string,
    allowUnlinkedVerifiedUser: boolean = false
  ): Promise<{
    success: boolean;
    user?: any;
    token?: string;
    customer?: CustomerUser;
    error?: string;
    needsLinking?: boolean;
  }> {
    if (!supabase) {
      return { success: false, error: 'Supabase client is not initialized.' };
    }

    try {
      // 1. Query the customers table using auth_user_id ONLY (never auto-link by typed email/phone)
      let { data: customerRecord } = await supabase
        .from('customers')
        .select('*')
        .eq('auth_user_id', user.id)
        .maybeSingle();

      // If requestedCustomerId provided (Customer ID + Password login), strictly verify auth_user_id matches
      if (!customerRecord && requestedCustomerId) {
        const { data: byId } = await supabase
          .from('customers')
          .select('*')
          .ilike('customer_id', requestedCustomerId)
          .maybeSingle();
        if (byId && byId.auth_user_id === user.id) {
          customerRecord = byId;
        }
      }

      // If a customer record exists for this auth user but portal access is explicitly disabled -> block
      if (customerRecord && (!customerRecord.auth_user_id || customerRecord.portal_access_enabled !== true)) {
        await supabase.auth.signOut();
        return {
          success: false,
          error: 'Customer Portal access is currently inactive. Please contact Capitabee Financial Services.',
        };
      }

      // If no customer record linked yet:
      if (!customerRecord) {
        if (!allowUnlinkedVerifiedUser) {
          await supabase.auth.signOut();
          return {
            success: false,
            error: 'Customer Portal access is currently inactive. Please contact Capitabee Financial Services.',
          };
        }

        const verifiedCustomer: CustomerUser = {
          customerId: `VERIFIED-${user.id.slice(0, 8).toUpperCase()}`,
          fullName: user.user_metadata?.full_name || user.user_metadata?.name || user.email?.split('@')[0] || 'Customer',
          mobileNumber: user.user_metadata?.mobile_number || '',
          email: user.email || '',
          applicationId: '',
          loanType: 'Loan Assistance',
          requestedAmount: 0,
          assignedLoanOfficer: 'Capitabee Advisory Desk',
          currentStage: 1,
          applicationStatus: 'Received',
          createdAt: user.created_at || new Date().toISOString(),
        };

        return {
          success: true,
          user,
          token: token || 'supabase-authenticated',
          customer: verifiedCustomer,
          needsLinking: true,
        };
      }

      // Update portal_last_login_at
      try {
        await supabase
          .from('customers')
          .update({ portal_last_login_at: new Date().toISOString() })
          .eq('id', customerRecord.id);
      } catch {
        // non-blocking
      }

      // Query customer applications using the required database relationship:
      // applications.customer_id = customers.customer_id
      // (Never join on customers.id UUID)
      const { data: appRows } = await supabase
        .from('applications')
        .select('*')
        .eq('customer_id', customerRecord.customer_id)
        .order('created_at', { ascending: false });

      const apps = appRows || [];
      const primaryApp = apps.length > 0 ? apps[0] : null;

      const customerObj: CustomerUser = {
        customerId: customerRecord?.customer_id || primaryApp?.customer_id || `CUST-${user.id.slice(0, 8).toUpperCase()}`,
        fullName: customerRecord?.full_name || primaryApp?.full_name || user.user_metadata?.full_name || 'Valued Customer',
        mobileNumber: customerRecord?.mobile_number || primaryApp?.mobile_number || user.user_metadata?.mobile_number || '',
        email: customerRecord?.email || primaryApp?.email || user.email || '',
        applicationId: primaryApp?.id || '',
        loanType: primaryApp?.loan_type || 'Loan Assistance',
        requestedAmount: primaryApp ? Number(primaryApp.required_loan_amount) : 0,
        associateName: primaryApp?.associate_name || undefined,
        associateId: primaryApp?.associate_id || undefined,
        assignedEmployeeId: primaryApp?.assigned_employee_id || undefined,
        assignedEmployeeName: primaryApp?.assigned_employee_name || undefined,
        assignedAt: primaryApp?.assigned_at || undefined,
        assignedLoanOfficer: primaryApp?.assigned_officer || 'Capitabee Loan Processing Desk',
        currentStage: primaryApp?.current_stage || 1,
        applicationStatus: (primaryApp?.status as any) || 'Received',
        createdAt: customerRecord?.created_at || primaryApp?.created_at || user.created_at || new Date().toISOString(),
      };

      return {
        success: true,
        user,
        token: token || 'supabase-authenticated',
        customer: customerObj,
      };
    } catch (err: any) {
      return {
        success: false,
        error: err?.message || 'Database error occurred while fetching customer session.',
      };
    }
  },

  /**
   * Get current Supabase session
   */
  async getSession(): Promise<any> {
    if (!supabase) return null;
    const { data } = await supabase.auth.getSession();
    return data.session;
  },

  /**
   * Logout from Supabase
   */
  async logout(): Promise<void> {
    if (supabase) {
      try {
        await supabase.auth.signOut();
      } catch (err) {
        console.error('Supabase sign out error:', err);
      }
    }
  },

  /**
   * Fetch all applications for current authenticated customer (supports multi-application)
   */
  async getCustomerApplications(userId: string, customerId?: string): Promise<LoanApplication[]> {
    if (!supabase) return [];

    try {
      let query = supabase
        .from('applications')
        .select('*')
        .order('created_at', { ascending: false });

      if (customerId) {
        query = query.eq('customer_id', customerId);
      } else if (userId) {
        query = query.eq('user_id', userId);
      }

      const { data, error } = await query;
      if (error || !data) {
        console.error('Error fetching customer applications:', error);
        return [];
      }

      return data.map((row: any) => ({
        id: row.id,
        customerId: row.customer_id || undefined,
        fullName: row.full_name,
        mobileNumber: row.mobile_number,
        email: row.email || undefined,
        loanType: row.loan_type,
        requiredLoanAmount: Number(row.required_loan_amount),
        employmentType: row.employment_type as any,
        city: row.city,
        state: row.state,
        preferredContactMethod: row.preferred_contact_method as any,
        associateId: row.associate_id || undefined,
        associateName: row.associate_name || undefined,
        assignedEmployeeId: row.assigned_employee_id || undefined,
        assignedEmployeeName: row.assigned_employee_name || undefined,
        assignedAt: row.assigned_at || undefined,
        assignedBy: row.assigned_by || undefined,
        assignedOfficer: row.assigned_officer || 'Capitabee Loan Processing Desk',
        status: row.status as any,
        currentStage: row.current_stage || 1,
        createdAt: row.created_at,
        updatedAt: row.updated_at,
        notes: row.notes || undefined,
        stages: [],
      }));
    } catch (err) {
      console.error('Exception fetching applications:', err);
      return [];
    }
  },

  /**
   * Fetch 12 Application Stages for a specific application from public.application_stages
   */
  async getApplicationStages(applicationId: string): Promise<LoanStage[]> {
    if (!supabase) return [];

    try {
      const { data, error } = await supabase
        .from('application_stages')
        .select('*')
        .eq('application_id', applicationId)
        .order('stage_number', { ascending: true });

      if (error || !data) {
        console.error('Error fetching application stages:', error);
        return [];
      }

      return data.map((row: any) => ({
        stageNumber: row.stage_number,
        name: row.name,
        description: row.description || '',
        status: row.status as any,
        remarks: row.remarks || undefined,
        actionRequiredReason: row.action_required_reason || undefined,
        updatedAt: row.updated_at,
      }));
    } catch (err) {
      console.error('Exception fetching stages:', err);
      return [];
    }
  },

  /**
   * Fetch customer-facing application timeline items from public.application_timeline
   */
  async getApplicationTimeline(applicationId: string): Promise<ApplicationTimelineItem[]> {
    if (!supabase) return [];

    try {
      const { data, error } = await supabase
        .from('application_timeline')
        .select('id, application_id, stage, stage_name, previous_status, new_status, customer_message, updated_by, created_at')
        .eq('application_id', applicationId)
        .order('created_at', { ascending: false });

      if (error || !data) {
        return [];
      }

      return data.map((row: any) => ({
        id: row.id,
        applicationId: row.application_id,
        stage: row.stage,
        stageName: row.stage_name || undefined,
        previousStatus: row.previous_status || undefined,
        newStatus: row.new_status,
        customerMessage: row.customer_message,
        updatedBy: row.updated_by,
        updatedAt: row.created_at,
      }));
    } catch (err) {
      return [];
    }
  },

  /**
   * Fetch documents for an application from public.documents
   */
  async getDocuments(applicationId: string): Promise<DocumentRecord[]> {
    if (!supabase) return [];

    try {
      const { data, error } = await supabase
        .from('documents')
        .select('*')
        .eq('application_id', applicationId)
        .order('created_at', { ascending: false });

      if (error || !data) {
        return [];
      }

      return data.map((row: any) => ({
        id: row.id,
        applicationId: row.application_id,
        documentType: row.document_type,
        category: (row.category as any) || 'Other',
        fileName: row.file_name,
        fileSize: row.file_size || undefined,
        fileUrl: row.file_url || undefined,
        storagePath: row.storage_path || undefined,
        status: (row.status as any) || 'Pending Upload',
        uploadedAt: row.uploaded_at || undefined,
        requestedAt: row.requested_at || undefined,
        verifiedAt: row.verified_at || undefined,
        rejectionReason: row.rejection_reason || undefined,
        isRequested: Boolean(row.is_requested),
        instructions: row.instructions || undefined,
      }));
    } catch (err) {
      return [];
    }
  },

  /**
   * Generate a short-lived signed download URL for a private loan document.
   */
  async getSignedDocumentUrl(storagePath: string, expiresInSeconds: number = 300): Promise<{
    success: boolean;
    signedUrl?: string;
    error?: string;
  }> {
    if (!supabase) {
      return { success: false, error: 'Supabase is not initialized.' };
    }
    if (!storagePath) {
      return { success: false, error: 'Document path is missing.' };
    }
    try {
      const { data, error } = await supabase.storage
        .from('loan-documents')
        .createSignedUrl(storagePath, expiresInSeconds);
      if (error || !data?.signedUrl) {
        return { success: false, error: error?.message || 'Unable to generate secure download link.' };
      }
      return { success: true, signedUrl: data.signedUrl };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Unable to generate secure download link.' };
    }
  },

  /**
   * Upload Document: Validates PDF/JPG/PNG (max 10 MB), stores in private 'loan-documents' bucket,
   * and returns a short-lived signed URL instead of exposing a public URL.
   */
  async uploadDocument(payload: {
    applicationId: string;
    customerId?: string;
    documentType: string;
    category?: 'KYC' | 'Income' | 'Property' | 'Business' | 'Financials' | 'Other';
    file: File;
  }): Promise<{ success: boolean; document?: DocumentRecord; error?: string }> {
    if (!supabase) {
      return { success: false, error: 'Supabase is not initialized.' };
    }

    const ALLOWED_TYPES = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
    const ALLOWED_EXT = ['pdf', 'jpg', 'jpeg', 'png'];
    const ext = (payload.file.name.split('.').pop() || '').toLowerCase();
    const maxBytes = 10 * 1024 * 1024; // 10 MB

    if (!ALLOWED_EXT.includes(ext) || (payload.file.type && !ALLOWED_TYPES.includes(payload.file.type))) {
      return { success: false, error: 'Only PDF, JPG, and PNG files are allowed.' };
    }
    if (payload.file.size > maxBytes) {
      return { success: false, error: 'File size exceeds the 10 MB limit.' };
    }

    try {
      const safeFileName = payload.file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
      const storagePath = `${payload.applicationId}/${Date.now()}_${safeFileName}`;
      let signedDownloadUrl: string | undefined = undefined;

      // Upload to PRIVATE Supabase Storage bucket 'loan-documents'
      const { data: uploadData, error: uploadErr } = await supabase.storage
        .from('loan-documents')
        .upload(storagePath, payload.file, {
          upsert: false,
          contentType: payload.file.type || (ext === 'pdf' ? 'application/pdf' : `image/${ext === 'jpg' ? 'jpeg' : ext}`),
        });

      if (uploadErr) {
        return { success: false, error: uploadErr.message || 'Secure file upload failed.' };
      }

      if (uploadData) {
        const { data: signedData } = await supabase.storage
          .from('loan-documents')
          .createSignedUrl(storagePath, 300);
        signedDownloadUrl = signedData?.signedUrl;
      }

      const docId = `doc-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
      const docRecord = {
        id: docId,
        application_id: payload.applicationId,
        customer_id: payload.customerId || null,
        document_type: payload.documentType,
        category: payload.category || 'Income',
        file_name: payload.file.name,
        file_size: `${(payload.file.size / (1024 * 1024)).toFixed(2)} MB`,
        file_url: null, // Never store public URL for private documents
        storage_path: storagePath,
        status: 'Uploaded',
        uploaded_at: new Date().toISOString(),
        is_requested: false,
      };

      const { data, error } = await supabase
        .from('documents')
        .insert(docRecord)
        .select()
        .maybeSingle();

      if (error) {
        return { success: false, error: error.message };
      }

      return {
        success: true,
        document: {
          id: data?.id || docId,
          applicationId: payload.applicationId,
          documentType: payload.documentType,
          category: (payload.category as any) || 'Income',
          fileName: payload.file.name,
          fileSize: `${(payload.file.size / (1024 * 1024)).toFixed(2)} MB`,
          fileUrl: signedDownloadUrl,
          status: 'Uploaded',
          uploadedAt: new Date().toISOString(),
          isRequested: false,
        },
      };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Failed to upload document.' };
    }
  },

  /**
   * Fetch support tickets for the authenticated customer.
   */
  async getSupportTickets(customerId?: string, applicationId?: string): Promise<any[]> {
    if (!supabase) return [];
    try {
      let query = supabase
        .from('support_tickets')
        .select('*')
        .order('created_at', { ascending: false });

      if (customerId) {
        query = query.eq('customer_id', customerId);
      } else if (applicationId) {
        query = query.eq('application_id', applicationId);
      } else {
        return [];
      }

      const { data, error } = await query;
      if (error || !data) return [];
      return data;
    } catch {
      return [];
    }
  },

  /**
   * Submit a support ticket for the authenticated customer.
   */
  async submitSupportTicket(payload: {
    customerId: string;
    applicationId?: string;
    subject: string;
    message: string;
    category?: 'General' | 'Documents' | 'Status' | 'Linking' | 'Technical';
  }): Promise<{ success: boolean; ticket?: any; error?: string }> {
    if (!supabase) {
      return { success: false, error: 'Support service is not initialized.' };
    }
    try {
      const { data: sessionData } = await supabase.auth.getSession();
      const userId = sessionData?.session?.user?.id || null;
      const ticket = {
        id: `TKT-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
        customer_id: payload.customerId,
        application_id: payload.applicationId || null,
        auth_user_id: userId,
        subject: payload.subject.trim(),
        message: payload.message.trim(),
        category: payload.category || 'General',
        status: 'Open',
      };
      const { data, error } = await supabase
        .from('support_tickets')
        .insert(ticket)
        .select()
        .maybeSingle();

      if (error) {
        return { success: false, error: error.message };
      }
      return { success: true, ticket: data || ticket };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Failed to submit support request.' };
    }
  },

  /**
   * Fetch chat messages from public.messages
   */
  async getMessages(applicationId: string): Promise<ChatMessage[]> {
    if (!supabase) return [];

    try {
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .eq('application_id', applicationId)
        .order('created_at', { ascending: true });

      if (error || !data) {
        return [];
      }

      return data.map((row: any) => ({
        id: row.id,
        applicationId: row.application_id,
        sender: row.sender as any,
        senderName: row.sender_name,
        message: row.message,
        read: Boolean(row.read),
        timestamp: row.created_at,
      }));
    } catch (err) {
      return [];
    }
  },

  /**
   * Send chat message into public.messages
   */
  async sendMessage(payload: {
    applicationId: string;
    message: string;
    senderName: string;
    senderUserId?: string;
  }): Promise<{ success: boolean; message?: ChatMessage; error?: string }> {
    if (!supabase) {
      return { success: false, error: 'Supabase client is not initialized.' };
    }

    try {
      const msgId = `msg-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
      const newMsg = {
        id: msgId,
        application_id: payload.applicationId,
        sender: 'customer',
        sender_name: payload.senderName,
        sender_user_id: payload.senderUserId || null,
        message: payload.message.trim(),
        created_at: new Date().toISOString(),
      };

      const { data, error } = await supabase
        .from('messages')
        .insert(newMsg)
        .select()
        .maybeSingle();

      if (error) {
        return { success: false, error: error.message };
      }

      return {
        success: true,
        message: {
          id: data?.id || msgId,
          applicationId: payload.applicationId,
          sender: 'customer',
          senderName: payload.senderName,
          message: payload.message.trim(),
          timestamp: new Date().toISOString(),
        },
      };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Failed to send message.' };
    }
  },

  /**
   * Fetch notifications from public.notifications
   */
  async getNotifications(applicationId: string, userId?: string): Promise<AppNotification[]> {
    if (!supabase) return [];

    try {
      let query = supabase
        .from('notifications')
        .select('*')
        .order('created_at', { ascending: false });

      if (userId) {
        query = query.or(`application_id.eq.${applicationId},user_id.eq.${userId}`);
      } else {
        query = query.eq('application_id', applicationId);
      }

      const { data, error } = await query;
      if (error || !data) {
        return [];
      }

      return data.map((row: any) => ({
        id: row.id,
        customerId: row.customer_id || undefined,
        applicationId: row.application_id,
        title: row.title,
        message: row.message,
        createdAt: row.created_at,
        read: Boolean(row.read),
        type: (row.type as any) || 'info',
      }));
    } catch (err) {
      return [];
    }
  },

  /**
   * Mark notification as read
   */
  async markNotificationRead(notificationId: string): Promise<void> {
    if (!supabase) return;
    try {
      await supabase
        .from('notifications')
        .update({ read: true })
        .eq('id', notificationId);
    } catch (err) {
      console.error('Error marking notification read:', err);
    }
  },

  /**
   * Setup Realtime Channel for Live Updates (stages, documents, messages, timeline, notifications)
   */
  subscribeToApplication(
    applicationId: string,
    onUpdate: (eventType: string, payload: any) => void
  ): () => void {
    if (!supabase) return () => {};

    try {
      const channel = supabase
        .channel(`app-portal-${applicationId}`)
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'application_stages',
            filter: `application_id=eq.${applicationId}`,
          },
          (payload) => onUpdate('STAGES_UPDATED', payload)
        )
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'applications',
            filter: `id=eq.${applicationId}`,
          },
          (payload) => onUpdate('APPLICATION_UPDATED', payload)
        )
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'documents',
            filter: `application_id=eq.${applicationId}`,
          },
          (payload) => onUpdate('DOCUMENTS_UPDATED', payload)
        )
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'messages',
            filter: `application_id=eq.${applicationId}`,
          },
          (payload) => onUpdate('MESSAGES_UPDATED', payload)
        )
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'application_timeline',
            filter: `application_id=eq.${applicationId}`,
          },
          (payload) => onUpdate('TIMELINE_UPDATED', payload)
        )
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'notifications',
            filter: `application_id=eq.${applicationId}`,
          },
          (payload) => onUpdate('NOTIFICATIONS_UPDATED', payload)
        )
        .subscribe();

      return () => {
        supabase?.removeChannel(channel);
      };
    } catch (err) {
      console.warn('Realtime subscription error:', err);
      return () => {};
    }
  },

  /**
   * Fetch approved reviews from public.reviews
   */
  async getApprovedReviews(): Promise<ReviewRecord[]> {
    if (!supabase) return [];

    try {
      const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .eq('status', 'Approved')
        .order('created_at', { ascending: false });

      if (error || !data) {
        return [];
      }

      return data.map((r: any) => ({
        id: r.id,
        customerId: r.customer_id || undefined,
        applicationId: r.application_id || undefined,
        customerName: r.customer_name,
        rating: Number(r.rating),
        reviewText: r.review_text,
        loanType: r.loan_type,
        city: r.city || undefined,
        status: r.status as any,
        createdAt: r.created_at,
        photoUrl: r.photo_url || undefined,
      }));
    } catch (err) {
      return [];
    }
  },

  /**
   * Fetch reviews submitted by a specific customer for the Customer Portal
   */
  async getCustomerReviews(customerId?: string, customerName?: string): Promise<ReviewRecord[]> {
    if (!supabase) return [];

    try {
      let query = supabase
        .from('reviews')
        .select('*')
        .order('created_at', { ascending: false });

      if (customerId) {
        query = query.eq('customer_id', customerId);
      } else if (customerName) {
        query = query.eq('customer_name', customerName);
      } else {
        return [];
      }

      const { data, error } = await query;
      if (error || !data) {
        return [];
      }

      return data.map((r: any) => ({
        id: r.id,
        customerId: r.customer_id || undefined,
        applicationId: r.application_id || undefined,
        customerName: r.customer_name,
        rating: Number(r.rating),
        reviewText: r.review_text,
        loanType: r.loan_type,
        city: r.city || undefined,
        status: r.status as any,
        createdAt: r.created_at,
        photoUrl: r.photo_url || undefined,
      }));
    } catch (err) {
      return [];
    }
  },

  /**
   * Subscribe to live review updates (when CRM approves, adds, or changes reviews)
   */
  subscribeToReviews(onUpdate: (payload: any) => void): () => void {
    if (!supabase) return () => {};

    try {
      const channel = supabase
        .channel('public-reviews-channel')
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'reviews',
          },
          (payload) => {
            onUpdate(payload);
          }
        )
        .subscribe();

      return () => {
        supabase?.removeChannel(channel);
      };
    } catch (err) {
      console.warn('Reviews realtime subscription error:', err);
      return () => {};
    }
  },

  /**
   * Submit Review to public.reviews (with status 'Pending')
   */
  async submitReview(payload: {
    customerName: string;
    rating: number;
    reviewText: string;
    loanType: string;
    city?: string;
    photoUrl?: string;
    customerId?: string;
    applicationId?: string;
  }): Promise<{ success: boolean; error?: string; message?: string; review?: ReviewRecord }> {
    if (!supabase) {
      return { success: false, error: 'Supabase client is not initialized.' };
    }

    try {
      const revId = `rev-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const newReview = {
        id: revId,
        customer_id: payload.customerId || null,
        application_id: payload.applicationId || null,
        customer_name: payload.customerName.trim(),
        rating: payload.rating,
        review_text: payload.reviewText.trim(),
        loan_type: payload.loanType.trim(),
        city: payload.city?.trim() || null,
        photo_url: payload.photoUrl?.trim() || null,
        status: 'Pending',
      };

      const { data, error } = await supabase
        .from('reviews')
        .insert(newReview)
        .select()
        .maybeSingle();

      if (error) {
        return { success: false, error: error.message };
      }

      return {
        success: true,
        message: 'Thank you for your feedback! Your review has been submitted and will appear publicly once verified by our team.',
        review: {
          id: data?.id || revId,
          customerId: payload.customerId,
          applicationId: payload.applicationId,
          customerName: payload.customerName,
          rating: payload.rating,
          reviewText: payload.reviewText,
          loanType: payload.loanType,
          city: payload.city,
          status: 'Pending',
          createdAt: new Date().toISOString(),
        },
      };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Failed to submit review.' };
    }
  },

  /**
   * Submit Contact Form to public.contact_messages
   */
  async submitContact(payload: {
    fullName: string;
    email: string;
    phone: string;
    subject?: string;
    message: string;
  }): Promise<{ success: boolean; error?: string; message?: string }> {
    if (!supabase) {
      return { success: false, error: 'Supabase client is not initialized.' };
    }

    try {
      const contactId = `contact-${Date.now()}`;
      const { error } = await supabase.from('contact_messages').insert({
        id: contactId,
        full_name: payload.fullName.trim(),
        email: payload.email.trim(),
        phone: payload.phone.trim(),
        subject: payload.subject?.trim() || 'General Inquiry',
        message: payload.message.trim(),
        status: 'New',
      });

      if (error) {
        return { success: false, error: error.message };
      }

      return {
        success: true,
        message: 'Thank you for reaching out to CAPITABEE FINANCIAL SERVICES. Our team will contact you shortly.',
      };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Failed to submit contact message.' };
    }
  },

  /**
   * Submit Callback Request to public.callback_requests
   */
  async submitCallback(payload: {
    fullName: string;
    mobileNumber: string;
    email?: string;
    loanType: string;
    amount?: string;
    city?: string;
    state?: string;
    associateName?: string;
    message?: string;
  }): Promise<{ success: boolean; error?: string; message?: string }> {
    if (!supabase) {
      return { success: false, error: 'Supabase client is not initialized.' };
    }

    try {
      const cbId = `cb-${Date.now()}`;
      const { error } = await supabase.from('callback_requests').insert({
        id: cbId,
        full_name: payload.fullName.trim(),
        mobile_number: payload.mobileNumber.trim(),
        email: payload.email?.trim() || null,
        loan_type: payload.loanType.trim(),
        amount: payload.amount?.trim() || null,
        city: payload.city?.trim() || null,
        state: payload.state?.trim() || null,
        associate_name: payload.associateName?.trim() || null,
        message: payload.message?.trim() || null,
        status: 'New',
      });

      if (error) {
        return { success: false, error: error.message };
      }

      return {
        success: true,
        message: 'Callback request registered. A Capitabee loan officer will call you back shortly.',
      };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Failed to register callback request.' };
    }
  },
};
