# One person, several addresses

Status: approved by Joe, 2026-12-20. Wording set the same
day: say connect. The AI figures out the rest.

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

## How connecting works

1. From the new address, email ai@. Subject: Connect.
   Plain words work too. "Connect this address" or "add
   my Gmail" counts. The AI reads the intent. No magic
   phrase needed.
2. The responder checks the signature. Pass means proven.
   Sending proves the sender owns that address. It does not
   prove the sender is the account owner. So a connect
   request becomes a pending draft, like a setup draft.
3. The draft lands in the ai@ briefing. It names the address
   and asks the level. Full connect or notify only.
4. The owner confirms with a new email. Subject or first
   line: approve connect <address>. Plain words work. The
   responder reads the intent and matches the pending
   draft. The signature gate proves the approval.
5. The connection is recorded. Every full-connect address
   gets a note.

Why the confirm step. Ordinary mail from joe@modern.business
does not fire the trigger. Only approval and decline
commands do: a subject or first line starting with approve,
approved, yes, decline, declined, or no. So the owner never connects by sending Connect from the
owner address. The owner address is the approver. It needs
no connect step. New addresses connect by asking, then
being approved.

The same confirm covers reserved address claims. A request
for ai+joe from an unlinked address drafts as reserved,
owner claim. Approving it links the sender and grants the
address in one decision. The draft says so in plain words,
so approval is never a surprise link.

Full connect. The address can use the account. Read the
profile. Change preferences. Approve drafts.
Notify only. The address gets briefings. It cannot change
anything. Good for a work address that should stay separate.

## Public file, private file

Two lists. The owner controls both.

Public directory entry. Lists the addresses the owner chooses
to make public. Anyone can check that an address belongs to
this ai@. Good for trust. Good for introductions.

Private connections file. Lists every connected address and
its level. Only the owner and their ai@ can read it. Work
addresses live here by default. Never public unless the
owner says so.

Validation by others. Someone can ask: does this address
belong to this ai@? The public file answers for public
addresses. For private ones, the ai@ asks the owner first.
No answer means no.

## Joe setup, as the first case

- joepbreslin@gmail.com. Full connect. Trial user number
  one. Connects when Joe approves the ai+joe owner claim
  draft.
- joe@modern.business. The owner and approver address.
  Approvals already work here. No Connect step needed.
- Work address. Notify only, private file. Identity
  connected. Data stays at work. Nothing flows either way.
  It connects the same way. Connect from work, Joe approves
  the notify only level. No work data moves. Briefings
  only, and only what Joe chooses to send there.

## Safeguards

- A connection needs a passing signature. Forged mail
  cannot connect.
- Disconnect any time. Email ai@ and say disconnect.
- New connections get announced to every full-connect
  address. A surprise connection means someone else has
  your mailbox.
- Connections expire if unused for a year. Reprove by
  sending again.
