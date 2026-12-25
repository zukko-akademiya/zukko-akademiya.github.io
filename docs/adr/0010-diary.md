# 0010. Elektron kundalik sinovi

Sinov versiyasi 2026-12-25. Kirish profil menyusi yoki #kundalik orqali.

## Ruxsatlar

Administrator kundalik ichida o‘qituvchi va sinflarni tanlab, users hujjatidagi diaryClasses ro‘yxatini saqlaydi. Ruxsat bo‘lmasa o‘qituvchi kundalikni ocha olmaydi. Fanlar mavjud subjects ro‘yxatidan olinadi. O‘qituvchi o‘ziga biriktirilgan sinf kundaligini o‘qiydi va faqat o‘z fanidan baho kiritadi. Baho yozilgach, ushbu versiyada tahrirlanmaydi. O‘quvchi o‘z yozuvlarini ko‘radi. Test natijasi baholar o‘rtachasiga qo‘shilmaydi.

## Ma’lumotlar

Yangi diary va diaryAttendance kolleksiyalari qo‘shiladi. Eski attendance hujjati administrator uchun qoladi. Administrator davomatni saqlaganda sinf hujjati va shaxsiy yozuvlar bir tranzaksion paketda yangilanadi. Eski kunlar avtomatik ko‘chirilmaydi. Bo‘sh davomat belgisi noma’lum holatni bildiradi. Sahifa bir ochilganda tanlangan o‘quvchi tarixi bir marta olinadi. Umumiy kompyuterda ish tugagach hisobdan chiqish zarur.

## E’lon va qaytarish

Sinov uchun npm run test:rules va Playwright diary.spec.mjs ishlatiladi. E’lon qilishdan oldin amaldagi Firebase qoidalarini solishtirish, zaxira va tiklashni tekshirish, so‘ng qoidalarni sayt kodidan oldin joylash kerak. Eski mijozlar davomatni saqlasa shaxsiy nusxalar yangilanmasligi mumkin. Yangilash vaqtida barcha administratorlar sahifani qayta ochsin.

Qaytarish uchun avval yangi yozuvlarni to‘xtating, sayt o‘zgarishini revert qiling, avvalgi Firestore qoidalarini tiklang va keshni yangilang. Saqlangan ma’lumotlarni o‘chirmang. Kod zaxirasi bazani tiklamaydi. O‘zgarishlarni qayta qo‘llashdan oldin ikki davomat nusxasini solishtiring.
