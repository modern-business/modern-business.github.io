# One person, several addresses

Status: proposal, 2026-12-18.

## The problem

One person has many addresses. Personal Gmail. A work address.
A modern.business address. Each one should reach the same ai@
account. But linking must be proven. Anyone can claim an address.
Only the owner can send from it.

## The rule

Sending proves owning.

An address links to an account when mail from that address
passes signature checks. The same DKIM gate the trigger uses.
No passwords. No account access. Just proof by sending.

## How linking works

1. From the new address, email ai@. Subject: Link me.
2. The responder checks the signature. Pass means proven.
3. It replies with one question. Full link or notify only.
4. The owner answers. The link is recorded.

Full link. The address can use the account. Read the profile.
Change preferences. Approve drafts.
Notify only. The address gets briefings. It cannot change
anything. Good for a work address that should stay separate.

## Public file, private file

Two lists. The owner controls both.

Public directory entry. Lists the addresses the owner chooses
to make public. Anyone can check that an address belongs to
this ai@. Good for trust. Good for introductions.

Private links file. Lists every linked address and its level.
Only the owner and their ai@ can read it. Work addresses
live here by default. Never public unless the owner says so.

Validation by others. Someone can ask: does this address
belong to this ai@? The public file answers for public
addresses. For private ones, the ai@ asks the owner first.
No answer means no.

## Joe setup, as the first case

- joepbreslin@gmail.com. Full link. Trial user number one.
- joe@modern.business. Full link. Approvals already work here.
- Work address. Notify only, private file. Identity linked.
  Data stays at work. Nothing flows either way.

## Safeguards

- A link needs a passing signature. Forged mail cannot link.
- Unlink any time. Email ai@ with subject: Unlink me.
- New links get announced to every full-link address.
  A surprise link means someone else has your mailbox.
- Links expire if unused for a year. Reprove by sending again.
