# AGENTS.md — FitCore Gym

## Read this first

- This repo is **spec-first**: product requirements live in `docs/` (`PRD.md`, `USER_FLOWS.md`, `PERMISSIONS_MATRIX.md`, etc.), with `PRODUCT.md` and `DESIGN.md` at the repo root. If a request conflicts with them, stop and surface the conflict instead of inventing a rule.
- **Current state:** the public marketing site is implemented (`app/(public)`, components in `components/`, enquiry/free-trial handling in `modules/enquiries` and `app/api/public/`). Staff auth is implemented: Auth.js Credentials + JWT (`auth.ts`/`auth.config.ts`), login/logout (`app/(auth)/login`, `modules/auth/`), first-owner bootstrap (`scripts/bootstrap-owner.ts`), optimistic `/dashboard` guard in `proxy.ts`, and DB-backed authorization in `lib/auth/`. `getCurrentActor()` reloads the staff row on every request (inactive users are rejected even with a valid JWT); `requirePermission()` enforces the fixed `Role` map in `lib/auth/authorization.ts`. Staff management is implemented (`modules/users/`, `/dashboard/staff`): Owners can create staff, update name/role, deactivate/reactivate, and administratively reset passwords; Owners and Managers can read the paginated directory; last-active-owner and self-deactivation invariants are enforced server-side and every staff change writes an `AuditLog` through the minimal append-only `modules/audit/` helper. Other backend modules (members, memberships, payments, attendance, expenses, reports) are not built yet. Public enquiries/free trials use temporary JSON storage (`.data/enquiries.json`) and an in-memory rate limiter (6 requests / 10 min / IP). The member portal is postponed; v1 is staff-only.
- **Prisma 8 is configured** in `src/prisma/`. `contract.prisma` has 11 models (`User` with fixed `Role` enum, no Auth.js adapter tables; core gym models plus `MembershipFreeze`, `PaymentRefund`, `AuditLog`). Migrations `20261217T0649_baseline` and `20261217T0650_simplify_schema` are applied to the Neon database and `pnpm prisma db verify` passes. Installed: `next-auth` (v5 beta), `bcryptjs`, `tsx`, `zod` v4, `temporal-polyfill`, GSAP. Dashboard UI stack is initialized: shadcn/ui (Radix base, `radix-nova` style) with square/flat FitCore tokens in `app/globals.css`, components in `components/ui/`, React Hook Form + `@hookform/resolvers`, TanStack Table, and Lucide icons. **Not installed** (planned in docs): Recharts, Vitest, Playwright. Check `package.json` before importing anything.
- **Project layout:** root-level by decision — `app/`, `modules/`, `components/`, and `lib/` live at the repo root. `src/prisma/` (Prisma 8's data-layer folder) is the only allowed folder under `src/`; do not move the app into `src/` or create `src/app/`. The `@/*` alias maps to `./*`, so `@/lib/...`, `@/modules/...`, and `@/src/prisma/db` resolve from the repo root.

## Commands

- Use **pnpm** (`packageManager: pnpm@12.16.1`). The README's npm/yarn/bun examples are scaffold boilerplate.
- `pnpm dev` · `pnpm build` · `pnpm lint` (runs ESLint 10 flat config directly; there is no `next lint`).
- `pnpm bootstrap:owner` creates the first active `OWNER` from `OWNER_NAME`, `OWNER_EMAIL`, and `OWNER_PASSWORD` env vars; it refuses if any staff user already exists. Password policy: 8+ chars, <= 72 UTF-8 bytes (bcrypt limit).
- Required env (see `.env.example`): `DATABASE_URL`, `AUTH_SECRET`; optional `AUTH_URL`/`AUTH_TRUST_HOST`.
- Prisma CLI is local (`node_modules/.bin/prisma`), not on the global PATH — run it as `pnpm prisma ...`.
- Prisma 8 workflow: edit `src/prisma/contract.prisma` → `pnpm prisma contract emit` (or `pnpm contract:emit`) → for real/Neon changes: `pnpm prisma migration plan --name <slug>` then `pnpm prisma db migrate` → verify with `pnpm prisma db verify`. `db update --dry-run` / `db update` and `db init` are for local/disposable databases only; never use them on production/Neon.
- Run `pnpm prisma skills sync` after upgrading Prisma packages to refresh the installed Prisma skills.
- No `typecheck` or `test` scripts exist. Typecheck with `pnpm exec tsc --noEmit`.
- No test runner is set up. Playwright/Vitest must be installed and configured before claiming tests pass; do not add either without doing that setup.

## Next.js 16 specifics

- Version is **16.5.1** with `cacheComponents: true` and `partialPrefetching: true`. Before using App Router APIs, read `node_modules/next/dist/docs/` — older Next.js patterns may be wrong here.
- `proxy.ts` is Next 16's middleware replacement (exports `proxy`); do not add `middleware.ts`. It only performs an optimistic `/dashboard` redirect; real auth/RBAC must happen in Server Components/Actions via `lib/auth/`.
- Pages that read session/auth state or `searchParams` opt out of prerendering with `export const instant = false;` (see `app/dashboard/page.tsx`, `app/(auth)/login/page.tsx`).
- Tailwind v4 is wired through **Turbopack** (`turbopack.rules` + the `@tailwindcss/turbopack` loader in `next.config.ts`), not PostCSS. There is no `tailwind.config.*` or `postcss.config.*`; theme tokens live in `app/globals.css` under `@theme inline`. Do not add a second Tailwind setup.
- Route props are generated types: `LayoutProps<"/">` is used today. Use the generated `PageProps`/`LayoutProps` instead of hand-typing `params`/`searchParams`.
- Cache Components do **not** cache Server Component data automatically. Use `'use cache'` + `cacheLife()`/`cacheTag()` only for public data. Never cache member, payment, attendance, permission, or user-dashboard data; authorize it on the server.
- Server Actions must each do: authenticate → `requirePermission("resource.action")` → Zod validate → business logic (transaction where needed) → invalidate affected cache. Never rely on UI checks.
- Zod is **v4** — use the `{ error: "..." }` option (not v3's `{ message: ... }`), and `z.email()`/`z.enum(..., { error })` style used in `modules/*/*.validation.ts`.
- `next dev` rewrites the three `<!-- BEGIN:nextjs-* -->` blocks at the end of this file. Keep them in place and commit `AGENTS.md` with your work.
- `experimental.agentFeedback` is enabled. Before finishing, run the reporting pass described in that block if you hit a meaningful Next.js issue.

## Prisma 8 data layer

- Prisma 8 is **contract-first**. `src/prisma/contract.prisma` (PSL; first line `// use prisma-8`) is the schema source of truth. `contract.json` and `contract.d.ts` are emitted artifacts — never edit them by hand. `prisma.config.ts` is the envelope form (`definePrismaConfig` + `ormConfig`) and loads `DATABASE_URL` from `.env`.
- Read the installed `prisma-8` skill in `.agents/skills/prisma-8` (and its references) before writing or editing Prisma code. Prisma 8 differs from Prisma 7: do not use `schema.prisma`, `@prisma/client`, `@db.*`, `@default(uuid())`, `prisma db push`, or `prisma migrate dev`.
- Use `db` from `src/prisma/db.ts` (`@/src/prisma/db`) in server-side code only. Query via `db.orm.public.<Model>` or `db.sql.public.<table>`; never import platform packages (`@prisma/orm-framework`, `@prisma/orm-family-*`, `@prisma/orm-target-*`, `@prisma/orm-toolchain`) in user code.
- Money fields are `Decimal(precision: 12, scale: 2)` (PostgreSQL `numeric(12,2)`). Prisma 8 returns `Decimal` columns as decimal text, not JS numbers — never convert to floats. Generate IDs with `@onCreate(...)` (current contract uses `Uuid @onCreate(uuid(7))`), use `DateTime @default(now()) @onCreate(now())` / `temporal.UpdatedAt` for timestamps, declare both sides of relations explicitly, and set `onDelete`/`onUpdate` explicitly (default is `Restrict`).
- Partial indexes are supported directly in PSL with `` @@index([...], unique: true, where: sql`...`, name: "...") `` — use this for the open-visit attendance constraint in `DATABASE_SCHEMA.md`.
- Never reset or drop a database to fix a migration, signature, or drift problem. Data backfills/conversions belong in `migration.ts` via `dataTransform`, not inserts/updates/deletes in `rawSql`.
- `DATABASE_URL` belongs in `.env` (PostgreSQL 15+). `prisma.config.ts` currently declares `postgres18` capabilities; if the server is older, switch to `postgres15`–`postgres17`. Root `prisma-8.md` is scaffold reference; the `prisma-8` skill is authoritative.

## Architecture

- Modular monolith. Existing modules: `modules/auth`, `modules/audit`, `modules/users`, `modules/enquiries`; target domains: `members`, `memberships`, `payments`, `attendance`, `expenses`, `reports` (and `notifications` is out of v1 scope).
- Split by responsibility, and only add files that are needed: `.actions.ts` (Server Actions), `.service.ts` (business logic), `.repository.ts` (Prisma 8 queries through `@/src/prisma/db`), `.validation.ts` (Zod), `.queries.ts` (reads), `.types.ts`, feature `components/`.
- **Module encapsulation is lint-enforced** (`no-restricted-imports` in `eslint.config.mjs`): never import `*.repository`, `*.rate-limit`, or `*.route-handler` from outside their module, and never use a barrel import (`@/modules/<domain>`). Import the public file explicitly (e.g. `@/modules/enquiries/enquiry.service`).
- Server-only code (repositories, services, queries) imports `server-only`. Use `AppError`/`isAppError` from `lib/errors.ts` rather than ad-hoc error shapes.
- Route Handlers only for public submissions, webhooks, health checks, and external/API consumers; keep HTTP handling in `app/api/...` and shared handler helpers in the module's `.route-handler.ts`. Internal reads and mutations use Server Components/Services and Server Actions, not a self-call HTTP API.
- App areas: `(public)`, `(auth)`, `dashboard` (staff), `api` (`app/api/public/` for public submissions, `app/api/auth/[...nextauth]` for Auth.js); `portal` is deferred.

## Public site design constraints

- Read `DESIGN.md` (and `.impeccable/surfaces/app-public.md`) before changing public UI. Hard rules: only the `ink`/`paper`/`brick` palette (plus `muted`/`line` tints); square edges, no rounded corners/shadows/glass; separation via 1px rules and full-width colour fields; spacing via section padding, never section margins; self-hosted Barlow fonts via `next/font/local`.
- CSS keyframes own first-paint entrance motion (`app/globals.css`); GSAP scroll effects are a lazy-loaded `client` layer (`components/motion/motion-layer.tsx`) and the page must be fully readable server HTML without JS. Respect `prefers-reduced-motion`.
- The login and dashboard pages reuse the same `display-face`/`label-face`/`grain` classes and palette tokens from `app/globals.css`.

## Business invariants that are easy to break

- **User ≠ Member.** A member can exist without a login; a login user may link to one member.
- **Plan ≠ Membership.** Store the agreed price on each membership so later plan-price changes never rewrite history. Renewals create new records; never mutate the old membership.
- Money is `Decimal(precision: 12, scale: 2)` (PostgreSQL `numeric(12,2)`), currency **PKR**. Never use JS floats or trust client-supplied amounts/balances. Payments must be positive; refunds cannot exceed the refundable amount; use idempotency keys to prevent duplicate payments/check-ins.
- Gym operations use the **Asia/Karachi** timezone.
- Attendance: only eligible (active, non-expired/frozen/cancelled/blocked) members may check in; a member cannot have two open visits. Enforce both rules server-side under concurrency (the partial unique index is specified in `DATABASE_SCHEMA.md` and expressed with Prisma 8 `` @@index(..., where: sql`...`) ``).
- Preserve history: deactivate/archive instead of hard-deleting members, payments, and enquiries. An enquiry survives conversion into a member.
- Auth: Auth.js **JWT sessions** with a Credentials provider, staff-only. There is no Auth.js adapter and no `Account`/`Session`/`VerificationToken` models. Password reset and email verification are postponed to a later release (no email/token infrastructure in v1). `User.role` is a fixed enum (`OWNER`, `MANAGER`, `RECEPTIONIST`, `TRAINER`); permissions are checked server-side by role (no role/permission tables). `Member.userId` is kept for a future member portal.
- Validate every boundary with Zod. Use the documented error codes: `VALIDATION_ERROR`, `UNAUTHENTICATED`, `FORBIDDEN`, `NOT_FOUND`, `CONFLICT`, `BUSINESS_RULE_VIOLATION`, `RATE_LIMITED`, `INTERNAL_ERROR`.
- List endpoints/actions paginate: default 20, maximum 100.

## Unresolved decisions — ask, don't guess

- Open questions in `docs/PRD.md` §16 and `docs/USER_FLOWS.md` §15 (renewal start, freeze expiry extension, multiple active memberships, checkout vs check-in, overpayment/credit, refund handling, duplicate criteria, trainer visibility, receipt format, discounts). Resolve with the user before implementing.

## Scope

- Initial release: public site, staff auth with simple role-based authorization, dashboard, members, memberships, payments, manual attendance, enquiries, basic expenses, and basic reports. The member portal is postponed until after the staff-only version.
- Not in the initial release: multi-branch, payroll, inventory, biometric/QR attendance, native apps, online payments, AI features, advanced accounting, notifications/settings tables, full follow-up timeline. Do not implement Release 2/3 items without explicit approval.

## Documentation map

- Root: `PRODUCT.md` (product context/brand), `DESIGN.md` (visual system and public-site design rules), `.impeccable/surfaces/app-public.md` (public surface brief). Note `PRODUCT.md`'s "planned stack" line is stale — `package.json` is current.
- `docs/BUSINESS_OVERVIEW.md` — business context and model.
- `docs/PRD.md` — scope, requirements, acceptance criteria, open questions (§16).
- `docs/USER_PERSONAS.md` / `docs/USER_FLOWS.md` — roles and end-to-end journeys (open decisions in §15).
- `docs/SYSTEM_ARCHITECTURE.md` — modular monolith, layers, folder proposal.
- `docs/DATABASE_SCHEMA.md` — tables, constraints, indexes, Decimal/timezone rules, Prisma 8 workflow/status.
- `docs/API_SPECIFICATION.md` — actions/handlers, cache strategy, errors, pagination, permission summary.
- `docs/PERMISSIONS_MATRIX.md` — finalized v1 role-to-permission matrix; `lib/auth/authorization.ts` is the executable mapping. Changing the matrix is a requirements change: update the doc first.
- Docs reference `DEVELOPMENT_ROADMAP.md` and `TESTING_STRATEGY.md`; those files do not exist in this repo.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
