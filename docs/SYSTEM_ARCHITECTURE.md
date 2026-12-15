# System Architecture — FitCore Gym

**Project:** FitCore Gym Management Platform  
**Document:** `SYSTEM_ARCHITECTURE.md`  
**Version:** 1.0  
**Status:** Proposed  
**Architecture style:** Modular Monolith  
**Application type:** Full-stack Web Application

---

# 1. Overview

FitCore Gym will be developed as a full-stack web application using a modular monolith architecture.

The system will contain three primary application areas:

1. Public Website
2. Management Dashboard
3. Member Portal

All three areas will communicate with a shared backend and PostgreSQL database.

The backend will handle authentication, authorization, business logic, validation, and database operations.

The application will initially be deployed as one application rather than multiple independently deployed services.

## 1.1 Architecture Goals

The architecture should:

- Keep the application simple to develop and maintain.
- Separate business logic from UI components.
- Organize code by business domain.
- Protect sensitive member and financial information.
- Support multiple user roles.
- Maintain reliable payment and membership records.
- Allow future integrations without major architectural changes.
- Support future mobile applications if required.
- Avoid unnecessary infrastructure and microservices.

# 2. Architecture Style

## 2.1 Modular Monolith

FitCore Gym will use a modular monolith architecture.

A modular monolith is a single deployable application internally organized into separate modules.

Each module owns a particular business responsibility, such as members, memberships, payments, or attendance.

For example:

- Member Module handles member-related operations.
- Membership Module handles plans, assignments, renewals, and expirations.
- Payment Module handles financial transactions.
- Attendance Module handles gym check-ins.

These modules belong to the same application but should not become tightly coupled.

### Why This Architecture?

For the initial project:

- There is only one gym location.
- The application has a relatively small expected user base.
- There is no requirement for independently deployed services.
- There is no immediate requirement for a native mobile application.
- The system can operate comfortably as one application.

A microservices architecture would introduce unnecessary complexity at this stage.

**Decision:** Start with a modular monolith. Extract independent services only if future requirements justify doing so.

# 3. Technology Stack

| Layer          | Technology                                          | Responsibility                            |
| -------------- | --------------------------------------------------- | ----------------------------------------- |
| Frontend       | React                                               | User interfaces                           |
| Framework      | Next.js App Router                                  | Routing, rendering, server functionality  |
| Language       | TypeScript                                          | Type safety                               |
| Styling        | Tailwind CSS                                        | Styling and responsive layouts            |
| UI Components  | shadcn/ui                                           | Reusable interface components             |
| Backend        | Next.js Server Actions and Route Handlers           | Application operations and HTTP endpoints |
| Database       | PostgreSQL                                          | Persistent application data               |
| ORM            | Prisma                                              | Database access and schema management     |
| Authentication | Auth.js or another suitable authentication solution | Login and sessions                        |
| Validation     | Zod                                                 | Input validation                          |
| Charts         | Recharts                                            | Dashboard analytics                       |
| Icons          | Lucide                                              | Interface icons                           |
| File Storage   | S3-compatible object storage                        | Profile photos and uploaded files         |
| Email          | Transactional email provider                        | Password resets and notifications         |
| Testing        | Vitest and Playwright                               | Unit, integration, and end-to-end testing |
| Deployment     | Next.js-compatible hosting                          | Application hosting                       |

The exact authentication provider, storage provider, and hosting provider can be finalized during implementation planning.

# 4. High-Level System Architecture

The system consists of the following layers:

1. Presentation Layer
2. Application Layer
3. Business Logic Layer
4. Data Access Layer
5. Infrastructure Layer

## 4.1 Architecture Diagram

```mermaid
flowchart TB
    subgraph CLIENT["Client / Browser"]
        PUBLIC["Public Website"]
        ADMIN["Management Dashboard"]
        MEMBER["Member Portal"]
    end

    subgraph APP["Next.js Application"]
        ROUTES["App Router"]
        AUTH["Authentication & Authorization"]
        ACTIONS["Server Actions"]
        API["Route Handlers"]

        subgraph MODULES["Business Modules"]
            USERS["Users & Staff"]
            MEMBERS["Members"]
            MEMBERSHIPS["Memberships"]
            PAYMENTS["Payments"]
            ATTENDANCE["Attendance"]
            LEADS["Enquiries"]
            EXPENSES["Expenses"]
            REPORTS["Dashboard & Reports"]
            NOTIFICATIONS["Notifications"]
        end

        VALIDATION["Validation Layer"]
        DATA["Data Access Layer"]
    end

    DB[("PostgreSQL Database")]

    subgraph EXTERNAL["External Services"]
        STORAGE["Object Storage"]
        EMAIL["Email Provider"]
    end

    PUBLIC --> ROUTES
    ADMIN --> ROUTES
    MEMBER --> ROUTES

    ROUTES --> AUTH
    ROUTES --> ACTIONS
    ROUTES --> API

    ACTIONS --> MODULES
    API --> MODULES

    MODULES --> VALIDATION
    MODULES --> DATA

    DATA --> DB

    MODULES --> STORAGE
    NOTIFICATIONS --> EMAIL
```

## 4.2 Request Lifecycle

A typical request follows this flow:

1. User interacts with the frontend.
2. The request reaches a Server Action or Route Handler.
3. The application verifies the user's authentication.
4. The authorization layer checks the user's permissions.
5. Input data is validated.
6. The appropriate business module executes its operation.
7. The data access layer communicates with PostgreSQL through Prisma.
8. The application returns the result.
9. The interface displays the updated information.

The frontend must never be trusted to enforce security or business rules by itself.

# 5. Frontend Architecture

The frontend will use Next.js App Router and React.

The application will have three main route areas.

## 5.1 Public Website

Example routes:

```text
/
 /about
 /services
 /membership-plans
 /trainers
 /schedule
 /contact
 /free-trial
```

Responsibilities:

- Display gym information.
- Display membership plans.
- Display services and trainers.
- Collect customer enquiries.
- Collect free-trial requests.
- Provide contact information.

Public pages can use Server Components wherever possible.

Interactive elements such as forms and navigation menus can use Client Components.

## 5.2 Management Dashboard

Example routes:

```text
/dashboard
/dashboard/members
/dashboard/members/[memberId]
/dashboard/members/new
/dashboard/memberships
/dashboard/membership-plans
/dashboard/payments
/dashboard/attendance
/dashboard/enquiries
/dashboard/expenses
/dashboard/reports
/dashboard/staff
/dashboard/settings
```

Responsibilities:

- Manage members.
- Manage memberships.
- Record payments.
- Manage attendance.
- Track enquiries.
- Record expenses.
- Display operational reports.
- Manage staff and permissions.

All management routes must require appropriate authentication and authorization.

## 5.3 Member Portal

Example routes:

```text
/portal
/portal/profile
/portal/membership
/portal/payments
/portal/attendance
```

Responsibilities:

- Display personal information.
- Display membership details.
- Display payment history.
- Display outstanding balance.
- Display attendance history.

Members must only access records belonging to their own accounts.

## 5.4 Component Architecture

Components should be organized by feature rather than placing every component in one shared folder.

Example:

```text
components/
├── ui/
│   ├── button.tsx
│   ├── input.tsx
│   ├── dialog.tsx
│   └── table.tsx
│
├── layout/
│   ├── public-header.tsx
│   ├── dashboard-sidebar.tsx
│   └── dashboard-header.tsx
│
├── members/
│   ├── member-form.tsx
│   ├── member-table.tsx
│   └── member-profile.tsx
│
├── memberships/
│   ├── membership-form.tsx
│   ├── membership-card.tsx
│   └── membership-status.tsx
│
├── payments/
│   ├── payment-form.tsx
│   └── payment-receipt.tsx
│
└── attendance/
    ├── check-in-form.tsx
    └── attendance-table.tsx
```

Reusable UI components belong in `components/ui`.

Feature-specific components should remain close to their respective business modules.

# 6. Backend Architecture

The backend will initially live inside the Next.js application.

We will not create a separate Express.js server for the MVP.

## 6.1 Server Actions

Server Actions will handle operations initiated directly by the application interface.

Examples:

- Create a member.
- Update member information.
- Assign a membership.
- Renew a membership.
- Record a payment.
- Check in a member.
- Create an enquiry.

Example:

```ts
"use server";

export async function createMember(input: unknown) {
  // 1. Authenticate user
  // 2. Verify permission
  // 3. Validate input
  // 4. Execute business logic
  // 5. Persist data
  // 6. Return result
}
```

This is illustrative pseudocode, not a complete implementation.

Server Actions must be treated as externally invokable endpoints. Every action must independently validate authentication, permissions, and input.

## 6.2 Route Handlers

Route Handlers will provide HTTP endpoints when an explicit HTTP interface is needed.

Potential use cases:

- Public enquiry submissions.
- External webhook integrations.
- Future mobile application API access.
- Third-party service callbacks.
- Downloadable resources.

Example:

```text
app/
└── api/
    ├── enquiries/
    │   └── route.ts
    ├── webhooks/
    │   └── route.ts
    └── health/
        └── route.ts
```

Not every business operation needs a Route Handler.

We should avoid implementing the same operation twice without a clear reason.

## 6.3 Business Logic Layer

Business rules should not live inside React components or be duplicated across Server Actions and Route Handlers.

Instead, business logic should be implemented in reusable server-side services.

Example:

```text
modules/
├── members/
│   ├── member.service.ts
│   ├── member.validation.ts
│   └── member.types.ts
│
├── memberships/
│   ├── membership.service.ts
│   ├── membership.validation.ts
│   └── membership.types.ts
│
├── payments/
│   ├── payment.service.ts
│   ├── payment.validation.ts
│   └── payment.types.ts
│
└── attendance/
    ├── attendance.service.ts
    ├── attendance.validation.ts
    └── attendance.types.ts
```

The service layer will contain operations such as:

- `createMember()`
- `assignMembership()`
- `renewMembership()`
- `freezeMembership()`
- `recordPayment()`
- `calculateOutstandingBalance()`
- `checkInMember()`
- `convertEnquiryToMember()`

These functions will enforce the relevant business rules.

# 7. Backend Business Modules

The backend will be organized around business domains.

| Module         | Responsibility                                       |
| -------------- | ---------------------------------------------------- |
| Authentication | Login, sessions, password management                 |
| Authorization  | Roles and permissions                                |
| Users & Staff  | Staff accounts and user management                   |
| Members        | Member records and profiles                          |
| Memberships    | Plans, assignments, renewals, freezing, cancellation |
| Payments       | Payment records, balances, refunds, receipts         |
| Attendance     | Member check-ins and visit history                   |
| Enquiries      | Leads, follow-ups, conversion                        |
| Expenses       | Business expense records                             |
| Trainers       | Trainer information and assignments                  |
| Classes        | Class schedules and bookings                         |
| Notifications  | In-app and email notifications                       |
| Reports        | Business summaries and analytics                     |
| Settings       | Gym configuration and preferences                    |
| Audit Logs     | Important user actions                               |

Modules such as Trainers and Classes can be introduced in Release 2.

Each module should expose clear operations rather than allowing unrelated modules to access its internal implementation directly.

# 8. Authentication and Authorization Architecture

Authentication and authorization are separate responsibilities.

## 8.1 Authentication

Authentication answers:

**Who is the user?**

The authentication system will handle:

- Login.
- Logout.
- Password reset.
- Session creation.
- Session verification.
- Account status.

We will use a suitable authentication library rather than implementing password and session security from scratch.

## 8.2 Authorization

Authorization answers:

**What is this user allowed to do?**

The initial system will support these roles:

- Owner
- Manager
- Receptionist
- Trainer
- Member

A role-permission system should be used so that permissions can be managed independently of UI visibility.

### Initial Permission Matrix

| Feature                | Owner | Manager | Receptionist | Trainer       | Member      |
| ---------------------- | ----- | ------- | ------------ | ------------- | ----------- |
| View dashboard         | Yes   | Yes     | Limited      | No            | No          |
| Manage staff           | Yes   | Limited | No           | No            | No          |
| Manage members         | Yes   | Yes     | Yes          | Assigned only | Own profile |
| Manage memberships     | Yes   | Yes     | Yes          | No            | View own    |
| Record payments        | Yes   | Yes     | Yes          | No            | No          |
| View financial reports | Yes   | Yes     | Limited      | No            | No          |
| Manage attendance      | Yes   | Yes     | Yes          | No            | Own history |
| Manage enquiries       | Yes   | Yes     | Yes          | No            | No          |
| Manage expenses        | Yes   | Yes     | No           | No            | No          |
| Manage settings        | Yes   | Limited | No           | No            | No          |

This matrix is an initial proposal. Exact permissions will be finalized before implementation.

## 8.3 Permission Checks

Permission checks must happen on the server.

Example:

```ts
await requirePermission("payments.create");
```

The interface may hide unavailable actions, but hiding a button is not security.

Every protected operation must independently enforce the required permission.

# 9. Database Architecture

PostgreSQL will be the primary persistent data store.

Prisma will be used as the ORM.

The database will use relational models with explicit relationships and appropriate constraints.

## 9.1 Main Data Domains

```text
Identity
├── User
├── Role
└── Permission

Members
└── Member

Memberships
├── MembershipPlan
└── Membership

Payments
├── Payment
└── PaymentAdjustment

Attendance
└── Attendance

Enquiries
├── Enquiry
└── FollowUp

Expenses
└── Expense

Notifications
└── Notification

Audit
└── AuditLog
```

This is a conceptual grouping, not the final database schema.

## 9.2 Database Access

All database access should happen on the server through Prisma.

The browser must never connect directly to PostgreSQL.

Example:

```text
Browser
   |
   v
Next.js Server
   |
   v
Business Service
   |
   v
Prisma
   |
   v
PostgreSQL
```

## 9.3 Data Integrity

The system must use database constraints and transactions where appropriate.

Examples:

- A payment must reference a valid member.
- A membership must reference a valid member and plan.
- Attendance must reference a valid member.
- Duplicate check-ins must be prevented.
- Payment and adjustment records must remain consistent.
- Enquiry conversion must not create duplicate member records.

Financial operations and related updates should use database transactions.

# 10. Critical Business Operations

Some operations require special care because mistakes can affect financial records or gym access.

## 10.1 Membership Assignment

The operation should:

1. Verify the user has permission.
2. Validate the selected plan.
3. Verify the member exists.
4. Check for conflicting active memberships.
5. Determine the start and end dates.
6. Store the agreed membership price.
7. Create the membership record.
8. Record the activity.

## 10.2 Payment Recording

The operation should:

1. Verify the user's permission.
2. Validate the payment amount and method.
3. Verify the related member and membership.
4. Prevent duplicate transaction submission.
5. Create the payment record.
6. Recalculate the outstanding balance from valid transactions and adjustments.
7. Commit the transaction.
8. Record the activity.
9. Return receipt information.

**Important:** Membership price, amount paid, and outstanding balance must remain separate concepts.

A membership worth PKR 5,000 with PKR 3,000 received must retain an outstanding balance of PKR 2,000.

## 10.3 Attendance Check-In

The operation should:

1. Verify staff permission.
2. Verify that the member exists.
3. Check the member's account status.
4. Verify membership eligibility.
5. Check for an existing open visit.
6. Create the attendance record.
7. Record the action.

The check-in must be protected against concurrent duplicate requests.

# 11. External Services and Integrations

The MVP will use as few external services as possible.

## 11.1 Object Storage

Used for:

- Member profile photos.
- Trainer photos.
- Other uploaded files.

Files should be stored in object storage rather than directly inside PostgreSQL.

The database will store file references and metadata.

## 11.2 Email Provider

Used for:

- Password-reset emails.
- Account-related emails.
- Important membership notifications.
- New enquiry notifications.

Email sending should be handled through a reusable notification service.

## 11.3 WhatsApp

WhatsApp integration is not part of the MVP.

It can be introduced in a later release using an approved messaging provider or WhatsApp Business integration.

## 11.4 Payment Gateway

Online payment processing is not part of the MVP.

Payments will initially be recorded manually by authorized staff.

# 12. Notification Architecture

Notifications should be handled through a dedicated notification module.

Potential events:

- New enquiry submitted.
- Membership approaching expiry.
- Membership expired.
- Payment recorded.
- Important account events.

The notification module should separate:

1. Event creation.
2. Notification content generation.
3. Delivery channel.
4. Delivery status.

For the MVP, basic in-app notifications and configured email notifications are sufficient.

For reliable email delivery, the system should avoid sending external emails inside a long-running database transaction. A background job or outbox pattern can be introduced when needed.

# 13. Security Architecture

Security must be considered throughout the application.

## 13.1 Application Security

- Use secure authentication and session handling.
- Enforce authorization on the server.
- Validate all incoming data.
- Avoid exposing sensitive database fields.
- Protect public forms against spam and abuse.
- Use secure environment variables.
- Apply appropriate request and rate limits.
- Avoid leaking internal errors to users.

## 13.2 Data Security

- Use encrypted connections to the database.
- Use secure password hashing through the authentication solution.
- Restrict database access to the application.
- Protect uploaded files.
- Maintain regular backups.
- Avoid storing unnecessary sensitive information.

## 13.3 Audit Logging

Important operations should be recorded.

Examples:

- Member created or updated.
- Membership assigned or renewed.
- Membership frozen or cancelled.
- Payment recorded.
- Payment adjusted or refunded.
- Attendance corrected.
- Staff permissions changed.

Audit records should identify:

- Actor.
- Action.
- Affected record.
- Timestamp.
- Relevant change information.

# 14. Application Folder Structure

The following is the proposed application structure.

```text
fitcore-gym/
│
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts
│
├── public/
│   ├── images/
│   └── icons/
│
├── app/
│   ├── (public)/
│   │   ├── page.tsx
│   │   ├── about/
│   │   ├── services/
│   │   ├── membership-plans/
│   │   └── contact/
│   │
│   ├── (auth)/
│   │   ├── login/
│   │   └── forgot-password/
│   │
│   ├── dashboard/
│   │   ├── members/
│   │   ├── memberships/
│   │   ├── payments/
│   │   ├── attendance/
│   │   ├── enquiries/
│   │   ├── expenses/
│   │   └── settings/
│   │
│   ├── portal/
│   │   ├── profile/
│   │   ├── membership/
│   │   ├── payments/
│   │   └── attendance/
│   │
│   └── api/
│       ├── enquiries/
│       └── webhooks/
│
├── components/
│   ├── ui/
│   ├── layout/
│   └── shared/
│
├── modules/
│   ├── auth/
│   ├── users/
│   ├── members/
│   ├── memberships/
│   ├── payments/
│   ├── attendance/
│   ├── enquiries/
│   ├── expenses/
│   ├── notifications/
│   ├── reports/
│   └── audit/
│
├── lib/
│   ├── prisma.ts
│   ├── auth.ts
│   ├── permissions.ts
│   ├── env.ts
│   └── utils.ts
│
├── hooks/
├── types/
├── styles/
│
├── docs/
│   ├── BUSINESS_OVERVIEW.md
│   ├── PRD.md
│   ├── USER_PERSONAS.md
│   ├── USER_FLOWS.md
│   └── SYSTEM_ARCHITECTURE.md
│
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
│
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

This is a starting structure. We can refine module internals and add files as implementation progresses.

# 15. Deployment Architecture

The MVP will be deployed as one Next.js application connected to a managed PostgreSQL database.

```mermaid
flowchart TB
    USER["Users' Browsers"]

    HOST["Next.js Hosting Platform"]
    APP["FitCore Gym Application"]

    DB[("Managed PostgreSQL")]
    STORAGE["Object Storage"]
    EMAIL["Email Provider"]

    USER --> HOST
    HOST --> APP

    APP --> DB
    APP --> STORAGE
    APP --> EMAIL
```

## 15.1 Deployment Components

| Component           | Responsibility                    |
| ------------------- | --------------------------------- |
| Application hosting | Run the Next.js application       |
| PostgreSQL hosting  | Store application data            |
| Object storage      | Store uploaded files              |
| Email provider      | Send transactional emails         |
| Domain and HTTPS    | Provide secure application access |

## 15.2 Environment Variables

Sensitive configuration must be stored in environment variables.

Example:

```env
DATABASE_URL=

AUTH_SECRET=
AUTH_URL=

STORAGE_ENDPOINT=
STORAGE_ACCESS_KEY=
STORAGE_SECRET_KEY=
STORAGE_BUCKET=

EMAIL_API_KEY=
EMAIL_FROM=
```

Actual values must never be committed to Git.

A `.env.example` file should contain variable names without real secrets.

## 15.3 Environments

The project should have separate environments:

- Development: Local development.
- Staging: Testing before production.
- Production: Live application.

Database migrations should be applied carefully, especially in production.

# 16. Testing Architecture

Testing should be organized around the application's business modules and critical workflows.

## 16.1 Unit Tests

Test individual business rules.

Examples:

- Membership expiry calculations.
- Outstanding balance calculations.
- Membership status determination.
- Payment validation.
- Attendance eligibility.

## 16.2 Integration Tests

Test interactions between modules and the database.

Examples:

- Creating a member.
- Assigning a membership.
- Recording partial payments.
- Converting enquiries into members.
- Recording attendance.

## 16.3 End-to-End Tests

Test complete user workflows.

Examples:

- Staff login.
- Registering a member.
- Assigning a membership.
- Recording a payment.
- Checking in an eligible member.
- Preventing an expired member from checking in.
- Member portal access restrictions.

# 17. Scalability and Future Evolution

The architecture should support future requirements without introducing unnecessary complexity today.

Potential future improvements:

| Requirement              | Possible evolution                                       |
| ------------------------ | -------------------------------------------------------- |
| Mobile application       | Add versioned REST API endpoints                         |
| WhatsApp notifications   | Integrate messaging provider                             |
| Background notifications | Introduce a job queue                                    |
| QR attendance            | Add QR token generation and validation                   |
| More complex reporting   | Add optimized reporting queries                          |
| Multiple gym locations   | Introduce branch-aware data relationships                |
| Multiple gyms            | Revisit tenancy and isolation architecture               |
| High application traffic | Scale application instances and optimize database access |

## 17.1 Future Mobile Application

A React Native Expo application is not part of the current scope.

If a mobile app is introduced later, the backend can expose dedicated API endpoints through Next.js Route Handlers or a separately deployed API service.

Business logic should remain reusable so that mobile clients do not need a separate implementation of membership, payment, or attendance rules.

## 17.2 When to Introduce Express.js

A separate Express.js backend is not necessary for the MVP.

It may become appropriate if:

- A separate backend must serve multiple independent clients.
- API requirements become substantially larger.
- Backend deployment needs to scale independently.
- Long-running processes require a separate service.
- A team needs independently owned backend services.

Until then, Next.js provides the server functionality required by this project.

# 18. Architecture Decisions

| ID      | Decision                                        | Reason                                            |
| ------- | ----------------------------------------------- | ------------------------------------------------- |
| ADR-001 | Use modular monolith                            | Avoid unnecessary distributed-system complexity   |
| ADR-002 | Use Next.js App Router                          | Shared frontend and server functionality          |
| ADR-003 | Use TypeScript                                  | Improve maintainability and type safety           |
| ADR-004 | Use PostgreSQL                                  | Relational data and transaction support           |
| ADR-005 | Use Prisma ORM                                  | Structured database access and migrations         |
| ADR-006 | Use Server Actions for internal UI operations   | Direct integration with the Next.js application   |
| ADR-007 | Use Route Handlers for HTTP integrations        | Provide explicit HTTP endpoints                   |
| ADR-008 | Use role-based authorization                    | Enforce access according to responsibilities      |
| ADR-009 | Keep payment and membership logic on the server | Preserve business rules and data integrity        |
| ADR-010 | Use external object storage                     | Keep uploaded files separate from relational data |
| ADR-011 | Defer mobile application development            | No current mobile-app requirement                 |
| ADR-012 | Defer microservices                             | Current business scale does not justify them      |

# 19. Final Architecture Summary

FitCore Gym will initially use:

- Next.js App Router.
- React and TypeScript.
- Tailwind CSS and shadcn/ui.
- Next.js Server Actions.
- Next.js Route Handlers where needed.
- Modular server-side business services.
- PostgreSQL.
- Prisma ORM.
- Secure authentication and role-based authorization.
- External object storage.
- Transactional email.
- Automated unit, integration, and end-to-end tests.

The application will be deployed as a single modular monolith.

This architecture provides a practical foundation for building the MVP while keeping future expansion possible.

# 20. Related Documents

- `BUSINESS_OVERVIEW.md`
- `PRD.md`
- `USER_PERSONAS.md`
- `USER_FLOWS.md`
- `SYSTEM_ARCHITECTURE.md`
- `DATABASE_SCHEMA.md` — Next document
- `API_SPECIFICATION.md`
- `DEVELOPMENT_ROADMAP.md`
- `TESTING_STRATEGY.md`
