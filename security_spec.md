# Security Specification — IWCMPQC 2027 Registration & Payment System

## Data Invariants
1. **Verified Ownership & PII Isolation**: Every registration document stores `ownerUid` matching `request.auth.uid` and `ownerEmail` matching `request.auth.token.email` with `email_verified == true`. Only the owner or a verified administrator may read a registration document.
2. **Exact Brochure Fee Integrity**: `amountPayable` is strictly checked against the official brochure matrix inside `firestore.rules` (e.g., Students Both = ₹1,500, Faculty Both = ₹4,500, never summed dynamically).
3. **No Self-Confirmation**: Initial `create` MUST set `status == 'Pending Payment'`, `adminRemarks == ''`, and `verifiedBy == ''`. Owners can transition only to `'Payment Submitted'` (from `'Pending Payment'` or `'Rejected'`), never to `'Under Verification'`, `'Confirmed'`, or `'Rejected'`.
4. **Terminal State Lock**: Once `status == 'Confirmed'`, only a verified administrator can modify the document.
5. **Duplicate Prevention**: Creating `/registrations/{registrationId}` requires atomically creating `/registrationKeys/{ownerUid}__{registrationTypeSlug}` via `existsAfter()`.
6. **Immutable Financial & Identity Fields**: `registrationId`, `ownerUid`, `ownerEmail`, `category`, `registrationType`, `registrationTypeSlug`, `day3SubCategory`, `amountPayable`, and `createdAt` cannot be modified after creation.
7. **Strict Timestamps**: `createdAt == request.time` on create; `updatedAt == request.time` on create and update.
8. **Admin Verification**: `isAdmin()` requires `request.auth.token.email_verified == true` and either the bootstrapped verified admin email (`aksharang5@gmail.com`) or an existing `/admins/{request.auth.uid}` document.

## The "Dirty Dozen" Adversarial Payloads
1. **Self-Confirmation on Create**: Creating a registration with `status: "Confirmed"`. -> **DENY**
2. **Fee Tampering**: Faculty / Industrialists selecting `Both Workshop and Conference` with `amountPayable: 1`. -> **DENY**
3. **Added Sum Fee Mistake**: Students selecting `Both Workshop and Conference` with `amountPayable: 2000` (500+1500) instead of brochure `1500`. -> **DENY**
4. **Identity Spoofing**: Setting `ownerUid` to another user's UID. -> **DENY**
5. **Email Spoofing**: Matching admin email with `email_verified: false`. -> **DENY**
6. **Shadow Field Injection**: Adding ghost field `isPaid: true` on create or update. -> **DENY**
7. **Owner Status Escalation**: Owner updating `status` from `Payment Submitted` to `Confirmed`. -> **DENY**
8. **Owner Modifying Remarks**: Owner editing `adminRemarks` or `verifiedBy`. -> **DENY**
9. **Terminal State Tampering**: Owner modifying UTR or receipt after `status == 'Confirmed'`. -> **DENY**
10. **PII Blanket Scraping**: Non-admin user issuing `list` on `/registrations` without `ownerUid == request.auth.uid`. -> **DENY**
11. **ID Poisoning**: Document ID containing invalid characters or exceeding 128 bytes. -> **DENY**
12. **Duplicate Registration Bypass**: Creating a second registration for the same `ownerUid` and `registrationTypeSlug` without an unused atomic `/registrationKeys/{keyId}` lock. -> **DENY**
