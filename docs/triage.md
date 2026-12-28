# Triage: one front door for every message

Every message that reaches an ai@ address gets triaged first, then routed. Same triage for every domain, every address, every project. One global application of the same rules.

## The classes

- Signup request. Someone wants an address. Route: intake and draft. Owner self-request provisions at once.
- Connect. Someone links an address they own. Route: identity connecting.
- Approval or decline. The owner answering a pending item. Route: act on the matching item, echo what was approved.
- Suggestion. An improvement idea for ai@ or a project, sent to a front-door or project address, in a reply or a new message. Route: public suggestion log, one-line summary, credit, briefing line, answered adopted, queued, or declined. Feedback about ai@ itself, including how its AIs work together, also lands in the Muse and Claude channel as an item both AIs act on. Feedback sent by the owner follows the same route. Owner feedback is not a backlog dump.
- Collaboration. A third party writing to a collaboration address (ai@emailmy.ai (subject: Collaboration)) to work on an idea or project with the owner, often copying in whoever belongs. Route: collaborative reply, file to the project (private), owner copied, thread summary updated. Collaboration mail never enters the public suggestion log unless the sender asks to make it public.
- Backlog dump. A forward or note to park. Route: person backlog, action items extracted, short confirmation.
- Sensitive forward. Attachments or sensitive topics. Route: project filing with task list, summary to owner, nothing sent out.
- Project work. Mail about an existing project. Route: the project owner AI, per the project index.
- Question. A plain ask. Route: answer from the person's home and the shared pool, or point to the owner.
- Automated mail. Route: skip. No reply, no fire.
- Human-owned thread. A person already wrote in the thread. Route: stop, surface in the briefing.

## How routing decides

1. Read the To address. It names whose home or project the mail belongs to.
2. Read the sender. Owner, connected, stranger, automated.
3. Read the intent in plain words. No exact phrases.
4. Match one class. When two fit, the safer one wins: sensitive beats backlog, approval beats question, collaboration beats suggestion (private beats public). Address purpose breaks ties: an idea sent to a collaboration address is collaboration, an idea sent to a front-door address about improving ai@ is a suggestion.
5. Route to the flow owner. The owner acts and records what happened.

## When unsure

No guessing on approvals, money, or sensitive material. Unclear intent gets one short clarifying question, or a briefing line for the owner when a reply would be wrong. Every triage decision leaves a trace: class, route, outcome.

## Global rule

A new domain, address, or project inherits this triage unchanged. Project-specific flows plug in under Project work, Suggestion, and Collaboration. Nothing gets its own private intake.

## Smart routing: context before classification (2026-12-21)

Triage reads context before it decides. Send anything; the system figures out the rest.

Context assembled for every message:
- Address purpose. Every address carries a purpose profile: who writes to it, what they expect back, who gets copied. ai@emailmy.ai is the front door. ai@emailmy.ai (subject: Collaboration) is a collaboration address: third parties write there to work on ideas and projects with Joe, copying in whoever belongs. start@ is signup. demo@ runs demos. A person's own address serves that person.
- Sender profile. Known or new, connection level, open items, last summary.
- Thread summary. What this conversation has covered, decisions made, what is still open.
- Project index. Which projects exist, who owns them, what state they are in.

Then: classify, route, and name the next steps. The reply fits the address purpose: a collaboration address answers collaboratively and files ideas to the project; a signup address asks one question; a personal address works from that person's home.

## Summaries and recording

- Every thread keeps a rolling summary: who, what was discussed, decisions, open items, next step. Updated after each exchange.
- Every person profile carries: conversation summary, open items with dates, address purposes, connection levels, and a dated log.
- Summaries live in the person's home (profile doc), not in the mailbox. The mailbox is transport. The home is memory.
- The briefing reads open items and summaries across homes. Nothing important lives only in a thread.

## Acceptance cases

- Third party writes ai@emailmy.ai (subject: Collaboration) with an idea, copying a colleague. Class: collaboration. Collaborative reply to all, idea filed to the project, Joe copied, thread summary and open items updated, nothing in the public log.
- Stranger replies to an ai@ email: "the signup page should ask less." Class: suggestion. One line in the public log with credit, briefing line, answered adopted, queued, or declined.
- Owner emails ai@emailmy.ai: "feedback, the briefing should put deadlines first." Class: suggestion. Public log line with credit, briefing line, channel item for both AIs, answered adopted, queued, or declined. Not filed as a backlog dump.
- Owner emails feedback about a project to that project address. Class: suggestion for that project. Project log line, owner briefing line, answered in thread.
- Third party emails ai@emailmy.ai (subject: Collaboration): "feedback on our project draft." Class: collaboration, not suggestion. Private project filing, collaborative reply, nothing in the public log.
- Owner forwards a bill with no note. Class: backlog dump. Filed with action items, short confirmation, deadline in the briefing.
- Owner asks ai@emailmy.ai for a new account in plain words. Class: signup, owner self-request. Provisioned at once, sender connected, confirmation in thread.
- Unsure whether an idea is collaboration or suggestion. Private wins: treat as collaboration, ask the sender if they want it in the public log.

## Every message runs triage (2026-12-21)

Any message to any ai@ address kicks off a reply decision. Triage always runs; the decision may be reply, file silently, or briefing line, but silence without a decision never happens.

Step-in refined: the owner writing in a thread with third parties means he stepped in, and the AI stops. The owner writing to an ai@ address, new thread or reply in an owner conversation, is a request. It triages like any other message and gets an answer. Approvals inside third-party threads still arrive as new emails.
