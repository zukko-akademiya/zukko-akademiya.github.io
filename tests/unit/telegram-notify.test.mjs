import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker, { verifyIdToken, assignMessage, cron, fmtT } from '../../telegram-bot/worker.mjs';

// ── soxta muhit: KV, Google kalitlari, Firestore, Telegram ──
const kv = () => { const m = new Map(); return { m, get: async (k) => (m.has(k) ? m.get(k) : null), put: async (k, v) => { m.set(k, String(v)); }, delete: async (k) => { m.delete(k); }, list: async ({ prefix }) => ({ keys: [...m.keys()].filter((k) => k.startsWith(prefix)).map((name) => ({ name })) }) }; };
const { publicKey, privateKey } = await crypto.subtle.generateKey({ name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['sign', 'verify']);
const jwk = Object.assign(await crypto.subtle.exportKey('jwk', publicKey), { kid: 'k1', alg: 'RS256', use: 'sig' });
const b64u = (b) => Buffer.from(b).toString('base64url');
async function token(sub, over = {}) {
  const now = Math.floor(Date.now() / 1000);
  const h = b64u(JSON.stringify({ alg: 'RS256', kid: 'k1' })), p = b64u(JSON.stringify(Object.assign({ aud: 'zukko-kimyo', iss: 'https://securetoken.google.com/zukko-kimyo', sub, iat: now - 10, exp: now + 3600 }, over)));
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', privateKey, new TextEncoder().encode(h + '.' + p));
  return `${h}.${p}.${b64u(sig)}`;
}
const fsDoc = (o) => ({ fields: Object.fromEntries(Object.entries(o).map(([k, v]) => [k, Array.isArray(v) ? { arrayValue: { values: v.map((s) => ({ stringValue: s })) } } : typeof v === 'number' ? { timestampValue: new Date(v).toISOString() } : typeof v === 'object' ? { mapValue: { fields: {} } } : { stringValue: v }])) });
let docs = {}, sent = [], blocked = new Set();
globalThis.fetch = async (url, opt = {}) => {
  url = String(url);
  if (url.includes('securetoken@system')) return Response.json({ keys: [jwk] });
  if (url.includes('firestore.googleapis.com')) { const id = decodeURIComponent(url.split('/examAssign/')[1].split('?')[0]); return docs[id] ? Response.json(fsDoc(docs[id])) : new Response('{}', { status: 404 }); }
  if (url.includes('api.telegram.org')) { const b = JSON.parse(opt.body); const method = url.split('/').pop(); if (method === 'sendMessage' && blocked.has(b.chat_id)) return Response.json({ ok: false, error_code: 403 }); sent.push({ method, b }); return Response.json({ ok: true, result: {} }); }
  throw new Error('unexpected ' + url);
};
const mkEnv = () => ({ BOT_TOKEN: '1:x', WEBHOOK_SECRET: 'sec', ZK: kv() });
const call = (env, path, body) => worker.fetch(new Request('https://bot.test' + path, { method: 'POST', headers: { origin: 'https://zukko-akademiya.github.io', 'content-type': 'application/json' }, body: JSON.stringify(body) }), env);
const tgUpdate = (env, chatId, text) => worker.fetch(new Request('https://bot.test/', { method: 'POST', headers: { 'x-telegram-bot-api-secret-token': 'sec' }, body: JSON.stringify({ message: { chat: { id: chatId, type: 'private' }, from: { first_name: 'A' }, text } }) }), env);

test('verifyIdToken: accepts valid, rejects wrong aud / expired / tampered', async () => {
  assert.equal(await verifyIdToken(await token('u1')), 'u1');
  assert.equal(await verifyIdToken(await token('u1', { aud: 'other' })), null);
  assert.equal(await verifyIdToken(await token('u1', { exp: 1 })), null);
  const t = await token('u1'); assert.equal(await verifyIdToken(t.slice(0, -3) + 'AAA'), null);
  assert.equal(await verifyIdToken('garbage'), null);
});

test('link: site gets one-time code, /start CODE links chat, /stop unlinks', async () => {
  const env = mkEnv(); sent = [];
  const r = await call(env, '/link', { token: await token('stu1') });
  assert.equal(r.status, 200);
  assert.equal(r.headers.get('access-control-allow-origin'), 'https://zukko-akademiya.github.io');
  const { url } = await r.json();
  const code = url.split('start=')[1];
  assert.match(url, /^https:\/\/t\.me\/ZukkoAkademiyasi_bot\?start=/);
  await tgUpdate(env, 555, '/start ' + code);
  assert.equal(await env.ZK.get('u:stu1'), '555');
  assert.equal(await env.ZK.get('code:' + code), null, 'code is single-use');
  assert.match(sent.at(-1).b.text, /ulandi/);
  await tgUpdate(env, 777, '/start ' + code); // reused code
  assert.match(sent.at(-1).b.text, /eskirgan/);
  await tgUpdate(env, 555, '/stop');
  assert.equal(await env.ZK.get('u:stu1'), null);
});

test('link rejects bad token', async () => {
  const r = await call(mkEnv(), '/link', { token: 'x.y.z' });
  assert.equal(r.status, 401);
});

test('notify: only owner, sends to linked students once, stores reminder', async () => {
  const env = mkEnv(); sent = [];
  await env.ZK.put('u:s1', '101'); await env.ZK.put('u:s2', '102');
  const end = Date.now() + 3 * 86400e3;
  docs = { hw1: { owner: 'tch', title: 'Kasrlar', topic: '5-mavzu', start: Date.now(), end, uids: ['s1', 's2', 's3'], hw: {} } };
  let r = await call(env, '/notify', { token: await token('intruder'), aid: 'hw1' });
  assert.equal(r.status, 403);
  r = await call(env, '/notify', { token: await token('tch'), aid: 'hw1' });
  const j = await r.json();
  assert.equal(j.sent, 2);
  const msgs = sent.filter((x) => x.method === 'sendMessage');
  assert.deepEqual(msgs.map((x) => x.b.chat_id).sort(), [101, 102]);
  assert.match(msgs[0].b.text, /Yangi uy vazifasi/);
  assert.equal(msgs[0].b.reply_markup.inline_keyboard[0][0].web_app.url, 'https://zukko-akademiya.github.io/#exams');
  assert.ok(await env.ZK.get('r:hw1'), 'reminder stored');
  sent = [];
  r = await call(env, '/notify', { token: await token('tch'), aid: 'hw1' });
  assert.equal((await r.json()).dup, true);
  assert.equal(sent.length, 0);
});

test('notify: live test message links to the live page; weekly docs skipped', async () => {
  const env = mkEnv(); sent = [];
  await env.ZK.put('u:s1', '101');
  docs = { lv1: { owner: 'tch', title: 'Viktorina', start: Date.now(), end: Date.now() + 3600e3, uids: ['s1'], live: {} }, wk1: { owner: 'tch', title: 'Haftalik reyting', start: Date.now(), end: Date.now() + 3600e3, uids: ['s1'], wk: {} } };
  await call(env, '/notify', { token: await token('tch'), aid: 'lv1' });
  assert.match(sent[0].b.text, /Jonli test/);
  assert.equal(sent[0].b.reply_markup.inline_keyboard[0][0].web_app.url, 'https://zukko-akademiya.github.io/#live/lv1');
  sent = [];
  const r = await call(env, '/notify', { token: await token('tch'), aid: 'wk1' });
  assert.equal((await r.json()).skipped, true);
  assert.equal(sent.length, 0);
});

test('large class: first 40 sent now, rest queued and sent by cron; blocked users unlinked', async () => {
  const env = mkEnv(); sent = []; blocked = new Set([1003]);
  const uids = Array.from({ length: 70 }, (_, i) => 'x' + i);
  for (let i = 0; i < 70; i++) await env.ZK.put('u:x' + i, String(1000 + i));
  docs = { big: { owner: 'tch', title: 'Katta test', start: Date.now(), end: Date.now() + 3600e3, uids } };
  const j = await (await call(env, '/notify', { token: await token('tch'), aid: 'big' })).json();
  assert.equal(j.sent, 40); assert.equal(j.queued, 30);
  assert.equal(await env.ZK.get('u:x3'), null, 'blocked user removed');
  await cron(env);
  assert.equal(sent.filter((x) => x.method === 'sendMessage').length, 69);
  assert.equal(await env.ZK.get('q:big'), null);
  blocked = new Set();
});

test('cron: reminder fires when < 24h left', async () => {
  const env = mkEnv(); sent = [];
  await env.ZK.put('u:s1', '101');
  await env.ZK.put('r:hw9', JSON.stringify({ title: 'Kasrlar', end: Date.now() + 20 * 3600e3, hw: 1, uids: ['s1'] }));
  await env.ZK.put('r:hw8', JSON.stringify({ title: 'Keyin', end: Date.now() + 48 * 3600e3, hw: 1, uids: ['s1'] }));
  await cron(env); await cron(env);
  const msgs = sent.filter((x) => x.method === 'sendMessage');
  assert.equal(msgs.length, 1);
  assert.match(msgs[0].b.text, /Eslatma/);
  assert.ok(await env.ZK.get('r:hw8'));
});

test('message format: Tashkent time', () => {
  assert.equal(fmtT(Date.UTC(2026, 11, 12, 13, 0)), '12.12 18:00');
  const m = assignMessage({ title: '<b>x</b>', start: Date.now() + 86400e3, end: Date.now() + 2 * 86400e3 }, 'a1');
  assert.match(m.text, /Yangi test/); assert.match(m.text, /Boshlanadi/); assert.match(m.text, /&lt;b&gt;/);
});
