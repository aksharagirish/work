import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Download,
  FileText,
  Lock,
  RefreshCw,
  Search,
  ShieldAlert,
  X,
} from 'lucide-react';
import { useFirebase } from './FirebaseProvider';
import { ReceiptPreviewModal } from './ReceiptPreviewModal';
import {
  formatINR,
  getStatusBadgeStyle,
  PARTICIPANT_CATEGORIES,
  REGISTRATION_STATUSES,
  REGISTRATION_TYPES,
  type RegistrationRecord,
  type RegistrationStatus,
} from '../lib/registrationConfig';
import {
  adminUpdateRegistrationStatus,
  fetchAllRegistrations,
  fetchReceiptBlobUrl,
} from '../lib/registrationService';

interface AdminDashboardProps {
  onClose: () => void;
}

function csvSafeCell(value: unknown): string {
  let str = String(value ?? '');
  // Guard against spreadsheet formula injection
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  return `"${str.replace(/"/g, '""')}"`;
}

export function AdminDashboard({ onClose }: AdminDashboardProps) {
  const { user, authReady, isAdmin, adminChecked, signInWithGoogle } = useFirebase();

  const [records, setRecords] = useState<RegistrationRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [feedbackMsg, setFeedbackMsg] = useState('');

  // Filters
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  // Review modal state
  const [selected, setSelected] = useState<RegistrationRecord | null>(null);
  const [nextStatus, setNextStatus] = useState<RegistrationStatus>('Under Verification');
  const [remarks, setRemarks] = useState('');
  const [saving, setSaving] = useState(false);

  // Receipt preview
  const [preview, setPreview] = useState<{
    url: string;
    mimeType: string;
    fileName: string;
  } | null>(null);

  const loadAll = useCallback(async () => {
    if (!isAdmin) return;
    setLoading(true);
    setErrorMsg('');
    try {
      const list = await fetchAllRegistrations();
      setRecords(list);
    } catch {
      setErrorMsg('Unable to load registration records. Check your admin permissions and connection.');
    } finally {
      setLoading(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (authReady && adminChecked && isAdmin) {
      void loadAll();
    }
  }, [authReady, adminChecked, isAdmin, loadAll]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !preview && !selected) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, preview, selected]);

  const closePreview = useCallback(() => {
    setPreview((prev) => {
      if (prev) URL.revokeObjectURL(prev.url);
      return null;
    });
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return records.filter((r) => {
      if (categoryFilter !== 'all' && r.category !== categoryFilter) return false;
      if (typeFilter !== 'all' && r.registrationType !== typeFilter) return false;
      if (statusFilter !== 'all' && r.status !== statusFilter) return false;
      if (!q) return true;
      return (
        r.registrationId.toLowerCase().includes(q) ||
        r.fullName.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.institution.toLowerCase().includes(q) ||
        r.utrReference.toLowerCase().includes(q)
      );
    });
  }, [records, search, categoryFilter, typeFilter, statusFilter]);

  const stats = useMemo(() => {
    let pending = 0;
    let awaiting = 0;
    let confirmed = 0;
    let rejected = 0;
    let confirmedRevenue = 0;
    for (const r of records) {
      if (r.status === 'Pending Payment') pending++;
      else if (r.status === 'Payment Submitted' || r.status === 'Under Verification') awaiting++;
      else if (r.status === 'Confirmed') {
        confirmed++;
        confirmedRevenue += r.amountPayable;
      } else if (r.status === 'Rejected') rejected++;
    }
    return { total: records.length, pending, awaiting, confirmed, rejected, confirmedRevenue };
  }, [records]);

  const openReview = (reg: RegistrationRecord) => {
    setSelected(reg);
    setNextStatus(
      reg.status === 'Payment Submitted' ? 'Under Verification' : reg.status
    );
    setRemarks(reg.adminRemarks || '');
    setFeedbackMsg('');
    setErrorMsg('');
  };

  const handleSaveReview = async (overrideStatus?: RegistrationStatus) => {
    if (!selected) return;
    const statusToSave = overrideStatus ?? nextStatus;
    setSaving(true);
    setErrorMsg('');
    setFeedbackMsg('');
    try {
      const { emailStatus } = await adminUpdateRegistrationStatus(
        selected,
        statusToSave,
        remarks
      );
      setRecords((prev) =>
        prev.map((item) =>
          item.registrationId === selected.registrationId
            ? {
                ...item,
                status: statusToSave,
                adminRemarks: remarks.trim(),
                verifiedBy: user?.email || '',
                confirmationEmailStatus:
                  emailStatus || item.confirmationEmailStatus,
              }
            : item
        )
      );
      const emailText =
        emailStatus === 'sent'
          ? ' Confirmation email sent.'
          : emailStatus === 'smtp_unconfigured'
            ? ' (Email skipped — configure SMTP_* variables to send automatically.)'
            : emailStatus === 'failed'
              ? ' (Status saved, but email delivery failed.)'
              : '';
      setFeedbackMsg(
        `Updated ${selected.registrationId} to "${statusToSave}".${emailText}`
      );
      setSelected(null);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Failed to update registration status.'
      );
    } finally {
      setSaving(false);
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
      setErrorMsg(err instanceof Error ? err.message : 'Unable to load receipt.');
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'Registration ID',
      'Full Name',
      'Email',
      'Mobile',
      'Institution',
      'Designation',
      'Category',
      'Registration Type',
      'Day 3 Tier',
      'Amount Payable (INR)',
      'Status',
      'UTR / Reference',
      'Payment Date',
      'Receipt File',
      'Verified By',
      'Admin Remarks',
    ];
    const rows = filtered.map((r) => [
      r.registrationId,
      r.fullName,
      r.email,
      r.mobile,
      r.institution,
      r.designation,
      r.category,
      r.registrationType,
      r.day3SubCategory,
      r.amountPayable,
      r.status,
      r.utrReference,
      r.paymentDate,
      r.receiptFileName,
      r.verifiedBy,
      r.adminRemarks,
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map(csvSafeCell).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `iwcmpqc2027-registrations-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="IWCMPQC 2027 Admin Registration Dashboard"
      className="fixed inset-0 z-[60] flex flex-col bg-[#F4F7FA]"
    >
      {/* Top Bar */}
      <div className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-white/12 bg-[#081833] px-5 text-white sm:px-8">
        <div className="min-w-0">
          <p className="font-mono text-[10px] font-medium tracking-[0.16em] text-[#7FE0EA] uppercase">
            Organizer Administration
          </p>
          <h2 className="truncate font-display text-lg font-semibold text-white">
            IWCMPQC 2027 Registration &amp; Payment Console
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1.5 rounded-sm border border-white/25 px-3.5 py-2 text-xs font-medium text-white hover:border-[#7FE0EA] hover:text-[#7FE0EA]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
          Close
        </button>
      </div>

      <div className="flex-1 overflow-auto p-5 sm:p-8">
        {!authReady || (user && !adminChecked) ? (
          <p className="py-20 text-center text-sm text-[#4A5B75]">
            Verifying administrator credentials…
          </p>
        ) : !user ? (
          <div className="mx-auto mt-14 max-w-md rounded-sm border border-slate-200 bg-white p-8 text-center">
            <Lock className="mx-auto h-9 w-9 text-[#0F2B66]" aria-hidden="true" />
            <h3 className="mt-4 font-display text-2xl font-semibold text-[#081833]">
              Administrator Sign-In Required
            </h3>
            <p className="mt-2 text-sm text-[#4A5B75]">
              Sign in with an authorized IWCMPQC 2027 administrator Google account to view participant records and verify payments.
            </p>
            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              className="mt-6 rounded-sm bg-[#0F2B66] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1B3B7B]"
            >
              Sign in with Google
            </button>
          </div>
        ) : !isAdmin ? (
          <div className="mx-auto mt-14 max-w-md rounded-sm border border-rose-200 bg-white p-8 text-center">
            <ShieldAlert className="mx-auto h-9 w-9 text-rose-700" aria-hidden="true" />
            <h3 className="mt-4 font-display text-2xl font-semibold text-[#081833]">
              Access Restricted
            </h3>
            <p className="mt-2 text-sm text-[#4A5B75]">
              The signed-in account (<span className="font-mono">{user.email}</span>) does not have administrator privileges to access participant records.
            </p>
          </div>
        ) : (
          <div className="mx-auto max-w-7xl space-y-6">
            {/* KPI Bar */}
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
              {[
                { label: 'Total', value: stats.total },
                { label: 'Pending Payment', value: stats.pending },
                { label: 'Awaiting Review', value: stats.awaiting },
                { label: 'Confirmed', value: stats.confirmed },
                { label: 'Rejected', value: stats.rejected },
                { label: 'Confirmed INR', value: formatINR(stats.confirmedRevenue) },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-sm border border-slate-200 bg-white p-4"
                >
                  <p className="text-[11px] font-medium text-[#4A5B75]">{stat.label}</p>
                  <p className="mt-1 font-mono text-xl font-semibold text-[#081833] tabular-nums">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            {feedbackMsg && (
              <div className="flex items-center gap-2 rounded-sm border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-900">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{feedbackMsg}</span>
              </div>
            )}

            {errorMsg && (
              <div className="rounded-sm border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-900">
                {errorMsg}
              </div>
            )}

            {/* Filters & Export Toolbar */}
            <div className="flex flex-col gap-3 rounded-sm border border-slate-200 bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search name, email, ID, UTR"
                    className="h-10 w-full rounded-sm border border-slate-300 bg-white pl-9 pr-3 text-xs text-[#142033] focus:border-[#0F2B66] focus:outline-none"
                  />
                </div>

                <select
                  aria-label="Filter by category"
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="h-10 rounded-sm border border-slate-300 bg-white px-3 text-xs text-[#142033] focus:border-[#0F2B66] focus:outline-none"
                >
                  <option value="all">All Categories</option>
                  {PARTICIPANT_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by registration type"
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="h-10 rounded-sm border border-slate-300 bg-white px-3 text-xs text-[#142033] focus:border-[#0F2B66] focus:outline-none"
                >
                  <option value="all">All Registration Types</option>
                  {REGISTRATION_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by payment status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="h-10 rounded-sm border border-slate-300 bg-white px-3 text-xs text-[#142033] focus:border-[#0F2B66] focus:outline-none"
                >
                  <option value="all">All Statuses</option>
                  {REGISTRATION_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => void loadAll()}
                  className="inline-flex h-10 items-center gap-1.5 rounded-sm border border-slate-300 bg-white px-3.5 text-xs font-medium text-[#0F2B66] hover:border-[#0F2B66]"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
                  Refresh
                </button>
                <button
                  type="button"
                  onClick={handleExportCsv}
                  disabled={filtered.length === 0}
                  className="inline-flex h-10 items-center gap-1.5 rounded-sm bg-[#0F2B66] px-4 text-xs font-semibold text-white hover:bg-[#1B3B7B] disabled:opacity-50"
                >
                  <Download className="h-3.5 w-3.5 text-[#7FE0EA]" />
                  Export CSV ({filtered.length})
                </button>
              </div>
            </div>

            {/* Registrations Table */}
            <div className="overflow-x-auto rounded-sm border border-slate-200 bg-white">
              <table className="w-full min-w-[960px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-[#081833] text-white">
                    <th className="px-4 py-3.5 font-semibold">Reg. ID</th>
                    <th className="px-4 py-3.5 font-semibold">Participant</th>
                    <th className="px-4 py-3.5 font-semibold">Category &amp; Track</th>
                    <th className="px-4 py-3.5 text-right font-semibold">Fee</th>
                    <th className="px-4 py-3.5 font-semibold">UTR / Date</th>
                    <th className="px-4 py-3.5 font-semibold">Status</th>
                    <th className="px-4 py-3.5 text-right font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {loading && records.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-4 py-12 text-center text-[#4A5B75]">
                        Loading registrations…
                      </td>
                    </tr>
                  ) : filtered.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-4 py-12 text-center text-[#4A5B75]">
                        No registration records match the selected filters.
                      </td>
                    </tr>
                  ) : (
                    filtered.map((reg) => {
                      const badge = getStatusBadgeStyle(reg.status);
                      return (
                        <tr key={reg.registrationId} className="hover:bg-[#F4F7FA]/70">
                          <td className="px-4 py-4 font-mono font-semibold text-[#0F2B66]">
                            {reg.registrationId}
                          </td>
                          <td className="px-4 py-4">
                            <p className="font-semibold text-[#081833]">{reg.fullName}</p>
                            <p className="font-mono text-[11px] text-[#4A5B75]">{reg.email}</p>
                            <p className="text-[11px] text-[#4A5B75]">
                              {reg.institution} · {reg.mobile}
                            </p>
                          </td>
                          <td className="px-4 py-4">
                            <p className="font-medium text-[#081833]">{reg.category}</p>
                            <p className="text-[11px] text-[#4A5B75]">{reg.registrationType}</p>
                            {reg.day3SubCategory && (
                              <p className="text-[11px] text-[#0E6E78]">
                                Tier: {reg.day3SubCategory}
                              </p>
                            )}
                          </td>
                          <td className="px-4 py-4 text-right font-mono font-semibold text-[#081833] tabular-nums">
                            {formatINR(reg.amountPayable)}
                          </td>
                          <td className="px-4 py-4 font-mono text-[11px]">
                            <p className="font-semibold text-[#081833]">
                              {reg.utrReference || '—'}
                            </p>
                            <p className="text-[#4A5B75]">{reg.paymentDate || '—'}</p>
                          </td>
                          <td className="px-4 py-4">
                            <span
                              className={`inline-block rounded-sm border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${badge.bg} ${badge.text} ${badge.border}`}
                            >
                              {reg.status}
                            </span>
                            {reg.adminRemarks && (
                              <p className="mt-1 max-w-[180px] truncate text-[10px] text-[#4A5B75]">
                                {reg.adminRemarks}
                              </p>
                            )}
                          </td>
                          <td className="px-4 py-4 text-right">
                            <div className="inline-flex items-center gap-2">
                              {reg.receiptId && (
                                <button
                                  type="button"
                                  onClick={() => void handleViewReceipt(reg)}
                                  className="inline-flex items-center gap-1 rounded-sm border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#0F2B66] hover:border-[#0F2B66]"
                                >
                                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                                  Receipt
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => openReview(reg)}
                                className="rounded-sm bg-[#0E6E78] px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-[#1D8A99]"
                              >
                                Review
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Review & Verify Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Review registration ${selected.registrationId}`}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#081833]/75 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg rounded-sm border border-slate-200 bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <p className="font-mono text-[11px] font-medium text-[#0E6E78]">
                  {selected.registrationId}
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#081833]">
                  {selected.fullName}
                </h3>
                <p className="text-xs text-[#4A5B75]">
                  {selected.category} · {selected.registrationType} ·{' '}
                  <span className="font-mono font-semibold text-[#081833]">
                    {formatINR(selected.amountPayable)}
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close review modal"
                className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-slate-200 text-[#142033] hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="admin-status"
                  className="block text-xs font-semibold text-[#081833]"
                >
                  Verification Status
                </label>
                <select
                  id="admin-status"
                  value={nextStatus}
                  onChange={(e) => setNextStatus(e.target.value as RegistrationStatus)}
                  className="mt-1.5 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm text-[#142033] focus:border-[#0F2B66] focus:outline-none"
                >
                  {REGISTRATION_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="admin-remarks"
                  className="block text-xs font-semibold text-[#081833]"
                >
                  Admin Remarks
                </label>
                <textarea
                  id="admin-remarks"
                  rows={3}
                  maxLength={500}
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  placeholder="Optional verification note or reason for rejection"
                  className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3 py-2 text-sm text-[#142033] focus:border-[#0F2B66] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => void handleSaveReview('Rejected')}
                    className="rounded-sm border border-rose-300 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-800 hover:bg-rose-100 disabled:opacity-50"
                  >
                    Reject
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => void handleSaveReview('Confirmed')}
                    className="rounded-sm bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-50"
                  >
                    Confirm Payment
                  </button>
                </div>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void handleSaveReview()}
                  className="rounded-sm bg-[#0F2B66] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1B3B7B] disabled:opacity-50"
                >
                  {saving ? 'Saving…' : 'Save Status'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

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
