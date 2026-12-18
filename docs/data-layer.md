# Data layer — where ai@ data lives

Status: DECIDED by Joe 2026-12-18 — Option C (open format + adapters, ExoRealms recommended). Audience order: AI first.
This is the foundation decision for the public cloud. Getting it right matters more than getting it fast.

## The question

For the bigger data layer (profiles, project data, skills, sync across ai@s), what is the best foundation?

- Option A — ExoRealms-first: ExoRealms is the home. Profiles export to / live in ExoRealms; identity and storage come from there.
- Option B — Standalone app: build our own app (local-first) that owns storage and sync; ExoRealms is just one place people can also be.
- Option C — Open format + adapters (recommended): the foundation is an open, documented profile/data format plus a sync protocol. Storage is layered and owner-chosen: device first, then adapters (ExoRealms, GitHub, email-to-self, a drive the owner picks). No single home; every home is replaceable.

## What the data actually is

- Personal profile: small text facts a person sees and controls (name, goals, preferences, reply instructions, project memberships). Kilobytes, not megabytes.
- Project data: public pool documents (already in the repo), contribution ledgers, feedback packets.
- Skills: versioned text (prompts, workflows, guides) in the public skill library.
- Messages: email stays in mailboxes. ai@ does not build a message database; it extracts approved facts into profiles.

Consequence: this is a text-sync problem, not a big-data problem. The hard parts are identity, permission, and conflict handling — not storage scale.

## Evaluation

### Option A — ExoRealms-first

Strengths: identity and community already exist there; one login story ("the one recommended signup"); fastest to a working multi-person system; ExoRealms realm posts already hold some project material.
Risks: the foundation becomes someone else's platform. If ExoRealms changes terms, pricing, or direction, every ai@ inherits it. It also contradicts our own principle — "your storage, your rules" — if the recommended path quietly becomes the only practical path. And a foundation for a *public* cloud should be forkable by anyone, including people who never join ExoRealms.

### Option B — Standalone app

Strengths: full control; local-first design (works offline, data on device); no platform dependency; the app itself demonstrates the principles.
Risks: we would be building identity, sync, conflict resolution, and abuse handling ourselves — the slowest path, and the easiest to get subtly wrong. A standalone app also risks becoming a silo with our name on it, which is the same lock-in shape as Option A, just ours.

### Option C — Open format + adapters (recommended)

The foundation is three small, public things:

1. **Profile format** — a documented, versioned text format (Markdown + JSON twin) for a person's ai@ profile: identity claims, preferences, reply instructions, grants, project memberships. Human-readable, AI-readable, diffable.
2. **Sync protocol** — pull-based, permission-checked sync between copies of a profile/project: who may pull what, data classes (general vs personal), revocation, conflict rule (owner's device wins for personal data; ledger order wins for public data). Email and HTTPS are both valid transports; email first.
3. **Adapters** — interchangeable homes for copies: device storage (layer 1, always), ExoRealms (recommended identity + community adapter), GitHub (public project data + profile mirrors people choose to publish), email-to-self (dated backup copies), owner-chosen drives.

Why this wins: it matches every principle already decided (no account-access asks, owner grants, pull-based permissions, layered text backups, no backend database). ExoRealms becomes the recommended front door for identity — important, promoted, but replaceable, which is exactly the posture Joe described ("the only account we recommend signing up for, but people could use whatever they want"). The public cloud foundation is then a *standard*, not a *service* — anyone can implement it, fork it, or host it, which is what makes it public.

Costs, honestly: more design work up front (format + protocol specs), and sync conflicts need careful rules. Mitigation: start with the smallest useful slice (below) and let real use harden it.

## Smallest useful slice (build order)

1. Profile format v1 (spec + example + validator). The explorer already outputs a blueprint; formalize it.
2. Device layer: explorer/app stores profile locally; download/import/email copies (mostly built).
3. ExoRealms adapter: export profile to an ExoRealms realm; read identity claims back. One direction first (export), then two-way.
4. GitHub adapter: public project data already lives there; add opt-in profile mirrors.
5. Sync protocol v1: pull with grants, personal-data conflict rule, revocation. Email transport first.
6. Standalone app only if a gap remains that adapters cannot fill (e.g., offline mobile editing) — as a client of the standard, not a silo.

## Decision needed from Joe

- Adopt Option C as the foundation (format + protocol + adapters), with ExoRealms as the recommended identity/community adapter?
- Or ExoRealms-first (Option A) for speed, accepting platform dependence?
- Or standalone-app-first (Option B)?

Muse recommendation: Option C. It is the only option where "public cloud" means a standard anyone can run — and it keeps every door Joe wants open (ExoRealms, modern.business, project.gallery) without making any of them load-bearing.
