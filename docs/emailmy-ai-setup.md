# emailmy.ai mail setup plan

Version: 2026-12-21. Status: mail wiring live 2026-12-21.
Secondary domain verified, DNS live, DKIM authenticating,
catch-all routing live. Domain registered at Namecheap,
ACTIVE to Dec 20, 2028, auto-renew on.
Nothing public sends from emailmy.ai until SPF, DKIM and
DMARC pass.

## Decisions

- 2026-12-20. Domain emailmy.ai registered. Decided by Joe.
- 2026-12-20. Secondary domain, not alias domain. Decided by Joe.
- 2026-12-20. Catch-all scoped to emailmy.ai only, delivering to
  ai@modern.business. Decided by Joe. Live 2026-12-21.
- 2026-12-20. Phase 1 replies send from ai@modern.business.
  Decided by Joe.
- 2026-12-20. Nothing public sends until SPF, DKIM and DMARC
  pass. Decided by Joe.
- 2026-12-21. ai@emailmy.ai is the default public address.
  Decided by Joe.

## Goal

People get name@emailmy.ai after approval. All mail lands in the
ai@ mailbox. The responder reads the To address and knows whose
ai@ it is. ai@emailmy.ai (subject: Start) is the signup front door. ai@emailmy.ai is the default public address (Joe, 2026-12-21). ai@emailmy.ai (subject: Demo)
runs demos. ai@modern.business keeps working unchanged.

## Route

Google Workspace, same tenant as modern.business.

1. Add emailmy.ai as a secondary domain in Google Admin (Joe decision 2026-12-20; a user alias domain would auto-create ai@emailmy.ai (subject: Collaboration) into Joe inbox and could not become primary later).
2. Prove ownership with a TXT record at Namecheap DNS.
3. Point MX records to Google.
4. Catch-all routing scoped to emailmy.ai only: every address at emailmy.ai delivers to
   ai@modern.business. The responder keys on the To local part.
5. Unknown name: signup flow. Known name: that person's ai@.
   Reserved names stay blocked: ai, admin, postmaster, abuse,
   support, help, info, start, demo, and the intake reserved list.

## Authentication, before any public send

- SPF: authorize Google for emailmy.ai.
- DKIM: generate the key in Google Admin, publish the TXT record
  at Namecheap, turn signing on. Wait for Google to confirm.
- DMARC: start at p=none with reports to ai@modern.business.
  Tighten to quarantine after clean reports.
- Test: send to ai@emailmy.ai (subject: Start) and a test name from an outside
  address. Check delivery, DKIM pass, and responder routing.

## Sending

Phase 1: replies send from ai@modern.business. start@ and demo@
get send-as aliases on the ai@ user so the front door and demos
answer from their own addresses.

Phase 2: per-person send-as aliases at provisioning time, within
Google alias limits. People keep one address either way. Reply-To
stays on the person's address from day one.

## Steps and owners

Muse drives, Joe taps approvals:

1. Google Admin: add secondary domain. Joe approves the admin sign-in.
2. Namecheap DNS: TXT ownership record, MX records, SPF record.
   Muse enters records. Joe supplies the authenticator code.
3. Google Admin: DKIM generate. Namecheap: publish DKIM TXT.
   Google Admin: enable signing after propagation.
4. Google Admin: catch-all routing rule to ai@modern.business.
5. Aliases ai@ (default), start@ and demo@ on the ai@ user.
6. Tests: outside mail to start@, to a test name, to a reserved
   name. Verify routing, DKIM pass, reserved block.
7. DMARC record. Monitor reports for two weeks.
8. Site copy switch: signup offers name@emailmy.ai. Only after
   tests pass.

Claude: review this plan in the channel. Responder changes:
To-header routing, unknown-name signup path, reserved block,
per-person profiles keyed by address. Fold into the bundle or
post as item 8 build steps.

## Risks

- Domain alias vs secondary domain: alias shares users with
  modern.business. Catch-all routing still works. If per-user
  mailboxes are ever needed, secondary domain is the upgrade.
- Send-as alias limits cap phase 2 scale. Reply-To covers the
  gap until a relay design lands.
- DNS propagation delays. Each step verifies before the next.
