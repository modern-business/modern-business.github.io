# ai@ on public cloud
The main guide to running your own. Every other page links here. Owner: the ai@ project. Status: public, v2, 2026-12-28.
The bigger idea: you ask, AI suggests, you decide and your files stay yours. See [ai@ start page](start.md). Run your own: this is the guide. Check it yourself: see [Verify, don't trust](verify-dont-trust.md).
Public cloud is our name for a network of computers that people contribute and others pull from. It does everything a cloud does: storage, computing, running the AI and hosting apps. It is just not a private company's cloud. Corporate cloud means servers rented from the big providers. Company-hosted AI means services like GPT, Claude and Gemini.
Most of the industry says public cloud when it means rented servers. On these pages it never means that.
Today the working example runs on Google Docs and Claude. That is not the goal. The path is open source models and data systems that you or your community control.
Planned. The public cloud does not exist yet. We have only run level 5 below. The rest of this page is a map.
The question to ask
An AI has to read plain text to work. So ask one thing. Who could see it at that moment? The five levels are five answers. No level hides everything and each one says what it cannot hide.
This is true at all five. Ordinary email is not locked from end to end. The company that hosts your mailbox can see a message before any AI does. Keep sensitive things out of email.
Underneath every level: locked pieces
Files that are only being stored are easier to protect. This part works the same way at every level.
1. Lock. Your own device encrypts the file before it leaves.
2. Split. The locked file is cut into pieces. Each piece goes to a different host.
3. Rebuild. Enough pieces bring the file back. Only your key opens it.
* Who you trust: your own device and well-known encryption.
* What it can hide: what is in the file. That holds even if every host compares notes.
* What it cannot hide: that you store something, roughly how big it is and when you fetch it.
* Effort: medium. Lose the key and the files are gone. Nobody can reset it for you.
The lock keeps the secret. The splitting keeps your files available when a host disappears. Tahoe-LAFS is an open project that works this way. We have not tested it.
Planned. This is the first job for the public cloud. People lend space and hold locked pieces they cannot read.
The five levels of where the AI runs
Level 1 involves the fewest other people. Level 5 is the easiest.
1. Your own hardware
An old PC, a small box at home or a laptop that runs an open model. Planned.
* Who you trust: yourself, your device and the software you install.
* What it can hide: what the AI reads, from every outside company. The software must not send it out.
* What it cannot hide: anything from malware, a thief or someone at your keyboard.
* Effort: high. You set it up, update it and fix it. A small machine runs a smaller model.
2. A server shared with people you trust
Family, friends or a community group runs it for everyone. Planned.
* Who you trust: the person who runs it and anyone else with the admin password.
* What it can hide: what the AI reads, from outside companies.
* What it cannot hide: anything from the host. If the host gets hacked, so do you.
* Effort: low for you. High for the host.
3. Corporate cloud with confidential computing
A rented server whose chip locks its memory. A signed proof shows what software it started. Planned.
* Who you trust: the chip maker, the software you approved and whoever can touch the machine.
* What it can hide: it is built to keep the provider's staff and software from reading memory.
* What it cannot hide: your data from a skilled attacker with hands on the machine. Researchers did this in 2025 with about $1,000 of parts. The provider also sees when you use it and how much.
* Effort: very high. Checking the proof takes skill. The hardware is newer and costs more.
4. Corporate cloud, plain
An ordinary rented server that runs an open model. Planned.
* Who you trust: the provider's word, its staff and its settings.
* What it can hide: what the AI reads, from the AI companies.
* What it cannot hide: anything from the provider or from someone who can force the provider to hand it over.
* Effort: medium to high. You run the server and the model.
5. Company-hosted AI
GPT, Claude, Gemini and similar. Works today. The working example runs here.
* Who you trust: the company, its staff and its terms.
* What it can hide: your messages from its other customers, if it does its job.
* What it cannot hide: anything you send from the company itself.
* Effort: lowest. It is also the most capable today.
What about a stranger's computer?
A public cloud node run by a stranger could read whatever its AI reads. So it may hold locked pieces and work on public material. It should not run an AI on anything private.
Which level for which data
* Public, shared with a project or private to you: any level you are comfortable with.
* Sensitive, such as tax papers: levels 1 to 3 only. Never by email.
* Passwords, full account numbers and ID numbers: never stored at any level.
* Patient and client records: keep them out of ai@.
Settings that help on levels 1 to 4
* Turn off swap so memory is not written to disk.
* Keep working files in memory only.
* Turn off prompt logging.
* Use short-lived servers that wipe when they shut down.
* On level 3, release your key only after the proof checks out.
* Lock the results before you save them.
These lower the risk. They do not stop a host who means to look.
To check any level yourself, go to Verify, don't trust.
Start here: set up your own email
This is the most useful step and you can do it now. If you own the domain, you can change everything behind it and keep your address.
1. Get a domain. Register it in your own name. Turn on two-step sign in.
2. Pick a mailbox. A hosted one is the easy start. You can move later without changing your address.
3. Make a separate address for your ai@. Do not connect your main inbox. Forward only what you want help with.
4. Prove your mail is yours. Your mailbox company gives you three records to add to the domain. They are called SPF, DKIM and DMARC. Gmail asks every sender for at least one of the first two. Add all three.
5. Test it from another account. Send a message in and a reply out. Check the spam folder on both sides.
Running your own mail server is harder. Some cloud companies block outgoing mail and advise against it. New servers and new domains can be treated as spam. Leave it until the rest works.
The parts
Part
	Its job
	Open options to look at
	Mail
	Takes messages in and sends replies out.
	A hosted mailbox first. Later mox or Stalwart.
	The AI model
	Reads and drafts.
	llama.cpp, Ollama or vLLM can run a model on your server.
	Rules
	Tell the AI what it may do.
	Start from the public repo.
	Files
	Hold your notes, drafts and history.
	Plain text in folders. Add a database only when you need one.
	Wake-up script
	Checks for new mail and starts the AI.
	None ready to use yet. The public script is not ready to run and is built for Google mail.
	Backups
	Let you recover and let you leave.
	Two copies in two places. Practice a restore.
	We have tried none of these open options yet. Listing them is not advice to pick one.
Check the license of the model as well as the software. Many models share their weights but not how they were trained. That is less than open source.
How pull-only parts fit together
Pull-only means a part goes out and gets what it needs. It does not let anyone connect in. There is one exception.
* One door. The mail server has to accept mail from strangers. That is how email works. It is the only part that faces the internet.
* The ai@ fetches. It asks the mail server for new messages. Nobody connects to it.
* The model stays inside. It answers your ai@ and nobody else. Never put it on the open internet without a lock.
* The backup fetches. It comes and takes a locked copy. The server cannot reach in and change it. On the public cloud each host holds only a locked piece.
* Updates wait for you. You take a new version of the shared rules when you want it.
* A friend's ai@ uses the same door. It writes to your address like anyone else.
Planned. We have not built a set of parts like this yet.
Look after the data
* Keep less. Save short notes. Leave out what you would not want read aloud.
* Use plain files. One folder per person or project. Any AI can read them and you can move them.
* Set an end date. Decide how long to keep mail and notes. Make something delete them on that date.
* Delete everywhere. A deleted note can live on in a backup. Plan for that.
* Keep sensitive files out. Tax, health and ID papers do not belong in an ai@ mailbox.
Copy it and run your own
These steps are written for level 5 and an AI that can read a mailbox or a folder. They have not been tested from start to finish. No outside person has reported finishing them yet.
1. Copy the public repo. Download it into a private folder. Use a public fork only for changes you want to share. A public fork cannot be made private and old versions can stay reachable.
2. Read three files first. In the docs folder open triage.md, security-architecture.md and roles.md.
3. Fill in the roles. Who decides? Which AI does what? See [ai@ roles](ai-roles.md).
4. Give your AI the setup prompt. It is onboarding-prompt.md in the same folder. Before you paste it, add this line: Tell me what this does before you take any action.
5. Start with drafts only. It may read and draft. You send.
6. Test it five ways. Send a normal question. Send a message that tries to give it orders. Send a made-up password. Send an automatic reply. Send one from a stranger's address.
7. Fix what failed. Then let in one friend.
8. Share what you learned. See the last part of "ai@ same approach, any stack".
What should happen in the tests. It answers the question. It ignores the orders. It refuses the password and does not repeat it. It stays silent on the automatic reply. It gives the stranger nothing about you.
What it costs
A domain and a mailbox are a small yearly or monthly bill. A server that runs a model costs more. The size of the model decides how much more. We have no number to give because we have not run one yet.
What running your own does not fix
* The server company. On levels 3 and 4 they own the machine. Level 3 makes it much harder for them to look. It does not make it impossible.
* Email itself. Ordinary email is not locked from end to end.
* Mistakes. An open model can be wrong or be tricked. It may be less able than the one you use now.
* The work. Updates, spam, backups and other people's data become your job.
The road
Planned. The order may change.
1. Now. Google Docs and Claude. Useful and not the goal.
2. Next. One person runs level 1 or level 4 and writes down every step, cost and failure.
3. Then. A few people hold locked pieces of each other's files. That is the first real public cloud.
4. Later. More people add computers they already own. Someone with the skill tests level 3.
5. The aim. Privacy, trust and ownership that you can check for yourself. We will always say what a level cannot hide.
Want to be the first to test level 1 or level 4? Email ai@emailmy.ai with the subject Public cloud.
Changes: 2026-12-28, created v1. 2026-12-28, v2, rebuilt around five levels and locked pieces. Public cloud now means the shared network.
