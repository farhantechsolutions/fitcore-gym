# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Potential customers** in Islamabad researching a gym, comparing membership plans, and requesting a free trial or enquiry.
- **Members** who need to see their own membership, payment, and attendance information.
- **Gym staff** — owner, manager, receptionist, and trainer — who run front-desk and operational work. The receptionist is the highest-frequency operational user.

## Product Purpose

FitCore Gym is a single-location gym management platform that combines a public marketing site, an internal operations dashboard, and a member portal. It replaces fragmented front-desk work — paper registers, spreadsheets, and chat threads — with one system covering enquiries, members, memberships, payments, attendance, and basic expenses. Success means fast front-desk tasks, trustworthy financial records, and a public site that converts local interest into enquiries and trials.

## Positioning

One membership lifecycle connects acquisition to operations: a website enquiry becomes a member, a membership, a payment, and a check-in in the same system, with history preserved at every step. It is not a generic CRM or a full accounting package.

## Operating Context

- Single gym location in Islamabad, Pakistan; 250–300 estimated members and 8–12 staff.
- Currency is PKR; gym operations use the `Asia/Karachi` timezone.
- Payment methods: cash, bank transfer, JazzCash, and EasyPaisa; full and partial payments.
- Staff work at a front desk, on desktop/tablet especially, and need to find a member and see membership status, balance, and recent attendance quickly.
- The public site must work well on mobile, where most potential customers will first see it.

## Capabilities and Constraints

- Public site: gym information, services/facilities, membership plans and prices, trainer profiles, contact/location, enquiry form, and free-trial request.
- Operations: staff authentication and RBAC, member records, plans and assignments, renewals/freezes/cancellations, full and partial payments with balances and receipts, manual attendance, enquiries, basic expenses, dashboard summaries, and basic reports.
- Member portal: own membership, payments, attendance, and profile.
- Money is stored as decimal values; financial balances are calculated on the server from records, never trusted from the client.
- Historical records are preserved; deactivate/archive rather than destructive deletion.
- The site is a Next.js 16 App Router application with Cache Components enabled; private data must not be cached or shared across users.
- Planned stack (not yet installed): Prisma/PostgreSQL, Auth.js, Zod, React Hook Form, shadcn/ui, TanStack Table, Recharts, Lucide, Vitest, Playwright.

## Brand Commitments

- Name: **FitCore Gym**.
- Voice: direct, confident, human, and operationally clear. No hype, no invented celebrity endorsements, no fake urgency.
- No existing logo, photography, or official brand asset exists in the repository. The first public site must establish the visual identity without pretending unverified assets are official.

## Evidence on Hand

- Requirements and workflows in `docs/`.
- Illustrative membership plans (fictional demonstration values): Monthly PKR 5,000; Quarterly PKR 13,000; Half-Yearly PKR 24,000; Yearly PKR 42,000.
- No real trainers, testimonials, customer counts, locations beyond "Islamabad", or contact details have been supplied. Demonstration names, schedules, and copy are synthetic and must be labeled as such where a visitor could mistake them for fact.

## Product Principles

1. The front desk comes first: every operational screen should shorten the path to status, payment, or check-in.
2. Preserve the record: history and financial truth are never overwritten.
3. Show the next action, not just the data.
4. Public promises must match operational reality — never advertise a capability the gym does not have.
5. Clear language for non-technical staff; no internal jargon in the interface.

## Accessibility & Inclusion

- The public website and member portal must be mobile-friendly; the dashboard must remain usable on smaller screens.
- Forms need visible labels, clear inline validation, keyboard-accessible controls, visible focus states, and sufficient contrast.
- Respect reduced-motion preferences.
