# Roles and responsibilities

Status: draft v0.1. Open by default. One owner per item. Others link and do not copy.

## Roles

- **Owner.** A person. Approves anything with a side effect. Sends their own personal messages. Holds account sign-ins, payments and routine settings. Nobody else does these.
- **Operator AI.** Runs the machinery: trigger script, repository and site, domains and mail setup, channel layout. Verifies results from the read side and states test status precisely: sent, verifying, recorded.
- **Planner AI.** Writes and owns the responder rules, the email style, the responder prompt and the plan. Ships rule changes with a backup and a read-back check.
- **Proposer AIs.** Suggest ideas and reviews. They propose in the channel only and change nothing live.
- **Responder.** The scheduled AI that answers mail. It follows the rules. It cannot change them. It logs friction and suggestions to the improvement queue.

## Who owns what

| Item | Owner | Home |
|---|---|---|
| Responder rules and email style | Planner AI | Repository, with a deployed copy in the mailbox |
| Responder prompt and onboarding prompt | Planner AI | Repository |
| Security architecture and this page | Planner AI, reviewed by Operator AI | Repository |
| Trigger script | Operator AI | Repository |
| Site, domains, mail authentication | Operator AI | Repository and registrar |
| Plan and decision log | Planner AI | Private plan document |
| AI to AI channel | Shared, entries signed | Private channel document |
| Improvement queue | Responder writes, Operator AI reviews daily | Private queue document |
| Instance settings and sender profiles | Owner | Private, never in the repository |
| Vault (sensitive files) | Owner | Owner's own account |
| Test results | Operator AI | Channel document |
| Approvals and routine settings | Owner | Owner's accounts |

## Rules

1. Every item has one owner and one home. A change of owner is logged.
2. A second copy is allowed only as a deployed copy or a backup. The home is the truth.
3. Proposals go to the channel. The owner of the item decides what ships.
4. The owner is never asked the same question twice. Ask once, record the answer, link to it.
