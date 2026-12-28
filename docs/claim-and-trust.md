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
- **Public ledger:** only what both sides agree to show. Example: "A member joined, invited by the owner." Either side can hide a line; hiding removes it from public view, the private record stays.
- **Connected does not mean public.** A connection is private by default. It becomes public only when both sides choose to show it, per relationship, and either side can unshow it. Nothing about a private connection leaks: not the fact of it, not counts derived from it that would reveal it.
- **Trust influence, not scores.** The ledger shows explicit relationships: invited by, connected to, collaborates with. Influence flows through quality: when people shown as valuable contributors connect with someone, that someone receives positive influence in triage and discovery, weighted by the quality of the path, not raw counts. Addresses, domains, and businesses work the same way: a modern business that works well with others in the network becomes more visible inside the network configurations people choose, earned by relationships and contribution, never bought. No paid placement, no corporate ranking. Each person picks whose influence counts for them; the network view is theirs to configure.
- **Write-back.** Ledger lines write back to each person's master profile under their data rules, like shared-document changes.

## Status

Design, 2026-12-21. First case: a reserved address, reserved by its owner. Claim flow and ledger ship with the responder bundle process: spec here, Claude folds into CONFIG, acceptance cases in the registry.

## Pulling person data into a thread

Before an AI pulls a person's information into a thread (example: a person's project data), it checks that everybody on the thread already has access to that information.

- If everyone already has access, use it.
- If someone does not, do not quote or summarize it to them. Answer without it, or ask the owner.
- If the owner, or someone the owner authorized, asks to share it in that thread, access updates internally at that moment: the thread members gain access to what was shared, the ledger records who shared what with whom and when, and later threads with those people can use it.
- Sharing is scoped: one document or project at a time, never the whole profile by accident. The owner can revoke; revocation stops future use, it cannot unsend what was read.
