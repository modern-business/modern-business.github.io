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

## The setup draft

The responder builds one draft per request. It labels the thread
ai/proposed. The draft goes in the thread and in the ai@ briefing.

Draft format:

SETUP DRAFT
Address: ai+name@modern.business
Status: free / taken / reserved / needs a human look
For: what the person said it is for
Replies: how replies should sound
Tier: hosted / your domain / internal
Safeguards: standard set, listed
Test plan: the three test emails and expected replies
To approve: reply APPROVE project: ai+name@modern.business
To decline: reply DECLINE project: ai+name@modern.business

## What the responder checks

1. The address fits the rules above. The page already warns
   on reserved and taken names. The responder checks again.
2. The address is not in the directory. Not live. Not retired.
3. The request is a person asking. Not automated mail.
4. The purpose is clear enough to provision. If not, one question back.

If a check fails, the draft says which one and why.
The person gets a short reply. A person can always step in.

## After approval

Provision runs. Mailbox or alias created. Trigger script installed.
Standard instructions loaded. Safeguards on. Test email sent.
The directory listing goes live only after the test passes.
The owner gets one handover email. How to change anything.
How to turn it off. Who can read the mail.

