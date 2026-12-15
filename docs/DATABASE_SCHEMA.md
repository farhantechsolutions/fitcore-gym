# FitCore Gym — Database Schema

## 1. Database design overview

**Database:** PostgreSQL  
**ORM:** Prisma  
**Authentication:** Auth.js  
**Authorization:** Custom Role-Based Access Control (RBAC)

The database is designed for a single-location gym management application.

### Design principles

1. Keep authentication users separate from gym members.
2. Keep membership plans separate from individual memberships.
3. Keep payments separate from memberships.
4. Preserve historical records instead of overwriting them.
5. Use relational tables and foreign keys.
6. Use database transactions for financial and attendance operations.
7. Store monetary values using decimal types, not floating-point numbers.
8. Use timestamps consistently and interpret gym operations in the `Asia/Karachi` timezone.
9. Use soft deactivation where historical records must remain available.
10. Avoid implementing future-release modules in the MVP unnecessarily.

---

# 2. Authentication and authorization

## 2.1 User

**Purpose:** Represents anyone who can log in to FitCore Gym.

A user can be an owner, manager, receptionist, trainer or member.

| Field         | Type       | Description                  |
| ------------- | ---------- | ---------------------------- |
| id            | String     | Primary key                  |
| name          | String     | User's full name             |
| email         | String     | Unique login email           |
| emailVerified | DateTime?  | Email verification timestamp |
| passwordHash  | String?    | Securely hashed password     |
| image         | String?    | Profile image URL            |
| status        | UserStatus | ACTIVE or DISABLED           |
| createdAt     | DateTime   | Account creation time        |
| updatedAt     | DateTime   | Last update time             |

**Relationships:**

- Has many UserRoles.
- Has many Auth.js Accounts.
- Has many Auth.js Sessions (adapter compatibility; not used for initial JWT sessions).
- May have one Member profile.
- May create payments, expenses, enquiries and attendance records.
- May create audit log entries.

**Important:** Never store plain-text passwords.

A member can exist without a User account. The User-to-Member relationship is optional.

## 2.2 Account (Auth.js)

**Purpose:** Stores linked authentication provider accounts.

This is part of the Auth.js Prisma Adapter schema.

| Field             | Type    | Description                   |
| ----------------- | ------- | ----------------------------- |
| id                | String  | Primary key                   |
| userId            | String  | Related User                  |
| type              | String  | Provider account type         |
| provider          | String  | Provider name                 |
| providerAccountId | String  | Provider's account identifier |
| refresh_token     | String? | Refresh token                 |
| access_token      | String? | Access token                  |
| expires_at        | Int?    | Token expiry                  |
| token_type        | String? | Token type                    |
| scope             | String? | OAuth scopes                  |
| id_token          | String? | Identity token                |
| session_state     | String? | Provider session state        |

**Constraints:**

- Unique combination of provider and providerAccountId.
- Delete linked accounts when their user is deleted, subject to account-retention policy.

Initially, we may not use OAuth accounts, but this model keeps the application compatible with the standard Prisma Adapter.

## 2.3 Session (Auth.js)

**Purpose:** Standard Auth.js adapter session model.

| Field        | Type     | Description          |
| ------------ | -------- | -------------------- |
| id           | String   | Primary key          |
| sessionToken | String   | Unique session token |
| userId       | String   | Related User         |
| expires      | DateTime | Expiry timestamp     |

**Initial implementation:** Auth.js JWT session strategy. The Session model is retained for adapter compatibility and possible future authentication changes; it will not be the active session store for Credentials authentication.

## 2.4 VerificationToken (Auth.js)

**Purpose:** Stores verification tokens for Auth.js email-based authentication flows.

| Field      | Type     | Description         |
| ---------- | -------- | ------------------- |
| identifier | String   | Email or identifier |
| token      | String   | Verification token  |
| expires    | DateTime | Expiry timestamp    |

**Constraint:** Unique combination of identifier and token.

## 2.5 PasswordResetToken

**Purpose:** Handles our custom email/password reset workflow.

| Field     | Type      | Description             |
| --------- | --------- | ----------------------- |
| id        | String    | Primary key             |
| userId    | String    | Related User            |
| tokenHash | String    | Hashed reset token      |
| expiresAt | DateTime  | Token expiry            |
| usedAt    | DateTime? | When the token was used |
| createdAt | DateTime  | Creation timestamp      |

A reset token must be single-use and expire after a short period.

## 2.6 Role

**Purpose:** Defines the roles available in the application.

| Field       | Type     | Description        |
| ----------- | -------- | ------------------ |
| id          | String   | Primary key        |
| name        | String   | Unique role name   |
| description | String?  | Role description   |
| createdAt   | DateTime | Creation timestamp |
| updatedAt   | DateTime | Last update        |

Initial roles:

- OWNER
- MANAGER
- RECEPTIONIST
- TRAINER
- MEMBER

## 2.7 Permission

**Purpose:** Defines individual actions that users may perform.

| Field       | Type    | Description                  |
| ----------- | ------- | ---------------------------- |
| id          | String  | Primary key                  |
| key         | String  | Unique permission identifier |
| description | String? | Permission description       |

Example permission keys:

- `members.view`
- `members.create`
- `members.update`
- `members.deactivate`
- `members.view_financials`
- `memberships.view`
- `memberships.create`
- `memberships.renew`
- `payments.view`
- `payments.create`
- `payments.refund`
- `attendance.view`
- `attendance.check_in`
- `attendance.correct`
- `expenses.view`
- `expenses.create`
- `reports.view`
- `settings.manage`
- `staff.manage`

## 2.8 UserRole

**Purpose:** Assigns roles to users.

| Field      | Type     | Description          |
| ---------- | -------- | -------------------- |
| userId     | String   | Related User         |
| roleId     | String   | Related Role         |
| assignedAt | DateTime | Assignment timestamp |

**Constraint:** Unique combination of userId and roleId.

This allows a user to have more than one role if a future business requirement needs it.

## 2.9 RolePermission

**Purpose:** Assigns permissions to roles.

| Field        | Type   | Description        |
| ------------ | ------ | ------------------ |
| roleId       | String | Related Role       |
| permissionId | String | Related Permission |

**Constraint:** Unique combination of roleId and permissionId.

Initial role permissions will be predefined and seeded into the database. Custom permission management is not part of the MVP.

---

# 3. Member management

## 3.1 Member

**Purpose:** Stores gym customer information.

A Member is a business entity, not an authentication account.

| Field                 | Type         | Description                         |
| --------------------- | ------------ | ----------------------------------- |
| id                    | String       | Primary key                         |
| memberCode            | String       | Unique gym membership/customer code |
| userId                | String?      | Optional linked login account       |
| firstName             | String       | First name                          |
| lastName              | String?      | Last name                           |
| email                 | String?      | Contact email                       |
| phone                 | String       | Contact number                      |
| dateOfBirth           | DateTime?    | Date of birth                       |
| gender                | Gender?      | Optional gender                     |
| photoUrl              | String?      | Profile photo                       |
| address               | String?      | Residential address                 |
| emergencyContactName  | String?      | Emergency contact name              |
| emergencyContactPhone | String?      | Emergency contact number            |
| status                | MemberStatus | Member status                       |
| notes                 | String?      | Internal notes                      |
| createdAt             | DateTime     | Creation timestamp                  |
| updatedAt             | DateTime     | Last update                         |

**Relationships:**

- Optional one-to-one User.
- Has many Memberships.
- Has many Payments through Memberships.
- Has many Attendance records.
- May be connected to an Enquiry.

**Member statuses:**

- ACTIVE
- INACTIVE
- BLOCKED

An expired membership does not automatically mean the member account itself should become inactive.

---

# 4. Membership management

## 4.1 MembershipPlan

**Purpose:** Stores reusable membership packages offered by the gym.

| Field         | Type          | Description                   |
| ------------- | ------------- | ----------------------------- |
| id            | String        | Primary key                   |
| name          | String        | Plan name                     |
| description   | String?       | Plan description              |
| durationValue | Int           | Duration quantity             |
| durationUnit  | DurationUnit  | DAY, WEEK, MONTH or YEAR      |
| price         | Decimal(12,2) | Default plan price            |
| isActive      | Boolean       | Whether the plan is available |
| createdAt     | DateTime      | Creation timestamp            |
| updatedAt     | DateTime      | Last update                   |

Example plans:

| Plan        | Duration  |      Price |
| ----------- | --------- | ---------: |
| Monthly     | 1 month   |  PKR 5,000 |
| Quarterly   | 3 months  | PKR 13,000 |
| Half-yearly | 6 months  | PKR 24,000 |
| Yearly      | 12 months | PKR 42,000 |

These prices are illustrative.

## 4.2 Membership

**Purpose:** Represents a particular membership purchased by a member.

| Field       | Type             | Description                    |
| ----------- | ---------------- | ------------------------------ |
| id          | String           | Primary key                    |
| memberId    | String           | Related Member                 |
| planId      | String           | Related MembershipPlan         |
| agreedPrice | Decimal(12,2)    | Actual agreed membership price |
| startDate   | DateTime         | Membership start               |
| endDate     | DateTime         | Membership end                 |
| status      | MembershipStatus | Membership lifecycle status    |
| notes       | String?          | Internal notes                 |
| createdById | String           | User who assigned membership   |
| createdAt   | DateTime         | Creation timestamp             |
| updatedAt   | DateTime         | Last update                    |

**Important rules:**

- A membership stores its own agreed price.
- Changing a plan's price must not change existing memberships.
- Renewals create new membership records.
- Payment records are connected to individual memberships.
- Membership expiry is determined by its end date.
- An expired membership should remain in history.

Initial lifecycle statuses:

- ACTIVE
- FROZEN
- CANCELLED

The effective expired state is determined by comparing the end date with the current date. We can materialize an EXPIRED status later if operational reporting requires it.

## 4.3 MembershipFreeze

**Purpose:** Records membership freeze periods.

| Field        | Type      | Description             |
| ------------ | --------- | ----------------------- |
| id           | String    | Primary key             |
| membershipId | String    | Related Membership      |
| startDate    | DateTime  | Freeze start            |
| endDate      | DateTime? | Planned or actual end   |
| reason       | String?   | Freeze reason           |
| createdById  | String    | User who created freeze |
| createdAt    | DateTime  | Creation timestamp      |
| updatedAt    | DateTime  | Last update             |

A membership may have multiple historical freeze records.

The exact policy for extending the membership expiry date must be implemented in business logic and finalized before coding.

---

# 5. Payment management

## 5.1 Payment

**Purpose:** Records money received against a membership.

| Field          | Type          | Description                  |
| -------------- | ------------- | ---------------------------- |
| id             | String        | Primary key                  |
| membershipId   | String        | Related Membership           |
| amount         | Decimal(12,2) | Amount received              |
| method         | PaymentMethod | Payment method               |
| reference      | String?       | Transaction/reference number |
| status         | PaymentStatus | Payment record status        |
| receivedAt     | DateTime      | Payment date and time        |
| recordedById   | String        | User recording payment       |
| idempotencyKey | String?       | Duplicate-request protection |
| notes          | String?       | Additional information       |
| createdAt      | DateTime      | Creation timestamp           |

**Payment methods:**

- CASH
- BANK_TRANSFER
- JAZZCASH
- EASYPAISA
- OTHER

**Payment statuses:**

- COMPLETED
- VOIDED

Only completed payments count toward collected payments.

## 5.2 PaymentRefund

**Purpose:** Records refunds against previously received payments.

| Field        | Type          | Description           |
| ------------ | ------------- | --------------------- |
| id           | String        | Primary key           |
| paymentId    | String        | Related Payment       |
| amount       | Decimal(12,2) | Refund amount         |
| reason       | String        | Refund reason         |
| refundedAt   | DateTime      | Refund date           |
| recordedById | String        | User recording refund |
| createdAt    | DateTime      | Creation timestamp    |

A refund must not exceed the remaining refundable amount of its payment.

Refunds are separate historical records rather than edits to the original payment amount.

## Payment calculation rules

Example:

- Membership agreed price: PKR 5,000
- First payment: PKR 3,000
- Second payment: PKR 1,000
- Total collected: PKR 4,000
- Outstanding balance: PKR 1,000

Formula:

`Outstanding balance = Agreed price - Completed payments + Refunds`

Refunds increase the outstanding amount again when they are applied against a membership.

Do not store a manually editable outstanding balance as the source of truth. Calculate it from the financial records.

Voided payments and refunds must be handled consistently in reports.

---

# 6. Attendance management

## 6.1 Attendance

**Purpose:** Records member visits to the gym.

| Field        | Type             | Description                 |
| ------------ | ---------------- | --------------------------- |
| id           | String           | Primary key                 |
| memberId     | String           | Related Member              |
| checkInAt    | DateTime         | Check-in timestamp          |
| checkOutAt   | DateTime?        | Check-out timestamp         |
| checkInById  | String           | User who recorded check-in  |
| checkOutById | String?          | User who recorded check-out |
| source       | AttendanceSource | MANUAL or QR                |
| notes        | String?          | Attendance notes            |
| createdAt    | DateTime         | Creation timestamp          |

**Business rules:**

- Only eligible members can check in.
- Expired, frozen, cancelled or blocked members cannot check in.
- A member cannot have multiple open visits simultaneously.
- A completed visit can be followed by another visit on the same day.
- Staff can correct attendance records with appropriate permission.

For PostgreSQL, use a partial unique index on memberId for rows where checkOutAt is null. This prevents multiple simultaneous open visits, even under concurrent requests.

The index can be added through a custom SQL migration because Prisma's schema language does not express this partial-index condition directly.

---

# 7. Enquiry and lead management

## 7.1 Enquiry

**Purpose:** Stores people interested in joining the gym.

| Field             | Type          | Description                    |
| ----------------- | ------------- | ------------------------------ |
| id                | String        | Primary key                    |
| name              | String        | Person's name                  |
| email             | String?       | Contact email                  |
| phone             | String        | Contact number                 |
| source            | EnquirySource | Where enquiry originated       |
| status            | EnquiryStatus | Current enquiry status         |
| message           | String?       | Initial message                |
| assignedToId      | String?       | Responsible staff member       |
| convertedMemberId | String?       | Resulting Member, if converted |
| createdAt         | DateTime      | Creation timestamp             |
| updatedAt         | DateTime      | Last update                    |

**Enquiry sources:**

- WEBSITE
- WALK_IN
- PHONE
- WHATSAPP
- SOCIAL_MEDIA
- REFERRAL
- OTHER

**Enquiry statuses:**

- NEW
- CONTACTED
- INTERESTED
- CONVERTED
- LOST

## 7.2 FollowUp

**Purpose:** Stores follow-up activities related to enquiries.

| Field        | Type      | Description          |
| ------------ | --------- | -------------------- |
| id           | String    | Primary key          |
| enquiryId    | String    | Related Enquiry      |
| assignedToId | String    | Responsible user     |
| scheduledAt  | DateTime? | Planned follow-up    |
| completedAt  | DateTime? | Completion timestamp |
| notes        | String?   | Follow-up notes      |
| createdAt    | DateTime  | Creation timestamp   |

An enquiry can have multiple follow-up records.

---

# 8. Expense management

## 8.1 Expense

**Purpose:** Records basic gym operating expenses.

| Field         | Type            | Description            |
| ------------- | --------------- | ---------------------- |
| id            | String          | Primary key            |
| title         | String          | Expense title          |
| description   | String?         | Details                |
| category      | ExpenseCategory | Expense category       |
| amount        | Decimal(12,2)   | Expense amount         |
| paymentMethod | PaymentMethod   | Payment method         |
| expenseDate   | DateTime        | Expense date           |
| recordedById  | String          | User who recorded it   |
| receiptUrl    | String?         | Optional receipt image |
| createdAt     | DateTime        | Creation timestamp     |
| updatedAt     | DateTime        | Last update            |

Initial expense categories:

- RENT
- UTILITIES
- EQUIPMENT
- MAINTENANCE
- SALARIES
- CLEANING
- MARKETING
- OTHER

This is basic expense tracking, not a complete accounting system.

---

# 9. Notifications

## 9.1 Notification

**Purpose:** Stores in-app notifications for users.

| Field     | Type             | Description           |
| --------- | ---------------- | --------------------- |
| id        | String           | Primary key           |
| userId    | String           | Recipient User        |
| title     | String           | Notification title    |
| message   | String           | Notification message  |
| type      | NotificationType | Notification category |
| isRead    | Boolean          | Read status           |
| readAt    | DateTime?        | Read timestamp        |
| createdAt | DateTime         | Creation timestamp    |

Initial notification types:

- MEMBERSHIP_EXPIRING
- MEMBERSHIP_EXPIRED
- PAYMENT_RECEIVED
- PAYMENT_REFUNDED
- GENERAL

Email delivery can be handled separately through the email service. Delivery tracking and retry queues can be introduced when needed.

---

# 10. Settings and audit logs

## 10.1 GymSetting

**Purpose:** Stores configurable gym settings.

| Field       | Type     | Description              |
| ----------- | -------- | ------------------------ |
| id          | String   | Primary key              |
| key         | String   | Unique setting key       |
| value       | Json     | Setting value            |
| updatedById | String?  | User who last updated it |
| updatedAt   | DateTime | Last update              |

Examples:

- Gym name
- Contact information
- Address
- Currency
- Timezone
- Membership reminder settings

For this application, the initial currency is PKR and the timezone is Asia/Karachi.

## 10.2 AuditLog

**Purpose:** Records important system actions.

| Field      | Type     | Description                   |
| ---------- | -------- | ----------------------------- |
| id         | String   | Primary key                   |
| userId     | String?  | User who performed the action |
| action     | String   | Action performed              |
| entityType | String   | Affected entity               |
| entityId   | String?  | Affected record ID            |
| metadata   | Json?    | Relevant change details       |
| ipAddress  | String?  | Request IP, when appropriate  |
| createdAt  | DateTime | Event timestamp               |

Examples:

- Member created
- Membership assigned
- Membership cancelled
- Payment recorded
- Payment refunded
- Attendance corrected
- Staff account disabled
- Permission changed

Audit records should not be casually deleted or modified.

---

# 11. Future-release entities

These are not required for the MVP. Add them when their features are actually implemented.

| Entity               | Purpose                               | Release   |
| -------------------- | ------------------------------------- | --------- |
| TrainerProfile       | Trainer-specific information          | Release 2 |
| MemberTrainer        | Trainer/member assignments            | Release 2 |
| Class                | Group fitness classes                 | Release 2 |
| ClassSchedule        | Class dates and times                 | Release 2 |
| ClassBooking         | Member class bookings                 | Release 2 |
| ClassAttendance      | Attendance at group classes           | Release 2 |
| Announcement         | Gym-wide member announcements         | Release 2 |
| NotificationDelivery | Email/WhatsApp delivery tracking      | Release 2 |
| WebhookEvent         | External integration event processing | Release 2 |
| Payroll              | Staff salary management               | Release 3 |
| InventoryItem        | Gym inventory                         | Release 3 |
| WorkoutPlan          | Member workout plans                  | Release 3 |
| FitnessProgress      | Member progress tracking              | Release 3 |
| Branch               | Multiple gym locations                | Release 3 |

---

# 12. Entity relationships

The main relationships are:

- User → UserRole → Role
- Role → RolePermission → Permission
- User → Account
- User → Session
- User → Member (optional one-to-one)
- Member → Membership (one-to-many)
- MembershipPlan → Membership (one-to-many)
- Membership → MembershipFreeze (one-to-many)
- Membership → Payment (one-to-many)
- Payment → PaymentRefund (one-to-many)
- Member → Attendance (one-to-many)
- Enquiry → FollowUp (one-to-many)
- Enquiry → Member (optional conversion relationship)
- User → Notification (one-to-many)
- User → AuditLog (one-to-many)

---

# 13. Important database constraints and indexes

## Unique constraints

- User.email
- Role.name
- Permission.key
- UserRole(userId, roleId)
- RolePermission(roleId, permissionId)
- Member.memberCode
- MembershipPlan.name, if plan names must be unique
- Account(provider, providerAccountId)
- Session.sessionToken
- GymSetting.key

## Useful indexes

- Member.phone
- Member.status
- Membership.memberId
- Membership.endDate
- Membership.status
- Payment.membershipId
- Payment.receivedAt
- Attendance.memberId
- Attendance.checkInAt
- Enquiry.status
- Enquiry.source
- FollowUp.scheduledAt
- Expense.expenseDate
- Notification(userId, isRead)
- AuditLog(entityType, entityId)
- AuditLog.createdAt

Do not make phone numbers globally unique without confirming that the gym requires it. Family members may share contact numbers.

## Financial integrity

- Use PostgreSQL Decimal columns for money.
- Never use JavaScript floating-point arithmetic as the financial source of truth.
- Validate payment amounts on the server.
- Use transactions for payments, refunds and membership operations.
- Prevent over-refunding.
- Protect payment creation from duplicate requests using idempotency keys.
- Keep original payment records and refund history.

## Deletion policy

- Do not cascade-delete financial history when deleting a member.
- Prefer deactivation or archival over destructive deletion.
- Preserve audit logs.
- Auth.js Account and Session records can follow the adapter's user-deletion behavior, subject to our retention requirements.
- Apply explicit deletion policies to business records.

---

# 14. Important decisions to finalize before Prisma implementation

The following business rules still need explicit decisions:

1. Can one member have multiple simultaneous active memberships?
2. Does membership renewal start immediately or after the current membership expires?
3. Does freezing extend the membership end date automatically?
4. Can a member check in when an outstanding balance exists?
5. Can staff record an overpayment?
6. Should refunds require owner approval?
7. Can a member's email address be shared with another member?
8. Should members be allowed to update their own contact details?
9. Can a disabled staff user retain an existing active session?
10. What is the exact policy for membership cancellation and partial refunds?

These should be settled before implementing the corresponding business logic.

---

# 15. Recommended implementation order

1. User, Role, Permission, UserRole, RolePermission
2. Auth.js models and password reset
3. Member
4. MembershipPlan and Membership
5. MembershipFreeze
6. Payment and PaymentRefund
7. Attendance
8. Enquiry and FollowUp
9. Expense
10. Notification
11. GymSetting and AuditLog

After the models are finalized, create the Prisma schema, validate relations, generate migrations and build the ER diagram.

**This is the proposed MVP database design for FitCore Gym. It is not yet the final Prisma implementation.**
