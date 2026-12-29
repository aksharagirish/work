import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import multer from 'multer';
import nodemailer from 'nodemailer';
import { createRemoteJWKSet, jwtVerify } from 'jose';
import { z } from 'zod';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load public Firebase config (no secrets) to verify Firebase ID token issuer/audience
const firebaseConfigPath = path.resolve(__dirname, 'firebase-applet-config.json');
const firebaseConfig = JSON.parse(fs.readFileSync(firebaseConfigPath, 'utf-8')) as {
  projectId: string;
};

const FIREBASE_PROJECT_ID = firebaseConfig.projectId;
const FIREBASE_ISSUER = `https://securetoken.google.com/${FIREBASE_PROJECT_ID}`;
const GOOGLE_JWKS = createRemoteJWKSet(
  new URL('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com')
);

const BOOTSTRAPPED_ADMIN_EMAIL = 'aksharang5@gmail.com';
const EXTRA_ADMIN_EMAILS = (process.env.ADMIN_EMAILS || '')
  .split(',')
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean);

const ADMIN_EMAIL_SET = new Set<string>([
  BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase(),
  ...EXTRA_ADMIN_EMAILS,
]);

// Private receipt storage outside public/ and dist/
const UPLOADS_ROOT = path.resolve(__dirname, 'uploads');
const RECEIPTS_DIR = path.resolve(UPLOADS_ROOT, 'receipts');
const META_DIR = path.resolve(UPLOADS_ROOT, 'meta');
fs.mkdirSync(RECEIPTS_DIR, { recursive: true });
fs.mkdirSync(META_DIR, { recursive: true });

const MAX_RECEIPT_BYTES = 5 * 1024 * 1024; // 5 MB
const UUID_REGEX = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_RECEIPT_BYTES, files: 1 },
});

interface VerifiedUser {
  uid: string;
  email: string;
  emailVerified: boolean;
  isAdmin: boolean;
}

interface AuthedRequest extends Request {
  user?: VerifiedUser;
}

async function requireVerifiedUser(
  req: AuthedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  const token = header.slice('Bearer '.length).trim();
  if (!token || token.length > 4096) {
    res.status(401).json({ error: 'Invalid authentication token.' });
    return;
  }
  try {
    const { payload } = await jwtVerify(token, GOOGLE_JWKS, {
      issuer: FIREBASE_ISSUER,
      audience: FIREBASE_PROJECT_ID,
      algorithms: ['RS256'],
    });
    const uid = typeof payload.sub === 'string' ? payload.sub : '';
    const email = typeof payload.email === 'string' ? payload.email : '';
    const emailVerified = payload.email_verified === true;
    if (!uid || !email || !emailVerified) {
      res.status(403).json({ error: 'A verified email account is required.' });
      return;
    }
    req.user = {
      uid,
      email: email.toLowerCase(),
      emailVerified,
      isAdmin: ADMIN_EMAIL_SET.has(email.toLowerCase()),
    };
    next();
  } catch {
    res.status(401).json({ error: 'Expired or invalid authentication token.' });
  }
}

function requireAdmin(req: AuthedRequest, res: Response, next: NextFunction): void {
  if (!req.user?.isAdmin) {
    res.status(403).json({ error: 'Administrator privileges required.' });
    return;
  }
  next();
}

function detectFileSignature(buffer: Buffer): {
  mime: 'image/jpeg' | 'image/png' | 'application/pdf';
  ext: '.jpg' | '.png' | '.pdf';
} | null {
  if (buffer.length < 8) return null;
  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { mime: 'image/jpeg', ext: '.jpg' };
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return { mime: 'image/png', ext: '.png' };
  }
  // PDF: %PDF-
  if (
    buffer[0] === 0x25 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x44 &&
    buffer[3] === 0x46 &&
    buffer[4] === 0x2d
  ) {
    return { mime: 'application/pdf', ext: '.pdf' };
  }
  return null;
}

function sanitizeFileName(raw: string): string {
  const base = path.basename(raw || 'receipt');
  const cleaned = base.replace(/[^a-zA-Z0-9._\-\s]/g, '_').trim();
  return cleaned.slice(0, 140) || 'receipt';
}

function resolveInside(baseDir: string, fileName: string): string | null {
  const resolved = path.resolve(baseDir, fileName);
  if (!resolved.startsWith(baseDir + path.sep)) return null;
  return resolved;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_PORT &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS
  );
}

function createTransporter() {
  const port = Number(process.env.SMTP_PORT || '587');
  const secure =
    process.env.SMTP_SECURE === 'true' || port === 465;
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

const acknowledgementSchema = z.object({
  registrationId: z.string().regex(/^IWCMPQC27-[A-Z0-9]{6,12}$/),
  fullName: z.string().min(2).max(120),
  email: z.string().email().max(254),
  category: z.string().min(2).max(80),
  registrationType: z.string().min(2).max(80),
  amountPayable: z.number().int().positive().max(100000),
  utrReference: z.string().max(100).optional(),
  paymentDate: z.string().max(20).optional(),
});

const confirmationSchema = z.object({
  registrationId: z.string().regex(/^IWCMPQC27-[A-Z0-9]{6,12}$/),
  fullName: z.string().min(2).max(120),
  email: z.string().email().max(254),
  category: z.string().min(2).max(80),
  registrationType: z.string().min(2).max(80),
  amountPaid: z.number().int().positive().max(100000),
  status: z.enum(['Confirmed', 'Rejected', 'Under Verification']),
  adminRemarks: z.string().max(500).optional(),
});

const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '100kb' }));

// Security headers (iframe-friendly — no X-Frame-Options)
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, smtpConfigured: isSmtpConfigured() });
});

// Upload payment receipt (authenticated verified user, strict magic-byte & size validation)
app.post(
  '/api/receipts',
  requireVerifiedUser,
  (req: AuthedRequest, res: Response, next: NextFunction) => {
    upload.single('receipt')(req, res, (err: unknown) => {
      if (err) {
        if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
          res.status(413).json({ error: 'Receipt file must be 5 MB or smaller.' });
          return;
        }
        res.status(400).json({ error: 'Invalid file upload request.' });
        return;
      }
      next();
    });
  },
  (req: AuthedRequest, res: Response) => {
    const file = req.file;
    if (!file || !file.buffer) {
      res.status(400).json({ error: 'Please select a JPG, PNG, or PDF receipt file.' });
      return;
    }

    const detected = detectFileSignature(file.buffer);
    if (!detected) {
      res.status(400).json({
        error: 'Unsupported file format. Only valid JPG, PNG, and PDF files are accepted.',
      });
      return;
    }

    const receiptId = crypto.randomUUID();
    const storedName = `${receiptId}${detected.ext}`;
    const storedPath = resolveInside(RECEIPTS_DIR, storedName);
    const metaPath = resolveInside(META_DIR, `${receiptId}.json`);
    if (!storedPath || !metaPath) {
      res.status(500).json({ error: 'Failed to store receipt securely.' });
      return;
    }

    const safeOriginalName = sanitizeFileName(file.originalname);
    fs.writeFileSync(storedPath, file.buffer, { mode: 0o600 });
    fs.writeFileSync(
      metaPath,
      JSON.stringify({
        receiptId,
        ownerUid: req.user!.uid,
        ownerEmail: req.user!.email,
        originalName: safeOriginalName,
        mimeType: detected.mime,
        size: file.buffer.length,
        storedName,
        createdAt: new Date().toISOString(),
      }),
      { mode: 0o600 }
    );

    res.status(201).json({
      receiptId,
      fileName: safeOriginalName,
      mimeType: detected.mime,
      size: file.buffer.length,
    });
  }
);

// Private receipt retrieval (owner or admin only)
app.get('/api/receipts/:receiptId', requireVerifiedUser, (req: AuthedRequest, res: Response) => {
  const receiptId = String(req.params.receiptId || '');
  if (!UUID_REGEX.test(receiptId)) {
    res.status(400).json({ error: 'Invalid receipt identifier.' });
    return;
  }

  const metaPath = resolveInside(META_DIR, `${receiptId}.json`);
  if (!metaPath || !fs.existsSync(metaPath)) {
    res.status(404).json({ error: 'Receipt not found.' });
    return;
  }

  try {
    const meta = JSON.parse(fs.readFileSync(metaPath, 'utf-8')) as {
      ownerUid: string;
      storedName: string;
      mimeType: string;
      originalName: string;
    };

    if (!req.user!.isAdmin && meta.ownerUid !== req.user!.uid) {
      res.status(403).json({ error: 'You do not have permission to view this receipt.' });
      return;
    }

    const filePath = resolveInside(RECEIPTS_DIR, meta.storedName);
    if (!filePath || !fs.existsSync(filePath)) {
      res.status(404).json({ error: 'Receipt file is unavailable.' });
      return;
    }

    res.setHeader('Content-Type', meta.mimeType);
    res.setHeader('Cache-Control', 'private, no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader(
      'Content-Disposition',
      `inline; filename="${sanitizeFileName(meta.originalName)}"`
    );
    fs.createReadStream(filePath).pipe(res);
  } catch {
    res.status(500).json({ error: 'Unable to read receipt.' });
  }
});

// Send registration acknowledgement email (authenticated owner or admin)
app.post(
  '/api/emails/acknowledgement',
  requireVerifiedUser,
  async (req: AuthedRequest, res: Response) => {
    const parsed = acknowledgementSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid acknowledgement payload.' });
      return;
    }
    const data = parsed.data;
    if (!req.user!.isAdmin && data.email.toLowerCase() !== req.user!.email) {
      res.status(403).json({ error: 'Cannot send acknowledgement to a different email.' });
      return;
    }

    if (!isSmtpConfigured()) {
      res.json({
        sent: false,
        configured: false,
        status: 'smtp_unconfigured',
        message: 'SMTP is not configured yet. Configure SMTP_* variables to enable email delivery.',
      });
      return;
    }

    try {
      const transporter = createTransporter();
      const from = process.env.SMTP_FROM || process.env.SMTP_USER;
      await transporter.sendMail({
        from,
        to: data.email,
        subject: `IWCMPQC 2027 — Registration Acknowledgement (${data.registrationId})`,
        text: [
          `Dear ${data.fullName},`,
          '',
          'Thank you for submitting your registration for IWCMPQC 2027.',
          `Registration ID: ${data.registrationId}`,
          `Category: ${data.category}`,
          `Registration Type: ${data.registrationType}`,
          `Amount Payable: INR ${data.amountPayable.toLocaleString('en-IN')}`,
          data.utrReference ? `Transaction Reference / UTR: ${data.utrReference}` : '',
          data.paymentDate ? `Payment Date: ${data.paymentDate}` : '',
          'Status: Payment Submitted (Pending Verification)',
          '',
          'Your bank transfer proof will be verified by the organizing committee. You will receive a confirmation email once approved.',
          '',
          'Organizing Secretariat — IWCMPQC 2027',
          'CMMQC, GRI Dindigul & Department of Mathematics, CUSAT Kochi',
          'Email: icmpqc2027@gmail.com',
        ]
          .filter(Boolean)
          .join('\n'),
        html: `
          <div style="font-family: Arial, sans-serif; color: #142033; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0;">
            <div style="background: #081833; color: #ffffff; padding: 20px 24px;">
              <h2 style="margin: 0; font-size: 20px;">IWCMPQC 2027</h2>
              <p style="margin: 6px 0 0; font-size: 12px; color: #7fe0ea;">Registration Acknowledgement</p>
            </div>
            <div style="padding: 24px;">
              <p>Dear ${escapeHtml(data.fullName)},</p>
              <p>Thank you for registering for the International Workshop and Conference on Mathematical Models for Post-Quantum Cryptography and its Applications (22–27 February 2027).</p>
              <table style="width: 100%; border-collapse: collapse; margin: 16px 0; font-size: 14px;">
                <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; color: #4a5b75;">Registration ID</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">${escapeHtml(data.registrationId)}</td></tr>
                <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; color: #4a5b75;">Participant Category</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(data.category)}</td></tr>
                <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; color: #4a5b75;">Registration Type</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(data.registrationType)}</td></tr>
                <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; color: #4a5b75;">Amount Payable</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">INR ${escapeHtml(data.amountPayable.toLocaleString('en-IN'))}</td></tr>
                ${data.utrReference ? `<tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; color: #4a5b75;">Transaction / UTR</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(data.utrReference)}</td></tr>` : ''}
                <tr><td style="padding: 8px; color: #4a5b75;">Status</td><td style="padding: 8px; font-weight: bold; color: #0e6e78;">Payment Submitted (Pending Verification)</td></tr>
              </table>
              <p style="font-size: 13px; color: #4a5b75;">Our organizing team will verify your bank transfer and send an official confirmation email once approved.</p>
              <p style="font-size: 12px; color: #64748b; margin-top: 24px;">IWCMPQC 2027 Secretariat · icmpqc2027@gmail.com</p>
            </div>
          </div>
        `,
      });
      res.json({ sent: true, configured: true, status: 'sent' });
    } catch {
      res.status(500).json({
        sent: false,
        configured: true,
        status: 'failed',
        error: 'Failed to send acknowledgement email.',
      });
    }
  }
);

// Send admin payment verification/confirmation email (Admin only)
app.post(
  '/api/emails/confirmation',
  requireVerifiedUser,
  requireAdmin,
  async (req: AuthedRequest, res: Response) => {
    const parsed = confirmationSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid confirmation payload.' });
      return;
    }
    const data = parsed.data;

    if (!isSmtpConfigured()) {
      res.json({
        sent: false,
        configured: false,
        status: 'smtp_unconfigured',
        message: 'SMTP is not configured yet. Configure SMTP_* variables to enable email delivery.',
      });
      return;
    }

    try {
      const transporter = createTransporter();
      const from = process.env.SMTP_FROM || process.env.SMTP_USER;
      const subjectPrefix =
        data.status === 'Confirmed'
          ? 'Payment Confirmed'
          : data.status === 'Rejected'
            ? 'Payment Verification Update'
            : 'Payment Under Verification';

      await transporter.sendMail({
        from,
        to: data.email,
        subject: `IWCMPQC 2027 — ${subjectPrefix} (${data.registrationId})`,
        text: [
          `Dear ${data.fullName},`,
          '',
          `Your IWCMPQC 2027 registration payment status has been updated to: ${data.status}.`,
          `Registration ID: ${data.registrationId}`,
          `Participant Category: ${data.category}`,
          `Registration Type: ${data.registrationType}`,
          `Amount Paid: INR ${data.amountPaid.toLocaleString('en-IN')}`,
          data.adminRemarks ? `Remarks: ${data.adminRemarks}` : '',
          '',
          'Organizing Secretariat — IWCMPQC 2027',
          'Email: icmpqc2027@gmail.com',
        ]
          .filter(Boolean)
          .join('\n'),
        html: `
          <div style="font-family: Arial, sans-serif; color: #142033; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0;">
            <div style="background: #081833; color: #ffffff; padding: 20px 24px;">
              <h2 style="margin: 0; font-size: 20px;">IWCMPQC 2027</h2>
              <p style="margin: 6px 0 0; font-size: 12px; color: #7fe0ea;">${escapeHtml(subjectPrefix)}</p>
            </div>
            <div style="padding: 24px;">
              <p>Dear ${escapeHtml(data.fullName)},</p>
              <p>Your registration payment status has been updated by the organizing committee.</p>
              <table style="width: 100%; border-collapse: collapse; margin: 16px 0; font-size: 14px;">
                <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; color: #4a5b75;">Participant Name</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(data.fullName)}</td></tr>
                <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; color: #4a5b75;">Registration ID</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">${escapeHtml(data.registrationId)}</td></tr>
                <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; color: #4a5b75;">Registration Category</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(data.category)}</td></tr>
                <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; color: #4a5b75;">Registration Type</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(data.registrationType)}</td></tr>
                <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; color: #4a5b75;">Amount Paid</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">INR ${escapeHtml(data.amountPaid.toLocaleString('en-IN'))}</td></tr>
                <tr><td style="padding: 8px; color: #4a5b75;">Confirmation Status</td><td style="padding: 8px; font-weight: bold; color: ${data.status === 'Confirmed' ? '#047857' : '#be123c'};">${escapeHtml(data.status)}</td></tr>
              </table>
              ${data.adminRemarks ? `<p style="background: #f4f7fa; padding: 12px; font-size: 13px; border: 1px solid #e2e8f0;"><strong>Organizer Remarks:</strong> ${escapeHtml(data.adminRemarks)}</p>` : ''}
              <p style="font-size: 12px; color: #64748b; margin-top: 24px;">IWCMPQC 2027 Secretariat · icmpqc2027@gmail.com</p>
            </div>
          </div>
        `,
      });
      res.json({ sent: true, configured: true, status: 'sent' });
    } catch {
      res.status(500).json({
        sent: false,
        configured: true,
        status: 'failed',
        error: 'Failed to send confirmation email.',
      });
    }
  }
);

// Mount Vite middleware in dev, or serve dist/ in production
const PORT = Number(process.env.PORT || '3000');
const isProd = process.env.NODE_ENV === 'production';

async function startServer() {
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`IWCMPQC 2027 server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server failed to start:', err);
  process.exit(1);
});
