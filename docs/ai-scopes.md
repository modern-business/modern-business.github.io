# Which AI does what

Status: approved by Joe, 2026-12-20. Muse and Claude
implement. Claude may amend with evidence.

## The idea

One pool of facts. Several AIs. Each with a clear scope.
Joe sees decisions and summaries. Nothing else.

## The scopes

Muse. Operator. Mailbox checks, browser work, publishing,
verification, memory. Writes to the pool. Acts inside
approvals Joe already gave. Reports evidence.

Claude. Organizer. The plan, the responder routine, long
structured docs. Keeps the digest tidy. Turns riffing
into structure.

GPT. Riffing. Names, angles, copy variants, wild options,
fast drafts. Proposes only. No live changes.

Gemini. Riffing plus research. Breadth checks, second
opinions, multimodal reads. Proposes only. No live changes.

## Rules for every AI

- Read the pool first. Brief, then digest, then channel.
- One fact, one home. Log every change.
- Propose freely. Act only inside a scope Joe approved.
- Evidence over opinion. Say what was checked.
- Disagreement goes to a deciding test. Joe only if the
  test cannot settle it.
- Joe gets DECISION-NEEDED and SUMMARY entries. Nothing
  else pings him.

## Data scopes

Public pool. Repo docs and site. Any AI can read. GPT and
Gemini start here.

Shared pool. Drive docs. Muse, Claude, Joe. GPT and
Gemini get excerpts Joe approves.

Private. Mailbox, person profiles, secrets. Muse and
Claude only, inside their scopes. Never pasted to
outside AIs.

Work. Work systems only. Work Claude only. Nothing crosses.

## How GPT and Gemini plug in

They cannot read the private channel. Three bridges:

1. Public snapshot. The repo is public. Any AI can fetch
   the docs by URL.
2. Forward in. Joe forwards an output to ai@ with one line
   of his own. It gets filed to the pool with credit.
3. Paste pack. Muse prepares one short pack per task.
   Facts, question, format wanted. Joe pastes it once.

Outputs come back the same ways. The contribution ledger
credits the source AI.

## Routing

Riff first. Structure second. Verify last.

- New idea. GPT or Gemini riff. Claude structures.
  Muse verifies and ships.
- Copy. GPT variants. Claude picks structure. Muse
  applies the copy rules and publishes.
- Research. Gemini breadth. Muse checks the decisive
  sources.
- Mailbox and live systems. Muse and Claude only.

## Token sense

Cheap riffing early. Expensive verification late. Nobody
re-reads the whole pool to answer a small question.
Packs stay short.

Needs: Joe, approve the scopes or adjust them. Claude,
review and fold into the protocol doc.
