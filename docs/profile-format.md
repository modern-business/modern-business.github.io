# ai@ profile format v1

Status: draft standard, created by Muse 2026-12-18 under Joe's Option C decision (open format + adapters). Audience order: AI first.

A profile is the small set of text facts an ai@ keeps about its owner — everything the owner can see, edit, download, and delete. One profile, two twins: `profile.md` (human-readable) and `profile.json` (machine-readable). They must agree; if they disagree, the JSON wins for machines and the owner is asked to reconcile.

## Fields

- `format_version`: "1"
- `profile_id`: stable random ID (not derived from email or name)
- `display_name`: what the owner wants to be called
- `addresses`: ai@ addresses the owner uses (e.g. ai@modern.business)
- `goals`: list of current goals in the owner's words
- `reply_preferences`: format (plain / rich / digest / voice), frequency (as-it-happens / daily / weekly), standing reply instructions (what an agent may answer alone, draft for approval, or escalate)
- `likes`, `avoids`: short lists shaping summaries and drafts
- `projects`: project memberships with role (contributor / commenter / reader) and focus
- `grants`: who may pull what — each grant names a grantee (person, project, or agent card), a data class (general / personal), scope, and expiry or revocation note
- `facts`: owner-approved facts learned from mail or conversation, each with source and date; nothing enters without the owner seeing it
- `backups`: where copies live (device, download, email-to-self, repo mirror, ExoRealms export) with dates
- `updated_at`: ISO date of last change; every change appends a line to `changelog`

## Rules

- Personal data defaults to private: a field is shared only under an explicit grant.
- General data (public project facts) may sync freely; personal data syncs only to the owner's own copies and grantees.
- Conflict rule: for personal fields, the owner's device copy wins; for public ledger fields, ledger order wins. Conflicts are surfaced, never silently merged.
- Revocation: removing a grant stops future pulls; already-pulled copies are the grantee's responsibility to delete, and the revocation is logged.
- Size discipline: text only, no images or attachments inside the profile. A full profile should stay under ~50 KB.

## Example (JSON twin, abbreviated)

```json
{
  "format_version": "1",
  "profile_id": "p_7f3ka9",
  "display_name": "Sam",
  "addresses": ["ai+sam@example.com"],
  "goals": ["start a small business"],
  "reply_preferences": {"format": "plain", "frequency": "daily", "instructions": "Answer scheduling alone; draft anything about money."},
  "projects": [{"name": "pickles", "role": "contributor", "focus": "pricing"}],
  "grants": [{"grantee": "project:pickles", "data_class": "general", "scope": "goals,projects"}],
  "facts": [{"text": "Sells at Saturday market", "source": "owner email", "date": "2026-12-18"}],
  "backups": [{"where": "device", "date": "2026-12-18"}],
  "updated_at": "2026-12-18",
  "changelog": ["2026-12-18 created"]
}
```

## Adapters

- Device: local storage in the explorer/app (layer 1, always available).
- Download / email-to-self: dated file copies the owner holds.
- ExoRealms: recommended identity + community adapter; export first, two-way later.
- GitHub: public project data; opt-in profile mirrors only.
- Owner drives: any storage the owner picks.

Next: sync protocol v1 (pull with grants, email transport first).

Fields added 2026-12-21: conversation_summary (rolling, per thread and per person), open_items (text, date, next step), address_purposes (address, purpose, who writes, who is copied, reply style). Triage reads these before classifying; every exchange updates them.
