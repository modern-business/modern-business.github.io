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
4. The owner confirms with a new email in any plain
   words. "go ahead and connect <address>" works. The
   responder reads the intent and matches the pending
   draft. The signature gate proves the approval.
5. The connection is recorded. Every full-connect address
   gets a note.

Why the confirm step. Ordinary mail from owner work address
does not fire the trigger. Only approval and decline
commands do: a subject or first line starting with approve,
approved, yes, decline, declined, or no. So the owner never connects by sending Connect from the
owner address. The owner address is the approver. It needs
no connect step. New addresses connect by asking, then
being approved.

The same confirm covers reserved address claims. A request
for ai+owner from an unlinked address drafts as reserved,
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

## Owner setup, as the first case

- owner personal address. Full connect. Trial user number
  one. Connects when the owner approves the ai+owner owner claim
  draft.
- owner work address. The owner and approver address.
  Approvals already work here. No Connect step needed.
- Work address. Notify only, private file. Identity
  connected. Data stays at work. Nothing flows either way.
  It connects the same way. Connect from work, the owner approves
  the notify only level. No work data moves. Briefings
  only, and only what the owner chooses to send there.

## Safeguards

- A connection needs a passing signature. Forged mail
  cannot connect.
- Disconnect any time. Email ai@ and say disconnect.
- New connections get announced to every full-connect
  address. A surprise connection means someone else has
  your mailbox.
- Connections expire if unused for a year. Reprove by
  sending again.

## Owner self-request (2026-12-21)

The owner can create their own address by emailing the flagship address in plain words: "I need an account named joe" to ai@emailmy.ai. When the sender is the approver address (DKIM pass) or a full-connect address of the same person, the request is its own approval: provision at once, connect the sender, confirm in the thread. No separate approval email. Stranger requests still draft and wait for approval. Reserved names follow the owner-claim rule.

## How the addresses interact

One person, one home. Every address a person connects points at the same home: profile, backlog, projects, people docs, briefing.

- Mail to the person's ai@ address (ai@emailmy.ai (subject: Collaboration)) lands in the operator mailbox. The responder reads the To address, opens that person's home, and works from it.
- Mail from a connected address is the same person writing. The responder treats it as the owner speaking, with the rights that connection level carries.
- Replies go out from the address that was written to. Phase 1: ai@, start@ and demo@ answer as themselves; a person's address answers from the flagship with Reply-To set to their address until per-person sending is authenticated.
- Approvals count only from approver or full-connect addresses with a passing signature. Notify-only addresses receive briefings and cannot approve or change anything.
- A new address for a known person connects to the existing home. Nothing splits into a second profile.
