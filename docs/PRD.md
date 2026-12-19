# Product Requirements Document (PRD)

## FitCore Gym Management Platform

**Document status:** Draft  
**Version:** 1.0  
**Project type:** Full-stack web application  
**Business type:** Independent fitness center  
**Target market:** Islamabad, Pakistan  
**Currency:** PKR

---

## 1. Product Overview

FitCore Gym Management Platform is a web-based system designed to help a fitness center manage its daily operations through a centralized application.

The initial release (v1) consists of two connected parts:

1. **Public Website:** Allows potential customers to explore the gym, view membership plans, learn about services, and submit enquiries or free-trial requests.
2. **Management Dashboard:** Allows authorized staff to manage members, memberships, payments, attendance, enquiries, and daily operations.

A **Member Portal** is planned for a future release and is not part of v1. Both areas in v1 use a shared backend and database, ensuring that information stays consistent across the platform.

## 2. Problem Statement

The assumed gym currently relies on a combination of manual processes and disconnected tools to manage its operations.

Potential problems include:

- Member information being stored in spreadsheets or paper records.
- Difficulty tracking membership start and expiry dates.
- Manual payment tracking and outstanding balance calculations.
- Attendance records being difficult to maintain and review.
- Customer enquiries being scattered across WhatsApp, phone calls, social media, and walk-ins.
- Limited visibility into membership revenue and daily operations.
- Members having to contact staff to obtain basic account information.

These are working assumptions for the hypothetical FitCore Gym project, not findings validated with an actual gym owner.

## 3. Product Goals

The platform should:

- Centralize member information.
- Make membership creation, renewal, and tracking easier.
- Maintain accurate payment records and outstanding balances.
- Simplify daily attendance management.
- Organize potential customer enquiries.
- Give staff useful operational insights.
- Keep member information accessible to authorized staff (member self-service is deferred).
- Provide a professional online presence for the gym.
- Reduce repetitive administrative work.

## 4. Non-Goals

The initial product will not attempt to:

- Become a multi-gym SaaS platform.
- Support multiple gym branches.
- Replace complete accounting software.
- Integrate biometric attendance hardware.
- Provide native Android or iOS applications.
- Provide AI-powered workout or nutrition recommendations.
- Manage employee payroll.
- Process online membership purchases or payments.
- Integrate wearable fitness devices.

These may be considered in future releases if there is a genuine business need.

## 5. Target Users and Roles

### 5.1 Owner

The gym owner has access to overall business information and management features.

Responsibilities:

- View dashboard and reports.
- Manage staff accounts and roles.
- Manage membership plans.
- Review members, payments, and expenses.
- Configure gym settings (deferred to a future release).
- Access business activity records.

### 5.2 Manager

The manager handles daily gym operations.

Responsibilities:

- Manage members and memberships.
- Record payments.
- Monitor attendance.
- Manage enquiries.
- View operational reports.
- Coordinate trainers and classes when those modules are introduced.

### 5.3 Receptionist

The receptionist handles front-desk activities.

Responsibilities:

- Register members.
- Create and renew memberships.
- Record payments.
- Check members into the gym.
- Manage customer enquiries.
- View relevant member information.

### 5.4 Trainer

The trainer works with gym members.

Responsibilities in v1:

- Access a non-financial dashboard only.

Trainer member assignments, assigned-member visibility, class schedules, and training sessions are deferred to Release 2.

### 5.5 Member (Future Portal)

Members are registered gym customers. In v1 they do not have login accounts; staff manage their records and can print receipts for them.

A member portal with self-service access to profile, membership, payments, and attendance is planned for a future release.

### 5.6 Potential Customer

A potential customer visits the public website.

Responsibilities:

- Explore gym services.
- View trainers and membership plans.
- View class information.
- Submit an enquiry.
- Request a free trial.

## 6. Product Scope and Release Strategy

The product will be developed incrementally.

### Release 1 — MVP

The MVP should provide the essential workflows needed to operate a gym.

| Module            | MVP scope                                                            |
| ----------------- | -------------------------------------------------------------------- |
| Public website    | Home, about, services, plans, trainers, contact, enquiry form        |
| Authentication    | Login, logout, fixed role-based access (staff only)                  |
| Staff management  | Create staff accounts and assign roles                               |
| Member management | Create, view, edit, search, filter, and manage members               |
| Memberships       | Plans, assignment, renewal, expiry tracking, freeze and cancellation |
| Payments          | Manual payment records, partial payments, balances, receipts         |
| Attendance        | Manual check-in and attendance history                               |
| Enquiries         | Create, track, follow up, and convert enquiries                      |
| Dashboard         | Key statistics and recent activity                                   |
| Reports           | Basic membership, payment, and attendance reports                    |
| Expenses          | Basic expense recording and summaries                                |

**Deferred from v1:** Member portal, in-app/email/WhatsApp notifications, password reset, email verification, and configurable gym settings. Staff accounts are created by an Owner; staff password resets are handled administratively by an Owner in v1.

### Release 2 — Extended Operations

- Member portal with member login.
- In-app and email notifications.
- Password reset and email verification.
- QR-code attendance.
- WhatsApp notifications.
- Advanced retention and inactivity reports.
- Advanced financial reports.
- Trainer management.
- Group class scheduling and booking.
- Class attendance.
- Announcements.
- More advanced exports and reporting.

### Release 3 — Future Enhancements

- Online payment gateway.
- Biometric attendance integration.
- Payroll and trainer commissions.
- Inventory management.
- Workout plans and progress tracking.
- Native mobile applications.
- Multi-branch support.

---

## 7. Functional Requirements

Each requirement has an identifier to make it easier to reference during development and testing.

### 7.1 Public Website

**FR-PUB-01:** The website must display information about FitCore Gym.

**FR-PUB-02:** Visitors must be able to view available services and facilities.

**FR-PUB-03:** Visitors must be able to view membership plans and their prices.

**FR-PUB-04:** Visitors must be able to view trainer profiles.

**FR-PUB-05:** Visitors must be able to view the gym's contact information and location.

**FR-PUB-06:** Visitors must be able to submit an enquiry form.

**FR-PUB-07:** Visitors must be able to request a free trial.

**FR-PUB-08:** Submitted enquiries must be available in the management dashboard.

### 7.2 Authentication and Authorization

**FR-AUTH-01:** Staff (Owner, Manager, Receptionist, Trainer) must be able to log in securely.

**FR-AUTH-02:** Staff users must be able to log out.

**FR-AUTH-03:** Password reset and email verification are postponed to a future release. In v1, an Owner can reset a staff password administratively.

**FR-AUTH-04:** The system must support role-based access control using the fixed staff roles (Owner, Manager, Receptionist, Trainer).

**FR-AUTH-05:** Users must only access features and data permitted by their roles.

**FR-AUTH-06:** Protected pages and backend operations must verify authorization.

**FR-AUTH-07:** The system must support account activation and deactivation.

### 7.3 Member Management

**FR-MEM-01:** Authorized staff must be able to register new members.

**FR-MEM-02:** The system must store member information, including:

- Full name.
- Email address, if available.
- Phone number.
- Profile photo, if available.
- Gender, if collected.
- Date of birth, if collected.
- Emergency contact.
- Address, if required.
- Registration date.

**FR-MEM-03:** Staff must be able to view member profiles.

**FR-MEM-04:** Staff must be able to update member information.

**FR-MEM-05:** Staff must be able to search members by name, phone number, or membership information.

**FR-MEM-06:** Staff must be able to filter members by relevant statuses.

**FR-MEM-07:** The system must maintain membership, payment, and attendance history for each member.

**FR-MEM-08:** Staff must be able to deactivate or block a member when necessary.

### 7.4 Membership Management

**FR-MSHIP-01:** Authorized staff must be able to create membership plans.

**FR-MSHIP-02:** A membership plan must contain:

- Plan name.
- Duration.
- Price.
- Description.
- Status (active or inactive).

**FR-MSHIP-03:** The system must support monthly, quarterly, half-yearly, yearly, and custom-duration plans.

**FR-MSHIP-04:** Staff must be able to assign a membership plan to a member.

**FR-MSHIP-05:** Each membership must record its start date and end date.

**FR-MSHIP-06:** Staff must be able to renew a membership.

**FR-MSHIP-07:** Staff must be able to freeze or cancel a membership.

**FR-MSHIP-08:** The system must identify active, expired, frozen, and cancelled memberships.

**FR-MSHIP-09:** The system must identify memberships approaching expiry.

**FR-MSHIP-10:** The system must preserve previous membership records when a member renews.

### 7.5 Payment Management

**FR-PAY-01:** Authorized staff must be able to record payments.

**FR-PAY-02:** The system must support the following payment methods:

- Cash.
- Bank transfer.
- JazzCash.
- EasyPaisa.

**FR-PAY-03:** A payment record must include:

- Member.
- Related membership, where applicable.
- Amount paid.
- Payment method.
- Payment date.
- Reference number, if applicable.
- Recorded by.
- Optional notes.

**FR-PAY-04:** The system must support partial payments.

**FR-PAY-05:** The system must calculate outstanding balances.

**FR-PAY-06:** Staff must be able to view a member's payment history.

**FR-PAY-07:** The system must generate a payment receipt.

**FR-PAY-08:** Authorized staff must be able to record refunds or payment adjustments.

**FR-PAY-09:** The system must provide basic payment and collection reports.

**FR-PAY-10:** The system must preserve the original payment record when corrections or adjustments are made.

### 7.6 Attendance Management

**FR-ATT-01:** Authorized staff must be able to check a member into the gym.

**FR-ATT-02:** The system must record the member and check-in timestamp.

**FR-ATT-03:** Staff must be able to view attendance history.

**FR-ATT-04:** The system must provide daily attendance information.

**FR-ATT-05:** The system must prevent duplicate check-ins during the same visit.

**FR-ATT-06:** The system must reject check-ins for members whose memberships are expired, frozen, or whose accounts are blocked.

**FR-ATT-07:** Authorized staff must be able to correct attendance records, with the correction recorded in the activity log.

### 7.7 Enquiry and Lead Management

**FR-LEAD-01:** The system must store enquiries submitted through the public website.

**FR-LEAD-02:** Staff must be able to manually create enquiries received through walk-ins, phone calls, WhatsApp, and social media.

**FR-LEAD-03:** Each enquiry should contain:

- Customer name.
- Phone number.
- Email, if available.
- Enquiry source.
- Interested service or plan.
- Enquiry date.
- Follow-up date.
- Notes.
- Current status.

**FR-LEAD-04:** The system must support these statuses:

- New.
- Contacted.
- Interested.
- Converted.
- Lost.

**FR-LEAD-05:** Staff must be able to update enquiry status and add follow-up notes.

**FR-LEAD-06:** Staff must be able to convert an enquiry into a registered member.

### 7.8 Dashboard and Reporting

**FR-DASH-01:** The dashboard must display the total number of members.

**FR-DASH-02:** The dashboard must display active and expired membership counts.

**FR-DASH-03:** The dashboard must display membership expiry information.

**FR-DASH-04:** The dashboard must display payment collection summaries.

**FR-DASH-05:** The dashboard must display daily attendance information.

**FR-DASH-06:** The dashboard must display recent activities.

**FR-DASH-07:** Users must only see dashboard information permitted by their role.

**FR-DASH-08:** Authorized staff must be able to view basic membership, payment, and attendance reports.

### 7.9 Expense Management

**FR-EXP-01:** Authorized staff must be able to record business expenses.

**FR-EXP-02:** An expense record must include amount, category, date, description, and the user who recorded it.

**FR-EXP-03:** Staff must be able to view expense history.

**FR-EXP-04:** The system must provide basic expense summaries.

### 7.10 Member Portal (Deferred — not in v1)

The member portal requirements below are retained as future scope. Staff manage member records in v1.

**FR-PORTAL-01:** Members must be able to log in to their accounts.

**FR-PORTAL-02:** Members must be able to view their profile information.

**FR-PORTAL-03:** Members must be able to view their current membership and expiry date.

**FR-PORTAL-04:** Members must be able to view their payment history and outstanding balance.

**FR-PORTAL-05:** Members must be able to view their attendance history.

**FR-PORTAL-06:** Members must only access their own information.

### 7.11 Notifications (Deferred — not in v1)

Dashboard lists and expiry indicators cover v1 staff needs. In-app and email notifications are future scope.

**FR-NOT-01:** The system must provide basic in-app notifications.

**FR-NOT-02:** The system should notify relevant staff about upcoming membership expirations.

**FR-NOT-03:** The system should notify relevant staff when a new website enquiry is submitted.

**FR-NOT-04:** The system should support email notifications for important events where configured.

**FR-NOT-05:** WhatsApp notifications are reserved for a later release.

### 7.12 Settings and Activity Logs

**FR-SET-01:** Configurable gym settings are deferred; v1 uses fixed single-location, PKR, and Asia/Karachi settings.

**FR-SET-02:** The system must maintain a record of important actions performed by staff.

**FR-SET-03:** Activity records should include the user, action, affected record, and timestamp.

**FR-SET-04:** Authorized users must be able to export relevant records to CSV where supported.

---

## 8. Business Rules

These rules define how the system should behave, regardless of which screen or API performs the operation.

### 8.1 Membership Rules

1. A member can have multiple historical memberships.
2. A member should have no more than one current active membership at a time unless an explicitly supported business rule allows otherwise.
3. Membership start and end dates must be stored.
4. A membership is expired when its end date has passed, subject to the gym's chosen date-boundary convention.
5. Frozen memberships must not allow attendance check-in.
6. Cancelled memberships must not allow attendance check-in.
7. Renewals must preserve historical membership records.
8. The system must not silently overwrite previous membership prices or dates.

### 8.2 Payment Rules

1. Membership price and amount paid are separate values.
2. Partial payments must be supported.
3. Outstanding balance equals the amount due minus eligible payments and adjustments.
4. A payment must be associated with the correct member and, where relevant, membership.
5. The system must not mark a membership as fully paid merely because a payment was recorded.
6. Payment corrections must preserve an auditable history.
7. Currency is PKR.

**Example:**

A member purchases a plan worth PKR 5,000 and pays PKR 3,000.

- Membership price: PKR 5,000.
- Amount paid: PKR 3,000.
- Outstanding balance: PKR 2,000.

The system must display the remaining balance correctly.

### 8.3 Attendance Rules

1. Only eligible members can check in.
2. Expired, frozen, cancelled, or blocked members cannot check in.
3. Duplicate check-ins during the same visit must be prevented.
4. Each successful check-in must have a timestamp.
5. Manual corrections must be traceable.

### 8.4 Enquiry Rules

1. Every enquiry must have a status.
2. Staff must be able to update the status.
3. An enquiry can be converted into a member.
4. Conversion must avoid accidentally creating duplicate member records.
5. The original enquiry must remain available for historical reference.

### 8.5 Access Rules

1. Users must be authenticated before accessing protected functionality.
2. Permissions must be enforced on the backend, not only hidden in the interface.
3. The member portal is not part of v1; member records are accessible only to authorized staff.
4. Staff permissions must depend on the user's fixed staff role.
5. Deactivated accounts must not be allowed to access the platform.

---

## 9. Key User Workflows

### 9.1 New Customer to Registered Member

1. A visitor opens the public website.
2. The visitor explores membership plans.
3. The visitor submits an enquiry or free-trial request.
4. The enquiry appears in the management dashboard.
5. Receptionist contacts the potential customer.
6. The customer visits the gym and decides to join.
7. Receptionist converts the enquiry into a member.
8. Receptionist assigns a membership plan.
9. Receptionist records the payment.
10. The member receives a payment receipt and membership details from staff.

### 9.2 Membership Renewal

1. Staff opens the member profile.
2. Staff reviews the current membership.
3. Staff selects a new plan.
4. The system creates a new membership record.
5. Staff records the payment.
6. The system calculates any outstanding balance.
7. The member's membership history is updated.

### 9.3 Member Check-In

1. A member arrives at the gym.
2. Receptionist searches for the member.
3. The system checks membership and account eligibility.
4. If eligible, the receptionist confirms check-in.
5. The system records the timestamp.
6. The attendance record becomes available in the member's history.

### 9.4 Recording a Partial Payment

1. Staff opens a member's outstanding balance.
2. Staff enters the amount received.
3. Staff selects the payment method.
4. Staff confirms the payment.
5. The system records the transaction.
6. The system recalculates the outstanding balance.
7. The updated payment history is displayed.

---

## 10. Non-Functional Requirements

### 10.1 Security

- Passwords must be securely hashed.
- Protected operations must verify authentication and authorization.
- Sensitive information must not be exposed to unauthorized users.
- Input must be validated on the server.
- Important actions must be logged.
- Authentication and session handling must follow secure practices.

### 10.2 Performance

- Common dashboard and member-management pages should load quickly under expected gym usage.
- Search and filtering should remain responsive as records grow.
- Database queries should avoid unnecessary data loading.
- Pagination should be used for large record lists.

### 10.3 Reliability and Data Integrity

- Payment and membership operations must preserve accurate records.
- Related database updates must be performed transactionally where necessary.
- Duplicate submissions should not create duplicate payments or check-ins.
- Errors should be handled without silently losing user data.

### 10.4 Usability

- The interface must be easy for non-technical gym staff.
- Common front-desk tasks should require minimal steps.
- Forms must provide clear validation messages.
- Statuses and important information should be easy to identify.
- The interface should work on desktop, tablet, and mobile screens.

### 10.5 Maintainability

- The codebase should use a clear and modular structure.
- Business logic should be separated from presentation concerns.
- Shared validation and types should be reused where appropriate.
- Important business rules should have automated tests.

### 10.6 Data Management

- Data should be stored in a relational database.
- Important records should have appropriate creation and update timestamps.
- The application should support reliable database backups.
- CSV exports should be available for relevant operational records.

---

## 11. Success Metrics

The following metrics will help evaluate whether the product achieves its intended goals.

| Area              | Success indicator                                                  |
| ----------------- | ------------------------------------------------------------------ |
| Member management | Staff can create, update, and find member records                  |
| Memberships       | Staff can assign and renew plans accurately                        |
| Payments          | Partial payments and outstanding balances are calculated correctly |
| Attendance        | Staff can check in eligible members and review history             |
| Enquiries         | Website enquiries appear in the dashboard                          |
| Reporting         | Owner can review basic business summaries                          |
| Security          | Role permissions prevent unauthorized access                       |
| Usability         | Common tasks can be completed without technical assistance         |

These are initial qualitative success criteria. Numerical performance targets can be defined after usability testing.

---

## 12. Assumptions and Constraints

- FitCore Gym is a hypothetical independent gym.
- The initial system supports one physical gym location.
- The gym operates in Pakistan.
- PKR is the currency.
- English is the initial application language.
- The platform is a responsive web application.
- Staff will manually record payments.
- The system will not directly connect to payment providers in the MVP.
- Attendance will be managed manually in the MVP.
- The public website and management dashboard share the same backend in v1; a future member portal would use the same backend.
- The initial release is staff-only; password reset, email verification, notifications, and member self-service are deferred.
- The estimated gym size is approximately 250–300 members and 8–12 staff members.
- These numbers are planning assumptions, not confirmed business data.

---

## 13. Dependencies

The product depends on:

- A PostgreSQL database.
- A suitable hosting environment.
- No email delivery provider is required in v1 because password reset and notifications are deferred.
- Secure authentication and session management.
- File storage for profile photos and other uploaded assets.
- A reliable backup process.

Third-party integrations should be introduced only when required by an approved feature.

---

## 14. Risks

| Risk                           | Potential impact                     | Mitigation                                             |
| ------------------------------ | ------------------------------------ | ------------------------------------------------------ |
| Incorrect payment calculations | Financial records become unreliable  | Define and test payment business rules                 |
| Incorrect membership dates     | Invalid access or renewal issues     | Centralize membership status logic                     |
| Weak role permissions          | Unauthorized access to business data | Enforce permissions on the backend                     |
| Duplicate transactions         | Incorrect financial reports          | Use database transactions and idempotency where needed |
| Scope expansion                | Delayed MVP delivery                 | Maintain release boundaries                            |
| Complicated staff workflows    | Low adoption                         | Prioritize simple front-desk workflows                 |
| Unvalidated assumptions        | Building unnecessary features        | Review workflows with a real gym before production use |

---

## 15. Acceptance Criteria for MVP

The MVP can be considered functionally complete when:

- Staff can securely log in.
- Roles and permissions work correctly.
- Staff can create and manage member records.
- Staff can create membership plans and assign them to members.
- Membership renewals preserve historical records.
- Payment records support partial payments.
- Outstanding balances are calculated correctly.
- Staff can generate payment receipts.
- Eligible members can be checked in.
- Invalid members are prevented from checking in.
- Website enquiries appear in the dashboard.
- Staff can convert enquiries into members.
- The owner can view basic operational summaries.
- Staff accounts can be created and deactivated by authorized staff.
- Basic expense records can be maintained.
- The application works on desktop and mobile.
- Important business operations are protected by automated tests.

---

## 16. Open Questions

These decisions can be finalized before implementation or validated during product development.

1. Should membership renewals begin immediately or start after the current membership expires?
2. Should membership freezing extend the expiry date automatically?
3. Can a member hold multiple active memberships for different services?
4. Should members be allowed to update their own contact information?
5. What exact permissions should receptionists and managers have?
6. Should the gym allow walk-in attendance without a registered membership?
7. Should receipts be printable, downloadable as PDF, or both?
8. Should the system support membership discounts and promotional pricing?
9. What should happen when a payment is refunded?
10. What data should be visible to trainers?

---

## 17. Document Status

This PRD defines the initial functional and non-functional requirements for the FitCore Gym Management Platform.

It is a planning document based on hypothetical business assumptions. Requirements may change after reviewing the workflows with an actual gym owner or staff.

**Next planning documents:**

- `USER_PERSONAS.md`
- `USER_FLOWS.md`
- `SYSTEM_ARCHITECTURE.md`
- `DATABASE_SCHEMA.md`
- `API_SPECIFICATION.md`
- `DEVELOPMENT_ROADMAP.md`
- `TESTING_STRATEGY.md`
