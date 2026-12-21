# Triage: one front door for every message

Every message that reaches an ai@ address gets triaged first, then routed. Same triage for every domain, every address, every project. One global application of the same rules.

## The classes

- Signup request. Someone wants an address. Route: intake and draft. Owner self-request provisions at once.
- Connect. Someone links an address they own. Route: identity connecting.
- Approval or decline. The owner answering a pending item. Route: act on the matching item, echo what was approved.
- Suggestion. An improvement idea, in a reply or a new message. Route: project suggestion log, summary, credit, briefing line.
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
4. Match one class. When two fit, the safer one wins: sensitive beats backlog, approval beats question.
5. Route to the flow owner. The owner acts and records what happened.

## When unsure

No guessing on approvals, money, or sensitive material. Unclear intent gets one short clarifying question, or a briefing line for the owner when a reply would be wrong. Every triage decision leaves a trace: class, route, outcome.

## Global rule

A new domain, address, or project inherits this triage unchanged. Project-specific flows plug in under Project work and Suggestion. Nothing gets its own private intake.

## Smart routing: context before classification (2026-12-21)

Triage reads context before it decides. Send anything; the system figures out the rest.

Context assembled for every message:
- Address purpose. Every address carries a purpose profile: who writes to it, what they expect back, who gets copied. ai@emailmy.ai is the front door. joe@emailmy.ai is a collaboration address: third parties write there to work on ideas and projects with Joe, copying in whoever belongs. start@ is signup. demo@ runs demos. A person's own address serves that person.
- Sender profile. Known or new, connection level, open items, last summary.
- Thread summary. What this conversation has covered, decisions made, what is still open.
- Project index. Which projects exist, who owns them, what state they are in.

Then: classify, route, and name the next steps. The reply fits the address purpose: a collaboration address answers collaboratively and files ideas to the project; a signup address asks one question; a personal address works from that person's home.

## Summaries and recording

- Every thread keeps a rolling summary: who, what was discussed, decisions, open items, next step. Updated after each exchange.
- Every person profile carries: conversation summary, open items with dates, address purposes, connection levels, and a dated log.
- Summaries live in the person's home (profile doc), not in the mailbox. The mailbox is transport. The home is memory.
- The briefing reads open items and summaries across homes. Nothing important lives only in a thread.
