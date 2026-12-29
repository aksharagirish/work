import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from './firebase';
import {
  calculateRegistrationFee,
  generateRegistrationId,
  mapCategoryToDay3SubCategory,
  REGISTRATION_TYPE_SLUGS,
  type Day3SubCategory,
  type EmailDeliveryStatus,
  type ParticipantCategory,
  type RegistrationRecord,
  type RegistrationStatus,
  type RegistrationType,
} from './registrationConfig';

export interface CreateRegistrationInput {
  fullName: string;
  email: string;
  mobile: string;
  institution: string;
  designation: string;
  category: ParticipantCategory;
  registrationType: RegistrationType;
  day3SubCategory?: Day3SubCategory | '';
}

export async function createRegistrationRecord(
  input: CreateRegistrationInput
): Promise<RegistrationRecord> {
  const user = auth.currentUser;
  if (!user || !user.email || !user.emailVerified) {
    throw new Error('Please sign in with a verified Google account to register.');
  }

  const slug = REGISTRATION_TYPE_SLUGS[input.registrationType];
  const day3Sub: Day3SubCategory | '' =
    input.registrationType === 'Day 3 Exclusive Industry Session Pass'
      ? input.day3SubCategory || mapCategoryToDay3SubCategory(input.category)
      : '';
  const amountPayable = calculateRegistrationFee(
    input.category,
    input.registrationType,
    day3Sub
  );

  // Check duplicate guard key first for a clear, friendly message
  const keyId = `${user.uid}__${slug}`;
  const keyRef = doc(db, 'registrationKeys', keyId);
  try {
    const existingKey = await getDoc(keyRef);
    if (existingKey.exists()) {
      const existingId = String(existingKey.data()?.registrationId || '');
      throw new Error(
        `DUPLICATE:${existingId || 'existing'}`
      );
    }
  } catch (err) {
    if (err instanceof Error && err.message.startsWith('DUPLICATE:')) {
      throw err;
    }
    handleFirestoreError(err, OperationType.GET, `registrationKeys/${keyId}`);
  }

  const registrationId = generateRegistrationId();
  const regRef = doc(db, 'registrations', registrationId);

  const payload = {
    registrationId,
    ownerUid: user.uid,
    ownerEmail: user.email,
    fullName: input.fullName.trim().slice(0, 120),
    email: input.email.trim().toLowerCase().slice(0, 254),
    mobile: input.mobile.trim().slice(0, 24),
    institution: input.institution.trim().slice(0, 200),
    designation: input.designation.trim().slice(0, 120),
    category: input.category,
    registrationType: input.registrationType,
    registrationTypeSlug: slug,
    day3SubCategory: day3Sub,
    amountPayable,
    status: 'Pending Payment' as RegistrationStatus,
    utrReference: '',
    paymentDate: '',
    receiptId: '',
    receiptFileName: '',
    receiptMimeType: '' as const,
    receiptSize: 0,
    adminRemarks: '',
    verifiedBy: '',
    acknowledgementEmailStatus: 'pending' as EmailDeliveryStatus,
    confirmationEmailStatus: 'pending' as EmailDeliveryStatus,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const keyPayload = {
    ownerUid: user.uid,
    registrationId,
    registrationTypeSlug: slug,
    createdAt: serverTimestamp(),
  };

  try {
    const batch = writeBatch(db);
    batch.set(regRef, payload);
    batch.set(keyRef, keyPayload);
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `registrations/${registrationId}`);
  }

  return {
    ...payload,
    createdAt: null,
    updatedAt: null,
  };
}

export async function fetchMyRegistrations(): Promise<RegistrationRecord[]> {
  const user = auth.currentUser;
  if (!user) return [];
  const path = 'registrations';
  try {
    const q = query(
      collection(db, path),
      where('ownerUid', '==', user.uid),
      limit(20)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as RegistrationRecord);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function fetchAllRegistrations(): Promise<RegistrationRecord[]> {
  const path = 'registrations';
  try {
    const q = query(
      collection(db, path),
      orderBy('createdAt', 'desc'),
      limit(500)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as RegistrationRecord);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function uploadReceiptFile(file: File): Promise<{
  receiptId: string;
  fileName: string;
  mimeType: 'image/jpeg' | 'image/png' | 'application/pdf';
  size: number;
}> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Please sign in before uploading a receipt.');
  }
  const token = await user.getIdToken();
  const formData = new FormData();
  formData.append('receipt', file);

  const response = await fetch('/api/receipts', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  const body = (await response.json().catch(() => ({}))) as {
    receiptId?: string;
    fileName?: string;
    mimeType?: 'image/jpeg' | 'image/png' | 'application/pdf';
    size?: number;
    error?: string;
  };
  if (!response.ok || !body.receiptId || !body.mimeType || !body.fileName || !body.size) {
    throw new Error(body.error || 'Receipt upload failed. Please try again.');
  }
  return {
    receiptId: body.receiptId,
    fileName: body.fileName,
    mimeType: body.mimeType,
    size: body.size,
  };
}

export async function fetchReceiptBlobUrl(receiptId: string): Promise<{
  url: string;
  mimeType: string;
}> {
  const user = auth.currentUser;
  if (!user) throw new Error('Authentication required.');
  const token = await user.getIdToken();
  const response = await fetch(`/api/receipts/${encodeURIComponent(receiptId)}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) {
    const body = (await response.json().catch(() => ({}))) as { error?: string };
    throw new Error(body.error || 'Unable to load payment receipt.');
  }
  const blob = await response.blob();
  return {
    url: URL.createObjectURL(blob),
    mimeType: response.headers.get('Content-Type') || blob.type,
  };
}

export async function submitPaymentProof(
  registrationId: string,
  params: {
    utrReference: string;
    paymentDate: string;
    receiptId: string;
    receiptFileName: string;
    receiptMimeType: 'image/jpeg' | 'image/png' | 'application/pdf';
    receiptSize: number;
  }
): Promise<void> {
  const path = `registrations/${registrationId}`;
  try {
    await updateDoc(doc(db, 'registrations', registrationId), {
      status: 'Payment Submitted' as RegistrationStatus,
      utrReference: params.utrReference.trim().slice(0, 100),
      paymentDate: params.paymentDate.trim(),
      receiptId: params.receiptId,
      receiptFileName: params.receiptFileName.slice(0, 180),
      receiptMimeType: params.receiptMimeType,
      receiptSize: params.receiptSize,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function triggerAcknowledgementEmail(
  reg: RegistrationRecord,
  overrides?: { utrReference?: string; paymentDate?: string }
): Promise<EmailDeliveryStatus> {
  const user = auth.currentUser;
  if (!user) return 'failed';
  let status: EmailDeliveryStatus = 'failed';
  try {
    const token = await user.getIdToken();
    const res = await fetch('/api/emails/acknowledgement', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        registrationId: reg.registrationId,
        fullName: reg.fullName,
        email: reg.email,
        category: reg.category,
        registrationType: reg.registrationType,
        amountPayable: reg.amountPayable,
        utrReference: overrides?.utrReference ?? reg.utrReference,
        paymentDate: overrides?.paymentDate ?? reg.paymentDate,
      }),
    });
    const data = (await res.json().catch(() => ({}))) as { status?: EmailDeliveryStatus };
    status = data.status || (res.ok ? 'sent' : 'failed');
  } catch {
    status = 'failed';
  }

  try {
    await updateDoc(doc(db, 'registrations', reg.registrationId), {
      acknowledgementEmailStatus: status,
      updatedAt: serverTimestamp(),
    });
  } catch {
    // Non-fatal: registration already saved safely
  }
  return status;
}

export async function adminUpdateRegistrationStatus(
  reg: RegistrationRecord,
  nextStatus: RegistrationStatus,
  adminRemarks: string
): Promise<{ emailStatus: EmailDeliveryStatus | null }> {
  const user = auth.currentUser;
  if (!user || !user.email) {
    throw new Error('Administrator sign-in required.');
  }

  const trimmedRemarks = adminRemarks.trim().slice(0, 500);
  const path = `registrations/${reg.registrationId}`;

  try {
    await updateDoc(doc(db, 'registrations', reg.registrationId), {
      status: nextStatus,
      adminRemarks: trimmedRemarks,
      verifiedBy: user.email,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }

  let emailStatus: EmailDeliveryStatus | null = null;
  if (
    nextStatus === 'Confirmed' ||
    nextStatus === 'Rejected' ||
    nextStatus === 'Under Verification'
  ) {
    try {
      const token = await user.getIdToken();
      const res = await fetch('/api/emails/confirmation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          registrationId: reg.registrationId,
          fullName: reg.fullName,
          email: reg.email,
          category: reg.category,
          registrationType: reg.registrationType,
          amountPaid: reg.amountPayable,
          status: nextStatus,
          adminRemarks: trimmedRemarks,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { status?: EmailDeliveryStatus };
      emailStatus = data.status || (res.ok ? 'sent' : 'failed');
    } catch {
      emailStatus = 'failed';
    }

    try {
      await updateDoc(doc(db, 'registrations', reg.registrationId), {
        confirmationEmailStatus: emailStatus,
        updatedAt: serverTimestamp(),
      });
    } catch {
      // Non-fatal
    }
  }

  return { emailStatus };
}
