# 0010 — iPhone va Android ilovasi (Capacitor)

Sana: 2026-12-20 · Holat: taklif (PR orqali ko'rib chiqiladi)

## Kontekst
Foydalanuvchi so'rovi: "ayfon va android uchun ilova yasashimiz kerak". Hozirgi sayt — statik HTML/JS (qurilish bosqichisiz), Firebase Auth + Firestore, PWA (`sw.js`). Tanlovlar: Capacitor; hozircha do'konga chiqarish yo'q; ilova to'liq saytni, internetsiz ishlashni, push-xabarni va kitoblarni o'qishni qo'llashi kerak.

## Qaror
- **Capacitor** qobig'i: bitta kod bazasi, ikkala platforma. Sayt kodi ildizda o'zgarmaydi, `app/` papkasi uni o'raydi.
- Sayt fayllari ilovaning **ichiga** joylanadi (`webDir: www`), `server.url` ishlatilmaydi: internet sekin bo'lsa ham ochiladi, do'kon qoidalariga mos (faqat veb-sahifa havolasi emas).
- Ilovaga moslashtirish alohida `native.js` da; brauzerda u hech narsa qilmaydi. `pwa.js` ilovada service worker'ni yoqmaydi.
- `sync-web.mjs` ruxsat ro'yxati asosida nusxalaydi (kengaytma + `assets`, `lib`, `pages`): tasodifan sinov, hujjat yoki maxfiy fayl ilovaga tushmaydi.
- Native loyihalar (`app/android`, `app/ios`) git'da saqlanadi, qurilish natijalari esa yo'q.

## Oqibatlari
- (+) Sayt va ilova bir xil kod; yangi imkoniyat ikkalasiga birdan tushadi.
- (−) Sayt o'zgarganda ilovani qayta yig'ish kerak (Firestore'dagi ma'lumotlar bundan mustasno).
- (−) Google bilan kirish ilovada ishlamaydi (Google WebView'ni taqiqlaydi); keyin native Google Sign-In plagini bilan qo'shish mumkin.
- (−) CDN fayllari (Firebase SDK, shriftlar) hozircha internetdan; to'liq oflayn rejim keyingi PR.
- Push-xabarlar (FCM/APNs) alohida PR: maxfiy sozlama fayllari va Firestore qoidalari talab qilinadi.
