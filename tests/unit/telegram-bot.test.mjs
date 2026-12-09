import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker, { parseCommand } from '../../telegram-bot/worker.mjs';

const env = { BOT_TOKEN: '123:abc', WEBHOOK_SECRET: 's3cret' };
let calls = [];
globalThis.fetch = async (url, opt) => { calls.push({ method: url.split('/').pop(), body: JSON.parse(opt.body) }); return new Response(JSON.stringify({ ok: true, result: { username: 'ZukkoBot' } })); };
const post = (update, secret = 's3cret') => worker.fetch(new Request('https://bot.example.workers.dev/', { method: 'POST', headers: { 'x-telegram-bot-api-secret-token': secret }, body: JSON.stringify(update) }), env);

test('parseCommand', () => {
  assert.equal(parseCommand('/start'), 'start');
  assert.equal(parseCommand('/Menu@ZukkoBot x'), 'menu');
  assert.equal(parseCommand('salom'), null);
  assert.equal(parseCommand(undefined), null);
});

test('rejects wrong webhook secret', async () => {
  calls = [];
  const r = await post({ message: { chat: { id: 1, type: 'private' }, text: '/start' } }, 'bad');
  assert.equal(r.status, 403);
  assert.equal(calls.length, 0);
});

test('/start sends menu with site links and escapes name', async () => {
  calls = [];
  const r = await post({ message: { chat: { id: 7, type: 'private' }, from: { first_name: '<Ali>' }, text: '/start' } });
  assert.equal(r.status, 200);
  assert.equal(calls[0].method, 'sendMessage');
  assert.equal(calls[0].body.chat_id, 7);
  assert.match(calls[0].body.text, /&lt;Ali&gt;/);
  const urls = calls[0].body.reply_markup.inline_keyboard.flat().map((b) => b.web_app && b.web_app.url);
  assert.ok(urls.includes('https://zukko-akademiya.github.io/#exams'), 'private chat opens Mini App');
});

test('groups: ignores plain text, answers commands', async () => {
  calls = [];
  await post({ message: { chat: { id: -5, type: 'group' }, text: 'salom' } });
  assert.equal(calls.length, 0);
  await post({ message: { chat: { id: -5, type: 'group' }, text: '/testlar@ZukkoBot' } });
  assert.equal(calls.length, 1);
  const b = calls[0].body.reply_markup.inline_keyboard[0][0];
  assert.ok(b.url && !b.web_app, 'groups get plain links');
});

test('callback menu button', async () => {
  calls = [];
  await post({ callback_query: { id: 'q1', data: 'menu', message: { chat: { id: 9 } } } });
  assert.deepEqual(calls.map((c) => c.method), ['answerCallbackQuery', 'sendMessage']);
});

test('setup requires key and registers webhook with secret', async () => {
  calls = [];
  let r = await worker.fetch(new Request('https://bot.example.workers.dev/setup?key=no'), env);
  assert.equal(r.status, 403);
  r = await worker.fetch(new Request('https://bot.example.workers.dev/setup?key=s3cret'), env);
  assert.equal(r.status, 200);
  const hook = calls.find((c) => c.method === 'setWebhook');
  assert.equal(hook.body.url, 'https://bot.example.workers.dev/');
  assert.equal(hook.body.secret_token, 's3cret');
  assert.ok(calls.some((c) => c.method === 'setMyCommands'));
  const menu = calls.find((c) => c.method === 'setChatMenuButton');
  assert.equal(menu.body.menu_button.web_app.url, 'https://zukko-akademiya.github.io/');
});

test('missing secrets -> 500', async () => {
  const r = await worker.fetch(new Request('https://x.workers.dev/'), {});
  assert.equal(r.status, 500);
});
