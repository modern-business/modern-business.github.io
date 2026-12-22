# Claim a reserved address, and the trust ledger

Someone can reserve an address for someone else. The other person claims it. Every reservation and claim records who invited whom. Over time that builds a trust network people can see and choose to share.

## Reserve and claim

1. **Reserve.** A person with an ai@ address asks: "reserve austin@modern.doctor for Austin." The AI checks the name is free and not retired, creates a reservation, and records: reserved by, reserved for (name, and an email or phone if given), date, expiry (default 30 days), and a claim note in the reserver's words.
2. **Invite.** The reserver sends the invite, or asks their AI to. The invite carries a one-time claim link or code, plus plain instructions: reply to claim, no exact words needed.
3. **Claim.** The invited person replies from their own email, or opens the link and confirms. Claiming proves they control that email. The address activates, the sender address connects to it, and the confirmation lands in the thread.
4. **Expiry and release.** Unclaimed reservations expire and the name returns to the pool. The reserver can release early. Retired addresses are never reused.
5. **Safeguards.** Reserved names for public figures or brands need a human look. A claim from a different email than the invite named needs the reserver to confirm. Nobody can reserve in bulk; rate limits apply. The person who reserved never gains access to the claimed address or its data.

## The relationship ledger

Every reserve, invite, claim, and connect writes a ledger line: who, whom, what, when.

- **Private ledger:** each person's own record, in their profile. Full detail. Only they and their AI see it.
- **Public ledger:** only what both sides agree to show. Example: "Austin joined, invited by Joe." Either side can hide a line; hiding removes it from public view, the private record stays.
- **Trust signals, not scores.** The ledger shows explicit relationships: invited by, connected to, collaborates with. No hidden ranking. An AI may use the ledger to route trust: mail from someone your inviter also invited gets triaged as known; a stranger with no path to you gets stranger handling.
- **Write-back.** Ledger lines write back to each person's master profile under their data rules, like shared-document changes.

## Status

Design, 2026-12-21. First case: austin@modern.doctor, reserved by Joe. Claim flow and ledger ship with the responder bundle process: spec here, Claude folds into CONFIG, acceptance cases in the registry.
