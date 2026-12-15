# FitCore Gym — Application Interface Specification

## 1. Overview

This document defines how the different parts of FitCore Gym communicate with each other.

It covers:

- Server Components and data fetching.
- Server Actions and data mutations.
- Route Handlers and external HTTP endpoints.
- Application services and business logic.
- Authentication and authorization.
- Input validation.
- Cache Components and cache invalidation.
- Error handling.
- Pagination, filtering and search.
- Security and data protection.

### Technology stack

| Area                  | Technology                   |
| --------------------- | ---------------------------- |
| Application framework | Next.js 16 App Router        |
| Rendering and caching | Cache Components             |
| Authentication        | Auth.js                      |
| Database              | PostgreSQL                   |
| ORM                   | Prisma                       |
| Validation            | Zod                          |
| Forms                 | React Hook Form              |
| UI                    | React, TypeScript, shadcn/ui |

### Next.js configuration

Cache Components must be enabled:

```ts
// next.config.ts

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
};

export default nextConfig;
```

---

# 2. Application architecture

FitCore Gym will use a modular monolith architecture.

We will not create a separate Express backend for the initial version.

Next.js will handle the application interface, server-side operations and HTTP endpoints.

### Application flow

```text
                  Next.js 16
                      |
          +-----------+-----------+
          |           |           |
     Server       Server       Route
   Components     Actions     Handlers
          |           |           |
          +-----------+-----------+
                      |
              Application Layer
                      |
              Business Services
                      |
              Repository / Data
                      |
                 Prisma ORM
                      |
                 PostgreSQL
```

### Main application modules

- Authentication and authorization
- Users and staff
- Members
- Memberships
- Payments
- Attendance
- Enquiries
- Expenses
- Notifications
- Reports
- Settings
- Audit logs

Each module should contain its own business logic and data-access responsibilities.

---

# 3. Server Components — Data fetching

## 3.1 Default approach

Server Components will be the default approach for reading data.

They can access application services directly without making an HTTP request to our own API.

Example:

```tsx
// app/(dashboard)/members/page.tsx

import { memberService } from "@/modules/members/member.service";

export default async function MembersPage() {
  const members = await memberService.getMembers();

  return <MembersTable members={members} />;
}
```

The service will use Prisma to retrieve the records.

```text
Members Page
     |
Member Service
     |
Prisma
     |
PostgreSQL
```

We should not create a Route Handler solely to fetch data for our own Server Component.

## 3.2 Server-side data access

Database queries should be placed inside the appropriate module.

Example structure:

```text
modules/
  members/
    member.service.ts
      member.repository.ts
      member.validation.ts
      member.types.ts
      member.actions.ts
```

Responsibilities:

- `member.service.ts`: Business operations and rules.
- `member.repository.ts`: Database queries through Prisma.
- `member.validation.ts`: Zod validation schemas.
- `member.types.ts`: Module-specific types.
- `member.actions.ts`: Server Actions exposed to the UI.

A repository layer is useful for keeping Prisma queries separate from business logic, but it should not become an unnecessary abstraction for every simple query.

## 3.3 Authentication in Server Components

Protected pages must authenticate the current user before displaying private information.

Example:

```tsx
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return <Dashboard />;
}
```

Authentication at the page level improves the user experience, but it is not sufficient security for mutations or sensitive data access.

Services must enforce authorization where necessary.

---

# 4. Server Actions — Data mutations

## 4.1 Purpose

Server Actions will be our primary interface for internal application mutations.

Examples:

- Create a member.
- Update a member.
- Assign a membership.
- Renew a membership.
- Freeze a membership.
- Record a payment.
- Record a refund.
- Check in a member.
- Create an enquiry.
- Record an expense.
- Mark a notification as read.

## 4.2 Server Action structure

Example:

```ts
// modules/members/member.actions.ts

"use server";

import { createMemberSchema } from "./member.validation";
import { memberService } from "./member.service";
import { requirePermission } from "@/lib/auth/authorization";

export async function createMemberAction(input: unknown) {
  const actor = await requirePermission("members.create");

  const parsed = createMemberSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      error: {
        code: "VALIDATION_ERROR",
        message: "Please check the submitted information.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
    };
  }

  const member = await memberService.createMember(parsed.data, actor.id);

  return {
    success: true,
    data: member,
  };
}
```

This is an illustrative structure. Production actions must also handle expected business errors and unexpected exceptions safely.

## 4.3 Server Action execution rules

Every protected Server Action must:

1. Authenticate the current user.
2. Check the required permission.
3. Validate all input using Zod.
4. Execute the appropriate business operation.
5. Use a database transaction when multiple related writes must succeed together.
6. Record important actions in the audit log.
7. Invalidate affected caches when necessary.
8. Return a predictable result.

Never rely on frontend validation or hidden buttons for security.

Server Actions are public-facing server entry points from a security perspective. They must independently enforce access control.

## 4.4 Action result convention

Expected result structure:

```ts
type ActionResult<T> =
  | {
      success: true;
      data: T;
    }
  | {
      success: false;
      error: {
        code: string;
        message: string;
        fieldErrors?: Record<string, string[]>;
      };
    };
```

Do not return raw Prisma objects containing sensitive information.

For example, never expose `passwordHash` in an action response.

---

# 5. Route Handlers — HTTP endpoints

## 5.1 Purpose

Route Handlers will be used when an actual HTTP endpoint is required.

We do not need a REST endpoint for every internal application operation.

Initial and planned HTTP endpoints:

| Method | Endpoint                 | Purpose                   |
| ------ | ------------------------ | ------------------------- |
| POST   | `/api/public/enquiries`  | Submit public enquiry     |
| POST   | `/api/public/free-trial` | Submit free trial request |
| GET    | `/api/health`            | Application health check  |

Future endpoints:

| Method | Endpoint                      | Purpose                                          |
| ------ | ----------------------------- | ------------------------------------------------ |
| POST   | `/api/v1/auth/...`            | External authentication integration, if required |
| GET    | `/api/v1/members`             | External/mobile member listing                   |
| GET    | `/api/v1/members/[id]`        | External/mobile member details                   |
| POST   | `/api/v1/attendance/check-in` | External attendance integration                  |
| POST   | `/api/webhooks/[provider]`    | External provider callbacks                      |

These future endpoints are not required for the initial web application.

## 5.2 Route Handler conventions

Each Route Handler must:

- Validate incoming request data.
- Authenticate requests when required.
- Check authorization.
- Return appropriate HTTP status codes.
- Avoid exposing internal errors.
- Apply rate limiting where appropriate.
- Use database transactions for critical operations.
- Protect external integrations against duplicate requests.

## 5.3 Public endpoints

Public enquiry and free-trial endpoints must include:

- Zod validation.
- Rate limiting.
- Spam protection.
- Basic abuse detection.
- Safe error messages.
- Input length restrictions.

Do not expose internal member or financial data through public endpoints.

## 5.4 Future mobile application

If we later build a React Native Expo application, Route Handlers can provide a versioned HTTP API.

The business services should remain independent of the web UI so that both the web application and mobile application can use the same business rules.

---

# 6. Application service layer

The service layer contains the actual business logic.

This is important because business rules should not be duplicated across Server Actions, Route Handlers and UI components.

### Example: Membership service

```text
Membership Service
    |
    +-- assignMembership()
    |
    +-- renewMembership()
    |
    +-- freezeMembership()
    |
    +-- unfreezeMembership()
    |
    +-- cancelMembership()
    |
    +-- getMembershipDetails()
```

### Example: Payment service

```text
Payment Service
    |
    +-- recordPayment()
    |
    +-- refundPayment()
    |
    +-- calculateBalance()
    |
    +-- getPaymentHistory()
    |
    +-- getRevenueSummary()
```

### Service responsibilities

- Enforce business rules.
- Coordinate database operations.
- Handle transactions.
- Prevent invalid state changes.
- Calculate financial values.
- Maintain historical records.
- Trigger relevant notifications.
- Return application-level results.

Services should not depend directly on React components or browser APIs.

---

# 7. Authentication and authorization

## 7.1 Authentication

Auth.js will handle the authentication process.

Initial authentication approach:

- Email and password.
- Credentials provider.
- Secure password hashing.
- JWT session strategy.
- Password reset through email.
- Staff accounts created by authorized staff.
- Member accounts created or invited when portal access is needed.

With Auth.js Credentials authentication, we will use JWT sessions. The Credentials provider does not automatically persist users through the adapter.

Prisma will manage our User records and password hashes.

The Prisma Adapter-compatible models can remain in the schema for future provider support, but we will not treat the Session table as the active session store for the initial Credentials login flow.

## 7.2 Authorization

We will implement custom RBAC.

Initial roles:

- OWNER
- MANAGER
- RECEPTIONIST
- TRAINER
- MEMBER

Permissions will be checked on the server.

Example:

```ts
await requirePermission("payments.create");
```

The authorization utility should:

1. Retrieve the authenticated user.
2. Confirm that the account is active.
3. Retrieve the user's assigned roles.
4. Resolve the permissions granted by those roles.
5. Check the required permission.
6. Return the authorized actor or reject the operation.

## 7.3 Record-level access

Permissions alone are not always sufficient.

For example:

- A member may view their own attendance history.
- A member must not view another member's payment history.
- A trainer may only view members assigned to them once trainer assignments are implemented.
- A receptionist may record payments but should not automatically have permission to issue refunds.

Services must enforce both action-level and record-level authorization.

## 7.4 Authorization matrix

The following is an initial permission baseline. Final permission assignments will be defined in `PERMISSIONS_MATRIX.md`.

| Operation          | Owner | Manager      | Receptionist | Trainer | Member      |
| ------------------ | ----- | ------------ | ------------ | ------- | ----------- |
| View dashboard     | Yes   | Yes          | Limited      | Limited | No          |
| Manage staff       | Yes   | Limited      | No           | No      | No          |
| Manage members     | Yes   | Yes          | Yes          | No      | No          |
| Manage memberships | Yes   | Yes          | Yes          | No      | No          |
| Record payments    | Yes   | Yes          | Yes          | No      | No          |
| Issue refunds      | Yes   | Configurable | No           | No      | No          |
| Manage attendance  | Yes   | Yes          | Yes          | Limited | Own records |
| Manage expenses    | Yes   | Yes          | No           | No      | No          |
| View reports       | Yes   | Yes          | Limited      | Limited | No          |
| Manage settings    | Yes   | Limited      | No           | No      | No          |

A member's own-portal permissions are distinct from staff permissions.

---

# 8. Cache Components and caching strategy

## 8.1 Cache Components configuration

We will use:

```ts
cacheComponents: true;
```

With Cache Components enabled, data is not automatically cached just because it is fetched in a Server Component.

We explicitly opt into caching using the `use cache` directive.

The main APIs we will use are:

- `use cache`
- `cacheLife()`
- `cacheTag()`
- `updateTag()`
- `revalidateTag()`
- `revalidatePath()`

## 8.2 Default caching policy

For FitCore Gym:

**Do not cache private, user-specific or frequently changing data by default.**

Examples:

- Member payment history.
- Outstanding balances.
- Member profiles.
- Attendance history.
- Current membership eligibility.
- Staff permissions.
- Sensitive dashboard financial information.

These should be retrieved using appropriately authorized, uncached server-side queries unless a specific, safe caching strategy is designed.

## 8.3 Suitable cache candidates

Some data can be cached:

| Data                           | Suggested approach       |
| ------------------------------ | ------------------------ |
| Public gym information         | Cache                    |
| Public membership plans        | Cache                    |
| Public trainer profiles        | Cache                    |
| Public class information       | Cache when implemented   |
| Static website content         | Cache                    |
| Frequently changing attendance | Avoid caching by default |
| Payment history                | Avoid caching by default |
| User permissions               | Avoid caching by default |

## 8.4 Example: Cached public membership plans

```ts
// modules/memberships/public-plan.queries.ts

import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/lib/prisma";

export async function getPublicMembershipPlans() {
  "use cache";

  cacheLife("hours");
  cacheTag("public-membership-plans");

  return prisma.membershipPlan.findMany({
    where: {
      isActive: true,
    },
    orderBy: {
      price: "asc",
    },
  });
}
```

This is appropriate because public membership plans do not contain private customer information.

## 8.5 Private data and runtime APIs

Do not read cookies, headers or other request-specific values inside a normal `use cache` scope.

Instead:

1. Read the authenticated user outside the cached function.
2. Perform authorization.
3. Pass only the necessary arguments into a cached function, if caching that data is demonstrably safe.
4. Never assume that a cache key automatically enforces access control.

For most private FitCore Gym queries, we will simply avoid caching.

## 8.6 Cache invalidation

When a mutation changes data, affected cached data must be invalidated.

We will prefer tag-based invalidation when possible.

### `updateTag()`

Use inside Server Actions when the user should immediately see their own changes.

Example:

```ts
"use server";

import { updateTag } from "next/cache";

export async function updateMembershipPlanAction(input: unknown) {
  // Authenticate and authorize.
  // Validate input.
  // Update the database.

  updateTag("public-membership-plans");

  return {
    success: true,
  };
}
```

### `revalidateTag()`

Use when stale-while-revalidate behavior is acceptable, including in Route Handlers.

Example:

```ts
import { revalidateTag } from "next/cache";

revalidateTag("public-membership-plans", "max");
```

### `revalidatePath()`

Use when a particular route needs revalidation and tag-based invalidation is not the better fit.

Example:

```ts
import { revalidatePath } from "next/cache";

revalidatePath("/dashboard/members");
```

### Cache invalidation guidelines

| Mutation                      | Potential cache invalidation |
| ----------------------------- | ---------------------------- |
| Update public membership plan | `public-membership-plans`    |
| Update public gym information | `public-gym-information`     |
| Update public trainer profile | `public-trainers`            |
| Create public announcement    | `public-announcements`       |

Private member, payment and attendance pages should normally retrieve fresh authorized data rather than depend on shared cached entries.

---

# 9. Module operation specifications

This section describes the main operations our application needs to support.

## 9.1 Members

Operations:

- Create member.
- Update member.
- Get member details.
- List members.
- Search members.
- Filter members by status.
- Deactivate member.
- Block member.
- View member history.
- Link a member to a User account.

Important rules:

- Member codes must be unique.
- Phone numbers should not automatically be globally unique.
- Deactivation must not delete membership or payment history.
- Only authorized staff can create or update members.
- Members may only access their own portal records.

## 9.2 Memberships

Operations:

- Create membership plan.
- Update membership plan.
- Activate/deactivate plan.
- Assign membership.
- Renew membership.
- Freeze membership.
- Unfreeze membership.
- Cancel membership.
- View membership details.
- List memberships.
- View expiry information.

Important rules:

- A membership must reference an existing member and plan.
- Store the agreed price at assignment time.
- Do not change historical membership prices when a plan changes.
- Renewal creates a new membership record.
- Check membership eligibility before attendance.
- Validate membership state transitions.
- Apply the agreed freeze and renewal policies consistently.

## 9.3 Payments

Operations:

- Record payment.
- View payment details.
- List payments.
- View membership payment history.
- Calculate outstanding balance.
- Issue refund.
- Void an incorrect payment record, subject to permissions and audit policy.
- Generate receipt.
- View revenue summaries.

Important rules:

- Payment amount must be greater than zero.
- Payment must reference a valid membership.
- Partial payments must be supported.
- Payment creation must be transactional.
- Duplicate requests must be prevented using idempotency keys.
- Refunds cannot exceed the refundable amount.
- Financial history must not be overwritten.
- Monetary values must use decimal arithmetic.

The server must calculate balances. Never trust a balance supplied by the frontend.

## 9.4 Attendance

Operations:

- Check in member.
- Check out member.
- View attendance record.
- List attendance records.
- Search attendance.
- Filter attendance by date.
- Correct attendance record.

Important rules:

- Member must exist and be eligible.
- Blocked members cannot check in.
- Expired, frozen or cancelled memberships cannot check in.
- Prevent multiple simultaneous open visits.
- Attendance corrections require authorization.
- Concurrent check-in requests must be handled safely.

## 9.5 Enquiries

Operations:

- Create enquiry.
- Receive public enquiry.
- Update enquiry.
- Assign enquiry.
- Change enquiry status.
- Add follow-up.
- Complete follow-up.
- Convert enquiry into member.
- List and search enquiries.

Important rules:

- Public submissions must be rate-limited.
- Public submissions must be validated.
- Enquiry conversion should be transactional.
- Preserve enquiry history after conversion.

## 9.6 Expenses

Operations:

- Create expense.
- Update expense.
- View expense.
- List expenses.
- Filter by category.
- Filter by date.
- View expense summaries.

Important rules:

- Amount must be positive.
- Only authorized staff can record or update expenses.
- Preserve audit history.
- Do not treat basic expense records as a complete accounting ledger.

## 9.7 Notifications

Operations:

- Create notification.
- List user notifications.
- Mark notification as read.
- Mark all notifications as read.
- View unread notification count.

Important rules:

- Users can only access their own notifications.
- Notification creation should be connected to relevant business events.
- Email delivery failures must not silently undo successful business transactions.

## 9.8 Dashboard and reports

Operations:

- Get member summary.
- Get membership summary.
- Get attendance summary.
- Get revenue summary.
- Get outstanding balance summary.
- Get enquiry summary.
- Get expense summary.
- Get recent activities.

Important rules:

- Dashboard results must respect permissions.
- Financial data must not be exposed to unauthorized staff.
- Use appropriate date ranges and timezone handling.
- Do not cache sensitive financial summaries by default.

---

# 10. Input validation

All untrusted input must be validated on the server.

We will use Zod for:

- Server Action inputs.
- Route Handler request bodies.
- Query parameters.
- URL parameters.
- Form data.
- Business operation inputs.

Example:

```ts
import { z } from "zod";

export const createMemberSchema = z.object({
  firstName: z.string().trim().min(2).max(100),
  lastName: z.string().trim().max(100).optional(),
  email: z.email().optional(),
  phone: z.string().trim().min(7).max(20),
});
```

Validation should include:

- Required fields.
- Data types.
- String lengths.
- Valid email format.
- Valid phone format where practical.
- Positive monetary values.
- Valid date ranges.
- Valid enum values.
- Business-specific rules.

Frontend validation improves usability, but server validation is mandatory.

---

# 11. Error handling

We will use consistent application-level error codes.

| Error code              | Meaning                                |
| ----------------------- | -------------------------------------- |
| VALIDATION_ERROR        | Submitted data is invalid              |
| UNAUTHENTICATED         | User is not logged in                  |
| FORBIDDEN               | User lacks permission                  |
| NOT_FOUND               | Requested record does not exist        |
| CONFLICT                | Operation conflicts with existing data |
| BUSINESS_RULE_VIOLATION | Operation violates a business rule     |
| RATE_LIMITED            | Too many requests                      |
| INTERNAL_ERROR          | Unexpected server error                |

### Example response

```json
{
  "success": false,
  "error": {
    "code": "BUSINESS_RULE_VIOLATION",
    "message": "This member cannot check in because their membership has expired."
  }
}
```

For Server Actions, this is the application result structure.

For Route Handlers, the same error codes should be mapped to appropriate HTTP status codes.

### Suggested HTTP status mapping

| Status | Usage                   |
| ------ | ----------------------- |
| 200    | Successful request      |
| 201    | Resource created        |
| 400    | Invalid request         |
| 401    | Unauthenticated         |
| 403    | Forbidden               |
| 404    | Resource not found      |
| 409    | Conflict                |
| 422    | Business rule violation |
| 429    | Rate limited            |
| 500    | Internal server error   |

Do not expose database errors, stack traces or internal implementation details to clients.

---

# 12. Pagination, filtering and searching

List operations should support pagination.

Suggested query parameters for Route Handlers:

- `page`
- `pageSize`
- `search`
- `sortBy`
- `sortOrder`
- `status`
- `startDate`
- `endDate`

Example:

```text
/api/v1/members?page=1&pageSize=20&search=ahmad
```

For internal Server Components, these values can be passed directly to service functions rather than routed through an HTTP endpoint.

### Pagination rules

- Default page size: 20.
- Maximum page size: 100.
- Validate page and page size.
- Use stable sorting.
- Add database indexes for frequently filtered fields.
- Use cursor pagination for large datasets when appropriate.

---

# 13. Date, time and currency conventions

## Timezone

Gym operations use:

`Asia/Karachi`

Store timestamps in PostgreSQL using timezone-aware timestamps where appropriate, and handle them consistently as UTC instants.

Convert to the gym's timezone when displaying dates and times.

Membership date boundaries require special care because a membership's start and end dates represent business dates, not necessarily exact instants.

We should settle whether membership dates are inclusive and how expiry is evaluated before implementing the membership service.

## Currency

Initial currency:

`PKR`

Store money using PostgreSQL Decimal and Prisma Decimal fields.

Example:

```prisma
price Decimal @db.Decimal(12, 2)
```

Use decimal strings in JSON interfaces where monetary precision matters.

Example:

```json
{
  "amount": "5000.00",
  "currency": "PKR"
}
```

Never rely on JavaScript floating-point arithmetic for financial calculations.

---

# 14. Transactions and idempotency

Critical operations must use database transactions.

### Payment recording

A payment operation should:

1. Authenticate the staff user.
2. Check payment permissions.
3. Validate the amount.
4. Retrieve the membership.
5. Check the applicable payment rules.
6. Record the payment.
7. Record the audit event.
8. Commit the transaction.
9. Trigger any required notification after successful persistence.

### Membership renewal

A renewal operation should:

1. Authenticate the user.
2. Check renewal permissions.
3. Retrieve the existing membership.
4. Apply the renewal date policy.
5. Create the new membership record.
6. Preserve the previous membership history.
7. Record the audit event.
8. Invalidate relevant data where needed.

### Attendance check-in

A check-in operation should:

1. Authenticate the staff user.
2. Check attendance permissions.
3. Verify member status.
4. Verify membership eligibility.
5. Prevent duplicate open visits.
6. Create attendance record.
7. Record audit information where required.

Use database constraints and transactions to protect against concurrent requests.

### Idempotency

Use idempotency keys for operations where repeated requests could create duplicate financial or business records.

Initial candidates:

- Payment recording.
- Refund processing.
- Attendance check-in.
- External webhook processing in future releases.

A retry with the same key must not create a second payment or attendance record.

---

# 15. Security requirements

The application must follow these security rules:

1. Never expose password hashes.
2. Never trust client-supplied user IDs for authorization.
3. Verify permissions inside protected server operations.
4. Validate all untrusted input.
5. Restrict members to their own records.
6. Restrict trainers to assigned members when trainer management is implemented.
7. Rate-limit public endpoints.
8. Protect sensitive operations against duplicate requests.
9. Use secure authentication cookies and session configuration.
10. Avoid logging passwords, tokens or sensitive financial information.
11. Protect webhook endpoints using provider signature verification.
12. Use environment variables for secrets.
13. Apply safe database deletion and retention policies.
14. Audit important administrative and financial operations.

---

# 16. Recommended project structure

```text
app/
  (public)/
    page.tsx
    about/
    memberships/
    contact/

  (auth)/
    login/
    forgot-password/
    reset-password/

  (dashboard)/
    dashboard/
    members/
    memberships/
    payments/
    attendance/
    enquiries/
    expenses/
    settings/

  (portal)/
    portal/
    profile/
    my-membership/
    my-payments/
    my-attendance/

  api/
    public/
      enquiries/
      free-trial/
    health/
    webhooks/

modules/
  auth/
  users/
  members/
  memberships/
  payments/
  attendance/
  enquiries/
  expenses/
  notifications/
  reports/
  settings/

lib/
  prisma.ts
  auth/
    authorization.ts
    session.ts
  validation/
  errors/
  utils/

components/
  ui/
  shared/

types/
```

### Module structure example

```text
modules/
  members/
    member.actions.ts
    member.service.ts
    member.repository.ts
    member.validation.ts
    member.types.ts
    member.queries.ts
    components/
```

Not every module needs every file. Create files when their responsibilities are actually needed.

---

# 17. Implementation order

Recommended implementation sequence:

1. Configure Next.js 16 Cache Components.
2. Configure Prisma and PostgreSQL.
3. Implement Auth.js.
4. Implement User, Role and Permission management.
5. Build authorization utilities.
6. Build the application service and repository patterns.
7. Implement member operations.
8. Implement membership operations.
9. Implement payment operations.
10. Implement attendance operations.
11. Implement enquiry operations.
12. Implement expense operations.
13. Implement notifications.
14. Implement dashboard and reports.
15. Add public Route Handlers.
16. Add cache invalidation and performance improvements.
17. Add automated tests and security checks.

Caching should be introduced intentionally as each module is developed, not added indiscriminately at the end.

---

# 18. Official documentation

Use these official references when implementing the application:

- Next.js Cache Components: https://nextjs.org/docs/app/api-reference/config/next-config-js/cacheComponents
- Next.js `use cache`: https://nextjs.org/docs/app/api-reference/directives/use-cache
- Next.js `cacheLife`: https://nextjs.org/docs/app/api-reference/functions/cacheLife
- Next.js `cacheTag`: https://nextjs.org/docs/app/api-reference/functions/cacheTag
- Next.js `updateTag`: https://nextjs.org/docs/app/api-reference/functions/updateTag
- Next.js `revalidateTag`: https://nextjs.org/docs/app/api-reference/functions/revalidateTag
- Next.js Revalidation guide: https://nextjs.org/docs/app/getting-started/revalidating
- Next.js Server Actions: https://nextjs.org/docs/app/getting-started/updating-data
- Auth.js: https://authjs.dev/
- Prisma: https://www.prisma.io/docs

---

# 19. Final architecture decisions

The following decisions define the initial FitCore Gym application:

| Area                    | Decision                                   |
| ----------------------- | ------------------------------------------ |
| Framework               | Next.js 16 App Router                      |
| Rendering               | React Server Components by default         |
| Caching                 | Cache Components enabled                   |
| Data fetching           | Server Components + application services   |
| Internal mutations      | Server Actions                             |
| External HTTP           | Route Handlers                             |
| Business logic          | Modular service layer                      |
| Database                | PostgreSQL                                 |
| ORM                     | Prisma                                     |
| Authentication          | Auth.js                                    |
| Sessions                | JWT for initial Credentials authentication |
| Authorization           | Custom RBAC                                |
| Validation              | Zod                                        |
| Cache invalidation      | updateTag, revalidateTag, revalidatePath   |
| Architecture            | Modular monolith                           |
| Separate Express server | Not required for MVP                       |

**The goal is to keep the architecture straightforward, secure and maintainable while leaving room for future integrations and a React Native mobile application.**
