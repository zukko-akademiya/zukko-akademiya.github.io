# Zukko Akademiyasi — Telegram bot

**1-bosqich (hozir):** bot /start bosilganda sayt bo'limlarini tugmalar bilan ko'rsatadi
(fanlar, testlar va uy vazifalari, jonli test, reyting, mening sahifam).
Shaxsiy chatda tugmalar va pastdagi **Zukko** menyu tugmasi saytni Telegram ichida
ilova (Mini App) sifatida ochadi. Guruhlarda oddiy havola bo'ladi.

**2-bosqich (bildirishnomalar):** o'quvchi saytda «Mening sahifam» → **Telegram'ni ulash** tugmasini
bosadi, bot ochiladi va bir martalik kod bilan hisobga bog'lanadi. Keyin bot yozadi:
- o'qituvchi uy vazifasi, test yoki jonli test yuborganda (sayt `tg.js` → `POST /notify`);
- muddat tugashiga 24 soatdan kam qolganda (Cron, har 15 daqiqada).

Bot topshiriqni Firestore'dan **o'qituvchining o'z tokeni bilan** o'qiydi va egasini tekshiradi,
shuning uchun begona odam soxta xabar yubora olmaydi. Firestore qoidalari o'zgarmagan.
/stop — xabarlarni o'chirish.

**3-bosqich (ota-onalarga haftalik hisobot):** administrator paneli → «Ota-onalarga haftalik hisobot» bo'limida
o'quvchi uchun bir martalik havola yaratiladi (7 kun, bir kishiga, bitta bolaga 3 kishigacha). Ota-ona uni ochgach, har hafta
bolaning natijasi, faolligi va bajarilmagan vazifalari keladi. Hisobot dushanba 12:00 dan (9:00–21:00 orasida)
administrator yoki kimyo o'qituvchisi saytni ochganda yuboriladi: bot ma'lumotni **o'sha xodimning tokeni bilan** o'qiydi,
Cloudflare'da bazaga doimiy kalit saqlanmaydi. /stop — hisobotni o'chirish. Yangi sozlama kerak emas, faqat yangi kodni joylash.

**Keyingi bosqich:** haftalik reyting e'loni.

Bot bepul **Cloudflare Workers**'da ishlaydi (kuniga 100 000 so'rovgacha bepul).
Sayt GitHub Pages'da qoladi, unga hech narsa o'zgarmaydi.

> ⚠️ Bot tokenini hech qachon GitHub'ga, chatga yoki kodga yozmang. U faqat Cloudflare'dagi
> **Secret** o'zgaruvchisida turadi.

## O'rnatish (taxminan 10 daqiqa, kompyuterdan)

### 1. Bot ochish
1. Telegram'da **@BotFather** ni oching → `/newbot`.
2. Bot nomi: masalan `Zukko Akademiyasi`. Username: masalan `ZukkoAkademiyaBot` (oxiri `bot` bilan tugashi shart).
3. BotFather bergan tokenni (`123456:ABC...`) vaqtincha xavfsiz joyga nusxalang.

### 2. Cloudflare Worker yaratish
1. https://dash.cloudflare.com da bepul ro'yxatdan o'ting.
2. Chap menyu: **Workers & Pages** → **Create** → **Start with Hello World** → nomi `zukko-bot` → **Deploy**.
3. **Edit code** ni bosing, ichidagi hamma kodni o'chirib, shu papkadagi
   [`worker.mjs`](worker.mjs) faylining to'liq matnini qo'ying → **Deploy**.

### 3. Maxfiy o'zgaruvchilar
Worker sahifasida **Settings → Variables and Secrets → Add**:

| Nomi | Turi | Qiymati |
|---|---|---|
| `BOT_TOKEN` | **Secret** | BotFather bergan token |
| `WEBHOOK_SECRET` | **Secret** | O'zingiz o'ylagan uzun so'z, faqat harf va raqam (masalan `zukko2026Maxfiy7kalit`) |

**Deploy/Save** ni bosing.

### 4. Botni ulash (bir marta)
Brauzerda oching (o'z worker manzilingiz va kalitingiz bilan):

```
https://zukko-bot.<sizning-nomingiz>.workers.dev/setup?key=<WEBHOOK_SECRET>
```

Javobda `"webhook": { "ok": true ... }` va bot username ko'rinsa — tayyor.
Telegram'da botga `/start` yozib tekshiring.

### 5. Bildirishnomalar uchun (2-bosqich)
1. **Storage & databases → Workers KV → Create** → nomi `zukko-bot-kv`.
2. Worker → **Bindings → Add binding → KV namespace**: nomi `ZK`, namespace `zukko-bot-kv`.
3. Worker → **Settings → Trigger events → Cron triggers → Add**: `*/15 * * * *`.
4. Yangi kodni joylab, `/setup?key=...` ni yana bir marta oching (yangi /stop buyrug'i uchun).

## Kod yangilansa
Repo'dagi `worker.mjs` o'zgarganda 2.3-qadamni takrorlang (kodni qayta qo'yib **Deploy**).
Sozlamalar va token o'zgarmaydi.

Buyruq qatorini bilsangiz: `cd telegram-bot && npx wrangler deploy`,
token esa `npx wrangler secret put BOT_TOKEN` bilan kiritiladi.

## Xavfsizlik
- Telegram har so'rovda `WEBHOOK_SECRET` ni yuboradi; boshqa hech kim botga soxta xabar yubora olmaydi.
- `/setup` sahifasi ham shu kalitsiz ishlamaydi.
- Token o'g'irlangan deb o'ylasangiz: @BotFather → `/revoke`, yangi tokenni Cloudflare'ga qo'ying.

Sinov: `node --test tests/unit/telegram-bot.test.mjs`
