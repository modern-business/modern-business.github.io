# Verify, don't trust
How to check each level of where the AI runs, what you can check on ai@ today and what nobody can check yet. Owner: the ai@ project. Status: public, v3, 2026-12-28.
The bigger idea: you ask, AI suggests, you decide and your files stay yours. See [ai@ start page](start.md). Run your own: see [ai@ on public cloud](public-cloud.md). Check it yourself: this is the page. Public cloud here means a network of computers that people contribute and others pull from. It does everything a cloud does, not only storage.
Do not take our word for it. Check what you can. Treat the rest as unknown and decide what to send.
How to check each level
The five levels are explained in ai@ on public cloud. We have only run level 5. We have not tried the other checks yet.
1. Your own hardware
* Check: turn off the internet and ask the AI a question. If it answers, the model runs on your machine. Turn the internet back on and watch what the software sends.
* Shows: the model does not need a company to answer.
* Does not show: that the device is free of malware or that a later update will behave.
2. A server shared with people you trust
* Check: ask the host who has the admin password, what is logged and who holds the keys. Look at the settings together.
* Shows: what the host is willing to show you.
* Does not show: that nobody looked. This level rests on the person.
3. Corporate cloud with confidential computing
* Check: ask the server for its signed proof. Include a fresh random number so an old proof cannot be reused. Check the signature against the chip maker. Compare the fingerprint with one you made from the public code. Send your key only after that. If there is a graphics chip, check its proof too. One provider's guide shows the steps.
* Shows: a chip signed for exactly that software when the server started.
* Does not show: that nobody touched the machine. Researchers have pulled the signing keys out, so a proof can be faked. It also does not show that the software is safe.
4. Corporate cloud, plain
* Check: look at your own settings. Swap is off. Prompt logs are off. Only you can sign in. Then read the provider's terms.
* Shows: your side is set up the way you meant.
* Does not show: anything about the provider. No test tells you whether they looked.
5. Company-hosted AI
* Check: read how long the company keeps messages, whether it trains on them and who can review them. Look at the settings in your account.
* Shows: what the company promises.
* Does not show: that it keeps the promise. You cannot see inside.
Locked pieces
* Check: take one piece from one host and try to open it without your key. Then switch off a host and rebuild a file on a different device with only your key.
* Shows: your files come back and your key is enough.
* Does not show: that the lock is strong. Use well-known tools and do not invent your own.
What you can check on the working example
* These pages do not load anything from other sites. Open the network view in your browser. Load the home page, Run your own or Examples. Limit: the page called Try it in a minute loads its fonts from Google.
* The public files have a history. Open the public repo and look at the list of changes. Each one has a date. Limit: the changes all carry the same label. Open one to see what it changed.
* You may copy it. Read LICENSE.md in the public repo. Docs and prompts are CC0. Code is MIT.
* Who got the reply. Look at To and Cc. You should see yourself and the person who runs this ai@. Limit: a hidden copy would not show.
* Where a reply came from. Open the full message details in your mail app. Look for a DKIM pass from emailmy.ai or modern.business. If it is missing, do not trust the message.
* Which AIs can read the mailbox. The public file ai-scopes.md says Claude and Muse. Google hosts the mailbox. Limit: this is our statement. You cannot see inside.
* What it says it holds about you. Email ai@emailmy.ai with the words Send me my info. Limit: this shows what we send you. It does not prove that is everything.
* How it handles a secret. Send a made-up password and never a real one. It should refuse and not repeat it. In one test it did repeat made-up numbers. If that happens to you, tell us.
What you cannot check on it yet
* The live rules. Some are public. The complete set is not.
* The live script. A public copy exists. It is not ready to run. Nothing shows that it matches the one in use.
* Deleting. A person does it by hand. Nothing shows that every copy is gone.
* Locks or rules. A lock holds even when the AI makes a mistake. A written rule may not. No public list says which is which.
* What the AI companies do with your message. We have not written down what each one keeps or trains on.
* Working notes. ai@ keeps some notes for its own use. You cannot see them.
* Attack tests. No results are published. No outside security review is recorded.
What we do not know about it yet
* UNKNOWN. How long the original emails stay. The rule for notes is one year unless you choose another time. Nothing enforces it yet.
* UNKNOWN. Whether deleting covers the mailbox, the notes, any backups and the AI companies.
* UNKNOWN. How long a request takes. No full test from an outside person is recorded.
* UNKNOWN. Who tells you if something leaks. To report a security problem, email ai@emailmy.ai with the subject Security. The person who runs this ai@ reads it, so it is not hidden from them.
* UNKNOWN. Who is legally responsible and which terms and privacy laws apply. No terms or privacy notice are published.
* UNKNOWN. Whether there is a minimum age.
* UNKNOWN. What happens to your data if the project stops.
* UNKNOWN. What it costs to run, who pays today and whether using it stays free.
What this means for you
ai@ replies to you without asking anyone first. It never pays, posts or signs for you.
Keep these out of any message: passwords, bank and card numbers, ID numbers, medical details, and anything about a patient or client. A refused email still sits in the mailbox until a person deletes it.
The strongest check
Run your own. Then you hold the mailbox, the files and the rules. You can look at all of them.
On level 1 there is no AI company and no server company to trust. The company that hosts your mailbox is still there. This path is planned and we have not tested it. The guide is [ai@ on public cloud](public-cloud.md).
How an unknown becomes a check
1. Say what each AI company keeps and trains on. Link to its own words.
2. Publish the list of locks and rules.
3. Run one full request from an outside person. See the notes, correct them, delete them and look for what is left.
4. Publish a fingerprint of the live script and rules. Anyone can then compare it with the public copy.
5. Give a private contact for problems.
A line moves up this page only when a stranger can repeat the check.
Changes: 2026-12-28, created v1 as an outline. 2026-12-28, v2, renamed and rebuilt around what can be checked. 2026-12-28, v3, added how to check each of the five levels.
