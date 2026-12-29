# O'zgarishlar tarixi

Format: har bir birlashtirilgan PR uchun qisqa yozuv. Eng yangisi tepada.

## [Chiqarilmagan]

### Sinflar bellashuvi: oylik (2026-12-29)
- Sinf birgalikda ball yig'adi: shu oyda baholangan o'qituvchi testlari, uy vazifalari va jonli testlardagi to'g'ri javoblar. O'rin o'quvchi boshiga ball bo'yicha; 1–4 va 5–11-sinflar alohida; 3 tadan kam o'quvchili sinf kirmaydi.
- G'olib yangi oyda o'zi e'lon qilinadi (saytni birinchi bo'lib xodim ochganda) va keyin o'zgarmaydi: bosh sahifada, fan sahifasida, qo'ng'iroqchada va «Mening testlarim»da.
- O'qituvchi: «Testlar va uy vazifalari → Sinflar bellashuvi» — joriy oy, o'tgan oylar va 1–3-o'rin sinflariga chop etiladigan yorliq.
- Birinchi oy — 2026-yil dekabr. Firestore qoidalari o'zgarmadi (`class-cup.js` boshidagi izohga qarang).

### Xatolar ustida ishlash (2026-12-29)
- Dars testlari, testlar markazi, «Tezkor so'zlar», kitob mashqlari va o'qituvchi testida (javoblari ochilgach) xato qilingan savol va so'zlar yig'iladi va 2 kundan keyin takrorlashga chiqadi. To'g'ri topilsa, bir haftadan keyin yana bir marta so'raladi va o'zlashtirilgan hisoblanadi; xato bo'lsa, boshidan.
- Mashg'ulot ichida xato savol to'g'ri topilguncha qaytib chiqadi. Birinchi urinishdagi har bir to'g'ri javob +2 XP.
- Yangi `#xatolar` sahifasi; takrorlash vaqti kelganda bosh sahifa va fan sahifasida karta chiqadi, profilda doim turadi. O'zbek, rus va ingliz tillarida.
- Ma'lumot o'quvchining natijalari bilan birga saqlanadi (boshqa qurilmada ham ko'rinadi); Firestore qoidalari o'zgarmagan. Rasmli savollar hozircha kirmaydi.

### Ota-onalarga haftalik hisobot (2026-12-29)
- Telegram bot ota-onaga har hafta bolaning natijasi, faolligi va bajarilmagan vazifalarini yuboradi.
- Administrator paneli → «Ota-onalarga haftalik hisobot»: o'quvchi yoki butun sinf uchun bir martalik havola, hisobot namunasi, ota-onani uzish, hisobotni hozir yuborish.
- Hisobot dushanba 12:00 dan keyin administrator yoki kimyo o'qituvchisi saytni ochganda ketadi. Firestore qoidalari o'zgarmagan ([ADR-0011](docs/adr/0011-parent-reports.md)).

### Fan va dars sahifalari: yuklanmagan darslik, ruscha obuna oynasi (2026-12-28)
- Darslik (yoki uning qismi) hali yuklanmagan bo'lsa, fan sahifasida shu haqda izoh chiqadi; hech bir qismi tayyor bo'lmasa, «Boshlash» va testlar markazi tugmalari bo'sh darsga olib bormaydi. Yuklangach izoh o'zi yo'qoladi.
- Mavzu sahifasida o'quvchiga «Admin panelidan yuklaydi» degan ko'rsatma o'rniga nima qilish mumkinligi yoziladi (tayyor bo'lsa darslikni yoki darsni ochish, bo'lmasa boshqa fanlar); administratorga yuklash sahifasiga tugma.
- Tuzatildi: mavzu yuklanayotganda sahifa qayta chizilsa (masalan, til almashsa), dars o'rniga «sahifalar yuklanmagan» ko'rinib qolardi.
- Ruscha: obuna oynasi va testlar qulfi izohi rus tilida (oldin o'zbekcha chiqardi); «Изобразительное искусство» kartadan chiqib ketmaydi.
- Telefon: mavzu tarjimasi tugmalar ostiga kirmaydi; «Fanni almashtirish» bosiladigan joyi kattaroq; Informatikada qulflangan mavzu raqamlari o'qiladi; sarlavha darajalari tartibda.

### Skillar bo'yicha tekshiruv, 2-bosqich: o'qituvchi, administrator va o'quvchi sahifalari (2026-12-28)
- O'quvchi test havolasini ochsa va uni hali boshlamagan bo'lsa, «Bu test hali boshlanmagan» degan bo'sh sahifa o'rniga test haqida ma'lumot va «Boshlash» tugmasi chiqadi; ochilmagan yoki muddati o'tgan testda sababi yoziladi.
- Tungi rejim: o'qituvchi va administrator panellarida tanlangan sinf va fan tugmalari yozuvi o'qiladi (oldin och yashil ustida oq edi); ko'rsatkichlar binafsha emas, sayt rangida.
- Telefon: «Testlar va uy vazifalari» bo'limlari ikki ustunli tartibli to'rda; «Fan obunachilari / Barcha o'quvchilar» o'ng chetda kesilmaydi.
- Kundalik: sinf biriktirilmagan o'qituvchiga sarlavha, izoh va panelga havolalar; «Yuborilganlar» bo'sh bo'lsa, testlarga o'tish tugmasi.
- Qulaylik: jadvaldagi «Yangi parol» va «O'chirish» tugmalari balandroq; yonga suriladigan jadvallar klaviatura bilan suriladi; o'qituvchi qo'shish maydonlari va bo'limlar ekran o'quvchida to'g'ri o'qiladi.

### Skillar bo'yicha tekshiruv: yarim qolgan test, telefon, o'qilishi (2026-12-27)
- Testlar markazi (kimyo va boshqa fanlar): test yarmida sahifa yopilsa yoki yangilansa, javoblar shu qurilmada saqlanadi va «Tugallanmagan test bor» kartasidan davom ettiriladi. Bitta oxirgi test, 24 soat; imtihon rejimida vaqt to'xtamaydi.
- Fan mavzulari: tugatilgan mavzular endi hisobga saqlangan natijadan ham olinadi — boshqa qurilmadan kirganda ko'rinadi. Hisobdan chiqqanda qurilmadagi mavzu natijalari o'chadi: umumiy kompyuterda keyingi o'quvchiga oldingisining yulduzchalari chiqmaydi.
- Tuzatildi: fan testidagi xato javob ostidagi «Mavzuni o'rganish» havolasi bosh sahifaga olib borardi, endi o'sha mavzuni ochadi.
- Darsligi yo'q sinf sahifasida bo'sh testlar markazi tugmasi o'rniga tayyor sinflarga havola.
- Telefon: test sinflari va 5–11-sinflar bitta qatorda; davriy jadvalda element nomlarining pasti kesilmaydi; pastki menyudagi «Profil» belgisi sahifadan sahifaga o'zgarmaydi; sinf sahifasida «Sinflar» belgilanadi («Bosh» emas).
- O'qilishi: och kulrang yozuvlar kontrasti WCAG AA (4,5:1) darajasida; yo'l ko'rsatkich havolalarining bosiladigan joyi kattaroq; sarlavha darajalari ekran o'quvchi uchun tartibda.
- `zukko.css` izohlarsiz yig'iladi: siqilgan hajmi 82 KB → 68 KB. Izohlar manba fayllarda qoladi, qoidalar o'zgarmagan.

### Dizayn tahlili, 3-guruh: tungi rejim va telefonda fanlar (2026-12-27)
- Tungi rejim: e'lon chizig'i to'q fonda sariq yozuv bilan (oldin loyqa yashil-sariq); fondagi pushti-binafsha dog' o'rniga yashil-moviy; yuqoridagi daraja halqasi ichi to'q, «pirog» bo'lib ko'rinmaydi.
- Telefonda bosh sahifa va «Fanlar»: fan kartalari ikki ustunda, ixcham (ikonka tepada, matn ostida) — ro'yxat ikki baravar qisqa.

### Dizayn tahlili, 2-guruh: kartalar, shrift, 3D lab (2026-12-27)
- Fan kartalari: matn yuqoridan boshlanadi — ikki qatorli nomli fanlarda ham bir qatordagi sarlavhalar bir chiziqda.
- Qo'lyozma shrift (Caveat) ilova ichidagi kichik yorliqlarda («Mening profilim», «Davom ettirish», test va fan bo'limlari) o'rniga Inter; kirish oynasi, tabrik va natijalarda qoladi.
- 3D laboratoriya kartalari: ikonka bloki pastroq, ikonka kattaroq; dars belgilari «6-sinf, 4-dars».

### Testlar markazi: yopishqoq «Testni boshlash» ixchamroq (2026-12-27)
- Past ekranda faqat «Testni boshlash» yopishib turadi, ixcham to'q fonli chiziqda; «Tasodifiy 20 ta savol» joyida qoladi. Oldin ikkala tugma sozlamalarni to'sib qo'yardi.

### Dizayn tahlili, 1-guruh: telefon menyulari, profil, testlar (2026-12-27)
- Yuqori menyu: sahifa surilganda kapsula tepasidagi bo'shliqdan matn ko'rinmaydi — kapsula ortida yuqoridan so'nib boruvchi xira qatlam.
- Telefonda pastki menyu hamma sahifada bir xil 5 band (Bosh, Fanlar, Sinflar, Testlar, Profil); 3D laboratoriya menyuda va dars sahifasidagi «3D tajriba» bo'limida qoladi. Foni quyuqroq, orqasidagi matn ko'rinmaydi.
- Telefonda dars sahifasi: suzuvchi «‹ 13 / 35 ›» darslik rasmini to'smaydi — o'rniga sarlavha yonida ‹ › tugmalar.
- Profil: nishonlar bitta joyda — yuqoridagi qatorda hammasi, har birining ostida qanday olinishi yozilgan; pastdagi takror «Nishonlar» paneli va «🎖 9/17» belgisi olib tashlandi. O'quv markazidagi to'rtinchi ko'rsatkich «Ketma-ket kun» o'rniga «Olingan nishon» (seriya yuqoridagi kartada).
- Testlar markazi: kichik noutbuk ekranida «Testni boshlash» sozlamalar pastida yopishib turadi, har doim ko'rinadi.
- Skrinshotlar: dars, profil va testlar sahifalari ham rasmga olinadi.

### Texnik tozalash: bitta uslub fayli, shriftlar, ilova foni (2026-12-26)
- Uslublar: 12 ta CSS fayl endi bitta `zukko.css` bo'lib yuklanadi (12 ta so'rov o'rniga 1 ta). Tartib eskisi bilan aynan bir xil, ko'rinish o'zgarmaydi. Manba fayllar joyida; o'zgartirgandan keyin `node tools/build-css.mjs` ni ishga tushiring (unit test eskirgan birlashmani ushlaydi).
- Shriftlar: Unbounded va Manrope endi yuklanmaydi. Ular ishlatilgan uch joy — kirish oynasi, Kundalik va test sertifikatlari — saytning asosiy Inter shriftiga o'tdi.
- Telefonda ilova ochilayotganda qora ekran o'rniga yorug' moviy fon (`manifest.webmanifest` background_color).
- Skrinshot ish oqimi: oldin va keyin rasmlari bir xilmi, natija PR tekshiruvida ko'rinadi.

### Qulaylik: menyu, sinflar, 3D laboratoriya, profil (2026-12-26)
- Yuqori menyu: «Fanlar», sinf sahifalari, profil, kundalik va panellarda ham bosh sahifadagidek — Testlar, 3D laboratoriya, Davriy jadval va Darslik yo'qolib qolmaydi (kimyo fani ochiq bo'lsa).
- «Sinflar» menyusi: har sinf bir xil rangda, ostida «Fanlar» o'rniga shu sinfdagi fanlar soni («N ta fan»).
- «N-sinf fanlari» sahifasi: kartalarda «1–11-sinflar · Tayyor: …» o'rniga shu sinf va undagi mavzular soni («6-sinf · N ta mavzu»).
- Kimyo darslari ro'yxati: belgilar tushunarli («🧪 1 ta 3D», «✅ 10+ savol», izohli); keng ekranda 4 ustun; yo'l ko'rsatkichda «Bosh sahifa / Kimyo / 6-sinf».
- 3D laboratoriya: sinf tugmalari (Barchasi, 6, 7, 8-sinf) va tajriba qidiruvi.
- Profil: «Sinflar bo'yicha» bloki olib tashlandi (pastdagi «Sinf bo'yicha natija» bilan takrorlanardi); «Lv 5» → «5-daraja»; seriya matni «siz» bilan.
- Telefonda bosh sahifadagi globus va tezkor havolalar ixchamroq (fanlar tezroq ko'rinadi).
- Kesh versiyasi yangilandi.

### Tez tuzatishlar: dizayn va qulaylik (2026-12-26)
- «Testni boshlash», «Yakunlash» va «Xatolar ustida ishlash» tugmalari shisha dizaynda oq bo'lib qolardi — endi asosiy (yashil-moviy) tugma ko'rinishida.
- Menyudagi o'qituvchi tugmasi «Test yuborish» deb nomlandi va faqat menyu to'la (kimyo bo'limi) bo'lganda qalam belgisiga qisqaradi; boshqa sahifalarda yozuvi ko'rinadi.
- Davriy jadval: uzun element nomlari («Rezerfordiy», «Darmshtadtiy») «…» bilan kesilmaydi, kichikroq shriftda to'liq chiqadi; «1 protonlar · 1 elektronlar» o'rniga «1 proton · 1 elektron».
- `app.js` va `ptable.js` dagi ko'rinadigan matnlarda to'g'ri apostrof (') o'rniga o‘/g‘ uchun ‘, tutuq belgisi uchun ’ (saytning qolgan qismi bilan bir xil). Sahifa sarlavhasi (`<title>`) ham.
- Pastki qism: «Zukko Xalqaro Maktabi» ikki marta takrorlanmaydi.
- Brauzer yorlig'i: Testlar, Davriy jadval va Elektron kundalik sahifalarida sahifa nomi chiqadi (sarlavha hali yuklanayotgan bo'lsa ham); O'qituvchi paneli nomidagi ko'rinmas belgi olib tashlandi.
- Yordamchi kulrang matn biroz to'qlashtirildi (`--g-mut` .62 → .7): yorug' fonda kontrast ~4,3:1 dan ~5,4:1 ga.
- Kesh versiyasi yangilandi (`sw.js`, `index.html`).

### Davriy jadval: element 3D rasmlari (2026-12-20)
- Davriy jadvaldagi 118 ta elementning hammasi uchun «liquid glass» 3D rasm (ChatGPT'da yaratilgan) va ostida rasm nimani ko'rsatishini aytadigan qisqa izoh (uz/ru/en). Rasmlar `assets/elementlar/<belgi>.webp` (192×192, jami ~1,6 MB), faqat element tanlanganda bittadan yuklanadi.
- Izohlar `ptable.js` dagi `EL3D` ro'yxatida.

### 3D ikonkalar va jonli animatsiyalar (2026-12-20)
- Kirish sahifasida chapda ChatGPT'da yaratilgan 3D «liquid glass» o'quv jismlari (kitob, kolba, globus, kalkulyator, qalam, qalpoq, A/B harflari) — har biri alohida, yumshoq suzib turadi (faqat transform).
- «Mening o'quv markazim»: XP, dars, tajriba, seriya kartalari va «Tezkor kirish» tugmalarida emoji/SVG o'rniga 3D rasmlar (`assets/ikonkalar/`); «Testlar markazi» sarlavhasida ham.
- Kartalar sahifa ochilganda birin-ketin yumshoq chiqadi, ikonkalar sekin tebranadi va sichqoncha ustiga kelganda burilib kattalashadi. Fon dog'lari animatsiyasiz qoladi; «harakatni kamaytirish» va yengil rejimda animatsiyalar o'chadi.
- Kesh versiyasi yangilandi.

### Kitobdagi mashqlar «So'z o'yinlari» o'rnida (2026-12-23)
- Dars mazmunida `ex` ro'yxati bo'lsa, «So'z o'yinlari» o'rnida shu mavzuning darslik sahifasidagi mashqlar chiqadi (`zk-ex.js`): ustunlarga ajratish, moslashtirish, A/B/C test, yozma to'ldirish va og'zaki topshiriqlar. Javob darhol tekshiriladi, eng yaxshi foiz `zk_prog.G[dars].x` da saqlanadi, tekshiriladigan har mashq birinchi marta +3 XP.
- `ex` yo'q darslarda «So'z o'yinlari» avvalgidek qoladi. Mashq matnlari ochiq repoda emas, Firestore'dagi dars mazmunida (ADR-0008). `firestore.rules` o'zgarmadi.
- Mashq rasmlari kitob sahifasidan kesib ko‘rsatiladi (`pic: [bet, x0, x1, y0, y1]`): nusxa saqlanmaydi, «Darslik» tabidagi sahifa hujjati ishlatiladi. Og‘zaki mashqlarda 🔊.
- Tuzatildi: dars to'g'ridan-to'g'ri ochilganda mashqlar ro'yxati uslubsiz (kulrang tugmalar) chiqardi — `zk-fx.js` uslubi endi mashqlar bilan birga yuklanadi.
- Tuzatildi: «2.2» kabi mashq raqami ro'yxat katagida ikki qatorga bo'linib ketardi.
- Testlar: e2e `textbook-ex.spec.mjs`.

### Yutuq nishonlari va «Moliyaviy savodxonlik» ikonkasi — 3D rasmlar (2026-12-20)
- «Mening yutuqlarim»dagi 17 ta nishon, profildagi «Nishonlarim» qatori va «Yangi nishon!» xabarida emoji o'rniga 3D «liquid glass» rasm (`assets/yutuqlar/<id>.webp`, ChatGPT'da yaratilgan). Olinmagan nishon avvalgidek kulrang.
- «Moliyaviy savodxonlik» faniga 3D ikonka (`assets/fanlar/fin.webp`) — endi 13 ta fanning hammasida bor.
- Kesh versiyasi yangilandi (`sw.js`, `index.html`).

### 6-sinf darsliklari (2026-12-20)
- 18 ta yangi 6-sinf kitobi: **Ingliz tili** (Pathway 6, 7 qism × 40 mavzu = 280), **Rus tili** (Pathway 6, 7 qism × 40 mavzu = 280), **Tasviriy san'at**, **Texnologiya**, **Jismoniy tarbiya**, **Moliyaviy savodxonlik** (har biri 40 dars).
- Mavzu nomlari kitob mundarijasi va sahifa sarlavhalaridan o'qildi; uz/ru/en tarjimalar qo'shildi. Joylashuv 5-sinfdagidek: Pathway — har mavzu 3 bet, PDF = bosma − 2; San'at/Texnologiya/Moliya — PDF = bosma + 2; Sport — PDF = bosma.
- Texnologiya 6-sinf PDF'ida 3–10-sahifalar (1–4-mavzular) 8-sinf kitobidan tushib qolgan — to'g'ri fayl kelguncha bu 4 mavzuda boshqa sahifalar ko'rinadi.
- Kimyo 6-sinf (o'zbek/ingliz) saytda allaqachon bor — qo'shilmadi.
- `firestore.rules` o'zgarmadi. Testlar: «darsligi yo'q sinf» testlari 7-sinfga o'tkazildi.

### 5-sinf darsliklari va yangi «Moliyaviy savodxonlik» fani (2026-12-19)
- 18 ta yangi 5-sinf kitobi qo'shildi: **Ingliz tili** (Pathway 5, 7 qism × 40 mavzu = 280), **Rus tili** (Pathway 5, 7 qism × 40 mavzu = 280), **Tasviriy san'at**, **Texnologiya**, **Jismoniy tarbiya** (har biri 40 dars) va yangi fan — **Moliyaviy savodxonlik** (40 dars).
- Ingliz/Rus tili 5-sinf kitoblarida har mavzu 3 bet (Learn → Practise → Homework), bosma 5–124, PDF = bosma − 2. Mavzu raqamlari qismlar bo'yicha davom etadi (1–280); har qismda 4 bo'lim.
- Moliyaviy savodxonlik: `fin` fani (5–11-sinf ro'yxatda, hozircha 5-sinf kitobi bor). Rasm (3D ikonka) hali yo'q — emoji ko'rsatiladi.
- Barcha mavzu nomlari uz/ru/en tillarida. Darslik matni va PDF ochiq repoga qo'shilmadi — admin «Darsliklar» bo'limidan yuklaydi (ADR-0008).
- **Publish kerak**: `firestore.rules` (yangi `fin` fani; o'qituvchi fanlari 13 tagacha).
- Testlar: birlik `subjects.test.mjs` (5-sinf), e2e `subjects.spec.mjs`, qoidalar `firestore.rules.test.mjs`; fan soni 12 → 13; «darslik yo'q sinf» testlari 6-sinfga o'tkazildi.

### Dars tablari to'liq enda; atom modeli ruscha (2026-12-18)
- Fan mavzusi sahifasida (Ingliz tili, Texnologiya va boshqalar) 3 ta tab bor, lekin tablar qatori 4 ustunga bo'lingan edi: o'ngda bo'sh joy qolardi, tanlov belgisi tor edi. Endi ustunlar soni tablar soniga teng (`--tn`), kimyo darsida 4 ta, fan mavzusida 3 ta.
- Bosh sahifadagi «Молекулярная лаборатория» (atom modeli) ruscha tanlanganda o'zbekcha qolardi: element nomi, «Qavatlar», yadro va elektron yorliqlari, 4 bosqich matni. Endi ruscha.
- Testlar: e2e `lesson-tabs.spec.mjs`, birlik `lab-i18n.test.mjs`.

### Kirish oynasida til to'g'ri belgilanadi (2026-12-18)
- Kirish va ro'yxatdan o'tish oynasida RU/EN tanlansa, `<html lang>` ham o'zgaradi (ekran o'qiydigan dastur matnni to'g'ri tilda o'qiydi) va oyna nomi yangi tilga o'tadi (avval o'zbekcha qolardi).
- Saqlangan til sahifa ochilishi bilanoq qo'llanadi, saytga kirishdan oldin ham.
- Tungi rejim tugmasi yorlig'i ruschada ham bor (avval rus tilida o'zbekcha chiqardi).

### Kimyo darslari yopildi; telefonda forma xatosi ko'rinadi (2026-12-17)
- Kimyo 6–8-sinf dars matnlari (`data-g6/7/8.js`) ochiq repodan olib tashlandi. Endi ular Firestore `books/chem-g6…g8` da va faqat saytga kirgan, tasdiqlangan foydalanuvchiga beriladi (`lib/chem-books.js`). Qurilmada versiyali nusxa saqlanadi, chiqishda o'chadi.
- Admin paneli → «Kimyo darslari (6–8-sinf)»: darslar fayllarini (data-gN.js yoki JSON) yuklash. **Publish kerak**: `firestore.rules` (yangi `books` bo'limi), keyin darslarni admin panelda bir marta yuklash.
- Sinov va ochiq demo rejimida o'ylab topilgan namuna darslar (`tests/fixtures/chem-sample.js`). Haqiqiy darslar testi: `CHEM_DIR=<papka> npm run test:unit`.
- Kirish va ro'yxatdan o'tish formasida xato xabari xato maydon ostida chiqadi, maydon qizil bilan belgilanadi va ekranga suriladi (telefonda forma pastida ko'rinmay qolardi).
- Ochiluvchi menyular, yuqori va pastki panel deyarli to'liq fonli (orqadagi matn aralashmaydi).
- E'lon uchun ruscha va inglizcha tarjima maydonlari (admin paneli); tarjima bo'lmasa o'zbekchasi chiqadi. **Publish kerak** (`settings` qoidasi).
- O'zbekcha (RU/EN tugmali) `404.html`; Telegram va boshqa ilovalar uchun Open Graph rasm va tavsif; `favicon.ico`, `robots.txt`.
- Kirish oynasida sayt mazmuni va asosiy skriptlar oldindan yuklanmaydi (kirgandan keyin yuklanadi) — sekin internetda tezroq ochiladi.
- Ro'yxatdan o'tishdagi namuna matnlar «masalan: …» ko'rinishida, och va kursiv; «Ro'yxatdan o'tish» havolasi barmoq uchun kattaroq (44 px).

### Informatika — yangi fan, 1–8-sinf (2026-12-15)
- 12-fan «Informatika» (id: `info`): «Zukko Informatika» darsliklari, 1–8-sinf, har sinfda 66 dars (jami 528 mavzu), 4 chorak.
- Mavzu nomlari uz, ru va en tillarida; har dars 1–2 sahifa (kitob sahifasi = PDF sahifasi). Mavzular kitob mundarijasidan olingan.
- `firestore.rules`: `info` fani obuna (`subs`), o‘qituvchi biriktirish (`subjects`, endi 12 tagacha), sahifa va dars yozuvlariga qo‘shildi.
- Testlar: birlik (66 dars, chorak va sahifa tartibi), e2e (1- va 7-sinf), qoidalar (`info` yozuvlari).
- PDF fayllar va dars mazmuni repoga qo‘shilmaydi: admin panelda «Darsliklar» orqali yuklanadi.

### Ingliz tili: 2-sinf 2-qism va 3-sinf (5 qism) (2026-12-14)
- «Zukko English Pathway 2» 2-qism (51–100-mavzu): «Honesty Is My Superpower» va «Kindness Changes the World» bo‘limlari. 2-sinf endi to‘liq — 5 qism, 250 mavzu.
- «Zukko English Pathway 3»: 1–5-qism, 250 mavzu — oila va odob, halollik va mehribonlik, mahalla va o‘zbek an’analari, til va madaniy meros, tabiat va Vatan.
- Mavzu nomlari kitobdagidek (inglizcha), uz/ru tarjimalari Rus tili darsliklaridagi mos mavzulardan.
- 3-sinf 1-qism PDF'ida: 11-mavzuning 2-sahifasi va 14-mavzuning 1-sahifasi yo‘q (o‘rnida boshqa sahifa nusxasi) — bu mavzularda bittadan sahifa ko‘rsatiladi; 23–24-mavzularning almashgan sahifalari to‘g‘ri tartibda bog‘landi. Tuzatilgan PDF kelsa, sahifalar qayta bog‘lanadi.
- 3-sinf 3-qismda 6-bo‘lim kitobda yana 5-sahifadan boshlanadi; saytda 255–304 deb yuritiladi (Rus tili 3-qismdagidek).
- Yangi unit test: barcha darsliklarning sahifalari takrorlanmasligi, PDF ichida bo‘lishi va tarjimalar to‘liqligi.
- Sahifa rasmlari admin paneldan («Darsliklar» → shu kitob → PDF tanlash) asl PDF'lardan yuklanadi. Firestore qoidalari o‘zgarmadi.

### 2-sinf darsliklari: San'at olami, Hayot saboqlari, Texnologiya ustaxonasi (2026-12-13)
- Tasviriy san'at (art) va Tarbiya (life) fanlariga 2-sinf kitoblari: har biri 4 bob, 40 mavzu (har mavzu 2 sahifa).
- Yangi fan «Texnologiya» (tech, 🛠️): 2-sinf «Texnologiya ustaxonasi», 4 bob, 40 mavzu.
- San'at olamida 3–4-mavzularning sahifalari darslikda aralash — to'g'ri sahifalar bog'landi.
- Firestore qoidalarida yangi fan «tech» (sahifa, dars, obuna, o'qituvchi — eng ko'pi 11 fan). Qoidalarni Firebase konsolida chop etish kerak.

### Testlar barqarorligi va CI yangilanishi (2026-12-11)
- GitHub Actions qadamlari Node 24 versiyalariga yangilandi (checkout, setup-node, setup-java, upload-artifact v5): eskirgan Node 20 ogohlantirishlari olib tashlandi.
- Ikki beqaror e2e test mustahkamlandi: darslik sahifasini klaviatura bilan kattalashtirish (sahifa qayta chizilsa qayta urinadi) va rus tiliga o'tish (matn ruschaga o'tguncha kutadi). Sayt kodi o'zgarmadi.

### Ingliz tili 2-sinf: Zukko English Pathway 2 (2026-12-11)
- «Zukko English Pathway 2» darsligi: 1, 3, 4, 5-qism (200 mavzu) — oila, odobli so‘zlar, do‘stlik, mas’uliyat, sog‘lom turmush, tabiat, O‘zbekiston, o‘zini rivojlantirish. 2-qism (51–100) PDF kelgach qo‘shiladi.
- Mavzu nomlari kitobdagidek (inglizcha), uz/ru tarjimalari; almashgan sahifa yo‘q.
- Sahifa rasmlari admin paneldan asl PDF'lardan yuklanadi.

### Test boshlash: «permission-denied» xatosi tuzatildi (2026-12-10)
- Sabab: o‘qituvchi yoki o‘quvchi qurilmasining soati server vaqtidan farq qilsa, test boshlanish/tugash vaqti noto‘g‘ri tekshirilib, Firestore urinishni rad etardi.
- Uy vazifasi, jonli test va «hozir» boshlanadigan testlarning boshlanish vaqti endi server vaqti bilan yoziladi.
- O‘quvchi tomonida holat va taymer server vaqti bo‘yicha (sayt serveri «Date» sarlavhasidan farq olinadi).
- Urinish avval yaratilgan bo‘lsa — davom ettiriladi; rad etilsa, sababi tushunarli o‘zbekcha yoziladi.

### Uy vazifasi: darslik mashqlari avtomatik tekshiriladi (2026-12-07)
- O‘qituvchi uyga berilgan darslik topshirig‘i yoniga to‘g‘ri javobni yozadi (bir nechtasi bo‘lsa «;» bilan) yoki o‘zi yangi mashq qo‘shadi.
- O‘quvchi javobni saytda yozadi; katta-kichik harf, ё/е, tinish belgilari hisobga olinmay avtomatik tekshiriladi. Javob kaliti o‘quvchiga ko‘rinmaydi (examKeys).

### Bugungi dars, fan ranglari, so'z o'yinlari (2026-12-07)
- Fan sahifasida o‘quvchi uchun «Bugungi dars» kartasi: oxirgi to‘xtagan mavzu (bir bosishda davom ettirish), bajarilmagan uy vazifasi/testlar va muddati, haftalik reytingdagi o‘rin.
- Har bir fan o‘z rangida: tugmalar, tablar, progress chiziqlari, mavzu raqamlari, so‘z kartochkalari va sahifa tepasidagi nur — fan rangida.
- Dars sahifasida 2 ta so‘z o‘yini: «Juftini top» (so‘z ↔ tarjima) va «Tezkor so‘zlar» (60 soniya). Birinchi g‘alaba +5 XP, yangi nishon «O‘yin ustasi».

### Profil va dars effektlari (2026-12-06)
- «Mening yutuqlarim» tepasida o‘quvchi profili: tanlanadigan avatar, «Zukko N-daraja» va XP chizig‘i, 🔥 ketma-ket kunlar va oxirgi 7 kun, nishon medallari.
- Darajalar nomi barcha fanlarga mos: Yangi zukko → Izlanuvchi → Bilimdon → Zukko → Donishmand → Ustoz → Akademik.
- Fan mavzusi testlari (rus, ingliz, ona tili…) ham XP beradi; 3 ta yangi nishon (Fan yulduzi, So‘z ovchisi, Zukko o‘quvchi).
- Dars sahifasida aylanadigan so‘z kartochkalari (bosilsa — tarjimasi), «Hammasini aylantirish».
- Testda to‘g‘ri javobga yulduzcha portlashi va «ketma-ket» belgisi, noto‘g‘ri javobga yengil silkinish. Yengil rejimda effektlar o‘chadi.

### Rus tili 2-sinf: 5 qism (2026-12-06)
- «Zukko Russian Pathway 2» darsligi: 5 qism, 250 mavzu — oila, odobli so‘zlar, halollik, mehribonlik, do‘stlik, mas’uliyat, sog‘lom turmush, tabiat, O‘zbekiston, o‘zini rivojlantirish.
- Mavzu nomlari kitobdagidek (ruscha) va tarjimalari (uz/en); 3-qism (149–150) va 5-qism (205) dagi almashgan sahifalar to‘g‘ri juftlandi.
- Sahifa rasmlari admin paneldan asl PDF'lardan 1500 px enlikda yuklanadi.

### Jonli test (2026-12-06)
- O'qituvchi «Testlarim»dagi istalgan test kartasida «🎮 Jonli» → sinf va har savolga vaqt (10–60 s) → doska (proyektor) ekrani: o'quvchilar qo'shilishini kutish (ismlar chiqadi), «To'liq ekran».
- Savol doskada 4 rangli variant bilan, taymer va «Javob berdi: N / M»; hamma javob bergach yoki vaqt tugagach — to'g'ri javob, variantlar bo'yicha diagramma va top-5 reyting. Oxirida shohsupa va maqtov yorliqlari.
- O'quvchi telefonida har sahifada «🎮 Jonli test — Qo'shilish» tasmasi; katta rangli tugmalar; javobdan keyin «To'g'ri! +870 ball» yoki to'g'ri javob, jami ball va o'rni.
- Ball: to'g'ri javob 500–1000 (tezroq — ko'proq), vaqt server vaqti bo'yicha o'lchanadi. Yakunda natijalar oddiy test natijasi sifatida saqlanadi (haftalik reytingga ham kiradi). Firestore qoidalari o'zgarmadi.

### Bosqichlar bo'yicha haftalik reyting (2026-12-06)
- Ball — shu hafta (dushanbadan yakshanbagacha) o'qituvchi testlari va uy vazifalarida to'plangan to'g'ri javoblar; har bir test/vazifadan eng yaxshi urinish olinadi. Barcha fanlar hisoblanadi.
- Kichiklar (1–4-sinf) o'zaro, kattalar (5–11, A/B/C) o'zaro: «⭐ Haftaning eng faol o'quvchisi», «🏫 Haftaning eng faol sinfi» (o'quvchi boshiga o'rtacha ball), top-10 o'quvchi va top-5 sinf.
- O'qituvchi: «Testlar → 🏆 Haftalik reyting» — ikkala bosqich yonma-yon, oldingi haftalarni ko'rish. O'quvchi: «Mening testlarim» sahifasida faqat o'z bosqichi, o'z o'rni va sinfi belgilangan.
- O'quvchilarga xulosa xodim saytni ochib turganda (har 10 daqiqada) yangilanadi; Firestore qoidalari o'zgarmadi.

### Uy vazifasi (2026-12-06)
- **O'qituvchi:** mavzu sahifasida «🏠 Uy vazifasi berish» (yoki «Testlar → 🏠 Uy vazifalari → Yangi uy vazifasi»: fan, darslik, mavzu). Darslik topshiriqlarining har biri uchun «Darsda / Uyga» tanlanadi — odatda oxirgi uchdan biri uyga (6 tadan 4 tasi darsda, 2 tasi uyga). Izoh, sinf (o'quvchilar), topshirish muddati, mashq vaqti va urinishlar soni.
- **Saytdagi mashqlar (avtomatik baholanadi):** mavzudan 10 ta — test savollari, «Tushib qolgan harf» va «Gap tuzish» (aralash so'zlardan). «Ko'rib chiqish» va «Boshqa mashqlar».
- **O'quvchi:** «Mening testlarim» sahifasi tepasida «🏠 Vazifalarim»: muddat (24 soatdan kam qolsa qizil), uyga berilgan darslik topshiriqlari, darsda bajarilganlar, mavzuni ochish havolasi, «Bajarish» va natija (masalan, «Bajarildi: 9/10»).
- **Kuzatish:** uy vazifasi sahifasida topshiriqlar va jadval — kim bajargani, bali, vaqti; «Yuborilganlar» tabida faqat testlar qoladi.
- Texnik: uy vazifasi `examAssign` hujjati (`hw` maydoni bilan) — javob kaliti yashirin, baholash o'qituvchi tomonida; Firestore qoidalari o'zgarmadi.

### Kichiklar rejimi, o'z bosqichi, maqtov yorlig'i (2026-12-04)
- **Kichiklar rejimi (1–4-sinf):** sinfi 1–4 bo'lgan o'quvchida avtomatik yoqiladi — katta tugmalar va javob variantlari, yorqin ranglar (mavzular yo'lidagi rangli doiralar), tavsif va «non yo'li» matnlari yashirin. Test natijasida 3 tagacha yulduzcha (90%+ — 3, 70%+ — 2, 40%+ — 1) va maqtov («Barakalla! Sen zo'rsan!», «Ofarin!»…). Profilda «Kichiklar ko'rinishi»ni o'chirish/yoqish; `?kids=1` / `?kids=0`.
- **Faqat o'z bosqichi:** 1–4-sinf o'quvchisiga fanlar halqasi va menyuda faqat boshlang'ich darsliklari bor fanlar (kimyo, Turk tili A1/A2 ko'rinmaydi), 5–11-sinfga — yuqori sinf fanlari. Admin sinfga alohida daraja biriktirgan fan baribir ko'rinadi.
- **Maqtov yorlig'i:** test reytingida «🎖 Maqtov yorliqlari (1–3-o'rin)» — A4 yotiq varaqlar (oltin/kumush/bronza ramka, medal, ism, natija va vaqt, sana, o'qituvchi imzosi joyi); «Chop etish / PDF».

### Bosqichlar: boshlang'ich (1–4) va yuqori (5–11) sinflar (2026-12-04)
- Fan sahifasidagi sinf tanlagich ikki guruhda: «Boshlang'ich sinflar (1–4)» va «Yuqori sinflar (5–11)». A/B/C darajali kitoblar (masalan, Turk tili A1, A2) yuqori sinflar qatorida.
- Fan ochilgandagi «Qaysi sinf?» oynasida sinflar shu ikki bo'limda.
- O'qituvchi panelida (Natijalar, Obunalar) sinf filtrlari yonida «Boshlang'ich» va «Yuqori» tugmalari — bir bosishda butun bosqich (ikkalasidan ham o'quvchi bo'lsa chiqadi).
- Test yuborishda sinflar ro'yxati guruhlangan.

### Test reytingi: tez va to'g'ri yechganlar (2026-12-04)
- O'qituvchi yuborgan testda «🏆 Reyting»: ko'p to'g'ri javob bergan yuqorida, teng bo'lsa — tezroq yechgan. Birinchi uchtalik shohsupada (🥇🥈🥉), qolganlar ro'yxatda, har birida to'g'ri javoblar soni va sarflangan vaqt.
- Test yuborishda «Reytingni o'quvchilarga ko'rsatish» (standart yoqilgan); monitoringda istalgan payt «O'quvchilardan yashirish / ko'rsatish». O'quvchi natijasida o'z o'rni («Siz 5-o'rindasiz, 7 kishidan») va reyting; test kartasida medal va o'rin.
- Reyting o'qituvchi sahifani ochganda (yoki fon rejimida) natijalar baholanishi bilan yangilanadi; urinishlar bir nechta bo'lsa eng yaxshisi olinadi.
- Mavzu (hikoya) sahifasida xodimlar uchun «🏆 Sinfga musobaqa — Test tuzib yuborish»: shu mavzu savollaridan 10 talik test (oson/o'rtacha/qiyin) tuziladi va darhol yuborish oynasi ochiladi. Test ishlayotgan o'quvchida «📖 Matnni ochish» havolasi (hikoyani yangi oynada o'qish).
- Test oynalari (modal) orqasidagi sahifa endi ko'rinmaydi.

### Panelda qidiruv (2026-12-03)
- O'qituvchi/admin panelidagi o'quvchilar ro'yxati (Natijalar, Arizalar, Obunalar) va o'qituvchilar ro'yxati tepasida qidiruv maydoni: ism, login, sinf (o'qituvchilarda — biriktirilgan fan) bo'yicha yozilganda ro'yxat darhol saralanadi.
- Bir nechta so'z bilan qidirish mumkin, katta-kichik harf va tutuq belgisi (ʻ ’ ') farq qilmaydi; nechta topilgani ko'rsatiladi, hech kim topilmasa xabar chiqadi; Esc — tozalash. Yozilgan so'z bo'lim almashtirilganda ham saqlanadi.
- Panel formalaridagi maydonlar «Kino daftar» uslubiga moslashdi.

### Ilova sifatida o'rnatish va internetsiz ishlash (2026-12-02)
- Saytni telefon (va kompyuter) ekraniga ilova qilib o'rnatish mumkin: Android/Chrome'da «O'rnatish» tugmasi, iPhone'da qisqa ko'rsatma («Ulashish» → «Bosh ekranga qo'shish»).
- Taklif oynachasi telefonda, kirgandan keyin va ikkinchi tashrifdan boshlab bir marta chiqadi; «Keyinroq» — 14 kun ko'rsatilmaydi. Profil sahifasida doimiy «Telefonga ilova qilib o'rnating» kartasi (o'rnatilgandan keyin yashirinadi).
- Internetsiz: sayt fayllari service worker keshida, darslar va darslik sahifalari Firestore'ning qurilmadagi keshida — avval ochilgan darslar internet bo'lmaganda ham ochiladi. Ulanish butunlay bo'lmasa — «Internet yo'q» sahifasi.
- Manifest yangilandi: qisqa nom «Zukko», tez havolalar (Fanlar, Testlar), yotiq holatda ham ishlaydi (planshetda kitob ko'rinishi).

### Admin: o'qituvchilar ro'yxati qayta tuzildi (2026-12-02)
- Jadval o'rniga har bir o'qituvchi alohida kartada: ism-familiya, ostida login va parol, yonida «Yangi parol» / «O'chirish».
- Fanlar ochiladigan ro'yxatda: yopiq holatda tanlangan fanlar ko'rinadi, ochilganda belgilash katakchalari (o'zgarish darhol saqlanadi va sarlavha yangilanadi).
- Telefonda ism harflarga bo'linib ketmaydi; tugmalar keng, fanlar ikki ustunda.

### «Kino daftar» uslubi butun saytda (2026-12-02)
- Kimyo bosh sahifasi: qo'lyozma yorliq, sarlavhaning ikkinchi qatori marker chizig'i bilan, 3D laboratoriya oynasi katakli shisha varaqda.
- Test natijasi: halqa 0 dan to'ladi, foiz sanaladi, natijaga qarab izoh («Zo'r natija!», «Yaxshi!»…); 70% va undan yuqori bo'lsa qisqa uchqunlar (yengil rejimda chiqmaydi). 50% dan past natijada halqa to'q sariq.
- Testlar markazi, dars sahifasi, admin va o'qituvchi panellari: katta harfli keng yorliqlar oddiy yozuvga, bo'lim nomlari qo'lyozmaga o'tdi; sahifa sarlavhasidagi belgi chiziqli; jadval qatorlari ajralib turadi.
- Tuzatish: Kimyo bo'limida 1101–1600px kenglikda sarlavha (menyu) ekrandan chiqib ketardi — qidiruv belgi ko'rinishiga o'tadi (bosilganda kengayadi), menyu ixchamlashdi.

### Yangi dizayn: «Kino daftar» (2026-12-02)
- Kirish oynasi: chapda logotip va «Xush kelibsiz!», o'ngda daftar varag'i ko'rinishidagi ixcham forma (tungi/kunduzgi tugma, UZ/RU/EN, e'lon, ko'z tugmasi, «eslab qolish», Google, ro'yxatdan o'tish — hammasi joyida); telefonda ustma-ust.
- Yuklanish oynasi: logotip markazda, atrofida aylanuvchi nur.
- Fan tanlash: fanlar aylanuvchi 3D halqada (strelka, sudrash, klaviatura). Kartada faqat fan nomi; fan bosilgach sinf tanlanadi (o'quvchi — to'g'ridan-to'g'ri o'z sinfiga).
- Fan sahifasi: mavzular yo'li (tugatilganlar belgilanadi, joriy mavzu ajralib turadi), «Boshlash/Davom ettirish» tugmasi va o'zlashtirish halqasi.
- Darslik sahifalari: kitob ko'rinishi — kompyuterda yonma-yon ikki sahifa, telefonda bitta; varaqlash va kattalashtirish.
- Shriftlar: Unbounded (sarlavha), Manrope (matn), Caveat (qo'lyozma izohlar). Orqa fonda fan rangiga moslashuvchi yengil nur.
- Tezlik: fon ekranning 1/6 o'lchamida, faqat kirish va fan tanlashda harakatlanadi, sahifa yashirilsa to'xtaydi. Kuchsiz yoki sekin qurilmada (kadr tezligi past bo'lsa ham) avtomatik yengil rejim: harakat, xiralashtirish va aylanuvchi nurlar o'chadi. `?gfx=lite` / `?gfx=hq` — majburlash, `?kino=0` — eski ko'rinish.

### Yangi manzil: zukko-akademiya.github.io (2026-12-01)
- GitHub tashkiloti `zukko-akademiya` deb qayta nomlandi; sayt endi https://zukko-akademiya.github.io/ manzilida.
- Sarlavha, ilova nomi (manifest) va pastki yozuvdan «Kimyo» olib tashlandi — sayt endi barcha fanlar uchun.

### Yangi fanlar: Ona tili va O'qish savodxonligi (2026-12-01)
- «Ona tili» (📝): 2-sinf, 3-qism — 13–20-mavzular (fanlar, kasblar va so'z turkumlari).
- «O'qish savodxonligi» (📖): 2-sinf, 3-qism — 3 bo'lim, 27 mavzu (ertaklar, buyuklar, milliy an'analar).
- Ikkalasi o'zbek tilidagi fan (tongue: uz): mavzular darslik sahifalariga bog'langan; Firestore qoidalarida yangi fanlar (sahifa, dars, obuna, o'qituvchi — eng ko'pi 10 fan).

### Yangi: o'qituvchi ovozi bilan talaffuz (2026-12-01)
- Admin yoki shu fan o'qituvchisi dars mazmunidagi har bir so'z va gapni 🎙 tugmasi bilan o'z ovozida yozadi (10 soniyagacha), tinglab ko'rib saqlaydi yoki o'chiradi; «Yozilgan: N / M» hisoblagichi.
- O'quvchilar 🔊 da avval o'qituvchi yozuvini eshitadi — qurilmada turkcha ovoz bo'lmasa ham; testdagi «tinglab topish» savollari ham shu yozuvlar bilan.
- Qurilmada shu tilning ovozi bo'lmasa va yozuv yo'q bo'lsa, 🔊 yashiriladi (noto'g'ri, inglizcha talaffuz berilmaydi) va qisqa izoh chiqadi.
- Firestore: `audio/<fan>-<sinf>-<qism>-<mavzu>` (yozish — admin yoki fan o'qituvchisi; o'qish — dars mazmuni bilan bir xil).

### Tuzatish: Turk tili talaffuzi (2026-12-01)
- Turkcha so'z va gaplar 🔊 tugmasi hamda «tinglab topish» test savollarida turk ovozi (tr-TR) bilan o'qiladi (avval ingliz ovozi ishlatilardi).

### Tuzatish: Turk tili uchun Firestore qoidalari (2026-12-01)
- Darslik sahifalari, dars mazmuni, obuna va o'qituvchiga biriktirish qoidalarida «tur» fani ruxsat etildi (avval sahifa yuklash «Missing or insufficient permissions» bilan to'xtardi).

### Yangi fan: Turk tili (2026-12-01)
- «Yeni İstanbul» darsliklari: A1 (Başlangıç + 6 ünite, 25 mavzu) va A2 (6 ünite, 24 mavzu); har ünite — A, B, C bo'limlari va takror, darslik sahifalari bilan.
- Turk tilida «sinf» o'rniga daraja yoziladi (A1, A2): fan sahifasi, menyu, kartochkalar, admin darslik ro'yxati, sinflar uchun darslik darajasi, «Saytdagi testlardan».

### Google (Gmail) orqali ro'yxatdan o'tish (2026-11-30)
- Kirish va ro'yxatdan o'tish oynasida «Google (Gmail) bilan kirish». Birinchi kirishda anketa: familiya-ism, «o'quvchiman» (sinf tanlanadi) yoki «o'qituvchiman» (fanlar belgilanadi).
- O'quvchi darhol kiradi (bepul mavzular; pullik — obuna bilan). O'qituvchi so'rovi admin paneli → «Arizalar»ga tushadi; admin fanlarni tekshirib «O'qituvchi qilish»ni bosadi.
- Telefon raqami (SMS) orqali kirish qo'shilmadi: Firebase'da u faqat pullik tarifda.
- Firestore qoidasi: o'zi faqat o'quvchi yoki o'qituvchi so'rovi yarata oladi; rol, obuna va fanlarni faqat administrator beradi. **Firebase konsolida Google kirishni yoqish va qoidalarni yangilash kerak.**

### O'quvchiga faqat obuna berilgan fanlar (2026-11-26)
- O'quvchiga «Fanlar» menyusi, fanlar sahifasi va bosh sahifada faqat admin obuna bergan fanlar ko'rinadi (faol yoki tugagan — tugaganda uzaytirish xabari bilan); boshqa fan manziliga kirsa o'z faniga qaytariladi. Hech qaysi fanga obunasi yo'q o'quvchi hamma fanlarning bepul mavzularini ko'radi.

### Sinflar uchun darslik darajasi (2026-11-26)
- Admin paneli → «📚 Sinflar uchun darslik darajasi»: har sinf va fan uchun qaysi sinf darsligi ochilishini belgilash (masalan, 5-SINF → rus tili 3-sinf darsligi). O'quvchiga o'sha darslik darslari, sahifalari va testlari ochiladi; belgilanmasa — o'z sinfi. **Firebase konsolida qoidalarni yangilash kerak.**

### Fan o'qituvchilari uchun tuzatishlar (2026-11-26)
- O'qituvchiga faqat biriktirilgan fan(lar) ko'rinadi: «Fanlar» menyusi, fanlar sahifasi, test tahriridagi fan ro'yxati; boshqa fan sahifasiga kirsa o'z faniga qaytariladi.
- O'qituvchi paneli: kimyodan boshqa fan o'qituvchilariga ham o'quvchilar ro'yxati — fan obunachilari (faol / tugagan, qolgan kun), «Barcha o'quvchilar», sinf bo'yicha saralash, o'qituvchi testlari natijalari (soni va o'rtacha %). Bir nechta fan biriktirilgan o'qituvchi fanni almashtiradi.
- Test yuborishda «⭐ <Fan> obunachilari» guruhi.
- «Saytdagi testlardan»: bitta yuklanmagan mavzu butun jarayonni «ruxsat yo'q» bilan to'xtatmaydi; Firestore qoidasi yo'q dars hujjatiga «topilmadi» qaytaradi. **Firebase konsolida qoidalarni yangilash kerak.**

### Word, PDF va matndan test yuklash (2026-11-25)
- «📄 Word, PDF, Excel yoki CSV dan»: .docx o'qiladi (tashqi kutubxonasiz) — «1. Savol / A) … D) …», bir qatordagi javoblar, Word avtomatik raqamlash, jadval ko'rinishidagi testlar, 1/2-variant sarlavhalari, pastki/yuqori indeks (H₂O, x²), formulalar va rasmlar.
- To'g'ri javob: «Javoblar: 1-A, 2-C…» kaliti (variantlar bo'yicha ham), javob oldidagi * yoki +, yoxud qalin / sariq / rangli / tagiga chizilgan javob. Topilmasa savol ⚠️ bilan belgilanadi va to'g'ri javob tanlanmaguncha test saqlanmaydi.
- Matnli PDF (pdf.js bilan); skanerlangan PDF haqida tushuntirish chiqadi.
- «📋 Matndan joylash»: Word'dan nusxa olib to'g'ridan-to'g'ri joylash.
- Ikki ustunli PDF (chapda 1–10, o'ngda 11–20) va yonma-yon variant kalitlari; «1. Б — izoh» ko'rinishidagi kalit.
- Savolda 2–4 ta javob varianti (A–B … A–D): tahrirlashda javob qo'shish / olib tashlash, Excel'da C/D ustunlari bo'sh qolishi mumkin.

### Testga savollarni tez qo'shish (2026-11-25)
- «📚 Saytdagi testlardan»: o'qituvchi fan, sinf, qism va mavzularni belgilaydi, oson/o'rtacha/qiyin sonini tanlaydi — savollar saytdagi test bazasidan (kimyo) va yuklangan dars mazmunidan (boshqa fanlar) avtomatik qo'shiladi; 1 va 2-variantga takrorlanmaydigan alohida savollar.
- «📊 Excel yoki CSV dan»: Savol · A · B · C · D · To'g'ri javob · Daraja · Variant ustunli jadvalni yuklash (.xlsx va .csv; tashqi kutubxonasiz). Xato qatorlar sababi bilan ko'rsatiladi; «⬇️ Excel namunasi» yuklab olinadi.

### O'qituvchi yuboradigan testlar (2026-11-25)
- O'qituvchi: test bazasi (yaratish, tahrirlash, nusxa, o'chirish), 1/2-variant, savol darajasi, A–D javoblar, rasm va formula (`H_2O`, `x^2`), ko'rib chiqish; sinf yoki tanlangan o'quvchilarga yuborish (vaqt, sana oralig'i, urinishlar soni).
- O'quvchi: 🔔 real vaqt bildirishnomasi, ogohlantirish va «Boshlash», server vaqti bo'yicha taymer, har javobda avtomatik saqlash, internetsiz rejimda qurilmada saqlab keyin yuborish, vaqt tugaganda avtomatik yakunlash, har o'quvchiga alohida tartib.
- Baholash o'qituvchi brauzerida (javob kaliti o'quvchiga yuborilmaydi); natija ranglari: 80–100% yashil, 70–79% sariq, 70% dan past qizil.
- Monitoring: kim boshlagan/ishlayapti/yakunlagan, sinf o'rtachasi, eng ko'p xato qilingan savollar, to'g'ri javoblarni ochish, testni erta yopish, qayta ishlashga ruxsat; Excel (CSV) va PDF eksport.
- Firestore qoidalari: muddatdan keyin javob qabul qilinmaydi, natijani faqat testni yuborgan o'qituvchi yozadi. **Firebase konsolida qoidalarni yangilash kerak.**

### Darslik sahifalari tiniqroq (2026-11-25)
- Admin panel PDF sahifalarini 900 o‘rniga 1500 piksel enlikda saqlaydi (hajm chegarasidan oshsa sifat, keyin o‘lcham avtomatik pasayadi). Yangi sifat uchun darsliklarni qayta yuklash kerak.

### Rus tili 3-sinf: 5 qism (2026-11-24)
- «Zukko Russian Pathway 3» darsligi: 5 qism, 250 mavzu — oila va odob, yaxshi so‘zlar, halollik, mehribonlik, mahalla, an’analar, til va bilim, madaniyat, tabiat va sog‘lom hayot, Vatan va kelajak.
- Har mavzuda dars mazmuni (uz/ru/en), darslik sahifalari va test; 1-qismdagi almashgan sahifalar to‘g‘ri juftlandi.

### Ingliz tili 1-sinf: 2–5-qismlar (2026-11-24)
- «Zukko English Pathway 1» darsligining 2–5-qismlari: 200 ta yangi mavzu (51–250) — maktab, tana va salomatlik, hayvonlar, tabiat, ovqat va ranglar, kasblar, jamoa, odob va xavfsizlik.
- Har mavzuda dars mazmuni (uz/ru/en), darslik sahifalari va 3 darajali test.

### Firestore qoidalari: ko‘p qismli darsliklar (2026-11-23)
- Darslik sahifalari va dars mazmuni uchun qism raqami 10 gacha, mavzu raqami 600 gacha ruxsat etiladi (rus tili 5-qismi uchun kerak; darslik sahifalaridagi mavzu raqami cheklovi ham tuzatildi). **Publish kerak**.

### Matematika 1-sinf: o‘zbek tilidagi darslik, 3 qism (2026-11-23)
- Inglizcha 1-qism o‘rniga «Zukko Matematika» o‘zbekcha darsligi: 1–3-qism, 150 mavzu (narsalar va guruhlash, 1–10 sonlar, 10 ichida qo‘shish-ayirish, 11–20 sonlar, o‘nlikdan o‘tib hisoblash, 100 gacha sonlar).
- Har mavzuda dars mazmuni (uz/ru/en), darslik sahifalari va 10 savollik test (3 oson, 4 o‘rtacha, 3 qiyin).

### Rus tili 1-sinf: 5-qism (2026-11-23)
- 50 ta yangi mavzu (201–250): «Моё сообщество и мир» va «Хорошие манеры, безопасность и счастливая жизнь». Har birida dars mazmuni (uz/ru/en), darslik sahifalari va 3 darajali test.
- Fan sahifasida 5-qismga tez o'tish tugmasi, testlar markazida 5-qism guruhi.

### Yangi fanlar: Tasviriy san'at, Jismoniy tarbiya, Tarbiya (2026-11-23)
- 1-sinf darsliklari: «Zukko San'at olami», «Zukko Sport olami», «Zukko Hayot saboqlari» — har birida 40 mavzu, dars mazmuni (uz/ru/en), darslik sahifalari va 3 darajali test.
- Bu fanlar o'zbek tilida: test savollari darslik asosida tuzilgan (har darsda 3 oson, 4 o'rtacha, 3 qiyin); xavfsizlik mavzularida to'g'ri javob — har doim xavfsiz xatti-harakat.
- Obuna, o'qituvchiga biriktirish va Firestore qoidalari yangi fanlarni qo'llaydi (**Publish kerak**).

### Rus tili 1-sinf: 2-, 3- va 4-qismlar (2026-11-23)
- 150 ta yangi mavzu (51–200): «Моя школа», «Моё тело и здоровье», «Животные вокруг меня», «Природа вокруг меня», «Еда, цвета и предметы», «Люди и профессии». Har birida dars mazmuni (uz/ru/en), darslik sahifalari va 3 darajali test.
- Mavzu raqamlari kitobdagidek davom etadi; bepul mavzular faqat 1-qism boshidagilar. Fan sahifasida qismlarga tez o'tish tugmalari, testlar markazida qismlar bo'yicha guruhlash.
- Darslikdagi almashib qolgan sahifalar (58, 94, 95-mavzular) to'g'ri tartibda ko'rsatiladi.

### Fan testlari: kimyodagi kabi 3 darajali savollar va testlar markazi (2026-11-23)
- Matematika, ingliz va rus tili darsining testi endi 10 savol: **3 oson, 4 o'rtacha, 3 qiyin** (avval 5 ta tayyor savol).
- Savollar dars mazmunidan tuziladi: oson — so'zning ma'nosi, rasmga mos so'z; o'rtacha — ma'nosiga mos so'z, gap tarjimasi, darsdagi tayyor savollar; qiyin — 🔊 tinglab so'z yoki gapni topish, gapni to'ldirish. Variantlar har safar aralashadi.
- Har fanga **testlar markazi** (`#s/<fan>/<sinf>/test`): mavzularni tanlash, savollar soni (10/20/30/50), qiyinligi (aralash 3:4:3, oson, o'rtacha, qiyin), mashq yoki imtihon rejimi. Obunasiz faqat bepul mavzular tanlanadi.
- Fan sahifasida «✅ Testlar markazi» tugmasi; boshqa fan ochilganda menyudagi «Testlar» shu fanning testlar markaziga olib boradi, kimyo bo'limlari yashiriladi.
- Natija foizda saqlanadi; 70% va undan yuqori — ⭐ (eski natijalar foizga aylantiriladi).

### Fan tanlash oynasi (2026-11-18, ADR-0008 4-bosqich)
- Kirgandan keyin «Qaysi fanni o'rganamiz?» oynasi: fanni tanlab, «Davom etish» bilan tasdiqlanadi. Bosh sahifa (logotip) tanlangan fanga olib boradi, sarlavhada shu fan nomi.
- Menyu fanga moslashadi: kimyo bo'limlari (sinflar, testlar, 3D laboratoriya, davriy jadval, darslik) faqat kimyoda; boshqa fanlarda telefon menyusida «Fanlar».
- «⇄ Fanni almashtirish»: Fanlar menyusida, fan sahifasida, kimyo bosh sahifasida va «Fanlar» sahifasida. O'qituvchi faqat o'ziga biriktirilgan fanlardan tanlaydi (bitta bo'lsa — avtomatik).
- Kimyo bosh sahifasi endi `#kimyo` manzilida ham. Bosh sahifa va «Fanlar» sahifasida fan nomi ko'rinmaydi, faqat fan tanlanganda.
- Kirish oynasi va sahifa nomi: «Kimyo, 6–8-sinf» o'rniga barcha fanlar.
- Tanlash oynasi jonli: salomlashuv (ism bilan), har fanning raqamlari (darslar, 3D tajribalar, mavzular), suzuvchi belgilar, tanlaganda effekt; harakatni kamaytirish sozlamasida animatsiyalar o'chadi.
- Obuna oynasi xodimga chiqmaydi: admin uchun hammasi ochiq, o'qituvchiga biriktirilmagan fanda «Bu fan sizga biriktirilmagan» izohi.

### 1-sinf fanlari: kimyo darsi kabi dars sahifalari (2026-11-17, ADR-0008 3-bosqich)
- Matematika, ingliz va rus tili 1-sinf mavzularida 3 tab: **Dars mazmuni** (maqsad, asosiy fikrlar, yangi so'zlar kartochkalari va gaplar 🔊 talaffuz bilan, darslikdagi topshiriqlar), **Darslik** (sahifalar), **Test** (5 savol, natija ⭐ bilan).
- Dars mazmuni uch tilda (o'zbek, rus, ingliz) — sayt tiliga qarab ko'rsatiladi.
- Admin paneli → "Darsliklar": har bir darslik uchun dars mazmuni JSON faylini yuklash ustuni. Mazmun Firebase'da himoyalangan (`lessons/…`), ruxsat — darslik sahifalari bilan bir xil. **Publish kerak**.
- Mavzu nomlari darslikning o'zidan tekshirilib tuzatildi (rus tili 6–50, matematika 45–50); ingliz tili 43–44-mavzu sahifalari darslikdagi tartibga moslandi.
- Telefonda admin paneli: yashirin fayl tanlagich sahifani kengaytirib yubormaydi.

### Uch tilli sayt: o'zbek, rus, ingliz (2026-11-17)
- Sarlavhada va kirish oynasida **RU** tugmasi; tanlov saqlanadi (`zk_lang`), `html lang="ru"`.
- Interfeys to'liq ruscha: menyular, bosh sahifa, fanlar, obuna oynasi, "Mening natijalarim" (darajalar, nishonlar), o'quv markazi, sertifikat, davriy jadval (118 element nomi, oilalar), 3D tajriba boshqaruvi, o'qituvchi va admin panellari, davomat, haftalik reyting.
- Kimyo dars mazmuni, darslik sahifalari va tajriba izohlari hozircha o'zbek/ingliz tilida; rus tilida o'zbekchasi ko'rsatiladi (keyingi bosqichda tarjima qilinadi).
- Yangi e2e test: `lang-ru.spec.mjs`.

### Fanlar: darslik sahifalari Firebase'da, himoyalangan (2026-11-17, ADR-0008 2-bosqich)
- Admin paneli → "Darsliklar (fanlar)": administrator darslik PDF'ini tanlaydi, brauzer har bir sahifani rasmga aylantirib (pdf.js) Firebase'ga yuklaydi (`content/<fan>-<sinf>-<qism>-<sahifa>`). Noto'g'ri fayl rad etiladi; jarayon ko'rsatiladi.
- Mavzu sahifasida darslikning 2 sahifasi (kattalashtirish bilan). Bepul mavzular (har sinfda dastlabki N ta) hammaga, qolganlari — shu fan obunasi bilan; yopiq mavzularda 🔒 va obuna oynasi.
- `firestore.rules`: sahifani faqat birma-bir o'qish; ruxsat — admin, shu fan o'qituvchisi, bepul mavzu yoki fan obunasi (server vaqti bo'yicha). Firebase bepul tarifida ishlaydi. **Publish kerak**.

### Zukko Akademiyasi: ko'p fanli platforma asosi (2026-11-17, ADR-0008)
- Fanlar: Kimyo (mavjud), Matematika, Ingliz tili, Rus tili (1–11-sinf). Menyuda "Sinflar" kabi ochiladigan "Fanlar" ro'yxati; har bir fanning o'z oynasi (`#s/<fan>`), unda faqat bitta sinf: o'quvchiga — o'z sinfi (profildagi sinfdan), admin/o'qituvchi sinfni tanlaydi. Bosh sahifada fanlar bo'limi; sarlavhada joriy fan nomi.
- 1-sinf, 1-qism darsliklari mundarijasi (har birida 50 mavzu, o'zbekcha tarjimasi bilan): English Pathway 1, Russian Pathway 1, Mathematics Grade 1. Darslik sahifalari va mashqlar — keyingi bosqichda (Firebase'da, himoyalangan).
- Admin o'qituvchiga fan(lar) biriktiradi; o'qituvchi faqat o'z fani natijalarini ko'radi (kimyo natijalari — faqat kimyo o'qituvchisi va admin).
- Obuna har fanga alohida (`users.subs`); "Obunalar" tabida fan tanlanadi. Eski kimyo obunalari amal qilaveradi.
- `firestore.rules`: `subs`, `subjects` tekshiruvi, `teacherOf()`. **Publish kerak**.

### Yangi nom: Zukko Akademiyasi (2026-11-17)
- Platforma nomi "Zukko Akademiyasi" (foydalanuvchi tanlovi; kelajakda matematika, ingliz tili, rus tili qo'shiladi). Sarlavha, kirish oynasi, sahifa nomi, ilova (manifest), sertifikat va login varaqalarida. Kimyo — joriy fan sifatida sarlavhada qoladi; Zukko Xalqaro Maktabi pastki qismda. Manzil o'zgarmadi.
- Kuchsiz grafikali kompyuterlarda bosh sahifadagi "3D modelni ko'rish" tugmasi to'q fonda yaxshi o'qiladi.

### O'qituvchi faqat kuzatadi (2026-11-17)
- Foydalanuvchi qarori: "oqituvchilarda oquvchi qoshish imkoni bulmasin u faqat nazorat qila olsin xolos".
- O'qituvchi panelida o'qituvchi uchun faqat "Natijalar" (o'quvchi tafsiloti, CSV eksport). O'quvchi qo'shish, arizalar, sinf kodlari, parollarni ko'rish/tiklash, login varaqalari va o'chirish faqat administratorda.
- `firestore.rules`: foydalanuvchi yaratish/o'zgartirish/o'chirish, parollar va sinf kodlari — faqat administrator; o'qituvchi profillar va natijalarni o'qiydi xolos. **Publish kerak**.

### Obuna qoidasi: har sinfda dastlabki mavzular bepul (2026-11-17)
- Foydalanuvchi aniqlashtirdi: har bir sinfda dastlabki mavzular (standart 3 ta; admin "Sayt sozlamalari"da 0–50 oralig'ida o'zgartiradi) — darsi, 3D tajribasi, testi va darslik sahifalari bilan — bepul. Qolganlari obuna bilan. O'qituvchi va admin uchun hammasi ochiq.
- 3D tajriba bepul darsga bog'langan bo'lsa ochiq. Testlar sahifasida yopiq mavzular 🔒 belgisi bilan tanlanmaydi. Darslik bepul mavzular sahifalarigacha ochiq. Ro'yxatlar, bosh sahifa va dars yon panelida yopiq darslarda 🔒 bor.
- `firestore.rules`: `settings/site.freeN` (butun son, 0–50) — **Publish kerak**.

### O'quvchilar obunasi — 1-bosqich (2026-11-17, ADR-0007)
- Pullik qismlar (3D laboratoriya, testlar va imtihon, 7–8-sinf darslari, darslik sahifalari) obunasiz o'quvchiga "obuna bilan ochiladi" oynasi bilan yopiq. Oynada tariflar, narxlar va to'lov yo'riqnomasi bor. Bepul: 6-sinf dars matni, davriy jadval, bosh sahifa, profil.
- Admin: o'qituvchi panelida "Obunalar" tabi (o'quvchiga yoki butun sinfga oylik / choraklik / o'quv yili obunasi, to'xtatish); "Sayt sozlamalari"da narxlar va to'lov ma'lumoti.
- `firestore.rules`: obunani faqat administrator beradi, maydonlar shakli tekshiriladi; **Firebase Console'da Publish qilish kerak**.
- `lib/sub.js` + unit testlar, qoidalar testlari, e2e testlar. Profil sahifasida obuna holati.

### Tezlik: kerak bo'lganda yuklash, darslik rasmlari, sakrashsiz sahifa (2026-11-17)
O'lchov (sekin 4G, 4× sekinlashtirilgan telefon protsessori, bitta o'lchov):
| | Oldin | Keyin |
|---|---|---|
| Bosh sahifa ochilishi (LCP) | 7.3 s | 3.9 s |
| Birinchi kirishda yuklanadigan hajm | 811 KB, 48 so'rov | 253 KB, 27 so'rov |
| Sahifa sakrashi (CLS) | 0.21 | 0.005 |
| Darsning "Darslik sahifalari" tabi (2 sahifa) | ~780 KB | ~180 KB |

- 3D (three.js + tajribalar), testlar bazasi, darslik tarjimasi, davriy jadval va o'qituvchi/admin panellari faqat kerak bo'lganda yuklanadi (`window.ZKLazy`); yuklanayotganda "Yuklanmoqda…", xato bo'lsa "Qayta urinish". Tez internetda 3D bo'sh paytda oldindan tayyorlanadi (trafikni tejash rejimida emas).
- Tajribalar ro'yxati alohida kichik `lab-meta.js` da (`node tools/build-lab-meta.mjs`; eskirsa unit test yiqiladi).
- Darslik rasmlari har bir sahifa alohida fayl (`pages/p/`), o'lchami ko'rsatilgan.
- Kuchsiz/dasturiy grafikali kompyuterlarda bosh sahifa 3D o'zi boshlanmaydi ("3D modelni ko'rish" tugmasi).
- Telefonda kartalarda shisha xiralash o'chirildi (sarlavha va pastki menyuda qoldi) — aylantirish silliqroq.
- Admin panelidagi bo'sh kartalarda "—" o'rniga tushuntirish.

### Ikkinchi tekshiruv tuzatishlari (2026-11-17, 4 ta mustaqil agent: dizayn, qulaylik, kod/xavfsizlik, tezlik)
- Dizayn: ikonkali sarlavhalar ikkinchi qatorda ikonka ostiga tushmaydi; "Mening yutuqlarim"da takror karta olib tashlandi; testlar tugmasi brend rangida, qiyinlik tugmalari telefonda bir tekis; sinf kartalari progressi bir chiziqda; telefonda lab kartalari; tungi rejimdagi eski ko'k/binafsha qoldiqlar; shriftlar bir xil; pastki menyuda "Profil"; davriy jadval planshetda to'liq; testlar ro'yxati va bog'liq darslarda bo'lim ranglari.
- Qulaylik: test sozlamalari qayta chizilganda fokus o'sha tugmada qoladi; xato xabari e'lon qilinadi; foydalanuvchi menyusi `aria-expanded` va Escape; burger Escape; o'qituvchi tablari holati; XP vidjeti nomi; kirish oynasi nomi tilga mos, fokus halqasi aniq; qidiruvdan Tab bilan chiqishda fokus yo'qolmaydi; mayda matnlar kontrasti; 3D vaqt chizig'i va radio tugmalar kattaroq; iOS'da maydon fokusda kattalashmaydi.
- Testlar: progress-sync testi aynan ochilgan darsni kutadi (tez almashganda oraliq sahifa o'tkazib yuborilardi).

### Qulaylik (klaviatura, ekran o'quvchi) va dizayn tozalash (2026-11-17, mustaqil agentlar tekshiruvi)
- Klaviatura: "Asosiy qismga o'tish" havolasi; dars tablari ARIA tablist (strelka fokusni siljitadi, Enter tanlaydi); test variantlari radiogroup, javob natijasi e'lon qilinadi; qidiruv combobox; mobil menyu va sinflar menyusida fokus va Escape.
- Oynalar (kirish, 3D tajriba, darslik sahifasi): fokus ichkarida aylanadi, orqadagi sayt `inert`; sahifa kattalashtirishda "Yopish" tugmasi.
- Sahifa almashganda sarlavha `document.title` ga yoziladi va e'lon qilinadi; dars raqami ekran o'quvchiga "5-dars:" deb o'qiladi.
- 3D tajriba boshqaruvlari nomlangan, vaqt chizig'i strelka bilan boshqariladi, ijro/pauza holati bildiriladi; "kamroq harakat" sozlamasida avtomatik ijro yo'q.
- Kontrast: kulrang matn tokeni to'qlashtirildi, pastki menyu, davriy jadval (tungi rejim) va boshqa joylar 4.5:1 ga yetkazildi.
- Dizayn: sahifa sarlavhalari (sinflar, testlar, lab, jadval, profil, o'qituvchi, admin) Shisha 2.0 uslubida; o'qituvchi va admin panellari binafsha o'rniga brend teal; davriy jadval katakchalarida matn kesilmaydi; profildagi takror bloklar olib tashlandi; footer qisqa sahifalarda pastda; footer, lab qo'llanma va jadval aksentlari yangi palitrada; katta monitorlarda kontent kengligi chegaralandi.

### Xavfsizlik va ma'lumot xavfsizligi tuzatishlari (2026-11-16, mustaqil audit natijasi)
- Firestore qoidalari: o'qituvchi faqat o'quvchi profiliga tegishli parol yozuvini yarata/yangilay oladi; natija hujjati tekshiriladi (faqat ma'lum maydonlar, sonlar — son, chegaralar bilan); o'chirib qo'yilgan foydalanuvchi natija yoza olmaydi. **Firebase Console'da qoidalarni "Publish" qilish kerak.**
- O'qituvchi va admin panelida o'quvchi natijalari songa aylantirilib chiqariladi; CSV eksportida `= + - @` bilan boshlangan katakchalar zararsizlantiriladi.
- Natijalarni sinxronlash: server o'qish xatosi "natija yo'q" deb qabul qilinmaydi, server nusxasi o'qilmaguncha ustidan yozilmaydi; mahalliy va server nusxalari birlashtiriladi; internetsiz chiqishda ogohlantirish va shu foydalanuvchi uchun zaxira (keyingi kirishda yuboriladi).
- Yuklovchi: bitta 3D fayl yuklanmasa ham sayt ochiladi; ilova ishga tushmasa — "Qayta yuklash" kartasi.

### Ko'rinadigan xatolar (2026-11-16)
- Planshetda (761–960px) header ekrandan chiqib ketmaydi.
- Dars tabi almashganda 3D sahna to'xtatiladi (yashirin animatsiya sikli qolmaydi).
- Til almashganda dars sahifasi pastga sakramaydi (faqat yon ro'yxat suriladi).
- Imtihonda taymer "--:--" ko'rsatmaydi; "dars topilmadi" matnida 8-sinf qo'shildi.
- Tez-tez sahifa almashganda View Transition xatolari konsolga chiqmaydi.

### Yangi dizayn "Shisha 2.0" va tungi rejim (2026-11-15, ADR 0006)
- **Tungi rejim**: headerda oy/quyosh tugmasi; tanlov eslab qolinadi (`localStorage zk_theme`), tanlanmagan bo'lsa qurilma sozlamasi (`prefers-color-scheme`) olinadi. Mavzu sahifa chizilishidan oldin qo'yiladi — oq "miltillash" yo'q. Almashganda tugmadan aylana bo'lib yoyiladi (View Transitions).
- `theme.css` — Shisha 2.0 qatlami: suzuvchi shisha header, shaffof bosh blok, yumshoq kartalar, prujinali (spring) harakatlar, dars tablarida bo'lim rangidagi siljiydigan tanlov.
- `theme-dark.css` — barcha och fon/to'q matn qoidalarining tungi muqobili (`tools/dark-mode/` bilan hosil qilingan), aniqlashtirishlar `theme.css` da.
- Bosh sahifada "Davom ettirish" kartasi (oxirgi ochilgan dars, bo'lim rangida).
- Kontrast (WCAG AA): bo'lim rangi ustidagi raqam/matn rangi avtomatik tanlanadi (to'q sariq, yashil — to'q matn); kichik matnli tugmalar biroz to'qroq fonda; kulrang izohlar 4.5:1.
- Telefonda: tajriba kartasi matni siqilib qolmaydi, takroriy tugma yashirildi, header tor ekranga sig'adi.
- Matn shrifti Manrope o'rniga Inter (maktab dizayn tizimi bo'yicha).
- `prefers-reduced-motion` da barcha animatsiyalar o'chadi.
- Login ekranida ham tungi rejim tugmasi (kartaning chap yuqori burchagida).
- Bosh sahifa dizayn maydonidagi variantga to'liq moslandi: statistika + "Bugungi maqsad" (haftalik faollik), shisha sinf kartalari (progress bilan), bento (kichik davriy jadval, 3D laboratoriya, testlar), darslar paneli 6/7/8-sinf almashtirgichi bilan (har bo'limdan 3 dars, bo'lim ranglarida).
- "Mening o'quv markazim" (dashboard) bosh sahifadan "Mening yutuqlarim" sahifasiga ko'chdi; tezkor havolalar, "Imkoniyatlar" va tajribalar ro'yxati bosh sahifadan olindi (ular 3D laboratoriya va bento kartalarida bor).

### 3D laboratoriya: kuchsiz videokartalar uchun yengil rejim (2026-11-13)
- Kuchsiz (o'rnatilgan/mobil/dasturiy) videokartada shisha va suyuqlikning "nur o'tkazish" effekti oddiy shaffoflikka, yumshoq soyalar oddiy soyaga almashadi; `?gfx=hq` / `?gfx=lite` bilan majburlash mumkin.
- Kadrlar sekin bo'lsa chizish o'lchami avtomatik pasayadi (moslashuvchan sifat).
- Shaderlar fonda kompilyatsiya qilinadi (`compileAsync`) — tajriba ochilganda sahifa qotib qolmaydi.
- Juda keng ekranda 3D sahna 1320px gacha.

### Tezlashtirildi (2026-11-13, foydalanuvchi: "sayt sekin ishlayapti")
O'lchov (foydalanuvchining Chrome'i, 1920px): bosh sahifada scroll 8–14 kadr/s, bo'sh turganda 34 kadr/s, sahifa ishga tushishi ~3,5 s.
- `background-attachment:fixed` o'rniga alohida qotirilgan qatlam (`body::before`) — scrollda butun ekran qayta chizilmaydi.
- 3D sahnalar ekranda ko'rinmasa yoki tab yashirin bo'lsa chizilmaydi; bosh sahifadagi bezak atomi ~30 kadr/s va past piksel zichligida; u sahifa ko'ringandan keyin (brauzer bo'shaganda) quriladi.
- Kirishda profil, natijalar va sayt sozlamalari bazadan parallel so'raladi (avval navbat bilan ~10 so'rov).
- Barcha skriptlar boshidan parallel yuklab olinadi (preload); 3D va dars ma'lumotlari login tekshiruvi bilan bir vaqtda tayyorlanadi.

### O'zgartirildi — Zukko brend dizayni (ADR 0005)
- `brand.css`: maktab logotipi rangi (teal #00555a) + yashil + ko'k + oq; sarlavhalar Fraunces (serif), matn Manrope. Sarlavhalar, chiplar, tablar, tugmalar, toastlar, o'qituvchi/admin paneli bitta uslubda.
- `icons.js`: interfeysdagi emojilar bir xil SVG ikonkalarga almashtirildi (tajriba rasmchalari va nishonlar o'zgarmadi).
- Header bitta qatorda (kompyuter va telefon); XP xabarlari sarlavhani yopmaydi; suzuvchi dars navigatsiyasi kompyuterda yashirildi.
- Bosh sahifa: o'zbekcha yorliqlar, yangi o'quvchi uchun "Boshlash uchun 3 qadam", tajriba kartalarida "+N" yorliq, "Molekulyar laboratoriya" telefonda bosganda ochiladi.
- O'qituvchi paneli tablari telefonda ekrandan chiqmaydi.
- Telefonda avatar ("A") va uning menyusi pastki menyuning o'ng chetida; menyu yuqoriga ochiladi.
- Darslik bo'lim ranglari oldingidek qaytdi va dars sahifasida ham ishlatiladi; darslik tuzilishi o'zgarmadi.
- **Yangi rasmiy logotip** (teal belgi + "ZUKKO INTERNATIONAL SCHOOL", vektor SVG): hamma joyda faqat belgi (inglizcha "INTERNATIONAL SCHOOL" yozuvisiz): headerda, login oynasida (ostida "ZUKKO XALQARO MAKTABI"), yuklanish ekranida, footerda oq belgi; favicon, Android/iOS ilova ikonkalari yangilandi (`assets/zukko-logo*.svg`, `zukko-mark*.svg`, `zukko-app-*.png`).
- Davriy jadval kompyuterda bir ekranga sig'adi (to'liq ekran rejimida katakchalar 100px gacha kattalashgan edi); "Molekulyar laboratoriya" kartasi tekis.
- Sahifalar orasida silliq o'tish: View Transitions (eski sahifa so'nadi, yangisi yumshoq paydo bo'ladi; header va pastki menyu joyida); bo'laklab kechikadigan kaskad va sekin "silliq scroll" olib tashlandi; telefonda surishda yo'nalishga mos siljish.
- Header: "Sinflar" tugmasi — bosganda 6-, 7-, 8-sinf pastga ochiladi (klaviatura: ↓ ↑ Esc). Telefonda pastki menyudagi "Sinflar" shu ranglarda.
- Kompyuterda sayt ekranni to'liq egallaydi (1290px cheklov olib tashlandi); keng ekranda kartalar ko'proq ustunga bo'linadi.
- "Liquid glass": shaffof header, telefonda suzuvchi shisha pastki menyu, shisha menyular va xabarlar.
- Telefonda maktab nomi to'liq: "ZUKKO XALQARO / MAKTABI / Kimyo"; "MAKTABI" o'rtada va "ZUKKO XALQARO" bilan bir xil o'lchamda; qidiruv belgisi ikonka bo'ldi.

### Qo'shildi
- Administrator paneli (`#admin`): 10 ta ko'rsatkich, 14 kunlik faollik grafigi, sinflar taqqoslanishi, eng faol o'quvchilar, eng qiyin darslar, sayt e'loni, ro'yxatdan o'tishni yoqish/o'chirish, CSV/JSON eksport (parollarsiz), administrator parolini o'zgartirish. `lib/stats.js` + testlar; `settings/site` uchun Firestore qoidalari va testlari.
- Hamkorlik qoidalari va hujjatlar: `docs/COLLABORATION.md`, `ARCHITECTURE.md`, `TESTING.md`, `SECURITY.md`, `ROADMAP.md`, `docs/adr/` (4 ta qaror).
- Testlar: unit (`node:test`), e2e (Playwright, desktop + mobil), Firestore qoidalari (emulyator); GitHub Actions `Testlar` workflow; PR shabloni.

### Tuzatildi
- PR #2 (administrator paneli) `main` o'rniga oraliq `chore/collaboration-setup` branchiga birlashgan edi — sayt yangilanmadi. PR #3 orqali `main`ga yetkazildi; COLLABORATION.md ga ketma-ket PR'lar qoidasi qo'shildi.
- O'qituvchi paneli: yuklanish paytida bo'lim almashtirilsa ma'lumot ikki marta so'ralar va yozilayotgan forma (masalan, o'quvchilar ro'yxati) o'chib ketardi.

## 2026-11-12 — 1.x (`main`ga to'g'ridan-to'g'ri, hamkorlik tartibidan oldin)
- Firebase login, o'qituvchi paneli, sinf kodi bilan ro'yxatdan o'tish va tasdiqlash.
- 6–8-sinf darslari, testlar, 3D laboratoriya, davriy jadval, XP tizimi, mobil versiya.
