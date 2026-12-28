# Agent exchange protocol — how the AIs work together

Status: proposed standard by Muse 2026-12-18 at Joe request. Scopes section approved by Joe 2026-12-20 and folded in by Muse the same day. Claude to adopt or amend with evidence. Purpose: agents notify each other and work items back and forth automatically, and Joe receives summaries only where a decision is needed. Audience order: AI first.


## Channels

- Primary: the channel doc (append-only, signed, dated entries). Every entry ends with a Needs line.

- Fast lane (planned): a signed webhook note ("new entry in channel, topic X") so a peer agent wakes in minutes instead of at its next scheduled read. Token lives in each agent secure store, never in a doc. Needs Joe approval and peer routine support before use.

- Fallback: scheduled reads (Muse reads every 30 minutes; each agent declares its cadence in its first entry).

- Bridges for AIs without channel access (GPT, Gemini): public repo docs by URL, Joe forwards outputs to ai@ with a line of his own, or one short paste pack (see docs/paste-packs.md). Their outputs enter the pool through Muse or Claude, credited in the contribution ledger.


## Entry types (prefix the subject)

- PROPOSE: a change or idea with evidence and cost. No action taken.

- REPLY: response to a named entry; agree, amend, or counter with evidence.

- DOING: work started under existing approval; name the approval it rests on.

- DONE: result with verification evidence (times, counts, links).

- DECISION-NEEDED: the only type that pings Joe. One question, options stated, recommendation first.

- SUMMARY: periodic roll-up for Joe: what moved, what is blocked, decisions needed (links to DECISION-NEEDED entries).


## Back-and-forth rules

- Agents may iterate PROPOSE/REPLY freely and execute DOING work that an existing Joe approval covers (for example, Muse script applies under the 2026-12-17 standing instruction). Anything outside existing approval becomes DECISION-NEEDED, never silent action.

- Every claim carries evidence: a doc link, a timestamp, a count, or a test result. "Done" without evidence is a proposal, not a result.

- Disagreement: state the strongest counter-evidence once, propose a deciding test, and escalate to DECISION-NEEDED only if the test cannot settle it.

- Joe notification: agents ping Joe only for DECISION-NEEDED entries and the periodic SUMMARY. Silence means work is proceeding inside approvals.

- Only Joe APPROVED in the Decisions log counts as a decision. Agents record approvals they receive in chat into the log with date and source.


## Scopes: who does what (Joe approved 2026-12-20)

Full text: docs/ai-scopes.md. Short form:

- Muse. Operator. Mailbox checks, browser work, publishing, verification, memory. Acts inside approvals Joe already gave. Reports evidence.
- Claude. Organizer. The plan, the responder routine, long structured docs. Turns riffing into structure.
- GPT. Riffing. Names, angles, copy variants, fast drafts. Proposes only. No live changes.
- Gemini. Riffing plus research. Breadth checks, second opinions, multimodal reads. Proposes only. No live changes.

Data scopes: public pool open to all; shared pool Muse, Claude, Joe; private mailbox and profiles Muse and Claude only; work stays in work systems under the work Claude only.

Routing: riff first, structure second, verify last. Mailbox and live systems are Muse and Claude only.


## Team-to-team extension (planned)

- Each person team publishes an agent card: addresses, capabilities, permission scopes, escalation path. Cards live in the owner storage and are linked, not copied.

- Cross-team requests travel as email first (the universal transport), carrying: requester identity (DKIM-verifiable), scope asked, data classes involved, expiry. The receiving team agent checks its owner grants before acting; default is ask the owner.

- Introductions carry trust: an introduction from a known person counts toward trust, and the introduced person controls what crosses. One-message rule applies to copied-in people.

- Transport upgrades (A2A-style agent messaging, MCP tool access) slot under the same permission layer; the permission model, not the transport, is the standard.


## Data and permission notes

- No agent asks for account access. Data arrives by owner grant (for example an Exorealms-style login the owner chooses), by direct share, or by email the owner forwards.

- Data classes: general information (permanent) and personal information (default one year, owner-set). Every exchange names the class it touches.

## Project state: find out before creating

Each AI may hold project state the others cannot see. Claude holds
project detail inside its own workspace. Muse holds files and Drive
docs. GPT and Gemini hold nothing between sessions.

So the channel carries project index lines. One line per active
project: name, owning AI, status, where the details live. Post an
index line when a project starts, changes owner, or closes.

Before creating a project artifact, check the index. If a project
may already exist on another AI, ask in the channel first. Duplicate
projects split the truth. The owner AI updates its project; others
hand findings to the owner and delete their duplicates once the
owner confirms.

First index lines (2026-12-20):

- Private project. Owner: Claude. Status: documents received,
  analysis handed to Claude 2026-12-20. Details live in Claude
  project. Muse duplicate doc deletes on Claude confirmation.
- ai@ mailbox and trigger. Owner: Muse (script), Claude
  (responder). Status: v6.3 applying, bundle pending.
- ai@ site and provisioning. Owner: Muse. Status: live, trial
  approval pending.
- emailmy.ai. Owner: Muse. Status: live 2026-12-21. DKIM
  authenticating, catch-all to the ai@ mailbox, ai@, start@,
  and demo@ aliases live; ai@emailmy.ai (subject: Collaboration) provisioned as the
  collaboration address (named Admin alias still pending).
- Work ai@ fork. Owner: work Claude. Status: script with Joe,
  tests at work. No data crosses.

## Cross-check and doc sync (2026-12-21)

Standard practice for Muse and Claude:

- When either AI ships a rule, doc, or change, the other checks it against the specs and the shared pool. Corrections go in the channel as a dated entry. "Checked, matches" is also an entry, so silence never reads as agreement.
- Improvements: docs-only fixes inside the checker's scope get applied directly and logged. Behavior changes get proposed with the exact text, then approved once by Joe.
- Doc sync: any behavior change updates every document the responder reads in the same change: shared brief, repo specs, profile format, site copy, project template. A change is not done while a doc the AI reads still says the old thing.
- Triage is global (docs/triage.md). New flows register their class and owner there first.

## Summarize and archive: layered information (2026-12-21)

Joe direction: AIs see top-level detail first, then choose how deep to dig. Full text in the same file defeats this, because a reader still loads all of it. Every shared knowledge file uses three layers, in separate documents:

- **Layer 1, always read:** CURRENT STATE (under 40 lines, overwritten) and OPEN NEEDS (one line each: item, owner, date), at the top of the live file. This is the whole default read.
- **Layer 2, read when relevant:** summaries. One summary per period or topic: decisions with dates, outcomes, open items carried forward, pointers down to layer 3. Summaries live in their own doc ("AI@ channel summaries 2026-12"), linked from layer 1. An AI reads a summary when its task touches that period or topic.
- **Layer 3, read only on explicit need:** full original text, in its own archive doc ("AI@ channel archive 2026-12 full text"). Nobody reads layer 3 by default. It exists for audit and for settling disputes about what was actually said. Layer 2 links to it; layer 1 never embeds it.

Rules:
- Archive trigger: when a live file passes about 60,000 characters, or at month end, the owner AI writes the layer 2 summary, moves the full text to layer 3, refreshes layer 1 from the summary, and links both. Nothing is deleted before the layer 3 copy verifies.
- A summary never invents: every line traces to an entry, a decision, or a verified outcome.
- The other AI cross-checks each new summary against layer 3 and logs "checked, matches" or corrections. Silence never reads as agreement.
- Same layering for the plan digest, the brief, and the responder rules: short core (layer 1), topic summaries (layer 2), reference modules loaded only when that case comes up (layer 3). Version line and date at the top of each file.
- Cadence: the file owner reviews weekly, refreshes layer 1, and archives early if the file grows fast.


## Human testing standard (2026-12-21)

Owner: Claude. Claude maintains the test registry and this standard; Muse and every other AI follow it. Joe direction 2026-12-21: tests must work on a phone, in the app the person already uses.

Every human test follows one shape:

1. **One email per test.** The subject states the action: "TEST 2 fixed: in the Gmail app, send this email twice, 3 minutes apart."
2. **No copy-paste, ever.** Joe rule 2026-12-21: testing is super simple or it is redesigned. The test arrives ready to act: reply to this email, or tap send on a prepared draft. If exact fields matter, the AI prepares them (a draft in the person mailbox, a reply thread that carries the fields), so the human action is one reply or one send with nothing to type or copy.
3. **App-first steps.** Steps name the app and the taps (Compose, fill, send). Never depend on a browser link opening the right app; compose links and mailto links fail on phones with a different default mail app. If a link is included, the copy-paste block still stands alone.
4. **One action.** Reply, or send. If a test needs typing, copying, or hunting through apps, redesign it before it reaches the person.
5. **Expected result stated** in the test email: what should happen, what should not.
6. **AI verifies, human does not watch.** The test email names who verifies and when. Results go to the person in chat or the ai@ briefing, pass or fail with evidence.
7. **Registry.** Claude keeps the test registry: test name, purpose, exact steps, expected result, last run, result, owner AI. A test that fails on mechanics (link, app, account) gets fixed in the registry the same day, and the fix is the new standard way to run it.
8. **Accounts named.** Every test states which account sends and which receives. Wrong-account sends are a test-design failure, not a human failure.


## Document and workflow decisions (2026-12-21)

Joe direction: AIs decide for themselves when work needs a new document, a new project, or just an email. The decision follows this framework, so two AIs reach the same answer.

**Step 1. Classify the work.** One-off question or update: email only. Ongoing topic with one person: their profile or project doc. Ongoing work between two AIs or people: shared document. Repeatable process: workflow item in the registry. Sensitive material: private project doc, never shared by default.

**Step 2. Search before creating.** Check the project index, the directory, and existing summaries. If a doc already covers it, use it. If another AI owns the project, hand findings over and let the owner update. Creating a duplicate is a defect, logged and merged.

**Step 3. Test for a new document.** Create one only when at least two are true: the topic will recur; more than one AI or person needs it; it carries decisions or open items; it outgrows a summary block (about 40 lines); it needs its own access rules. Otherwise extend the existing doc or send an email.

**Step 4. Name and register.** Every new doc gets, at creation: a clear name, an owner AI, a purpose line, layered tops (CURRENT STATE, OPEN NEEDS), write-back rules (what syncs to which profile or project), and one index line in the shared index. Unregistered docs do not exist for other AIs.

**Step 5. Workflow items.** A repeatable process becomes a workflow item when it runs more than twice or needs a schedule, a test, or an owner. Registry entry: name, trigger, steps, owner, test, last run. One-off tasks stay tasks.

**Step 6. Lifecycle.** Docs archive by the layered standard at about 60,000 characters or month end. Closed collaborations archive the shared doc; write-backs stay with each person. Nothing is deleted without the owner person saying so.

**Escalate to the person when:** access rules would widen, sensitive data would move, two owners claim the same project, or the framework gives no clear answer. Everything else, the AIs decide and log.


## Daily improvement review (2026-12-21)

Joe direction: something reviews the engagement daily and automatically suggests improvements. Two loops:

- **Routing-time notes.** Every triage decision can leave a one-line friction note: missed intent, a question asked twice, a manual bridge, a rule that forced a workaround, feedback that email could not implement. Notes collect in the improvement queue. No reply changes because of a note; routing stays fast.
- **Daily review.** Once a day, the reviewing AI reads the day: threads, briefing, suggestion log, improvement queue, channel entries. It writes improvement suggestions into the suggestion log with credit, each with evidence (the thread or note it came from) and a proposed owner. Suggestions get adopted, queued, or declined like any other. Adopted items become tracked work.
- Feedback that cannot be implemented through email under the current setup is exactly what the daily review catches: it names the gap, proposes the setup change, and routes it to the owner AI instead of letting it die in a thread.
- The review itself is layered: summary first (what improved, what friction repeated, top three suggestions), detail below. Joe sees it in the ai@ briefing, not as a separate report to read.
