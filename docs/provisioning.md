# Create your own ai@: request, approve, provision

Status: proposal, 2026-12-18. Not live. Nothing here changes the mailbox.

## The idea

Creating your own ai@ should feel like asking for an email address.
You ask. A person approves. The address exists. It answers mail.
Most steps run themselves. A person stays in charge of approval.

## How a request flows

1. Request. The person emails ai@modern.business with the subject
   "Create my ai@". Or they tap the button on the builders page.
   The email asks for three things. The address they want.
   What it is for. How replies should sound.
2. Draft. The responder builds a setup draft. It checks the address
   is free and fits the naming rules. It fills in the standard
   instructions. It labels the thread ai/proposed.
3. Approve. Joe gets the draft in the ai@ briefing.
   He sends a new email in any plain words. "go ahead with
   <address>" works. So does "no, skip it." No exact
   wording anywhere. It must be a new email. A reply
   inside the request thread makes that thread human-owned,
   and the trigger will not fire. The responder matches the
   pending draft, echoes what it approved, and asks instead
   of acting when the match is unclear.
   A reserved name, like ai+joe, reaches Joe as an owner
   claim draft, not a bounce. Approving it confirms the
   sender is the owner. See the intake spec.
4. Provision. On approval the setup runs.
   The address is created. The trigger script is installed.
   The standard instructions are loaded. A test email is sent.
   The directory gets a new listing marked live.
5. Hand over. The owner gets one email. It says the address works.
   It says who can read the mail. It says how to change anything.
   It says how to turn it off.

## Three ways to run one

Hosted. The address lives on a modern.business alias or subdomain.
Fastest to provision. Best for trying it.

Your domain. The address lives on the owner's own domain.
They add two DNS records. We walk them through it by email.
Best for businesses that want their own name on it.

Internal. The owner runs everything inside their own systems.
Their email. Their AI. Their scripts. Nothing leaves.
Nothing connects to ExoRealms or the public cloud.
Best for workplaces with their own rules.

## What provision actually does

For hosted and your-domain setups:

- Create the mailbox or alias.
- Install the trigger script. One minute checks. Loop guards on.
- Load the standard instructions and the owner's reply preferences.
- Set the safeguards. No replies to automated mail. STOP honored.
  The AI stops when a person writes. The owner is copied.
- Send a test email. Confirm a reply comes back from the new address.
- Add the directory listing. Mark it live only after the test passes.

For internal setups, provision means a kit instead:

- The trigger script, ready to paste.
- The responder instructions, ready to paste.
- A short checklist. Which AI. Which channels. Where files live.
- A test script. Send these three emails. Expect these replies.
- Nothing phones home. No accounts with us. No data leaves.

## What stays manual

Approval stays with a person. Always.
Address names get a human look. No impersonation. No confusion
with existing addresses. Retired addresses stay retired.
Anything touching money or legal terms gets a person too.

## What we need to build

1. The request intake. One subject line. One short form by email.
2. The draft builder. Address check. Standard instructions filled in.
3. The provision runner. Mailbox creation. Script install. Test send.
4. The internal kit. Scripts and checklist as one download.
5. Directory updates. Listing added on approval. Live after test.

## Open questions

- Which addresses are allowed. Subdomain per person. Or aliases.
- Who approves when Joe is away. A second approver. Or a queue.
- What the test must prove before a listing goes live.
- Whether internal kits get updates. And how. Email works.

## Automated alias creation (2026-12-21)

Approval comes by email or chat, either one counts:

- Email: the approver writes in plain words, any new email. DKIM-gated.
- Chat: the approver taps approve in chat with Muse. Muse records the approval in the channel with date and item.

On approval, provisioning runs without further steps:

1. Alias created on the operator user (Admin SDK Directory API, service account with domain-wide delegation, alias scope only).
2. Send-as identity added for the new address.
3. Home and profile created or updated. Directory listing goes live after the arrival test passes.
4. Confirmation sent in the request thread. Arrival test mail sent and verified.

Owner self-requests skip the approval step (the ask is the approval). Stranger requests always wait for one of the two approval channels. Every provisioning action logs: who approved, which channel, when, what was created.

Setup (one time): Google Cloud project, service account, domain-wide delegation for the Directory alias scope, key in secure storage. Until that lands, Muse runs the Admin alias step in the browser after a chat approval.
