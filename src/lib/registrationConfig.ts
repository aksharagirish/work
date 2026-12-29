export type ParticipantCategory =
  | 'Faculty / Industrialists'
  | 'Full Time Research Scholars'
  | 'Part Time Research Scholars'
  | 'Students';

export type RegistrationType =
  | 'Workshop Only'
  | 'Conference Only'
  | 'Both Workshop and Conference'
  | 'Day 3 Exclusive Industry Session Pass';

export type RegistrationTypeSlug = 'workshop' | 'conference' | 'both' | 'day3';

export type Day3SubCategory =
  | 'Students'
  | 'Researchers (PhD / Post-Doctoral Scholars)'
  | 'Faculty / Industry Delegates';

export type RegistrationStatus =
  | 'Pending Payment'
  | 'Payment Submitted'
  | 'Under Verification'
  | 'Confirmed'
  | 'Rejected';

export type EmailDeliveryStatus = 'pending' | 'sent' | 'smtp_unconfigured' | 'failed';

export const PARTICIPANT_CATEGORIES: ParticipantCategory[] = [
  'Faculty / Industrialists',
  'Full Time Research Scholars',
  'Part Time Research Scholars',
  'Students',
];

export const REGISTRATION_TYPES: RegistrationType[] = [
  'Workshop Only',
  'Conference Only',
  'Both Workshop and Conference',
  'Day 3 Exclusive Industry Session Pass',
];

export const DAY3_SUB_CATEGORIES: Day3SubCategory[] = [
  'Students',
  'Researchers (PhD / Post-Doctoral Scholars)',
  'Faculty / Industry Delegates',
];

export const REGISTRATION_STATUSES: RegistrationStatus[] = [
  'Pending Payment',
  'Payment Submitted',
  'Under Verification',
  'Confirmed',
  'Rejected',
];

export const REGISTRATION_TYPE_SLUGS: Record<RegistrationType, RegistrationTypeSlug> = {
  'Workshop Only': 'workshop',
  'Conference Only': 'conference',
  'Both Workshop and Conference': 'both',
  'Day 3 Exclusive Industry Session Pass': 'day3',
};

// Exact brochure fee matrix in INR — never sum Workshop + Conference for "Both".
export const REGULAR_FEE_MATRIX: Record<
  ParticipantCategory,
  { workshop: number; conference: number; both: number }
> = {
  'Faculty / Industrialists': {
    workshop: 1500,
    conference: 3500,
    both: 4500,
  },
  'Full Time Research Scholars': {
    workshop: 1000,
    conference: 2500,
    both: 3000,
  },
  'Part Time Research Scholars': {
    workshop: 1250,
    conference: 3000,
    both: 3750,
  },
  Students: {
    workshop: 500,
    conference: 1500,
    both: 1500,
  },
};

export const DAY3_FEE_MATRIX: Record<Day3SubCategory, number> = {
  Students: 500,
  'Researchers (PhD / Post-Doctoral Scholars)': 750,
  'Faculty / Industry Delegates': 1000,
};

export function mapCategoryToDay3SubCategory(
  category: ParticipantCategory
): Day3SubCategory {
  if (category === 'Students') return 'Students';
  if (
    category === 'Full Time Research Scholars' ||
    category === 'Part Time Research Scholars'
  ) {
    return 'Researchers (PhD / Post-Doctoral Scholars)';
  }
  return 'Faculty / Industry Delegates';
}

export function calculateRegistrationFee(
  category: ParticipantCategory,
  registrationType: RegistrationType,
  day3SubCategory?: Day3SubCategory | ''
): number {
  if (registrationType === 'Day 3 Exclusive Industry Session Pass') {
    const sub = day3SubCategory || mapCategoryToDay3SubCategory(category);
    return DAY3_FEE_MATRIX[sub];
  }
  const slug = REGISTRATION_TYPE_SLUGS[registrationType];
  if (slug === 'workshop') return REGULAR_FEE_MATRIX[category].workshop;
  if (slug === 'conference') return REGULAR_FEE_MATRIX[category].conference;
  return REGULAR_FEE_MATRIX[category].both;
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export const BANK_DETAILS = {
  accountName: 'International workshop and conference on Mathematical models',
  accountNumber: '45857026372',
  ifsc: 'SBIN0070235',
  branch: 'SBI CUSAT',
} as const;

export const ALLOWED_RECEIPT_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'application/pdf',
] as const;

export const MAX_RECEIPT_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export const BOOTSTRAPPED_ADMIN_EMAIL = 'aksharang5@gmail.com';

export interface RegistrationRecord {
  registrationId: string;
  ownerUid: string;
  ownerEmail: string;
  fullName: string;
  email: string;
  mobile: string;
  institution: string;
  designation: string;
  category: ParticipantCategory;
  registrationType: RegistrationType;
  registrationTypeSlug: RegistrationTypeSlug;
  day3SubCategory: Day3SubCategory | '';
  amountPayable: number;
  status: RegistrationStatus;
  utrReference: string;
  paymentDate: string;
  receiptId: string;
  receiptFileName: string;
  receiptMimeType: '' | 'image/jpeg' | 'image/png' | 'application/pdf';
  receiptSize: number;
  adminRemarks: string;
  verifiedBy: string;
  acknowledgementEmailStatus: EmailDeliveryStatus;
  confirmationEmailStatus: EmailDeliveryStatus;
  createdAt?: { seconds: number; nanoseconds: number } | null;
  updatedAt?: { seconds: number; nanoseconds: number } | null;
}

export function generateRegistrationId(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  let suffix = '';
  for (let i = 0; i < bytes.length; i++) {
    suffix += chars[bytes[i] % chars.length];
  }
  return `IWCMPQC27-${suffix}`;
}

export function getStatusBadgeStyle(status: RegistrationStatus): {
  bg: string;
  text: string;
  border: string;
} {
  switch (status) {
    case 'Confirmed':
      return {
        bg: 'bg-emerald-50',
        text: 'text-emerald-800',
        border: 'border-emerald-200',
      };
    case 'Payment Submitted':
      return {
        bg: 'bg-sky-50',
        text: 'text-sky-800',
        border: 'border-sky-200',
      };
    case 'Under Verification':
      return {
        bg: 'bg-indigo-50',
        text: 'text-indigo-800',
        border: 'border-indigo-200',
      };
    case 'Rejected':
      return {
        bg: 'bg-rose-50',
        text: 'text-rose-800',
        border: 'border-rose-200',
      };
    case 'Pending Payment':
    default:
      return {
        bg: 'bg-amber-50',
        text: 'text-amber-800',
        border: 'border-amber-200',
      };
  }
}
