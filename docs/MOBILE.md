# iPhone va Android ilovasi

Ilova — saytning o'zi, [Capacitor](https://capacitorjs.com) qobig'iga o'ralgan. Sayt kodi ildizda qoladi (bitta manba), `app/` papkasida faqat o'rama bor. Qaror sabablari: [ADR-0010](adr/0010-mobile-app-capacitor.md).

## Nima bor
- `app/capacitor.config.json` — ilova nomi (`Zukko Akademiyasi`), identifikator (`uz.zukko.akademiya`), splash va status bar.
- `app/scripts/sync-web.mjs` — ochiq sayt fayllarini `app/www` ga nusxalaydi (sinov, hujjat, bot, maxfiy fayllar tushmaydi).
- `app/scripts/make-icons.py` — `assets/zukko-school-app-icon.svg` dan Android/iOS ikonka va splash rasmlarini yaratadi.
- `app/android`, `app/ios` — Capacitor yaratgan native loyihalar (qurilish natijalari git'ga kirmaydi).
- `native.js` — faqat ilova ichida ishlaydi: orqaga tugmasi, tashqi havolalar, Google tugmasini yashirish.

## Android APK yig'ish
Kerak: Node 20+, JDK 21, Android Studio (yoki Android SDK).
```bash
cd app
npm install
npm run build:android        # app/android/app/build/outputs/apk/debug/app-debug.apk
# yoki Android Studio'da ochish:
npm run android
```
Telefonda sinash: APK ni o'rnating (Sozlamalar → «noma'lum manbalardan o'rnatish»).

## iPhone
Kerak: Mac, Xcode, CocoaPods.
```bash
cd app && npm install && npm run ios    # Xcode ochiladi
```
Qurilmada sinash uchun Xcode'da «Signing & Capabilities» da o'z Apple ID'ingizni tanlang (bepul akkaunt bilan 7 kun ishlaydi). App Store uchun pullik Apple Developer akkaunti kerak.

## Saytni yangilaganda
Ilovaga sayt fayllari **ichiga joylanadi**, shuning uchun saytdagi o'zgarish ilovaga o'z-o'zidan tushmaydi: `npm run sync` (yoki yuqoridagi `android`/`ios` buyruqlari) qayta ishlating va yangi yig'ing. Darslar matni, testlar va kitob sahifalari Firestore'dan keladi — ular yangilanishi uchun ilovani qayta yig'ish shart emas.
Kichik ilova kerak bo'lsa: `ZK_SKIP_PAGES=1 npm run sync-web` — kimyo kitobi rasmlari (`pages/`, ~70 MB) kirmaydi.

## Ilovada nimasi boshqacha
- Service worker va «Ilovani o'rnatish» taklifi o'chiq (ilova allaqachon o'rnatilgan).
- **Google bilan kirish yashirin**: Google ilova ichidagi oynada kirishni taqiqlaydi (`disallowed_useragent`). Login va parol bilan kirish ishlaydi. Faqat Google hisobi bilan kiradigan o'qituvchilar saytdan (brauzerda) kiradi.
- Android «orqaga» tugmasi avval sahifa tarixiga qaytaradi, bosh sahifada ilovadan chiqadi.
- Boshqa saytlarga havolalar tizim brauzerida ochiladi.

## Internetsiz ishlash — hozirgi holat
- Darslar va kitob matnlari Firestore'ning qurilmadagi keshida saqlanadi (bir marta ochilgandan keyin internetsiz ham ko'rinadi).
- Sayt skriptlari ilova ichida; lekin Firebase SDK, three.js, pdf.js va shriftlar hozircha internetdan (CDN) olinadi — **birinchi ochilishda va kirishda internet kerak**. Ularni ilovaga ko'chirish keyingi PR'da.

## Hali qilinmagan (keyingi PR'lar)
1. **Push-xabarlar** — Firebase Cloud Messaging: `google-services.json` (Android) va APNs kaliti (iOS) kerak, token saqlash uchun Firestore qoidalari.
2. CDN fayllarini (Firebase SDK, shriftlar) ilovaga ko'chirish — to'liq oflayn.
3. Do'konga chiqarish: imzo kaliti, Apple/Google akkauntlari, maxfiylik siyosati.
