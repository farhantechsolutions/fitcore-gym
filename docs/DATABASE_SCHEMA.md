# FitCore Gym — Database Schema

## 1. Overview

**Database:** PostgreSQL 15+ (Neon)  
**ORM:** Prisma 8 (`@prisma/orm-postgres`)  
**Data contract:** `src/prisma/contract.prisma` (emits `contract.json` and `contract.d.ts`)  
**CLI config:** `prisma.config.ts`  
**Runtime client:** `src/prisma/db.ts`  
**Authentication:** Auth.js — Credentials provider, JWT sessions, staff-only

Prisma 8 is contract-first. `src/prisma/contract.prisma` is the source of truth for tables, relations, enums, indexes, checks, and constraints. `contract.json` and `contract.d.ts` are generated artifacts and must never be edited by hand. Application code uses `db` from `@/src/prisma/db` (`db.orm.public.<Model>` or `db.sql.public.<table>`) on the server only.

The initial application is for **gym staff** managing daily operations at a single location. The member portal is deliberately deferred.

### Prisma 8 conventions

- The first line of `contract.prisma` is `// use prisma-8`.
- `prisma.config.ts` uses the envelope form `definePrismaConfig({ orm: ormConfig({...}) })`; `DATABASE_URL` comes from `.env`.
- IDs use `Uuid @id @onCreate(uuid(7))`; do not use `@default(uuid())`.
- Money uses `Decimal(precision: 12, scale: 2)` (PostgreSQL `numeric(12,2)`). Prisma 8 returns decimal text, never JS numbers; never convert money to floating point.
- Timestamps use `DateTime @default(now()) @onCreate(now())` and `temporal.UpdatedAt`.
- Enums use `@@type("pg/text@1")` with explicit members (PostgreSQL `text` plus generated `CHECK` constraints).
- Both sides of every relation are declared explicitly; deletion behavior is set with `onDelete`.
- Partial indexes use `@@index(..., unique: true, where: sql\`...\`)`; data checks use `@@check(expression: sql\`...\`, name: "...")`.
- Gym operations use the `Asia/Karachi` timezone; currency is PKR.

### Design principles

1. Staff login (`User`) is separate from gym customers (`Member`).
2. One member can have many memberships over time; plans are separate from memberships.
3. Agreed membership price is stored on `Membership` so later plan-price changes do not rewrite history.
4. Payments and refunds are preserved as financial history; balances are calculated, not stored.
5. Member, payment, and attendance history is never cascade-deleted.
6. One open attendance visit per member is enforced by a partial unique index.
7. Keep the schema small and add future-release models when their features are built.

---

## 2. Authentication and authorization

### User

**Why it exists:** Staff login accounts. Staff are created by an authorized worker; there is no public signup.

**Key fields:** `id`, `name`, `email` (unique), `passwordHash` (not null), `role`, `isActive`, `createdAt`, `updatedAt`.

**Role enum:** `OWNER`, `MANAGER`, `RECEPTIONIST`, `TRAINER`.

**Design:**

- Auth.js Credentials provider + JWT sessions. Passwords are hashed; plaintext passwords are never stored.
- Permissions are derived from the fixed `Role` enum in server-side authorization code. There are no `Role`, `Permission`, `UserRole`, or `RolePermission` tables.
- There is no Auth.js adapter and therefore no `Account`, `Session`, or `VerificationToken` models.
- Password reset and email verification are postponed to a later release; v1 has no email-delivery or token infrastructure. Staff accounts are created by an owner/manager and passwords can be reset administratively.
- Disabled staff (`isActive = false`) are rejected during login and authorization checks.
- `Member.userId` is an optional one-to-one link reserved for a future member portal. A member can exist without a login account.

---

## 3. Core models

### Member

**Why it exists:** Stores gym customer information and history. A `Member` is a business record, not a login.

**Key fields:** `id`, `memberCode` (unique), `userId` (optional unique), `firstName`, `lastName`, `email`, `phone`, `dateOfBirth`, `gender`, `photoUrl`, `address`, `emergencyContactName`, `emergencyContactPhone`, `status`, `notes`, timestamps.

**Status enum:** `ACTIVE`, `INACTIVE`, `BLOCKED`.

**Relationships & indexes:** Optional one-to-one `User` (`onDelete: SetNull`), one-to-many `Membership` and `Attendance`, optional conversion source `Enquiry`. Indexes on `phone`, `email`, and `status`. Phone/email are not globally unique because family members may share contact details.

A member's membership expiry does not automatically change the member's own status.

### MembershipPlan

**Why it exists:** Reusable membership packages with standard duration and price.

**Key fields:** `id`, `name` (unique), `description`, `durationValue`, `durationUnit`, `price`, `isActive`, timestamps.

**Enums:** `DurationUnit` = `DAY`, `WEEK`, `MONTH`, `YEAR`.

**Checks:** `durationValue > 0`, `price >= 0`. Existing memberships are unaffected by later plan edits.

### Membership

**Why it exists:** A specific membership purchased by a member, including its historical price and dates.

**Key fields:** `id`, `memberId`, `planId`, `agreedPrice`, `startDate`, `endDate`, `status`, `notes`, `createdById`, timestamps.

**Status enum:** `ACTIVE`, `FROZEN`, `CANCELLED`. Expiry is derived from `endDate` rather than stored as a status.

**Relationships & indexes:** Belongs to `Member`, `MembershipPlan`, and creating `User` (`onDelete: Restrict` throughout). Has many `MembershipFreeze` and `Payment` records. Indexes on `memberId` and `(status, endDate)`; foreign-key indexes are generated for `planId` and `createdById`.

**Checks:** `agreedPrice >= 0`, `endDate > startDate`. Renewals create a new membership; they never overwrite the previous one.

### MembershipFreeze

**Why it exists:** Preserves freeze periods for a membership (PRD FR-MSHIP-07) and supports expiry extension and history.

**Key fields:** `id`, `membershipId`, `startDate`, `endDate`, `reason`, `createdById`, timestamps.

**Relationships & checks:** Belongs to `Membership` and creating `User` (`onDelete: Restrict`). Index on `membershipId`. Check enforces `endDate IS NULL OR endDate >= startDate`.

### Payment

**Why it exists:** Records money received against a membership, including partial payments.

**Key fields:** `id`, `membershipId`, `amount`, `method`, `reference`, `status`, `receivedAt`, `recordedById`, `idempotencyKey` (unique), `notes`, `createdAt`.

**Enums:** `PaymentMethod` = `CASH`, `BANK_TRANSFER`, `JAZZCASH`, `EASYPAISA`; `PaymentStatus` = `COMPLETED`, `VOIDED`.

**Relationships & indexes:** Belongs to `Membership` and recording `User` (`onDelete: Restrict`). Has many `PaymentRefund` records. Indexes on `membershipId` and `receivedAt`.

**Checks:** `amount > 0`. Idempotency keys prevent duplicate submissions.

### PaymentRefund

**Why it exists:** Records refunds without modifying or deleting the original payment (PRD FR-PAY-08/10).

**Key fields:** `id`, `paymentId`, `amount`, `reason`, `refundedAt`, `recordedById`, `createdAt`.

**Relationships & checks:** Belongs to `Payment` and recording `User` (`onDelete: Restrict`). Index on `paymentId`. Check enforces `amount > 0`. Service logic must reject refunds that exceed the payment's remaining refundable amount.

### Attendance

**Why it exists:** Records manual member check-ins and visit history.

**Key fields:** `id`, `memberId`, `checkInAt`, `checkOutAt` (nullable for future checkout support), `checkInById`, `notes`, `createdAt`.

**Relationships & indexes:** Belongs to `Member` and check-in `User` (`onDelete: Restrict`). Indexes on `memberId` and `checkInAt`.

**Constraints:** A partial unique index prevents more than one open visit per member:

```prisma
@@index([memberId], unique: true, where: sql`"checkOutAt" IS NULL`, name: "Attendance_open_visit_unique")
```

A check enforces `checkOutAt IS NULL OR checkOutAt >= checkInAt`. Eligibility rules (active, non-expired, non-frozen, non-cancelled, non-blocked) are enforced in service code and under concurrency.

### Enquiry

**Why it exists:** Stores public website enquiries, free-trial requests, and manually entered leads through conversion.

**Key fields:** `id`, `kind`, `name`, `email`, `phone`, `source`, `status`, `interest`, `message`, `preferredTime`, `followUpAt`, `notes`, `convertedMemberId` (unique), timestamps.

**Enums:**

- `EnquiryKind`: `ENQUIRY`, `FREE_TRIAL`
- `EnquirySource`: `WEBSITE`, `WALK_IN`, `PHONE`, `WHATSAPP`, `SOCIAL_MEDIA`, `REFERRAL`, `OTHER`
- `EnquiryStatus`: `NEW`, `CONTACTED`, `INTERESTED`, `CONVERTED`, `LOST`

**Relationships & indexes:** Optional one-to-one link to the resulting `Member` (`onDelete: SetNull`); the unique constraint prevents one member being claimed by multiple enquiries. Indexes on `status`, `source`, `followUpAt`, and `createdAt`.

`message` holds the customer's original message; `notes` holds staff follow-up notes; `followUpAt` is the next follow-up date. The original enquiry remains after conversion.

### Expense

**Why it exists:** Basic business expense tracking (not a full accounting ledger).

**Key fields:** `id`, `title`, `description`, `category`, `amount`, `expenseDate`, `recordedById`, timestamps.

**Category enum:** `RENT`, `UTILITIES`, `EQUIPMENT`, `MAINTENANCE`, `SALARIES`, `MARKETING`, `OTHER`.

**Relationships & indexes:** Belongs to recording `User` (`onDelete: Restrict`). Indexes on `expenseDate` and `category`. Check enforces `amount > 0`.

### AuditLog

**Why it exists:** Records important staff actions, including financial changes, permission changes, and attendance corrections (PRD FR-SET-02/03).

**Key fields:** `id`, `userId`, `action`, `entityType`, `entityId`, `metadata`, `createdAt`.

**Relationships & indexes:** Optional `User` (`onDelete: SetNull`), which preserves the log if a user record is removed. Indexes on `userId`, `(entityType, entityId)`, and `createdAt`. Audit records are append-only and must not be casually edited or deleted.

---

## 4. Relationships

```text
User ──< Membership (createdBy)
User ──< MembershipFreeze (createdBy)
User ──< Payment (recordedBy)
User ──< PaymentRefund (recordedBy)
User ──< Attendance (checkInBy)
User ──< Expense (recordedBy)
User ──< AuditLog
User ──0..1 Member (optional future portal link)

Member ──< Membership
MembershipPlan ──< Membership
Membership ──< MembershipFreeze
Membership ──< Payment
Payment ──< PaymentRefund
Member ──< Attendance
Enquiry ──0..1 Member (convertedMember)
```

---

## 5. Financial and deletion rules

- Outstanding balance is calculated server-side: `agreedPrice - completed payments + refunds` (voided payments excluded). Do not store a manually editable balance.
- Payment, refund, membership, and attendance mutations that span tables run in a transaction.
- Use decimal-safe arithmetic or SQL aggregates; never convert `Decimal` values to JS floats.
- Avoid hard deletes for members, memberships, payments, refunds, expenses, enquiries, and audit logs. Deactivate/archive instead.
- `onDelete: Restrict` protects historical business relationships; no business history is cascade-deleted. Optional links (`Member.user`, `Enquiry.convertedMember`, `AuditLog.user`) set null.
- Validate all amounts and dates on the server; database checks are the final safety net.

---

## 6. Deliberately postponed

| Model / feature | Decision | Reason |
| --- | --- | --- |
| `Account`, `Session`, `VerificationToken` | Removed | Credentials + JWT needs no Auth.js adapter; no OAuth in v1. |
| `PasswordResetToken`, password reset, email verification | Postponed | Not needed for staff-only v1; avoids email delivery and token infrastructure. Add with the later self-service account update. |
| `Role`, `Permission`, `UserRole`, `RolePermission` | Removed | Replaced by the fixed `Role` enum and permissions in server code. |
| `FollowUp` | Folded into `Enquiry` | Initial version keeps next follow-up date and staff notes on the enquiry; a full timeline can be added later. |
| `Notification` | Postponed | Dashboard expiry/enquiry lists cover initial staff needs; in-app/email delivery can be added with the notification feature. |
| `GymSetting` | Postponed | Single location, fixed PKR currency and `Asia/Karachi` timezone; public content lives in site content until settings are configurable. |
| Member portal and `MEMBER` role | Postponed | Initial release is staff-only; `Member.userId` is kept ready for future login linking. |
| Trainer profiles/assignments, classes/bookings, QR attendance, payroll, inventory, multi-branch | Postponed | Release 2/3 scope. |

---

## 7. Prisma 8 workflow and current status

The simplified 11-model contract is emitted (`contract.json` and `contract.d.ts` are current) and type-checks. The migration has been planned and applied:

- `migrations/app/20261217T0649_baseline` — baseline of the initial 22-table schema.
- `migrations/app/20261217T0650_simplify_schema` — simplification to 11 models.

`pnpm prisma db verify` passes against the Neon database and `pnpm prisma migration status` reports up to date. No database reset or `db update` was used.

For future contract changes:

```bash
pnpm prisma contract emit
pnpm prisma migration plan --name <slug>
pnpm prisma db migrate
pnpm prisma db verify
```

Use `pnpm prisma contract emit` (or `pnpm contract:emit`) after contract edits. Never edit emitted files by hand, and never reset/drop a database to resolve drift. Data backfills/conversions belong in `migration.ts` via `dataTransform`, not in `rawSql` inserts/updates/deletes. Use `db update` only for local/disposable databases, never on production/Neon.
