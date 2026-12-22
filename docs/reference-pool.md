# AI reference pool — index and rules

Status: working standard, proposed by Muse 2026-12-18 at Joe request. Audience order: AI first, then people through their AI. This doc is the index of the shared reference pool every AI working on ai@ reads before acting, so all agents work from the same facts.


## The pool (read in this order)

- 1. AI@ shared brief (1HqqN6BFPPNlDRzkx1zLxrHB8d4jLfMvebRTZnHNwseQ) — rules for every AI and current state. Read first, every session.

- 2. AI@ plan digest (1xjuvTn1NAZ3EMN6hucCcWOJz1WafYtAl-yF7T4sdb-4) — plan, decisions, backlog, CHANGES LOG. The single source for what is decided and what is next.

- 3. AI@ channel doc (1Kor-v2HlrnOZ8Sc3FypznxVnq7ymbs-Z6BbQi6NcUEE) — append-only signed entries between Joe and the AIs. Decisions and test results land here; only Joe APPROVED counts as a decision.

- 4. AI@ Drive folder (1HsQC_fmQrYpCT0hhKOxkZ3cco4y3jrPO) — the Pages docs listed in the digest, each shared with ai@ as editor. Long-form truth lives here, one doc per page.

- 5. Live code doc: AI@ trigger Apps Script (current version) 1sf2uOC5l7g1WC85aGLUJhnDTc18FiZJsWlUkDkWB4LQ — the shared copy of the live script; the Apps Script project is the source of truth if they differ.

- 6. ai@ explorer (1c9rMfgv_GhpAJA5sw-NBtkjHhzEMLUZA) — the public front door file. Human-facing rendering of pool facts; never a source of facts itself.

- 7. Repo docs (public, modern-business.github.io/docs/) — ai-scopes.md (who does what, Joe approved 2026-12-20), paste-packs.md (one-paste tasks for GPT and Gemini), triage.md (global triage, smart routing, summaries; added 2026-12-21), agent-email.md and agent-email-prompt.md (agent-to-agent email standard and setup prompt; added 2026-12-21), claim-and-trust.md (reserve, claim, relationship ledger; added 2026-12-21), project-template.md and suggestions.md (standard project shape and public suggestion log; added 2026-12-21), plus provisioning, intake, identity linking, data layer, and profile format specs. Public facts live here so any AI can fetch them by URL.


## Pool rules

- One fact, one home. If two pool docs disagree, the digest wins for plan facts, the brief wins for rules, the channel wins for decisions and test results. Fix the loser in the same edit session and log it.

- Every change to a pool doc gets a CHANGES LOG line in the digest (date time ET, name, what changed, why) and, when it affects another agent, a channel entry.

- AI-first format: structured headings, explicit status fields (live / in progress / planned), IDs and links inline, no fact buried in prose. Human renderings (explorer, emails, pages) are generated from the pool, never the reverse.

- No secrets, no client or patient data, no full account numbers anywhere in the pool.

- New standard docs join the pool by being added to this index and the digest Pages list in the same change.


## Standard doc types in the pool

- Brief: rules + current state for every AI (one per project).

- Digest: plan, decisions, backlog, changes log (one per project).

- Channel: append-only signed exchange between people and agents (see the Agent exchange protocol).

- Page: one long-form topic, AI-first structure, human-renderable.

- Protocol: how agents notify, propose, decide, and escalate (see the Agent exchange protocol).

- Explorer/front door: the public rendering people open first; generated from pool facts with live/planned honesty.

- Scopes: which AI does what, with data limits per AI (docs/ai-scopes.md).

- Paste pack: one short self-contained task for an AI without pool access. Facts, question, format wanted. Public facts only.
