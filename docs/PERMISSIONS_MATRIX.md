# FitCore Gym — Permissions Matrix

**Status:** Final for v1 (staff-only)  
**Applies to:** `User.role` — `OWNER`, `MANAGER`, `RECEPTIONIST`, `TRAINER`  
**Enforced by:** Server-side authorization (`requirePermission`) and service-level record rules

Permissions use `resource.action` names. Roles are fixed; there are no custom roles, per-user overrides, or `Role`/`Permission`/`UserRole`/`RolePermission` tables in v1.

## 1. Role summary

| Role             | Scope                                                                                              |
| ---------------- | -------------------------------------------------------------------------------------------------- |
| **OWNER**        | Full access, including staff management, refunds, and the audit log.                              |
| **MANAGER**      | Day-to-day operations, financial visibility, reports, attendance corrections, and payment voids.   |
| **RECEPTIONIST** | Front-desk operations: members, memberships, payments, attendance, and enquiries. No refunds/voids, expenses, reports, or staff management. |
| **TRAINER**      | Non-financial dashboard access only in v1. Member/attendance/class access is deferred until trainer assignments and classes exist. |

The member portal and a `MEMBER` role are postponed to a future release.

## 2. Permission matrix

### Staff, dashboard, and audit

| Permission              | Owner | Manager | Receptionist | Trainer |
| ----------------------- | ----- | ------- | ------------ | ------- |
| `staff.read`            | Yes   | Yes     | No           | No      |
| `staff.manage`          | Yes   | No      | No           | No      |
| `audit.read`            | Yes   | No      | No           | No      |
| `dashboard.view`        | Yes   | Yes     | Yes          | Yes     |
| `reports.view`          | Yes   | Yes     | No           | No      |
| `reports.financial.view`| Yes   | Yes     | No           | No      |
| `data.export`           | Yes   | Yes     | No           | No      |

### Members and memberships

| Permission                | Owner | Manager | Receptionist | Trainer |
| ------------------------- | ----- | ------- | ------------ | ------- |
| `members.read`            | Yes   | Yes     | Yes          | No      |
| `members.create`          | Yes   | Yes     | Yes          | No      |
| `members.update`          | Yes   | Yes     | Yes          | No      |
| `members.status.update`   | Yes   | Yes     | No           | No      |
| `plans.read`              | Yes   | Yes     | Yes          | No      |
| `plans.manage`            | Yes   | Yes     | No           | No      |
| `memberships.read`        | Yes   | Yes     | Yes          | No      |
| `memberships.create`      | Yes   | Yes     | Yes          | No      |
| `memberships.freeze`      | Yes   | Yes     | No           | No      |
| `memberships.cancel`      | Yes   | Yes     | No           | No      |

### Payments and attendance

| Permission            | Owner | Manager | Receptionist | Trainer |
| --------------------- | ----- | ------- | ------------ | ------- |
| `payments.read`       | Yes   | Yes     | Yes          | No      |
| `payments.create`     | Yes   | Yes     | Yes          | No      |
| `payments.void`       | Yes   | Yes     | No           | No      |
| `payments.refund`     | Yes   | No      | No           | No      |
| `attendance.read`     | Yes   | Yes     | Yes          | No      |
| `attendance.checkin`  | Yes   | Yes     | Yes          | No      |
| `attendance.checkout` | Yes   | Yes     | Yes          | No      |
| `attendance.correct`  | Yes   | Yes     | No           | No      |

### Enquiries and expenses

| Permission           | Owner | Manager | Receptionist | Trainer |
| -------------------- | ----- | ------- | ------------ | ------- |
| `enquiries.read`     | Yes   | Yes     | Yes          | No      |
| `enquiries.create`   | Yes   | Yes     | Yes          | No      |
| `enquiries.update`   | Yes   | Yes     | Yes          | No      |
| `enquiries.convert`  | Yes   | Yes     | Yes          | No      |
| `expenses.read`      | Yes   | Yes     | No           | No      |
| `expenses.create`    | Yes   | Yes     | No           | No      |
| `expenses.update`    | Yes   | Yes     | No           | No      |

## 3. Permission meanings and rules

### Staff and authorization

- `staff.read`: view the staff directory and role/active status. Does not expose password hashes.
- `staff.manage`: create staff accounts, update staff details/role, deactivate/reactivate staff, and perform administrative password resets. Only `OWNER` has this permission.
  - An `OWNER` cannot deactivate or demote the last active `OWNER`.
  - A staff user cannot deactivate themselves.
  - Password reset/email verification self-service is deferred; administrative resets are allowed.
- `audit.read`: read the audit log. Audit records are append-only and must not be edited or deleted through the app.
- `dashboard.view`: view a non-financial operational dashboard. Financial summaries require `reports.financial.view`; services must shape dashboard data by permission.
- `reports.view`: view operational reports (memberships, attendance, enquiries).
- `reports.financial.view`: view financial dashboard summaries and collection/revenue/outstanding/expense reports.
- `data.export`: export records that the user can already read. Exports must not bypass record-level or field-level authorization.

### Members and memberships

- `members.read`: view member profiles and history.
- `members.create`: register a member. Duplicate phone/email warnings do not block creation.
- `members.update`: edit member profile fields. This does not include changing member status.
- `members.status.update`: deactivate, reactivate, block, or unblock a member. Blocked members cannot check in. Members are never hard-deleted.
- `plans.read`: view active/inactive membership plans for assignment and reference.
- `plans.manage`: create, update, and activate/deactivate membership plans. Changing a plan never changes historical memberships.
- `memberships.read`: view memberships and expiry information.
- `memberships.create`: assign a plan to a member and renew memberships. Renewals create a new `Membership` record from the current expiry according to the agreed renewal policy; old records are preserved.
- `memberships.freeze`: freeze/unfreeze a membership and apply the agreed expiry extension policy.
- `memberships.cancel`: cancel a membership immediately. No automatic prorated refund is created.

### Payments and attendance

- `payments.read`: view payment history, balances, and printable receipts. Outstanding balances are calculated server-side.
- `payments.create`: record a payment against a membership. Must use decimal-safe arithmetic, reject non-positive amounts, reject overpayments, and support idempotency.
- `payments.void`: mark an incorrect payment as `VOIDED` with an audit entry. The original payment record is preserved.
- `payments.refund`: record a `PaymentRefund` without editing or deleting the original payment. `OWNER` only in v1; refunds cannot exceed the refundable amount and require an audit entry.
- `attendance.read`: view attendance history and daily attendance.
- `attendance.checkin`: check in an eligible member. The service enforces active status, active non-expired/non-frozen/non-cancelled membership, and one open visit per member.
- `attendance.checkout`: close an open visit by setting `checkOutAt`. The service enforces checkout time not earlier than check-in.
- `attendance.correct`: correct attendance timestamps/records with an audit entry. Corrections never silently overwrite history without an audit record.

### Enquiries and expenses

- `enquiries.read`: view enquiries and conversion history.
- `enquiries.create`: create manual enquiries from walk-ins, phone, WhatsApp, or social media.
- `enquiries.update`: update status, follow-up date (`followUpAt`), and staff notes. The separate follow-up timeline is deferred.
- `enquiries.convert`: convert an enquiry into a member transactionally. The original enquiry is preserved and linked by `convertedMemberId`; one member cannot be claimed by multiple enquiries.
- `expenses.read`: view expense history and summaries.
- `expenses.create`: record a business expense.
- `expenses.update`: correct an expense with an audit entry. Expenses are never hard-deleted.

## 4. Cross-cutting enforcement rules

1. Every protected Server Action, Route Handler, and service operation must authenticate the user and call `requirePermission("resource.action")` on the server.
2. An inactive staff account (`User.isActive = false`) is denied at login and must be rejected on the next authenticated request, even if its JWT has not expired.
3. UI hiding is only for usability. It never replaces server-side permission checks.
4. Record-level rules are checked after action permissions. A permission does not grant access to records the role cannot see.
5. Passing a permission check does not bypass Zod validation, database constraints, transactions, idempotency, or business rules.
6. Financial changes (`payments.void`, `payments.refund`), attendance corrections, staff changes, and other important actions must write an `AuditLog` entry.
7. Business records are preserved: deactivate/void/cancel instead of hard-deleting members, memberships, payments, refunds, expenses, enquiries, attendances, or audit logs.
8. Denials return the documented error codes: `UNAUTHENTICATED` when not logged in, `FORBIDDEN` when logged in without permission.
9. Only `OWNER` can manage staff, issue refunds, and read audit logs.
10. `TRAINER` has no member, membership, payment, attendance, enquiry, or expense permissions in v1. Trainer assignments/classes and assigned-member visibility are Release 2 scope.

## 5. Deferred permissions

These are not implemented in v1 and must not be seeded or checked until their features are approved:

- `settings.manage` — configurable gym settings
- `notifications.*` — in-app/email notifications
- `portal.*` / member role — member portal self-service

## 6. Implementation notes

- Authorization should resolve permissions from the fixed `Role` mapping in server-side code. Recommended shape: a `PERMISSIONS` constant and a `ROLE_PERMISSIONS: Record<Role, readonly Permission[]>` map, with `hasPermission(role, permission)` and `requirePermission(permission)` helpers.
- Any change to this matrix is a requirements change: update this document first, then code and tests.
