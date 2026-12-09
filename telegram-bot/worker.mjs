// Zukko Akademiyasi — Telegram bot (1-bosqich: menyu, havolalar va Mini App).
// Cloudflare Workers'da ishlaydi. Token bu faylda YO'Q: u Cloudflare'da
// maxfiy o'zgaruvchi sifatida saqlanadi (BOT_TOKEN, WEBHOOK_SECRET).
// O'rnatish: telegram-bot/README.md

const SITE = 'https://zukko-akademiya.github.io/';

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
      return { text: 'ℹ️ Bu bot Zukko Akademiyasi saytining bo\'limlarini tez ochish uchun.\n\nBuyruqlar:\n/menu — sayt bo\'limlari\n/fanlar — fanlar va darsliklar\n/testlar — testlar va uy vazifalari\n/jonli — jonli test\n\nTez orada: yangi uy vazifasi va test haqida xabarlar, haftalik reyting.', kb: { inline_keyboard: [[{ text: '📋 Bosh menyu', callback_data: 'menu' }]] } };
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

    if (request.method === 'POST' && url.pathname === '/') {
      if (request.headers.get('x-telegram-bot-api-secret-token') !== env.WEBHOOK_SECRET) return new Response('forbidden', { status: 403 });
      let update;
      try { update = await request.json(); } catch { return new Response('bad request', { status: 400 }); }
      try { await handleUpdate(update, env); } catch (e) { console.log('update error', e && e.message); }
      return new Response('ok'); // Telegram qayta yubormasligi uchun doim 200
    }

    return new Response('Zukko Akademiyasi bot ishlayapti ✅', { headers: { 'content-type': 'text/plain; charset=utf-8' } });
  },
};
