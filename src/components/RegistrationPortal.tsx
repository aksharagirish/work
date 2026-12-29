import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  FileText,
  Lock,
  LogOut,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import { useFirebase } from './FirebaseProvider';
import { ReceiptPreviewModal } from './ReceiptPreviewModal';
import {
  ALLOWED_RECEIPT_MIME_TYPES,
  BANK_DETAILS,
  calculateRegistrationFee,
  DAY3_SUB_CATEGORIES,
  formatINR,
  getStatusBadgeStyle,
  mapCategoryToDay3SubCategory,
  MAX_RECEIPT_SIZE_BYTES,
  PARTICIPANT_CATEGORIES,
  REGISTRATION_TYPES,
  type Day3SubCategory,
  type EmailDeliveryStatus,
  type ParticipantCategory,
  type RegistrationRecord,
  type RegistrationType,
} from '../lib/registrationConfig';
import {
  createRegistrationRecord,
  fetchMyRegistrations,
  fetchReceiptBlobUrl,
  submitPaymentProof,
  triggerAcknowledgementEmail,
  uploadReceiptFile,
} from '../lib/registrationService';

interface RegistrationPortalProps {
  onOpenAdmin: () => void;
}

type Step = 1 | 2 | 3;

export function RegistrationPortal({ onOpenAdmin }: RegistrationPortalProps) {
  const { user, authReady, isAdmin, signInWithGoogle, signOut } = useFirebase();

  const [step, setStep] = useState<Step>(1);
  const [myRegistrations, setMyRegistrations] = useState<RegistrationRecord[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [activeReg, setActiveReg] = useState<RegistrationRecord | null>(null);

  // Step 1 form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [institution, setInstitution] = useState('');
  const [designation, setDesignation] = useState('');
  const [category, setCategory] = useState<ParticipantCategory>('Faculty / Industrialists');
  const [registrationType, setRegistrationType] = useState<RegistrationType>(
    'Both Workshop and Conference'
  );
  const [day3SubCategory, setDay3SubCategory] = useState<Day3SubCategory>(
    'Faculty / Industry Delegates'
  );

  // Step 2 payment state
  const [utrReference, setUtrReference] = useState('');
  const [paymentDate, setPaymentDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // UX & feedback
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [emailNote, setEmailNote] = useState<EmailDeliveryStatus | null>(null);
  const [preview, setPreview] = useState<{
    url: string;
    mimeType: string;
    fileName: string;
  } | null>(null);

  const calculatedFee = calculateRegistrationFee(
    category,
    registrationType,
    registrationType === 'Day 3 Exclusive Industry Session Pass' ? day3SubCategory : ''
  );

  // Sync user defaults once signed in
  useEffect(() => {
    if (user) {
      setEmail((prev) => prev || user.email || '');
      setFullName((prev) => prev || user.displayName || '');
    }
  }, [user]);

  // Keep Day 3 sub-category naturally aligned when participant changes category
  useEffect(() => {
    setDay3SubCategory(mapCategoryToDay3SubCategory(category));
  }, [category]);

  const loadRegistrations = useCallback(async () => {
    if (!user) {
      setMyRegistrations([]);
      return;
    }
    setLoadingList(true);
    try {
      const list = await fetchMyRegistrations();
      setMyRegistrations(list);
    } catch {
      setErrorMsg('Unable to load your existing registrations right now.');
    } finally {
      setLoadingList(false);
    }
  }, [user]);

  useEffect(() => {
    if (authReady && user) {
      void loadRegistrations();
    } else if (!user) {
      setMyRegistrations([]);
      setActiveReg(null);
      setStep(1);
    }
  }, [authReady, user, loadRegistrations]);

  // Revoke Blob preview URLs cleanly
  const closePreview = useCallback(() => {
    setPreview((prev) => {
      if (prev) URL.revokeObjectURL(prev.url);
      return null;
    });
  }, []);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSignIn = async () => {
    setErrorMsg('');
    try {
      await signInWithGoogle();
    } catch (err) {
      setErrorMsg(
        err instanceof Error && err.message.includes('popup-closed')
          ? 'Sign-in cancelled. Please try again when ready.'
          : 'Google sign-in failed. Please allow popups and try again.'
      );
    }
  };

  const handleStep1Submit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!user) {
      setErrorMsg('Please sign in with Google first to save your registration.');
      return;
    }

    const cleanName = fullName.trim();
    const cleanEmail = email.trim();
    const cleanMobile = mobile.trim();
    const cleanInst = institution.trim();
    const cleanDesig = designation.trim();

    if (cleanName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!/^[+0-9()\s\-]{7,24}$/.test(cleanMobile)) {
      setErrorMsg('Please enter a valid mobile number (7–24 digits).');
      return;
    }
    if (cleanInst.length < 2) {
      setErrorMsg('Please enter your institution or university name.');
      return;
    }
    if (cleanDesig.length < 2) {
      setErrorMsg('Please enter your designation.');
      return;
    }

    setSubmitting(true);
    try {
      const record = await createRegistrationRecord({
        fullName: cleanName,
        email: cleanEmail,
        mobile: cleanMobile,
        institution: cleanInst,
        designation: cleanDesig,
        category,
        registrationType,
        day3SubCategory:
          registrationType === 'Day 3 Exclusive Industry Session Pass'
            ? day3SubCategory
            : '',
      });
      setActiveReg(record);
      setUtrReference('');
      setSelectedFile(null);
      setEmailNote(null);
      setStep(2);
      void loadRegistrations();
    } catch (err) {
      if (err instanceof Error && err.message.startsWith('DUPLICATE:')) {
        const existingId = err.message.split(':')[1] || '';
        setErrorMsg(
          `You already have a registration for "${registrationType}"${
            existingId && existingId !== 'existing' ? ` (ID: ${existingId})` : ''
          }. Select it below to complete or view your payment status.`
        );
      } else {
        setErrorMsg('Could not create registration. Please check your entries and try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleFileChange = (file: File | null) => {
    setErrorMsg('');
    if (!file) {
      setSelectedFile(null);
      return;
    }
    const allowedExt = /\.(jpe?g|png|pdf)$/i.test(file.name);
    const allowedMime = (ALLOWED_RECEIPT_MIME_TYPES as readonly string[]).includes(
      file.type
    );
    if (!allowedExt && !allowedMime) {
      setErrorMsg('Please upload a JPG, PNG, or PDF receipt file.');
      setSelectedFile(null);
      return;
    }
    if (file.size > MAX_RECEIPT_SIZE_BYTES) {
      setErrorMsg('Receipt file must be 5 MB or smaller.');
      setSelectedFile(null);
      return;
    }
    setSelectedFile(file);
  };

  const handleStep2Submit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!activeReg) return;
    if (utrReference.trim().length < 4) {
      setErrorMsg('Please enter a valid transaction reference / UTR number (at least 4 characters).');
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(paymentDate)) {
      setErrorMsg('Please select the payment transfer date.');
      return;
    }
    if (!selectedFile) {
      setErrorMsg('Please upload your bank transfer receipt (JPG, PNG, or PDF).');
      return;
    }

    setSubmitting(true);
    try {
      const uploaded = await uploadReceiptFile(selectedFile);
      await submitPaymentProof(activeReg.registrationId, {
        utrReference: utrReference.trim(),
        paymentDate,
        receiptId: uploaded.receiptId,
        receiptFileName: uploaded.fileName,
        receiptMimeType: uploaded.mimeType,
        receiptSize: uploaded.size,
      });

      const updated: RegistrationRecord = {
        ...activeReg,
        status: 'Payment Submitted',
        utrReference: utrReference.trim(),
        paymentDate,
        receiptId: uploaded.receiptId,
        receiptFileName: uploaded.fileName,
        receiptMimeType: uploaded.mimeType,
        receiptSize: uploaded.size,
      };
      setActiveReg(updated);

      const ackStatus = await triggerAcknowledgementEmail(updated, {
        utrReference: utrReference.trim(),
        paymentDate,
      });
      setEmailNote(ackStatus);
      setActiveReg({ ...updated, acknowledgementEmailStatus: ackStatus });
      setStep(3);
      void loadRegistrations();
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Failed to submit payment proof. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleViewReceipt = async (reg: RegistrationRecord) => {
    setErrorMsg('');
    try {
      const { url, mimeType } = await fetchReceiptBlobUrl(reg.receiptId);
      setPreview({
        url,
        mimeType,
        fileName: reg.receiptFileName || `${reg.registrationId}-receipt`,
      });
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to open receipt file.'
      );
    }
  };

  const resumeRegistration = (reg: RegistrationRecord) => {
    setErrorMsg('');
    setActiveReg(reg);
    setUtrReference(reg.utrReference || '');
    setPaymentDate(reg.paymentDate || new Date().toISOString().slice(0, 10));
    setSelectedFile(null);
    setEmailNote(reg.acknowledgementEmailStatus);
    if (reg.status === 'Pending Payment' || reg.status === 'Rejected') {
      setStep(2);
    } else {
      setStep(3);
    }
  };

  const bankRows = [
    { key: 'accountName', label: 'Account Name', value: BANK_DETAILS.accountName },
    { key: 'accountNumber', label: 'Account Number', value: BANK_DETAILS.accountNumber },
    { key: 'ifsc', label: 'IFSC Code', value: BANK_DETAILS.ifsc },
    { key: 'branch', label: 'Branch', value: BANK_DETAILS.branch },
  ];

  return (
    <div id="online-registration" className="mt-14 overflow-hidden rounded-sm border border-slate-200 bg-white">
      {/* Portal Header & Stepper */}
      <div className="border-b border-slate-200 bg-[#081833] px-6 py-6 text-white sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#7FE0EA]">
              Online Registration &amp; Bank Payment
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-semibold text-white">
              Submit Your IWCMPQC 2027 Registration
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {user && (
              <div className="flex items-center gap-3 border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-slate-200">
                <span className="max-w-[180px] truncate font-mono">{user.email}</span>
                <button
                  type="button"
                  onClick={() => void signOut()}
                  className="inline-flex items-center gap-1 text-[#7FE0EA] hover:text-white"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  Sign out
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 rounded-sm border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#7FE0EA] hover:text-[#7FE0EA]"
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              {isAdmin ? 'Admin Dashboard' : 'Organizer Login'}
            </button>
          </div>
        </div>

        {/* Clean 3-Step Indicator */}
        <ol className="mt-6 grid grid-cols-3 gap-3 border-t border-white/12 pt-5 text-xs">
          {[
            { num: 1, label: 'Details & Fee' },
            { num: 2, label: 'Bank Transfer & Receipt' },
            { num: 3, label: 'Verification Status' },
          ].map((s) => {
            const active = step === s.num;
            const complete = step > s.num;
            return (
              <li
                key={s.num}
                className={`flex items-center gap-2.5 ${
                  active
                    ? 'text-[#7FE0EA]'
                    : complete
                      ? 'text-white'
                      : 'text-slate-400'
                }`}
              >
                <span
                  className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-sm font-mono text-[11px] font-semibold ${
                    active
                      ? 'bg-[#1D8A99] text-white'
                      : complete
                        ? 'bg-white/20 text-white'
                        : 'border border-white/20 text-slate-400'
                  }`}
                >
                  {complete ? <Check className="h-3.5 w-3.5" /> : s.num}
                </span>
                <span className="font-medium leading-tight">{s.label}</span>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="p-6 sm:p-8 lg:p-10">
        {errorMsg && (
          <div
            role="alert"
            className="mb-6 rounded-sm border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900"
          >
            {errorMsg}
          </div>
        )}

        {/* Existing Registrations List for Signed-In Participant */}
        {user && !loadingList && myRegistrations.length > 0 && (
          <div className="mb-8 rounded-sm border border-slate-200 bg-[#F4F7FA] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#0E6E78] uppercase">
                Your Submitted Registrations
              </p>
              <span className="font-mono text-[11px] text-[#4A5B75] tabular-nums">
                {myRegistrations.length} record{myRegistrations.length === 1 ? '' : 's'}
              </span>
            </div>
            <div className="mt-3 divide-y divide-slate-200 border-t border-slate-200">
              {myRegistrations.map((reg) => {
                const badge = getStatusBadgeStyle(reg.status);
                return (
                  <div
                    key={reg.registrationId}
                    className="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="font-mono text-xs font-semibold text-[#0F2B66]">
                          {reg.registrationId}
                        </span>
                        <span
                          className={`inline-block rounded-sm border px-2 py-0.5 text-[11px] font-medium ${badge.bg} ${badge.text} ${badge.border}`}
                        >
                          {reg.status}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#4A5B75]">
                        {reg.registrationType} · {reg.category} ·{' '}
                        <span className="font-mono font-semibold text-[#081833]">
                          {formatINR(reg.amountPayable)}
                        </span>
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {reg.receiptId && (
                        <button
                          type="button"
                          onClick={() => void handleViewReceipt(reg)}
                          className="rounded-sm border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-[#0F2B66] hover:border-[#0F2B66]"
                        >
                          View Receipt
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => resumeRegistration(reg)}
                        className="rounded-sm bg-[#0F2B66] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1B3B7B]"
                      >
                        {reg.status === 'Pending Payment'
                          ? 'Complete Payment'
                          : reg.status === 'Rejected'
                            ? 'Re-submit Payment'
                            : 'View Status'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Sign-in Gate */}
        {!authReady ? (
          <p className="py-10 text-center text-sm text-[#4A5B75]">
            Connecting to registration portal…
          </p>
        ) : !user ? (
          <div className="mx-auto max-w-xl py-8 text-center">
            <ShieldCheck className="mx-auto h-9 w-9 text-[#0E6E78]" aria-hidden="true" />
            <h4 className="mt-4 font-display text-2xl font-semibold text-[#081833]">
              Sign In to Register &amp; Track Payment
            </h4>
            <p className="mt-3 text-sm leading-relaxed text-[#4A5B75]">
              Verify your email with Google Sign-In to submit your registration, prevent duplicate entries, upload your SBI CUSAT bank transfer receipt privately, and track payment verification status.
            </p>
            <button
              type="button"
              onClick={() => void handleSignIn()}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-sm bg-[#0F2B66] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1B3B7B]"
            >
              Continue with Google
              <ArrowRight className="h-4 w-4 text-[#7FE0EA]" aria-hidden="true" />
            </button>
          </div>
        ) : step === 1 ? (
          /* STEP 1: Participant Details & Automatic Fee Calculator */
          <form onSubmit={handleStep1Submit} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-8">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="reg-fullName"
                    className="block text-xs font-semibold text-[#081833]"
                  >
                    Full Name <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="reg-fullName"
                    type="text"
                    required
                    maxLength={120}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Dr. / Mr. / Ms. Full Name"
                    className="mt-1.5 h-11 w-full rounded-sm border border-slate-300 bg-white px-3.5 text-sm text-[#142033] focus:border-[#0F2B66] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="reg-email"
                    className="block text-xs font-semibold text-[#081833]"
                  >
                    Email Address <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    required
                    maxLength={254}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@institution.edu"
                    className="mt-1.5 h-11 w-full rounded-sm border border-slate-300 bg-white px-3.5 text-sm text-[#142033] focus:border-[#0F2B66] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="reg-mobile"
                    className="block text-xs font-semibold text-[#081833]"
                  >
                    Mobile Number <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="reg-mobile"
                    type="tel"
                    required
                    maxLength={24}
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="mt-1.5 h-11 w-full rounded-sm border border-slate-300 bg-white px-3.5 text-sm text-[#142033] focus:border-[#0F2B66] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="reg-designation"
                    className="block text-xs font-semibold text-[#081833]"
                  >
                    Designation <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="reg-designation"
                    type="text"
                    required
                    maxLength={120}
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    placeholder="Assistant Professor / Ph.D. Scholar / Student"
                    className="mt-1.5 h-11 w-full rounded-sm border border-slate-300 bg-white px-3.5 text-sm text-[#142033] focus:border-[#0F2B66] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="reg-institution"
                  className="block text-xs font-semibold text-[#081833]"
                >
                  Institution / University <span className="text-rose-600">*</span>
                </label>
                <input
                  id="reg-institution"
                  type="text"
                  required
                  maxLength={200}
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  placeholder="University, Research Institute, or Organization"
                  className="mt-1.5 h-11 w-full rounded-sm border border-slate-300 bg-white px-3.5 text-sm text-[#142033] focus:border-[#0F2B66] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="reg-category"
                    className="block text-xs font-semibold text-[#081833]"
                  >
                    Participant Category <span className="text-rose-600">*</span>
                  </label>
                  <select
                    id="reg-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ParticipantCategory)}
                    className="mt-1.5 h-11 w-full rounded-sm border border-slate-300 bg-white px-3.5 text-sm text-[#142033] focus:border-[#0F2B66] focus:outline-none"
                  >
                    {PARTICIPANT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="reg-type"
                    className="block text-xs font-semibold text-[#081833]"
                  >
                    Registration Type <span className="text-rose-600">*</span>
                  </label>
                  <select
                    id="reg-type"
                    value={registrationType}
                    onChange={(e) => setRegistrationType(e.target.value as RegistrationType)}
                    className="mt-1.5 h-11 w-full rounded-sm border border-slate-300 bg-white px-3.5 text-sm text-[#142033] focus:border-[#0F2B66] focus:outline-none"
                  >
                    {REGISTRATION_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {registrationType === 'Day 3 Exclusive Industry Session Pass' && (
                <div>
                  <label
                    htmlFor="reg-day3"
                    className="block text-xs font-semibold text-[#081833]"
                  >
                    Day 3 Industry Session Tier (27.02.2027){' '}
                    <span className="text-rose-600">*</span>
                  </label>
                  <select
                    id="reg-day3"
                    value={day3SubCategory}
                    onChange={(e) => setDay3SubCategory(e.target.value as Day3SubCategory)}
                    className="mt-1.5 h-11 w-full rounded-sm border border-slate-300 bg-white px-3.5 text-sm text-[#142033] focus:border-[#0F2B66] focus:outline-none"
                  >
                    {DAY3_SUB_CATEGORIES.map((sub) => (
                      <option key={sub} value={sub}>
                        {sub}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Live Exact Brochure Fee Summary */}
            <aside className="flex flex-col justify-between rounded-sm border border-slate-200 bg-[#F4F7FA] p-6 lg:col-span-4">
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#0E6E78] uppercase">
                  Calculated Fee
                </p>
                <p className="mt-3 font-mono text-4xl font-semibold text-[#081833] tabular-nums">
                  {formatINR(calculatedFee)}
                </p>
                <p className="mt-1 text-xs text-[#4A5B75]">
                  Exact brochure tariff in INR
                </p>

                <dl className="mt-6 space-y-3 border-t border-slate-200 pt-5 text-xs">
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#4A5B75]">Category</dt>
                    <dd className="text-right font-semibold text-[#081833]">{category}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#4A5B75]">Track</dt>
                    <dd className="text-right font-semibold text-[#081833]">
                      {registrationType}
                    </dd>
                  </div>
                  {registrationType === 'Day 3 Exclusive Industry Session Pass' && (
                    <div className="flex justify-between gap-3">
                      <dt className="text-[#4A5B75]">Day 3 Tier</dt>
                      <dd className="text-right font-semibold text-[#081833]">
                        {day3SubCategory}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-sm bg-[#0E6E78] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D8A99] disabled:opacity-60"
              >
                {submitting ? 'Saving Details…' : 'Continue to Bank Payment'}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </aside>
          </form>
        ) : step === 2 && activeReg ? (
          /* STEP 2: Bank Transfer Details & Receipt Upload */
          <form onSubmit={handleStep2Submit} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Bank Details Card */}
            <div className="space-y-6 lg:col-span-6">
              <div className="rounded-sm border border-[#0F2B66]/20 bg-[#F4F7FA] p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-4">
                  <div>
                    <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#0E6E78] uppercase">
                      Amount Payable
                    </p>
                    <p className="mt-1 font-mono text-3xl font-semibold text-[#081833] tabular-nums">
                      {formatINR(activeReg.amountPayable)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] text-[#4A5B75]">Registration ID</p>
                    <p className="font-mono text-sm font-semibold text-[#0F2B66]">
                      {activeReg.registrationId}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-xs font-semibold text-[#081833]">
                  Official Bank Transfer Details (NEFT / IMPS / RTGS / UPI)
                </p>

                <dl className="mt-3 divide-y divide-slate-200 border-y border-slate-200 bg-white">
                  {bankRows.map((row) => (
                    <div
                      key={row.key}
                      className="flex items-center justify-between gap-3 px-4 py-3"
                    >
                      <div className="min-w-0">
                        <dt className="text-[11px] text-[#4A5B75]">{row.label}</dt>
                        <dd className="break-words font-mono text-sm font-semibold text-[#081833]">
                          {row.value}
                        </dd>
                      </div>
                      <button
                        type="button"
                        onClick={() => void handleCopy(row.key, row.value)}
                        className="inline-flex shrink-0 items-center gap-1 rounded-sm border border-slate-200 px-2.5 py-1.5 text-[11px] font-medium text-[#0F2B66] hover:border-[#0F2B66]"
                      >
                        {copiedKey === row.key ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#0E6E78]" aria-hidden="true" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                  ))}
                </dl>

                {activeReg.status === 'Rejected' && activeReg.adminRemarks && (
                  <div className="mt-4 rounded-sm border border-rose-200 bg-rose-50 p-3.5 text-xs text-rose-900">
                    <strong>Previous Verification Note:</strong> {activeReg.adminRemarks}
                  </div>
                )}

                <p className="mt-4 text-xs leading-relaxed text-[#4A5B75]">
                  Transfer the exact fee above and upload your receipt. Payments are manually verified by the organizing committee and are not automatically marked as confirmed upon upload.
                </p>
              </div>
            </div>

            {/* Payment Proof Form */}
            <div className="space-y-5 lg:col-span-6">
              <div>
                <label
                  htmlFor="pay-utr"
                  className="block text-xs font-semibold text-[#081833]"
                >
                  Transaction Reference / UTR Number <span className="text-rose-600">*</span>
                </label>
                <input
                  id="pay-utr"
                  type="text"
                  required
                  maxLength={100}
                  value={utrReference}
                  onChange={(e) => setUtrReference(e.target.value)}
                  placeholder="Enter bank UTR / reference number"
                  className="mt-1.5 h-11 w-full rounded-sm border border-slate-300 bg-white px-3.5 font-mono text-sm text-[#142033] focus:border-[#0F2B66] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="pay-date"
                  className="block text-xs font-semibold text-[#081833]"
                >
                  Payment Date <span className="text-rose-600">*</span>
                </label>
                <input
                  id="pay-date"
                  type="date"
                  required
                  value={paymentDate}
                  onChange={(e) => setPaymentDate(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-sm border border-slate-300 bg-white px-3.5 font-mono text-sm text-[#142033] focus:border-[#0F2B66] focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#081833]">
                  Upload Payment Receipt (JPG, PNG, or PDF · max 5 MB){' '}
                  <span className="text-rose-600">*</span>
                </span>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
                  onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
                  className="sr-only"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    handleFileChange(e.dataTransfer.files?.[0] || null);
                  }}
                  className="mt-1.5 flex w-full flex-col items-center justify-center rounded-sm border border-dashed border-slate-300 bg-[#F4F7FA] px-5 py-7 text-center transition-colors hover:border-[#0E6E78]"
                >
                  {selectedFile ? (
                    <>
                      <FileText className="h-7 w-7 text-[#0E6E78]" aria-hidden="true" />
                      <p className="mt-2 max-w-full truncate text-sm font-semibold text-[#081833]">
                        {selectedFile.name}
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-[#4A5B75]">
                        {(selectedFile.size / 1024).toFixed(1)} KB · Click to replace
                      </p>
                    </>
                  ) : (
                    <>
                      <Upload className="h-7 w-7 text-[#0F2B66]" aria-hidden="true" />
                      <p className="mt-2 text-sm font-medium text-[#081833]">
                        Click to choose file or drag receipt here
                      </p>
                      <p className="mt-0.5 text-xs text-[#4A5B75]">
                        Accepted: JPG, PNG, PDF up to 5 MB
                      </p>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-slate-300 bg-white px-4 py-2.5 text-xs font-medium text-[#0F2B66] hover:border-[#0F2B66]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  New Registration
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#0F2B66] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1B3B7B] disabled:opacity-60"
                >
                  {submitting ? 'Submitting Proof…' : 'Submit Payment for Verification'}
                  <ArrowRight className="h-4 w-4 text-[#7FE0EA]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </form>
        ) : activeReg ? (
          /* STEP 3: Submission Summary & Verification Status */
          <div className="mx-auto max-w-2xl">
            <div className="rounded-sm border border-slate-200 bg-[#F4F7FA] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
                <div>
                  <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#0E6E78] uppercase">
                    Registration Record
                  </p>
                  <div className="mt-1 flex items-center gap-2.5">
                    <h4 className="font-mono text-2xl font-semibold text-[#081833]">
                      {activeReg.registrationId}
                    </h4>
                    <button
                      type="button"
                      onClick={() => void handleCopy('regId', activeReg.registrationId)}
                      className="inline-flex items-center gap-1 rounded-sm border border-slate-300 bg-white px-2 py-1 text-[11px] font-medium text-[#0F2B66]"
                    >
                      {copiedKey === 'regId' ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>
                {(() => {
                  const badge = getStatusBadgeStyle(activeReg.status);
                  return (
                    <span
                      className={`rounded-sm border px-3 py-1.5 text-xs font-semibold ${badge.bg} ${badge.text} ${badge.border}`}
                    >
                      {activeReg.status}
                    </span>
                  );
                })()}
              </div>

              <dl className="mt-5 grid grid-cols-1 gap-x-6 gap-y-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-[#4A5B75]">Participant</dt>
                  <dd className="font-semibold text-[#081833]">{activeReg.fullName}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#4A5B75]">Email</dt>
                  <dd className="font-mono text-xs text-[#081833]">{activeReg.email}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#4A5B75]">Category</dt>
                  <dd className="font-medium text-[#081833]">{activeReg.category}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#4A5B75]">Registration Type</dt>
                  <dd className="font-medium text-[#081833]">{activeReg.registrationType}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#4A5B75]">Amount Payable</dt>
                  <dd className="font-mono font-semibold text-[#081833] tabular-nums">
                    {formatINR(activeReg.amountPayable)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#4A5B75]">UTR / Reference</dt>
                  <dd className="font-mono text-xs font-semibold text-[#081833]">
                    {activeReg.utrReference || '—'}
                  </dd>
                </div>
              </dl>

              {activeReg.adminRemarks && (
                <div className="mt-5 rounded-sm border border-slate-200 bg-white p-4 text-xs text-[#142033]">
                  <strong className="text-[#0F2B66]">Organizer Remarks:</strong>{' '}
                  {activeReg.adminRemarks}
                </div>
              )}

              <p className="mt-5 border-t border-slate-200 pt-4 text-xs leading-relaxed text-[#4A5B75]">
                {emailNote === 'sent'
                  ? 'An acknowledgement email has been sent to your registered email address.'
                  : emailNote === 'smtp_unconfigured'
                    ? 'Your registration is safely recorded. Automatic email delivery will activate once SMTP environment variables are configured.'
                    : 'Your payment proof is awaiting review by the organizing committee. You will receive an official confirmation email upon approval.'}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {activeReg.receiptId && (
                  <button
                    type="button"
                    onClick={() => void handleViewReceipt(activeReg)}
                    className="rounded-sm border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-[#0F2B66] hover:border-[#0F2B66]"
                  >
                    View Uploaded Receipt
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setActiveReg(null);
                    setStep(1);
                  }}
                  className="rounded-sm bg-[#0F2B66] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1B3B7B]"
                >
                  Register for Another Track
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      {preview && (
        <ReceiptPreviewModal
          url={preview.url}
          mimeType={preview.mimeType}
          fileName={preview.fileName}
          onClose={closePreview}
        />
      )}
    </div>
  );
}
