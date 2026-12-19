// HusKI Mail – lokaler MCP-Server für Postfächer per IMAP (WEB.DE, GMX, T-Online, iCloud, eigene Domain …).
// Liest Mails, speichert Anhänge und legt Entwürfe im Entwürfe-Ordner des Postfachs ab.
// Senden, Löschen, Verschieben und Markieren sind nicht eingebaut.
"use strict";

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { ImapFlow } = require("imapflow");
const { simpleParser } = require("mailparser");
const MailComposer = require("nodemailer/lib/mail-composer");
const { Server } = require("@modelcontextprotocol/sdk/server/index.js");
const { StdioServerTransport } = require("@modelcontextprotocol/sdk/server/stdio.js");
const { ListToolsRequestSchema, CallToolRequestSchema } = require("@modelcontextprotocol/sdk/types.js");

const VERSION = "1.0.0";

// ---- Konfiguration -------------------------------------------------------
const cfg = (name) => {
  const v = String(process.env[name] || "").trim();
  return v && !v.includes("${") ? v : "";
};
const EMAIL = cfg("HUSKI_MAIL_ADRESSE");
const PASSWORT = cfg("HUSKI_MAIL_PASSWORT");
const BENUTZER = cfg("HUSKI_MAIL_BENUTZER") || EMAIL;
const NAME = cfg("HUSKI_MAIL_NAME");
const SCHRIFT = cfg("HUSKI_MAIL_SCHRIFT") || "Arial";
const rawDir = cfg("HUSKI_MAIL_ANHANG_ORDNER");
const ANHANG_ORDNER = rawDir ? rawDir.replace(/^~(?=\/|\\|$)/, os.homedir()) : path.join(os.homedir(), "Downloads", "HusKI-Anhaenge");
const rawWrite = cfg("HUSKI_MAIL_ENTWUERFE").toLowerCase();
const ENTWUERFE_ERLAUBT = rawWrite === "" || rawWrite === "true";

// Bekannte Anbieter: Domain -> IMAP-Server
const ANBIETER = [
  { domains: ["web.de"], host: "imap.web.de", name: "WEB.DE", hinweis: "Bei WEB.DE einmal erlauben: Einstellungen → POP3/IMAP Abruf → „POP3 und IMAP Zugriff erlauben“. Mit Zwei-Faktor-Anmeldung ein anwendungsspezifisches Passwort verwenden." },
  { domains: ["gmx.de", "gmx.net", "gmx.at", "gmx.ch", "gmx.com"], host: "imap.gmx.net", name: "GMX", hinweis: "Bei GMX einmal erlauben: Einstellungen → POP3/IMAP Abruf → „POP3 und IMAP Zugriff erlauben“. Mit Zwei-Faktor-Anmeldung ein anwendungsspezifisches Passwort verwenden." },
  { domains: ["t-online.de", "magenta.de"], host: "secureimap.t-online.de", name: "T-Online", hinweis: "Bei T-Online ist das eigene E-Mail-Passwort nötig, nicht das Login-Passwort: E-Mail-Center → Einstellungen → Passwörter → E-Mail-Passwort." },
  { domains: ["icloud.com", "me.com", "mac.com"], host: "imap.mail.me.com", name: "iCloud", hinweis: "Bei iCloud ein app-spezifisches Passwort verwenden: account.apple.com → Anmeldung und Sicherheit → App-spezifische Passwörter." },
  { domains: ["gmail.com", "googlemail.com"], host: "imap.gmail.com", name: "Gmail", hinweis: "Für Gmail ist der Gmail-Konnektor in Claude einfacher. Per IMAP braucht Gmail ein App-Passwort (Google-Konto → Sicherheit → App-Passwörter)." },
  { domains: ["outlook.com", "outlook.de", "hotmail.com", "hotmail.de", "live.com", "live.de", "msn.com"], host: "", name: "Outlook.com", hinweis: "Microsoft erlaubt keine Anmeldung per Passwort über IMAP mehr. Bitte stattdessen den Microsoft-365-Konnektor in Claude verbinden." },
  { domains: ["mail.de"], host: "imap.mail.de", name: "mail.de" },
  { domains: ["posteo.de", "posteo.net"], host: "posteo.de", name: "Posteo" },
  { domains: ["mailbox.org"], host: "imap.mailbox.org", name: "mailbox.org" },
  { domains: ["freenet.de"], host: "mx.freenet.de", name: "freenet", hinweis: "Bei freenet muss der IMAP-Zugang im Mail-Bereich freigeschaltet sein." },
  { domains: ["arcor.de", "vodafone.de", "vodafonemail.de"], host: "imap.vodafonemail.de", name: "Vodafone" },
  { domains: ["yahoo.com", "yahoo.de"], host: "imap.mail.yahoo.com", name: "Yahoo", hinweis: "Yahoo braucht ein App-Passwort." },
];
function anbieter() {
  const dom = EMAIL.split("@")[1] ? EMAIL.split("@")[1].toLowerCase() : "";
  return ANBIETER.find((a) => a.domains.includes(dom)) || null;
}
const AB = anbieter();
const HOST = cfg("HUSKI_MAIL_SERVER") || (AB && AB.host) || "";
const PORT = Number(cfg("HUSKI_MAIL_PORT") || 993);

function konfigFehler() {
  if (!EMAIL) return "Es ist keine Mailadresse eingetragen. Bitte in der Claude-App bei der Erweiterung „HusKI Mail“ die Einstellungen öffnen und Adresse und Passwort eintragen.";
  if (!PASSWORT) return "Es ist kein Passwort eingetragen. Bitte in den Einstellungen der Erweiterung „HusKI Mail“ nachtragen." + (AB && AB.hinweis ? " " + AB.hinweis : "");
  if (!HOST) return AB && AB.hinweis ? AB.hinweis : `Für ${EMAIL} kenne ich den Mailserver nicht. Bitte in den Einstellungen bei „IMAP-Server“ eintragen (steht in der Hilfe des Anbieters, oft „imap.<anbieter>.de“).`;
  return null;
}

// ---- IMAP -----------------------------------------------------------------
async function mitPostfach(fn) {
  const fehler = konfigFehler();
  if (fehler) throw new Error(fehler);
  const client = new ImapFlow({
    host: HOST, port: PORT, secure: PORT === 993,
    auth: { user: BENUTZER, pass: PASSWORT },
    logger: false, emitLogs: false,
    socketTimeout: 120000,
    tls: process.env.HUSKI_MAIL_TLS_UNSICHER === "1" ? { rejectUnauthorized: false } : undefined,
  });
  try {
    await client.connect();
  } catch (e) {
    const t = String((e && (e.responseText || e.message)) || e);
    if (/auth|login|credential|password|passwort|invalid/i.test(t)) {
      throw new Error(`Anmeldung bei ${AB ? AB.name : HOST} abgelehnt. Bitte Adresse und Passwort prüfen.` + (AB && AB.hinweis ? " " + AB.hinweis : "") + ` (Server: ${t.slice(0, 200)})`);
    }
    throw new Error(`Keine Verbindung zu ${HOST}:${PORT} (${t}). Ist der Computer online und der Servername richtig?`);
  }
  try {
    return await fn(client);
  } finally {
    try { await client.logout(); } catch (_) { client.close(); }
  }
}

const INBOX_ALIAS = ["inbox", "posteingang", "eingang"];
async function ordnerPfad(client, wunsch) {
  const w = String(wunsch || "INBOX").trim();
  if (INBOX_ALIAS.includes(w.toLowerCase())) return "INBOX";
  const liste = await client.list();
  const treffer = liste.find((b) => b.path === w) ||
    liste.find((b) => b.path.toLowerCase() === w.toLowerCase()) ||
    liste.find((b) => b.name.toLowerCase() === w.toLowerCase());
  if (!treffer) throw new Error(`Ordner nicht gefunden: „${w}“. Vorhanden: ${liste.map((b) => b.path).join(", ")}`);
  return treffer.path;
}
async function entwurfsOrdner(client) {
  const liste = await client.list();
  const su = liste.find((b) => b.specialUse === "\\Drafts");
  if (su) return su.path;
  const namen = ["entwürfe", "entwuerfe", "drafts", "inbox.drafts", "inbox.entwürfe", "entwurf"];
  const t = liste.find((b) => namen.includes(b.path.toLowerCase()) || namen.includes(b.name.toLowerCase()));
  if (t) return t.path;
  throw new Error("Im Postfach gibt es keinen Entwürfe-Ordner. Vorhanden: " + liste.map((b) => b.path).join(", "));
}

const iso = (d) => (d instanceof Date && !isNaN(d) ? d.toISOString() : null);
const adr = (a) => (a && a.value ? a.value.map((x) => (x.name ? `${x.name} <${x.address}>` : x.address)).join(", ") : "");
function kurz(msg, ordner) {
  const env = msg.envelope || {};
  const from = (env.from || []).map((x) => (x.name ? `${x.name} <${x.address}>` : x.address)).join(", ");
  return {
    id: msg.uid, subject: env.subject || "", from, date: iso(env.date || msg.internalDate),
    read: msg.flags ? msg.flags.has("\\Seen") : null, flagged: msg.flags ? msg.flags.has("\\Flagged") : null,
    account: EMAIL, mailbox: ordner,
  };
}

async function liesNachricht(client, ordner, id) {
  const lock = await client.getMailboxLock(ordner, { readOnly: true });
  try {
    const m = await client.fetchOne(String(id), { source: true, envelope: true, flags: true, uid: true }, { uid: true });
    if (!m || !m.source) throw new Error(`Nachricht mit id ${id} nicht in „${ordner}“ gefunden.`);
    return { roh: m, mail: await simpleParser(m.source) };
  } finally { lock.release(); }
}

// ---- Entwürfe -------------------------------------------------------------
function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
function htmlAus(text, zitat) {
  const absatz = (t) => esc(t).replace(/\r?\n/g, "<br>");
  let h = `<div style="font-family: ${esc(SCHRIFT)}, Helvetica, sans-serif; font-size: 11pt;">${absatz(text)}</div>`;
  if (zitat) h += `<br><div style="font-family: ${esc(SCHRIFT)}, Helvetica, sans-serif; font-size: 11pt;">${absatz(zitat.kopf)}</div><blockquote type="cite" style="margin:0 0 0 .8ex; border-left:2px solid #ccc; padding-left:1ex;">${zitat.html || absatz(zitat.text)}</blockquote>`;
  return `<html><body>${h}</body></html>`;
}
function bauen(opts) {
  return new Promise((resolve, reject) => {
    new MailComposer(opts).compile().build((err, msg) => (err ? reject(err) : resolve(msg)));
  });
}
async function ablegen(client, roh) {
  const ordner = await entwurfsOrdner(client);
  const r = await client.append(ordner, roh, ["\\Draft", "\\Seen"]);
  return { ordner, uid: r && r.uid };
}
const absender = () => (NAME ? { name: NAME, address: EMAIL } : EMAIL);
const liste = (l) => (Array.isArray(l) ? l.map((x) => String(x).trim()).filter(Boolean) : []);

// ---- Werkzeuge ------------------------------------------------------------
const RO = { readOnlyHint: true, destructiveHint: false, openWorldHint: false };
const RW = { readOnlyHint: false, destructiveHint: false, openWorldHint: false };
const ordnerProp = { type: "string", description: "Ordner, z. B. „INBOX“ oder „Immobilien“. Standard: INBOX." };
const idProp = { type: "integer", description: "Die id der Nachricht aus mail_list_messages bzw. mail_search." };

const tools = [
  {
    name: "mail_list_mailboxes", title: "Mail: Ordner auflisten", annotations: RO, write: false,
    description: "Zeigt das verbundene Postfach (Adresse, Anbieter) und alle Ordner mit der Zahl ungelesener Nachrichten. Zuerst aufrufen.",
    inputSchema: { type: "object", properties: {} },
    handler: () => mitPostfach(async (c) => {
      const l = await c.list({ statusQuery: { unseen: true, messages: true } });
      return { account: EMAIL, provider: AB ? AB.name : HOST, mailboxes: l.map((b) => ({ path: b.path, special_use: b.specialUse || null, messages: b.status ? b.status.messages : null, unread: b.status ? b.status.unseen : null })) };
    }),
  },
  {
    name: "mail_list_messages", title: "Mail: Nachrichten auflisten", annotations: RO, write: false,
    description: "Listet die neuesten Nachrichten eines Ordners (Betreff, Absender, Datum, gelesen, id). Ändert nichts, auch nicht den Gelesen-Status.",
    inputSchema: { type: "object", properties: {
      mailbox: ordnerProp,
      limit: { type: "integer", minimum: 1, maximum: 100, description: "Anzahl (Standard 25)." },
      offset: { type: "integer", minimum: 0, description: "Überspringt die neuesten n Nachrichten." },
      unread_only: { type: "boolean", description: "Nur ungelesene." },
      since_hours: { type: "number", minimum: 0.1, maximum: 8760, description: "Nur Nachrichten der letzten n Stunden." },
    } },
    handler: (a) => mitPostfach(async (c) => {
      const ordner = await ordnerPfad(c, a.mailbox);
      const lock = await c.getMailboxLock(ordner, { readOnly: true });
      try {
        const krit = {};
        if (a.unread_only) krit.seen = false;
        if (a.since_hours) krit.since = new Date(Date.now() - a.since_hours * 3600000);
        let uids = (await c.search(Object.keys(krit).length ? krit : { all: true }, { uid: true })) || [];
        uids.sort((x, y) => y - x);
        const total = uids.length;
        const off = a.offset || 0, lim = a.limit || 25;
        uids = uids.slice(off, off + lim);
        const out = [];
        if (uids.length) {
          for await (const m of c.fetch(uids.join(","), { envelope: true, flags: true, uid: true, internalDate: true }, { uid: true })) out.push(kurz(m, ordner));
        }
        out.sort((x, y) => String(y.date).localeCompare(String(x.date)));
        return { account: EMAIL, mailbox: ordner, total, offset: off, messages: out };
      } finally { lock.release(); }
    }),
  },
  {
    name: "mail_search", title: "Mail: Nachrichten suchen", annotations: RO, write: false,
    description: "Sucht Nachrichten, deren Betreff, Absender oder Text den Suchbegriff enthält. Der Server des Anbieters sucht, das ist schnell. mailbox=\"*\" durchsucht alle Ordner.",
    inputSchema: { type: "object", properties: {
      query: { type: "string", description: "Suchbegriff, z. B. „Rechnung“ oder ein Absendername." },
      mailbox: { type: "string", description: "Ordner (Standard INBOX) oder „*“ für alle Ordner." },
      days: { type: "integer", minimum: 1, maximum: 3650, description: "Nur die letzten n Tage (Standard 90)." },
      limit: { type: "integer", minimum: 1, maximum: 100, description: "Maximale Trefferzahl (Standard 25)." },
      search_body: { type: "boolean", description: "Auch im Text suchen (Standard true)." },
    }, required: ["query"] },
    handler: (a) => mitPostfach(async (c) => {
      const q = String(a.query || "").trim();
      if (!q) throw new Error("query ist leer.");
      const since = new Date(Date.now() - (a.days || 90) * 86400000);
      const lim = a.limit || 25;
      const ordnerListe = a.mailbox === "*"
        ? (await c.list()).filter((b) => !(b.flags && b.flags.has("\\Noselect"))).map((b) => b.path)
        : [await ordnerPfad(c, a.mailbox)];
      const oder = [{ subject: q }, { from: q }];
      if (a.search_body !== false) oder.push({ body: q });
      const hits = [], warnings = [];
      for (const ordner of ordnerListe) {
        if (hits.length >= lim) break;
        let lock;
        try {
          lock = await c.getMailboxLock(ordner, { readOnly: true });
          let uids = (await c.search({ since, or: oder }, { uid: true })) || [];
          uids.sort((x, y) => y - x);
          uids = uids.slice(0, lim - hits.length);
          if (uids.length) {
            for await (const m of c.fetch(uids.join(","), { envelope: true, flags: true, uid: true, internalDate: true }, { uid: true })) hits.push(kurz(m, ordner));
          }
        } catch (e) {
          warnings.push(`${ordner}: ${e.message}`);
        } finally { if (lock) lock.release(); }
      }
      hits.sort((x, y) => String(y.date).localeCompare(String(x.date)));
      return { query: q, searched_mailboxes: ordnerListe.length, messages: hits.slice(0, lim), warnings };
    }),
  },
  {
    name: "mail_get_message", title: "Mail: Nachricht lesen", annotations: RO, write: false,
    description: "Liest eine Nachricht vollständig: Text, Empfänger, Liste der Anhänge. Der Gelesen-Status bleibt unverändert.",
    inputSchema: { type: "object", properties: {
      mailbox: ordnerProp, id: idProp,
      max_chars: { type: "integer", minimum: 500, maximum: 200000, description: "Maximale Textlänge (Standard 20000)." },
    }, required: ["id"] },
    handler: (a) => mitPostfach(async (c) => {
      const ordner = await ordnerPfad(c, a.mailbox);
      const { roh, mail } = await liesNachricht(c, ordner, a.id);
      const text = mail.text || (mail.html ? String(mail.html).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ") : "");
      const max = a.max_chars || 20000;
      return {
        ...kurz(roh, ordner), to: adr(mail.to), cc: adr(mail.cc), reply_to: adr(mail.replyTo), message_id: mail.messageId || "",
        attachments: (mail.attachments || []).map((x) => ({ name: x.filename || "anhang", size_bytes: x.size, mime_type: x.contentType })),
        content_truncated: text.length > max, content_length: text.length, content: text.slice(0, max),
      };
    }),
  },
  {
    name: "mail_save_attachments", title: "Mail: Anhänge speichern", annotations: RW, write: false,
    description: `Speichert die Anhänge einer Nachricht als Dateien im Ablageordner (${ANHANG_ORDNER}). Gibt die Pfade zurück. Ändert nichts im Postfach.`,
    inputSchema: { type: "object", properties: {
      mailbox: ordnerProp, id: idProp,
      names: { type: "array", items: { type: "string" }, description: "Optional: nur diese Dateinamen." },
    }, required: ["id"] },
    handler: (a) => mitPostfach(async (c) => {
      const ordner = await ordnerPfad(c, a.mailbox);
      const { mail } = await liesNachricht(c, ordner, a.id);
      fs.mkdirSync(ANHANG_ORDNER, { recursive: true });
      const saved = [], skipped = [];
      (mail.attachments || []).forEach((x, i) => {
        const name = x.filename || `anhang-${i + 1}`;
        if (a.names && a.names.length && !a.names.includes(name)) { skipped.push(name); return; }
        const ziel = path.join(ANHANG_ORDNER, `${a.id}_${name.replace(/[\\/:*?"<>|]/g, "_")}`);
        fs.writeFileSync(ziel, x.content);
        saved.push({ path: ziel, size_bytes: x.size });
      });
      return { saved, skipped, attachment_count: (mail.attachments || []).length };
    }),
  },
  {
    name: "mail_create_draft", title: "Mail: Entwurf anlegen", annotations: RW, write: true,
    description: `Legt eine neue Mail als Entwurf im Entwürfe-Ordner des Postfachs ab, optional mit Dateianhängen; Schrift ${SCHRIFT}. Der Entwurf erscheint überall, wo das Postfach eingerichtet ist (Browser, Handy, Mailprogramm). Die Mail wird NICHT gesendet.`,
    inputSchema: { type: "object", properties: {
      to: { type: "array", items: { type: "string" }, description: "Empfänger." },
      cc: { type: "array", items: { type: "string" }, description: "CC." },
      bcc: { type: "array", items: { type: "string" }, description: "BCC." },
      subject: { type: "string" },
      body: { type: "string", description: "Mailtext als reiner Text." },
      attachments: { type: "array", items: { type: "string" }, description: "Optional: Dateien als Anhang, absolute Pfade (~ erlaubt)." },
    }, required: ["to", "subject", "body"] },
    handler: async (a) => {
      const anh = liste(a.attachments).map((p) => path.resolve(p.replace(/^~(?=\/|\\|$)/, os.homedir())));
      for (const p of anh) if (!fs.existsSync(p) || !fs.statSync(p).isFile()) throw new Error("Anhang nicht gefunden: " + p);
      if (!liste(a.to).length) throw new Error("to fehlt.");
      const body = String(a.body || "");
      const roh = await bauen({
        from: absender(), to: liste(a.to), cc: liste(a.cc), bcc: liste(a.bcc), subject: String(a.subject || ""),
        text: body, html: htmlAus(body), attachments: anh.map((p) => ({ path: p, filename: path.basename(p) })),
        keepBcc: true, date: new Date(),
      });
      return mitPostfach(async (c) => {
        const r = await ablegen(c, roh);
        return { ok: true, saved_to_drafts: true, drafts_folder: r.ordner, attachments: anh.length, note: "Neue Mail liegt als Entwurf im Postfach und wurde NICHT gesendet." };
      });
    },
  },
  {
    name: "mail_create_reply_draft", title: "Mail: Antwortentwurf anlegen", annotations: RW, write: true,
    description: `Legt eine Antwort auf eine vorhandene Nachricht als Entwurf im Entwürfe-Ordner ab: Empfänger, „Re:“-Betreff, Verweis auf die Originalmail und zitierter Originaltext werden gesetzt; Schrift ${SCHRIFT}. Die Antwort wird NICHT gesendet.`,
    inputSchema: { type: "object", properties: {
      mailbox: ordnerProp, id: idProp,
      body: { type: "string", description: "Antworttext als reiner Text, ohne Zitat." },
      reply_all: { type: "boolean", description: "Allen antworten (Standard nein)." },
      attachments: { type: "array", items: { type: "string" }, description: "Optional: Dateien als Anhang, absolute Pfade (~ erlaubt)." },
    }, required: ["id", "body"] },
    handler: (a) => mitPostfach(async (c) => {
      const anh = liste(a.attachments).map((p) => path.resolve(p.replace(/^~(?=\/|\\|$)/, os.homedir())));
      for (const p of anh) if (!fs.existsSync(p) || !fs.statSync(p).isFile()) throw new Error("Anhang nicht gefunden: " + p);
      const ordner = await ordnerPfad(c, a.mailbox);
      const { mail } = await liesNachricht(c, ordner, a.id);
      const ich = EMAIL.toLowerCase();
      const an = (mail.replyTo && mail.replyTo.value.length ? mail.replyTo.value : (mail.from ? mail.from.value : [])).map((x) => x.address).filter(Boolean);
      if (!an.length) throw new Error("Absenderadresse der Originalmail nicht lesbar.");
      let cc = [];
      if (a.reply_all) {
        cc = [...(mail.to ? mail.to.value : []), ...(mail.cc ? mail.cc.value : [])].map((x) => x.address).filter((x) => x && x.toLowerCase() !== ich && !an.includes(x));
      }
      let betreff = mail.subject || "";
      if (!/^\s*(re|aw)\s*:/i.test(betreff)) betreff = "Re: " + betreff;
      const datum = mail.date ? mail.date.toLocaleString("de-DE", { dateStyle: "medium", timeStyle: "short" }) : "";
      const kopf = `Am ${datum} schrieb ${adr(mail.from)}:`;
      const origText = String(mail.text || "").slice(0, 20000);
      const body = String(a.body || "");
      const refs = [].concat(mail.references || []).concat(mail.messageId ? [mail.messageId] : []);
      const roh = await bauen({
        from: absender(), to: an, cc, subject: betreff,
        text: body + "\n\n" + kopf + "\n" + origText.split("\n").map((l) => "> " + l).join("\n") + "\n",
        html: htmlAus(body, { kopf, text: origText, html: mail.html ? String(mail.html).replace(/<\/?(html|head|body)[^>]*>/gi, "") : "" }),
        inReplyTo: mail.messageId || undefined, references: refs.length ? refs : undefined,
        attachments: anh.map((p) => ({ path: p, filename: path.basename(p) })), date: new Date(),
      });
      const r = await ablegen(c, roh);
      return { ok: true, saved_to_drafts: true, drafts_folder: r.ordner, to: an, cc, subject: betreff, note: "Antwort liegt als Entwurf im Postfach und wurde NICHT gesendet." };
    }),
  },
];

const aktiv = tools.filter((t) => ENTWUERFE_ERLAUBT || !t.write);
const server = new Server(
  { name: "huski-mail", version: VERSION },
  { capabilities: { tools: {} }, instructions: `HusKI Mail: Postfach ${EMAIL || "(noch nicht eingerichtet)"} per IMAP. Zuerst mail_list_mailboxes aufrufen. ` + (ENTWUERFE_ERLAUBT ? "Entwürfe und Antwortentwürfe anlegen ist erlaubt; Senden, Löschen, Verschieben und Markieren sind nicht möglich." : "Nur Lesezugriff.") }
);
server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: aktiv.map(({ name, title, description, inputSchema, annotations }) => ({ name, title, description, inputSchema, annotations })),
}));
server.setRequestHandler(CallToolRequestSchema, async (req) => {
  const t = aktiv.find((x) => x.name === req.params.name);
  if (!t) return { isError: true, content: [{ type: "text", text: `Unbekanntes oder nicht freigeschaltetes Werkzeug: ${req.params.name}` }] };
  try {
    const r = await t.handler(req.params.arguments || {});
    return { content: [{ type: "text", text: JSON.stringify(r, null, 1) }] };
  } catch (e) {
    return { isError: true, content: [{ type: "text", text: `Fehler: ${e.message}` }] };
  }
});
if (!process.env.HUSKI_MAIL_NO_START) {
  server.connect(new StdioServerTransport()).catch((e) => { console.error(e); process.exit(1); });
}
module.exports = { anbieter, ANBIETER };
