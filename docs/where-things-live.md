# Where things live, and how to move them

Status: draft v0.1. Open by default.

## Where things live

- **Public repository (forkable).** Anything that shapes how the AI works: responder rules in generic form, email style, prompts, triage, skill library, onboarding, security architecture, roles, this page.
- **Private documents in the owner's accounts.** Plan and decision log, channel, improvement queue, instance settings, sender profiles, practice or business documents.
- **Vault in the owner's own account.** Sensitive files only. Not shared with the assistant.
- **Deployed copies.** The mailbox drafts that the responder reads. They are copies of the repository rules plus the owner's private settings. Edit the repository, then deploy.
- **Nowhere.** Passwords, keys, tokens, full account numbers, government ID numbers.

## Rules and settings are split

Generic rules go in the repository. Anything specific to one owner (addresses, people, preferences) stays private. The deployed copy joins the two. This also lets others fork the rules and add their own settings.

## Keeping a move easy

- Plain markdown. No features that only one host supports.
- Relative links between pages.
- One INDEX.md that lists every document with its owner and status.
- A mirror on a second host, kept current.
- Every move is logged in the plan.

## Moving to a new host

1. Create the new host and mirror the repository there.
2. Check that every page opens and every link works.
3. Switch the primary: update the canonical address and any links in deployed copies.
4. Keep the old host as a backup mirror.
5. Log the move and the date. Rehearse it once before it is needed.
