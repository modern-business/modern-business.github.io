# Request intake and setup draft

Status: building, 2026-12-18. Intake live on the builders page.
Draft builder runs in the responder. Provision step comes later.

## Intake

Subject line: Create my ai@
Sent to: ai@modern.business

Signup asks one thing. The address you want. (Joe, 2026-12-18)
The sender address is the account. No form fields beyond that.
The site and builders page build this email for the person.
They review it in their mail app. They press send themselves.
Plain email works the same way at any time.

First line: Address wanted: ai+name@modern.business
A bare name on the page becomes ai+name@modern.business.
A full address on another domain means the own domain tier.

Everything else comes later. One question at a time by email.
Purpose first. Then reply style. Then anything else needed.
The draft builder treats missing fields as follow-up questions,
not as blockers. A request with only an address still gets a draft.

Questions asked later, in order:

What it is for: one or two sentences
How replies should sound: short plain text / rich page / weekly digest
Your name: optional
Anything else: optional

## Address rules

- Lowercase letters, numbers and hyphens only.
- 3 to 30 characters before the @.
- No impersonation. No brand names the person does not own.
- No confusion with an existing address.
- Retired addresses stay retired. Never reuse one.
- Reserved: ai, admin, support, abuse, postmaster, joe, modern.
- Reserved names stay blocked for the public. The page stops
  them. One exception. The owner of a reserved name can claim
  it by proving the address. Proof means the request comes
  from an address that completes identity linking, or the
  approver confirms the sender is the owner when approving.
  A reserved request is never bounced as an error. It becomes
  a draft marked reserved, owner claim. A person decides.
  Example. ai+joe@modern.business is reserved. Joe claims it
  as trial user number one from his Gmail. The draft shows
  the sender and its link status. Joe approves. The approval
  is the proof. A stranger asking for ai+joe gets the same
  draft shape, and Joe declines it. Nobody is provisioned
  without approval, so the reserved list guards against
  confusion, not against the owner.

## The setup draft

The responder builds one draft per request. It labels the thread
ai/proposed. The draft goes in the thread and in the ai@ briefing.

Draft format:

SETUP DRAFT
Address: ai+name@modern.business
Status: free / taken / reserved, owner claim / needs a human look
Sender: the requesting address, and whether it is linked
For: what the person said it is for
Replies: how replies should sound
Tier: hosted / your domain / internal
Safeguards: standard set, listed
Test plan: the three test emails and expected replies
To approve: send a NEW email in any plain words.
"go ahead with ai+name" works. So does "yes, that one."
To decline: same. "no, skip ai+name" works.

No exact wording anywhere. The responder reads the intent
and matches the pending draft. One pending
item and a plain approve matches it. Several pending and
the name picks the one. Unclear matches nothing. The
responder asks instead. Every approval echoes back what
it approved, so a wrong match shows at once.

Approval must be a new email, never a reply in the request
thread. A thread the approver has written in stays
human-owned and the trigger will not fire. Approving a reserved,
owner claim draft also confirms the sender is the owner,
and links that sender address at the level the draft names.

## What the responder checks

1. The address fits the rules above. The page already warns
   on reserved and taken names. The responder checks again.
   A reserved name does not fail the request. It marks the
   draft reserved, owner claim, with the sender shown.
2. The address is not in the directory. Not live. Not retired.
3. The request is a person asking. Not automated mail.
4. The purpose is clear enough to provision. If not, one question back.

If a check fails, the draft says which one and why.
The person gets a short reply. A person can always step in.
A reserved, owner claim draft gets a holding reply. It says
the name needs a person to confirm it is theirs.

## After approval

Provision runs. Mailbox or alias created. Trigger script installed.
Standard instructions loaded. Safeguards on. Test email sent.
The directory listing goes live only after the test passes.
The owner gets one handover email. How to change anything.
How to turn it off. Who can read the mail.

Owner self-request: a plain-words address ask from the approver or a full-connect address provisions immediately (see identity-linking.md). The draft step still records what was made and why.

Intake runs inside global triage (docs/triage.md): signup requests route here, everything else routes to its own flow.
