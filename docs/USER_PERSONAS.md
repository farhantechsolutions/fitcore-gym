# User Personas — FitCore Gym

**Project:** FitCore Gym Management Platform  
**Document status:** Draft  
**Version:** 1.0

---

## 1. Purpose

This document defines the primary user types of the FitCore Gym Management Platform.

Understanding these users will help us design a system that solves real operational problems rather than simply providing a collection of features.

The personas below are fictional representations based on the assumptions in `BUSINESS_OVERVIEW.md`. They have not been validated through interviews with actual gym staff or members.

## 2. Persona Overview

The platform has six primary user types:

| Persona | Role               | Main responsibility                    |
| ------- | ------------------ | -------------------------------------- |
| Ahmed   | Owner              | Business oversight and decision-making |
| Usman   | Manager            | Daily gym operations                   |
| Ali     | Receptionist       | Front-desk and member management       |
| Hamza   | Trainer            | Member training and guidance           |
| Bilal   | Member             | Fitness activities and membership      |
| Sara    | Potential customer | Exploring gym services                 |

---

## 3. Persona 1 — Gym Owner

### Ahmed — The Business Owner

**Age:** 38  
**Role:** Gym Owner  
**Technical proficiency:** Basic to intermediate  
**Primary device:** Laptop and smartphone

### Background

Ahmed owns FitCore Gym and is responsible for its overall performance.

He does not want to spend his entire day managing individual member records. He needs a clear picture of the business, including memberships, collections, expenses, and operational activity.

### Goals

- Understand the overall performance of the gym.
- Monitor membership growth and expirations.
- Review daily and monthly collections.
- Monitor staff activities.
- Reduce administrative workload.
- Make better business decisions.

### Frustrations

- Having to ask staff for basic business information.
- Difficulty understanding how much money has been collected.
- Not knowing which memberships are expiring.
- Limited visibility into inactive members.
- Important information being scattered across different records.

### Needs from the Platform

- Business overview dashboard.
- Membership and revenue summaries.
- Expense tracking.
- Staff account and permission management.
- Membership expiry reports.
- Recent activity logs.
- Access to important operational records.

### Key User Story

> As a gym owner, I want to see the overall business performance from one dashboard so that I can make informed decisions without manually collecting information from staff.

### Priority

**High**

---

## 4. Persona 2 — Gym Manager

### Usman — The Operations Manager

**Age:** 32  
**Role:** Gym Manager  
**Technical proficiency:** Intermediate  
**Primary device:** Laptop and smartphone

### Background

Usman is responsible for ensuring that the gym operates smoothly every day.

He coordinates front-desk activities, monitors memberships, handles operational issues, and makes sure staff members can perform their responsibilities.

### Goals

- Keep daily operations organized.
- Monitor active and expired memberships.
- Ensure member records are accurate.
- Review payment and attendance activity.
- Handle operational problems quickly.
- Monitor staff performance and activity.

### Frustrations

- Staff using inconsistent processes.
- Difficulty finding member information.
- Missing membership renewal follow-ups.
- Incomplete payment records.
- Having to manually prepare operational reports.

### Needs from the Platform

- Operational dashboard.
- Member management.
- Membership management.
- Payment and attendance overview.
- Enquiry management.
- Basic reports.
- Appropriate staff management permissions.

### Key User Story

> As a gym manager, I want to manage memberships, payments, and daily operations from one place so that I can keep the gym running smoothly.

### Priority

**High**

---

## 5. Persona 3 — Receptionist

### Ali — The Front-Desk Employee

**Age:** 25  
**Role:** Receptionist  
**Technical proficiency:** Basic  
**Primary device:** Desktop computer or tablet

### Background

Ali handles most customer-facing administrative activities.

He registers new members, answers enquiries, checks memberships, records payments, and checks members into the gym.

His work is time-sensitive, especially during busy hours when several customers arrive together.

### Goals

- Register new members quickly.
- Find existing members easily.
- Check membership validity.
- Record payments accurately.
- Check members into the gym.
- Follow up with potential customers.

### Frustrations

- Searching through spreadsheets or paper records.
- Slow registration processes.
- Uncertainty about outstanding payments.
- Difficulty identifying expired memberships.
- Managing enquiries from multiple channels.
- Repeating the same information-entry tasks.

### Needs from the Platform

- Simple front-desk dashboard.
- Quick member search.
- New member registration.
- Membership assignment and renewal.
- Payment recording.
- Receipt generation.
- Fast attendance check-in.
- Enquiry tracking.

### Key User Stories

> As a receptionist, I want to find a member quickly so that I can check their membership without delaying them.

> As a receptionist, I want to record partial payments so that the system accurately tracks the remaining balance.

> As a receptionist, I want to check members into the gym with minimal steps so that attendance management does not slow down front-desk operations.

### Priority

**Very High**

The receptionist is one of the most frequent users of the MVP. The front-desk experience should be particularly simple and efficient.

---

## 6. Persona 4 — Gym Trainer

### Hamza — The Fitness Trainer

**Age:** 29  
**Role:** Gym Trainer  
**Technical proficiency:** Basic to intermediate  
**Primary device:** Smartphone

### Background

Hamza works directly with gym members, helping them with exercises, training routines, and fitness goals.

He needs access to relevant information about the members assigned to him, but he does not need access to sensitive business information such as financial reports.

### Goals

- View assigned members.
- Understand relevant member information.
- Manage training sessions.
- Review class schedules.
- Keep track of assigned responsibilities.

### Frustrations

- Not knowing which members are assigned to him.
- Difficulty keeping track of training schedules.
- Depending on other staff for basic member information.
- Lack of centralized training-related information.

### Needs from the Platform

- Assigned member list.
- Relevant member profiles.
- Training schedules.
- Class schedules.
- Personal training session information.

### Key User Story

> As a trainer, I want to see the members assigned to me and their relevant information so that I can manage their training more effectively.

### Priority

**Medium**

Advanced trainer functionality belongs to a later release. Trainer access and permissions should still be considered in the initial role design.

---

## 7. Persona 5 — Gym Member

### Bilal — The Existing Member

**Age:** 24  
**Role:** Gym Member  
**Technical proficiency:** Intermediate  
**Primary device:** Smartphone

### Background

Bilal has an active membership at FitCore Gym.

He regularly visits the gym and wants easy access to basic account information without having to contact the receptionist for everything.

### Goals

- Know when his membership expires.
- Check payment history.
- View attendance history.
- Keep personal information up to date.
- Find class information.
- Manage bookings when class booking becomes available.

### Frustrations

- Not knowing the exact membership expiry date.
- Having to contact reception to confirm payment records.
- Not having access to personal attendance history.
- Missing information about available classes.

In v1, staff manage these records and members receive receipts and updates from reception. The needs below describe the deferred member portal.

### Needs from the Platform

- Personal member dashboard.
- Membership status and expiry date.
- Payment history.
- Outstanding balance.
- Attendance history.
- Profile information.
- Class schedules and bookings in a future release.

### Key User Stories

> As a member, I want to see my membership expiry date so that I know when I need to renew.

> As a member, I want to view my payment history so that I can verify my payments.

> As a member, I want to see my attendance history so that I can track my gym visits.

### Priority

**Future**

Members are managed by staff in v1. The member portal is postponed to a future update; the schema keeps an optional Member–User link ready for it.

---

## 8. Persona 6 — Potential Customer

### Sara — The Interested Visitor

**Age:** 27  
**Role:** Potential Customer  
**Technical proficiency:** Intermediate  
**Primary device:** Smartphone

### Background

Sara is interested in joining a gym but has not yet chosen one.

She discovers FitCore Gym through social media or a search engine and visits its website to learn about its services, trainers, facilities, and membership prices.

She wants enough information to decide whether to visit the gym or request a trial.

### Goals

- Understand what the gym offers.
- Explore membership plans.
- Learn about trainers and facilities.
- Find the gym's location.
- Contact the gym easily.
- Request a free trial.

### Frustrations

- Unclear membership pricing.
- Outdated website information.
- Difficulty finding contact details.
- No easy way to ask questions.
- Having to visit the gym just to understand basic services.

### Needs from the Platform

- Professional public website.
- Clear service descriptions.
- Membership plans and pricing.
- Trainer profiles.
- Contact information and location.
- Enquiry form.
- Free-trial request form.

### Key User Story

> As a potential customer, I want to explore the gym's services and membership plans online so that I can decide whether to join.

### Priority

**High**

The public website is important for attracting and converting potential customers.

---

## 9. Persona Prioritization

Not every persona interacts with the platform equally often.

| Persona            | MVP importance | Expected usage       |
| ------------------ | -------------- | -------------------- |
| Owner              | High           | Regular              |
| Manager            | High           | Daily                |
| Receptionist       | Very high      | Multiple times daily |
| Trainer            | Medium         | Limited in MVP       |
| Member             | High           | Regular              |
| Potential customer | High           | Before joining       |

### Primary Design Priorities

1. **Receptionist:** Optimize common operations such as member search, registration, payments, and check-in.
2. **Manager:** Make operational information easy to access and manage.
3. **Owner:** Provide useful business summaries without overwhelming the dashboard.
4. **Member (future portal):** Keep member data ready to expose through a simple mobile-friendly portal in a future release.
5. **Potential customer:** Make the public website clear, trustworthy, and easy to navigate.
6. **Trainer:** Establish appropriate role boundaries and prepare for future training features.

---

## 10. Important UX Principles

Based on these personas, the platform should follow these principles:

### 10.1 Keep Front-Desk Tasks Fast

Common tasks should require as few steps as practical.

Examples:

- Finding a member.
- Checking membership status.
- Recording a payment.
- Checking a member in.

### 10.2 Make Important Information Visible

Staff should not need to navigate through multiple pages to find basic information.

Examples:

- Membership expiry.
- Outstanding balance.
- Membership status.
- Recent attendance.

### 10.3 Use Role-Based Interfaces

Different users have different responsibilities.

A receptionist should not see unnecessary financial analytics or system configuration options. When the member portal is introduced, a member should not see staff management features.

### 10.4 Design for Mobile

The public website should be mobile-friendly.

The management dashboard should work on smaller screens, although desktop and tablet usage will be especially important for front-desk workflows. A future member portal must also be mobile-friendly.

### 10.5 Avoid Technical Complexity

The system is intended for gym staff, not software developers.

Use clear language, recognizable actions, helpful validation, and understandable status labels.

---

## 11. Validation Status

These personas are initial design assumptions.

Before deploying the system for a real gym, the following should be validated:

- Who handles member registration?
- Who is responsible for collecting payments?
- Does the gym manager also work at reception?
- Do trainers need access to member profiles?
- Do members actually want a self-service portal?
- What information does the owner review daily?
- Which tasks take the most time during busy hours?

The purpose of validation is to adjust the product around real working practices rather than forcing gym staff to adapt to unnecessary software complexity.

---

## 12. Related Documents

- `BUSINESS_OVERVIEW.md`
- `PRD.md`
- `USER_FLOWS.md` — Next document
- `SYSTEM_ARCHITECTURE.md`
- `DATABASE_SCHEMA.md`
- `API_SPECIFICATION.md`
- `DEVELOPMENT_ROADMAP.md`
- `TESTING_STRATEGY.md`
