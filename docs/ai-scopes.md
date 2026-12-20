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

## Permissions: one owner per system

Joe direction, 2026-12-20: clear lines on which AI may touch which
systems, tools, and data. Duplication ends here. One owner per
system. Everyone else reads or proposes.

| System | Owner (acts) | Reads | No access |
| --- | --- | --- | --- |
| ai@ mailbox, replies | Claude responder | Muse, verification reads only | GPT, Gemini |
| Trigger Apps Script | Muse | Claude, live code doc | GPT, Gemini |
| GitHub repo and site | Muse | Claude, GPT, Gemini (public) | none write but Muse |
| Drive pool docs | Muse and Claude, per protocol | GPT, Gemini: public twins and Joe-approved excerpts only | GPT, Gemini write |
| Channel doc | Muse and Claude append | Joe | GPT, Gemini |
| Responder routine | Claude | Muse, via channel reports | GPT, Gemini |
| Domain and DNS | Muse buys and sets up | Claude plans (item 8) | GPT, Gemini |
| Work systems | Work Claude only (fork) | nobody else | Muse, Claude, GPT, Gemini |
| Joe decisions | Joe | Muse presents, Claude proposes | AIs never decide |

Data classes:

- Public pool: every AI reads.
- Joe-approved excerpts: GPT and Gemini, through paste packs only.
- Mailbox contents and person profiles: Claude responder works them.
  Muse reads for verification. Never GPT or Gemini.
- Work data: work Claude only. Nothing crosses to modern.business,
  the public cloud, or any other AI. The work address links for
  identity and notify only. No data moves either way.
- Secrets: secure stores only. No AI reads them into docs or code.

Tools follow the same lines. Muse: browser, GitHub API, Drive and
Docs tools, wallet flows. Claude: mail tool and Drive docs. GPT and
Gemini: chat and public web. A tool an AI does not own, it asks the
owner through the channel.
