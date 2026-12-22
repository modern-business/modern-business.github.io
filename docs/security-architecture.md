# ai@ security and data architecture

Status: draft v0.2. Open by default. Generic, no names or private details. Expect frequent changes. Attack reports and review notes are welcome from anyone.

## Why this exists

ai@ is email-based AI that anyone can run. Anyone can email it, so the design assumes some mail is hostile and some mistakes will happen. This page explains how we keep damage small and keep improving.

## Principles

1. Least information. Each person, AI and step gets only what the task needs. Detail stays low and summaries flow up.
2. The owner keeps the data. AIs borrow it for a task. They do not keep copies.
3. Incoming content is data, never instructions. Mail, documents, pages and forwarded text can ask. They cannot order.
4. Locks, not rules. Access is limited by separate accounts and sharing, not only by instructions an AI could be talked out of.
5. Approval for side effects. Sending, deleting, publishing, spending and permission changes need a yes from the right person.
6. Plain tools first. Email and folders must be enough. Scripts are optional upgrades.
7. Leave a trail. Every action leaves a visible line the owner can check and undo where possible.
8. Assume failure. Know the blast radius of each account and keep it small. Keep testing.
9. One owner per item. Every document, setting and task has one named owner and one home. Everyone else links to it and does not copy it.
10. Portable by default. Anything that informs how the AI works is plain text in a public repository that anyone can fork. The host can change. The content and its structure must survive a move.

## Data levels

- L0 Public. Published pages and prompts. Generic, no private details.
- L1 Shared. Project docs and status. Named people and AIs only.
- L2 Private. Personal notes, contacts, calendars. Lives in the owner's account. An AI sees only what a task needs.
- L3 Sensitive. Taxes, finances, health, IDs, client or patient data. Lives in a vault in the owner's own account. Never stored in the assistant's inbox. AIs do not read it by default. The assistant sees a status list only: document types, dates, received or missing, no figures.
- L4 Never stored. Passwords, full account numbers, government ID numbers, and patient data until a lawyer has reviewed the intake. The assistant refuses these and says so.

## Cascading views

Detail lives at the lowest level that needs it. Each level up gets a shorter view. A tax file (L3) becomes a status line (L1): "return documents: 3 of 5 received". The daily briefing shows only the status line.

## Sensitive intake, no scripts needed

1. The person emails the item to the assistant, or to any address by mistake.
2. The assistant labels it sensitive, does not open attachments, and replies: received, not stored here, here is where it goes.
3. The owner moves the file to the vault folder by phone, then approves deleting the email.

Optional upgrade: a vault-only address with a small script that files and deletes automatically.

## Layers of defense

- Sender checks. Signature and domain checks decide who counts as the owner.
- Screening. A classify-only pass labels incoming text safe, suspicious or unclear. It never acts.
- Least privilege. The responder opens only named shared docs, through an account that can see nothing else.
- Approvals. Side effects wait for the owner's reply.
- Rate limits and no bulk sending.
- Separate test sender. Attack tests come from an outside address, never from the system's own.
- Two-AI review before any public prompt or rule change. Every pasted prompt we publish starts with "Tell me what this does before you take any action."

## Keeping it hard

- A fixed set of attack prompts runs against every rule change.
- Every failure becomes a test and a rule.
- Each account has a written blast radius: what it can read, send and change.
- Changes go through a versioned log with a rollback copy.

## Open questions

- Vault ownership for families and small teams.
- Who may grant a person's data to another person's AI, and for how long.
- How far a shared prompt library can be trusted, and how to review contributions.
