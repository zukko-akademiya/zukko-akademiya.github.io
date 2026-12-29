// Ota-onalarga haftalik hisobot: havola, huquqlar, hisobot matni, yuborish.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker, { lastWeek, sendTime } from '../../telegram-bot/worker.mjs';

const kv = () => { const m = new Map(); return { m, get: async (k) => (m.has(k) ? m.get(k).v : null), put: async (k, v, o = {}) => { m.set(k, { v: String(v), metadata: o.metadata }); }, delete: async (k) => { m.delete(k); }, list: async ({ prefix }) => ({ list_complete: true, keys: [...m.keys()].filter((k) => k.startsWith(prefix)).sort().map((name) => ({ name, metadata: m.get(name).metadata })) }) }; };
const { publicKey, privateKey } = await crypto.subtle.generateKey({ name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['sign', 'verify']);
const jwk = Object.assign(await crypto.subtle.exportKey('jwk', publicKey), { kid: 'k1' });
const b64u = (b) => Buffer.from(b).toString('base64url');
async function token(sub) {
  const now = Math.floor(Date.now() / 1000), h = b64u(JSON.stringify({ alg: 'RS256', kid: 'k1' })), p = b64u(JSON.stringify({ aud: 'zukko-kimyo', iss: 'https://securetoken.google.com/zukko-kimyo', sub, iat: now - 10, exp: now + 3600 }));
  return `${h}.${p}.${b64u(await crypto.subtle.sign('RSASSA-PKCS1-v1_5', privateKey, new TextEncoder().encode(h + '.' + p)))}`;
}
const val = (v) => (v instanceof Date ? { timestampValue: v.toISOString() } : Array.isArray(v) ? { arrayValue: { values: v.map(val) } } : typeof v === 'number' ? { doubleValue: v } : typeof v === 'boolean' ? { booleanValue: v } : v && typeof v === 'object' ? { mapValue: { fields: fields(v) } } : { stringValue: v });
const fields = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, val(v)]));
const ROOT = 'projects/zukko-kimyo/databases/(default)/documents/';
let db = {}, sent = [], tgFail = {}, external = 0;
globalThis.fetch = async (url, opt = {}) => {
  url = String(url); external++;
  if (url.includes('securetoken@system')) return Response.json({ keys: [jwk] });
  const body = JSON.parse(opt.body);
  if (url.includes('api.telegram.org')) { if (tgFail[body.chat_id]) return Response.json({ ok: false, error_code: tgFail[body.chat_id] }); sent.push(body); return Response.json({ ok: true }); }
  // firestore.rules'ning shu so'rovlarga tegishli qismi
  const me = JSON.parse(Buffer.from(opt.headers.authorization.split('.')[1], 'base64url')).sub, prof = db['users/' + me] || {}, isStaff = ['admin', 'teacher'].includes(prof.role);
  if (url.endsWith(':runQuery')) { if (!isStaff) return new Response('{}', { status: 403 }); const from = Date.parse(body.structuredQuery.where.fieldFilter.value.timestampValue); return Response.json(Object.entries(db).filter(([k, d]) => k.startsWith('examAssign/') && +d.end >= from).map(([k, d]) => ({ document: { name: ROOT + k, fields: fields(d) } }))); }
  assert.ok(url.endsWith(':batchGet'));
  const paths = body.documents.map((d) => d.slice(ROOT.length));
  if (paths.some((p) => p !== 'users/' + me && (!isStaff || (p.startsWith('progress/') && prof.role !== 'admin' && !(prof.subjects || []).includes('chem'))))) return new Response('{}', { status: 403 });
  return Response.json(paths.map((p) => (db[p] ? { found: { name: ROOT + p, fields: fields(db[p]) } } : { missing: ROOT + p })));
};
const mkEnv = () => ({ BOT_TOKEN: '1:x', WEBHOOK_SECRET: 'sec', ZK: kv() });
const call = async (env, path, who, body) => { external = 0; const r = await worker.fetch(new Request('https://bot.test' + path, { method: 'POST', body: JSON.stringify(Object.assign({ token: await token(who) }, body)) }), env); return Object.assign(await r.json(), { status: r.status }); };
const tgSay = (env, chat, text) => worker.fetch(new Request('https://bot.test/', { method: 'POST', headers: { 'x-telegram-bot-api-secret-token': 'sec' }, body: JSON.stringify({ message: { chat: { id: chat, type: 'private' }, text } }) }), env);
const H = 3600e3, D = 24 * H, ws = lastWeek();
const reset = () => {
  sent = []; tgFail = {};
  const day = (i) => new Date(ws + i * D + 5 * H).toISOString().slice(0, 10);
  db = {
    'users/adm': { role: 'admin' }, 'users/tch': { role: 'teacher', subjects: ['rus'] }, 'users/chem': { role: 'teacher', subjects: ['chem'] },
    'users/k1': { role: 'student', name: 'Ali <b>', cls: '5-A' }, 'users/k2': { role: 'student', name: 'Laylo', cls: '5-A' },
    'progress/k1': { data: JSON.stringify({ days: { [day(0)]: { xp: 30 }, [day(6)]: { xp: 12 }, [day(7)]: { xp: 500 } } }) },
    'examAssign/a1': { title: 'Kasrlar', start: new Date(ws + H), end: new Date(ws + 3 * D), tries: 2, uids: ['k1', 'k2'] },
    'examAssign/a2': { title: 'Rus tili 4', start: new Date(ws + D), end: new Date(ws + 4 * D), tries: 1, uids: ['k1'], hw: { g: 5 } },
    'examAssign/a3': { title: 'Ochiq vazifa', start: new Date(ws + D), end: new Date(Date.now() + 2 * D), tries: 1, uids: ['k1'] },
    'examAssign/lv': { title: 'Jonli', start: new Date(ws + D), end: new Date(ws + 2 * D), tries: 1, uids: ['k1'], live: { st: 'end' } },
    'examAssign/old': { title: 'Eski', start: new Date(ws - 5 * D), end: new Date(ws - D), tries: 1, uids: ['k1'] },
    'examAttempts/a1_k1_1': { startedAt: new Date(ws + 2 * H) }, 'examResults/a1_k1_1': { correct: 5, total: 10, pct: 50 },
    'examAttempts/a1_k1_2': { startedAt: new Date(ws + 9 * H) }, 'examResults/a1_k1_2': { correct: 9, total: 10, pct: 90 },
  };
};
const link = async (env, kid, chat) => { const { urls } = await call(env, '/parents', 'adm', { do: 'code', uids: [kid] }); await tgSay(env, chat, '/start ' + urls[kid].split('start=')[1]); return urls[kid].split('start=')[1]; };

test('lastWeek: Tashkent Monday of the last finished week; sendTime window', () => {
  const z = (s) => Date.parse(s + '+05:00');
  assert.equal(lastWeek(z('2026-12-28T00:00:00')), z('2026-12-21T00:00:00')); // dushanba
  assert.equal(lastWeek(z('2026-12-27T23:59:00')), z('2026-12-14T00:00:00')); // yakshanba
  assert.equal(sendTime(z('2026-12-28T11:00:00')), false);
  assert.equal(sendTime(z('2026-12-28T12:00:00')), true);
  assert.equal(sendTime(z('2026-12-29T22:00:00')), false);
});

test('only an admin can create links, preview or list; only for active students', async () => {
  reset(); const env = mkEnv();
  for (const who of ['tch', 'chem', 'k1', 'nobody']) for (const b of [{ do: 'list' }, { do: 'code', uids: ['k1'] }, { do: 'preview', uid: 'k1' }, { do: 'off', uid: 'k1' }]) assert.equal((await call(env, '/parents', who, b)).status, 403, who + b.do);
  assert.equal((await call(env, '/weekly', 'k1', {})).status, 403);
  assert.equal((await call(env, '/weekly', 'chem', { now: true })).status, 403);
  assert.equal((await call(env, '/parents', 'adm', { do: 'code', uids: ['../x'] })).status, 400);
  assert.deepEqual((await call(env, '/parents', 'adm', { do: 'code', uids: ['tch', 'zzz'] })).urls, {});
  assert.equal([...env.ZK.m.keys()].length, 0);
});

test('link is single-use, max 3 parents, /stop and admin both disconnect', async () => {
  reset(); const env = mkEnv(), code = await link(env, 'k1', 11);
  assert.match(sent.at(-1).text, /yoqildi/); assert.doesNotMatch(sent.at(-1).text, /Ali/);
  await tgSay(env, 99, '/start ' + code); assert.match(sent.at(-1).text, /eskirgan/);
  await link(env, 'k1', 12); await link(env, 'k1', 13); await link(env, 'k1', 14);
  assert.match(sent.at(-1).text, /3 ta ota-ona/);
  await link(env, 'k2', 11);
  assert.deepEqual((await call(env, '/parents', 'adm', { do: 'list' })).kids.map((k) => [k.uid, k.n]), [['k1', 3], ['k2', 1]]);
  await tgSay(env, 11, '/stop'); assert.match(sent.at(-1).text, /Haftalik hisobot/);
  assert.deepEqual((await call(env, '/parents', 'adm', { do: 'list' })).kids.map((k) => [k.uid, k.n]), [['k1', 2]]);
  await call(env, '/parents', 'adm', { do: 'off', uid: 'k1' });
  assert.deepEqual([...env.ZK.m.keys()].filter((k) => /^pc?:/.test(k)), []);
});

test('report: best attempt, activity of that week only, missed and open homework', async () => {
  reset(); const { text } = await call(mkEnv(), '/parents', 'adm', { do: 'preview', uid: 'k1' });
  assert.match(text, /Ali &lt;b&gt;<\/b>, 5-A/);
  assert.match(text, /1 ta, o'rtacha natija 90%\n• Kasrlar: 9\/10 \(90%\)/);
  assert.match(text, /2 kun shug'ullangan, 42 XP/);
  assert.match(text, /Bajarilmagan vazifalar: 1 ta<\/b>\n❌ Rus tili 4/);
  assert.match(text, /⏳ Ochiq vazifa/);
  assert.doesNotMatch(text, /Jonli|Eski/);
  const b = (await call(mkEnv(), '/parents', 'adm', { do: 'preview', uid: 'k2' })).text;
  assert.match(b, /topshirmagan/); assert.match(b, /mustaqil shug'ullanmagan/); assert.match(b, /❌ Kasrlar/); assert.doesNotMatch(b, /Rus tili/);
});

test('weekly: each parent gets only their own child, once; failures retried, blocked and deleted removed', async () => {
  reset(); const env = mkEnv();
  await link(env, 'k1', 11); await link(env, 'k2', 22); await link(env, 'k2', 23);
  db['users/k3'] = { role: 'student', name: 'Ketgan' }; await link(env, 'k3', 33); delete db['users/k3'];
  sent = []; tgFail = { 11: 429, 23: 403 };
  let r = await call(env, '/weekly', 'adm', { now: true });
  assert.deepEqual([r.sent, r.failed, r.next], [1, 1, null]);
  assert.deepEqual(sent.map((m) => m.chat_id), [22]); assert.match(sent[0].text, /Laylo/);
  sent = []; tgFail = {};
  r = await call(env, '/weekly', 'adm', { now: true });
  assert.deepEqual(sent.map((m) => m.chat_id), [11]); assert.match(sent[0].text, /Ali/);
  assert.equal((await call(env, '/weekly', 'adm', { now: true })).sent, 0);
  assert.deepEqual((await call(env, '/parents', 'adm', { do: 'list' })).kids.map((k) => [k.uid, k.n]), [['k1', 1], ['k2', 1]]);
});

test('weekly: paging covers everyone within the subrequest limit', async () => {
  reset(); const env = mkEnv();
  for (let i = 0; i < 20; i++) { db['users/s' + i] = { role: 'student', name: 'S' + i }; for (const c of [1, 2, 3]) await link(env, 's' + i, 1000 * c + i); }
  sent = []; let cur = '', calls = 0;
  do { const r = await call(env, '/weekly', 'adm', { now: true, cur }); assert.ok(external <= 50, 'subrequests ' + external); cur = r.next; calls++; } while (cur);
  assert.equal(calls, 3); assert.equal(new Set(sent.map((m) => m.chat_id)).size, 60); assert.equal(sent.length, 60);
});

test('weekly auto: waits for the send window; a teacher without progress access sends nothing', async (t) => {
  reset(); const env = mkEnv(); await link(env, 'k1', 11); sent = [];
  const monday = lastWeek() + 7 * D; t.mock.method(Date, 'now', () => monday + 10 * H);
  assert.equal((await call(env, '/weekly', 'chem', {})).wait, true);
  t.mock.method(Date, 'now', () => monday + 13 * H);
  assert.equal((await call(env, '/weekly', 'tch', {})).status, 403);
  assert.equal(sent.length, 0);
  assert.equal((await call(env, '/weekly', 'chem', {})).sent, 1);
});
