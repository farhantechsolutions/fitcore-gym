# User Flows — FitCore Gym

**Project:** FitCore Gym Management Platform  
**Document status:** Draft  
**Version:** 1.0

---

## 1. Purpose

This document describes the primary user journeys within FitCore Gym.

It defines:

- How users move through the application.
- What actions they can perform.
- What information they provide.
- How the system responds.
- What happens when an operation succeeds or fails.

These flows are based on the hypothetical business requirements defined in `BUSINESS_OVERVIEW.md` and `PRD.md`.

## 2. Main Application Areas

The platform consists of three main application areas.

| Application          | Users                                 | Purpose                                |
| -------------------- | ------------------------------------- | -------------------------------------- |
| Public Website       | Visitors                              | Discover the gym and submit enquiries  |
| Management Dashboard | Owner, Manager, Receptionist, Trainer | Manage gym operations                  |
| Member Portal        | Members                               | Access personal membership information |

All three areas communicate with the same backend and use a shared database.

---

# 3. Authentication Flows

## 3.1 Staff Login

**Actor:** Owner, Manager, Receptionist, Trainer

**Goal:** Access the management dashboard.

### Flow

1. User opens the staff login page.
2. User enters email and password.
3. User submits the form.
4. System validates the credentials.
5. System verifies that the account is active.
6. System creates an authenticated session.
7. System determines the user's role.
8. User is redirected to the appropriate dashboard.

### Alternative Flows

**Invalid credentials:**

- Display an appropriate error.
- Keep the user on the login page.

**Inactive account:**

- Deny access.
- Display a suitable message.

**Forgot password:**

1. User selects Forgot Password.
2. User enters their email address.
3. System sends a password-reset link if the account is eligible.
4. User opens the link.
5. User enters a new password.
6. System validates and updates the password.
7. User can log in using the new password.

### Important Rules

- Users must not access protected pages without authentication.
- Role permissions must be checked on the backend.
- Passwords must never be stored in plain text.

---

## 3.2 Member Login

**Actor:** Member

**Goal:** Access the personal member portal.

### Flow

1. Member opens the member login page.
2. Member enters login credentials.
3. System validates credentials.
4. System verifies that the account is active.
5. System creates an authenticated session.
6. Member is redirected to the member dashboard.
7. The dashboard displays the member's own information.

### Important Rules

- Members must only access their own records.
- Members must not access management routes.
- Member accounts must not inherit staff permissions.

---

# 4. Member Management Flows

## 4.1 Register a New Member

**Actor:** Receptionist, Manager

**Goal:** Create a new member record.

### Flow

1. User opens the management dashboard.
2. User navigates to Members.
3. User clicks Add Member.
4. System displays the registration form.
5. User enters member information:
   - Full name.
   - Phone number.
   - Email, if available.
   - Date of birth, if collected.
   - Gender, if collected.
   - Emergency contact.
   - Address, if required.
   - Profile photo, if available.
6. User submits the form.
7. System validates the information.
8. System checks for possible duplicate records.
9. System creates the member.
10. System displays a success message.
11. The new member appears in the member list.

### Alternative Flows

**Validation failure:**

- Display field-specific validation errors.
- Preserve entered values.

**Possible duplicate:**

- Notify the user.
- Allow them to review the existing record before proceeding.

**Creation failure:**

- Display an error.
- Do not create an incomplete member record.

### Result

A new member record is available for membership assignment.

---

## 4.2 View Member Profile

**Actor:** Owner, Manager, Receptionist (and authorized Trainer for assigned members)

### Flow

1. User opens Members.
2. User searches for a member.
3. System displays matching results.
4. User selects a member.
5. System opens the member profile.

### Profile Sections

- Personal information.
- Account status.
- Current membership.
- Membership history.
- Payment history.
- Outstanding balance.
- Attendance history.
- Activity history, where permitted.

### Important Rules

- Information must depend on the user's permissions.
- Trainers should only see information relevant to their responsibilities.
- Members must use the member portal to access their own profile.

---

## 4.3 Update Member Information

**Actor:** Owner, Manager, Receptionist

### Flow

1. User opens a member profile.
2. User selects Edit.
3. System displays an editable form.
4. User updates the required fields.
5. User submits changes.
6. System validates the updated information.
7. System saves the changes.
8. System displays a confirmation message.

### Important Rules

- Updating a member's personal information must not overwrite payment or membership history.
- Important changes should be recorded in the activity log.

---

# 5. Membership Management Flows

## 5.1 Create a Membership Plan

**Actor:** Owner, Manager

### Flow

1. User opens Membership Plans.
2. User selects Create Plan.
3. System displays the plan form.
4. User enters:
   - Plan name.
   - Duration.
   - Price.
   - Description.
   - Status.
5. User submits the form.
6. System validates the information.
7. System creates the plan.
8. The plan becomes available for membership assignment if active.

### Important Rules

- Inactive plans must not be available for new assignments.
- Existing memberships must preserve their original agreed price when plan prices change.
- Plan changes must not silently modify historical membership records.

---

## 5.2 Assign a Membership to a Member

**Actor:** Receptionist, Manager

**Goal:** Give a registered member access under a membership plan.

### Flow

1. User opens a member profile.
2. User selects Assign Membership.
3. System displays available membership plans.
4. User selects a plan.
5. System displays the plan price and duration.
6. User confirms the membership start date.
7. System calculates the end date.
8. User confirms the assignment.
9. System creates a membership record.
10. System displays the new membership details.

### Important Rules

- The membership must reference the correct member and plan.
- The actual agreed price must be stored on the membership record.
- Membership start and end dates must be preserved.
- The system must prevent conflicting active memberships unless explicitly permitted.

---

## 5.3 Renew a Membership

**Actor:** Receptionist, Manager

**Goal:** Extend a member's gym access through a new membership period.

### Flow

1. User searches for a member.
2. User opens the member profile.
3. User reviews the current membership.
4. User selects Renew Membership.
5. System displays available plans.
6. User selects a plan.
7. System displays the proposed price and dates.
8. User confirms the start date.
9. System calculates the end date.
10. User confirms renewal.
11. System creates a new membership record.
12. User records the payment or proceeds to payment recording.
13. System updates the member's membership history.

### Important Date Behavior

The renewal start-date policy needs to be finalized.

Recommended initial behavior:

- If the existing membership is active, the renewal begins the day after its current end date.
- If the existing membership has expired, the new membership begins on the selected start date, defaulting to today.
- An authorized user may adjust the date when necessary.

The system must not silently shorten an existing membership period.

---

## 5.4 Freeze a Membership

**Actor:** Manager, Owner

**Goal:** Temporarily suspend a member's membership.

### Flow

1. User opens the member profile.
2. User selects the current membership.
3. User selects Freeze Membership.
4. System asks for the freeze start date and reason.
5. User enters the details.
6. User confirms.
7. System updates the membership status.
8. The membership becomes frozen.

### Important Rules

- Frozen memberships cannot be used for attendance check-in.
- The system must preserve freeze history.
- Whether freezing automatically extends the expiry date must be finalized before implementation.

---

## 5.5 Cancel a Membership

**Actor:** Manager, Owner

### Flow

1. User opens the membership record.
2. User selects Cancel Membership.
3. System requests a cancellation reason.
4. User confirms the cancellation.
5. System changes the membership status.
6. System records the cancellation details.
7. The cancelled membership remains in historical records.

### Important Rules

- Cancellation must not delete the membership.
- Financial adjustments or refunds must be recorded separately.
- Cancelled memberships cannot be used for attendance check-in.

---

# 6. Payment Management Flows

## 6.1 Record a Full Payment

**Actor:** Receptionist, Manager

### Flow

1. User opens a member profile.
2. User navigates to Payments.
3. User selects Record Payment.
4. System displays the outstanding amount.
5. User enters the amount received.
6. User selects the payment method.
7. User enters an optional reference number or note.
8. User confirms the payment.
9. System validates the payment.
10. System saves the payment transaction.
11. System updates the outstanding balance.
12. System provides a receipt.

### Important Rules

- Payment must be associated with the correct member and membership.
- The payment amount must be greater than zero.
- The payment record must include the user who recorded it.
- Payment creation and balance updates must be handled consistently.

---

## 6.2 Record a Partial Payment

**Actor:** Receptionist, Manager

**Example:** Membership costs PKR 5,000. Member pays PKR 3,000.

### Flow

1. User opens the member's membership record.
2. User selects Record Payment.
3. System displays:
   - Membership price: PKR 5,000.
   - Amount already paid: PKR 0.
   - Outstanding balance: PKR 5,000.
4. User enters PKR 3,000.
5. User selects the payment method.
6. User confirms.
7. System saves the payment.
8. System recalculates the outstanding balance.

### Expected Result

<escape>Membership price: PKR 5,000  
Amount paid: PKR 3,000  
Outstanding balance: PKR 2,000</escape>

The system must not mark the membership as fully paid.

---

## 6.3 View Payment History

**Actor:** Owner, Manager, Receptionist; Member for their own records

### Flow

1. User opens a member profile or member portal.
2. User navigates to Payments.
3. System retrieves relevant payment records.
4. System displays payment dates, amounts, methods, and related membership information.
5. User can open a payment to view its receipt and details.

### Important Rules

- Members can only see their own payment records.
- Payment history must be preserved.
- Refunds and adjustments must be clearly distinguishable from ordinary payments.

---

## 6.4 Record a Refund or Adjustment

**Actor:** Owner, Manager (subject to permissions)

### Flow

1. User opens a payment record or related membership.
2. User selects Record Refund or Adjustment.
3. System requests the amount, reason, and relevant details.
4. User confirms.
5. System records the adjustment.
6. The financial balance is recalculated.
7. The activity is recorded.

### Important Rules

- Original payment records must not be silently deleted.
- Refund amounts must be validated against refundable amounts.
- Adjustments must be auditable.

---

# 7. Attendance Management Flows

## 7.1 Manual Member Check-In

**Actor:** Receptionist, Manager

**Goal:** Record a member's gym visit.

### Flow

1. User opens Attendance.
2. User searches for a member by name or phone number.
3. System displays matching members.
4. User selects the member.
5. System checks:
   - Member account status.
   - Current membership status.
   - Membership expiry date.
   - Whether the member already has an open visit.
6. If eligible, system displays a Check In action.
7. User confirms check-in.
8. System records the attendance timestamp.
9. System displays confirmation.

### Alternative Flows

**Membership expired:**

- Deny check-in.
- Display membership expiry information.

**Membership frozen:**

- Deny check-in.
- Display the current status.

**Member blocked:**

- Deny check-in.
- Display an appropriate message.

**Already checked in:**

- Prevent a duplicate check-in.
- Show the existing visit information.

### Important Rules

- Attendance must not be recorded for ineligible members.
- Check-in must be protected against duplicate submissions.
- Staff corrections must be logged.

---

## 7.2 View Attendance History

**Actor:** Owner, Manager, Receptionist; Member for their own records

### Flow

1. User opens Attendance or a member profile.
2. User selects the required date range or member.
3. System retrieves matching attendance records.
4. System displays the results.
5. User can review visit dates and timestamps.

### Reports

- Today's attendance.
- Attendance by date range.
- Individual member attendance history.
- Members with low or declining attendance (advanced reporting in a later release).

---

# 8. Enquiry Management Flows

## 8.1 Submit an Enquiry Through the Website

**Actor:** Potential Customer

### Flow

1. Visitor opens the FitCore Gym website.
2. Visitor navigates to Contact or Membership Plans.
3. Visitor selects Submit Enquiry.
4. System displays the enquiry form.
5. Visitor enters:
   - Name.
   - Phone number.
   - Email, if available.
   - Interested service or plan.
   - Message.
6. Visitor submits the form.
7. System validates the information.
8. System creates an enquiry record.
9. Visitor sees a confirmation message.
10. Staff can view the enquiry in the dashboard.

### Important Rules

- The public form must be protected against spam and abuse.
- Public visitors must not access other enquiries.
- Duplicate submissions should be handled appropriately.

---

## 8.2 Create a Manual Enquiry

**Actor:** Receptionist, Manager

### Flow

1. User opens Enquiries.
2. User selects Add Enquiry.
3. User enters customer information.
4. User selects the source:
   - Walk-in.
   - Phone.
   - WhatsApp.
   - Social media.
   - Other.
5. User enters notes and follow-up information.
6. User saves the enquiry.
7. The enquiry appears in the enquiry list.

---

## 8.3 Follow Up on an Enquiry

**Actor:** Receptionist, Manager

### Flow

1. User opens the enquiry list.
2. User searches for or filters an enquiry.
3. User opens the enquiry.
4. User reviews customer details and previous notes.
5. User contacts the potential customer outside the system.
6. User adds a follow-up note.
7. User updates the enquiry status.
8. User sets another follow-up date if needed.

### Important Rules

- Follow-up history should be preserved.
- Status changes should be recorded.
- The system should make overdue follow-ups easy to identify.

---

## 8.4 Convert an Enquiry into a Member

**Actor:** Receptionist, Manager

### Flow

1. User opens an enquiry.
2. User selects Convert to Member.
3. System checks for an existing member with matching details.
4. User reviews the customer information.
5. User confirms the conversion.
6. System creates the member record.
7. System marks the enquiry as Converted.
8. User can proceed to assign a membership.
9. The original enquiry remains available for reference.

### Important Rules

- Conversion should not create accidental duplicate members.
- Relevant enquiry information should carry over to the member record.
- The enquiry's history must remain intact.

---

# 9. Dashboard and Reporting Flows

## 9.1 Owner Dashboard

**Actor:** Owner

### Flow

1. Owner logs in.
2. System identifies the Owner role.
3. System displays the owner dashboard.
4. Dashboard loads relevant business information.

### Dashboard Information

- Total members.
- Active memberships.
- Expired memberships.
- Upcoming expirations.
- Daily and monthly collections.
- Outstanding balances.
- Daily attendance.
- Basic expense summaries.
- Recent activities.

### Important Rules

- Financial information must be calculated from valid records.
- Dashboard figures should not be hardcoded.
- Reports must respect date ranges and relevant permissions.

---

## 9.2 Operational Dashboard

**Actor:** Manager, Receptionist

### Flow

1. Staff member logs in.
2. System identifies their role.
3. System displays the appropriate dashboard.
4. Staff can access relevant operational information.

### Receptionist Dashboard Priorities

- Quick member search.
- Today's attendance.
- Expiring memberships.
- Pending enquiries.
- Recent payments.
- Quick actions for common tasks.

### Manager Dashboard Priorities

- Active and expired memberships.
- Collection summaries.
- Attendance summaries.
- Upcoming expirations.
- Enquiry status overview.
- Recent staff activity.

---

# 10. Member Portal Flows

## 10.1 View Membership Information

**Actor:** Member

### Flow

1. Member logs in.
2. Member opens the dashboard.
3. System retrieves the member's current membership.
4. System displays:
   - Membership plan.
   - Membership status.
   - Start date.
   - Expiry date.
   - Outstanding balance, if applicable.

---

## 10.2 View Payment History

**Actor:** Member

### Flow

1. Member opens the portal.
2. Member selects Payments.
3. System retrieves their payment history.
4. System displays transaction details.
5. Member opens a payment to view the receipt.

### Important Rules

- Members must only access their own transactions.
- Members cannot create, edit, or delete payment records.

---

## 10.3 View Attendance History

**Actor:** Member

### Flow

1. Member opens the portal.
2. Member selects Attendance.
3. System retrieves their attendance records.
4. System displays previous visits and timestamps.

---

# 11. Expense Management Flows

## 11.1 Record an Expense

**Actor:** Owner, Manager (subject to permissions)

### Flow

1. User opens Expenses.
2. User selects Add Expense.
3. User enters:
   - Expense title.
   - Amount.
   - Category.
   - Date.
   - Description.
4. User submits the form.
5. System validates the data.
6. System saves the expense.
7. Expense appears in the expense list and relevant summaries.

### Important Rules

- Expense records must identify who created them.
- Editing or correcting expenses should be logged.
- Expenses must not be confused with member payment transactions.

---

# 12. Cross-Application Data Flows

The following examples explain how information moves between the public website, management dashboard, member portal, backend, and database.

## 12.1 Website Enquiry to Member

<escape>Public Website
↓
Enquiry Form
↓
Backend Validation
↓
Database: Enquiry Created
↓
Management Dashboard
↓
Staff Follow-Up
↓
Convert Enquiry
↓
Database: Member Created
↓
Assign Membership
↓
Member Portal Access</escape>

## 12.2 Membership Payment

<escape>Receptionist
↓
Open Member Profile
↓
Select Membership
↓
Record Payment
↓
Backend Validates Amount
↓
Database Transaction
↓
Update Payment Records
↓
Calculate Outstanding Balance
↓
Generate Receipt
↓
Updated Member Portal</escape>

## 12.3 Attendance Check-In

<escape>Receptionist
↓
Search Member
↓
Backend Checks Eligibility
↓
Validate Membership and Account
↓
Check Existing Visit
↓
Create Attendance Record
↓
Update Attendance History
↓
Dashboard and Member Portal</escape>

---

# 13. Error and Edge-Case Handling

The application must handle unexpected situations clearly.

| Situation                        | Expected behavior                           |
| -------------------------------- | ------------------------------------------- |
| Invalid form data                | Show field-level errors                     |
| Duplicate member information     | Warn staff and allow review                 |
| Expired membership               | Prevent check-in                            |
| Frozen membership                | Prevent check-in                            |
| Blocked member                   | Prevent check-in                            |
| Duplicate check-in               | Prevent duplicate attendance                |
| Payment exceeds permitted amount | Reject or request authorized adjustment     |
| Duplicate payment submission     | Prevent duplicate transaction               |
| Unauthorized action              | Deny access                                 |
| Inactive user                    | Deny login                                  |
| Database failure                 | Show a safe error and avoid partial updates |
| Missing member record            | Show a not-found message                    |
| Expired password-reset link      | Reject the link and allow a new request     |

---

# 14. Flow Prioritization

| Flow                        | Release   | Priority |
| --------------------------- | --------- | -------- |
| Staff login                 | MVP       | Critical |
| Member registration         | MVP       | Critical |
| Member profile              | MVP       | High     |
| Membership plan creation    | MVP       | High     |
| Assign membership           | MVP       | Critical |
| Membership renewal          | MVP       | Critical |
| Record full payment         | MVP       | Critical |
| Record partial payment      | MVP       | Critical |
| Payment history and receipt | MVP       | High     |
| Manual attendance check-in  | MVP       | Critical |
| Attendance history          | MVP       | High     |
| Website enquiry             | MVP       | High     |
| Manual enquiry creation     | MVP       | High     |
| Enquiry follow-up           | MVP       | High     |
| Enquiry conversion          | MVP       | High     |
| Owner dashboard             | MVP       | High     |
| Member portal               | MVP       | High     |
| Expense recording           | MVP       | Medium   |
| QR attendance               | Release 2 | Medium   |
| Trainer management          | Release 2 | Medium   |
| Class booking               | Release 2 | Medium   |
| WhatsApp notifications      | Release 2 | Medium   |
| Online payments             | Release 3 | Low      |
| Biometric integration       | Release 3 | Low      |

---

# 15. Decisions to Finalize Before Development

Some workflow details need explicit business decisions before we implement them:

1. **Membership renewal:** Should an early renewal start after the current membership expires? The recommended default is yes.
2. **Membership freezing:** Should frozen days be added to the expiry date automatically?
3. **Attendance:** Should members be checked out, or is recording check-in sufficient for the MVP?
4. **Payment balance:** Can staff record an overpayment as member credit, or should it be rejected?
5. **Refunds:** Should refunds reduce the amount paid against the membership or be handled as separate financial adjustments?
6. **Member access:** Should staff create member accounts manually, or should members receive an invitation?
7. **Duplicate records:** Which fields should trigger a duplicate warning: phone, email, or both?
8. **Member status:** Should blocking a member automatically prevent portal login as well as gym check-in?

These decisions will affect the database model and backend business logic.

---

## 16. Related Documents

- `BUSINESS_OVERVIEW.md`
- `PRD.md`
- `USER_PERSONAS.md`
- `USER_FLOWS.md`
- `SYSTEM_ARCHITECTURE.md` — Next document
- `DATABASE_SCHEMA.md`
- `API_SPECIFICATION.md`
- `DEVELOPMENT_ROADMAP.md`
- `TESTING_STRATEGY.md`
