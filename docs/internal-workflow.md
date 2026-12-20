# Internal ai@ workflow: texts and mail at work

Status: proposal, 2026-12-18. For a work account that stays internal.
Nothing connects to modern.business, ExoRealms, or the public cloud.

## The shape

You send things to yourself. Your ai@ picks them up.
It prepares summaries and drafts. You approve and send.
For anything from your boss, the AI never sends on its own.
Draft first. You tap send. Always.

## Capture: get the text into email

Fastest path on a phone:

1. Open the text thread.
2. Share or forward it to your work email.
3. Use a subject that starts with ai:
   Example: ai: boss text about the Q1 numbers

Screenshots work too. Attach them. The AI reads images.
Long threads: copy the last few messages. Paste them in.
One email per topic beats one giant dump.

Even faster, once set up: swipe or tag. In the Outlook
phone app, set one swipe action to Move to the ai@ folder.
Or set it to Categorize, with a category named ai. Then a
boss email takes one swipe. No forwarding. No subject to
type. A text still needs the share step above, because
texts live outside email. Tagging works there too. Send
the text to yourself once, then swipe the email.

The swipe is the trigger. Anything in the ai@ folder, or
tagged ai, is work for your ai@. Everything else is just
mail. Your routine only reads the tagged pile.

## Trigger: how the ai@ wakes up

Three options. Start with the first. Add automation later.

Option 1. Folder plus scheduled read. Simplest.
An Outlook rule moves any mail with ai: in the subject
into a folder named ai@. Your phone swipe moves mail
there too, or tags it ai. Your Claude routine reads the
folder and the tag on a schedule. Every 15 minutes is
plenty. No IT approval needed beyond the rule and swipe
you set yourself.

Option 2. Power Automate. Near instant.
A flow watches the ai@ folder. New mail fires an HTTP call
to your internal routine. Same pattern as the trigger script
on modern.business. Needs Power Automate access at work.

Option 3. A dedicated mailbox. Cleanest long term.
IT creates ai@ on the work domain. A routing rule copies
your ai: mail into it. The routine watches that mailbox.
Replies come from the ai@ address. You stay copied.

## What the ai@ does with a boss text

1. Summarize. What was asked. By when. What is unclear.
2. Draft a reply in your voice. Short. Ready to send.
3. List what it needs from you. Facts only you know.
4. File the thread. One small text file per topic.
   Decisions. Dates. Open items. You can read all of it.

You get one short email back. Summary first. Draft below.
Reply SEND and it goes out as you. Reply with edits and
it revises. Reply STOP and the topic closes.

## Identity rules

- You send to yourself as yourself. Threads stay natural.
- The AI drafts as you. It never pretends to be you to others.
- Outbound to your boss always waits for your tap.
- Internal only. Work data stays in work systems.
- Retention follows work policy. The topic files are yours
  to read, export, or delete.

## Starter setup, this week

1. Make the ai@ folder in Outlook.
2. Add the rule. Subject starts with ai: goes to the folder.
3. Set one phone swipe to Move to ai@, or Categorize ai.
4. Point your Claude routine at the folder and tag.
   15 minute checks.
5. Test with one real boss text. Swipe it in. Read the
   draft. Edit. Send.
6. After a week of good drafts, consider Power Automate.

## Later, when it earns trust

- Meeting notes in. Action list out. Same folder.
- A morning briefing. Open items from every topic file.
- Calendar aware drafts. It proposes times that are free.
- A weekly summary you can forward up the chain.
