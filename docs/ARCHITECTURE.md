# Arxitektura

Zukko Kimyo — build bosqichi yo'q statik sayt (oddiy HTML + JavaScript), GitHub Pages'da joylashgan. Login va ma'lumotlar Firebase'da (Authentication + Cloud Firestore). Sayt: <https://zukko-akademiya.github.io/>.

## Fayllar

| Fayl | Vazifasi |
| --- | --- |
| `index.html` | Butun dizayn (CSS) va skript yuklovchi. Skriptlar `?v=VER` bilan yuklanadi — yangi relizda `VER` o'zgartiriladi (kesh) |
| `firebase-config.js` | Firebase web sozlamalari (maxfiy emas). Bo'sh bo'lsa — sayt loginsiz ishlaydi |
| `auth.js` | Login, ro'yxatdan o'tish, chiqish, natijani serverga sinxronlash, `ZKAuth` API. Ikki backend: Firebase va `mock` (sinov) |
| `admin.js` | Administrator paneli (`#admin`, faqat admin): statistika, faollik grafigi, sinflar, eng faol o'quvchilar, qiyin darslar, sayt sozlamalari, eksport, parolni o'zgartirish |
| `parents.js` | Administrator panelidagi «Ota-onalarga haftalik hisobot» bo'limi: Telegram havolalari, namuna, yuborish ([ADR-0011](adr/0011-parent-reports.md)) |
| `lib/stats.js` | Administrator paneli statistikasi — sof funksiyalar (DOM'siz), `window.ZKStats`; Node'da unit testlanadi |
| `teacher.js` | O'qituvchi paneli (`#teacher`): o'qituvchi uchun faqat natijalar (kuzatish); administrator uchun yana o'quvchi qo'shish, arizalar, sinf kodlari, obunalar, o'qituvchilar |
| `app.js` | Asosiy SPA: marshrutlar (`#home`, `#g6`…`#g8-12`, `#tests`, `#lab`, `#ptable`, `#book-g7`, `#me`, `#teacher`), dars sahifalari, test markazi |
| `xato.js` | «Xatolar ustida ishlash» (`#xatolar`): xato savollar 2 va 7 kundan keyin takrorlanadi. Holat `zk_prog.M` da |
| `progress.js` | XP, darajalar, kunlik maqsad, yutuqlar. `localStorage['zk_prog']` ga yozadi va `zk:save` hodisasini chiqaradi |
| `lib/chem-books.js` | Kimyo 6–8-sinf darslari (uz/en) — `window.BOOKS`. Matnlar ochiq repoda emas: kirgandan keyin Firestore `books/chem-g6…g8` dan olinadi (faqat kirgan foydalanuvchi). Sinov rejimida — `tests/fixtures/chem-sample.js` (namuna) |
| `tests.js`, `tests-g8.js` | Test banki va generatorlari — `window.QB` |
| `lab-core.js`, `lab-exps1..7.js` | Three.js 3D laboratoriya (52 tajriba) |
| `ptable.js` | Interaktiv davriy jadval |
| `pages-tr.js`, `pages/p/` | Darslik sahifalari rasmlari (har bir sahifa alohida webp, 900px) |
| `mobile.js`, `tilt.js` | Telefon uchun surish (swipe), kartalarning egilish effekti |
| `firestore.rules` | Firestore xavfsizlik qoidalari — **manba shu fayl** |

### Yuklanish tartibi (`index.html`)

1. `firebase-config.js` → `auth.js` → `ZKAuth.ready()` (login oynasi yoki sessiyani tiklash; natija `localStorage`ga yoziladi)
2. Three.js (CDN, import map) → `lab-*.js`
3. `data-*.js`, `tests*.js`, `pages-tr.js`, `ptable.js`, `progress.js`, `tilt.js`, `lib/stats.js`, `teacher.js`, `admin.js`, `app.js`, `mobile.js`
4. `ZKAuth.chip()` — sarlavhadagi foydalanuvchi menyusi

## Rejimlar

| Holat | Qanday yoqiladi | Natija |
| --- | --- | --- |
| Ochiq (loginsiz) | `firebase-config.js` bo'sh | Login yo'q, natijalar faqat brauzerda |
| Firebase | `firebase-config.js` to'ldirilgan | Login majburiy, natijalar Firestore'da |
| Sinov (`mock`) | config bo'sh + manzilda `?mock` | Firebase'siz to'liq login tizimi, hammasi `localStorage['zk_mock_db']`da. E2E testlar shu rejimda ishlaydi |

Haqiqiy config bo'lganda `?mock` ishlamaydi — loginni chetlab o'tib bo'lmaydi.

## Firebase

- Loyiha: `zukko-kimyo`, Firestore joylashuvi `europe-west3` (Frankfurt), tarif: Spark (bepul).
- Login: Email/Password. Foydalanuvchi logini email'ga aylanadi: `vali.a.7a` → `vali.a.7a@zukko-kimyo.uz` (xat yuborilmaydi).
- Administrator birinchi kirishda saytning o'zida yaratiladi (`admin` loginini egallagan birinchi odam). Qoidalar buni faqat `admin@zukko-kimyo.uz` uchun va faqat bir marta ruxsat beradi.

### Ma'lumotlar tuzilmasi (Firestore)

| Kolleksiya / hujjat | Maydonlar | Kim o'qiydi | Kim yozadi |
| --- | --- | --- | --- |
| `users/{uid}` | `login, name, role (student/teacher/admin), cls, status? (pending/active), code?, self?, created, by?` | o'zi; o'qituvchi va admin | o'qituvchi (o'quvchi), admin (o'qituvchi), o'zi (ro'yxatdan o'tishda, `pending`) |
| `progress/{uid}` | `data` (progress.js JSON), `xp, done6, done7, done8, quizAvg, quizN, labs, visited, last, updated, login, name, cls, role` | o'zi; o'qituvchi va admin | faqat o'zi (`pending` emas) |
| `secrets/{uid}` | `pw, role, login` — **vaqtinchalik**, qarang [ADR-0002](adr/0002-temporary-password-storage.md) | admin (hammasi), o'qituvchi (faqat o'quvchilar) | admin, o'qituvchi, o'zi (ro'yxatdan o'tishda) |
| `classes/{CODE}` | `cls, active, by, created` | aniq kod bo'yicha — hamma; ro'yxat — o'qituvchi | o'qituvchi, admin |
| `settings/site` | `announce` (≤300 belgi), `announceOn`, `regOpen`, `updated`, `by` | hamma (kirish oynasida kerak) | faqat admin; `regOpen == false` bo'lsa qoidalar o'zi ro'yxatdan o'tishni ham bloklaydi |

Qolgan barcha yo'llar yopiq (`match /{document=**} { allow read, write: if false; }`).

### Qoidalarni e'lon qilish

`firestore.rules` o'zgargan PR birlashtirilgach, loyiha egasi (yoki uning ruxsati bilan AI) qoidalarni e'lon qiladi:

- Firebase konsoli → Firestore Database → Rules → fayl matnini qo'yish → **Publish**, yoki
- `npx firebase deploy --only firestore:rules --project zukko-kimyo` (Firebase'ga kirgan kompyuterdan).

Avval `npm run test:rules` (yoki CI) yashil bo'lishi shart.

## Joylash (deploy)

`main` branchga birlashtirilgan har bir commit GitHub Pages tomonidan 1–2 daqiqada saytga chiqadi. Orqaga qaytarish: `main`da `git revert` (PR orqali).

## Maqsadli tuzilma (2.0)

ChatGPT taklif qilgan va kelishilgan yo'nalish: mavjud fayllar bir zumda emas, **bosqichma-bosqich** `src/` ostidagi modullarga ko'chiriladi, server mantiqi Cloud Functions'ga o'tadi (`functions/`). Har bir ko'chirish alohida PR, testlar bilan. Batafsil: [ROADMAP.md](ROADMAP.md).
