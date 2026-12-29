# 0011. Ota-onalarga haftalik hisobot (Telegram)

Sana: 2026-12-29

## Qaror

- **Bog'lash.** Havolani faqat administrator yaratadi (bot rolni Firestore'dan tekshiradi). Havola bir martalik, 7 kun amal qiladi, bitta bolaga 3 kishigacha. O'quvchi yoki o'qituvchi ota-ona ulay olmaydi.
- **Ma'lumotni o'qish.** Bot bazaga doimiy kalitga ega emas. Hisobot xodimning ID tokeni bilan o'qiladi, `firestore.rules` amal qiladi. `progress` ni administrator va kimyo o'qituvchisi o'qiy oladi, shuning uchun yuborishni ularning brauzeri boshlaydi (`tg.js` → `POST /weekly`).
- **Vaqt.** O'tgan to'liq hafta (dushanba–yakshanba, Toshkent). Dushanba 12:00 dan, 9:00–21:00 orasida: o'qituvchilar brauzeri natijalarni baholab ulgurishi uchun.
- **KV'da** faqat uid va chat raqamlari, hamda 2 soatlik topshiriqlar keshi (nom, muddat, uid'lar). Ism, baho va faollik saqlanmaydi.

## Oqibatlar

- Dushanbadan keyin administrator ham, kimyo o'qituvchisi ham saytni ochmasa, hisobot ular ochguncha kutadi. To'liq avtomatik yuborish uchun Cloudflare'da Firebase xizmat kaliti kerak bo'lardi: u butun bazani ochadi, shuning uchun tanlanmadi.
- «Faollik» (kun va XP) o'quvchi qurilmasida hisoblanadi (SECURITY.md, S2), rasmiy baho emas.
- Havola noto'g'ri odamga yuborilsa, administrator «Uzish» tugmasi bilan uzadi.
