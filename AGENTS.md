# AGENTS.md — FitCore Gym

## Read this first

- This repo is **spec-first**: `docs/` is the source of truth for product requirements. If a request conflicts with the docs, stop and surface the conflict instead of inventing a rule.
- The code is still the default `create-next-app` scaffold (`app/page.tsx`, `app/layout.tsx`, `app/globals.css`) plus `docs/`. There is no database, auth, Prisma schema, tests, or env file yet.
- Installed dependencies are only `next`, `react`, `react-dom`, Tailwind, ESLint, and TypeScript. Prisma, Auth.js, shadcn/ui, Zod, React Hook Form, TanStack Table, Recharts, Vitest, and Playwright are **planned in docs but not installed or configured**. Check `package.json` before importing anything.
- The project is root-level by decision: `app/` at the repo root, with `modules/`, `components/`, and `lib/` as siblings. Do not introduce a `src/` directory. The `@/*` alias maps to `./*`, so `@/lib/...` and `@/modules/...` resolve from the repo root.

## Commands

- Use **pnpm** (`packageManager: pnpm@12.16.1`). The README's npm/yarn/bun examples are scaffold boilerplate.
- `pnpm dev` · `pnpm build` · `pnpm lint` (runs ESLint 10 flat config directly; there is no `next lint`).
- No `typecheck` or `test` scripts exist. Typecheck with `pnpm exec tsc --noEmit`.
- Playwright/Vitest must be installed and configured before claiming tests pass. Do not add either without doing that setup.

## Next.js 16 specifics

- Version is **16.5.1** with `cacheComponents: true` and `partialPrefetching: true`. Before using App Router APIs, read `node_modules/next/dist/docs/` — older Next.js patterns may be wrong here.
- Tailwind v4 is wired through **Turbopack** (`turbopack.rules` + the `@tailwindcss/turbopack` loader in `next.config.ts`), not PostCSS. There is no `tailwind.config.*` or `postcss.config.*`; theme tokens live in `app/globals.css` under `@theme inline`. Do not add a second Tailwind setup.
- Route props are generated types: `LayoutProps<"/">` is used today. Use the generated `PageProps`/`LayoutProps` instead of hand-typing `params`/`searchParams`.
- Cache Components do **not** cache Server Component data automatically. Use `'use cache'` + `cacheLife()`/`cacheTag()` only for public data. Never cache member, payment, attendance, permission, or user-dashboard data; authorize it on the server.
- Server Actions must each do: authenticate → `requirePermission("resource.action")` → Zod validate → business logic (transaction where needed) → invalidate affected cache. Never rely on UI checks.
- `next dev` rewrites the three `<!-- BEGIN:nextjs-* -->` blocks at the end of this file. Keep them in place and commit `AGENTS.md` with your work.
- `experimental.agentFeedback` is enabled. Before finishing, run the reporting pass described in that block if you hit a meaningful Next.js issue.

## Architecture (target, per docs)

- Modular monolith. Feature modules live under `modules/<domain>/` (`auth`, `users`, `members`, `memberships`, `payments`, `attendance`, `enquiries`, `expenses`, `notifications`, `reports`, `audit`).
- Split by responsibility, and only add files that are needed: `.actions.ts` (Server Actions), `.service.ts` (business logic), `.repository.ts` (Prisma), `.validation.ts` (Zod), `.queries.ts` (reads), `.types.ts`, feature `components/`.
- Route Handlers only for public submissions, webhooks, health checks, and external/API consumers. Internal reads and mutations use Server Components/Services and Server Actions, not a self-call HTTP API.
- App areas: `(public)`, `(auth)`, `dashboard`, `portal`, `api`.

## Business invariants that are easy to break

- **User ≠ Member.** A member can exist without a login; a login user may link to one member.
- **Plan ≠ Membership.** Store the agreed price on each membership so later plan-price changes never rewrite history. Renewals create new records; never mutate the old membership.
- Money is `Decimal(12,2)`, currency **PKR**. Never use JS floats or trust client-supplied amounts/balances. Payments must be positive; refunds cannot exceed the refundable amount; use idempotency keys to prevent duplicate payments/check-ins.
- Gym operations use the **Asia/Karachi** timezone.
- Attendance: only eligible (active, non-expired/frozen/cancelled/blocked) members may check in; a member cannot have two open visits. Enforce both rules server-side under concurrency (partial unique index is specified in `DATABASE_SCHEMA.md`).
- Preserve history: deactivate/archive instead of hard-deleting members, payments, and enquiries. An enquiry survives conversion into a member.
- Auth: Auth.js **JWT sessions** with a Credentials provider. The Auth.js `Session` model is retained only for adapter compatibility and is not the active session store.
- All permissions are checked server-side through centralized `requirePermission(...)`; roles are `OWNER`, `MANAGER`, `RECEPTIONIST`, `TRAINER`, `MEMBER`.
- Validate every boundary with Zod. Use the documented error codes: `VALIDATION_ERROR`, `UNAUTHENTICATED`, `FORBIDDEN`, `NOT_FOUND`, `CONFLICT`, `BUSINESS_RULE_VIOLATION`, `RATE_LIMITED`, `INTERNAL_ERROR`.
- List endpoints/actions paginate: default 20, maximum 100.

## Unresolved decisions — ask, don't guess

- `PERMISSIONS_MATRIX.md` is referenced by the API spec but does not exist; the role→permission mapping is only a baseline.
- Open questions in `PRD.md` §16 and `USER_FLOWS.md` §15 (renewal start, freeze extension, multiple active memberships, checkout vs check-in, overpayment/credit, refund handling, duplicate criteria, blocking vs portal access, trainer visibility). Resolve with the user before implementing.

## Scope

- MVP (Release 1) only: public site, auth/RBAC, dashboard, members, memberships, payments, manual attendance, enquiries, basic expenses, member portal, basic notifications/reports.
- Not in the MVP: multi-branch, payroll, inventory, biometric/QR attendance, native apps, online payments, AI features, advanced accounting. Do not implement Release 2/3 items without explicit approval.

## Documentation map

- `BUSINESS_OVERVIEW.md` — business context and model.
- `PRD.md` — scope, requirements, acceptance criteria, open questions.
- `USER_PERSONAS.md` / `USER_FLOWS.md` — roles and end-to-end journeys.
- `SYSTEM_ARCHITECTURE.md` — modular monolith, layers, folder proposal.
- `DATABASE_SCHEMA.md` — tables, constraints, indexes, Decimal/timezone rules.
- `API_SPECIFICATION.md` — actions/handlers, cache strategy, errors, pagination, permission baseline.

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
