# Paste packs for GPT and Gemini

Status: live, 2026-12-20. One pack per task. Joe pastes
one pack into GPT or Gemini. The output comes back by
forward to ai@ or paste to Muse. Public facts only.
No private data in any pack, ever.

How packs work:

- Each pack stands alone. Facts, question, format wanted.
- Keep packs short. Cheap riffing early.
- Outputs get credited in the contribution ledger.
- Muse verifies anything factual before it ships.

## Pack 1. For GPT. Riff on emailmy.ai

Paste this into GPT:

---

You are riffing on names and words for a public product.

The product: ai@, an email address an AI answers. People
email it the boring stuff. It helps them deal with it.
Everything it learns stays in files they own. Free and
open. Anyone can run their own.

The public domain will be emailmy.ai. People will get
addresses like sam@emailmy.ai. The front door address is
ai@emailmy.ai (subject: Start). A demo address is ai@emailmy.ai (subject: Demo).

Tasks:
1. Ten tagline options. Short. Human. No jargon. A
   70-year-old should get it in five seconds.
2. Five ways to say the address out loud so people type
   it right the first time.
3. Three risks with the name emailmy.ai, and one fix
   for each.
4. One 40-word welcome email for a new signup. Warm.
   Plain. Ends with one question.

Format: numbered lists. No preamble. No em dashes.

---

## Pack 2. For Gemini. Research the mail setup

Paste this into Gemini:

---

Research task. Compare ways to run email for a public
signup domain.

Setup: domain emailmy.ai. One operator mailbox receives
all mail. Any address at the domain delivers to it
(catch-all). People sign up for addresses like
sam@emailmy.ai after human approval. An AI responder
reads the To header to know whose mail it is, then
replies. Replies should come from sam@emailmy.ai, or
start with Reply-To set to it.

Questions:
1. Compare three receiving setups: Google Workspace
   with routing rules, a catch-all forwarding service,
   and a transactional mail provider with inbound routes.
   Cost at 10, 100, and 1000 addresses. Limits that bite.
2. Sending: how to send as many approved addresses from
   one domain with correct SPF, DKIM, and DMARC, so
   replies land in inboxes. Name providers that support
   per-address From at scale.
3. Abuse: what stops spam signup and address squatting
   at small scale. Reserved names, rate limits, proof
   by sending.
4. Recommendation: the smallest setup that works for
   100 users, and what changes at 1000.

Format: short tables where they help. Cite sources.
Flag anything you could not verify.

---
