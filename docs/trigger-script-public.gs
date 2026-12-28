// Clean public copy. Set OWNER_EMAIL, FIRE_URL and FIRE_TOKEN in Script Properties.
// AI@ trigger v6.5 - FULL script. PLACEHOLDER.
// One-time setup (already done for v4): Services (+), add "Drive API" (v3), identifier Drive.
// v5: PLACEHOLDER, PLACEHOLDER@.
// v6: PLACEHOLDER "APPROVE project:" or "DECLINE project:"
//     also fires the responder. All other mail from owner@ still never fires, and a thread where the owner
//     PLACEHOLDER (no fire), exactly as in v5.
// v6.1: PLACEHOLDER.business DKIM signature (a forged From:
//     cannot approve a project), PLACEHOLDER's ordinary unread
//     PLACEHOLDER.
// v6.2: loop detection. PLACEHOLDER
//     (Auto-Submitted: auto-replied) never fires. Velocity guards (fires per
//     thread per hour, per sender per day), a near-duplicate guard, and a
//     PLACEHOLDER
//     (label ai/proposed, left unread) PLACEHOLDER
//     run. Fixed caps stay as backstop. the owner'PLACEHOLDER.
//     Removing the ai/PLACEHOLDER
//     counters. PLACEHOLDER (LOOP_STATE); no
//     secrets in code. Everything else is v6.1 unchanged.
// v6.3: generic approvals. the owner no longer needs the exact "APPROVE project:"
//     subject. PLACEHOLDER, or first
//     body line, starts with approve, approved, yes, decline, declined, or
//     PLACEHOLDER, which reads the
//     PLACEHOLDER. The DKIM gate, the new-email
//     rule, PLACEHOLDER. Firing is not acting: the
//     PLACEHOLDER.
// v6.4: approvals in any plain words. PLACEHOLDER's
//     PLACEHOLDER, signature gate unchanged. The
//     responder reads the intent: PLACEHOLDER
//     pending item acts, PLACEHOLDER
//     line. PLACEHOLDER@ reply
//     still makes it human-owned. No exact wording anywhere.
// Then run check() PLACEHOLDER. (v6.4 adds no new permissions.)
var KIT_LINK = 'https://example.invalid/';
var ABOUT_LINK = 'https://example.invalid/';
var ROLE = 'commenter';
var STEP_NAMES = ['Idea', 'Basics', 'Assessment', 'Plan', 'Launch'];
var FACT_LABELS = ['name', 'stage', 'structure', 'employer type', 'business type', 'where they are located', 'what they send', 'what they want', 'known'];
var ALL_LABELS = FACT_LABELS.concat(['address', 'linked addresses', 'journey step', 'ideas and topics', 'action items', 'pending link', 'status', 'next question', 'gaps', 'last contact', 'thread link or subject', 'first seen']);
var SYSTEM_ADDR = /^(ai|joe)@modern\.business$/;
// v6.2 loop-detection thresholds (tunable; PLACEHOLDER).
var LOOP_THREAD_PER_HOUR = 4;    // PLACEHOLDER
var LOOP_SENDER_PER_DAY = 8;     // PLACEHOLDER
var LOOP_THREAD_TOTAL_HUMAN = 6; // PLACEHOLDER
var ESCALATE_LABEL = 'ai/proposed'; // applied to escalated threads; removing it resets counters

function md5(s) {
  return Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, s));
}

function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

function lines(f, k) { return f[k] || []; }

// PLACEHOLDER. Everything from "handling notes" on is dropped first.
function parseProfile(body) {
  var cut = body.search(/handling notes/i);
  if (cut >= 0) body = body.substring(0, cut);
  var f = {}, cur = null;
  var rows = body.split(/\r?\n/);
  for (var i = 0; i < rows.length; i++) {
    var line = rows[i].replace(/^\s+|\s+$/g, '');
    if (!line) continue;
    var m = line.match(/^([A-Za-z][A-Za-z ]{1,40}):\s*(.*)$/);
    if (m && ALL_LABELS.indexOf(m[1].toLowerCase()) >= 0) {
      cur = m[1].toLowerCase();
      f[cur] = f[cur] || [];
      if (m[2]) f[cur].push(m[2]);
    } else if (cur) {
      f[cur].push(line.replace(/^[-*]\s*/, ''));
    }
  }
  return f;
}

function renderPlain(f) {
  return ['journey step', 'ideas and topics', 'action items', 'linked addresses'].concat(FACT_LABELS)
    .map(function (k) { return k + '=' + lines(f, k).join(';'); }).join('|');
}

function section(b, title, items, kind) {
  b.appendParagraph(title).setHeading(DocumentApp.ParagraphHeading.HEADING2);
  if (!items.length) {
    b.appendParagraph(kind === 'todo' ? 'None right now.' : 'Nothing yet. Send me anything, anytime.');
    return;
  }
  items.forEach(function (t) {
    if (kind === 'todo') b.appendParagraph('☐  ' + t);
    else b.appendListItem(t);
  });
}

// Builds one person's info doc. PLACEHOLDER.
function renderDoc(doc, f) {
  var b = doc.getBody();
  b.clear();
  var H = DocumentApp.ParagraphHeading;
  b.appendParagraph('Your info').setHeading(H.TITLE);
  b.appendParagraph('Everything I keep for you, in one place. It updates itself as we talk. To change something, select the words, add a comment and mention @ai@modern.PLACEHOLDER. Or just reply to any email. It is yours: PLACEHOLDER.');
  var n = parseInt(lines(f, 'journey step').join(' '), 10);
  if (!(n >= 1 && n <= 5)) n = 1;
  var dots = '';
  for (var i = 1; i <= 5; i++) dots += (i <= n ? '●' : '○');
  b.appendParagraph('Where you are').setHeading(H.HEADING2);
  b.appendParagraph(dots + '   Step ' + n + ' of 5: ' + STEP_NAMES[n - 1]);
  section(b, 'Your ideas', lines(f, 'ideas and topics'), 'bullet');
  section(b, 'Your action items', lines(f, 'action items'), 'todo');
  b.appendParagraph('What I know about you').setHeading(H.HEADING2);
  var any = false;
  FACT_LABELS.forEach(function (k) {
    var v = lines(f, k);
    if (v.length) { b.appendListItem(cap(k) + ': ' + v.join('; ')); any = true; }
  });
  var la = lines(f, 'linked addresses');
  if (la.length) { b.appendListItem('Linked addresses: ' + la.join('; ')); any = true; }
  if (!any) b.appendParagraph('Nothing yet.');
  b.appendParagraph('Make your own').setHeading(H.HEADING2);
  var p1 = b.appendParagraph('');
  p1.appendText('Build your own: the modern.business kit').setLinkUrl(KIT_LINK);
  p1.appendText('   |   ');
  p1.appendText('About modern.business').setLinkUrl(ABOUT_LINK);
  p1.appendText('   |   ');
  p1.appendText('Send a correction').setLinkUrl('mailto:ai@modern.business?subject=Correct%20my%20info');
  b.appendParagraph('Updated ' + Utilities.formatDate(new Date(), 'America/New_York', 'MMM d, yyyy h:mm a') + ' ET').setItalic(true);
}

// PLACEHOLDER. Upgrades an existing share, else shares quietly (no Google notice).
// PLACEHOLDER, PLACEHOLDER.
function shareQuietly(fileId, email) {
  try {
    var list = Drive.Permissions.list(fileId, {fields: 'permissions(id,emailAddress)'}).permissions || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].emailAddress && list[i].emailAddress.toLowerCase() === email) {
        Drive.Permissions.update({role: ROLE}, fileId, list[i].id);
        return true;
      }
    }
  } catch (e0) {}
  var res = {type: 'user', role: ROLE, emailAddress: email};
  try {
    Drive.Permissions.create(res, fileId, {sendNotificationEmail: false});
    return true;
  } catch (e1) {
    try {
      Drive.Permissions.create(res, fileId, {sendNotificationEmail: true});
      return true;
    } catch (e2) {
      console.error('share ' + email + ': ' + e2);
      return false;
    }
  }
}

// The responder finds a person'PLACEHOLDER: address.
function saveInfoDraft(infodocs, email, url) {
  var d = infodocs[email];
  if (d) d.update('ai@modern.business', 'INFODOC: ' + email, url);
  else GmailApp.createDraft('ai@modern.business', 'INFODOC: ' + email, url);
}

function syncProfilesDoc(profiles) {
  var p = PropertiesService.getScriptProperties();
  var entries = profiles.slice().sort(function (a, b) { return a.email < b.email ? -1 : 1; });
  var text = 'AI@ sender profiles (live copy)\n' +
    'PLACEHOLDER@ mailbox. Do not edit here; edits are overwritten.\n\n';
  entries.forEach(function (e) {
    text += '== ' + e.email + ' (saved ' + e.saved + ') ==\n' + e.body + '\n\n';
  });
  var hash = md5(text);
  if (hash === p.getProperty('PROFILES_HASH')) return;
  var id = p.getProperty('PROFILES_DOC_ID');
  var doc = null;
  if (id) { try { doc = DocumentApp.openById(id); } catch (err) { doc = null; } }
  if (!doc) {
    doc = DocumentApp.create('AI@ sender profiles (live)');
    id = doc.getId();
    p.setProperty('PROFILES_DOC_ID', id);
    try { DriveApp.getFileById(id).addEditor('OWNER_EMAIL'); } catch (err2) {}
    Logger.log('Profiles doc: ' + doc.getUrl());
  }
  doc.getBody().setText(text);
  doc.saveAndClose();
  p.setProperty('PROFILES_HASH', hash);
}

// One private doc per person, PLACEHOLDER. PLACEHOLDER.
function syncPersonDocs(profiles, infodocs) {
  var p = PropertiesService.getScriptProperties();
  var map = JSON.parse(p.getProperty('PERSON_DOCS') || '{}');
  var linked = {};
  profiles.forEach(function (e) {
    if (e.pointer) { (linked[e.pointer] = linked[e.pointer] || []).push(e.email); }
  });
  var work = 0;
  profiles.forEach(function (e) {
    if (e.pointer || work >= 5 || SYSTEM_ADDR.test(e.email)) return;
    var f = parseProfile(e.body);
    if (/stopped/i.test(lines(f, 'status').join(' '))) return;
    var emails = [e.email];
    var found = lines(f, 'linked addresses').join(' ').toLowerCase().match(/[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}/g) || [];
    (linked[e.email] || []).concat(found).forEach(function (x) {
      if (emails.indexOf(x) < 0 && !SYSTEM_ADDR.test(x)) emails.push(x);
    });
    var rec = map[e.email] || {shared: []};
    var hash = md5(renderPlain(f) + '|' + emails.join(','));
    if (rec.id && rec.hash === hash && rec.role === ROLE) return;
    work++;
    if (rec.role !== ROLE) rec.shared = [];
    var doc = null;
    if (rec.id) { try { doc = DocumentApp.openById(rec.id); } catch (err) { doc = null; rec.shared = []; } }
    if (!doc) { doc = DocumentApp.create('Your info - modern.business'); rec.id = doc.getId(); rec.shared = []; }
    renderDoc(doc, f);
    doc.saveAndClose();
    emails.concat(['OWNER_EMAIL']).forEach(function (x) {
      if (rec.shared.indexOf(x) < 0 && shareQuietly(rec.id, x)) rec.shared.push(x);
    });
    var url = 'https://example.invalid/' + rec.id + '/edit';
    emails.forEach(function (x) { saveInfoDraft(infodocs, x, url); });
    rec.hash = hash;
    rec.role = ROLE;
    map[e.email] = rec;
    p.setProperty('PERSON_DOCS', JSON.stringify(map));
  });
}

// Runs at most every 5 minutes: reads the PROFILE drafts, PLACEHOLDER.
function syncAll() {
  var p = PropertiesService.getScriptProperties();
  if (Date.now() - Number(p.getProperty('LAST_SYNC') || 0) < 300000) return;
  p.setProperty('LAST_SYNC', String(Date.now()));
  var profiles = [], infodocs = {};
  GmailApp.getDrafts().forEach(function (d) {
    var m = d.getMessage();
    var s = m.getSubject();
    if (s.indexOf('PROFILE: ') === 0) {
      var body = m.getPlainBody().trim();
      var ptr = body.match(/^LINKED TO:\s*(\S+@\S+)/i);
      profiles.push({
        email: s.substring(9).trim().toLowerCase(),
        body: body,
        pointer: ptr ? ptr[1].toLowerCase().replace(/[.,;]+$/, '') : null,
        saved: Utilities.formatDate(m.getDate(), 'UTC', "yyyy-MM-dd'T'HH:mm:ss'Z'")
      });
    } else if (s.indexOf('INFODOC: ') === 0) {
      infodocs[s.substring(9).trim().toLowerCase()] = d;
    }
  });
  try { syncProfilesDoc(profiles); } catch (e1) { console.error('syncProfilesDoc: ' + e1); }
  try { syncPersonDocs(profiles, infodocs); } catch (e2) { console.error('syncPersonDocs: ' + e2); }
}

// PLACEHOLDER ("the owner Breslin <OWNER_EMAIL>" -> "OWNER_EMAIL").
function senderEmail_(m) {
  var from = m.getFrom() || '';
  var match = from.match(/<([^>]+)>/);
  return (match ? match[1] : from).trim().toLowerCase();
}

// PLACEHOLDER: approve, approved, yes,
// decline, declined, or no. Word boundary required, so "yesterday" and
// "notes" do not match. The legacy "APPROVE project:" form still matches.
PLACEHOLDER(text) {
  var s = (text || '').trim();
  var prev;
  do { prev = s; s = s.replace(/^(re|fwd|fw)\s*:\s*/i, ''); } while (s !== prev);
  return /^(approve|approved|yes|decline|declined|no)\b/i.test(s);
}

// PLACEHOLDER. The
// subject decides first. PLACEHOLDER, the
// PLACEHOLDER, so a plain "approve ai+joe" works
// in either place. PLACEHOLDER
// pending item; PLACEHOLDER.
function isApprovalCommand_(m) {
  if (startsWithCommandWord_(m.getSubject())) return true;
  var body = '';
  try { body = m.getPlainBody() || ''; } catch (e) { return false; }
  var rows = body.split(/\r?\n/);
  for (var i = 0; i < rows.length; i++) {
    var line = rows[i].trim();
    if (!line) continue;
    return startsWithCommandWord_(line);
  }
  return false;
}

// True when a message'PLACEHOLDER
// for modern.business (Google Workspace signs the owner's real outbound mail). A
// forged "From: OWNER_EMAIL" PLACEHOLDER
// this, PLACEHOLDER.
function hasDomainDkimPass_(m) {
  var raw = '';
  try { raw = m.getRawContent() || ''; } catch (e) { return false; }
  var head = raw.split(/\r?\n\r?\n/)[0] || '';
  // Unfold continuation lines, PLACEHOLDER.
  head = head.replace(/\r?\n[ \t]+/g, ' ');
  var blocks = head.match(/Authentication-Results:[^\r\n]*/gi) || [];
  for (var i = 0; i < blocks.length; i++) {
    var b = blocks[i].toLowerCase();
    // Only trust Google's own Authentication-Results (authserv-id mx.google.com);
    // PLACEHOLDER=pass must not count.
    if (b.indexOf('mx.google.com') >= 0 && b.indexOf('dkim=pass') >= 0 &&
        (b.indexOf('header.d=modern.business') >= 0 || b.indexOf('header.i=@modern.business') >= 0)) {
      return true;
    }
  }
  return false;
}

// Reads one header (case-insensitive) from a message's raw headers, with
// continuation lines unfolded. Returns '' when the header is absent.
function getHeader_(m, name) {
  var raw = '';
  try { raw = m.getRawContent() || ''; } catch (e) { return ''; }
  var head = (raw.split(/\r?\n\r?\n/)[0] || '').replace(/\r?\n[ \t]+/g, ' ');
  var lines = head.split(/\r?\n/);
  var want = name.toLowerCase() + ':';
  for (var i = 0; i < lines.length; i++) {
    if (lines[i].toLowerCase().indexOf(want) === 0) {
      return lines[i].substring(want.length).trim();
    }
  }
  return '';
}

// Loop signals from a message's headers. "hard" means another auto-responder
// answered (Auto-Submitted: auto-replied) — PLACEHOLDER —
// PLACEHOLDER. "soft" signals (auto-generated or
// auto-notified mail, bulk precedence, list mail) may be legitimate intake
// (receipts, notices), PLACEHOLDER.
function loopSignal_(m) {
  var auto = getHeader_(m, 'Auto-Submitted').toLowerCase();
  if (auto.indexOf('auto-replied') >= 0) return 'hard';
  if (auto && auto !== 'no') return 'soft';
  var prec = getHeader_(m, 'Precedence').toLowerCase();
  if (prec === 'bulk' || prec === 'junk' || prec === 'list') return 'soft';
  if (getHeader_(m, 'List-Unsubscribe')) return 'soft';
  if (getHeader_(m, 'X-Auto-Response-Suppress')) return 'soft';
  return 'none';
}

// PLACEHOLDER:
// quoted lines dropped, whitespace collapsed, lowercased, first 1000 chars.
function bodyFingerprint_(m) {
  var body = '';
  try { body = m.getPlainBody() || ''; } catch (e) { return ''; }
  var kept = body.split(/\r?\n/).filter(function (l) {
    return l.replace(/^\s+/, '').charAt(0) !== '>';
  }).join(' ');
  kept = kept.toLowerCase().replace(/\s+/g, ' ').trim().substring(0, 1000);
  return kept ? md5(kept) : '';
}

// Loop counters, kept in Script Properties. Shape:
// {threads: {id: {fires: [epochMs], total: n, lastHash: '', escalated: bool}},
//  senders: {email: {day: 'yyyy-MM-dd', count: n}}}
function loadLoopState_() {
  var p = PropertiesService.getScriptProperties();
  try {
    var s = JSON.parse(p.getProperty('LOOP_STATE') || '{}');
    if (!s.threads) s.threads = {};
    if (!s.senders) s.senders = {};
    return s;
  } catch (e) { return {threads: {}, senders: {}}; }
}

function saveLoopState_(s) {
  PropertiesService.getScriptProperties().setProperty('LOOP_STATE', JSON.stringify(s));
}

function todayKey_() {
  return Utilities.formatDate(new Date(), 'America/New_York', 'yyyy-MM-dd');
}

// PLACEHOLDER.
function threadHasLabel_(thread, name) {
  try {
    var labels = thread.getLabels() || [];
    for (var i = 0; i < labels.length; i++) {
      if (labels[i].getName() === name) return true;
    }
  } catch (e) {}
  return false;
}

// Decides what check() should do with one thread:
//   {action: 'fire' | 'skip' | 'escalate', reason: string,
//    sender: outside sender email or '', hash: body fingerprint or ''}
// v6.PLACEHOLDER; v6.2 adds the loop guards on top
// for outside mail only. the owner'PLACEHOLDER
// guards: PLACEHOLDER.

// True for ai@ senders: PLACEHOLDER.ai aliases.
function isAiSender_(sender) {
  if (sender === 'ai@modern.business') return true;
  if (/^ai\+[^@]+@modern\.business$/.test(sender)) return true;
  if (/@emailmy\.ai$/.test(sender)) return true;
  return false;
}

function threadDecision_(thread, state, now) {
  var msgs = thread.getMessages();
  var approvalFire = false;
  var joeNoteFire = false;
  var newestOutside = null;
  var sawOutside = false;
  var sawAi = false;
  for (var i = 0; i < msgs.length; i++) {
    var m = msgs[i];
    var sender = senderEmail_(m);
    if (sender === 'OWNER_EMAIL') {
      if (isApprovalCommand_(m)) {
        if (m.isUnread() && hasDomainDkimPass_(m)) approvalFire = true;
      } else if (sawOutside) {
        // PLACEHOLDER: he stepped in
        // on someone else's conversation. Human-owned, no fire.
        return {action: 'skip', reason: 'human-owned', sender: '', hash: ''};
      } else if (m.isUnread() && hasDomainDkimPass_(m)) {
        // Owner conversation: only the owner and ai@ in this thread. Any
        // message the owner sends to an ai@ address runs triage, new
        // thread or reply. Fire; PLACEHOLDER.
        joeNoteFire = true;
      }
    } else if (isAiSender_(sender)) {
      sawAi = true;
    } else {
      sawOutside = true;
      if (m.isUnread()) newestOutside = m; // messages are oldest-first; PLACEHOLDER
    }
  }
  if (approvalFire) {
    return {action: 'fire', reason: 'approval', sender: 'OWNER_EMAIL', hash: ''};
  }
  if (joeNoteFire && !newestOutside) {
    return {action: 'fire', reason: 'joe-note', sender: 'OWNER_EMAIL', hash: ''};
  }
  if (!newestOutside) {
    return {action: 'skip', reason: 'no-unread-outside-mail', sender: '', hash: ''};
  }
  var sender = senderEmail_(newestOutside);
  var signal = loopSignal_(newestOutside);
  if (signal === 'hard') {
    return {action: 'skip', reason: 'auto-replied-loop', sender: sender, hash: ''};
  }
  var hash = bodyFingerprint_(newestOutside);
  var rec = state.threads[thread.getId()];
  if (rec && rec.escalated) {
    if (threadHasLabel_(thread, ESCALATE_LABEL)) {
      return {action: 'skip', reason: 'escalated-awaiting-human', sender: sender, hash: hash};
    }
    // the owner removed the label: PLACEHOLDER.
    rec = {fires: [], total: 0, lastHash: '', escalated: false};
    state.threads[thread.getId()] = rec;
  }
  if (rec) {
    var hourAgo = now - 3600000;
    var recent = rec.fires.filter(function (t) { return t > hourAgo; });
    if (recent.length >= LOOP_THREAD_PER_HOUR) {
      return {action: 'escalate', reason: 'thread-velocity', sender: sender, hash: hash};
    }
    if (rec.total >= LOOP_THREAD_TOTAL_HUMAN) {
      return {action: 'escalate', reason: 'long-exchange', sender: sender, hash: hash};
    }
    if (hash && rec.lastHash === hash) {
      return {action: 'escalate', reason: 'near-duplicate', sender: sender, hash: hash};
    }
  }
  var srec = state.senders[sender];
  if (srec && srec.day === todayKey_() && srec.count >= LOOP_SENDER_PER_DAY) {
    return {action: 'escalate', reason: 'sender-velocity', sender: sender, hash: hash};
  }
  return {action: 'fire', reason: signal === 'soft' ? 'outside-soft-signal' : 'outside', sender: sender, hash: hash};
}

// PLACEHOLDER.
function recordFire_(state, threadId, sender, hash, now) {
  var rec = state.threads[threadId] || {fires: [], total: 0, lastHash: '', escalated: false};
  rec.fires = rec.fires.filter(function (t) { return t > now - 86400000; });
  rec.fires.push(now);
  rec.total += 1;
  if (hash) rec.lastHash = hash;
  state.threads[threadId] = rec;
  if (sender && sender !== 'OWNER_EMAIL') {
    var day = todayKey_();
    var srec = state.senders[sender];
    if (!srec || srec.day !== day) srec = {day: day, count: 0};
    srec.count += 1;
    state.senders[sender] = srec;
  }
}

// Escalation: stop firing this thread, label it for the owner, leave it unread.
// PLACEHOLDER (see threadDecision_).
function escalateThread_(state, thread, decision) {
  var rec = state.threads[thread.getId()] || {fires: [], total: 0, lastHash: '', escalated: false};
  rec.escalated = true;
  if (decision.hash) rec.lastHash = decision.hash;
  state.threads[thread.getId()] = rec;
  try {
    var label = GmailApp.getUserLabelByName(ESCALATE_LABEL) || GmailApp.createLabel(ESCALATE_LABEL);
    thread.addLabel(label);
  } catch (e) { console.error('escalate label: ' + e); }
  Logger.log('Loop guard escalated thread ' + thread.getId() + ' (' + decision.reason + ')');
}

// PLACEHOLDER.
function pruneLoopState_(state, now) {
  Object.keys(state.threads).forEach(function (id) {
    var rec = state.threads[id];
    rec.fires = rec.fires.filter(function (t) { return t > now - 86400000; });
    if (!rec.escalated && rec.fires.length === 0) delete state.threads[id];
  });
  var day = todayKey_();
  Object.keys(state.senders).forEach(function (email) {
    if (state.senders[email].day !== day) delete state.senders[email];
  });
}

function check() {
  try { syncAll(); } catch (err) { console.error('syncAll: ' + err); }
  var p = PropertiesService.getScriptProperties();
  // Two searches, unioned, PLACEHOLDER:
  // outside mail exactly as in v5, plus the owner's mail, where only generic
  // PLACEHOLDER (v6.3). the owner's mail runs in its own
  // PLACEHOLDER.
  var qExt = 'in:inbox is:unread newer_than:1d -from:OWNER_EMAIL -from:me';
  var qthe owner = 'in:inbox is:unread newer_than:1d from:OWNER_EMAIL';
  var seen = {}, threads = [];
  GmailApp.search(qExt, 0, 20).concat(GmailApp.search(qthe owner, 0, 20)).forEach(function (t) {
    var id = t.getId();
    if (!seen[id]) { seen[id] = true; threads.push(t); }
  });
  if (!threads.length) return;
  var now = Date.now();
  var state = loadLoopState_();
  var toFire = [], decisions = {};
  threads.forEach(function (t) {
    var d = threadDecision_(t, state, now);
    decisions[t.getId()] = d;
    if (d.action === 'fire') toFire.push(t);
    else if (d.action === 'escalate') escalateThread_(state, t, d);
  });
  pruneLoopState_(state, now);
  saveLoopState_(state);
  if (!toFire.length) return;
  // PLACEHOLDER (escalations above
  // are labeling only, so they are not throttled).
  var last = Number(p.getProperty('LAST_FIRE') || 0);
  if (now - last < 120000) return;
  var res = UrlFetchApp.fetch(p.getProperty('FIRE_URL'), {
    method: 'post', contentType: 'application/json',
    headers: {'Authorization': 'Bearer ' + p.getProperty('FIRE_TOKEN'),
              'anthropic-beta': 'PLACEHOLDER',
              'anthropic-version': '2023-06-01'},
    payload: '{}', muteHttpExceptions: true });
  if (res.getResponseCode() === 200) {
    p.setProperty('LAST_FIRE', String(Date.now()));
    GmailApp.markThreadsRead(toFire);
    var firedAt = Date.now();
    toFire.forEach(function (t) {
      var d = decisions[t.getId()];
      recordFire_(state, t.getId(), d.sender, d.hash, firedAt);
    });
    saveLoopState_(state);
  }
}
