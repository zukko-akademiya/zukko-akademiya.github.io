// Zukko Akademiyasi — Telegram bot: menyu, Mini App (1-bosqich) va bildirishnomalar (2-bosqich).
// Cloudflare Workers'da ishlaydi. Token bu faylda YO'Q: u Cloudflare'da
// maxfiy o'zgaruvchi sifatida saqlanadi (BOT_TOKEN, WEBHOOK_SECRET).
// O'rnatish: telegram-bot/README.md

const SITE = 'https://zukko-akademiya.github.io/';
const PROJECT = 'zukko-kimyo'; // Firebase loyihasi (firebase-config.js)
const BOT = 'ZukkoAkademiyasi_bot';
const ORIGINS = ['https://zukko-akademiya.github.io'];
const SEND_MAX = 40; // bepul rejada bitta chaqiruvda ~50 tashqi so'rov; qolgani navbatga (cron)

// Shaxsiy chatda tugmalar saytni Telegram ichida ilova (Mini App) sifatida ochadi;
// guruhlarda web_app tugmalari ishlamaydi, u yerda oddiy havola.
const btn = (text, hash, app) => (app ? { text, web_app: { url: SITE + hash } } : { text, url: SITE + hash });
const links = (app) => [
  [btn('🌐 Saytni ochish', '', app)],
  [btn('📚 Fanlar va darsliklar', '#fanlar', app), btn('🧪 Laboratoriya', '#lab', app)],
  [btn('📝 Testlar va uy vazifalari', '#exams', app)],
  [btn('🎮 Jonli test', '#exams', app), btn('🏆 Haftalik reyting', '#exams', app)],
  [btn('👤 Mening sahifam', '#me', app), btn('⚛️ Davriy jadval', '#ptable', app)],
];

const COMMANDS = [
  { command: 'start', description: 'Bosh menyu' },
  { command: 'menu', description: 'Sayt bo\'limlari' },
  { command: 'fanlar', description: 'Fanlar va darsliklar' },
  { command: 'testlar', description: 'Testlar va uy vazifalari' },
  { command: 'jonli', description: 'Jonli testga qo\'shilish' },
  { command: 'yordam', description: 'Bot haqida' },
  { command: 'stop', description: 'Xabarlarni o\'chirish' },
];

const one = (text, hash, app) => ({ inline_keyboard: [[btn(text, hash, app)], [{ text: '📋 Bosh menyu', callback_data: 'menu' }]] });

function reply(cmd, name, app) {
  switch (cmd) {
    case 'start':
      return { text: `Assalomu alaykum${name ? ', ' + name : ''}! 👋\n\n<b>Zukko Akademiyasi</b> botiga xush kelibsiz. Quyidagi tugmalar orqali saytning kerakli bo'limini oching.`, kb: { inline_keyboard: links(app) } };
    case 'menu':
      return { text: '📋 <b>Sayt bo\'limlari</b>', kb: { inline_keyboard: links(app) } };
    case 'fanlar':
      return { text: '📚 Fanlar, mavzular va darsliklar shu yerda:', kb: one('📚 Fanlarni ochish', '#fanlar', app) };
    case 'testlar':
      return { text: '📝 O\'qituvchi yuborgan testlar va uy vazifalari «Mening testlarim» bo\'limida. Avval saytga o\'z login-parolingiz bilan kiring.', kb: one('📝 Testlarim', '#exams', app) };
    case 'jonli':
      return { text: '🎮 Jonli test boshlanganda saytda «Jonli test: Qo\'shilish» tugmasi chiqadi. Saytga kiring va o\'qituvchi belgisini kuting.', kb: one('🎮 Saytga kirish', '#exams', app) };
    case 'yordam':
      return { text: 'ℹ️ Bu bot Zukko Akademiyasi saytining bo\'limlarini tez ochadi va yangi uy vazifasi, test va jonli test haqida xabar beradi.\n\nXabar olish uchun saytda «Mening sahifam» → «Telegram\'ni ulash» tugmasini bosing.\n\nBuyruqlar:\n/menu — sayt bo\'limlari\n/fanlar — fanlar va darsliklar\n/testlar — testlar va uy vazifalari\n/jonli — jonli test\n/stop — xabarlarni o\'chirish', kb: { inline_keyboard: [[{ text: '📋 Bosh menyu', callback_data: 'menu' }]] } };
    default:
      return { text: 'Kerakli bo\'limni tanlang 👇', kb: { inline_keyboard: links(app) } };
  }
}

// "/start@ZukkoBot arg" -> "start"
export function parseCommand(text) {
  const m = /^\/([a-z_]+)(?:@\w+)?/i.exec((text || '').trim());
  return m ? m[1].toLowerCase() : null;
}

const esc = (s) => String(s || '').replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);

async function tg(env, method, body) {
  const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body),
  });
  return r.json();
}

export async function handleUpdate(update, env) {
  const msg = update.message;
  if (msg && msg.chat) {
    // Guruhlarda faqat buyruqlarga javob beramiz; shaxsiy chatda har qanday matnga menyu.
    const cmd = parseCommand(msg.text);
    if (!cmd && msg.chat.type !== 'private') return null;
    if (msg.chat.type === 'private' && env.ZK) {
      const arg = ((msg.text || '').trim().split(/\s+/)[1] || '');
      if (cmd === 'start' && /^[A-Za-z0-9]{6,32}$/.test(arg)) return linkChat(env, arg, msg.chat.id);
      if (cmd === 'stop') return unlinkChat(env, msg.chat.id);
    }
    const r = reply(cmd, esc(msg.from && msg.from.first_name), msg.chat.type === 'private');
    return tg(env, 'sendMessage', { chat_id: msg.chat.id, text: r.text, parse_mode: 'HTML', reply_markup: r.kb, disable_web_page_preview: true });
  }
  const cq = update.callback_query;
  if (cq) {
    await tg(env, 'answerCallbackQuery', { callback_query_id: cq.id });
    if (cq.message) {
      const r = reply(cq.data === 'menu' ? 'menu' : null, '', cq.message.chat.type === 'private');
      return tg(env, 'sendMessage', { chat_id: cq.message.chat.id, text: r.text, parse_mode: 'HTML', reply_markup: r.kb });
    }
  }
  return null;
}


// ───────────── 2-bosqich: o'quvchini ulash va bildirishnomalar ─────────────
// KV (env.ZK): code:<kod> → uid (10 daqiqa) · u:<uid> → chat · c:<chat> → uid ·
// n:<aid> → takror yubormaslik · q:<id> → yuborilmagan xabarlar navbati · r:<aid> → muddat eslatmasi.

const b64u = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)), (c) => c.charCodeAt(0));
let JWKS = null, JWKS_AT = 0;
async function googleKeys() {
  if (JWKS && Date.now() - JWKS_AT < 3600e3) return JWKS;
  const r = await fetch('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com');
  JWKS = (await r.json()).keys || []; JWKS_AT = Date.now();
  return JWKS;
}

// Firebase ID token (saytga kirgan foydalanuvchi) — Google kalitlari bilan tekshiriladi. uid qaytaradi yoki null.
export async function verifyIdToken(token) {
  try {
    const [h, p, sig] = String(token || '').split('.');
    if (!sig) return null;
    const head = JSON.parse(new TextDecoder().decode(b64u(h)));
    const pay = JSON.parse(new TextDecoder().decode(b64u(p)));
    const now = Date.now() / 1000;
    if (head.alg !== 'RS256' || pay.aud !== PROJECT || pay.iss !== 'https://securetoken.google.com/' + PROJECT) return null;
    if (!(pay.exp > now) || pay.iat > now + 300 || !pay.sub) return null;
    const jwk = (await googleKeys()).find((k) => k.kid === head.kid);
    if (!jwk) return null;
    const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64u(sig), new TextEncoder().encode(h + '.' + p));
    return ok ? pay.sub : null;
  } catch (e) { return null; }
}

// Firestore REST'dan o'qish — foydalanuvchining o'z tokeni bilan, ya'ni sayt qoidalari (firestore.rules) amal qiladi.
const fsVal = (v) => {
  if (!v) return null;
  if ('stringValue' in v) return v.stringValue;
  if ('integerValue' in v) return +v.integerValue;
  if ('doubleValue' in v) return v.doubleValue;
  if ('booleanValue' in v) return v.booleanValue;
  if ('timestampValue' in v) return Date.parse(v.timestampValue);
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(fsVal);
  if ('mapValue' in v) return Object.fromEntries(Object.entries(v.mapValue.fields || {}).map(([k, x]) => [k, fsVal(x)]));
  return null;
};
async function readAssign(aid, token) {
  const mask = ['owner', 'title', 'topic', 'start', 'end', 'uids', 'hw', 'live', 'wk'].map((f) => 'mask.fieldPaths=' + f).join('&');
  const r = await fetch(`https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents/examAssign/${encodeURIComponent(aid)}?${mask}`, { headers: { authorization: 'Bearer ' + token } });
  if (!r.ok) return null;
  const d = await r.json();
  return fsVal({ mapValue: { fields: d.fields || {} } });
}

// Toshkent vaqti (UTC+5): 12.12 18:00
export const fmtT = (ms) => { const d = new Date(ms + 5 * 3600e3).toISOString(); return `${d.slice(8, 10)}.${d.slice(5, 7)} ${d.slice(11, 16)}`; };

export function assignMessage(a, aid, kind = 'new') {
  const title = esc(a.title || 'Topshiriq'), topic = a.topic && a.topic !== a.title ? `\n📖 ${esc(a.topic)}` : '';
  if (a.live) return { text: `🎮 <b>Jonli test boshlandi!</b>\n${title}\n\nHozir qo'shiling — savollar birin-ketin chiqadi.`, url: SITE + '#live/' + aid, btn: '🎮 Qo\'shilish' };
  const hw = !!a.hw;
  if (kind === 'rem') return { text: `⏰ <b>Eslatma:</b> ${hw ? 'uy vazifasi' : 'test'} muddati tugashiga 1 kundan kam qoldi.\n${title}\n⏳ Muddat: ${fmtT(a.end)}\n\nHali topshirmagan bo'lsangiz, ulguring!`, url: SITE + '#exams', btn: '📝 Ochish' };
  const when = !hw && a.start > Date.now() + 60e3 ? `\n🕒 Boshlanadi: ${fmtT(a.start)}` : '';
  return { text: `${hw ? '🏠 <b>Yangi uy vazifasi</b>' : '📝 <b>Yangi test</b>'}\n${title}${topic}${when}\n⏳ Muddat: ${fmtT(a.end)}`, url: SITE + '#exams', btn: hw ? '🏠 Vazifani ochish' : '📝 Testni ochish' };
}

async function sendTo(env, uids, m) {
  let sent = 0;
  const rest = [];
  for (const uid of uids) {
    if (sent >= SEND_MAX) { rest.push(uid); continue; }
    const chat = await env.ZK.get('u:' + uid);
    if (!chat) continue;
    sent++;
    const r = await tg(env, 'sendMessage', { chat_id: +chat, text: m.text, parse_mode: 'HTML', reply_markup: { inline_keyboard: [[{ text: m.btn, web_app: { url: m.url } }]] } });
    if (r && r.error_code === 403) { await env.ZK.delete('u:' + uid); await env.ZK.delete('c:' + chat); } // botni bloklagan
  }
  return { sent, rest };
}
async function deliver(env, id, uids, m) {
  const { sent, rest } = await sendTo(env, uids, m);
  if (rest.length) await env.ZK.put('q:' + id, JSON.stringify({ m, uids: rest }), { expirationTtl: 3 * 86400 });
  return { sent, queued: rest.length };
}

async function linkChat(env, code, chatId) {
  const uid = await env.ZK.get('code:' + code);
  if (!uid) return tg(env, 'sendMessage', { chat_id: chatId, text: '⚠️ Havola eskirgan. Saytda «Mening sahifam» → «Telegram\'ni ulash» tugmasini qayta bosing.' });
  await env.ZK.delete('code:' + code);
  const old = await env.ZK.get('u:' + uid);
  if (old && old !== String(chatId)) await env.ZK.delete('c:' + old);
  await env.ZK.put('u:' + uid, String(chatId));
  await env.ZK.put('c:' + chatId, uid);
  return tg(env, 'sendMessage', { chat_id: chatId, text: '✅ <b>Telegram ulandi!</b>\nEndi yangi uy vazifasi, test va jonli test haqida shu yerga xabar keladi.\n\nO\'chirish uchun: /stop', parse_mode: 'HTML', reply_markup: { inline_keyboard: links(true) } });
}
async function unlinkChat(env, chatId) {
  const uid = await env.ZK.get('c:' + chatId);
  if (uid) { await env.ZK.delete('u:' + uid); await env.ZK.delete('c:' + chatId); }
  return tg(env, 'sendMessage', { chat_id: chatId, text: uid ? '🔕 Xabarlar o\'chirildi. Qayta yoqish uchun saytda «Telegram\'ni ulash» tugmasini bosing.' : 'Bu chat hech qaysi hisobga ulanmagan.' });
}

function cors(request) {
  const o = request.headers.get('origin') || '';
  return { 'access-control-allow-origin': ORIGINS.includes(o) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o) ? o : ORIGINS[0], 'access-control-allow-methods': 'POST, OPTIONS', 'access-control-allow-headers': 'content-type', vary: 'origin' };
}

export async function api(request, env, path) {
  const H = cors(request);
  const out = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: Object.assign({ 'content-type': 'application/json; charset=utf-8' }, H) });
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: H });
  if (!env.ZK) return out({ ok: false, error: 'kv' }, 503);
  let body = {};
  try { body = await request.json(); } catch (e) { return out({ ok: false, error: 'json' }, 400); }
  const uid = await verifyIdToken(body.token);
  if (!uid) return out({ ok: false, error: 'auth' }, 401);

  if (path === '/link') { // saytdagi «Telegram'ni ulash» → bir martalik kod → t.me/<bot>?start=<kod>
    const code = [...crypto.getRandomValues(new Uint8Array(12))].map((b) => 'abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b % 56]).join('');
    await env.ZK.put('code:' + code, uid, { expirationTtl: 600 });
    return out({ ok: true, url: `https://t.me/${BOT}?start=${code}`, linked: !!(await env.ZK.get('u:' + uid)) });
  }
  if (path === '/status') return out({ ok: true, linked: !!(await env.ZK.get('u:' + uid)) });
  if (path === '/notify') { // o'qituvchi topshiriq yuborgach: hujjat Firestore'dan o'qiladi, egasi tekshiriladi
    const aid = String(body.aid || '');
    if (!/^[A-Za-z0-9_-]{2,64}$/.test(aid)) return out({ ok: false, error: 'aid' }, 400);
    if (await env.ZK.get('n:' + aid)) return out({ ok: true, dup: true });
    const a = await readAssign(aid, body.token);
    if (!a || a.owner !== uid) return out({ ok: false, error: 'forbidden' }, 403);
    if (a.wk || !Array.isArray(a.uids) || !a.end || a.end < Date.now()) return out({ ok: true, skipped: true });
    await env.ZK.put('n:' + aid, '1', { expirationTtl: 30 * 86400 });
    if (!a.live && a.end - Date.now() > 26 * 3600e3) await env.ZK.put('r:' + aid, JSON.stringify({ title: a.title, topic: a.topic, end: a.end, hw: a.hw ? 1 : 0, uids: a.uids }), { expirationTtl: Math.ceil((a.end - Date.now()) / 1000) + 3600 });
    return out(Object.assign({ ok: true }, await deliver(env, aid, a.uids, assignMessage(a, aid))));
  }
  return out({ ok: false, error: 'path' }, 404);
}

// Har 15 daqiqada (Cron): navbatdagi xabarlar va muddat eslatmalari
export async function cron(env) {
  if (!env.ZK) return;
  let budget = SEND_MAX;
  for (const k of (await env.ZK.list({ prefix: 'q:' })).keys) {
    if (budget <= 0) return;
    const q = JSON.parse((await env.ZK.get(k.name)) || 'null');
    if (!q) continue;
    const { sent, rest } = await sendTo(env, q.uids, q.m);
    budget -= sent || 1;
    if (rest.length) await env.ZK.put(k.name, JSON.stringify({ m: q.m, uids: rest }), { expirationTtl: 3 * 86400 }); else await env.ZK.delete(k.name);
  }
  const now = Date.now();
  for (const k of (await env.ZK.list({ prefix: 'r:' })).keys) {
    const r = JSON.parse((await env.ZK.get(k.name)) || 'null');
    if (!r || r.end <= now) { await env.ZK.delete(k.name); continue; }
    if (r.end - now > 24 * 3600e3) continue;
    await env.ZK.delete(k.name);
    const aid = k.name.slice(2);
    await env.ZK.put('q:rem-' + aid, JSON.stringify({ m: assignMessage({ title: r.title, topic: r.topic, end: r.end, hw: r.hw }, aid, 'rem'), uids: r.uids }), { expirationTtl: 86400 });
  }
}

const json = (o, status = 200) => new Response(JSON.stringify(o, null, 2), { status, headers: { 'content-type': 'application/json; charset=utf-8' } });

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!env.BOT_TOKEN || !env.WEBHOOK_SECRET) return json({ ok: false, error: 'BOT_TOKEN va WEBHOOK_SECRET sozlanmagan (README.md ga qarang)' }, 500);

    // Bir martalik sozlash: https://<worker>.workers.dev/setup?key=<WEBHOOK_SECRET>
    if (request.method === 'GET' && url.pathname === '/setup') {
      if (url.searchParams.get('key') !== env.WEBHOOK_SECRET) return json({ ok: false, error: 'Kalit noto\'g\'ri' }, 403);
      const hook = await tg(env, 'setWebhook', { url: url.origin + '/', secret_token: env.WEBHOOK_SECRET, allowed_updates: ['message', 'callback_query'], drop_pending_updates: true });
      const cmds = await tg(env, 'setMyCommands', { commands: COMMANDS });
      const menu = await tg(env, 'setChatMenuButton', { menu_button: { type: 'web_app', text: 'Zukko', web_app: { url: SITE } } });
      const me = await tg(env, 'getMe', {});
      return json({ webhook: hook, commands: cmds, menu, bot: me.ok ? '@' + me.result.username : me });
    }

    if (['/link', '/notify', '/status'].includes(url.pathname)) return api(request, env, url.pathname);

    if (request.method === 'POST' && url.pathname === '/') {
      if (request.headers.get('x-telegram-bot-api-secret-token') !== env.WEBHOOK_SECRET) return new Response('forbidden', { status: 403 });
      let update;
      try { update = await request.json(); } catch { return new Response('bad request', { status: 400 }); }
      try { await handleUpdate(update, env); } catch (e) { console.log('update error', e && e.message); }
      return new Response('ok'); // Telegram qayta yubormasligi uchun doim 200
    }

    return new Response('Zukko Akademiyasi bot ishlayapti ✅', { headers: { 'content-type': 'text/plain; charset=utf-8' } });
  },
  async scheduled(event, env, ctx) { ctx.waitUntil(cron(env)); },
};
