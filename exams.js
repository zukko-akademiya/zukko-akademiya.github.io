/* Zukko — o'qituvchi yuboradigan testlar (ADR-0009).
   O'qituvchi: test bazasi (yaratish, tahrir, nusxa, o'chirish), 1/2-variant, savol darajasi, rasm, formula (x^2, H_2O),
   ko'rib chiqish, sinf yoki o'quvchilarga yuborish (vaqt, sana oralig'i, urinishlar soni), real vaqt monitoringi, eksport.
   O'quvchi: real vaqt bildirishnoma → ogohlantirish → «Boshlash», server vaqti bo'yicha taymer, avtomatik saqlash,
   individual aralashtirilgan tartib, yakunlash; natijalar, statistika, xatolar ustida ishlash.
   Baholash — xodim brauzerida (javob kaliti o'quvchiga hech qachon yuborilmaydi). Server (Cloud Functions) yo'q:
   Firestore qoidalari server vaqtini (request.time) tekshiradi — muddatdan keyin javob qabul qilinmaydi. */
(function () {
  // Faqat interfeys matnlari. O'qituvchi kiritgan savollar, ismlar va javoblar o'zgarmaydi.
  const lang = () => typeof document === 'undefined' ? 'uz' : document.documentElement?.lang || 'uz';
  const locale = () => ({ ru: 'ru-RU', en: 'en-GB' }[lang()] || 'uz-UZ');
  const l3 = (uz, ru, en) => lang() === 'ru' ? ru : lang() === 'en' ? en : uz;
  const questionNo = n => l3(n + '-savol', 'Вопрос ' + n, 'Question ' + n);
  const versionNo = n => l3(n + '-variant', 'Вариант ' + n, 'Version ' + n);
  const opensAt = ms => { const at = fmtD(ms); return l3(at + ' da ochiladi', 'Начало: ' + at, 'Opens at ' + at); };
  // Kalit o‘zbekcha matn, qiymatlar mos ravishda ruscha va inglizcha.
  const labels = {
    "Oson": ["Лёгкий","Easy"],
    "O'rtacha": ["Средний","Medium"],
    "Qiyin": ["Сложный","Hard"],
    "Yaxshi": ["Хорошо","Good"],
    "Past": ["Низкий","Low"],
    "Kimyo": ["Химия","Chemistry"],
    "Hali hech kim yakunlamagan — birinchi bo'lib yechgan o'quvchi shu yerda chiqadi.": ["Ещё никто не завершил тест. Здесь появится первый участник, закончивший его.","Nobody has finished yet. The first person to finish will appear here."],
    "(siz)": ["(вы)","(you)"],
    "to'g'ri": ["верно","correct"],
    "-o'rin": ["-е место"," place"],
    "Siz": ["Ваше место","Your rank"],
    "-o'rinda": ["-е",""],
    "siz (": [" ("," ("],
    "kishidan)": ["участников)","participants)"],
    "Qolgan o'rinlar": ["Остальные места","Other places"],
    "Eng yaxshi uchtalik": ["Тройка лидеров","Top three"],
    "ta": ["",""],
    "Yopish": ["Закрыть","Close"],
    "Fan": ["Предмет","Subject"],
    "Sinf": ["Класс","Class"],
    "Qism": ["Часть","Part"],
    "Bekor qilish": ["Отмена","Cancel"],
    "Bosh sahifa": ["Главная","Home"],
    "/ Testlar": ["/ Тесты","/ Tests"],
    "📝 Testlar va uy vazifalari": ["📝 Тесты и домашние задания","📝 Tests and homework"],
    "Test yarating, uy vazifasi bering, sinfga yuboring va natijalarni real vaqtda kuzating.": ["Создавайте тесты, задавайте домашнюю работу, отправляйте задания классу и следите за результатами в реальном времени.","Create tests, assign homework, share with your class and track results in real time."],
    "📚 Testlarim": ["📚 Мои тесты","📚 My tests"],
    "📤 Yuborilganlar": ["📤 Отправленные","📤 Sent"],
    "🏠 Uy vazifalari": ["🏠 Домашние задания","🏠 Homework"],
    "🏫 Sinflar bellashuvi": ["🏫 Соревнование классов","🏫 Class competition"],
    "🏆 Haftalik reyting": ["🏆 Рейтинг за неделю","🏆 Weekly leaderboard"],
    "➕ Yangi test": ["➕ Новый тест","➕ New test"],
    "Yuklanmoqda…": ["Загрузка…","Loading…"],
    "Testlar yuklanmadi:": ["Не удалось загрузить тесты:","Could not load tests:"],
    "Hali test yo'q.": ["Тестов пока нет.","No tests yet."],
    "➕ Birinchi testni yaratish": ["➕ Создать первый тест","➕ Create your first test"],
    "ta savol ·": ["вопр. ·","questions ·"],
    "variant": ["вар.","versions"],
    "📤 Yuborish": ["📤 Отправить","📤 Send"],
    "🎮 Jonli": ["🎮 В прямом эфире","🎮 Live"],
    "✏️ Tahrirlash": ["✏️ Изменить","✏️ Edit"],
    "⧉ Nusxa": ["⧉ Копировать","⧉ Duplicate"],
    "👁 Ko'rish": ["👁 Просмотр","👁 View"],
    "O'chirish": ["Удалить","Delete"],
    "Savol rasmi": ["Изображение к вопросу","Question image"],
    "Mavzu": ["Тема","Topic"],
    "Saqlandi": ["Сохранено","Saved"],
    "Javobingizni shu yerga yozing": ["Напишите свой ответ здесь","Type your answer here"],
    "Javobingiz": ["Ваш ответ","Your answer"],
    "Javobni yozing — saqlash avtomatik.": ["Введите ответ. Он сохранится автоматически.","Type your answer. It will be saved automatically."],
    "✓ To'g'ri javob:": ["✓ Правильный ответ:","✓ Correct answer:"],
    "Test": ["Тест","Test"],
    "O'qituvchi": ["Учитель","Teacher"],
    "Yakunlangan": ["Завершённые","Completed"],
    "savol ·": ["вопр. ·","questions ·"],
    "Uy vazifasi": ["Домашнее задание","Homework"],
    "Testlar": ["Тесты","Tests"],
    "Yuborilgan": ["Отправлено","Sent"],
    "🏆 Reyting": ["🏆 Рейтинг","🏆 Leaderboard"],
    "To'g'ri": ["Верно","Correct"],
    "Natija": ["Результат","Result"],
    "Vaqt": ["Время","Time"],
    "Jami": ["Всего","Total"],
    "Noto'g'ri": ["Неверно","Incorrect"],
    "Javobsiz": ["Без ответа","Unanswered"],
    "✅ Test": ["✅ Тест","✅ Test"],
    "🧩 Tushib qolgan harf": ["🧩 Пропущенная буква","🧩 Missing letter"],
    "🔀 Gap tuzish": ["🔀 Составление предложения","🔀 Sentence builder"],
    "📒 Darslik mashqi": ["📒 Упражнение из учебника","📒 Textbook exercise"],
    "🏠 Uy vazifasi:": ["🏠 Домашнее задание:","🏠 Homework:"],
    "✍️ javobni saytda yozing": ["✍️ ответьте на сайте","✍️ answer online"],
    "📒 Uyga — darslikdan:": ["📒 На дом из учебника:","📒 Textbook homework:"],
    "Darsda bajarilgan topshiriqlar (": ["Выполнено на уроке (","Completed in class ("],
    "📖 Mavzuni ochish": ["📖 Открыть тему","📖 Open topic"],
    "Bu hafta hali ball yo'q. O'qituvchi yuborgan test yoki uy vazifasini bajarib, birinchi bo'lib reytingga chiqing!": ["На этой неделе баллов пока нет. Выполните тест или домашнее задание от учителя, чтобы попасть в рейтинг!","No points yet this week. Complete an assigned test or homework to join the leaderboard!"],
    "Haftaning eng faol o'quvchisi": ["Самый активный ученик недели","Most active student this week"],
    "ball": ["балл.","pts"],
    "(sizning sinf)": ["(ваш класс)","(your class)"],
    "Haftaning eng faol sinfi": ["Самый активный класс недели","Most active class this week"],
    "o'rtacha": ["в среднем","average"],
    "ball ·": ["балл. ·","pts ·"],
    "faol": ["активны","active"],
    "siz": ["",""],
    "O'quvchilar": ["Ученики","Students"],
    "Sinflar": ["Классы","Classes"],
    "Ball — shu hafta (dushanbadan) o'qituvchi testlari va uy vazifalarida to'plangan to'g'ri javoblar; har bir testdan eng yaxshi urinish olinadi. Sinf — o'quvchi boshiga o'rtacha ball.": ["Баллы начисляются за правильные ответы в тестах и домашних заданиях с понедельника. Учитывается лучшая попытка по каждому тесту. Результат класса — средний балл на ученика.","Points count correct answers on tests and homework since Monday. Only the best attempt per test counts. Class scores are averages per student."],
    "Keyingi hafta →": ["Следующая неделя →","Next week →"],
    "Joriy hafta": ["Текущая неделя","This week"],
    "← Oldingi hafta": ["← Предыдущая неделя","← Previous week"],
    "O'quvchilar o'z bosqichining reytingini «Mening testlarim» sahifasida ko'radi.": ["Ученики видят рейтинг своей ступени в разделе «Мои тесты».","Students can see their group’s leaderboard in My tests."],
    "Jonli test topilmadi yoki sizga yuborilmagan.": ["Живой тест не найден или вам не назначен.","This live quiz was not found or was not assigned to you."],
    "Qo'shilib bo'lmadi:": ["Не удалось подключиться:","Could not join:"],
    "✅ Siz qo'shildingiz!": ["✅ Вы подключились!","✅ You joined!"],
    ", ismingiz doskada chiqdi.": [", ваше имя на экране.",", your name is on the board."],
    "O'qituvchi boshlashini kuting…": ["Ожидайте начала теста…","Waiting for the teacher to start…"],
    "⏳ Javob qabul qilindi": ["⏳ Ответ принят","⏳ Answer received"],
    "Boshqalarni kutamiz…": ["Ждём остальных…","Waiting for the others…"],
    "⌛ Vaqt tugadi": ["⌛ Время вышло","⌛ Time’s up"],
    "🎉 To'g'ri!": ["🎉 Верно!","🎉 Correct!"],
    "❌ Noto'g'ri": ["❌ Неверно","❌ Incorrect"],
    "To'g'ri javob:": ["Правильный ответ:","Correct answer:"],
    "🏁 Jonli test yakunlandi": ["🏁 Живой тест завершён","🏁 Live quiz over"],
    "Mening testlarim": ["Мои тесты","My tests"],
    "Javob yuborilmadi — internetni tekshiring": ["Ответ не отправлен. Проверьте интернет.","Answer not sent. Check your internet connection."],
    "Yangi testlar:": ["Новые тесты:","New tests:"],
    "Bildirishnomalar": ["Уведомления","Notifications"],
    "Jonli test:": ["Живой тест:","Live quiz:"],
    "Qo'shilish →": ["Присоединиться →","Join →"],
    "Yangi test yo'q.": ["Новых тестов нет.","No new tests."],
    "🔔 Bildirishnomalar": ["🔔 Уведомления","🔔 Notifications"],
    "Barcha testlarim →": ["Все мои тесты →","All my tests →"],
    "▶️ Davom ettirish": ["▶️ Продолжить","▶️ Continue"],
    "⏱ Diqqat: «Boshlash» tugmasini bosishingiz bilan": ["⏱ Внимание! При нажатии «Начать» запустится таймер на","⏱ When you press Start, the timer starts for"],
    "daqiqalik taymer boshlanadi va to'xtamaydi. Sahifani yangilash yoki chiqib ketish vaqtni to'xtatmaydi.": ["мин. Обновление страницы или выход не остановят таймер.","min. Refreshing or leaving the page will not pause it."],
    "▶️ Boshlash": ["▶️ Начать","▶️ Start"],
    "Savollar": ["Вопросы","Questions"],
    "daqiqa": ["мин","min"],
    "Muddat": ["Срок","Deadline"],
    "gacha": ["",""],
    "Test hali boshlanmagan —": ["Тест ещё не начался. Начало:","The test has not started yet. Opens at"],
    "Test muddati tugagan": ["Срок теста истёк","The test has expired"],
    "Urinishlar tugagan": ["Попытки закончились","No attempts left"],
    "Bu urinish allaqachon yakunlangan": ["Эта попытка уже завершена","This attempt has already ended"],
    "Test hali ochilmagan (server vaqti bo'yicha). 1–2 daqiqadan keyin qayta bosing; qurilma soatini ham tekshiring.": ["По серверному времени тест ещё не открыт. Повторите через 1–2 минуты и проверьте часы на устройстве.","The test is not open yet according to the server. Try again in 1–2 minutes and check your device clock."],
    "Test muddati tugagan (server vaqti bo'yicha)": ["По серверному времени срок теста истёк","The test has expired according to the server"],
    "Test boshlanmadi: ruxsat yo'q. O'qituvchidan testni qayta yuborishini so'rang.": ["Нет доступа к тесту. Попросите учителя отправить его снова.","You don’t have access to this test. Ask your teacher to resend it."],
    "Test boshlanmadi:": ["Не удалось начать тест:","Could not start the test:"],
    "xato": ["ошибка","error"],
    "▶️ Bajarish": ["▶️ Выполнить","▶️ Start"],
    "✅ Topshirildi — tekshirilmoqda": ["✅ Отправлено на проверку","✅ Submitted for grading"],
    "↺ Qayta (": ["↺ Повторить (","↺ Retry ("],
    "✅ Bajarildi:": ["✅ Выполнено:","✅ Completed:"],
    "Batafsil": ["Подробнее","Details"],
    "Muddati o'tgan": ["Срок истёк","Expired"],
    "⏰ Muddat:": ["⏰ Срок:","⏰ Due:"],
    "💻 Saytdagi mashqlar:": ["💻 Упражнения на сайте:","💻 Online exercises:"],
    "ta,": [",",","],
    "Ochish": ["Открыть","Open"],
    "Tekshirilmoqda — natija o'qituvchi tekshirgach chiqadi": ["На проверке. Результат появится после проверки учителем.","Awaiting grading. Results will appear after your teacher reviews the test."],
    "↺ Qayta ishlash (": ["↺ Повторить (осталось:","↺ Try again ("],
    "ta qoldi)": [")","left)"],
    "daq": ["мин","min"],
    "🏆 Haftalik reyting —": ["🏆 Рейтинг за неделю —","🏆 Weekly leaderboard —"],
    "🏠 Vazifalarim": ["🏠 Мои задания","🏠 My assignments"],
    "Fanlar bo'yicha o'zlashtirish": ["Успеваемость по предметам","Performance by subject"],
    "🆕 Yangi testlar": ["🆕 Новые тесты","🆕 New tests"],
    "⏳ Jarayonda": ["⏳ В процессе","⏳ In progress"],
    "Jarayondagi test yo'q.": ["Нет тестов в процессе.","No tests in progress."],
    "✅ Yakunlangan": ["✅ Завершённые","✅ Completed"],
    "Hali yakunlangan test yo'q.": ["Пока нет завершённых тестов.","No completed tests yet."],
    "ta xato": ["ошиб.","mistakes"],
    "Ko'rish": ["Посмотреть","View"],
    "🧠 Xatolar ustida ishlash": ["🧠 Работа над ошибками","🧠 Review mistakes"],
    "/ Mening testlarim": ["/ Мои тесты","/ My tests"],
    "📝 Mening testlarim": ["📝 Мои тесты","📝 My tests"],
    "O'qituvchi yuborgan testlar, uy vazifalari, natijalar va statistika.": ["Тесты и домашние задания от учителя, результаты и статистика.","Tests and homework from your teacher, results and statistics."],
    "Yangi": ["Новые","New"],
    "Jarayonda": ["В процессе","In progress"],
    "O'rtacha natija": ["Средний результат","Average score"],
    "kishidan": ["участников","participants"],
    "To'g'ri javoblar o'qituvchi ruxsat bergandan keyin ochiladi.": ["Правильные ответы появятся, когда учитель откроет к ним доступ.","Correct answers will appear when your teacher releases them."],
    "Ishlangan": ["Отвечено","Answered"],
    "Test yuklanmoqda…": ["Загрузка теста…","Loading test…"],
    "Test topilmadi yoki sizga yuborilmagan.": ["Тест не найден или вам не назначен.","Test not found or not assigned to you."],
    "Bo'limlar": ["Разделы","Sections"],
    "📴 Internet yo'q — javoblar qurilmada saqlandi, ulanganda yuboriladi": ["📴 Нет сети. Ответы сохранены на устройстве и будут отправлены при подключении.","📴 Offline. Answers are saved on this device and will be sent when you reconnect."],
    "⚠️ Saqlanmadi, qayta urinilmoqda": ["⚠️ Не удалось сохранить. Повторяем попытку","⚠️ Could not save. Retrying"],
    "⏳ Saqlanmoqda…": ["⏳ Сохранение…","⏳ Saving…"],
    "✅ Saqlandi": ["✅ Сохранено","✅ Saved"],
    "Vaqt tugadi — test yakunlandi": ["Время вышло. Тест завершён","Time’s up. Test finished"],
    "Test yakunlandi": ["Тест завершён","Test completed"],
    "✅ Test yakunlandi": ["✅ Тест завершён","✅ Test completed"],
    "» — javoblaringiz saqlandi (": ["» — ваши ответы сохранены (","» — answers saved ("],
    "Natija o'qituvchi tekshirgach «Mening testlarim» bo'limida chiqadi.": ["Результат появится в разделе «Мои тесты» после проверки учителем.","Your result will appear in My tests after your teacher grades it."],
    "📖 Matnni ochish": ["📖 Открыть текст","📖 Open text"],
    ", javob berilgan": [", ответ дан",", answered"],
    "· Javob berildi:": ["· Отвечено:","· Answered:"],
    "← Oldingi": ["← Назад","← Previous"],
    "Javobsizlarga o'tish": ["К пропущенным","Go to unanswered"],
    "Keyingi →": ["Далее →","Next →"],
    "🏁 Testni yakunlash": ["🏁 Завершить тест","🏁 Finish test"],
    "Hamma savolga javob berilgan": ["Вы ответили на все вопросы","All questions answered"],
    "ta savolga javob berilmagan.": ["вопр. без ответа.","questions unanswered."],
    "Barcha savollarga javob berdingiz.": ["Вы ответили на все вопросы.","You answered all questions."],
    "Testni yakunlaysizmi?": ["Завершить тест?","Finish the test?"],
    "Yakunlagandan keyin javoblarni o'zgartirib bo'lmaydi.": ["После завершения нельзя изменить ответы.","You cannot change answers after submitting."],
    "Yakunlash": ["Завершить","Finish"],
    "Davom etish": ["Продолжить","Continue"],
    "Testlar bo'limi uchun tizimga kiring.": ["Войдите, чтобы открыть раздел тестов.","Sign in to access tests."],
    "📝 Test yuborish": ["📝 Отправить тест","📝 Assign tests"],
    "Muddat:": ["Срок:","Due:"],
    "Jami:": ["Всего:","Total:"],
    "Variantlar:": ["Варианты:","Versions:"],
    "Yuklanmadi:": ["Ошибка загрузки:","Could not load:"],
    "Saqlanmadi:": ["Ошибка сохранения:","Could not save:"],
    "O'quvchi": ["Ученик","Student"],
    "1-o‘rin": ["1-е место","1st place"],
    "2-o‘rin": ["2-е место","2nd place"],
    "3-o‘rin": ["3-е место","3rd place"],
    "» jonli testida": ["» — живой тест,","» — live quiz,"],
    "ball to‘plab": ["балл.","points"],
    "» musobaqasida": ["» — конкурс,","» — competition,"],
    "ta to‘g‘ri javob (": ["верных ответов (из","correct answers (out of"],
    "tadan) va": ["), время","), time"],
    "vaqt bilan": ["",""],
    "Zukko Akademiyasi": ["Академия Zukko","Zukko Academy"],
    "Zukko Xalqaro Maktabi": ["Международная школа Zukko","Zukko International School"],
    "Maqtov yorlig‘i": ["Почётная грамота","Certificate of achievement"],
    "ni": ["",""],
    "egallagani uchun taqdirlanadi.": ["",""],
    "Sana": ["Дата","Date"],
    "O‘qituvchi": ["Учитель","Teacher"],
    "Maqtov yorliqlari": ["Грамоты","Certificates"],
    "🎖 Maqtov yorliqlari —": ["🎖 Грамоты —","🎖 Certificates —"],
    "Chop etish oynasida «PDF sifatida saqlash»ni tanlash mumkin.": ["В окне печати выберите «Сохранить как PDF».","Choose “Save as PDF” in the print dialog."],
    "🖨 Chop etish / PDF": ["🖨 Печать / PDF","🖨 Print / PDF"],
    "savol matni yo'q": ["нет текста вопроса","missing question text"],
    "javoblardan biri bo'sh (kamida A va B kerak, oraliqda bo'sh qoldirmang)": ["пустой ответ (заполните хотя бы A и B без пропусков)","empty option (fill at least A and B without gaps)"],
    "to'g'ri javob ko'rsatilmagan (A, B, C yoki D yozing)": ["не указан верный ответ (A, B, C или D)","missing correct answer (A, B, C or D)"],
    "» — savolsiz javob qatori": ["» — ответ без вопроса","» — answer without a question"],
    ": savol matni yo'q": [": нет текста вопроса",": missing question text"],
    ": javob variantlari topilmadi": [": нет вариантов ответа",": no answer choices"],
    ": javoblardan biri bo'sh": [": пустой вариант ответа",": blank answer choice"],
    "Sizga biriktirilgan fanlarda tayyor test yo'q": ["По вашим предметам нет готовых тестов","No tests available for your subjects"],
    "📚 Saytdagi testlardan qo'shish": ["📚 Добавить вопросы с сайта","📚 Add questions from the site"],
    "Hammasini belgilash": ["Выбрать все","Select all"],
    "1 va 2-variantga (har biriga alohida savollar)": ["В оба варианта (разные вопросы)","Both versions (different questions)"],
    "➕ Qo'shish": ["➕ Добавить","➕ Add"],
    "Mavzu yo'q.": ["Нет тем.","No topics."],
    "Kamida bitta mavzuni belgilang": ["Выберите хотя бы одну тему","Select at least one topic"],
    "Savollar sonini kiriting": ["Укажите количество вопросов","Enter the number of questions"],
    "Savollar tayyorlanmoqda…": ["Подготовка вопросов…","Preparing questions…"],
    "Tanlangan mavzularning dars mazmuni hali yuklanmagan — savol topilmadi.": ["Материалы ещё не загружены. Нет вопросов.","Lesson content has not been uploaded. No questions found."],
    "Bu mavzularda mos savol topilmadi.": ["Нет подходящих вопросов.","No matching questions."],
    "(mavzularda savol kamroq ekan)": ["(нашлось меньше вопросов)","(fewer questions available)"],
    "ta mavzu hali yuklanmagan": ["тем ещё не загружено","topics not yet uploaded"],
    "ta savol qo'shildi": ["вопр. добавлено","questions added"],
    "Tanlangan mavzularning darslari ochilmadi: ular hali yuklanmagan yoki fan sizga biriktirilmagan. Boshqa qism yoki mavzuni tanlab ko'ring.": ["Материалы не загружены или предмет вам не назначен. Выберите другую часть или тему.","Lessons are unavailable or the subject is not assigned to you. Try another part or topic."],
    "Savollar yuklanmadi:": ["Не удалось загрузить вопросы:","Could not load questions:"],
    "Bu mavzuda test savollari topilmadi (dars mazmuni hali yuklanmagan bo'lishi mumkin)": ["В этой теме нет вопросов. Возможно, материалы ещё не загружены.","No questions for this topic. The lesson may not be available yet."],
    "ta savolli test tuzildi": ["вопр. в новом тесте","questions in the new test"],
    "Bu mavzu sizga biriktirilmagan fanga tegishli": ["Этот предмет вам не назначен","This subject is not assigned to you"],
    "Test tuzilmadi:": ["Не удалось создать тест:","Could not create test:"],
    "(nusxa)": ["(копия)","(copy)"],
    "Nusxa yaratildi": ["Копия создана","Copy created"],
    "Testni o'chirish": ["Удалить тест","Delete test"],
    "» test bazasidan o'chiriladi. Yuborilgan nusxalar va natijalar saqlanib qoladi.": ["» будет удалён из банка тестов. Отправленные копии и результаты сохранятся.","» will be deleted from the test bank. Assigned copies and results will be kept."],
    "O'chirildi": ["Удалено","Deleted"],
    "➕ 2-variant qo'shish": ["➕ Добавить второй вариант","➕ Add version 2"],
    "2-variantni olib tashlash": ["Убрать второй вариант","Remove version 2"],
    "⚠️ To'g'ri javobni belgilang": ["⚠️ Укажите правильный ответ","⚠️ Select the correct answer"],
    "Rasmni olib tashlash": ["Убрать изображение","Remove image"],
    "🖼 Rasm qo'shish": ["🖼 Добавить изображение","🖼 Add image"],
    "javob": ["ответ","answer"],
    "javobni olib tashlash": ["удалить ответ","remove answer"],
    "Savol darajasi": ["Сложность вопроса","Question difficulty"],
    "Yuqoriga": ["Вверх","Move up"],
    "Nusxa": ["Копировать","Duplicate"],
    "Savol matni": ["Текст вопроса","Question text"],
    "Test nomi": ["Название теста","Test title"],
    "Test darajasi": ["Сложность теста","Test difficulty"],
    "Formula yozish:": ["Запись формул:","Formula notation:"],
    ". Diagramma yoki chizma — rasm sifatida qo'shing.": [". Добавьте диаграмму как изображение.",". Add diagrams as images."],
    "➕ Savol qo'shish": ["➕ Добавить вопрос","➕ Add question"],
    "📚 Saytdagi testlardan": ["📚 Из тестов сайта","📚 From the test bank"],
    "📄 Word, PDF, Excel yoki CSV dan": ["📄 Из Word, PDF, Excel или CSV","📄 From Word, PDF, Excel or CSV"],
    "📋 Matndan joylash": ["📋 Вставить текст","📋 Paste text"],
    "⬇️ Excel namunasi": ["⬇️ Шаблон Excel","⬇️ Excel template"],
    "Word: «1. Savol» va «A) … B) … C) … D) …» ko'rinishida; to'g'ri javob — oxiridagi «Javoblar: 1-A, 2-C…» kaliti, javob oldidagi * yoki +, yoxud qalin/rangli/belgilangan javob. Excel ustunlari: Savol · A · B · C · D · To'g'ri javob (A–D) · Daraja · Variant (1 yoki 2). PDF — faqat matnli (Word'dan saqlangan); skanerlangan PDF o'qilmaydi. Eski .doc/.xls faylni avval .docx/.xlsx qilib saqlang.": ["Word: «1. Вопрос» и «A) … B) … C) … D) …». Укажите ключ «Javoblar: 1-A, 2-C…» в конце, поставьте * или + перед ответом или выделите ответ жирным шрифтом или цветом. Столбцы Excel: вопрос · A · B · C · D · верный ответ (A–D) · сложность · вариант (1 или 2). Подходят текстовые PDF. Сканы не читаются. Сначала сохраните .doc и .xls как .docx и .xlsx.","Word: use “1. Question” and “A) … B) … C) … D) …”. Add “Javoblar: 1-A, 2-C…” at the end, mark the correct answer with * or +, or use bold, color or highlighting. Excel columns: question · A · B · C · D · correct answer (A–D) · difficulty · version (1 or 2). Use text PDFs only. Scans cannot be read. Save .doc and .xls as .docx and .xlsx first."],
    "💾 Saqlash": ["💾 Сохранить","💾 Save"],
    "👁 Ko'rib chiqish": ["👁 Предпросмотр","👁 Preview"],
    "ta savolda to'g'ri javob topilmadi — ular ⚠️ bilan belgilandi, saqlashdan oldin to'g'ri javobni tanlang.": ["вопр. без правильного ответа отмечено ⚠️. Укажите ответ перед сохранением.","questions marked ⚠️ have no correct answer. Select one before saving."],
    "… va yana": ["… и ещё","… and another"],
    "ta qator o'tkazib yuborildi:": ["строк пропущено:","rows skipped:"],
    "Tushunarli": ["Понятно","Got it"],
    "Savol topilmadi": ["Вопросы не найдены","No questions found"],
    "Word'da har savol «1. Savol matni», javoblar «A) …», «B) …» ko'rinishida bo'lsin. Excel uchun «⬇️ Excel namunasi»ni yuklab oling.": ["В Word используйте «1. Текст вопроса» и «A) …», «B) …». В Excel используйте шаблон.","In Word, use “1. Question text” and “A) …”, “B) …”. For Excel, use the template."],
    "Matnda test savollari aniqlanmadi.": ["В тексте нет вопросов.","No questions found in the text."],
    "PDF o'qilmadi (internet sekin bo'lishi mumkin) — qayta urinib ko'ring": ["Не удалось прочитать PDF. Проверьте подключение и повторите попытку.","Could not read PDF. Check your connection and try again."],
    "PDF ichida matn yo'q": ["В PDF нет текста","No text in PDF"],
    "Bu PDF skanerlangan yoki rasmga olingan — undagi yozuvlar rasm ko'rinishida. Testni Word faylga ko'chiring yoki «📋 Matndan joylash» orqali kiriting.": ["Этот PDF содержит только изображения. Скопируйте тест в Word или распознайте текст и вставьте его.","This PDF contains only images. Copy the test into Word or use text recognition and paste the text."],
    "Eski .doc/.xls format o'qilmaydi — faylni .docx yoki .xlsx qilib saqlang": ["Сохраните файлы .doc и .xls как .docx и .xlsx.","Save old .doc or .xls files as .docx or .xlsx."],
    "Faylda to'g'ri to'ldirilgan qator yo'q.": ["Нет правильно заполненных строк.","No valid rows found."],
    "Fayl o'qilmadi. .docx, .pdf, .xlsx yoki .csv faylni tanlang": ["Не удалось прочитать файл. Выберите .docx, .pdf, .xlsx или .csv","Could not read file. Select a .docx, .pdf, .xlsx or .csv file"],
    "1. Suvning formulasi qaysi?&#10;A) H2O&#10;B) CO2&#10;C) O2&#10;D) NaCl&#10;&#10;Javoblar: 1-A": ["1. Формула воды?&#10;A) H2O&#10;B) CO2&#10;C) O2&#10;D) NaCl&#10;&#10;Javoblar: 1-A","1. What is the formula of water?&#10;A) H2O&#10;B) CO2&#10;C) O2&#10;D) NaCl&#10;&#10;Javoblar: 1-A"],
    "Word yoki boshqa joydan testni nusxalab shu yerga joylang. To'g'ri javobni oxirida «Javoblar: 1-A, 2-B…» ko'rinishida yoki javob oldiga * qo'yib ko'rsating.": ["Вставьте тест. Укажите ключ «Javoblar: 1-A, 2-B…» в конце или поставьте * перед верным ответом.","Paste your test here. Add “Javoblar: 1-A, 2-B…” at the end or put * before each correct answer."],
    "Matn joylang": ["Вставьте текст","Paste text"],
    "Rasm o'qilmadi": ["Не удалось прочитать изображение","Could not read image"],
    "Test nomini kiriting": ["Укажите название теста","Enter a test title"],
    "ta savolda to'g'ri javob belgilanmagan (⚠️ belgili savollar)": ["вопр. без верного ответа (⚠️)","questions have no correct answer (⚠️)"],
    "Har bir savolga matn yoki rasm kiriting": ["Добавьте текст или изображение к каждому вопросу","Add text or an image for each question"],
    "Barcha javob variantlarini to'ldiring": ["Заполните все варианты ответа","Fill in all answer choices"],
    "Test juda katta (rasmlar ko'p). Rasmlarni kamaytiring yoki testni ikkiga bo'ling": ["Тест слишком большой. Уменьшите число изображений или разделите тест.","The test is too large. Remove some images or split it into two tests."],
    "O'quvchilar ro'yxati yuklanmadi": ["Не удалось загрузить список учеников","Could not load students"],
    "obunachilari (": ["подписчики (","subscribers ("],
    "1 (qayta ishlash yo'q)": ["1 (без повторов)","1 (no retries)"],
    "Hammasiga 2-variant": ["Всем второй вариант","Version 2 for everyone"],
    "O'qituvchi tanlaydi": ["Выбирает учитель","Teacher chooses"],
    "» ni yuborish": ["» — отправка","» — send"],
    "— tanlang —": ["— выберите —","— select —"],
    "Vaqt (daqiqa)": ["Время (мин)","Time (minutes)"],
    "Avval sinfni tanlang.": ["Сначала выберите класс.","Choose a class first."],
    "Boshlanishi": ["Начало","Start"],
    "Yakunlanishi": ["Окончание","End"],
    "Urinishlar soni": ["Число попыток","Attempts"],
    "Variantlar": ["Варианты","Versions"],
    "Avtomatik (navbat bilan)": ["Автоматически (по очереди)","Automatic (alternating)"],
    "Hammasiga 1-variant": ["Всем первый вариант","Version 1 for everyone"],
    "🏆 Reytingni o'quvchilarga ko'rsatish — kim ko'p to'g'ri va tez yechgani (yakunlaganlar ro'yxati)": ["🏆 Показать ученикам рейтинг по точности и скорости среди завершивших тест","🏆 Show students the ranking by correct answers and speed among those who finish"],
    "⚠️ Yuborilgan test — alohida nusxa: keyinroq testni tahrirlasangiz, yuborilgan nusxa o'zgarmaydi.": ["⚠️ Отправленная копия теста не изменится при дальнейших правках.","⚠️ Students receive a separate copy. Later edits won’t change it."],
    "Bu sinfda o'quvchi yo'q.": ["В этом классе нет учеников.","No students in this class."],
    "Butun sinf (": ["Весь класс (","Entire class ("],
    "Kamida bitta o'quvchini tanlang": ["Выберите хотя бы одного ученика","Select at least one student"],
    "Vaqt 1–300 daqiqa bo'lsin": ["Укажите от 1 до 300 минут","Enter 1 to 300 minutes"],
    "Yakunlanish vaqti boshlanishdan keyin bo'lsin": ["Время окончания должно быть позже начала","End time must be after the start"],
    "Yakunlanish vaqti o'tib ketgan": ["Время окончания уже прошло","The end time has passed"],
    "o'quvchi": ["уч.","students"],
    "Hali test yuborilmagan.": ["Ещё нет отправленных тестов.","No tests sent yet."],
    "Kutilmoqda": ["Ожидается","Pending"],
    "Faol": ["Активен","Active"],
    "daq ·": ["мин ·","min ·"],
    "Test topilmadi.": ["Тест не найден.","Test not found."],
    "-v,": ["-й вар.,",","],
    "ta xato:": ["ошибок:","errors:"],
    "-variant: o'rtacha": ["-й вариант, среднее",", average"],
    "ta)": [")",")"],
    "Boshlamagan": ["Не начали","Not started"],
    "Ishlayapti": ["Выполняют","In progress"],
    "Tekshirilmoqda": ["На проверке","Being graded"],
    "Yakunlagan": ["Завершили","Finished"],
    "Qatnashmadi": ["Не участвовали","Absent"],
    "Monitoring": ["Мониторинг","Monitoring"],
    "🏠 Uy vazifasi · muddat": ["🏠 Домашнее задание · срок","🏠 Homework · due"],
    "Saytdagi": ["На сайте","Online"],
    "ta mashq avtomatik baholanadi; quyidagi jadvalda kim bajargani va bali.": ["упр. проверяются автоматически. В таблице указаны результаты учеников.","exercises are graded automatically. See the table for scores."],
    "O'quvchilar ham ko'radi.": ["Ученики тоже видят рейтинг.","Students can also see it."],
    "Hozir faqat siz ko'rasiz.": ["Видно только вам.","Only you can see it."],
    "🎖 Maqtov yorliqlari (1–": ["🎖 Грамоты (места 1–","🎖 Certificates (places 1–"],
    "-o'rin)": [")",")"],
    "🙈 O'quvchilardan yashirish": ["🙈 Скрыть от учеников","🙈 Hide from students"],
    "📣 O'quvchilarga ko'rsatish": ["📣 Показать ученикам","📣 Show students"],
    "🔒 To'g'ri javoblarni yopish": ["🔒 Скрыть правильные ответы","🔒 Hide correct answers"],
    "🔓 To'g'ri javoblarni o'quvchilarga ochish": ["🔓 Открыть правильные ответы ученикам","🔓 Show correct answers to students"],
    "Urinishni bekor qilib, qayta ishlashga ruxsat": ["Сбросить попытку и разрешить повтор","Reset attempt and allow a retry"],
    "Eng ko'p xato qilingan savollar": ["Вопросы с наибольшим числом ошибок","Most frequently missed questions"],
    "daqiqa ·": ["мин ·","min ·"],
    "Sinf o'rtachasi": ["Среднее по классу","Class average"],
    "Eng yuqori / past": ["Максимум / минимум","Highest / lowest"],
    "Ko'p to'g'ri javob bergan yuqorida; teng bo'lsa — tezroq yechgan.": ["Больше правильных ответов — выше место. При равенстве побеждает самый быстрый.","More correct answers rank higher. Faster times break ties."],
    "⬇️ Excel (CSV)": ["⬇️ Excel (CSV)","⬇️ Excel (CSV)"],
    "🖨 PDF": ["🖨 PDF","🖨 PDF"],
    "⏹ Testni hozir yopish": ["⏹ Закрыть тест сейчас","⏹ Close test now"],
    "Holat": ["Статус","Status"],
    "Variant": ["Вариант","Version"],
    "To'g'ri javoblar ochildi": ["Правильные ответы открыты","Correct answers released"],
    "Yopildi": ["Закрыто","Closed"],
    "Testni yopish": ["Закрыть тест","Close test"],
    "Yakunlanish vaqti hozirga o'zgartiriladi. Ishlayotgan o'quvchilarning saqlangan javoblari baholanadi.": ["Тест завершится сейчас. Сохранённые ответы будут оценены.","The test will end now. Saved answers will be graded."],
    "Reyting o'quvchilarga ko'rsatildi": ["Рейтинг виден ученикам","Leaderboard shared with students"],
    "Reyting yashirildi": ["Рейтинг скрыт","Leaderboard hidden"],
    "Qayta ishlashga ruxsat": ["Разрешить повтор","Allow a retry"],
    "Bu o'quvchining urinishi va natijasi o'chiriladi, u testni qaytadan ishlashi mumkin bo'ladi.": ["Попытка и результат ученика будут удалены, и ученик сможет пройти тест заново.","The student’s attempt and result will be deleted so they can retry."],
    "Ruxsat berish": ["Разрешить","Allow"],
    "Ruxsat berildi": ["Разрешено","Allowed"],
    ", o'rtacha": [", средний",", medium"],
    ", past": [", низкий",", low"],
    "Yaxshi (80–100%):": ["Хорошо (80–100%):","Good (80–100%):"],
    "O'rtacha (70–79%):": ["Средний (70–79%):","Medium (70–79%):"],
    "Past (&lt;70%):": ["Низкий (&lt;70%):","Low (&lt;70%):"],
    "Natija %": ["Результат %","Score %"],
    "Daraja": ["Уровень","Level"],
    "Sarflangan vaqt": ["Затраченное время","Time spent"],
    "Hajm:": ["Размер:","Size:"],
    "Yuborildi:": ["Отправлено:","Sent:"],
    "Yuborilmadi:": ["Не отправлено:","Sending failed:"],
    "Mashqlar tayyorlanmoqda…": ["Готовим упражнения…","Preparing exercises…"],
    "Mashqlar tuzilmadi:": ["Не удалось создать упражнения:","Could not create exercises:"],
    "Bu mavzuda mashq tuzib bo'lmadi (dars mazmuni hali yuklanmagan bo'lishi mumkin)": ["Не удалось создать упражнения. Возможно, материал ещё не загружен.","Could not create exercises. The lesson may not be available yet."],
    "Darsda": ["В классе","In class"],
    "Uyga": ["На дом","At home"],
    "To'g'ri javob (ixtiyoriy) — yozilsa, o'quvchi saytda javob beradi va avtomatik tekshiriladi": ["Правильный ответ (необязательно). С ним ученик сможет ответить на сайте с автоматической проверкой.","Correct answer (optional). Add one to let students answer online with automatic grading."],
    "Har biri uchun tanlang: darsda bajariladi yoki uyga beriladi.": ["Выберите для каждого задания, выполняется оно в классе или дома.","Choose classwork or homework for each task."],
    "Bu mavzuda darslik topshiriqlari kiritilmagan. Kerak bo'lsa, quyidagi izohga yozing.": ["Заданий из учебника нет. При необходимости добавьте их в примечание.","No textbook tasks. Add them in the note if needed."],
    "Saytda bajariladigan mashqlar — avtomatik baholanadi": ["Упражнения на сайте с автоматической проверкой","Automatically graded online exercises"],
    "🔄 Boshqa mashqlar": ["🔄 Другие упражнения","🔄 Different exercises"],
    "Darslik topshiriqlari": ["Задания из учебника","Textbook tasks"],
    "Masalan: 45-betdagi 5 va 6-mashqni daftarga yozing": ["Например, выполните в тетради упражнения 5 и 6 на странице 45","For example, do exercises 5 and 6 on page 45 in your notebook"],
    "➕ Qo'shimcha darslik mashqlari": ["➕ Дополнительные упражнения из учебника","➕ Extra textbook exercises"],
    "— savol va to'g'ri javob; o'quvchi saytda yozadi, avtomatik tekshiriladi": ["— вопрос и верный ответ. Ответ на сайте проверяется автоматически.","— question and correct answer. Online answers are graded automatically."],
    "➕ Mashq qo'shish": ["➕ Добавить упражнение","➕ Add exercise"],
    "Bir nechta to'g'ri javob bo'lsa, «;» bilan ajrating (masalan:": ["Разделяйте допустимые ответы знаком «;» (например,","Separate accepted answers with “;” (for example,"],
    "). Katta-kichik harf va tinish belgilari hisobga olinmaydi.": ["). Регистр и знаки препинания не учитываются.","). Case and punctuation are ignored."],
    "Izoh (ixtiyoriy)": ["Примечание (необязательно)","Note (optional)"],
    "Topshirish muddati": ["Срок сдачи","Due date"],
    "Mashqlarga vaqt (daqiqa)": ["Время на упражнения (мин)","Exercise time (minutes)"],
    "🏠 Uy vazifasini berish": ["🏠 Задать домашнюю работу","🏠 Assign homework"],
    "ta · Uyga:": ["· На дом:","· Homework:"],
    "Ko'pi bilan 20 ta mashq": ["Максимум 20 упражнений","Up to 20 exercises"],
    "Mashq: masalan, «45-bet, 3-mashq. Gapni to'ldiring: Это мой ___ (uy)»": ["Например, «Стр. 45, упр. 3. Дополните предложение: Это мой ___ (дом)»","Example: “Page 45, exercise 3. Complete the sentence: Это мой ___ (house)”"],
    "Mashq matni": ["Текст упражнения","Exercise text"],
    "To'g'ri javob": ["Правильный ответ","Correct answer"],
    "Yangi mashqlar tuzildi": ["Созданы новые упражнения","New exercises created"],
    "Tuzilmadi": ["Не удалось создать","Could not create"],
    "Sinfni tanlang": ["Выберите класс","Choose a class"],
    "Vaqt 5–300 daqiqa bo'lsin": ["Укажите от 5 до 300 минут","Enter 5 to 300 minutes"],
    "Muddat kelajakda bo'lsin": ["Укажите срок в будущем","The deadline must be in the future"],
    "Qo'shimcha mashqda matn va javob ikkalasi ham bo'lsin": ["Заполните текст и ответ дополнительного упражнения","Provide both text and answer for the extra exercise"],
    "Uy vazifasi berildi:": ["Домашнее задание выдано:","Homework assigned:"],
    "🏠 Yangi uy vazifasi": ["🏠 Новое домашнее задание","🏠 New homework"],
    "Darslik": ["Учебник","Textbook"],
    "Davom etish →": ["Продолжить →","Continue →"],
    "· uyga": ["· на дом","· homework"],
    "ta topshiriq": ["зад.","tasks"],
    "Muddati tugagan": ["Срок истёк","Expired"],
    "mashq": ["упр.","exercises"],
    "Hali uy vazifasi berilmagan.": ["Домашних заданий пока нет.","No homework assigned yet."],
    "➕ Yangi uy vazifasi": ["➕ Новое домашнее задание","➕ New homework"],
    "Yoki mavzu sahifasidagi «🏠 Uy vazifasi berish» tugmasi.": ["Или нажмите «🏠 Задать домашнюю работу» на странице темы.","Or choose “🏠 Assign homework” on the topic page."],
    "soniya": ["сек.","sec"],
    "🎮 Jonli test:": ["🎮 Живой тест:","🎮 Live quiz:"],
    "Savollar doskada (proyektor yoki katta ekranda) chiqadi, o'quvchilar telefondan javob beradi. Kim to'g'ri va tez javob bersa, ko'proq ball oladi.": ["Вопросы появятся на большом экране. Ученики отвечают с телефонов. За быстрые правильные ответы начисляется больше баллов.","Show questions on a projector or large screen. Students answer on their phones. Faster correct answers earn more points."],
    "Har savolga vaqt": ["Время на вопрос","Time per question"],
    "🎮 Jonli testni ochish": ["🎮 Открыть живой тест","🎮 Open live quiz"],
    "o'quvchi:": ["уч.:","students:"],
    "Jonli test topilmadi.": ["Живой тест не найден.","Live quiz not found."],
    "Hali hech kim qo'shilmadi…": ["Пока никто не подключился…","Nobody has joined yet…"],
    "⛶ To'liq ekran (proyektor)": ["⛶ Полный экран (проектор)","⛶ Full screen (projector)"],
    "O'quvchilar: telefonda saytga kiring → 🔔 →": ["Ученикам: откройте сайт на телефоне → 🔔 →","Students: open the site on your phone → 🔔 →"],
    "«Qo'shilish»": ["«Присоединиться»","“Join”"],
    "qo'shildi ·": ["подключились ·","joined ·"],
    "savol · har biriga": ["вопр. · на каждый","questions · each"],
    "▶ Boshlash": ["▶ Начать","▶ Start"],
    "Javob berdi:": ["Ответили:","Answered:"],
    "⏭ Vaqtni tugatish": ["⏭ Завершить отсчёт","⏭ End timer"],
    "Keyingi savol →": ["Следующий вопрос →","Next question →"],
    "🏁 Yakunlash": ["🏁 Завершить","🏁 Finish"],
    "🎖 Maqtov yorliqlari": ["🎖 Грамоты","🎖 Certificates"],
    "Testlarga qaytish": ["К тестам","Back to tests"],
    "Darsda:": ["В классе:","In class:"],
    "Berilmadi:": ["Не назначено:","Assignment failed:"],
    "Ochilmadi:": ["Не удалось открыть:","Could not open:"],
  };
  function ui(uz) {
    const pair = labels[uz];
    return pair ? l3(uz, pair[0], pair[1]) : uz;
  }
  const A = () => window.ZKAuth, B = () => window.ZKAuth && ZKAuth.backend;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // Formula: x^2 → x², H_2O → H₂O, x^{10}, a_{12}; kod emas — faqat matn
  const fx = (s) => esc(s).replace(/\^\{([^}]{1,12})\}|\^(-?\d{1,3}[+-]?|[a-zA-Z+-])/g, (m, a, b) => `<sup>${a || b}</sup>`).replace(/_\{([^}]{1,12})\}|_(\d{1,3})/g, (m, a, b) => `<sub>${a || b}</sub>`).replace(/\n/g, '<br>');
  const LV = { e: ['Oson', 'g'], m: ["O'rtacha", 'y'], h: ['Qiyin', 'r'] };
  const lvTag = (l) => `<span class="ex-lv ex-${(LV[l] || LV.m)[1]}">${ui((LV[l] || LV.m)[0])}</span>`;
  const grade = (p) => (p >= 80 ? [ui("Yaxshi"), 'g'] : p >= 70 ? [ui("O'rtacha"), 'y'] : [ui("Past"), 'r']);
  const pctTag = (p) => `<span class="ex-pct ex-${grade(p)[1]}">${p}%</span>`;
  const bar = (p) => `<span class="ex-bar"><i class="ex-${grade(p)[1]}" style="width:${Math.max(0, Math.min(100, p))}%"></i></span>`;
  const fmtT = (ms) => { const s = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const fmtD = (ms) => { if (!ms) return '—'; const d = new Date(ms); return d.toLocaleDateString(locale(), { day: '2-digit', month: '2-digit', year: 'numeric' }) + ' ' + d.toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit' }); };
  const rid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  // Server vaqti: qurilma soati noto'g'ri bo'lsa ham (Firestore qoidalari server vaqtini tekshiradi) — sayt serveri «Date» sarlavhasidan farq olinadi
  let skew = 0, skewP = null;
  const srvNow = () => Date.now() + skew;
  function syncClock() {
    if (skewP) return skewP;
    skewP = (async () => { try { const t0 = Date.now(); const r = await fetch('manifest.webmanifest?clk=' + t0, { method: 'HEAD', cache: 'no-store' }); const t1 = Date.now(), d = Date.parse(r.headers.get('date') || ''); if (d) { const k = d + 500 - (t0 + t1) / 2; skew = Math.abs(k) > 3000 ? k : 0; } } catch (e) { } return skew; })();
    return skewP;
  }
  const subjName = (id) => { if (id === 'chem') return ui("Kimyo"); const s = window.ZKSubjects && ZKSubjects.get(id); return s ? (s.name && (s.name[lang()] || s.name.uz || s.name.en || id)) || id : id || '—'; };
  const allSubjects = () => { const l = [['chem', ui("Kimyo")]]; try { (ZKSubjects.list || []).forEach((s) => l.push([s.id, subjName(s.id)])); } catch (e) { } const seen = {}; return l.filter(([id]) => (seen[id] ? 0 : (seen[id] = 1))); };
  const subjects = () => { const a = A(); const l = allSubjects(); if (!a || !a.user || a.isAdmin() || !a.mySubjects) return l; const mine = a.mySubjects(); const f = l.filter(([id]) => mine.includes(id)); return f.length ? f : l; };
  // Urug'li tasodif: bir o'quvchi uchun tartib har safar bir xil (sahifa yangilansa ham)
  function rng(seed) { let h = 1779033703 ^ seed.length; for (let i = 0; i < seed.length; i++) { h = Math.imul(h ^ seed.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); } return () => { h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; }
  function shuffled(n, r) { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const toast = (m) => { let t = document.getElementById('exToast'); if (!t) { t = document.createElement('div'); t.id = 'exToast'; t.className = 'ex-toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); } t.textContent = m; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2600); };
  function modal(html, onMount) {
    const w = document.createElement('div'); w.className = 'ex-modal'; w.innerHTML = `<div class="ex-card" role="dialog" aria-modal="true">${html}</div>`;
    const close = () => { w.remove(); document.removeEventListener('keydown', key); };
    const key = (e) => { if (e.key === 'Escape') close(); };
    w.addEventListener('click', (e) => { if (e.target === w || e.target.closest('[data-x]')) close(); });
    document.addEventListener('keydown', key); document.body.appendChild(w);
    const f = w.querySelector('button, input, select, textarea'); if (f) f.focus();
    if (onMount) onMount(w, close); return close;
  }
  // Rasm: 900 px gacha kichraytirib, webp (hujjat 1 MB chegarasiga sig'sin)
  function shrink(file) {
    return new Promise((res, rej) => {
      const img = new Image(), url = URL.createObjectURL(file);
      img.onload = () => { const k = Math.min(1, 900 / Math.max(img.width, img.height)); const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); let d = c.toDataURL('image/webp', 0.78); if (!d.startsWith('data:image/webp')) d = c.toDataURL('image/jpeg', 0.8); res(d); };
      img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('img')); }; img.src = url;
    });
  }

  // Firestore ichma-ich massivni saqlamaydi: variantlar [{qs:[...]}], kalitlar [{k:[...]}]
  const QS = (as, v) => ((as.vars || [])[v] || {}).qs || [];
  const KS = (key, v) => ((key.keys || [])[v] || {}).k || [];
  /* ================= BAHOLASH (xodim brauzerida) ================= */
  // Darslik mashqi (yozma javob): katta-kichik harf, ё/е, tinish belgilari va ortiqcha bo'shliq hisobga olinmaydi;
  // o'qituvchi bir nechta to'g'ri javobni «;» bilan yozishi mumkin
  const txtNorm = (x) => String(x == null ? '' : x).toLowerCase().replace(/ё/g, 'е').replace(/[‘’ʻʼ`´]/g, "'").replace(/[.,!?;:«»"“”()\-–—]/g, ' ').replace(/\s+/g, ' ').trim();
  const txtOk = (g, c) => { const a = txtNorm(g); return !!a && String(c == null ? '' : c).split(';').map(txtNorm).filter(Boolean).includes(a); };
  function gradeAttempt(at, as, key) {
    const v = at.v || 0, qs = QS(as, v), k = KS(key, v), ans = at.ans || {};
    let correct = 0, wrong = 0, blank = 0; const detail = [];
    qs.forEach((q, i) => { const g = ans[q.id]; const c = k[i]; const okk = g != null && (q.k === 'txt' ? txtOk(g, c) : g === c); if (g == null) blank++; else if (okk) correct++; else wrong++; const d = { id: q.id, a: g == null ? null : g, ok: okk }; if (as.reveal) d.c = c; detail.push(d); });
    const total = qs.length, end = Math.min(at.startedAt + as.dur * 60000, as.end);
    const pct = total ? Math.round((correct / total) * 1000) / 10 : 0;
    return { aid: as.id, uid: at.uid, n: at.n || 1, v, owner: as.owner, title: as.title, subj: as.subj, topic: as.topic || '', level: as.level || 'm', total, answered: correct + wrong, correct, wrong, blank, pct, spent: Math.max(0, (at.done && at.doneAt ? Math.min(at.doneAt, end) : end) - at.startedAt), reveal: !!as.reveal, detail, at: Date.now() };
  }
  const finished = (at, as, now) => at.done || now > Math.min(at.startedAt + as.dur * 60000 + 25000, as.end + 25000);
  /* ---------- Reyting: eng ko'p to'g'ri javob, teng bo'lsa — eng tez yechgan yuqorida ---------- */
  function boardOf(as, results, users) {
    const best = {};
    results.forEach((r) => { if (!r || r.aid !== as.id) return; const b = best[r.uid]; if (!b || r.correct > b.correct || (r.correct === b.correct && r.spent < b.spent)) best[r.uid] = r; });
    return Object.values(best).sort((a, b) => b.correct - a.correct || a.spent - b.spent || (a.at || 0) - (b.at || 0))
      .map((r) => ({ u: r.uid, n: (users[r.uid] && (users[r.uid].name || users[r.uid].login)) || "O'quvchi", c: r.correct, t: r.total, s: Math.round((r.spent || 0) / 1000) }));
  }
  const boardSig = (l) => l.map((x) => [x.u, x.c, x.s].join(':')).join('|');
  // O'quvchilar ko'rishi uchun reyting test nusxasining o'ziga yoziladi (faqat o'qituvchi yoqqan bo'lsa)
  async function publishBoard(as, list) {
    if (!as.board || !as.board.on) return; const sig = boardSig(list); if (as.board.sig === sig) return;
    const board = { on: true, list, sig, upd: Date.now() }; as.board = board;
    await B().set('examAssign', as.id, { board }, true);
  }
  const MEDAL = ['🥇', '🥈', '🥉'];
  function boardHtml(list, me) {
    if (!list || !list.length) return `<p class="ex-mut">${ui("Hali hech kim yakunlamagan — birinchi bo'lib yechgan o'quvchi shu yerda chiqadi.")}</p>`;
    const i0 = list.findIndex((x) => x.u === me);
    const pod = [1, 0, 2].filter((i) => list[i]).map((i) => { const x = list[i]; return `<li class="ex-pod p${i + 1}${x.u === me ? ' me' : ''}"><span class="ex-pod-m" aria-hidden="true">${MEDAL[i]}</span><b>${esc(x.n)}${x.u === me ? ` <small>${ui("(siz)")}</small>` : ''}</b><span class="ex-pod-s"><span>${x.c}/${x.t} ${ui("to'g'ri")}</span><span>⏱ ${fmtT(x.s * 1000)}</span></span><span class="ex-pod-n">${i + 1}${ui("-o'rin")}</span></li>`; }).join('');
    const rest = list.slice(3).map((x, k) => `<li class="${x.u === me ? 'me' : ''}"><span class="ex-bd-n">${k + 4}</span><span class="ex-bd-nm">${esc(x.n)}${x.u === me ? ` <small>${ui("(siz)")}</small>` : ''}</span><span class="ex-bd-c">${x.c}/${x.t}</span><span class="ex-bd-t">${fmtT(x.s * 1000)}</span></li>`).join('');
    return `${i0 >= 0 ? `<p class="ex-bd-me">${ui("Siz")} <b>${i0 + 1}${ui("-o'rinda")}</b>${ui("siz (")}${list.length} ${ui("kishidan)")}</p>` : ''}<ol class="ex-podium" aria-label="${ui("Eng yaxshi uchtalik")}">${pod}</ol>${rest ? `<ol class="ex-bd" start="4" aria-label="${ui("Qolgan o'rinlar")}">${rest}</ol>` : ''}`;
  }
  /* ---------- Maqtov yorlig'i: reytingdagi 1–3-o'rin uchun chop etiladigan (PDF) varaqlar ---------- */
  function certSheets(as, top, live) {
    if (!top.length) return;
    const PL = [[ui("1-o‘rin"), '#d4a017', '#fff6d6'], [ui("2-o‘rin"), '#8a9aa6', '#eef3f6'], [ui("3-o‘rin"), '#b8733e', '#fbeee3']];
    const dd = new Date(), MON = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
    const date = lang() !== "uz" ? dd.toLocaleDateString(locale(), {day:"numeric", month:"long", year:"numeric"}) : `${dd.getFullYear()}-yil ${dd.getDate()}-${MON[dd.getMonth()]}`;
    const sheet = (x, i) => `<section class="zk-cert" style="--c:${PL[x.i ?? i][1]};--bg:${PL[x.i ?? i][2]}">
        <div class="zk-cert-in">
          <div class="zk-cert-top"><img src="assets/zukko-mark.svg" alt=""><span>${ui("Zukko Akademiyasi")}<br><small>${ui("Zukko Xalqaro Maktabi")}</small></span></div>
          <h1>${ui("Maqtov yorlig‘i")}</h1>
          <div class="zk-cert-seal" aria-hidden="true"><span>${MEDAL[x.i ?? i]}</span></div>
          <p class="zk-cert-pl">${PL[x.i ?? i][0]}</p>
          <p class="zk-cert-nm">${esc(x.n)}</p>
          <p class="zk-cert-tx">${x.tx ? esc(x.tx) : live ? `«${esc(as.title)}${ui("» jonli testida")} ${x.c} ${ui("ball to‘plab")}` : `«${esc(as.title)}${ui("» musobaqasida")} ${x.c} ${ui("ta to‘g‘ri javob (")}${x.t} ${ui("tadan) va")} ${fmtT(x.s * 1000)} ${ui("vaqt bilan")}`} <b>${PL[x.i ?? i][0]}${ui("ni")}</b> ${ui("egallagani uchun taqdirlanadi.")}</p>
          <div class="zk-cert-ft"><div><span>${date}</span><small>${ui("Sana")}</small></div><div><span>${esc(as.ownerName || '')}</span><small>${ui("O‘qituvchi")}</small></div></div>
        </div></section>`;
    const w = document.createElement('div'); w.className = 'zk-cert-wrap'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-label', ui("Maqtov yorliqlari"));
    w.innerHTML = `<div class="zk-cert-bar"><b>${ui("🎖 Maqtov yorliqlari —")} ${top.length} ${ui("ta")}</b><span class="ex-mut">${ui("Chop etish oynasida «PDF sifatida saqlash»ni tanlash mumkin.")}</span><span class="sp"></span><button class="btn pri" data-print>${ui("🖨 Chop etish / PDF")}</button><button class="btn sec" data-close>${ui("Yopish")}</button></div><div class="zk-cert-list">${top.map(sheet).join('')}</div>`;
    const close = () => { w.remove(); document.documentElement.classList.remove('zk-printing-cert'); document.removeEventListener('keydown', key); };
    const key = (e) => { if (e.key === 'Escape') close(); };
    w.querySelector('[data-close]').onclick = close;
    w.querySelector('[data-print]').onclick = () => window.print();
    document.addEventListener('keydown', key);
    // #app ichiga qo'yiladi: umumiy chop etish qoidalari faqat main#app ni ko'rsatadi
    document.documentElement.classList.add('zk-printing-cert'); (document.getElementById('app') || document.body).appendChild(w); w.querySelector('[data-print]').focus();
  }
  async function gradeAll(as, atts, results) {
    const b = B(); const key = await b.get('examKeys', as.id); if (!key) return 0; let n = 0; const now = Date.now();
    for (const at of atts) {
      if (!finished(at, as, now)) continue;
      const r = results[at.id]; if (r && r.reveal === !!as.reveal && r.n === (at.n || 1) && r.answered + r.blank === r.total) continue;
      try { await b.set('examResults', at.id, gradeAttempt(at, as, key)); n++; } catch (e) { console.warn('grade', e); }
    }
    return n;
  }
  // Xodim saytni ochib tursa — fon rejimida har daqiqada o'z testlarini baholaydi
  let bgT = 0;
  async function bgGrade() {
    const a = A(); if (!a || !a.user || !a.isStaff()) return;
    try {
      const mine = await B().list('examAssign', 'owner', a.user.uid);
      let users = null;
      for (const as of mine) {
        if (as.wk || as.live || Date.now() - as.end > 7 * 864e5) continue; const atts = await B().list('examAttempts', 'aid', as.id); if (!atts.length) continue; const rs = {}; (await B().list('examResults', 'aid', as.id)).forEach((r) => { rs[r.id] = r; });
        const n = await gradeAll(as, atts, rs);
        if (as.board && as.board.on) { // reytingni yangilash
          if (!users) { users = {}; try { (await B().list('users', 'role', 'student')).forEach((x) => { users[x.id] = x; }); } catch (e) { } }
          const all = n ? await B().list('examResults', 'aid', as.id) : Object.values(rs);
          await publishBoard(as, boardOf(as, all, users)).catch(() => { });
        }
      }
    } catch (e) { console.warn('bgGrade', e); }
    wkPublish(false); if (window.ZKCup) ZKCup.tick();
  }

  /* ================= SAVOL IMPORTI: saytdagi testlar va Excel/CSV ================= */
  const plain = (s) => String(s == null ? '' : typeof s === 'object' ? s.uz || s.en || s.ru || '' : s).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
  const LVK = { easy: 'e', medium: 'm', hard: 'h' };
  // Sayt testidagi savol → o'qituvchi testi savoli (4 ta variant shart; tinglash savollari olinmaydi)
  function toQ(it) {
    if (!it || it.say || !Array.isArray(it.o) || !(it.a >= 0 && it.a < it.o.length)) return null;
    let o = it.o.map(plain), a = it.a; if (o.length < 4) return null;
    if (o.length > 4) { const keep = [a].concat(o.map((_, i) => i).filter((i) => i !== a).slice(0, 3)).sort((x, y) => x - y); a = keep.indexOf(a); o = keep.map((i) => o[i]); }
    const t = plain(it.q); if (!t || o.some((x) => !x) || new Set(o.map((x) => x.toLowerCase())).size < 4) return null;
    return { id: rid(), t, img: '', o, a, l: LVK[it.d] || 'm' };
  }
  const shuf = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function bankGrades(subj) { if (subj === 'chem') return [6, 7, 8].filter((g) => window.BOOKS && BOOKS['g' + g]); const s = window.ZKSubjects && ZKSubjects.get(subj); return s ? [...new Set(s.books.map((b) => b.grade))].sort((a, b) => a - b) : []; }
  function bankTopics(subj, g, part) {
    if (subj === 'chem') { const bk = window.BOOKS && BOOKS['g' + g]; return bk ? bk.lessons.map((L, i) => ({ n: i + 1, num: i + 1, t: plain(L.t && (L.t[0] || L.t)) })) : []; }
    const b = ZKSubjects.book(subj, g, part); return b ? b.topics.map((tp, i) => ({ n: i + 1, num: (b.first || 1) + i, t: plain(tp.uz || tp.t) + (tp.uz && tp.t && tp.uz !== tp.t ? ` (${plain(tp.t)})` : '') })) : [];
  }
  async function bankPool(subj, g, part, ns) {
    const P = { easy: [], medium: [], hard: [] }; let missing = 0;
    const add = (p) => ['easy', 'medium', 'hard'].forEach((d) => (p[d] || []).forEach((x) => P[d].push(Object.assign({}, x, { d }))));
    if (subj === 'chem') { if (!window.QB && window.ZKLazy) await ZKLazy.tests(); ns.forEach((n) => add(QB.pool('g' + g, n))); return { P, missing }; }
    const Ls = [];
    let denied = 0;
    for (const n of ns) { try { const d = await B().get('lessons', `${subj}-${g}-${part}-${n}`); if (d && d.j) Ls.push(JSON.parse(d.j)); else missing++; } catch (e) { if (/permission/i.test(e.code || e.message || '')) denied++; else missing++; } }
    // Hammasi rad etilsa — haqiqatan ruxsat yo'q; bir qismi — o'sha mavzular hali yuklanmagan (eski qoidada yo'q hujjat ham «ruxsat yo'q» qaytaradi)
    if (denied && !Ls.length) throw Object.assign(new Error('perm'), { code: 'perm' });
    missing += denied;
    if (!window.ZKSJQ) throw new Error('sjq');
    Ls.forEach((L) => add(ZKSJQ.pool(subj, L, Ls)));
    return { P, missing, Ls };
  }
  // Har darajadan kerakli son; yetmasa qo'shni darajadan; bir test ichida savol takrorlanmaydi
  function pickQs(P, counts, used) {
    const conv = {}; ['easy', 'medium', 'hard'].forEach((d) => { conv[d] = shuf(P[d]).map(toQ).filter(Boolean); });
    const out = [], fb = { easy: ['medium', 'hard'], medium: ['easy', 'hard'], hard: ['medium', 'easy'] };
    ['easy', 'medium', 'hard'].forEach((d) => { let need = counts[d] || 0;
      for (const src of [d].concat(fb[d])) { for (const q of conv[src]) { if (!need) break; const k = q.t.toLowerCase() + '|' + q.o[q.a].toLowerCase(); if (used.has(k)) continue; used.add(k); out.push(Object.assign(q, { l: LVK[d] })); need--; } if (!need) break; } });
    return out;
  }
  // ---- Excel (.xlsx) va CSV o'qish: tashqi kutubxonasiz (brauzerning DecompressionStream'i) ----
  async function unzip(buf) {
    const dv = new DataView(buf); let e = buf.byteLength - 22; while (e >= 0 && dv.getUint32(e, true) !== 0x06054b50) e--; if (e < 0) throw new Error('zip');
    const n = dv.getUint16(e + 10, true); let p = dv.getUint32(e + 16, true); const files = {}, td = new TextDecoder();
    for (let i = 0; i < n; i++) { const method = dv.getUint16(p + 10, true), csize = dv.getUint32(p + 20, true), nl = dv.getUint16(p + 28, true), el = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), off = dv.getUint32(p + 42, true); files[td.decode(new Uint8Array(buf, p + 46, nl))] = { method, csize, off }; p += 46 + nl + el + cl; }
    const read = async (name, bin) => { const f = files[name]; if (!f) return null; const ln = dv.getUint16(f.off + 26, true), lx = dv.getUint16(f.off + 28, true); const data = new Uint8Array(buf, f.off + 30 + ln + lx, f.csize); if (f.method === 0) return bin ? new Blob([data]) : td.decode(data); if (f.method !== 8 || typeof DecompressionStream === 'undefined') throw new Error('zipm'); const r = new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))); return bin ? r.blob() : r.text(); };
    return { names: Object.keys(files), read };
  }
  async function readXlsx(buf) {
    const z = await unzip(buf), X = (s) => new DOMParser().parseFromString(s, 'application/xml');
    const ss = []; const sx = await z.read('xl/sharedStrings.xml'); if (sx) [...X(sx).getElementsByTagName('si')].forEach((si) => ss.push([...si.getElementsByTagName('t')].map((t) => t.textContent).join('')));
    const sheet = z.names.filter((n) => /^xl\/worksheets\/sheet\d+\.xml$/.test(n)).sort((a, b) => parseInt(a.match(/\d+/)[0]) - parseInt(b.match(/\d+/)[0]))[0];
    if (!sheet) throw new Error('sheet');
    const rows = [];
    [...X(await z.read(sheet)).getElementsByTagName('row')].forEach((r) => { const row = []; [...r.getElementsByTagName('c')].forEach((c) => { const ref = (c.getAttribute('r') || '').replace(/\d+/g, ''); let col = 0; for (const ch of ref) col = col * 26 + ch.charCodeAt(0) - 64; col = col ? col - 1 : row.length; const tp = c.getAttribute('t'); const v = c.getElementsByTagName('v')[0]; let val = tp === 's' ? ss[+(v && v.textContent)] : tp === 'inlineStr' ? [...c.getElementsByTagName('t')].map((t) => t.textContent).join('') : v ? v.textContent : ''; row[col] = val == null ? '' : val; }); rows[(+r.getAttribute('r') || rows.length + 1) - 1] = row; });
    return rows.filter(Boolean);
  }
  function parseCsv(txt) {
    txt = txt.replace(/^﻿/, ''); const first = txt.split(/\r?\n/)[0] || '';
    const d = [';', '\t', ','].map((c) => [c, first.split(c).length]).sort((a, b) => b[1] - a[1])[0][0];
    const rows = []; let row = [], cur = '', q = false;
    for (let i = 0; i < txt.length; i++) { const ch = txt[i];
      if (q) { if (ch === '"') { if (txt[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; }
      else if (ch === '"') q = true; else if (ch === d) { row.push(cur); cur = ''; } else if (ch === '\n' || ch === '\r') { if (ch === '\r' && txt[i + 1] === '\n') i++; row.push(cur); rows.push(row); row = []; cur = ''; } else cur += ch; }
    if (cur || row.length) { row.push(cur); rows.push(row); }
    return rows;
  }
  const lvOf = (s) => { s = String(s || '').trim().toLowerCase(); return !s ? '' : /^(e|oson|easy|лёгк|легк|прост)/.test(s) ? 'e' : /^(h|qiyin|hard|трудн|сложн)/.test(s) ? 'h' : /^(m|o.?rta|medium|средн)/.test(s) ? 'm' : ''; };
  const ANS = { A: 0, B: 1, C: 2, D: 3, 'А': 0, 'Б': 1, 'В': 2, 'Г': 3 };
  // Ustunlar: Savol | A | B | C | D | To'g'ri javob (A–D, 1–4 yoki javob matni) | Daraja | Variant
  function rowsToQs(rows, defLv) {
    const out = [], bad = [];
    rows.forEach((r, i) => {
      r = (r || []).map((x) => String(x == null ? '' : x).trim()); if (!r.some(Boolean)) return;
      if (i === 0 && r.some((c) => /^(savol|savollar|question|вопрос|топшириқ|topshiriq)/i.test(c))) return;
      const [t, A1, B1, C1, D1, ans, lv, v] = r; let o = [A1 || '', B1 || '', C1 || '', D1 || '']; while (o.length > 2 && !o[o.length - 1]) o.pop(); const s = String(ans || '').trim();
      let a = /^[1-4]$/.test(s) ? +s - 1 : s.length === 1 && ANS[s.toUpperCase()] != null ? ANS[s.toUpperCase()] : o.findIndex((x) => x && x.toLowerCase() === s.toLowerCase());
      const why = !t ? ui("savol matni yo'q") : o.some((x) => !x) ? ui("javoblardan biri bo'sh (kamida A va B kerak, oraliqda bo'sh qoldirmang)") : a < 0 || a >= o.length ? ui("to'g'ri javob ko'rsatilmagan (A, B, C yoki D yozing)") : '';
      if (why) { bad.push(`${i + 1}-qator: ${why}`); return; }
      out.push({ q: { id: rid(), t: t.slice(0, 1500), img: '', o: o.map((x) => x.slice(0, 400)), a, l: lvOf(lv) || defLv }, v: String(v || '').trim() === '2' ? 1 : String(v || '').trim() === '1' ? 0 : null });
    });
    return { out, bad };
  }
  // ---- Word (.docx): paragraflar, formatlash (qalin/rang/belgi), formulalar, rasmlar, avtomatik raqamlash ----
  async function readDocx(z) {
    const X = (s) => new DOMParser().parseFromString(s, 'application/xml');
    const kid = (el, n) => el && [...el.children].find((x) => x.tagName === n);
    const val = (el, n) => { const c = kid(el, n); return c ? c.getAttribute('w:val') || '' : null; };
    const rels = {}; const rx = await z.read('word/_rels/document.xml.rels');
    if (rx) [...X(rx).getElementsByTagName('Relationship')].forEach((r) => { rels[r.getAttribute('Id')] = r.getAttribute('Target'); });
    const nums = {}; const nx = await z.read('word/numbering.xml');
    if (nx) { const nd = X(nx), abs = {}; [...nd.getElementsByTagName('w:abstractNum')].forEach((a) => { const lv = {}; [...a.getElementsByTagName('w:lvl')].forEach((l) => { lv[l.getAttribute('w:ilvl')] = val(l, 'w:numFmt') || ''; }); abs[a.getAttribute('w:abstractNumId')] = lv; }); [...nd.getElementsByTagName('w:num')].forEach((n) => { nums[n.getAttribute('w:numId')] = abs[val(n, 'w:abstractNumId')] || {}; }); }
    const flags = (rPr) => { if (!rPr) return 0; let f = 0; const b = val(rPr, 'w:b'); if (b !== null && !/^(0|false|off)$/i.test(b)) f |= 1; const h = val(rPr, 'w:highlight'); if (h && h !== 'none') f |= 2; const sh = kid(rPr, 'w:shd'); if (sh && !/^(auto|ffffff|000000|)$/i.test(sh.getAttribute('w:fill') || '')) f |= 2; const c = val(rPr, 'w:color'); if (c && !/^(auto|000000|0d0d0d|1a1a1a|222222|262626|333333|404040|595959|1f1f1f)$/i.test(c)) f |= 4; const u = val(rPr, 'w:u'); if (u !== null && u !== 'none') f |= 8; return f; };
    const math = (el) => { let s = ''; for (const c of el.children) { const tn = c.tagName; if (tn === 'm:t') s += c.textContent; else if (tn === 'm:sSub') s += math(kid(c, 'm:e')) + '_{' + math(kid(c, 'm:sub')) + '}'; else if (tn === 'm:sSup') s += math(kid(c, 'm:e')) + '^{' + math(kid(c, 'm:sup')) + '}'; else if (tn === 'm:sSubSup') s += math(kid(c, 'm:e')) + '_{' + math(kid(c, 'm:sub')) + '}^{' + math(kid(c, 'm:sup')) + '}'; else if (tn === 'm:f') s += '(' + math(kid(c, 'm:num')) + ')/(' + math(kid(c, 'm:den')) + ')'; else if (tn === 'm:rad') s += '√(' + math(kid(c, 'm:e')) + ')'; else if (!/Pr$/.test(tn)) s += math(c); } return s; };
    const para = (p) => {
      let text = ''; const st = [], imgs = [];
      const add = (t, f) => { text += t; for (let i = 0; i < t.length; i++) st.push(f); };
      const run = (r) => { const rPr = kid(r, 'w:rPr'), f = flags(rPr), va = val(rPr, 'w:vertAlign');
        for (const c of r.children) { const tn = c.tagName;
          if (tn === 'w:t') { let t = c.textContent; if (t && va === 'subscript') t = '_{' + t + '}'; else if (t && va === 'superscript') t = '^{' + t + '}'; add(t, f); }
          else if (tn === 'w:tab' || tn === 'w:br' || tn === 'w:cr') add(' ', f);
          else if (tn === 'w:drawing' || tn === 'w:pict' || tn === 'w:object') { const bl = c.getElementsByTagName('a:blip')[0], im = c.getElementsByTagName('v:imagedata')[0]; const id = bl ? bl.getAttribute('r:embed') : im ? im.getAttribute('r:id') : null; if (id && rels[id]) imgs.push(rels[id]); } } };
      const walk = (el) => { for (const c of el.children) { const tn = c.tagName; if (tn === 'w:r') run(c); else if (tn === 'm:oMath' || tn === 'm:oMathPara') add(math(c), 0); else if (!/^w:(pPr|rPr|del|moveFrom|proofErr|bookmark)/.test(tn)) walk(c); } };
      walk(p);
      const np = kid(kid(p, 'w:pPr'), 'w:numPr'); let num = null;
      if (np) { const fmt = (nums[val(np, 'w:numId')] || {})[val(np, 'w:ilvl') || '0'] || ''; num = /letter|russian|aiueo|iroha/i.test(fmt) ? 'let' : /decimal|number|ordinal/i.test(fmt) ? 'dec' : null; }
      return { text, st, imgs, num };
    };
    const body = X(await z.read('word/document.xml')).getElementsByTagName('w:body')[0];
    const paras = [], grid = [];
    const block = (el) => { for (const c of el.children) { const tn = c.tagName;
      if (tn === 'w:p') paras.push(para(c));
      else if (tn === 'w:tbl') { const rows = [...c.children].filter((x) => x.tagName === 'w:tr').map((tr) => [...tr.children].filter((x) => x.tagName === 'w:tc'));
        const wide = rows.filter((r) => r.length >= 6).length;
        if (wide && wide >= rows.length - 1) { const cellRows = rows.map((r) => r.map((tc) => [...tc.getElementsByTagName('w:p')].map((p) => para(p).text).join(' ').trim()));
          const numCol = cellRows.filter((r) => r.length >= 7).length && cellRows.slice(1).filter((r) => /^\d+\.?$/.test(r[0] || '')).length >= Math.max(1, (cellRows.length - 1) / 2);
          cellRows.forEach((cells) => grid.push(numCol && cells.length >= 7 ? cells.slice(1) : cells)); }
        else rows.forEach((r) => r.forEach((tc) => block(tc))); }
      else if (tn === 'w:sdt') block(kid(c, 'w:sdtContent') || c); } };
    block(body);
    // rasmlar: kerak bo'lganda o'qiladi (EMF/WMF brauzerda ochilmaydi)
    const img = async (target) => { if (!target || /\.(emf|wmf)$/i.test(target)) return ''; const path = target.startsWith('/') ? target.slice(1) : 'word/' + target.replace(/^\.\//, ''); const b = await z.read(path, true); if (!b) return ''; try { return await shrink(b); } catch (e) { return ''; } };
    return { paras, grid, img };
  }
  // ---- PDF (matnli): pdf.js bilan qatorlarni tiklash; qalin shrift va pastki/yuqori indeks taniladi ----
  const PDFJS = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/';
  let pdfjsP = null;
  const loadPdfjs = () => pdfjsP || (pdfjsP = import(PDFJS + 'pdf.min.mjs').then((m) => { m.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.mjs'; return m; }).catch((e) => { pdfjsP = null; throw e; }));
  async function readPdf(buf) {
    const lib = await loadPdfjs(); const pdf = await lib.getDocument({ data: new Uint8Array(buf) }).promise;
    const paras = []; let chars = 0;
    for (let pn = 1; pn <= Math.min(pdf.numPages, 60); pn++) {
      const page = await pdf.getPage(pn); const tc = await page.getTextContent();
      const bold = {}; try { await page.getOperatorList(); } catch (e) { }
      const isBold = (fn) => { if (bold[fn] != null) return bold[fn]; let b = false; try { const f = page.commonObjs.has(fn) && page.commonObjs.get(fn); b = !!(f && /bold|black|heavy|semibold|demi/i.test(f.name || '')); } catch (e) { } return (bold[fn] = b); };
      const W = (page.view && page.view[2]) || 600;
      const items = tc.items.filter((it) => it.str !== undefined && (it.str.trim() || it.str === ' ')).map((it) => ({ s: it.str, x: it.transform[4], y: it.transform[5], h: Math.abs(it.transform[3]) || it.height || 10, w: it.width || 0, b: isBold(it.fontName) }));
      const lines = [];
      items.forEach((it) => { const L = lines.find((l) => Math.abs(l.y - it.y) < Math.max(l.h, it.h) * 0.55); if (L) { L.it.push(it); if (it.h > L.h) { L.h = it.h; L.y = it.y; } } else lines.push({ y: it.y, h: it.h, it: [it] }); });
      lines.sort((a, b) => b.y - a.y);
      const emit = (L, list) => {
        list = list.slice().sort((a, b) => a.x - b.x); let text = '', end = null; const st = [];
        list.forEach((it) => { let t = it.s; const small = it.h < L.h * 0.8 && t.trim() && t.trim().length <= 4 && end != null && it.x - end < L.h * 0.3;
          if (small && it.y > L.y + L.h * 0.15) t = '^{' + t.trim() + '}'; else if (small && it.y < L.y + L.h * 0.02) t = '_{' + t.trim() + '}';
          else if (end != null && it.x - end > L.h * 0.18 && !/\s$/.test(text) && !/^\s/.test(t)) { text += ' '; st.push(0); }
          text += t; for (let i = 0; i < t.length; i++) st.push(it.b ? 1 : 0); end = it.x + it.w; });
        if (text.trim()) { chars += text.trim().length; paras.push({ text, st, imgs: [], num: null }); }
      };
      // Ikki ustunli sahifa: o'rtadagi eng keng bo'sh «yo'lak» (ozgina kesib o'tuvchi qatorga ruxsat)
      const real = items.filter((it) => it.s.trim()); let g = null;
      if (real.length >= 12) {
        const B = 2, n = Math.ceil(W / B), cov = new Array(n).fill(0);
        real.forEach((it) => { for (let k = Math.max(0, Math.floor(it.x / B)); k <= Math.min(n - 1, Math.floor((it.x + it.w) / B)); k++) cov[k]++; });
        const lim = Math.max(1, Math.floor(real.length * 0.05)); let best = null, run = null;
        for (let k = Math.floor(n * 0.25); k <= Math.ceil(n * 0.75); k++) { if (cov[k] <= lim) { run = run || { a: k, b: k }; run.b = k; } else run = null; if (run && (!best || run.b - run.a > best.b - best.a)) best = { a: run.a, b: run.b }; }
        if (best && (best.b - best.a + 1) * B >= 12) { const gx = (best.a + best.b + 1) * B / 2, left = real.filter((it) => it.x < gx).length; if (left >= real.length * 0.15 && real.length - left >= real.length * 0.15) g = gx; }
      }
      if (g == null) { lines.forEach((L) => emit(L, L.it)); continue; }
      const parts = lines.map((L) => ({ L, l: L.it.filter((it) => it.x < g), r: L.it.filter((it) => it.x >= g) }));
      const colStart = /^\s*(\d{1,3}\s*[.)]|[A-EА-Д]\s*[).]|\d\s*[-–]?\s*(variant|вариант))/i;
      const rx = parts.filter((p) => p.r.length && colStart.test(p.r.slice().sort((a, b) => a.x - b.x).map((i) => i.s).join(' '))).map((p) => Math.min(...p.r.map((i) => i.x))).sort((a, b) => a - b);
      if (!rx.length) { lines.forEach((L) => emit(L, L.it)); continue; }
      const rStart = rx[Math.floor(rx.length / 2)];
      const isCol = (p) => p.r.length && Math.min(...p.r.map((i) => i.x)) <= rStart + 40;
      const first = parts.findIndex(isCol), last = parts.length - 1 - parts.slice().reverse().findIndex(isCol);
      parts.slice(0, first).forEach((p) => emit(p.L, p.L.it));          // sarlavha — butun qator
      parts.slice(first, last + 1).forEach((p) => p.l.length && emit(p.L, p.l)); // chap ustun
      parts.slice(first, last + 1).forEach((p) => p.r.length && emit(p.L, p.r)); // o'ng ustun
      parts.slice(last + 1).forEach((p) => emit(p.L, p.L.it));          // pastki qism
    }
    return { paras, chars };
  }
  const LAT = 'ABCDE', CYR = 'АБВГД', LOOK = { A: 'А', B: 'В', C: 'С', E: 'Е' };
  const letIdx = (ch) => { ch = String(ch || '').toUpperCase(); const i = LAT.indexOf(ch); if (i >= 0) return i; const j = CYR.indexOf(ch); if (j >= 0) return j; const k = Object.values(LOOK).indexOf(ch); return k >= 0 ? LAT.indexOf(Object.keys(LOOK)[k]) : -1; };
  const STAR = /^\s*[*+#✓✔]\s*|\s*(\(\+\)|[*+✓✔])\s*$/;
  // Bir qatordagi javoblarni ajratish: «A) 2  B) 3  C) 4  D) 5» yoki «A. javob»
  function splitOpts(p) {
    const t = p.text, m0 = t.match(/^\s*([*+#✓✔]?)\s*([A-EА-Д])\s*(\)|\.|:|\s[-–]\s)\s*/i);
    if (!m0 || letIdx(m0[2]) < 0) return null;
    const sep = m0[3].trim() || '-', starts = [{ at: 0, body: m0[0].length, star: !!m0[1] }];
    let i = letIdx(m0[2]) + 1, from = m0[0].length;
    while (i < 5) { const cand = [LAT[i], CYR[i], LOOK[LAT[i]]].filter(Boolean).map((c) => c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
      const re = new RegExp(`(\\s)([*+#]?)\\s*(?:${cand})\\s*${sep === ')' ? '\\)' : sep === '.' ? '\\.' : sep === ':' ? ':' : '[-–]'}\\s*`, 'gi'); re.lastIndex = from; const m = re.exec(t);
      if (!m) break; starts.push({ at: m.index + 1, body: m.index + m[0].length, star: !!m[2] }); from = m.index + m[0].length; i++; }
    return starts.map((s, k) => { const end = k + 1 < starts.length ? starts[k + 1].at : t.length; let txt = t.slice(s.body, end); let star = s.star; if (STAR.test(txt)) { star = true; txt = txt.replace(STAR, ''); }
      const seg = p.st.slice(s.body, end).filter((_, j) => /\S/.test(t[s.body + j])); const all = (b) => seg.length > 0 && seg.every((f) => f & b), any = (b) => seg.some((f) => f & b);
      return { text: txt.trim(), star, b: all(1), hi: any(2), col: any(4), u: all(8) }; });
  }
  const KEYP = /(\d{1,3})\s*[-–.):=]?\s*([A-EА-Д])(?![A-Za-zА-Яа-я])/gi;
  const keyLine = (t) => { const m = [...t.matchAll(KEYP)]; return m.length >= 3 && t.replace(KEYP, '').replace(/[\s,;.|]/g, '').length <= 3 ? m : null; };
  function parseTestParas(paras, defLv) {
    const qs = [], key = {}, bad = []; let cur = null, keyMode = false, v = null;
    const setKey = (ms) => ms.forEach((m) => { const n = +m[1], a = letIdx(m[2]); if (a < 0) return; key[`${v}:${n}`] = a; if (key[`*:${n}`] == null) key[`*:${n}`] = a; });
    const close = () => { if (cur) qs.push(cur); cur = null; };
    for (const p of paras) {
      const text = p.text.replace(/ /g, ' ').replace(/\s+/g, ' ').trim(); if (!text && !p.imgs.length) continue;
      const vm = text.length < 45 && !/\?/.test(text) && text.match(/(?:^|\s)([12])\s*[-–]?\s*(?:variant|вариант)|(?:variant|вариант)\s*[-–№]?\s*([12])/i);
      if (vm && !/^\s*[A-EА-Д]\s*[).]/i.test(text)) { close(); v = +(vm[1] || vm[2]) - 1; const ms = [...text.replace(vm[0], ' ').matchAll(KEYP)]; if (ms.length) setKey(ms); keyMode = keyMode || ms.length > 0 || /javob|kalit|ответ|ключ|answer/i.test(text); continue; }
      const kl = keyLine(text); if (kl) { close(); setKey(kl); continue; }
      if (text.length < 60 && !/\?/.test(text) && /^(to.?g.?ri\s+)?(javob|kalit|ответ|ключ|answer)/i.test(text)) { close(); keyMode = true; setKey([...text.matchAll(KEYP)]); continue; }
      if (keyMode) { const m1 = !/\?\s*$/.test(text) && text.match(/^\s*(\d{1,3})\s*[-–.):=]?\s*([A-EА-Д])(?![A-Za-zА-Яа-я])/i); if (m1) { const ms = [...text.matchAll(KEYP)]; setKey(text.replace(KEYP, '').replace(/[\s,;.|]/g, '').length <= 6 ? ms : [m1]); continue; } if (!/^\s*\d{1,3}\s*[.)]/.test(text) && !/^\s*[A-EА-Д]\s*[).]/i.test(text)) continue; keyMode = false; }
      let opts = splitOpts(Object.assign({}, p, { text: p.text.replace(/ /g, ' ').trim(), st: p.st.slice(p.text.length - p.text.replace(/^[\s ]+/, '').length) }));
      if (!opts && p.num === 'let' && cur && !/\?$/.test(text)) { let tx = text, star = false; if (STAR.test(tx)) { star = true; tx = tx.replace(STAR, ''); } const seg = p.st.filter((_, j) => /\S/.test(p.text[j])); opts = [{ text: tx.trim(), star, b: seg.length > 0 && seg.every((f) => f & 1), hi: seg.some((f) => f & 2), col: seg.some((f) => f & 4), u: seg.length > 0 && seg.every((f) => f & 8) }]; }
      if (opts) { if (!cur) { bad.push(`«${text.slice(0, 50)}${ui("» — savolsiz javob qatori")}`); continue; } opts.forEach((o) => cur.o.push(o)); if (!cur.img && p.imgs[0]) cur.img = p.imgs[0]; continue; }
      const m = text.match(/^\s*(\d{1,3})\s*[.)]\s*(?=\S)|^\s*(\d{1,3})\s+[-–]\s*/);
      if (m || p.num === 'dec' || !cur || cur.o.length >= 2) { close(); cur = { n: m ? +(m[1] || m[2]) : null, t: m ? text.slice(m[0].length) : text, o: [], img: p.imgs[0] || null, v }; }
      else if (!cur.o.length) { cur.t += '\n' + text; if (!cur.img && p.imgs[0]) cur.img = p.imgs[0]; }
      else cur.o[cur.o.length - 1].text += ' ' + text;
    }
    close();
    const out = []; let nokey = 0, auto = 0;
    qs.filter((q) => q.o.length).forEach((q, i) => { // javobsiz qatorlar (sarlavha, «Ism: ___») savol emas
      const n = q.n || i + 1, label = questionNo(n);
      if (!q.t.trim() && !q.img) { bad.push(`${label}${ui(": savol matni yo'q")}`); return; }
      if (q.o.length < 2) { bad.push(`${label}${ui(": javob variantlari topilmadi")}`); return; }
      let a = key[`${q.v}:${n}`] ?? key[`null:${n}`] ?? key[`*:${n}`];
      if (a == null || a >= q.o.length) { a = null; for (const f of ['star', 'hi', 'col', 'b', 'u']) { const hit = q.o.map((o, j) => (o[f] ? j : -1)).filter((j) => j >= 0); if (hit.length === 1) { a = hit[0]; break; } } }
      let o = q.o.map((x) => x.text);
      if (o.length > 4) { const keep = [a == null ? 0 : a].concat(o.map((_, j) => j).filter((j) => j !== (a == null ? 0 : a)).slice(0, 3)).sort((x, y) => x - y); if (a != null) a = keep.indexOf(a); o = keep.map((j) => o[j]); }
      if (o.some((x) => !x)) { bad.push(`${label}${ui(": javoblardan biri bo'sh")}`); return; }
      const tidy = (s) => s.replace(/\}_\{/g, '').replace(/\}\^\{/g, '').slice(0, 1500);
      const nk = a == null; if (nk) nokey++; else auto++;
      out.push({ q: { id: rid(), t: tidy(q.t.trim()), img: '', o: o.map((x) => tidy(x).slice(0, 400)), a: nk ? 0 : a, l: defLv, nk: nk || undefined }, v: q.v, imgRef: q.img });
    });
    return { out, bad, nokey };
  }
  function downloadTemplate() {
    const lines = ["Savol;A;B;C;D;To'g'ri javob;Daraja;Variant", 'Suvning formulasi qaysi?;H_2O;CO_2;O_2;NaCl;A;oson;1', '2 + 3 nechaga teng?;4;5;6;7;B;o\'rtacha;1', 'x^2 = 9 bo\'lsa, musbat x = ?;1;3;9;81;3;qiyin;2'];
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' })); a.download = 'test-namunasi.csv'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function bankModal(t, vi, onAdd) {
    const mine = (A().mySubjects ? A().mySubjects() : ['chem']); const subs = subjects().filter(([id]) => mine.includes(id) && bankGrades(id).length);
    if (!subs.length) { toast(ui("Sizga biriktirilgan fanlarda tayyor test yo'q")); return; }
    const s0 = subs.find(([id]) => id === t.subj) ? t.subj : subs[0][0];
    modal(`<div class="ex-card-h"><h3>${ui("📚 Saytdagi testlardan qo'shish")}</h3><button class="ex-x" data-x aria-label="${ui("Yopish")}">✕</button></div>
      <form class="ex-form" novalidate><div class="ex-row"><label>${ui("Fan")}<select name="s">${subs.map(([id, nm]) => `<option value="${id}" ${id === s0 ? 'selected' : ''}>${esc(nm)}</option>`).join('')}</select></label><label>${ui("Sinf")}<select name="g"></select></label><label class="ex-part">${ui("Qism")}<select name="p"></select></label></div>
      <div class="ex-stu"><label class="ex-all"><input type="checkbox" id="exTAll"> ${ui("Hammasini belgilash")}</label><div class="ex-stl ex-tpl" id="exTl"></div></div>
      <div class="ex-row ex-r3"><label>${ui("Oson")}<input name="ce" type="number" min="0" max="50" value="3"></label><label>${ui("O'rtacha")}<input name="cm" type="number" min="0" max="50" value="4"></label><label>${ui("Qiyin")}<input name="ch" type="number" min="0" max="50" value="3"></label></div>
      <div class="ex-col"><label class="ex-all"><input type="radio" name="tv" value="cur" checked> ${l3((vi + 1) + "-variantga qo'shish", "Добавить в вариант " + (vi + 1), "Add to version " + (vi + 1))}</label><label class="ex-all"><input type="radio" name="tv" value="both"> ${ui("1 va 2-variantga (har biriga alohida savollar)")}</label></div>
      <p class="ex-mut" id="exBk"></p><div class="ex-acts"><button type="submit" class="btn">${ui("➕ Qo'shish")}</button><button type="button" class="btn sec" data-x>${ui("Bekor qilish")}</button></div></form>`, (w, close) => {
      const f = w.querySelector('form'), tl = w.querySelector('#exTl'), info = w.querySelector('#exBk');
      const fillG = () => { const gs = bankGrades(f.s.value); f.g.innerHTML = gs.map((g) => `<option value="${g}">${ZKSubjects.glabel(f.s.value, g, lang())}</option>`).join(''); fillP(); };
      const fillP = () => { const chem = f.s.value === 'chem'; w.querySelector('.ex-part').hidden = chem; f.p.innerHTML = chem ? '<option value="1">1</option>' : ZKSubjects.books(f.s.value, +f.g.value).map((b) => `<option value="${b.part}">${l3(b.part + "-qism", "Часть " + b.part, "Part " + b.part)}</option>`).join(''); fillT(); };
      const fillT = () => { const tp = bankTopics(f.s.value, +f.g.value, +f.p.value); tl.innerHTML = tp.length ? tp.map((x) => `<label><input type="checkbox" value="${x.n}"> ${x.num}. ${esc(x.t)}</label>`).join('') : `<p class="ex-mut">${ui("Mavzu yo'q.")}</p>`; w.querySelector('#exTAll').checked = false; };
      f.s.onchange = fillG; f.g.onchange = fillP; f.p.onchange = fillT; fillG();
      w.querySelector('#exTAll').onchange = (e) => tl.querySelectorAll('input').forEach((c) => { c.checked = e.target.checked; });
      f.onsubmit = async (e) => {
        e.preventDefault();
        const ns = [...tl.querySelectorAll('input:checked')].map((c) => +c.value); const counts = { easy: Math.max(0, +f.ce.value | 0), medium: Math.max(0, +f.cm.value | 0), hard: Math.max(0, +f.ch.value | 0) };
        if (!ns.length) { toast(ui("Kamida bitta mavzuni belgilang")); return; } if (!(counts.easy + counts.medium + counts.hard)) { toast(ui("Savollar sonini kiriting")); return; }
        const sb = f.querySelector('[type=submit]'); sb.disabled = true; info.textContent = ui("Savollar tayyorlanmoqda…");
        try {
          const { P, missing } = await bankPool(f.s.value, +f.g.value, +f.p.value, ns);
          const used = new Set(); t.vars.forEach((v) => v.qs.forEach((q) => used.add(String(q.t).toLowerCase() + '|' + String(q.o[q.a] || '').toLowerCase())));
          const both = f.tv.value === 'both', want = counts.easy + counts.medium + counts.hard;
          const res = both ? [pickQs(P, counts, used), pickQs(P, counts, used)] : [pickQs(P, counts, used)];
          const got = res.reduce((a, l) => a + l.length, 0);
          if (!got) { sb.disabled = false; info.textContent = missing ? ui("Tanlangan mavzularning dars mazmuni hali yuklanmagan — savol topilmadi.") : ui("Bu mavzularda mos savol topilmadi."); return; }
          if (!t.subj || t.subj === 'chem') t.subj = f.s.value;
          onAdd(res, both);
          close();
          const short = res.some((l) => l.length < want);
          toast(`${got} ${ui("ta savol qo'shildi")}${short ? ` ${ui("(mavzularda savol kamroq ekan)")}` : ''}${missing ? ` · ${missing} ${ui("ta mavzu hali yuklanmagan")}` : ''}`);
        } catch (err) { sb.disabled = false; info.textContent = err.code === 'perm' ? ui("Tanlangan mavzularning darslari ochilmadi: ular hali yuklanmagan yoki fan sizga biriktirilmagan. Boshqa qism yoki mavzuni tanlab ko'ring.") : `${ui("Savollar yuklanmadi:")} ` + (err.code || err.message); }
      };
    });
  }

  /* ================= O'QITUVCHI ================= */
  const st = { tab: 'tests', edit: null };
  // Mavzu (hikoya) sahifasidagi «Test tuzib yuborish»: shu mavzu savollaridan 10 talik test → saqlash → yuborish oynasi
  async function fromTopic(pre, app) {
    toast(ui("Savollar tayyorlanmoqda…"));
    try {
      const { P } = await bankPool(pre.subj, +pre.g, +pre.part, [+pre.n]);
      const qs = pickQs(P, { easy: 3, medium: 4, hard: 3 }, new Set());
      if (!qs.length) { toast(ui("Bu mavzuda test savollari topilmadi (dars mazmuni hali yuklanmagan bo'lishi mumkin)")); return; }
      const t = { owner: A().user.uid, title: pre.title, subj: pre.subj, topic: pre.title, level: 'm', ref: pre.ref || '', vars: [{ qs }], created: Date.now(), updated: Date.now() };
      const id = rid(); await B().set('examTests', id, t); t.id = id;
      st.tab = 'tests'; teacherPage(app);
      toast(`${qs.length} ${ui("ta savolli test tuzildi")}`);
      assignForm(t, app);
    } catch (e) { toast(e.code === 'perm' ? ui("Bu mavzu sizga biriktirilmagan fanga tegishli") : `${ui("Test tuzilmadi:")} ` + (e.code || e.message)); }
  }
  const drafts = new WeakMap();
  function teacherPage(app, draft) {
    let pre = null; try { pre = JSON.parse(sessionStorage.getItem('zk_ex_from') || 'null'); sessionStorage.removeItem('zk_ex_from'); } catch (e) { }
    if (pre && pre.subj) { st.tab = 'tests'; setTimeout(() => fromTopic(pre, app), 0); }
    let hpre = null; try { hpre = JSON.parse(sessionStorage.getItem('zk_hw_from') || 'null'); sessionStorage.removeItem('zk_hw_from'); } catch (e) { }
    if (hpre && hpre.subj) { st.tab = 'hw'; setTimeout(() => hwForm(hpre, app), 0); }
    const u = A().user;
    app.innerHTML = `<div class="page-h"><div class="wrap"><div class="crumbs"><a href="#home">${ui("Bosh sahifa")}</a> ${ui("/ Testlar")}</div><h1>${ui("📝 Testlar va uy vazifalari")}</h1><p class="sub">${ui("Test yarating, uy vazifasi bering, sinfga yuboring va natijalarni real vaqtda kuzating.")}</p></div></div>
      <div class="wrap ex-wrap"><div class="seg ex-tabs" role="group" aria-label="${ui("Bo'limlar")}"><button data-t="tests" class="${st.tab === 'tests' ? 'on' : ''}">${ui("📚 Testlarim")}</button><button data-t="sent" class="${st.tab === 'sent' ? 'on' : ''}">${ui("📤 Yuborilganlar")}</button><button data-t="hw" class="${st.tab === 'hw' ? 'on' : ''}">${ui("🏠 Uy vazifalari")}</button><button data-t="wk" class="${st.tab === 'wk' ? 'on' : ''}">${ui("🏆 Haftalik reyting")}</button><button data-t="cup" class="${st.tab === 'cup' ? 'on' : ''}">${ui("🏫 Sinflar bellashuvi")}</button><button data-t="new" class="${st.tab === 'new' ? 'on' : ''}">${ui("➕ Yangi test")}</button></div><div id="exBody" class="ex-body"><div class="zk-lazy" role="status"><span class="zk-lazy-spin"></span>${ui("Yuklanmoqda…")}</div></div></div>`;
    app.querySelectorAll('.ex-tabs button').forEach((b) => { b.onclick = () => { st.tab = b.dataset.t; if (st.tab === 'new') st.edit = null; teacherPage(app); }; });
    const body = app.querySelector('#exBody');
    if (st.tab === 'new') return editor(body, draft ? draft.t : st.edit, app, draft?.vi);
    if (st.tab === 'tests') return testList(body, app, u);
    if (st.tab === 'hw') return hwList(body, app, u);
    if (st.tab === 'wk') { wkPublish(true); return wkTeacher(body); }
    if (st.tab === 'cup') return ZKLazy.cup().then(() => ZKCup.teacher(body)).catch((e) => { body.innerHTML = `<p class="ex-err">${ui("Yuklanmadi:")} ${esc((e && e.message) || '')}</p>`; });
    return sentList(body, app, u);
  }
  async function testList(body, app, u) {
    let list = []; try { list = await B().list('examTests', 'owner', u.uid); } catch (e) { body.innerHTML = `<p class="ex-err">${ui("Testlar yuklanmadi:")} ${esc(e.code || e.message)}</p>`; return; }
    list.sort((a, b) => (b.updated || 0) - (a.updated || 0));
    if (!list.length) { body.innerHTML = `<div class="ex-empty"><p>${ui("Hali test yo'q.")}</p><button class="btn" id="exNew">${ui("➕ Birinchi testni yaratish")}</button></div>`; body.querySelector('#exNew').onclick = () => { st.tab = 'new'; st.edit = null; teacherPage(app); }; return; }
    body.innerHTML = `<div class="ex-grid">${list.map((t) => { const nq = (t.vars[0] || { qs: [] }).qs.length; return `<article class="ex-tc" data-id="${t.id}"><div class="ex-tc-h"><b>${esc(t.title)}</b>${lvTag(t.level)}</div><p class="ex-mut">${esc(subjName(t.subj))}${t.topic ? ' · ' + esc(t.topic) : ''}</p><p class="ex-mut">${nq} ${ui("ta savol ·")} ${t.vars.length} ${ui("variant")}</p><div class="ex-acts"><button class="btn sm" data-a="send">${ui("📤 Yuborish")}</button><button class="btn sm" data-a="live">${ui("🎮 Jonli")}</button><button class="btn sec sm" data-a="edit">${ui("✏️ Tahrirlash")}</button><button class="btn sec sm" data-a="copy">${ui("⧉ Nusxa")}</button><button class="btn sec sm" data-a="view">${ui("👁 Ko'rish")}</button><button class="btn sec sm ex-danger" data-a="del">🗑</button></div></article>`; }).join('')}</div>`;
    body.querySelectorAll('.ex-tc').forEach((c) => {
      const t = list.find((x) => x.id === c.dataset.id);
      c.querySelectorAll('[data-a]').forEach((b) => {
        b.onclick = async () => {
          const a = b.dataset.a;
          if (a === 'edit') { st.tab = 'new'; st.edit = t; teacherPage(app); }
          else if (a === 'view') preview(t);
          else if (a === 'send') assignForm(t, app);
          else if (a === 'live') liveForm(t, app);
          else if (a === 'copy') { const n = Object.assign({}, t, { title: t.title + ` ${ui("(nusxa)")}`, created: Date.now(), updated: Date.now() }); delete n.id; await B().set('examTests', rid(), n); toast(ui("Nusxa yaratildi")); teacherPage(app); }
          else if (a === 'del') modal(`<h3>${ui("Testni o'chirish")}</h3><p>«${esc(t.title)}${ui("» test bazasidan o'chiriladi. Yuborilgan nusxalar va natijalar saqlanib qoladi.")}</p><div class="ex-acts"><button class="btn ex-danger" id="exDelOk">${ui("O'chirish")}</button><button class="btn sec" data-x>${ui("Bekor qilish")}</button></div>`, (w, close) => { w.querySelector('#exDelOk').onclick = async () => { await B().del('examTests', t.id); close(); toast(ui("O'chirildi")); teacherPage(app); }; });
        };
      });
    });
  }
  function blankQ() { return { id: rid(), t: '', img: '', o: ['', '', '', ''], a: 0, l: 'm' }; }
  function editor(body, t0, app, selected = 0) {
    const t = t0 ? JSON.parse(JSON.stringify(t0)) : { title: '', subj: (subjects()[0] || ['chem'])[0], topic: '', level: 'm', vars: [{ qs: [blankQ()] }] };
    let vi = selected;
    const draw = () => {
      const qs = t.vars[vi].qs;
      drafts.set(body, { t, vi });
      body.innerHTML = `<form class="ex-form" novalidate>
        <div class="ex-row"><label>${ui("Test nomi")}<input name="title" required maxlength="120" value="${esc(t.title)}"></label><label>${ui("Fan")}<select name="subj">${subjects().map(([id, nm]) => `<option value="${id}" ${t.subj === id ? 'selected' : ''}>${esc(nm)}</option>`).join('')}</select></label></div>
        <div class="ex-row"><label>${ui("Mavzu")}<input name="topic" maxlength="120" value="${esc(t.topic)}"></label><label>${ui("Test darajasi")}<select name="level">${Object.entries(LV).map(([k, [n]]) => `<option value="${k}" ${t.level === k ? 'selected' : ''}>${ui(n)}</option>`).join('')}</select></label></div>
        <div class="ex-vars"><span>${ui("Variantlar:")}</span>${t.vars.map((_, i) => `<button type="button" class="${i === vi ? 'on' : ''}" data-v="${i}">${versionNo(i + 1)} (${t.vars[i].qs.length})</button>`).join('')}${t.vars.length < 2 ? `<button type="button" data-addv>${ui("➕ 2-variant qo'shish")}</button>` : `<button type="button" data-delv class="ex-danger">${ui("2-variantni olib tashlash")}</button>`}</div>
        <p class="ex-hint">${ui("Formula yozish:")} <code>x^2</code> → x², <code>H_2O</code> → H₂O, <code>x^{10}</code>${ui(". Diagramma yoki chizma — rasm sifatida qo'shing.")}</p>
        <ol class="ex-qs">${qs.map((q, i) => `<li class="ex-q" data-i="${i}"><div class="ex-q-h"><b>${questionNo(i + 1)}</b>${q.nk ? `<span class="ex-nk">${ui("⚠️ To'g'ri javobni belgilang")}</span>` : ''}<select data-f="l" aria-label="${ui("Savol darajasi")}">${Object.entries(LV).map(([k, [n]]) => `<option value="${k}" ${q.l === k ? 'selected' : ''}>${ui(n)}</option>`).join('')}</select><span class="ex-sp"></span><button type="button" data-q="up" title="${ui("Yuqoriga")}" ${i ? '' : 'disabled'}>↑</button><button type="button" data-q="dup" title="${ui("Nusxa")}">⧉</button><button type="button" data-q="del" title="${ui("O'chirish")}" class="ex-danger" ${qs.length > 1 ? '' : 'disabled'}>🗑</button></div>
          <textarea data-f="t" rows="2" maxlength="1500" placeholder="${ui("Savol matni")}" aria-label="${questionNo(i + 1)} — ${ui("Savol matni")}">${esc(q.t)}</textarea>
          <div class="ex-img">${q.img ? `<img src="${q.img}" alt="${ui("Savol rasmi")}"><button type="button" data-q="noimg">${ui("Rasmni olib tashlash")}</button>` : `<label class="btn sec sm">${ui("🖼 Rasm qo'shish")}<input type="file" accept="image/*" data-q="img" hidden></label>`}</div>
          <div class="ex-opts">${q.o.map((o, j) => `<label class="ex-opt ${q.a === j ? 'ok' : ''}"><input type="radio" name="a${i}" value="${j}" ${q.a === j ? 'checked' : ''} data-f="a" aria-label="${'ABCD'[j]} — ${ui("To'g'ri javob")}"><b>${'ABCD'[j]}</b><input data-f="o" data-j="${j}" maxlength="400" value="${esc(o)}" placeholder="${'ABCD'[j]} ${ui("javob")}"></label>`).join('')}</div><div class="ex-optn">${q.o.length < 4 ? `<button type="button" data-q="addo">➕ ${'ABCD'[q.o.length]} ${ui("javob")}</button>` : ''}${q.o.length > 2 ? `<button type="button" data-q="delo">➖ ${'ABCD'[q.o.length - 1]} ${ui("javobni olib tashlash")}</button>` : ''}</div></li>`).join('')}</ol>
        <div class="ex-acts"><button type="button" class="btn sec" data-addq>${ui("➕ Savol qo'shish")}</button><button type="button" class="btn sec" data-bank>${ui("📚 Saytdagi testlardan")}</button><label class="btn sec" tabindex="0">${ui("📄 Word, PDF, Excel yoki CSV dan")}<input type="file" accept=".docx,.pdf,.xlsx,.csv,.txt" data-xl hidden></label><button type="button" class="btn sec" data-paste>${ui("📋 Matndan joylash")}</button><button type="button" class="btn sec sm" data-tpl>${ui("⬇️ Excel namunasi")}</button></div>
        <p class="ex-hint">${ui("Word: «1. Savol» va «A) … B) … C) … D) …» ko'rinishida; to'g'ri javob — oxiridagi «Javoblar: 1-A, 2-C…» kaliti, javob oldidagi * yoki +, yoxud qalin/rangli/belgilangan javob. Excel ustunlari: Savol · A · B · C · D · To'g'ri javob (A–D) · Daraja · Variant (1 yoki 2). PDF — faqat matnli (Word'dan saqlangan); skanerlangan PDF o'qilmaydi. Eski .doc/.xls faylni avval .docx/.xlsx qilib saqlang.")}</p>
        <div class="ex-acts ex-sticky"><button type="submit" class="btn">${ui("💾 Saqlash")}</button><button type="button" class="btn sec" data-prev>${ui("👁 Ko'rib chiqish")}</button><span class="ex-mut" id="exSz"></span></div></form>`;
      const f = body.querySelector('form');
      const sync = () => { t.title = f.title.value.trim(); t.subj = f.subj.value; t.topic = f.topic.value.trim(); t.level = f.level.value; f.querySelectorAll('.ex-q').forEach((el) => { const q = qs[+el.dataset.i]; q.t = el.querySelector('[data-f=t]').value; q.l = el.querySelector('[data-f=l]').value; el.querySelectorAll('[data-f=o]').forEach((x) => { q.o[+x.dataset.j] = x.value; }); const r = el.querySelector('[data-f=a]:checked'); q.a = r ? +r.value : 0; }); const sz = JSON.stringify(t).length; body.querySelector('#exSz').textContent = `${ui("Hajm:")} ${Math.round(sz / 1024)} KB / 900 KB`; return sz; };
      f.addEventListener('input', sync); sync();
      f.querySelectorAll('[data-f=a]').forEach((r) => r.addEventListener('change', () => { const el = r.closest('.ex-q'), q = qs[+el.dataset.i]; if (q.nk) { delete q.nk; const w = el.querySelector('.ex-nk'); if (w) w.remove(); } }));
      f.querySelectorAll('[data-v]').forEach((b) => { b.onclick = () => { sync(); vi = +b.dataset.v; draw(); }; });
      const av = f.querySelector('[data-addv]'); if (av) av.onclick = () => { sync(); t.vars.push({ qs: [blankQ()] }); vi = 1; draw(); };
      const dv = f.querySelector('[data-delv]'); if (dv) dv.onclick = () => { sync(); t.vars = [t.vars[0]]; vi = 0; draw(); };
      f.querySelector('[data-addq]').onclick = () => { sync(); qs.push(blankQ()); draw(); const l = body.querySelectorAll('.ex-q'); l[l.length - 1].querySelector('textarea').focus(); };
      const isBlank = (q) => !String(q.t).trim() && !q.img && q.o.every((o) => !String(o).trim());
      const addTo = (v, list) => { while (t.vars.length <= v) t.vars.push({ qs: [] }); const L = t.vars[v].qs; if (L.length === 1 && isBlank(L[0])) L.length = 0; list.forEach((q) => L.push(q)); };
      f.querySelector('[data-bank]').onclick = () => { sync(); bankModal(t, vi, (res, both) => { if (both) { addTo(0, res[0]); addTo(1, res[1]); } else addTo(vi, res[0]); draw(); }); };
      f.querySelector('[data-tpl]').onclick = downloadTemplate;
      const xl = f.querySelector('[data-xl]'); xl.closest('label').onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); xl.click(); } };
      const report = (n, bad, nokey) => {
        const warn = nokey ? `<p class="ex-warn">⚠️ ${nokey} ${ui("ta savolda to'g'ri javob topilmadi — ular ⚠️ bilan belgilandi, saqlashdan oldin to'g'ri javobni tanlang.")}</p>` : '';
        if (bad.length || nokey) modal(`<h3>${n} ${ui("ta savol qo'shildi")}</h3>${warn}${bad.length ? `<p>${bad.length} ${ui("ta qator o'tkazib yuborildi:")}</p><ul class="ex-top">${bad.slice(0, 15).map((b) => `<li>${esc(b)}</li>`).join('')}</ul>${bad.length > 15 ? `<p class="ex-mut">${ui("… va yana")} ${bad.length - 15} ${ui("ta")}</p>` : ''}` : ''}<div class="ex-acts"><button class="btn" data-x>${ui("Tushunarli")}</button></div>`);
        else toast(`${n} ${ui("ta savol qo'shildi")}`);
      };
      const none = (bad, what) => modal(`<h3>${ui("Savol topilmadi")}</h3><p>${what}</p>${bad.length ? `<ul class="ex-top">${bad.slice(0, 15).map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}<p class="ex-hint">${ui("Word'da har savol «1. Savol matni», javoblar «A) …», «B) …» ko'rinishida bo'lsin. Excel uchun «⬇️ Excel namunasi»ni yuklab oling.")}</p><div class="ex-acts"><button class="btn" data-x>${ui("Tushunarli")}</button></div>`);
      const place = (out) => { [0, 1].forEach((v) => { const l = out.filter((x) => (x.v == null ? vi : x.v) === v).map((x) => x.q); if (l.length) addTo(v, l); }); draw(); };
      const fromParas = async (paras, grid, img) => {
        const r1 = parseTestParas(paras, t.level || 'm'), r2 = grid && grid.length ? rowsToQs(grid, t.level || 'm') : { out: [], bad: [] };
        if (img) for (const x of r1.out) if (x.imgRef) x.q.img = await img(x.imgRef);
        const out = r1.out.concat(r2.out), bad = r1.bad.concat(r2.bad);
        if (!out.length) { none(bad, ui("Matnda test savollari aniqlanmadi.")); return; }
        place(out); report(out.length, bad, r1.nokey);
      };
      xl.onchange = async () => {
        sync(); const file = xl.files[0]; if (!file) return;
        try {
          const buf = await file.arrayBuffer(), h = new Uint8Array(buf, 0, Math.min(4, buf.byteLength));
          if (h[0] === 0x25 && h[1] === 0x50 && h[2] === 0x44 && h[3] === 0x46) { // %PDF
            let r; try { r = await readPdf(buf); } catch (e) { toast(ui("PDF o'qilmadi (internet sekin bo'lishi mumkin) — qayta urinib ko'ring")); return; }
            if (r.chars < 20) { modal(`<h3>${ui("PDF ichida matn yo'q")}</h3><p>${ui("Bu PDF skanerlangan yoki rasmga olingan — undagi yozuvlar rasm ko'rinishida. Testni Word faylga ko'chiring yoki «📋 Matndan joylash» orqali kiriting.")}</p><div class="ex-acts"><button class="btn" data-x>${ui("Tushunarli")}</button></div>`); return; }
            await fromParas(r.paras); return;
          }
          if (h[0] === 0xd0 && h[1] === 0xcf) { toast(ui("Eski .doc/.xls format o'qilmaydi — faylni .docx yoki .xlsx qilib saqlang")); return; }
          if (h[0] === 0x50 && h[1] === 0x4b) {
            const z = await unzip(buf);
            if (z.names.includes('word/document.xml')) { const d = await readDocx(z); await fromParas(d.paras, d.grid, d.img); return; }
            const { out, bad } = rowsToQs(await readXlsx(buf), t.level || 'm');
            if (!out.length) { none(bad, ui("Faylda to'g'ri to'ldirilgan qator yo'q.")); return; }
            place(out); report(out.length, bad, 0); return;
          }
          const txt = new TextDecoder().decode(buf), rows = parseCsv(txt);
          if (rows.filter((r) => r.length >= 6).length >= Math.max(1, rows.filter((r) => r.some((c) => c.trim())).length - 1)) { const { out, bad } = rowsToQs(rows, t.level || 'm'); if (out.length) { place(out); report(out.length, bad, 0); return; } }
          await fromParas(txt.split(/\r?\n/).map((l) => ({ text: l, st: [...l].map(() => 0), imgs: [], num: null })));
        } catch (e) { console.warn('import', e); toast(ui("Fayl o'qilmadi. .docx, .pdf, .xlsx yoki .csv faylni tanlang")); }
        finally { xl.value = ''; }
      };
      f.querySelector('[data-paste]').onclick = () => { sync(); modal(`<div class="ex-card-h"><h3>${ui("📋 Matndan joylash")}</h3><button class="ex-x" data-x aria-label="${ui("Yopish")}">✕</button></div><p class="ex-hint">${ui("Word yoki boshqa joydan testni nusxalab shu yerga joylang. To'g'ri javobni oxirida «Javoblar: 1-A, 2-B…» ko'rinishida yoki javob oldiga * qo'yib ko'rsating.")}</p><textarea id="exPaste" rows="12" style="width:100%;box-sizing:border-box;font:inherit;padding:10px;border-radius:10px;border:1px solid var(--line,#d1d5db)" placeholder="${ui("1. Suvning formulasi qaysi?&#10;A) H2O&#10;B) CO2&#10;C) O2&#10;D) NaCl&#10;&#10;Javoblar: 1-A")}"></textarea><div class="ex-acts"><button class="btn" id="exPasteOk">${ui("➕ Qo'shish")}</button><button class="btn sec" data-x>${ui("Bekor qilish")}</button></div>`, (w, close) => { w.querySelector('#exPasteOk').onclick = async () => { const txt = w.querySelector('#exPaste').value; if (!txt.trim()) { toast(ui("Matn joylang")); return; } close(); await fromParas(txt.split(/\r?\n/).map((l) => ({ text: l, st: [...l].map(() => 0), imgs: [], num: null }))); }; }); };
      f.querySelectorAll('[data-q]').forEach((b) => {
        const i = +b.closest('.ex-q').dataset.i, k = b.dataset.q;
        if (k === 'img') b.onchange = async () => { sync(); if (!b.files[0]) return; try { qs[i].img = await shrink(b.files[0]); draw(); } catch (e) { toast(ui("Rasm o'qilmadi")); } };
        else b.onclick = () => { sync(); if (k === 'up') [qs[i - 1], qs[i]] = [qs[i], qs[i - 1]]; else if (k === 'dup') qs.splice(i + 1, 0, Object.assign(JSON.parse(JSON.stringify(qs[i])), { id: rid() })); else if (k === 'del') qs.splice(i, 1); else if (k === 'noimg') qs[i].img = ''; else if (k === 'addo' && qs[i].o.length < 4) qs[i].o.push(''); else if (k === 'delo' && qs[i].o.length > 2) { qs[i].o.pop(); if (qs[i].a >= qs[i].o.length) qs[i].a = 0; } draw(); };
      });
      f.querySelector('[data-prev]').onclick = () => { sync(); preview(t); };
      f.onsubmit = async (e) => {
        e.preventDefault(); const sz = sync();
        const nkN = t.vars.reduce((n, v) => n + v.qs.filter((q) => q.nk).length, 0);
        const bad = !t.title ? ui("Test nomini kiriting") : nkN ? `${nkN} ${ui("ta savolda to'g'ri javob belgilanmagan (⚠️ belgili savollar)")}` : t.vars.some((v) => v.qs.some((q) => !q.t.trim() && !q.img)) ? ui("Har bir savolga matn yoki rasm kiriting") : t.vars.some((v) => v.qs.some((q) => q.o.some((o) => !o.trim()))) ? ui("Barcha javob variantlarini to'ldiring") : sz > 900000 ? ui("Test juda katta (rasmlar ko'p). Rasmlarni kamaytiring yoki testni ikkiga bo'ling") : '';
        if (bad) { toast(bad); return; }
        const id = (t0 && t0.id) || rid(); const doc = { owner: A().user.uid, title: t.title, subj: t.subj, topic: t.topic, level: t.level, ref: t.ref || '', vars: t.vars.map((v) => ({ qs: v.qs.map(({ nk, ...q }) => q) })), created: (t0 && t0.created) || Date.now(), updated: Date.now() };
        try { await B().set('examTests', id, doc); toast(ui("Saqlandi")); st.tab = 'tests'; st.edit = null; teacherPage(app); } catch (err) { toast(`${ui("Saqlanmadi:")} ` + (err.code || err.message)); }
      };
    };
    draw();
  }
  function qView(q, num, order, sel, opts) {
    if (q.k === 'txt') { const c = opts && opts.c, ro = opts && opts.ro, ok = sel != null && c != null && txtOk(sel, c);
      return `<div class="ex-qv" data-q="${esc(q.id)}"><div class="ex-qv-h"><b>${questionNo(num)}</b><span class="ex-lv hw-k">${ui(HWK.txt)}</span></div><div class="ex-qt">${fx(q.t)}</div>${q.img ? `<img class="ex-qimg" src="${q.img}" alt="${ui("Savol rasmi")}">` : ''}
        <div class="ex-txt">${ro ? (sel != null ? `<p class="ex-ta ${c != null ? (ok ? 'ok' : 'no') : ''}">${c != null ? (ok ? '✓' : '✗') : ''} ${sel === -1 ? '' : esc(sel)}</p>` : '') : `<label class="zk-sr" for="exTi">${ui("Javobingiz")}</label><textarea id="exTi" class="ex-ti" rows="2" maxlength="300" placeholder="${ui("Javobingizni shu yerga yozing")}">${esc(sel == null ? '' : sel)}</textarea><small class="ex-mut">${ui("Javobni yozing — saqlash avtomatik.")}</small>`}
        ${c != null ? `<p class="ex-tc-ok">${ui("✓ To'g'ri javob:")} <b>${esc(String(c).split(';').map((x) => x.trim()).filter(Boolean).join(' / '))}</b></p>` : ''}</div></div>`; }
    return `<div class="ex-qv" data-q="${esc(q.id)}"><div class="ex-qv-h"><b>${questionNo(num)}</b>${q.k && HWK[q.k] && q.k !== 'mcq' ? `<span class="ex-lv hw-k">${ui(HWK[q.k])}</span>` : lvTag(q.l)}</div><div class="ex-qt">${fx(q.t)}</div>${q.img ? `<img class="ex-qimg" src="${q.img}" alt="${ui("Savol rasmi")}">` : ''}<div class="ex-ch">${order.map((j, k) => `<button type="button" class="ex-cb ${sel === j ? 'on' : ''} ${opts && opts.c === j ? 'ok' : ''} ${opts && opts.c != null && sel === j && sel !== opts.c ? 'no' : ''}" data-j="${j}" ${opts && opts.ro ? 'disabled' : ''} aria-pressed="${sel === j}"><b>${'ABCD'[k]}</b><span>${fx(q.o[j])}</span></button>`).join('')}</div></div>`;
  }
  function preview(t) {
    let vi = 0;
    const html = () => `<div class="ex-card-h"><h3>👁 ${esc(t.title || ui("Test"))}</h3><button class="ex-x" data-x aria-label="${ui("Yopish")}">✕</button></div><p class="ex-mut">${esc(subjName(t.subj))}${t.topic ? ' · ' + esc(t.topic) : ''} · ${lvTag(t.level)}</p>${t.vars.length > 1 ? `<div class="ex-vars">${t.vars.map((_, i) => `<button type="button" data-pv="${i}" class="${i === vi ? 'on' : ''}">${versionNo(i + 1)}</button>`).join('')}</div>` : ''}<div class="ex-scroll">${t.vars[vi].qs.map((q, i) => qView(q, i + 1, q.o.map((_, j) => j), -1, { c: q.a, ro: true })).join('')}</div>`;
    modal(html(), (w) => { const wire = () => w.querySelectorAll('[data-pv]').forEach((b) => { b.onclick = () => { vi = +b.dataset.pv; w.querySelector('.ex-card').innerHTML = html(); wire(); }; }); wire(); });
  }
  const dtLocal = (ms) => { const d = new Date(ms - new Date(ms).getTimezoneOffset() * 60000); return d.toISOString().slice(0, 16); };
  // Sinflar ro'yxati ikki guruhda: boshlang'ich (1–4) va yuqori (5–11, A/B/C darajalar)
  function clsOpts(classes) {
    const SJx = window.ZKSubjects; if (!SJx || !SJx.clsStage) return classes.map((c) => `<option>${esc(c)}</option>`).join('');
    const g = { pri: [], up: [], x: [] }; classes.forEach((c) => g[SJx.clsStage(c) || 'x'].push(c));
    const o = (l) => l.map((c) => `<option>${esc(c)}</option>`).join('');
    return (g.pri.length ? `<optgroup label="${esc(SJx.stageName('pri', lang()))}">${o(g.pri)}</optgroup>` : '') + (g.up.length ? `<optgroup label="${esc(SJx.stageName('up', lang()))}">${o(g.up)}</optgroup>` : '') + (g.x.length ? `<optgroup label="${l3('Boshqa', 'Другие', 'Other')}">${o(g.x)}</optgroup>` : '');
  }
  async function assignForm(t, app) {
    let users = []; try { users = (await B().list('users', 'role', 'student')).filter((u) => u.status !== 'pending' && !u.disabled); } catch (e) { toast(ui("O'quvchilar ro'yxati yuklanmadi")); return; }
    const classes = [...new Set(users.map((u) => u.cls || '—'))].sort();
    const subOn = (u) => !!(window.ZKSub && ZKSub.status(ZKSub.subOf(u, t.subj), Date.now()).active);
    const subbers = users.filter(subOn);
    const now = Date.now();
    modal(`<div class="ex-card-h"><h3>📤 «${esc(t.title)}${ui("» ni yuborish")}</h3><button class="ex-x" data-x aria-label="${ui("Yopish")}">✕</button></div>
      <form class="ex-form" novalidate><div class="ex-row"><label>${ui("Sinf")}<select name="cls"><option value="">${ui("— tanlang —")}</option>${subbers.length ? `<option value="__sub">⭐ ${esc(subjName(t.subj))} ${ui("obunachilari (")}${subbers.length})</option>` : ''}${clsOpts(classes)}</select></label><label>${ui("Vaqt (daqiqa)")}<input name="dur" type="number" min="1" max="300" value="20"></label></div>
      <div id="exStu" class="ex-stu"><p class="ex-mut">${ui("Avval sinfni tanlang.")}</p></div>
      <div class="ex-row"><label>${ui("Boshlanishi")}<input name="start" type="datetime-local" value="${dtLocal(now)}"></label><label>${ui("Yakunlanishi")}<input name="end" type="datetime-local" value="${dtLocal(now + 7 * 864e5)}"></label></div>
      <div class="ex-row"><label>${ui("Urinishlar soni")}<select name="tries">${[1, 2, 3, 5].map((n) => `<option value="${n}">${n === 1 ? ui("1 (qayta ishlash yo'q)") : n + ` ${ui("ta")}`}</option>`).join('')}</select></label><label>${ui("Variantlar")}<select name="vm" ${t.vars.length > 1 ? '' : 'disabled'}><option value="auto">${ui("Avtomatik (navbat bilan)")}</option><option value="1">${ui("Hammasiga 1-variant")}</option>${t.vars.length > 1 ? `<option value="2">${ui("Hammasiga 2-variant")}</option><option value="man">${ui("O'qituvchi tanlaydi")}</option>` : ''}</select></label></div>
      <label class="ex-chk"><input type="checkbox" name="board" checked> <span>${ui("🏆 Reytingni o'quvchilarga ko'rsatish — kim ko'p to'g'ri va tez yechgani (yakunlaganlar ro'yxati)")}</span></label>
      <p class="ex-warn">${ui("⚠️ Yuborilgan test — alohida nusxa: keyinroq testni tahrirlasangiz, yuborilgan nusxa o'zgarmaydi.")}</p>
      <div class="ex-acts"><button type="submit" class="btn">${ui("📤 Yuborish")}</button><button type="button" class="btn sec" data-x>${ui("Bekor qilish")}</button></div></form>`, (w, close) => {
      const f = w.querySelector('form'), box = w.querySelector('#exStu');
      const drawStu = () => {
        const list = (f.cls.value === '__sub' ? subbers : users.filter((u) => (u.cls || '—') === f.cls.value)).sort((a, b) => String(a.cls || '').localeCompare(String(b.cls || '')) || String(a.name).localeCompare(String(b.name)));
        if (!list.length) { box.innerHTML = `<p class="ex-mut">${ui("Bu sinfda o'quvchi yo'q.")}</p>`; return; }
        const man = f.vm.value === 'man';
        box.innerHTML = `<label class="ex-all"><input type="checkbox" id="exAll" checked> ${ui("Butun sinf (")}${list.length})</label><div class="ex-stl">${list.map((u, i) => `<label><input type="checkbox" value="${u.id}" checked> ${esc(u.name || u.login)}${f.cls.value === '__sub' ? ` <span class="ex-mut">(${esc(u.cls || '—')})</span>` : ''}${man ? ` <select data-vu="${u.id}"><option value="0" ${i % 2 ? '' : 'selected'}>1-v</option><option value="1" ${i % 2 ? 'selected' : ''}>2-v</option></select>` : ''}</label>`).join('')}</div>`;
        box.querySelector('#exAll').onchange = (e) => box.querySelectorAll('.ex-stl input').forEach((c) => { c.checked = e.target.checked; });
      };
      f.cls.onchange = drawStu; f.vm.onchange = drawStu;
      f.onsubmit = async (e) => {
        e.preventDefault();
        const uids = [...box.querySelectorAll('.ex-stl input:checked')].map((c) => c.value);
        const dur = Math.round(+f.dur.value), start = new Date(f.start.value).getTime(), end = new Date(f.end.value).getTime();
        const bad = !uids.length ? ui("Kamida bitta o'quvchini tanlang") : !(dur >= 1 && dur <= 300) ? ui("Vaqt 1–300 daqiqa bo'lsin") : !(end > start) ? ui("Yakunlanish vaqti boshlanishdan keyin bo'lsin") : end < Date.now() ? ui("Yakunlanish vaqti o'tib ketgan") : '';
        if (bad) { toast(bad); return; }
        const vmap = {}; const vm = t.vars.length > 1 ? f.vm.value : '1';
        uids.forEach((u, i) => { vmap[u] = vm === 'auto' ? i % 2 : vm === '2' ? 1 : vm === 'man' ? +(box.querySelector(`[data-vu="${u}"]`) || { value: 0 }).value : 0; });
        const aid = rid(), me = A().user;
        const vars = t.vars.map((v) => ({ qs: v.qs.map((q) => ({ id: q.id, t: q.t, img: q.img || '', o: q.o, l: q.l })) }));
        const keys = t.vars.map((v) => ({ k: v.qs.map((q) => q.a) }));
        const doc = { owner: me.uid, ownerName: me.name || me.login || "O'qituvchi", testId: t.id, title: t.title, subj: t.subj, topic: t.topic || '', ref: t.ref || '', level: t.level, nq: vars[0].qs.length, dur, start: start <= Date.now() + 120000 ? B().NOW : new Date(start), end: new Date(end), tries: +f.tries.value, cls: f.cls.value === '__sub' ? subjName(t.subj) + ' obunachilari' : f.cls.value, uids, vmap, vars, reveal: false, board: f.board.checked ? { on: true, list: [], sig: '', upd: 0 } : { on: false }, created: B().NOW };
        const sb = f.querySelector('[type=submit]'); sb.disabled = true;
        try { await B().set('examKeys', aid, { owner: me.uid, keys }); await B().put('examAssign', aid, doc); if (window.ZKTg) ZKTg.notify(aid); close(); toast(`${ui("Yuborildi:")} ${uids.length} ${ui("o'quvchi")}`); st.tab = 'sent'; teacherPage(app); } catch (err) { sb.disabled = false; toast(`${ui("Yuborilmadi:")} ` + (err.code || err.message)); }
      };
    });
  }
  async function sentList(body, app, u) {
    let list = []; try { list = (await B().list('examAssign', 'owner', u.uid)).filter((a) => !isHw(a) && !isWk(a)); } catch (e) { body.innerHTML = `<p class="ex-err">${ui("Yuklanmadi:")} ${esc(e.code || e.message)}</p>`; return; }
    list.sort((a, b) => (b.created || 0) - (a.created || 0));
    if (!list.length) { body.innerHTML = `<div class="ex-empty"><p>${ui("Hali test yuborilmagan.")}</p><button class="btn" id="exToTests">${ui("📚 Testlarim")}</button></div>`; body.querySelector('#exToTests').onclick = () => { st.tab = 'tests'; teacherPage(app); }; return; }
    const now = Date.now();
    body.innerHTML = `<div class="ex-grid">${list.map((a) => `<a class="ex-tc" href="#${isLive(a) ? 'live' : 'exams/a'}/${a.id}"><div class="ex-tc-h"><b>${isLive(a) ? '🎮 ' : ''}${esc(a.title)}</b>${lvTag(a.level)}</div><p class="ex-mut">${esc(subjName(a.subj))} · ${esc(a.cls)} · ${a.uids.length} ${ui("o'quvchi")}</p><p class="ex-mut">${a.nq} ${ui("savol ·")} ${a.dur} ${ui("daq ·")} ${fmtD(a.start)} — ${fmtD(a.end)}</p><span class="ex-st ${now > a.end ? 'off' : now < a.start ? 'wait' : 'on'}">${now > a.end ? ui("Yakunlangan") : now < a.start ? ui("Kutilmoqda") : ui("Faol")}</span></a>`).join('')}</div>`;
  }
  // Monitoring: real vaqt (urinishlar va natijalar kuzatiladi), baholash avtomatik
  let monStop = [];
  function stopMon() { monStop.forEach((f) => f()); monStop = []; }
  async function monitor(app, aid) {
    stopMon();
    app.innerHTML = `<div class="wrap"><div class="zk-lazy" role="status"><span class="zk-lazy-spin"></span>${ui("Yuklanmoqda…")}</div></div>`;
    const b = B(); let as = await b.getT('examAssign', aid); if (!as) { app.innerHTML = `<div class="wrap"><p class="ex-err">${ui("Test topilmadi.")}</p></div>`; return; } as.id = aid;
    let users = {}; try { (await b.list('users', 'role', 'student')).forEach((x) => { users[x.id] = x; }); } catch (e) { }
    let atts = [], res = {}, grading = false;
    const draw = () => {
      if (!app.isConnected || location.hash !== '#exams/a/' + aid) { stopMon(); return; }
      const now = Date.now(), byU = {};
      atts.forEach((t) => { if (!byU[t.uid] || (t.n || 1) > (byU[t.uid].n || 1)) byU[t.uid] = t; });
      const rows = as.uids.map((uid) => { const t = byU[uid], r = t && res[t.id]; const s = !t ? (now > as.end ? 'missed' : 'sent') : r ? 'done' : finished(t, as, now) ? 'grading' : 'work'; return { uid, u: users[uid] || {}, t, r, s }; });
      const done = rows.filter((x) => x.r), pcts = done.map((x) => x.r.pct);
      const board = boardOf(as, Object.values(res), users);
      if (as.board && as.board.on) publishBoard(as, board).catch(() => { });
      const avg = pcts.length ? Math.round(pcts.reduce((a, c) => a + c, 0) / pcts.length * 10) / 10 : 0;
      const cnt = (s) => rows.filter((x) => x.s === s).length;
      const miss = {}; done.forEach((x) => (x.r.detail || []).forEach((d) => { if (!d.ok) { const k = x.r.v + ':' + d.id; miss[k] = (miss[k] || 0) + 1; } }));
      const top = Object.entries(miss).sort((a, c) => c[1] - a[1]).slice(0, 5).map(([k, n]) => { const [v, id] = k.split(':'); const i = QS(as, +v).findIndex((q) => q.id === id); const q = QS(as, +v)[i]; return q ? `<li><b>${+v + 1}${ui("-v,")} ${questionNo(i + 1)}</b> — ${n} ${ui("ta xato:")} ${fx(q.t).slice(0, 140)}</li>` : ''; }).join('');
      const vstat = [0, 1].filter((v) => QS(as, v).length).map((v) => { const p = done.filter((x) => x.r.v === v).map((x) => x.r.pct); return p.length ? `<span>${v + 1}${ui("-variant: o'rtacha")} ${pctTag(Math.round(p.reduce((a, c) => a + c, 0) / p.length * 10) / 10)} (${p.length} ${ui("ta)")}</span>` : ''; }).join(' ');
      const S = { sent: [ui("Boshlamagan"), 'wait'], work: [ui("Ishlayapti"), 'on'], grading: [ui("Tekshirilmoqda"), 'wait'], done: [ui("Yakunlagan"), 'ok'], missed: [ui("Qatnashmadi"), 'off'] };
      app.innerHTML = `<div class="page-h"><div class="wrap"><div class="crumbs"><a href="#exams">${ui("Testlar")}</a> / ${isHw(as) ? ui("Uy vazifasi") : ui("Monitoring")}</div><h1>${isHw(as) ? '🏠 ' : ''}${esc(as.title)}</h1><p class="sub">${esc(subjName(as.subj))}${as.topic ? ' · ' + esc(as.topic) : ''} · ${esc(as.cls)} · ${as.nq} ${ui("savol ·")} ${as.dur} ${ui("daqiqa ·")} ${fmtD(as.start)} — ${fmtD(as.end)}</p></div></div>
        <div class="wrap ex-wrap">${isHw(as) ? `<section class="panel hw-panel"><h3>${ui("🏠 Uy vazifasi · muddat")} ${fmtD(as.end)}</h3>${hwTasksHtml(as.hw, as.ref, true)}<p class="ex-mut">${ui("Saytdagi")} ${as.nq} ${ui("ta mashq avtomatik baholanadi; quyidagi jadvalda kim bajargani va bali.")}</p></section>` : ''}<div class="ex-cards"><div class="ex-kpi"><b>${as.uids.length}</b><span>${ui("Yuborilgan")}</span></div><div class="ex-kpi"><b>${cnt('sent')}</b><span>${ui("Boshlamagan")}</span></div><div class="ex-kpi on"><b>${cnt('work')}</b><span>${ui("Ishlayapti")}</span></div><div class="ex-kpi ok"><b>${done.length}</b><span>${ui("Yakunlagan")}</span></div><div class="ex-kpi"><b>${pcts.length ? pctTag(avg) : '—'}</b><span>${ui("Sinf o'rtachasi")}</span></div><div class="ex-kpi"><b>${pcts.length ? Math.max(...pcts) + '% / ' + Math.min(...pcts) + '%' : '—'}</b><span>${ui("Eng yuqori / past")}</span></div></div>
        <section class="ex-board" aria-labelledby="exBdH"><div class="ex-board-h"><div><h3 id="exBdH">${ui("🏆 Reyting")}</h3><p class="ex-mut">${ui("Ko'p to'g'ri javob bergan yuqorida; teng bo'lsa — tezroq yechgan.")} ${as.board && as.board.on ? ui("O'quvchilar ham ko'radi.") : ui("Hozir faqat siz ko'rasiz.")}</p></div>${board.length ? `<button class="btn sm" id="exCert">${ui("🎖 Maqtov yorliqlari (1–")}${Math.min(3, board.length)}${ui("-o'rin)")}</button>` : ''}<button class="btn sec sm" id="exBoard">${as.board && as.board.on ? ui("🙈 O'quvchilardan yashirish") : ui("📣 O'quvchilarga ko'rsatish")}</button></div>${boardHtml(board, null)}</section>
        ${pcts.length ? `<div class="ex-donut-row">${donut(pcts)}<div>${vstat}</div></div>` : ''}
        <div class="ex-acts"><button class="btn sec sm" id="exRev">${as.reveal ? ui("🔒 To'g'ri javoblarni yopish") : ui("🔓 To'g'ri javoblarni o'quvchilarga ochish")}</button><button class="btn sec sm" id="exCsv">${ui("⬇️ Excel (CSV)")}</button><button class="btn sec sm" id="exPdf">${ui("🖨 PDF")}</button><button class="btn sec sm" id="exEnd" ${now > as.end ? 'disabled' : ''}>${ui("⏹ Testni hozir yopish")}</button></div>
        <div class="ex-tbl-w"><table class="ex-tbl"><thead><tr><th>${ui("O'quvchi")}</th><th>${ui("Holat")}</th><th>${ui("Variant")}</th><th>${ui("To'g'ri")}</th><th>${ui("Natija")}</th><th>${ui("Vaqt")}</th><th></th></tr></thead><tbody>${rows.map((x) => `<tr><td>${esc(x.u.name || x.u.login || x.uid)}</td><td><span class="ex-st ${S[x.s][1]}">${S[x.s][0]}</span></td><td>${(as.vmap[x.uid] || 0) + 1}</td><td>${x.r ? `${x.r.correct}/${x.r.total}` : x.t ? `${Object.keys(x.t.ans || {}).length}/${as.nq} ${ui("javob")}` : '—'}</td><td>${x.r ? pctTag(x.r.pct) + bar(x.r.pct) : '—'}</td><td>${x.r ? fmtT(x.r.spent) : x.t && x.s === 'work' ? '⏱ ' + fmtT(Math.min(x.t.startedAt + as.dur * 60000, as.end) - now) : '—'}</td><td>${x.t ? `<button class="btn sec sm" data-reset="${x.uid}" title="${ui("Urinishni bekor qilib, qayta ishlashga ruxsat")}">↺</button>` : ''}</td></tr>`).join('')}</tbody></table></div>
        ${top ? `<h3>${ui("Eng ko'p xato qilingan savollar")}</h3><ol class="ex-top">${top}</ol>` : ''}</div>`;
      app.querySelector('#exRev').onclick = async () => { await b.set('examAssign', aid, { reveal: !as.reveal }, true); as.reveal = !as.reveal; toast(as.reveal ? ui("To'g'ri javoblar ochildi") : ui("Yopildi")); grade(true); };
      app.querySelector('#exEnd').onclick = () => modal(`<h3>${ui("Testni yopish")}</h3><p>${ui("Yakunlanish vaqti hozirga o'zgartiriladi. Ishlayotgan o'quvchilarning saqlangan javoblari baholanadi.")}</p><div class="ex-acts"><button class="btn ex-danger" id="exEndOk">${ui("Yopish")}</button><button class="btn sec" data-x>${ui("Bekor qilish")}</button></div>`, (w, close) => { w.querySelector('#exEndOk').onclick = async () => { await b.put('examAssign', aid, { end: new Date() }, true); as.end = Date.now(); close(); draw(); }; });
      app.querySelector('#exCsv').onclick = () => exportCsv(as, rows);
      { const cb = app.querySelector('#exCert'); if (cb) cb.onclick = () => certSheets(as, boardOf(as, Object.values(res), users).slice(0, 3)); }
      app.querySelector('#exBoard').onclick = async () => {
        const on = !(as.board && as.board.on), list = boardOf(as, Object.values(res), users);
        const nb = on ? { on: true, list, sig: boardSig(list), upd: Date.now() } : { on: false, list: [], sig: '', upd: Date.now() };
        try { await b.set('examAssign', aid, { board: nb }, true); as.board = nb; toast(on ? ui("Reyting o'quvchilarga ko'rsatildi") : ui("Reyting yashirildi")); draw(); } catch (e) { toast(`${ui("Saqlanmadi:")} ` + (e.code || e.message)); }
      };
      app.querySelector('#exPdf').onclick = () => window.print();
      app.querySelectorAll('[data-reset]').forEach((bt) => { bt.onclick = () => { const uid = bt.dataset.reset; modal(`<h3>${ui("Qayta ishlashga ruxsat")}</h3><p>${ui("Bu o'quvchining urinishi va natijasi o'chiriladi, u testni qaytadan ishlashi mumkin bo'ladi.")}</p><div class="ex-acts"><button class="btn" id="exRsOk">${ui("Ruxsat berish")}</button><button class="btn sec" data-x>${ui("Bekor qilish")}</button></div>`, (w, close) => { w.querySelector('#exRsOk').onclick = async () => { for (const t of atts.filter((t) => t.uid === uid)) { await b.del('examAttempts', t.id); await b.del('examResults', t.id).catch(() => { }); } close(); toast(ui("Ruxsat berildi")); }; }); }; });
    };
    async function grade(force) { if (grading) return; grading = true; try { if (force) res = {}; await gradeAll(as, atts, res); } finally { grading = false; } }
    monStop.push(b.watch('examAttempts', 'aid', '==', aid, (l) => { atts = l; draw(); grade(); }));
    monStop.push(b.watch('examResults', 'aid', '==', aid, (l) => { res = {}; l.forEach((r) => { res[r.id] = r; }); draw(); }));
    const iv = setInterval(() => { draw(); grade(); }, 15000); monStop.push(() => clearInterval(iv));
  }
  function donut(pcts) {
    const g = pcts.filter((p) => p >= 80).length, y = pcts.filter((p) => p >= 70 && p < 80).length, r = pcts.length - g - y, n = pcts.length;
    const a1 = g / n * 100, a2 = a1 + y / n * 100;
    return `<div class="ex-donut" style="background:conic-gradient(var(--ex-g) 0 ${a1}%, var(--ex-y) ${a1}% ${a2}%, var(--ex-r) ${a2}% 100%)" role="img" aria-label="${ui("Yaxshi")} ${g}${ui(", o'rtacha")} ${y}${ui(", past")} ${r}"><span>${n}</span></div><ul class="ex-leg"><li><i class="ex-g"></i>${ui("Yaxshi (80–100%):")} ${g}</li><li><i class="ex-y"></i>${ui("O'rtacha (70–79%):")} ${y}</li><li><i class="ex-r"></i>${ui("Past (&lt;70%):")} ${r}</li></ul>`;
  }
  function exportCsv(as, rows) {
    const q = (s) => `"${String(s == null ? '' : s).replace(/"/g, '""')}"`;
    const lines = [[ui("O'quvchi"), ui("Sinf"), ui("Holat"), ui("Variant"), ui("Jami"), ui("To'g'ri"), ui("Noto'g'ri"), ui("Javobsiz"), ui("Natija %"), ui("Daraja"), ui("Sarflangan vaqt")].map(q).join(';')];
    rows.forEach((x) => lines.push([x.u.name || x.u.login || x.uid, x.u.cls || '', x.r ? ui("Yakunlagan") : x.t ? ui("Ishlayapti") : ui("Boshlamagan"), (as.vmap[x.uid] || 0) + 1, as.nq, x.r ? x.r.correct : '', x.r ? x.r.wrong : '', x.r ? x.r.blank : '', x.r ? x.r.pct : '', x.r ? grade(x.r.pct)[0] : '', x.r ? fmtT(x.r.spent) : ''].map(q).join(';')));
    const blob = new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `${as.title.replace(/[^\wА-Яа-яЎўҚқҒғҲҳ ]+/g, '').trim() || 'test'}-natijalar.csv`; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  /* ================= UY VAZIFASI =================
     Mavzudan avtomatik mashqlar (test, so'z ma'nosi, tushib qolgan harf, gap tuzish) + darslik topshiriqlari:
     o'qituvchi qaysilari darsda, qaysilari uyga ekanini tanlaydi (masalan, 6 tadan 4 tasi darsda, 2 tasi uyga).
     Texnik jihatdan uy vazifasi — examAssign hujjati (hw maydoni bilan): muddat, yashirin javob kaliti va
     o'qituvchi tomonida baholash testlar bilan bir xil ishlaydi, qoidalarni o'zgartirish shart emas. */
  const HWK = { mcq: '✅ Test', miss: '🧩 Tushib qolgan harf', order: '🔀 Gap tuzish', txt: '📒 Darslik mashqi' };
  const isHw = (as) => !!(as && as.hw);
  const HV_C = 'аоуэыяеиюё', HV_L = 'aeiou', HC_C = 'бвгдклмнпрст', HC_L = 'bdgklmnprst';
  // So'zdagi bitta harf yashiriladi (avval unli), variantlar — shu yozuvdagi boshqa harflar
  function missQ(w, tr) {
    const word = String(w || '').trim(); if (!/^[\p{L}-]{3,16}$/u.test(word)) return null;
    const cyr = /[а-яё]/i.test(word), V = cyr ? HV_C : HV_L, C = cyr ? HC_C : HC_L, lw = word.toLowerCase();
    let idx = [...lw].map((c, i) => (i && V.includes(c) ? i : -1)).filter((i) => i >= 0);
    if (!idx.length) idx = [...lw].map((c, i) => (i && C.includes(c) ? i : -1)).filter((i) => i >= 0);
    if (!idx.length) return null;
    const i = idx[Math.floor(Math.random() * idx.length)], right = lw[i], src = V.includes(right) ? V : C;
    const d = shuf([...src].filter((c) => c !== right)).slice(0, 3); if (d.length < 3) return null;
    const o = shuf([right].concat(d));
    return { id: rid(), t: `Tushib qolgan harfni toping: «${word.slice(0, i)}_${word.slice(i + 1)}»${tr ? ` — ${tr}` : ''}`, img: '', o, a: o.indexOf(right), l: 'm', k: 'miss' };
  }
  // Aralash so'zlardan to'g'ri gap: 4 xil tartib, bittasi to'g'ri
  function orderQ(text, tr) {
    const ws = String(text || '').replace(/[.,!?;:«»"“”]/g, ' ').split(/\s+/).filter(Boolean);
    if (ws.length < 3 || ws.length > 9) return null;
    const right = ws.join(' '), seen = new Set([right.toLowerCase()]), o = [right];
    for (let k = 0; k < 40 && o.length < 4; k++) { const x = shuf(ws).join(' '); if (!seen.has(x.toLowerCase())) { seen.add(x.toLowerCase()); o.push(x); } }
    if (o.length < 4) return null;
    const oo = shuf(o), mix = shuf(ws); if (mix.join(' ') === right) mix.reverse();
    return { id: rid(), t: `So'zlardan to'g'ri gap tuzing: ${mix.join(' / ')}${tr ? `\n(${tr})` : ''}`, img: '', o: oo, a: oo.indexOf(right), l: 'h', k: 'order' };
  }
  const tr0 = (x) => { if (!x) return ''; const v = x.uz || x.en || ''; return v && v !== x.w && v !== x.t ? plain(v) : ''; };
  // Mavzudan 10 ta mashq: 6 test (2 oson, 3 o'rtacha, 1 qiyin) + 2 harf + 2 gap; yetmasa — testdan to'ldiriladi
  async function hwBuild(subj, g, part, n) {
    const { P, Ls } = await bankPool(subj, g, part, [n]);
    const L = (Ls || [])[0] || null, used = new Set();
    const ex = [];
    if (L) {
      shuf((L.words || []).filter((w) => w && w.w)).some((w) => { const q = missQ(w.w, tr0(w)); if (q) ex.push(q); return ex.length >= 2; });
      let nOrd = 0; shuf((L.phrases || []).filter((p) => p && p.t)).some((p) => { const q = orderQ(p.t, tr0(p)); if (q) { ex.push(q); nOrd++; } return nOrd >= 2; });
    }
    const need = 10 - ex.length;
    const base = pickQs(P, { easy: Math.round(need * 0.3), medium: need - Math.round(need * 0.3) - Math.round(need * 0.15), hard: Math.round(need * 0.15) }, used).map((q) => Object.assign(q, { k: 'mcq' }));
    const tasks = L ? (Array.isArray(L.tasks) ? L.tasks : []).map((x) => (typeof x === 'string' ? { t: plain(x) } : { t: plain(x.uz || x.en || x.ru || ''), o: plain(x.ru && subj === 'rus' ? x.ru : x.en && subj === 'eng' ? x.en : '') })).filter((x) => x.t) : [];
    return { qs: base.concat(ex), tasks };
  }
  // Odatiy taqsimot: 3 tadan ko'p bo'lsa oxirgi uchdan biri uyga (6 → 4 darsda, 2 uyga)
  const hwSplit = (n) => Array.from({ length: n }, (_, i) => (n >= 3 && i >= n - Math.round(n / 3) ? 'h' : 'c'));
  const tomorrow8 = () => { const d = new Date(); d.setDate(d.getDate() + 1); d.setHours(8, 0, 0, 0); return d.getTime(); };
  async function hwForm(pre, app) {
    toast(ui("Mashqlar tayyorlanmoqda…"));
    let built; try { built = await hwBuild(pre.subj, +pre.g, +pre.part, +pre.n); } catch (e) { toast(e.code === 'perm' ? ui("Bu mavzu sizga biriktirilmagan fanga tegishli") : `${ui("Mashqlar tuzilmadi:")} ` + (e.code || e.message)); return; }
    if (!built.qs.length) { toast(ui("Bu mavzuda mashq tuzib bo'lmadi (dars mazmuni hali yuklanmagan bo'lishi mumkin)")); return; }
    let users = []; try { users = (await B().list('users', 'role', 'student')).filter((u) => u.status !== 'pending' && !u.disabled); } catch (e) { toast(ui("O'quvchilar ro'yxati yuklanmadi")); return; }
    const classes = [...new Set(users.map((u) => u.cls || '—'))].sort();
    const tasks = built.tasks, split = hwSplit(tasks.length);
    const kinds = {}; built.qs.forEach((q) => { kinds[q.k] = (kinds[q.k] || 0) + 1; });
    modal(`<div class="ex-card-h"><h3>${ui("🏠 Uy vazifasi:")} ${esc(pre.title)}</h3><button class="ex-x" data-x aria-label="${ui("Yopish")}">✕</button></div>
      <form class="ex-form" novalidate>
      <div class="hw-sec"><h4>${ui("Saytda bajariladigan mashqlar — avtomatik baholanadi")}</h4><p class="ex-mut">${built.qs.length} ta: ${Object.entries(kinds).map(([k, v]) => `${ui(HWK[k] || k)} — ${v}`).join(', ')}</p><button type="button" class="btn sec sm" data-hwprev>${ui("👁 Ko'rib chiqish")}</button> <button type="button" class="btn sec sm" data-hwre>${ui("🔄 Boshqa mashqlar")}</button></div>
      <div class="hw-sec"><h4>${ui("Darslik topshiriqlari")}</h4>${tasks.length ? `<p class="ex-mut">${ui("Har biri uchun tanlang: darsda bajariladi yoki uyga beriladi.")}</p><ol class="hw-tl">${tasks.map((x, i) => `<li><span class="hw-tt">${esc(x.t)}${x.o ? `<small>${esc(x.o)}</small>` : ''}</span><span class="seg hw-seg" role="radiogroup" aria-label="${i + 1}-topshiriq"><label><input type="radio" name="tk${i}" value="c" ${split[i] === 'c' ? 'checked' : ''}> ${ui("Darsda")}</label><label><input type="radio" name="tk${i}" value="h" ${split[i] === 'h' ? 'checked' : ''}> ${ui("Uyga")}</label></span><input class="hw-ak" name="ak${i}" maxlength="300" placeholder="${ui("To'g'ri javob (ixtiyoriy) — yozilsa, o'quvchi saytda javob beradi va avtomatik tekshiriladi")}" aria-label="${i + 1}-topshiriq javobi"></li>`).join('')}</ol><p class="ex-mut" id="hwCnt"></p>` : `<p class="ex-mut">${ui("Bu mavzuda darslik topshiriqlari kiritilmagan. Kerak bo'lsa, quyidagi izohga yozing.")}</p>`}
      <div class="hw-extra"><h4>${ui("➕ Qo'shimcha darslik mashqlari")} <small class="ex-mut">${ui("— savol va to'g'ri javob; o'quvchi saytda yozadi, avtomatik tekshiriladi")}</small></h4><div class="hw-xl"></div><button type="button" class="btn sec sm" data-hwadd>${ui("➕ Mashq qo'shish")}</button><p class="ex-mut">${ui("Bir nechta to'g'ri javob bo'lsa, «;» bilan ajrating (masalan:")} <i>дома; в доме</i>${ui("). Katta-kichik harf va tinish belgilari hisobga olinmaydi.")}</p></div>
      <label>${ui("Izoh (ixtiyoriy)")}<textarea name="note" rows="2" maxlength="500" placeholder="${ui("Masalan: 45-betdagi 5 va 6-mashqni daftarga yozing")}"></textarea></label></div>
      <div class="ex-row"><label>${ui("Sinf")}<select name="cls"><option value="">${ui("— tanlang —")}</option>${clsOpts(classes)}</select></label><label>${ui("Topshirish muddati")}<input name="end" type="datetime-local" value="${dtLocal(tomorrow8())}"></label></div>
      <div id="exStu" class="ex-stu"><p class="ex-mut">${ui("Avval sinfni tanlang.")}</p></div>
      <div class="ex-row"><label>${ui("Mashqlarga vaqt (daqiqa)")}<input name="dur" type="number" min="5" max="300" value="30"></label><label>${ui("Urinishlar soni")}<select name="tries">${[1, 2, 3].map((n) => `<option value="${n}" ${n === 2 ? 'selected' : ''}>${n === 1 ? ui("1 (qayta ishlash yo'q)") : n + ` ${ui("ta")}`}</option>`).join('')}</select></label></div>
      <div class="ex-acts"><button type="submit" class="btn">${ui("🏠 Uy vazifasini berish")}</button><button type="button" class="btn sec" data-x>${ui("Bekor qilish")}</button></div></form>`, (w, close) => {
      const f = w.querySelector('form'), box = w.querySelector('#exStu');
      const cnt = () => { const el = w.querySelector('#hwCnt'); if (!el) return; const h = tasks.filter((_, i) => (f['tk' + i] && f['tk' + i].value) === 'h').length; el.textContent = `${ui("Darsda:")} ${tasks.length - h} ${ui("ta · Uyga:")} ${h} ${ui("ta")}`; };
      f.addEventListener('change', cnt); cnt();
      const xl = w.querySelector('.hw-xl');
      w.querySelector('[data-hwadd]').onclick = () => { if (xl.children.length >= 20) { toast(ui("Ko'pi bilan 20 ta mashq")); return; } const d = document.createElement('div'); d.className = 'hw-xr'; d.innerHTML = `<textarea rows="2" maxlength="600" placeholder="${ui("Mashq: masalan, «45-bet, 3-mashq. Gapni to'ldiring: Это мой ___ (uy)»")}" aria-label="${ui("Mashq matni")}"></textarea><input maxlength="300" placeholder="${ui("To'g'ri javob")}" aria-label="${ui("To'g'ri javob")}"><button type="button" class="ex-x" aria-label="${ui("O'chirish")}">✕</button>`; d.querySelector('button').onclick = () => d.remove(); xl.appendChild(d); d.querySelector('textarea').focus(); };
      w.querySelector('[data-hwprev]').onclick = () => preview({ title: pre.title, subj: pre.subj, topic: pre.title, level: 'm', vars: [{ qs: built.qs }] });
      w.querySelector('[data-hwre]').onclick = async () => { try { const nb = await hwBuild(pre.subj, +pre.g, +pre.part, +pre.n); if (nb.qs.length) { built.qs = nb.qs; toast(ui("Yangi mashqlar tuzildi")); } } catch (e) { toast(ui("Tuzilmadi")); } };
      f.cls.onchange = () => {
        const list = users.filter((u) => (u.cls || '—') === f.cls.value).sort((a, b) => String(a.name).localeCompare(String(b.name)));
        box.innerHTML = list.length ? `<label class="ex-all"><input type="checkbox" id="exAll" checked> ${ui("Butun sinf (")}${list.length})</label><div class="ex-stl">${list.map((u) => `<label><input type="checkbox" value="${u.id}" checked> ${esc(u.name || u.login)}</label>`).join('')}</div>` : `<p class="ex-mut">${ui("Bu sinfda o'quvchi yo'q.")}</p>`;
        const all = box.querySelector('#exAll'); if (all) all.onchange = (e) => box.querySelectorAll('.ex-stl input').forEach((c) => { c.checked = e.target.checked; });
      };
      f.onsubmit = async (e) => {
        e.preventDefault();
        const uids = [...box.querySelectorAll('.ex-stl input:checked')].map((c) => c.value);
        const dur = Math.round(+f.dur.value), end = new Date(f.end.value).getTime();
        const bad = !f.cls.value ? ui("Sinfni tanlang") : !uids.length ? ui("Kamida bitta o'quvchini tanlang") : !(dur >= 5 && dur <= 300) ? ui("Vaqt 5–300 daqiqa bo'lsin") : !(end > Date.now() + 60000) ? ui("Muddat kelajakda bo'lsin") : '';
        if (bad) { toast(bad); return; }
        const tc = [], th = [], tq = []; tasks.forEach((x, i) => { const home = (f['tk' + i] && f['tk' + i].value) === 'h', ak = home && f['ak' + i] ? f['ak' + i].value.trim().slice(0, 300) : '';
          if (home && ak) tq.push({ id: rid(), t: '📒 ' + x.t + (x.o ? '\n' + x.o : ''), img: '', o: [], l: 'm', k: 'txt', a: ak });
          (home ? th : tc).push(ak ? Object.assign({}, x, { on: 1 }) : x); });
        let xbad = ''; w.querySelectorAll('.hw-xr').forEach((r) => { const t = r.querySelector('textarea').value.trim().slice(0, 600), a = r.querySelector('input').value.trim().slice(0, 300); if (!t && !a) return; if (!t || !a) { xbad = ui("Qo'shimcha mashqda matn va javob ikkalasi ham bo'lsin"); return; } tq.push({ id: rid(), t: '📒 ' + t, img: '', o: [], l: 'm', k: 'txt', a }); });
        if (xbad) { toast(xbad); return; }
        const aid = rid(), me = A().user, qs = built.qs.concat(tq);
        const doc = { owner: me.uid, ownerName: me.name || me.login || "O'qituvchi", testId: '', title: pre.title, subj: pre.subj, topic: pre.title, ref: pre.ref || '', level: 'm', nq: qs.length, dur, start: B().NOW, end: new Date(end), tries: +f.tries.value, cls: f.cls.value, uids, vmap: {},
          vars: [{ qs: qs.map((q) => ({ id: q.id, t: q.t, img: q.img || '', o: q.o, l: q.l, k: q.k || 'mcq' })) }], reveal: false, board: { on: false },
          hw: { tc, th, note: f.note.value.trim().slice(0, 500), g: +pre.g, part: +pre.part, n: +pre.n }, created: B().NOW };
        const sb = f.querySelector('[type=submit]'); sb.disabled = true;
        try { await B().set('examKeys', aid, { owner: me.uid, keys: [{ k: qs.map((q) => q.a) }] }); await B().put('examAssign', aid, doc); if (window.ZKTg) ZKTg.notify(aid); close(); toast(`${ui("Uy vazifasi berildi:")} ${uids.length} ${ui("o'quvchi")}`); st.tab = 'hw'; teacherPage(app); } catch (err) { sb.disabled = false; toast(`${ui("Berilmadi:")} ` + (err.code || err.message)); }
      };
    });
  }
  // «Yangi uy vazifasi»: fan → sinf (daraja) → qism → mavzu
  function hwPick(app) {
    const subs = subjects().filter(([id]) => bankGrades(id).length);
    modal(`<div class="ex-card-h"><h3>${ui("🏠 Yangi uy vazifasi")}</h3><button class="ex-x" data-x aria-label="${ui("Yopish")}">✕</button></div><form class="ex-form" novalidate><div class="ex-row"><label>${ui("Fan")}<select name="subj">${subs.map(([id, nm]) => `<option value="${id}">${esc(nm)}</option>`).join('')}</select></label><label>${ui("Darslik")}<select name="bk"></select></label></div><label>${ui("Mavzu")}<select name="tp"></select></label><div class="ex-acts"><button type="submit" class="btn">${ui("Davom etish →")}</button><button type="button" class="btn sec" data-x>${ui("Bekor qilish")}</button></div></form>`, (w, close) => {
      const f = w.querySelector('form');
      const books = (s) => (s === 'chem' ? bankGrades(s).map((g) => ({ g, part: 1, nm: ZKSubjects.glabel(s, g, lang()) })) : (ZKSubjects.get(s).books || []).map((b) => ({ g: b.grade, part: b.part, nm: ZKSubjects.glabel(s, b.grade, lang()) + (ZKSubjects.books(s, b.grade).length > 1 ? `, ${l3(b.part + "-qism", "Часть " + b.part, "Part " + b.part)}` : '') })));
      const fillT = () => { const [g, part] = f.bk.value.split('/').map(Number); f.tp.innerHTML = bankTopics(f.subj.value, g, part).map((x) => `<option value="${x.n}">${x.num}. ${esc(x.t)}</option>`).join(''); };
      const fillB = () => { f.bk.innerHTML = books(f.subj.value).map((b) => `<option value="${b.g}/${b.part}">${esc(b.nm)}</option>`).join(''); fillT(); };
      f.subj.onchange = fillB; f.bk.onchange = fillT; fillB();
      f.onsubmit = (e) => {
        e.preventDefault(); const [g, part] = f.bk.value.split('/').map(Number), n = +f.tp.value, s = f.subj.value; if (!n) return;
        const b = s === 'chem' ? null : ZKSubjects.book(s, g, part), num = b ? (b.first || 1) + n - 1 : n, tp = b ? b.topics[n - 1] : null;
        const title = tp ? `${num}. ${tp.t}` : (f.tp.selectedOptions[0] || {}).textContent || ui("Uy vazifasi");
        close(); hwForm({ subj: s, g, part, n, title, ref: s === 'chem' ? `#g${g}-${n}` : `#s/${s}/${g}/${part}/${n}` }, app);
      };
    });
  }
  async function hwList(body, app, u) {
    let list = []; try { list = (await B().list('examAssign', 'owner', u.uid)).filter((a) => isHw(a) && !isWk(a)); } catch (e) { body.innerHTML = `<p class="ex-err">${ui("Yuklanmadi:")} ${esc(e.code || e.message)}</p>`; return; }
    list.sort((a, b) => (b.created || 0) - (a.created || 0));
    const now = Date.now();
    body.innerHTML = `<div class="ex-acts"><button class="btn" id="hwNew">${ui("➕ Yangi uy vazifasi")}</button><span class="ex-mut">${ui("Yoki mavzu sahifasidagi «🏠 Uy vazifasi berish» tugmasi.")}</span></div>${list.length ? `<div class="ex-grid">${list.map((a) => `<a class="ex-tc" href="#exams/a/${a.id}"><div class="ex-tc-h"><b>🏠 ${esc(a.title)}</b></div><p class="ex-mut">${esc(subjName(a.subj))} · ${esc(a.cls)} · ${a.uids.length} ${ui("o'quvchi")}</p><p class="ex-mut">${a.nq} ${ui("mashq")}${a.hw.th.length ? ` ${ui("· uyga")} ${a.hw.th.length} ${ui("ta topshiriq")}` : ''}</p><p class="ex-mut">${ui("Muddat:")} ${fmtD(a.end)}</p><span class="ex-st ${now > a.end ? 'off' : 'on'}">${now > a.end ? ui("Muddati tugagan") : ui("Faol")}</span></a>`).join('')}</div>` : `<div class="ex-empty"><p>${ui("Hali uy vazifasi berilmagan.")}</p></div>`}`;
    body.querySelector('#hwNew').onclick = () => hwPick(app);
  }
  const hwTasksHtml = (hw, ref, open) => {
    const li = (x) => `<li>${esc(x.t)}${x.o ? `<small>${esc(x.o)}</small>` : ''}${x.on ? ` <span class="hw-on">${ui("✍️ javobni saytda yozing")}</span>` : ''}</li>`;
    const pages = /^#s\/[\w-]+\/\d+\/\d+\/\d+$/.test(ref || '') ? ref + '' : '';
    return `${hw.th.length ? `<div class="hw-home"><b>${ui("📒 Uyga — darslikdan:")}</b><ol>${hw.th.map(li).join('')}</ol></div>` : ''}${hw.note ? `<p class="hw-note">💬 ${esc(hw.note)}</p>` : ''}${hw.tc.length ? `<details class="hw-cls" ${open ? 'open' : ''}><summary>${ui("Darsda bajarilgan topshiriqlar (")}${hw.tc.length})</summary><ol>${hw.tc.map(li).join('')}</ol></details>` : ''}${pages ? `<a class="hw-ref" href="${esc(pages)}">${ui("📖 Mavzuni ochish")}</a>` : ''}`;
  };

  /* ================= HAFTALIK REYTING (bosqichlar bo'yicha) =================
     Ball — shu haftada (dushanbadan) o'qituvchi testlari va uy vazifalarida to'plangan to'g'ri javoblar
     (har bir test/vazifadan eng yaxshi urinish). Kichiklar (1–4) o'zaro, kattalar (5–11) o'zaro.
     Hisoblash — xodim brauzerida (natijalarni faqat xodim o'qiy oladi); o'quvchilarga xulosa examAssign
     hujjati (wk maydoni, javobsiz va savolsiz) orqali yetkaziladi — Firestore qoidalari o'zgarmaydi. */
  const isWk = (as) => !!(as && as.wk);
  const WEEK = 7 * 864e5;
  const weekStart = (t) => { const d = new Date(t == null ? Date.now() : t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.getTime(); };
  const stageOf = (cls) => (window.ZKSubjects && ZKSubjects.clsStage ? ZKSubjects.clsStage(cls) : null);
  function weeklyBoard(users, results, ws) {
    const best = {}, we = ws + WEEK;
    results.forEach((r) => { if (!r || !(r.at >= ws && r.at < we)) return; const k = r.aid + '|' + r.uid; if (!best[k] || r.correct > best[k].correct) best[k] = r; });
    const pts = {}; Object.values(best).forEach((r) => { const p = (pts[r.uid] = pts[r.uid] || { c: 0, k: 0 }); p.c += r.correct || 0; p.k++; });
    const out = { ws, pri: { top: [], cls: [] }, up: { top: [], cls: [] } };
    const byCls = {};
    users.forEach((u) => { if (u.role && u.role !== 'student') return; const st0 = stageOf(u.cls); if (!st0) return; const p = pts[u.id] || { c: 0, k: 0 };
      if (p.c > 0) out[st0].top.push({ u: u.id, n: u.name || u.login || "O'quvchi", cl: u.cls || '', c: p.c, k: p.k });
      const kk = st0 + '|' + u.cls; const b = (byCls[kk] = byCls[kk] || { st: st0, cl: u.cls, n: 0, a: 0, s: 0 }); b.n++; b.s += p.c; if (p.c > 0) b.a++; });
    ['pri', 'up'].forEach((s) => { out[s].top.sort((a, b) => b.c - a.c || b.k - a.k || String(a.n).localeCompare(String(b.n))); out[s].top = out[s].top.slice(0, 10); });
    Object.values(byCls).forEach((b) => { if (b.s > 0) out[b.st].cls.push({ cl: b.cl, avg: Math.round((b.s / b.n) * 10) / 10, a: b.a, n: b.n }); });
    ['pri', 'up'].forEach((s) => { out[s].cls.sort((a, b) => b.avg - a.avg || b.a - a.a || String(a.cl).localeCompare(String(b.cl), undefined, { numeric: true })); out[s].cls = out[s].cls.slice(0, 5); });
    return out;
  }
  const wkRange = (ws) => { const f = (t) => new Date(t).toLocaleDateString(locale(), { day: '2-digit', month: '2-digit' }); return `${f(ws)} — ${f(ws + WEEK - 864e5)}`; };
  function wkHtml(b, me, myCls) {
    if (!b || (!b.top.length && !b.cls.length)) return `<p class="ex-mut">${ui("Bu hafta hali ball yo'q. O'qituvchi yuborgan test yoki uy vazifasini bajarib, birinchi bo'lib reytingga chiqing!")}</p>`;
    const i0 = b.top.findIndex((x) => x.u === me);
    const star = b.top[0], cs = b.cls[0];
    return `<div class="wk-stars">${star ? `<div class="wk-star"><span class="wk-ic" aria-hidden="true">⭐</span><small>${ui("Haftaning eng faol o'quvchisi")}</small><b>${esc(star.n)}${star.u === me ? ` ${ui("(siz)")}` : ''}</b><span>${esc(star.cl)} · ${star.c} ${ui("ball")}</span></div>` : ''}${cs ? `<div class="wk-star cls"><span class="wk-ic" aria-hidden="true">🏫</span><small>${ui("Haftaning eng faol sinfi")}</small><b>${esc(cs.cl)}${cs.cl === myCls ? ` ${ui("(sizning sinf)")}` : ''}</b><span>${ui("o'rtacha")} ${cs.avg} ${ui("ball ·")} ${cs.a}/${cs.n} ${ui("faol")}</span></div>` : ''}</div>
      ${i0 >= 0 ? `<p class="ex-bd-me">${ui("Siz")} <b>${i0 + 1}${ui("-o'rinda")}</b>${ui("siz")}</p>` : ''}
      <div class="wk-cols"><div><h4>${ui("O'quvchilar")}</h4><ol class="wk-l">${b.top.map((x, i) => `<li class="${x.u === me ? 'me' : ''}"><span class="wk-n">${MEDAL[i] || i + 1}</span><span class="wk-nm">${esc(x.n)} <small>${esc(x.cl)}</small></span><b>${x.c}</b></li>`).join('')}</ol></div>
      <div><h4>${ui("Sinflar")}</h4><ol class="wk-l">${b.cls.map((x, i) => `<li class="${x.cl === myCls ? 'me' : ''}"><span class="wk-n">${MEDAL[i] || i + 1}</span><span class="wk-nm">${esc(x.cl)} <small>${x.a}/${x.n} ${ui("faol")}</small></span><b>${x.avg}</b></li>`).join('')}</ol></div></div>`;
  }
  const WKNOTE = "Ball — shu hafta (dushanbadan) o'qituvchi testlari va uy vazifalarida to'plangan to'g'ri javoblar; har bir testdan eng yaxshi urinish olinadi. Sinf — o'quvchi boshiga o'rtacha ball.";
  // O'qituvchi: ikkala bosqich yonma-yon, o'tgan haftalarni ko'rish
  async function wkTeacher(body, ws0) {
    const ws = ws0 || weekStart();
    let users = [], res = [];
    try { users = await B().list('users', 'role', 'student'); res = await B().query('examResults', 'at', '>=', ws); } catch (e) { body.innerHTML = `<p class="ex-err">${ui("Yuklanmadi:")} ${esc(e.code || e.message)}</p>`; return; }
    const bd = weeklyBoard(users.filter((u) => u.status !== 'pending' && !u.disabled), res, ws);
    const SN = (s) => (window.ZKSubjects ? ZKSubjects.stageName(s, lang()) : s);
    body.innerHTML = `<div class="ex-acts wk-nav"><button class="btn sec sm" data-wk="-1">${ui("← Oldingi hafta")}</button><b>${wkRange(ws)}</b>${ws < weekStart() ? `<button class="btn sec sm" data-wk="1">${ui("Keyingi hafta →")}</button>` : `<span class="ex-st on">${ui("Joriy hafta")}</span>`}</div><p class="ex-mut">${ui(WKNOTE)} ${ui("O'quvchilar o'z bosqichining reytingini «Mening testlarim» sahifasida ko'radi.")}</p>
      <div class="wk-two">${['pri', 'up'].map((s) => `<section class="ex-board wk-board ${s}"><h3>${s === 'pri' ? '🌈' : '🎓'} ${esc(SN(s))}</h3>${wkHtml(bd[s], null, null)}</section>`).join('')}</div>`;
    body.querySelectorAll('[data-wk]').forEach((b) => { b.onclick = () => wkTeacher(body, ws + (+b.dataset.wk) * WEEK); });
  }
  // Fon rejimida (xodim saytni ochib tursa) o'quvchilar uchun xulosani yangilash — har 10 daqiqada
  let wkLast = Date.now() - 8 * 60000; // birinchi e'lon sayt ochilgandan ~2 daqiqa keyin
  async function wkPublish(force) {
    const a = A(); if (!a || !a.user || !a.isStaff()) return;
    if (!force && Date.now() - wkLast < 10 * 60000) return; wkLast = Date.now();
    try {
      const users = (await B().list('users', 'role', 'student')).filter((u) => u.status !== 'pending' && !u.disabled);
      const ws = weekStart(), res = await B().query('examResults', 'at', '>=', ws), bd = weeklyBoard(users, res, ws), me = a.user;
      for (const s of ['pri', 'up']) {
        const ids = users.filter((u) => stageOf(u.cls) === s).map((u) => u.id); if (!ids.length) continue;
        const sig = JSON.stringify([bd[s].top, bd[s].cls]);
        for (let c = 0; c * 300 < ids.length; c++) {
          const id = `wk_${ws}_${s}_${c}_${me.uid}`, key = 'zk_wk_sig_' + id;
          let old = ''; try { old = localStorage.getItem(key) || ''; } catch (e) { }
          if (old === sig) continue;
          await B().put('examAssign', id, { owner: me.uid, ownerName: me.name || me.login || '', title: 'Haftalik reyting', subj: '', topic: '', level: 'm', nq: 0, dur: 1, tries: 1, start: new Date(ws), end: new Date(ws + WEEK), cls: s, uids: ids.slice(c * 300, c * 300 + 300), vmap: {}, vars: [{ qs: [] }], reveal: false, board: { on: false }, wk: { ws, st: s, top: bd[s].top, cls: bd[s].cls, upd: Date.now() }, created: B().NOW });
          try { localStorage.setItem(key, sig); } catch (e) { }
        }
      }
    } catch (e) { console.warn('wkPublish', e); }
  }

  /* ================= JONLI TEST (doskada savol, telefonda javob) =================
     examAssign hujjati (live maydoni): o'qituvchi ekrani holatni boshqaradi (kutish → savol → javob → … → yakun).
     O'quvchi telefoni examAttempts'ga javob yozadi; har yozuv vaqti — server vaqti (saved), shuning uchun
     tezlik o'quvchi soatiga bog'liq emas. Javob kaliti faqat o'qituvchida; to'g'ri javob savol yopilgach e'lon qilinadi.
     Ball: to'g'ri javob 500–1000 (qancha tez — shuncha ko'p), noto'g'ri — 0. Firestore qoidalari o'zgarmaydi. */
  const isLive = (as) => !!(as && as.live);
  const LCOL = [['#e21b3c', '▲'], ['#1368ce', '◆'], ['#d89e00', '●'], ['#26890c', '■']];
  const livePts = (ms, lim) => Math.round(1000 * (1 - Math.min(1, Math.max(0, ms / (lim * 1000))) / 2));
  async function liveForm(t, app) {
    let users = []; try { users = (await B().list('users', 'role', 'student')).filter((u) => u.status !== 'pending' && !u.disabled); } catch (e) { toast(ui("O'quvchilar ro'yxati yuklanmadi")); return; }
    const classes = [...new Set(users.map((u) => u.cls || '—'))].sort();
    modal(`<div class="ex-card-h"><h3>${ui("🎮 Jonli test:")} ${esc(t.title)}</h3><button class="ex-x" data-x aria-label="${ui("Yopish")}">✕</button></div>
      <p class="ex-mut">${ui("Savollar doskada (proyektor yoki katta ekranda) chiqadi, o'quvchilar telefondan javob beradi. Kim to'g'ri va tez javob bersa, ko'proq ball oladi.")}</p>
      <form class="ex-form" novalidate><div class="ex-row"><label>${ui("Sinf")}<select name="cls"><option value="">${ui("— tanlang —")}</option>${clsOpts(classes)}</select></label><label>${ui("Har savolga vaqt")}<select name="lim">${[10, 20, 30, 45, 60].map((n) => `<option value="${n}" ${n === 20 ? 'selected' : ''}>${n} ${ui("soniya")}</option>`).join('')}</select></label></div>
      <div id="exStu" class="ex-stu"><p class="ex-mut">${ui("Avval sinfni tanlang.")}</p></div>
      <div class="ex-acts"><button type="submit" class="btn">${ui("🎮 Jonli testni ochish")}</button><button type="button" class="btn sec" data-x>${ui("Bekor qilish")}</button></div></form>`, (w, close) => {
      const f = w.querySelector('form'), box = w.querySelector('#exStu');
      f.cls.onchange = () => { const list = users.filter((u) => (u.cls || '—') === f.cls.value); box.innerHTML = list.length ? `<p class="ex-mut">${list.length} ${ui("o'quvchi:")} ${list.map((u) => esc(u.name || u.login)).join(', ')}</p>` : `<p class="ex-mut">${ui("Bu sinfda o'quvchi yo'q.")}</p>`; };
      f.onsubmit = async (e) => {
        e.preventDefault();
        const uids = users.filter((u) => (u.cls || '—') === f.cls.value).map((u) => u.id); if (!uids.length) { toast(ui("Sinfni tanlang")); return; }
        const qs = t.vars[0].qs, aid = rid(), me = A().user, lim = +f.lim.value;
        const doc = { owner: me.uid, ownerName: me.name || me.login || "O'qituvchi", testId: t.id || '', title: t.title, subj: t.subj, topic: t.topic || '', ref: t.ref || '', level: t.level || 'm', nq: qs.length, dur: 300, start: B().NOW, end: new Date(Date.now() + 3 * 3600e3), tries: 1, cls: f.cls.value, uids, vmap: {},
          vars: [{ qs: qs.map((q) => ({ id: q.id, t: q.t, img: q.img || '', o: q.o, l: q.l })) }], reveal: false, board: { on: false }, live: { st: 'lobby', i: -1, lim, sc: {}, top: [] }, created: B().NOW };
        const sb = f.querySelector('[type=submit]'); sb.disabled = true;
        try { await B().set('examKeys', aid, { owner: me.uid, keys: [{ k: qs.map((q) => q.a) }] }); await B().put('examAssign', aid, doc); if (window.ZKTg) ZKTg.notify(aid); close(); location.hash = '#live/' + aid; } catch (err) { sb.disabled = false; toast(`${ui("Ochilmadi:")} ` + (err.code || err.message)); }
      };
    });
  }
  let liveStop = [];
  const stopLive = () => { liveStop.forEach((f) => f()); liveStop = []; };
  async function liveHost(app, aid) {
    stopLive();
    app.innerHTML = `<div class="wrap"><div class="zk-lazy" role="status"><span class="zk-lazy-spin"></span>${ui("Yuklanmoqda…")}</div></div>`;
    const b = B(); const as = await b.getT('examAssign', aid); if (!as || !as.live) { app.innerHTML = `<div class="wrap"><p class="ex-err">${ui("Jonli test topilmadi.")}</p></div>`; return; } as.id = aid;
    const key = await b.get('examKeys', aid); const K = KS(key || {}, 0), qs = QS(as, 0);
    let users = {}; try { (await b.list('users', 'role', 'student')).forEach((x) => { users[x.id] = x; }); } catch (e) { }
    const L = as.live; let atts = [], t0 = as.lt0 || 0, timer = 0;
    const ansAt = {}; // uid → { qid: server vaqti (ms) } — javob birinchi ko'ringan saqlash vaqti
    const nm = (u) => (users[u] && (users[u].name || users[u].login)) || "O'quvchi";
    const joined = () => atts.map((x) => x.uid);
    const save = async (patch, stamp) => { Object.assign(L, patch); const d = { live: L }; if (stamp) d.lt0 = b.NOW; await b.put('examAssign', aid, d, true); if (stamp) { const x = await b.getT('examAssign', aid); t0 = (x && x.lt0) || Date.now(); } };
    const answersFor = (i) => { const q = qs[i]; const out = []; atts.forEach((a) => { const j = (a.ans || {})[q.id]; if (j == null) return; const at = (ansAt[a.uid] || {})[q.id]; out.push({ u: a.uid, j, ms: at != null ? Math.max(0, at - t0) : L.lim * 1000 }); }); return out; };
    const score = (i) => { // savol yopilganda ballar
      const q = qs[i], ok = {}, add = {};
      answersFor(i).forEach((x) => { if (x.ms > L.lim * 1000 + 1500) return; const g = x.j === K[i]; ok[x.u] = g; if (g) add[x.u] = livePts(x.ms, L.lim); });
      const sc = Object.assign({}, L.sc); Object.entries(add).forEach(([u, p]) => { sc[u] = (sc[u] || 0) + p; });
      joined().forEach((u) => { if (sc[u] == null) sc[u] = 0; });
      const top = Object.entries(sc).sort((a, c) => c[1] - a[1]).map(([u, p]) => ({ u, n: nm(u), p }));
      return { sc, ok, top, add, q };
    };
    const open = async (i) => { await save({ st: 'q', i, c: null, ok: {}, add: {} }, true); draw(); clearInterval(timer); timer = setInterval(tick, 250); };
    const reveal = async () => { if (L.st !== 'q') return; clearInterval(timer); const r = score(L.i); await save({ st: 'rv', c: K[L.i], ok: r.ok, add: r.add, sc: r.sc, top: r.top.slice(0, 50) }); draw(); };
    const finish = async () => {
      clearInterval(timer); await save({ st: 'end' });
      // natijalar (haftalik reyting va o'quvchi statistikasi uchun) — oddiy test natijasi kabi
      for (const a of atts) { try { const at = Object.assign({}, a, { startedAt: a.startedAt || Date.now(), done: true, doneAt: Date.now() }); const r = gradeAttempt(at, Object.assign({}, as, { end: Date.now(), dur: 300 }), key); r.live = L.sc[a.uid] || 0; await b.set('examResults', a.id, r); } catch (e) { console.warn('live res', e); } }
      await b.put('examAssign', aid, { end: new Date() }, true).catch(() => { });
      draw();
    };
    const tick = () => { const left = L.lim * 1000 - (Date.now() - (t0 || Date.now())); const el = app.querySelector('#lvTm'); if (el) el.textContent = Math.max(0, Math.ceil(left / 1000)); const n = answersFor(L.i).length, all = joined().length; const ac = app.querySelector('#lvAc'); if (ac) ac.textContent = `${n} / ${all}`; if (left <= 0 || (all && n >= all)) reveal(); };
    const draw = () => {
      if (!app.isConnected || location.hash !== '#live/' + aid) { stopLive(); clearInterval(timer); return; }
      const top5 = (L.top || []).slice(0, 5);
      let h = '';
      if (L.st === 'lobby') h = `<div class="lv-lobby"><h1>🎮 ${esc(as.title)}</h1><p class="lv-join">${ui("O'quvchilar: telefonda saytga kiring → 🔔 →")} <b>${ui("«Qo'shilish»")}</b></p><div class="lv-ppl">${joined().map((u) => `<span>${esc(nm(u))}</span>`).join('') || `<span class="ex-mut">${ui("Hali hech kim qo'shilmadi…")}</span>`}</div><p class="ex-mut">${joined().length} / ${as.uids.length} ${ui("qo'shildi ·")} ${qs.length} ${ui("savol · har biriga")} ${L.lim} ${ui("soniya")}</p><div class="ex-acts" style="justify-content:center"><button class="btn lv-big" id="lvGo" ${joined().length ? '' : 'disabled'}>${ui("▶ Boshlash")}</button>${document.fullscreenEnabled ? `<button class="btn sec" id="lvFs">${ui("⛶ To'liq ekran (proyektor)")}</button>` : ''}</div></div>`;
      else if (L.st === 'q') { const q = qs[L.i]; h = `<div class="lv-q"><div class="lv-top"><span>${L.i + 1} / ${qs.length}</span><span class="lv-tm" id="lvTm">${L.lim}</span><span>${ui("Javob berdi:")} <b id="lvAc">0</b></span></div><h2 class="lv-qt">${fx(q.t)}</h2>${q.img ? `<img class="lv-img" src="${q.img}" alt="">` : ''}<div class="lv-opts">${q.o.map((o, j) => `<div class="lv-o" style="--c:${LCOL[j][0]}"><span>${LCOL[j][1]}</span>${fx(o)}</div>`).join('')}</div><div class="ex-acts"><button class="btn sec" id="lvSkip">${ui("⏭ Vaqtni tugatish")}</button></div></div>`; }
      else if (L.st === 'rv') { const q = qs[L.i], cnt = q.o.map((_, j) => answersFor(L.i).filter((x) => x.j === j).length), mx = Math.max(1, ...cnt); h = `<div class="lv-q"><div class="lv-top"><span>${L.i + 1} / ${qs.length}</span><span>${ui("To'g'ri javob")}</span><span></span></div><h2 class="lv-qt">${fx(q.t)}</h2><div class="lv-bars">${q.o.map((o, j) => `<div class="lv-bar ${j === L.c ? 'ok' : 'no'}" style="--c:${LCOL[j][0]}"><i style="height:${Math.round((cnt[j] / mx) * 100)}%"></i><b>${cnt[j]}</b><span>${LCOL[j][1]} ${fx(o)}${j === L.c ? ' ✔' : ''}</span></div>`).join('')}</div><ol class="lv-top5">${top5.map((x, k) => `<li><span>${MEDAL[k] || k + 1}</span><b>${esc(x.n)}</b><em>${x.p}</em></li>`).join('')}</ol><div class="ex-acts">${L.i + 1 < qs.length ? `<button class="btn lv-big" id="lvNext">${ui("Keyingi savol →")}</button>` : `<button class="btn lv-big" id="lvEnd">${ui("🏁 Yakunlash")}</button>`}</div></div>`; }
      else h = `<div class="lv-lobby"><h1>🏁 ${esc(as.title)}</h1><ol class="ex-podium">${[1, 0, 2].filter((i) => (L.top || [])[i]).map((i) => { const x = L.top[i]; return `<li class="ex-pod p${i + 1}"><span class="ex-pod-m">${MEDAL[i]}</span><b>${esc(x.n)}</b><span class="ex-pod-s"><span>${x.p} ${ui("ball")}</span></span><span class="ex-pod-n">${i + 1}${ui("-o'rin")}</span></li>`; }).join('')}</ol>${(L.top || []).length > 3 ? `<ol class="ex-bd" start="4">${L.top.slice(3).map((x, k) => `<li><span class="ex-bd-n">${k + 4}</span><span class="ex-bd-nm">${esc(x.n)}</span><span class="ex-bd-c">${x.p}</span></li>`).join('')}</ol>` : ''}<div class="ex-acts" style="justify-content:center">${(L.top || []).length ? `<button class="btn sec" id="lvCert">${ui("🎖 Maqtov yorliqlari")}</button>` : ''}<a class="btn sec" href="#exams">${ui("Testlarga qaytish")}</a></div></div>`;
      app.innerHTML = `<div class="lv-wrap lv-s-${L.st}">${h}</div>`;
      redraw.set(app.querySelector('.lv-wrap'), { route: 'live/' + aid, draw });
      const on = (id, f) => { const el = app.querySelector('#' + id); if (el) el.onclick = f; };
      on('lvGo', () => open(0)); on('lvFs', () => { const el = document.documentElement; (document.fullscreenElement ? document.exitFullscreen() : el.requestFullscreen()).catch(() => { }); }); on('lvNext', () => open(L.i + 1)); on('lvSkip', reveal); on('lvEnd', finish);
      on('lvCert', () => certSheets(Object.assign({}, as, { title: as.title }), (L.top || []).slice(0, 3).map((x) => ({ n: x.n, c: x.p, t: '', s: 0 })), true));
      if (L.st === 'q') tick();
    };
    liveStop.push(b.watch('examAttempts', 'aid', '==', aid, (l) => {
      l.forEach((a) => { const m = (ansAt[a.uid] = ansAt[a.uid] || {}); Object.keys(a.ans || {}).forEach((qid) => { if (m[qid] == null) m[qid] = typeof a.saved === 'number' ? a.saved : Date.now(); }); });
      const before = atts.length; atts = l; if (L.st === 'lobby' && before !== l.length) draw(); else if (L.st === 'q') tick();
    }));
    liveStop.push(() => clearInterval(timer));
    if (L.st === 'q') timer = setInterval(tick, 250);
    draw();
  }
  // O'quvchi telefoni
  async function livePlay(app, aid) {
    stopLive(); startWatch();
    const b = B(), uid = A().user.uid;
    let as = S2.live.find((x) => x.id === aid) || await b.getT('examAssign', aid).catch(() => null);
    if (!as || !as.live) { app.innerHTML = `<div class="wrap"><p class="ex-err">${ui("Jonli test topilmadi yoki sizga yuborilmagan.")}</p></div>`; return; }
    as.id = aid; const id = `${aid}_${uid}_1`;
    let at = await b.getT('examAttempts', id).catch(() => null);
    if (!at && as.live.st !== 'end') { try { await b.put('examAttempts', id, { aid, uid, n: 1, v: 0, startedAt: b.NOW, ans: {}, done: false, doneAt: null, saved: b.NOW }); at = { ans: {} }; } catch (e) { app.innerHTML = `<div class="wrap"><p class="ex-err">${ui("Qo'shilib bo'lmadi:")} ${esc(e.code || e.message)}</p></div>`; return; } }
    const ans = Object.assign({}, (at && at.ans) || {}); let qAt = 0, lastI = -2;
    const draw = () => {
      if (!app.isConnected || location.hash !== '#live/' + aid) { stopLive(); return; }
      const L = as.live, qs = QS(as, 0), q = qs[L.i], me = A().user;
      const place = (L.top || []).findIndex((x) => x.u === uid), pts = (L.sc || {})[uid] || 0;
      if (L.i !== lastI) { lastI = L.i; qAt = Date.now(); }
      let h;
      if (L.st === 'lobby') h = `<div class="lv-me"><h2>${ui("✅ Siz qo'shildingiz!")}</h2><p>${esc(me.name || me.login)}${ui(", ismingiz doskada chiqdi.")}</p><p class="ex-mut">${ui("O'qituvchi boshlashini kuting…")}</p><div class="lv-dots"><i></i><i></i><i></i></div></div>`;
      else if (L.st === 'q' && q) { const mine = ans[q.id]; h = mine != null ? `<div class="lv-me"><h2>${ui("⏳ Javob qabul qilindi")}</h2><p class="ex-mut">${ui("Boshqalarni kutamiz…")}</p></div>` : `<div class="lv-play"><p class="lv-pq">${questionNo(L.i + 1)} · <span id="lvMy">${L.lim}</span> s</p><p class="lv-ptxt">${fx(q.t)}</p><div class="lv-pad">${q.o.map((o, j) => `<button type="button" class="lv-pb" data-j="${j}" style="--c:${LCOL[j][0]}"><span>${LCOL[j][1]}</span>${fx(o)}</button>`).join('')}</div></div>`; }
      else if (L.st === 'rv' && q) { const mine = ans[q.id], ok = mine != null && mine === L.c; h = `<div class="lv-me ${ok ? 'ok' : 'no'}"><h2>${mine == null ? ui("⌛ Vaqt tugadi") : ok ? ui("🎉 To'g'ri!") : ui("❌ Noto'g'ri")}</h2>${ok ? `<p class="lv-plus">+${(L.add || {})[uid] || 0} ${ui("ball")}</p>` : `<p>${ui("To'g'ri javob:")} <b>${LCOL[L.c] ? LCOL[L.c][1] : ''} ${fx(q.o[L.c])}</b></p>`}<p>${ui("Jami:")} <b>${pts}</b> ${ui("ball")}${place >= 0 ? ` · <b>${place + 1}${ui("-o'rin")}</b>` : ''}</p></div>`; }
      else h = `<div class="lv-me"><h2>${ui("🏁 Jonli test yakunlandi")}</h2>${place >= 0 ? `<p class="lv-plus">${MEDAL[place] || '🏅'} ${place + 1}${ui("-o'rin")}</p>` : ''}<p>${ui("Jami:")} <b>${pts}</b> ${ui("ball")}</p><a class="btn" href="#exams">${ui("Mening testlarim")}</a></div>`;
      app.innerHTML = `<div class="lv-wrap lv-phone">${h}</div>`;
      redraw.set(app.querySelector('.lv-wrap'), { route: 'live/' + aid, draw });
      app.querySelectorAll('.lv-pb').forEach((x) => { x.onclick = async () => { const j = +x.dataset.j; ans[q.id] = j; draw(); try { await b.put('examAttempts', id, { ans, saved: b.NOW }, true); } catch (e) { toast(ui("Javob yuborilmadi — internetni tekshiring")); delete ans[q.id]; draw(); } }; });
    };
    const iv = setInterval(() => { const el = app.querySelector('#lvMy'); if (el) el.textContent = Math.max(0, Math.ceil((as.live.lim * 1000 - (Date.now() - qAt)) / 1000)); }, 250);
    liveStop.push(() => clearInterval(iv));
    liveStop.push(b.watch('examAssign', 'uids', 'array-contains', uid, (l) => { const x = l.find((y) => y.id === aid); if (x) { as = x; draw(); } }));
    draw();
  }

  /* ================= O'QUVCHI ================= */
  const S2 = { assigns: [], wk: [], live: [], atts: [], res: {}, stops: [], seen: {} };
  try { S2.seen = JSON.parse(localStorage.getItem('zk_ex_seen') || '{}'); } catch (e) { }
  function myLatest(aid) { let b = null; S2.atts.forEach((t) => { if (t.aid === aid && (!b || (t.n || 1) > (b.n || 1))) b = t; }); return b; }
  function stateOf(as) {
    const now = srvNow(), t = myLatest(as.id), r = t && S2.res[t.id];
    if (t && !finished(t, as, now)) return 'work';
    if (t) return r ? 'done' : 'grading';
    if (now < as.start) return 'soon'; if (now > as.end) return 'missed'; return 'new';
  }
  function startWatch() {
    const a = A(); if (!a || !a.user || a.isStaff() || S2.stops.length) return;
    syncClock().then(() => { if (skew) { bell(); rerender(); } });
    const b = B(), uid = a.user.uid;
    S2.stops.push(b.watch('examAssign', 'uids', 'array-contains', uid, (l) => { S2.assigns = l.filter((x) => !x.wk && !x.live); S2.wk = l.filter((x) => x.wk); S2.live = l.filter((x) => x.live); mistakes(); bell(); rerender(); }));
    S2.stops.push(b.watch('examAttempts', 'uid', '==', uid, (l) => { S2.atts = l; bell(); rerender(); }));
    S2.stops.push(b.watch('examResults', 'uid', '==', uid, (l) => { S2.res = {}; l.forEach((r) => { S2.res[r.id] = r; }); mistakes(); rerender(); }));
  }
  // Javoblari ochilgan natijalardagi xatolar «Xatolar ustida ishlash»ga tushadi (xato.js); rasmli savollar kirmaydi
  function mistakes() {
    if (!window.ZKMist) return;
    Object.values(S2.res).forEach((r) => {
      const as = r.reveal && S2.assigns.find((x) => x.id === r.aid); if (!as) return;
      const qs = QS(as, r.v || 0), out = [];
      (r.detail || []).forEach((d) => { const q = qs.find((x) => x.id === d.id); if (!q || q.img || d.ok || d.a == null || d.c == null) return;
        const m = { q: fx(q.t), ttl: as.title || '', href: /^#s\/[\w-]+\/\d+\/\d+\/\d+$/.test(as.ref || '') ? as.ref : '' };
        out.push(q.k === 'txt' ? Object.assign(m, { t: String(d.c).split(';').map((x) => x.trim()).filter(Boolean) }) : Object.assign(m, { o: (q.o || []).map(fx), a: d.c })); });
      if (out.length) ZKMist.importWrong(out, r.at || 0);
    });
  }
  window.addEventListener('zk:mist', mistakes, { once: true });
  const rerender = () => { if (location.hash === '#exams' && document.getElementById('exStuPage')) studentPage(document.getElementById('app')); };
  function bell() {
    const host = document.querySelector('header.top .wrap'); if (!host || !A() || !A().user || A().isStaff()) return;
    let el = document.getElementById('exBell');
    if (!el) { el = document.createElement('button'); el.id = 'exBell'; el.type = 'button'; el.className = 'ex-bell'; const uc = document.getElementById('uchip'); host.insertBefore(el, uc || host.querySelector('.lang') || null); el.onclick = openBell; }
    const fresh = S2.assigns.filter((as) => stateOf(as) === 'new');
    const cup = window.ZKCup && ZKCup.notice(), cupN = cup && !S2.seen[cup.key] ? 1 : 0;
    const unseen = fresh.filter((as) => !S2.seen[as.id]).length + cupN, nAll = fresh.length + cupN;
    el.innerHTML = `🔔${nAll ? `<span class="ex-badge ${unseen ? 'pulse' : ''}">${nAll}</span>` : ''}`;
    el.setAttribute('aria-label', fresh.length ? `${ui("Yangi testlar:")} ${fresh.length}` : ui("Bildirishnomalar"));
    try { window.dispatchEvent(new Event('zk:exam')); } catch (e) { } // «Bugungi dars» kartasi yangilanadi
    // Jonli test ketayotgan bo'lsa — har sahifada «Qo'shilish» tasmasi
    const lv = S2.live.find((x) => x.live.st !== 'end' && (x.end || 0) > srvNow());
    let bn = document.getElementById('exLive');
    if (lv && !location.hash.startsWith('#live/')) { if (!bn) { bn = document.createElement('a'); bn.id = 'exLive'; bn.className = 'ex-live-bn'; document.body.appendChild(bn); } bn.href = '#live/' + lv.id; bn.innerHTML = `🎮 <b>${ui("Jonli test:")}</b> ${esc(lv.title)} <span>${ui("Qo'shilish →")}</span>`; }
    else if (bn) bn.remove();
  }
  function openBell() {
    const fresh = S2.assigns.filter((as) => ['new', 'work'].includes(stateOf(as))).sort((a, b) => (b.created || 0) - (a.created || 0));
    const cup = window.ZKCup && ZKCup.notice();
    fresh.forEach((as) => { S2.seen[as.id] = 1; }); if (cup) S2.seen[cup.key] = 1; try { localStorage.setItem('zk_ex_seen', JSON.stringify(S2.seen)); } catch (e) { } bell();
    modal(`<div class="ex-card-h"><h3>${ui("🔔 Bildirishnomalar")}</h3><button class="ex-x" data-x aria-label="${ui("Yopish")}">✕</button></div>${cup ? cup.html : ''}${fresh.length ? fresh.map((as) => notifCard(as)).join('') : `<p class="ex-mut">${ui("Yangi test yo'q.")}</p>`}<p><a href="#exams" data-x>${ui("Barcha testlarim →")}</a></p>`, (w, close) => wireNotif(w, close));
  }
  function notifCard(as) {
    const s = stateOf(as);
    return `<div class="ex-ntf"><div class="ex-tc-h"><b>${isHw(as) ? `${ui("🏠 Uy vazifasi:")} ` : ''}${esc(as.title)}</b>${isHw(as) ? '' : lvTag(as.level)}</div><dl class="ex-dl"><dt>${ui("Fan")}</dt><dd>${esc(subjName(as.subj))}</dd>${as.topic ? `<dt>${ui("Mavzu")}</dt><dd>${esc(as.topic)}</dd>` : ''}<dt>${ui("O'qituvchi")}</dt><dd>${esc(as.ownerName || '—')}</dd><dt>${ui("Savollar")}</dt><dd>${as.nq} ${ui("ta")}</dd><dt>${ui("Vaqt")}</dt><dd>${as.dur} ${ui("daqiqa")}</dd><dt>${ui("Yuborilgan")}</dt><dd>${fmtD(as.created)}</dd><dt>${ui("Muddat")}</dt><dd>${fmtD(as.end)} ${ui("gacha")}</dd></dl>
      ${s === 'work' ? `<button class="btn" data-go="${as.id}">${ui("▶️ Davom ettirish")}</button>` : `<p class="ex-warn">${ui("⏱ Diqqat: «Boshlash» tugmasini bosishingiz bilan")} ${as.dur} ${ui("daqiqalik taymer boshlanadi va to'xtamaydi. Sahifani yangilash yoki chiqib ketish vaqtni to'xtatmaydi.")}</p><button class="btn" data-start="${as.id}">${ui("▶️ Boshlash")}</button>`}</div>`;
  }
  function wireNotif(w, close) {
    w.querySelectorAll('[data-go]').forEach((b) => { b.onclick = () => { close && close(); location.hash = '#exam/' + b.dataset.go; }; });
    w.querySelectorAll('[data-start]').forEach((b) => { b.onclick = async () => { b.disabled = true; const ok = await startAttempt(b.dataset.start); if (ok) { close && close(); location.hash = '#exam/' + b.dataset.start; } else b.disabled = false; }; });
  }
  async function startAttempt(aid) {
    const as = S2.assigns.find((x) => x.id === aid); if (!as) return false;
    await syncClock();
    const now = srvNow(); if (now < as.start) { toast(l3(`Test hali boshlanmagan — ${opensAt(as.start)}`, opensAt(as.start), opensAt(as.start))); return false; } if (now > as.end) { toast(ui("Test muddati tugagan")); return false; }
    const prev = myLatest(aid), n = prev ? (prev.n || 1) + 1 : 1;
    if (prev && !finished(prev, as, now)) return true;
    if (n > as.tries) { toast(ui("Urinishlar tugagan")); return false; }
    const uid = A().user.uid, id = `${aid}_${uid}_${n}`;
    try { await B().put('examAttempts', id, { aid, uid, n, v: (as.vmap && as.vmap[uid]) || 0, startedAt: B().NOW, ans: {}, done: false, doneAt: null, saved: B().NOW }); return true; }
    catch (e) {
      // Urinish allaqachon yaratilgan bo'lsa (masalan, boshqa qurilmada yoki sahifa yangilanmay qolgan) — davom ettiramiz
      try { const ex = await B().getT('examAttempts', id); if (ex) { if (!S2.atts.some((t) => t.id === id)) S2.atts.push(Object.assign(ex, { id })); if (!finished(ex, as, srvNow())) return true; toast(ui("Bu urinish allaqachon yakunlangan")); return false; } } catch (e2) { }
      if (e && e.code === 'permission-denied') {
        skewP = null; await syncClock(); const t = srvNow();
        toast(t < as.start + 60000 ? ui("Test hali ochilmagan (server vaqti bo'yicha). 1–2 daqiqadan keyin qayta bosing; qurilma soatini ham tekshiring.") : t > as.end - 60000 ? ui("Test muddati tugagan (server vaqti bo'yicha)") : ui("Test boshlanmadi: ruxsat yo'q. O'qituvchidan testni qayta yuborishini so'rang."));
      } else toast(`${ui("Test boshlanmadi:")} ` + ((e && (e.code || e.message)) || ui("xato")));
      return false;
    }
  }
  function studentPage(app) {
    startWatch();
    const L = S2.assigns.filter((as) => !isHw(as)).map((as) => ({ as, s: stateOf(as) }));
    const H = S2.assigns.filter(isHw).map((as) => ({ as, s: stateOf(as) })).sort((a, b) => (['new', 'work'].includes(b.s) - ['new', 'work'].includes(a.s)) || (a.as.end || 0) - (b.as.end || 0));
    const hwCard = (x) => { const as = x.as, t = myLatest(as.id), r = t && S2.res[t.id], left = (as.end || 0) - srvNow();
      return `<article class="ex-tc hw-card ${x.s}"><div class="ex-tc-h"><b>🏠 ${esc(as.title)}</b>${x.s === 'done' && r ? pctTag(r.pct) : ''}</div><p class="ex-mut">${esc(subjName(as.subj))} · ${esc(as.ownerName || '')}</p><p class="hw-due ${left > 0 && left < 864e5 && !['done', 'grading'].includes(x.s) ? 'soon' : ''}">${ui("⏰ Muddat:")} ${fmtD(as.end)}</p>${hwTasksHtml(as.hw, as.ref, false)}
        <div class="hw-ex"><b>${ui("💻 Saytdagi mashqlar:")}</b> ${as.nq} ${ui("ta,")} ${as.dur} ${ui("daqiqa")}${x.s === 'new' ? `<button class="btn sm" data-open="${as.id}">${ui("▶️ Bajarish")}</button>` : x.s === 'work' ? `<button class="btn sm" data-go="${as.id}">${ui("▶️ Davom ettirish")}</button>` : x.s === 'soon' ? `<span class="ex-st wait">${opensAt(as.start)}</span>` : x.s === 'grading' ? `<span class="ex-st wait">${ui("✅ Topshirildi — tekshirilmoqda")}</span>` : x.s === 'done' && r ? `<span class="ex-st ok">${ui("✅ Bajarildi:")} ${r.correct}/${r.total}</span><button class="btn sec sm" data-res="${t.id}">${ui("Batafsil")}</button>${as.tries > (t.n || 1) && srvNow() < as.end ? `<button class="btn sec sm" data-open="${as.id}">${ui("↺ Qayta (")}${as.tries - (t.n || 1)})</button>` : ''}` : `<span class="ex-st off">${ui("Muddati o'tgan")}</span>`}</div></article>`; };
    const grp = (k) => L.filter((x) => k.includes(x.s)).sort((a, b) => (b.as.created || 0) - (a.as.created || 0));
    const results = Object.values(S2.res).sort((a, b) => (b.at || 0) - (a.at || 0));
    const pcts = results.map((r) => r.pct), avg = pcts.length ? Math.round(pcts.reduce((a, c) => a + c, 0) / pcts.length * 10) / 10 : 0;
    const bySubj = {}; results.forEach((r) => { (bySubj[r.subj] = bySubj[r.subj] || []).push(r.pct); });
    const card = (x) => { const as = x.as, t = myLatest(as.id), r = t && S2.res[t.id]; return `<article class="ex-tc"><div class="ex-tc-h"><b>${esc(as.title)}</b>${lvTag(as.level)}</div><p class="ex-mut">${esc(subjName(as.subj))}${as.topic ? ' · ' + esc(as.topic) : ''} · ${as.nq} ${ui("savol ·")} ${as.dur} ${ui("daq")}</p><p class="ex-mut">${ui("Muddat:")} ${fmtD(as.end)} ${ui("gacha")}</p>${x.s === 'new' ? `<button class="btn sm" data-open="${as.id}">${ui("Ochish")}</button>` : x.s === 'work' ? `<button class="btn sm" data-go="${as.id}">${ui("▶️ Davom ettirish")}</button>` : x.s === 'soon' ? `<span class="ex-st wait">${opensAt(as.start)}</span>` : x.s === 'grading' ? `<span class="ex-st wait">${ui("Tekshirilmoqda — natija o'qituvchi tekshirgach chiqadi")}</span>` : x.s === 'done' && r ? `<div class="ex-res">${pctTag(r.pct)}${bar(r.pct)}<span>${r.correct}/${r.total} ${ui("to'g'ri")}</span></div>${placeTag(as)}<button class="btn sec sm" data-res="${t.id}">${ui("Batafsil")}</button>${as.tries > (t.n || 1) && srvNow() < as.end ? `<button class="btn sec sm" data-open="${as.id}">${ui("↺ Qayta ishlash (")}${as.tries - (t.n || 1)} ${ui("ta qoldi)")}</button>` : ''}` : `<span class="ex-st off">${ui("Muddati o'tgan")}</span>`}</article>`; };
    const sec = (h, l, e) => `<h2 class="ex-h2">${h} <small>${l.length}</small></h2>${l.length ? `<div class="ex-grid">${l.map(card).join('')}</div>` : `<p class="ex-mut">${e}</p>`}`;
    const wrongs = results.filter((r) => r.reveal && r.detail && r.detail.some((d) => !d.ok));
    const myU = A().user, mySt = stageOf(myU.cls), cw = weekStart();
    const wkDoc = S2.wk.filter((x) => x.wk.st === mySt && x.wk.ws === cw).sort((a, b) => (b.wk.upd || 0) - (a.wk.upd || 0))[0];
    const wkStu = mySt ? `<section class="ex-board wk-board ${mySt}" id="wkMine"><div class="ex-board-h"><div><h3>${ui("🏆 Haftalik reyting —")} ${esc(window.ZKSubjects ? ZKSubjects.stageName(mySt, lang()) : '')}</h3><p class="ex-mut">${wkRange(cw)} · ${ui(WKNOTE)}</p></div></div>${wkDoc ? wkHtml(wkDoc.wk, myU.uid, myU.cls) : wkHtml(null)}</section>` : '';
    app.innerHTML = `<div class="page-h" id="exStuPage"><div class="wrap"><div class="crumbs"><a href="#home">${ui("Bosh sahifa")}</a> ${ui("/ Mening testlarim")}</div><h1>${ui("📝 Mening testlarim")}</h1><p class="sub">${ui("O'qituvchi yuborgan testlar, uy vazifalari, natijalar va statistika.")}</p></div></div>
      <div class="wrap ex-wrap">
      ${H.length ? `<h2 class="ex-h2" id="hwMine">${ui("🏠 Vazifalarim")} <small>${H.filter((x) => ['new', 'work', 'soon'].includes(x.s)).length}</small></h2><div class="ex-grid hw-grid">${H.map(hwCard).join('')}</div>` : ''}
<div class="ex-cards"><div class="ex-kpi"><b>${grp(['new']).length}</b><span>${ui("Yangi")}</span></div><div class="ex-kpi on"><b>${grp(['work']).length}</b><span>${ui("Jarayonda")}</span></div><div class="ex-kpi ok"><b>${results.length}</b><span>${ui("Yakunlangan")}</span></div><div class="ex-kpi"><b>${pcts.length ? pctTag(avg) : '—'}</b><span>${ui("O'rtacha natija")}</span></div></div>
      ${Object.keys(bySubj).length ? `<div class="panel ex-subj"><h3>${ui("Fanlar bo'yicha o'zlashtirish")}</h3>${Object.entries(bySubj).map(([s, l]) => { const p = Math.round(l.reduce((a, c) => a + c, 0) / l.length * 10) / 10; return `<div class="ex-sr"><span>${esc(subjName(s))}</span>${bar(p)}${pctTag(p)}</div>`; }).join('')}</div>` : ''}
      ${window.ZKCup ? ZKCup.student() : ''}
      ${wkStu}
      ${sec(ui("🆕 Yangi testlar"), grp(['new', 'soon']), ui("Yangi test yo'q."))}${sec(ui("⏳ Jarayonda"), grp(['work']), ui("Jarayondagi test yo'q."))}${sec(ui("✅ Yakunlangan"), grp(['done', 'grading']), ui("Hali yakunlangan test yo'q."))}
      ${wrongs.length ? `<h2 class="ex-h2">${ui("🧠 Xatolar ustida ishlash")}</h2><div class="ex-grid">${wrongs.map((r) => `<article class="ex-tc"><b>${esc(r.title)}</b><p class="ex-mut">${r.detail.filter((d) => !d.ok).length} ${ui("ta xato")}</p><button class="btn sec sm" data-res="${r.id}">${ui("Ko'rish")}</button></article>`).join('')}</div>` : ''}
      ${grp(['missed']).length ? sec(ui("Muddati o'tgan"), grp(['missed']), '') : ''}</div>`;
    app.querySelectorAll('[data-open]').forEach((b) => { b.onclick = () => { const as = S2.assigns.find((x) => x.id === b.dataset.open); modal(`<div class="ex-card-h"><h3>${ui("Test")}</h3><button class="ex-x" data-x aria-label="${ui("Yopish")}">✕</button></div>${notifCard(as)}`, (w, close) => wireNotif(w, close)); }; });
    wireNotif(app, null);
    app.querySelectorAll('[data-res]').forEach((b) => { b.onclick = () => resultModal(S2.res[b.dataset.res]); });
  }
  function placeTag(as) {
    const l = as.board && as.board.on && as.board.list; if (!l || !l.length) return '';
    const i = l.findIndex((x) => x.u === A().user.uid); if (i < 0) return '';
    return `<p class="ex-place">${MEDAL[i] || '🏅'} <b>${i + 1}${ui("-o'rin")}</b> <span class="ex-mut">· ${l.length} ${ui("kishidan")}</span></p>`;
  }
  function resultModal(r) {
    if (!r) return; const as = S2.assigns.find((x) => x.id === r.aid); const qs = as ? QS(as, r.v) : [];
    const g = grade(r.pct);
    modal(`<div class="ex-card-h"><h3>${esc(r.title)}</h3><button class="ex-x" data-x aria-label="${ui("Yopish")}">✕</button></div>
      <div class="ex-big ex-${g[1]}"><b>${r.pct}%</b><span>${g[0]}</span></div>
      <div class="ex-cards sm"><div class="ex-kpi"><b>${r.total}</b><span>${ui("Jami")}</span></div><div class="ex-kpi"><b>${r.answered}</b><span>${ui("Ishlangan")}</span></div><div class="ex-kpi ok"><b>${r.correct}</b><span>${ui("To'g'ri")}</span></div><div class="ex-kpi bad"><b>${r.wrong}</b><span>${ui("Noto'g'ri")}</span></div><div class="ex-kpi"><b>${r.blank}</b><span>${ui("Javobsiz")}</span></div><div class="ex-kpi"><b>${fmtT(r.spent)}</b><span>${ui("Vaqt")}</span></div></div>
      <p class="ex-mut">${versionNo(r.v + 1)} · ${ui((LV[r.level] || LV.m)[0])}</p>
      ${as && as.board && as.board.on ? `<section class="ex-board sm"><h4>${ui("🏆 Reyting")}</h4>${boardHtml(as.board.list, A().user.uid)}</section>` : ''}
      ${r.reveal ? `<div class="ex-scroll">${qs.map((q, i) => { const d = (r.detail || []).find((x) => x.id === q.id) || {}; return qView(q, i + 1, q.o.map((_, j) => j), d.a, { c: d.c, ro: true }); }).join('')}</div>` : `<p class="ex-warn">${ui("To'g'ri javoblar o'qituvchi ruxsat bergandan keyin ochiladi.")}</p>`}`);
  }

  /* ---------- Test ishlash sahifasi ---------- */
  let runStop = null;
  // Til o'zgarsa taymer va javoblarni qayta yaratmay, ochiq savolni yangilaymiz.
  const redraw = new WeakMap();
  // Havola orqali kelgan, lekin hali boshlanmagan test: shu yerning o'zida boshlanadi
  function startPage(app, as) {
    if (!S2.assigns.some((x) => x.id === as.id)) S2.assigns.push(as);
    const s = stateOf(as), all = `<a class="btn sec" href="#exams">${ui("Mening testlarim")}</a>`;
    app.innerHTML = `<div class="page-h"><div class="wrap"><div class="crumbs"><a href="#home">${ui("Bosh sahifa")}</a> / <a href="#exams">${ui("Mening testlarim")}</a></div><h1>${esc(as.title)}</h1></div></div>
      <div class="wrap ex-wrap ex-start">${s === 'new' ? notifCard(as) : `<p class="ex-warn">${s === 'soon' ? opensAt(as.start) : ui("Test muddati tugagan")}</p>`}<p>${all}</p></div>`;
    const go = app.querySelector('[data-start]');
    if (go) go.onclick = async () => { go.disabled = true; if (await startAttempt(as.id)) runPage(app, as.id); else go.disabled = false; };
  }
  async function runPage(app, aid) {
    if (runStop) runStop();
    startWatch();
    app.innerHTML = `<div class="wrap"><div class="zk-lazy" role="status"><span class="zk-lazy-spin"></span>${ui("Test yuklanmoqda…")}</div></div>`;
    const b = B(), uid = A().user.uid;
    let as = S2.assigns.find((x) => x.id === aid) || await b.getT('examAssign', aid).catch(() => null);
    if (!as) { app.innerHTML = `<div class="wrap"><p class="ex-err">${ui("Test topilmadi yoki sizga yuborilmagan.")}</p><a class="btn sec" href="#exams">${ui("Mening testlarim")}</a></div>`; return; }
    as.id = aid;
    let at = myLatest(aid);
    if (!at) { const l = await b.query('examAttempts', 'uid', '==', uid).catch(() => []); l.filter((t) => t.aid === aid).forEach((t) => { if (!at || (t.n || 1) > (at.n || 1)) at = t; }); }
    if (!at) return startPage(app, as);
    const id = at.id || `${aid}_${uid}_${at.n || 1}`;
    if (typeof at.startedAt !== 'number') { const f = await b.getT('examAttempts', id); if (f) at = Object.assign(f, { id }); }
    const qs = QS(as, at.v || 0), r = rng(id);
    const order = shuffled(qs.length, r), optOrd = qs.map((q) => shuffled(q.o.length, r));
    const deadline = Math.min(at.startedAt + as.dur * 60000, as.end);
    const LS = 'zk_ex_ans_' + id; let ans = Object.assign({}, at.ans || {}); try { Object.assign(ans, JSON.parse(localStorage.getItem(LS) || '{}')); } catch (e) { }
    let cur = 0, ended = at.done || srvNow() > deadline + 20000, saving = 0, pending = false, net = navigator.onLine;
    const save = (final) => {
      try { localStorage.setItem(LS, JSON.stringify(ans)); } catch (e) { }
      if (srvNow() > deadline + 20000) return Promise.resolve();
      const data = { ans, saved: b.NOW }; if (final) Object.assign(data, { done: true, doneAt: b.NOW });
      pending = true; status();
      return b.put('examAttempts', id, data, true).then(() => { pending = false; status(); }).catch((e) => { pending = true; status(e); });
    };
    const status = (e) => { const s = app.querySelector('#exSave'); if (s) s.textContent = !navigator.onLine ? ui("📴 Internet yo'q — javoblar qurilmada saqlandi, ulanganda yuboriladi") : e ? ui("⚠️ Saqlanmadi, qayta urinilmoqda") : pending ? ui("⏳ Saqlanmoqda…") : ui("✅ Saqlandi"); };
    const finish = async (auto) => { if (ended) return; ended = true; clearInterval(tm); await save(true); draw(); toast(auto ? ui("Vaqt tugadi — test yakunlandi") : ui("Test yakunlandi")); };
    const draw = () => {
      if (!app.isConnected) return;
      if (ended) { app.innerHTML = `<div class="wrap ex-wrap"><div class="panel ex-done"><h2>${ui("✅ Test yakunlandi")}</h2><p>«${esc(as.title)}${ui("» — javoblaringiz saqlandi (")}${Object.keys(ans).length}/${qs.length}).</p><p class="ex-mut">${ui("Natija o'qituvchi tekshirgach «Mening testlarim» bo'limida chiqadi.")}</p><a class="btn" href="#exams">${ui("Mening testlarim")}</a></div></div>`; return; }
      const qi = order[cur], q = qs[qi];
      app.innerHTML = `<div class="ex-run"><div class="ex-run-top"><div><b>${esc(as.title)}</b><span class="ex-mut">${cur + 1} / ${qs.length} ${ui("· Javob berildi:")} ${Object.keys(ans).length}</span>${/^#s\/[\w-]+\/\d+\/\d+\/\d+$/.test(as.ref || '') ? `<a class="ex-ref" href="${esc(as.ref)}" target="_blank" rel="noopener">${ui("📖 Matnni ochish")}</a>` : ''}</div><div class="ex-timer" id="exTm" role="timer" aria-live="off"></div></div>
        <div class="ex-pal" aria-label="${ui("Savollar")}">${order.map((x, i) => `<button type="button" class="${i === cur ? 'cur' : ''} ${ans[qs[x].id] != null ? 'ans' : ''}" data-k="${i}" aria-label="${questionNo(i + 1)}${ans[qs[x].id] != null ? ui(", javob berilgan") : ''}">${i + 1}</button>`).join('')}</div>
        <div class="wrap ex-wrap">${qView(q, cur + 1, optOrd[qi], ans[q.id])}
        <div class="ex-nav"><button class="btn sec" id="exPrev" ${cur ? '' : 'disabled'}>${ui("← Oldingi")}</button><button class="btn sec" id="exSkip">${ui("Javobsizlarga o'tish")}</button><button class="btn sec" id="exNext" ${cur < qs.length - 1 ? '' : 'disabled'}>${ui("Keyingi →")}</button></div>
        <div class="ex-acts"><button class="btn" id="exFin">${ui("🏁 Testni yakunlash")}</button><span class="ex-mut" id="exSave"></span></div></div></div>`;
      redraw.set(app.querySelector(".ex-run"), { route: "exam/" + aid, draw });
      status(); tick();
      app.querySelectorAll('.ex-cb').forEach((c) => { c.onclick = () => { ans[q.id] = +c.dataset.j; save(); draw(); }; });
      { const ti = app.querySelector('.ex-ti'); if (ti) { let tmo = null; const put = () => { const v = ti.value.trim().slice(0, 300); if (v) ans[q.id] = v; else delete ans[q.id]; const pb = app.querySelector(`.ex-pal [data-k="${cur}"]`); if (pb) pb.classList.toggle('ans', !!v); };
        ti.oninput = () => { put(); clearTimeout(tmo); tmo = setTimeout(() => save(), 900); }; ti.onblur = () => { put(); clearTimeout(tmo); save(); }; } }
      app.querySelectorAll('[data-k]').forEach((c) => { c.onclick = () => { cur = +c.dataset.k; draw(); }; });
      app.querySelector('#exPrev').onclick = () => { cur--; draw(); };
      app.querySelector('#exNext').onclick = () => { cur++; draw(); };
      app.querySelector('#exSkip').onclick = () => { const k = order.findIndex((x, i) => i > cur && ans[qs[x].id] == null); const k2 = k >= 0 ? k : order.findIndex((x) => ans[qs[x].id] == null); if (k2 >= 0) { cur = k2; draw(); } else toast(ui("Hamma savolga javob berilgan")); };
      app.querySelector('#exFin').onclick = () => { const left = qs.length - Object.keys(ans).length; modal(`<h3>${ui("Testni yakunlaysizmi?")}</h3>${left ? `<p class="ex-warn">${left} ${ui("ta savolga javob berilmagan.")}</p>` : `<p>${ui("Barcha savollarga javob berdingiz.")}</p>`}<p>${ui("Yakunlagandan keyin javoblarni o'zgartirib bo'lmaydi.")}</p><div class="ex-acts"><button class="btn" id="exFinOk">${ui("Yakunlash")}</button><button class="btn sec" data-x>${ui("Davom etish")}</button></div>`, (w, close) => { w.querySelector('#exFinOk').onclick = () => { close(); finish(false); }; }); };
    };
    const tick = () => { const el = document.getElementById('exTm'); const left = deadline - srvNow(); if (el) { el.textContent = '⏱ ' + fmtT(left); el.classList.toggle('low', left < 60000); } if (left <= 0) finish(true); };
    const tm = setInterval(tick, 1000);
    const on = () => { status(); if (navigator.onLine && pending) save(); };
    window.addEventListener('online', on); window.addEventListener('offline', on);
    runStop = () => { clearInterval(tm); window.removeEventListener('online', on); window.removeEventListener('offline', on); runStop = null; };
    const hs = () => { if (!location.hash.startsWith('#exam/')) { if (runStop) runStop(); window.removeEventListener('hashchange', hs); } };
    window.addEventListener('hashchange', hs);
    draw();
  }

  /* ---------- CSS ---------- */
  function css() {
    if (document.getElementById('exCss')) return;
    const s = document.createElement('style'); s.id = 'exCss';
    s.textContent = `:root{--ex-g:#16a34a;--ex-y:#d97706;--ex-r:#dc2626}
.ex-wrap{padding-bottom:48px}.ex-tabs{margin:8px 0 18px;display:flex;flex-wrap:wrap;gap:6px}.ex-body{min-height:200px}
.ex-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px}
.ex-tc,.ex-ntf{display:block;background:var(--card,#fff);border:1px solid var(--line,#e5e7eb);border-radius:14px;padding:14px;color:inherit;text-decoration:none;box-shadow:0 1px 2px rgba(0,0,0,.04)}
a.ex-tc:hover{border-color:var(--brand,#6d28d9)}.ex-tc-h{display:flex;gap:8px;align-items:flex-start;justify-content:space-between}.ex-tc-h b{font-size:1.02rem}
.ex-mut{color:var(--muted,#6b7280);font-size:.9rem;margin:4px 0}.ex-hint{font-size:.88rem;color:var(--muted,#6b7280)}.ex-err{color:var(--ex-r)}
.ex-acts{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:12px 0}.ex-danger{color:var(--ex-r)!important}
.ex-lv,.ex-st,.ex-pct{display:inline-block;padding:2px 9px;border-radius:999px;font-size:.78rem;font-weight:700;white-space:nowrap}
.ex-g{background:#dcfce7;color:#166534}.ex-y{background:#fef3c7;color:#92400e}.ex-r{background:#fee2e2;color:#991b1b}
.ex-bar{display:inline-block;width:90px;height:8px;background:var(--line,#e5e7eb);border-radius:9px;overflow:hidden;vertical-align:middle;margin:0 6px}.ex-bar i{display:block;height:100%}.ex-bar i.ex-g{background:var(--ex-g)}.ex-bar i.ex-y{background:var(--ex-y)}.ex-bar i.ex-r{background:var(--ex-r)}
.ex-st.on{background:#dbeafe;color:#1e40af}.ex-st.wait{background:#f3f4f6;color:#374151}.ex-st.off{background:#fee2e2;color:#991b1b}.ex-st.ok{background:#dcfce7;color:#166534}
.ex-form label{display:flex;flex-direction:column;gap:4px;font-weight:600;font-size:.9rem;flex:1;min-width:180px}.ex-form input,.ex-form select,.ex-form textarea{font:inherit;padding:9px 10px;border:1px solid var(--line,#d1d5db);border-radius:10px;background:var(--card,#fff);color:inherit}
.ex-row{display:flex;gap:12px;flex-wrap:wrap;margin-bottom:10px}.ex-vars{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:10px 0}.ex-vars button{border:1px solid var(--line,#d1d5db);background:var(--card,#fff);color:inherit;border-radius:999px;padding:6px 12px;cursor:pointer}.ex-vars button.on{background:var(--brand,#6d28d9);color:#fff;border-color:transparent}
.ex-qs{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:12px}.ex-q{border:1px solid var(--line,#e5e7eb);border-radius:14px;padding:12px;background:var(--card,#fff)}
.ex-q-h{display:flex;gap:8px;align-items:center;margin-bottom:8px}.ex-q-h select{width:auto;min-width:0}.ex-q-h button{border:1px solid var(--line,#d1d5db);background:none;color:inherit;border-radius:8px;width:34px;height:34px;cursor:pointer}.ex-sp{flex:1}.ex-q textarea{width:100%;box-sizing:border-box}
.ex-opts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}@media(max-width:640px){.ex-opts{grid-template-columns:1fr}}
.ex-opt{flex-direction:row!important;align-items:center;gap:8px!important;border:1px solid var(--line,#e5e7eb);border-radius:10px;padding:6px 8px;min-width:0!important}.ex-opt.ok{border-color:var(--ex-g);background:rgba(22,163,74,.06)}.ex-opt input[data-f=o]{flex:1;min-width:0}
.ex-img img{max-width:240px;max-height:160px;border-radius:8px;display:block;margin:8px 0}.ex-sticky{position:sticky;bottom:0;background:var(--bg,#fff);padding:10px 0;border-top:1px solid var(--line,#e5e7eb);z-index:2}
.ex-modal{position:fixed;inset:0;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;z-index:1000;padding:12px}
.ex-card{background:var(--card,#fff);color:var(--ink,#111);border-radius:18px;padding:18px;max-width:720px;width:100%;max-height:92vh;overflow:auto;box-shadow:0 20px 60px rgba(0,0,0,.3)}.ex-card-h{display:flex;justify-content:space-between;align-items:center;gap:10px}.ex-card h3{margin:0 0 8px}
.ex-x{border:0;background:none;font-size:1.3rem;cursor:pointer;color:inherit;width:40px;height:40px}.ex-scroll{display:flex;flex-direction:column;gap:12px;margin-top:10px}
.ex-qv{border:1px solid var(--line,#e5e7eb);border-radius:14px;padding:14px;background:var(--card,#fff)}.ex-qv-h{display:flex;justify-content:space-between;margin-bottom:6px}.ex-qt{font-size:1.06rem;line-height:1.5;margin-bottom:10px}.ex-qimg{max-width:100%;max-height:340px;border-radius:10px;margin-bottom:10px}
.ex-ch{display:flex;flex-direction:column;gap:8px}.ex-cb{display:flex;gap:10px;align-items:center;text-align:left;border:2px solid var(--line,#e5e7eb);background:var(--card,#fff);color:inherit;border-radius:12px;padding:12px;font:inherit;cursor:pointer;min-height:48px}.ex-cb b{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:50%;background:var(--line,#eef0f3);flex:none}
.ex-cb.on{border-color:var(--brand,#6d28d9);background:rgba(109,40,217,.07)}.ex-cb.on b{background:var(--brand,#6d28d9);color:#fff}.ex-cb.ok{border-color:var(--ex-g);background:rgba(22,163,74,.08)}.ex-cb.no{border-color:var(--ex-r);background:rgba(220,38,38,.08)}.ex-cb:disabled{cursor:default}
.ex-warn{background:#fef3c7;color:#92400e;border-radius:10px;padding:10px 12px;font-size:.92rem}.ex-dl{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;margin:10px 0;font-size:.92rem}.ex-dl dt{color:var(--muted,#6b7280)}.ex-dl dd{margin:0;font-weight:600}
.ex-stu{border:1px solid var(--line,#e5e7eb);border-radius:12px;padding:10px;margin-bottom:10px;max-height:260px;overflow:auto}.ex-stl{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:6px;margin-top:8px}.ex-tpl{grid-template-columns:1fr}.ex-optn{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}.ex-optn button{border:1px dashed var(--line,#d1d5db);background:none;color:inherit;border-radius:8px;padding:5px 10px;cursor:pointer;font:inherit;font-size:.85rem}.ex-nk{background:#fef3c7;color:#92400e;border-radius:8px;padding:2px 8px;font-size:.8rem;font-weight:700}.ex-r3{flex-wrap:nowrap}.ex-r3 label{min-width:0!important}.ex-r3 input{width:100%;box-sizing:border-box}.ex-col{display:flex;flex-direction:column;gap:8px;margin-bottom:10px}.ex-form [hidden]{display:none!important}.ex-stl label,.ex-all{flex-direction:row!important;align-items:center;gap:6px!important;font-weight:500!important;min-width:0!important}
.ex-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px;margin:8px 0 16px}.ex-cards.sm{grid-template-columns:repeat(3,1fr)}.ex-kpi{background:var(--card,#fff);border:1px solid var(--line,#e5e7eb);border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:2px}.ex-kpi b{font-size:1.35rem}.ex-kpi span{color:var(--muted,#6b7280);font-size:.82rem}.ex-kpi.on{border-color:#93c5fd}.ex-kpi.ok{border-color:#86efac}.ex-kpi.bad{border-color:#fca5a5}
.ex-tbl-w{overflow-x:auto;border:1px solid var(--line,#e5e7eb);border-radius:14px}.ex-tbl{width:100%;border-collapse:collapse;font-size:.92rem}.ex-tbl th,.ex-tbl td{padding:9px 10px;border-bottom:1px solid var(--line,#eef0f3);text-align:left;white-space:nowrap}.ex-tbl th{background:var(--soft,#f8fafc);font-size:.8rem;text-transform:uppercase;letter-spacing:.03em}
.ex-donut-row{display:flex;gap:18px;align-items:center;flex-wrap:wrap;margin-bottom:14px}.ex-donut{width:110px;height:110px;border-radius:50%;display:flex;align-items:center;justify-content:center;position:relative}.ex-donut span{background:var(--card,#fff);width:66px;height:66px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:1.2rem}
.ex-leg{list-style:none;padding:0;margin:0;font-size:.9rem}.ex-leg i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:6px;vertical-align:middle}.ex-leg i.ex-g{background:var(--ex-g)}.ex-leg i.ex-y{background:var(--ex-y)}.ex-leg i.ex-r{background:var(--ex-r)}
.ex-top{font-size:.92rem}.ex-empty{text-align:center;padding:40px 10px}.ex-h2{margin:22px 0 10px;font-size:1.2rem}.ex-h2 small{color:var(--muted,#6b7280);font-weight:500}
.ex-subj{padding:14px;margin-bottom:10px}.ex-sr{display:flex;align-items:center;gap:8px;margin:6px 0}.ex-sr span:first-child{min-width:110px}.ex-res{display:flex;align-items:center;gap:6px;margin:8px 0;flex-wrap:wrap}
.ex-big{text-align:center;border-radius:14px;padding:14px;margin:8px 0}.ex-big b{display:block;font-size:2.4rem}.ex-done{text-align:center;padding:30px 16px;margin-top:20px}
.ex-run-top{position:sticky;top:0;z-index:5;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 16px;background:var(--card,#fff);border-bottom:1px solid var(--line,#e5e7eb)}.ex-run-top>div:first-child{display:flex;flex-direction:column}
.ex-timer{font-size:1.4rem;font-weight:800;font-variant-numeric:tabular-nums;background:#dbeafe;color:#1e3a8a;padding:6px 12px;border-radius:12px}.ex-timer.low{background:#fee2e2;color:#991b1b;animation:exP 1s infinite}@keyframes exP{50%{opacity:.6}}
.ex-pal{display:flex;gap:6px;overflow-x:auto;padding:10px 16px}.ex-pal button{flex:none;width:38px;height:38px;border-radius:10px;border:1px solid var(--line,#d1d5db);background:var(--card,#fff);color:inherit;font-weight:700;cursor:pointer}.ex-pal button.ans{background:#dcfce7;border-color:#86efac;color:#166534}.ex-pal button.cur{outline:3px solid var(--brand,#6d28d9);outline-offset:1px}
.ex-nav{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:14px}
.ex-bell{position:relative;border:0;background:none;font-size:1.25rem;cursor:pointer;width:42px;height:42px;border-radius:12px;color:inherit}.ex-bell:hover{background:rgba(0,0,0,.06)}.ex-badge{position:absolute;top:3px;right:2px;background:var(--ex-r);color:#fff;font-size:.68rem;font-weight:800;min-width:17px;height:17px;border-radius:9px;display:flex;align-items:center;justify-content:center;padding:0 4px}.ex-badge.pulse{animation:exP 1.4s infinite}
.ex-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%) translateY(20px);background:#111827;color:#fff;padding:10px 16px;border-radius:12px;opacity:0;transition:.25s;z-index:1100;pointer-events:none;max-width:90vw}.ex-toast.on{opacity:1;transform:translateX(-50%)}
html[data-theme=dark] .ex-g,body.dark .ex-g{background:rgba(22,163,74,.2);color:#86efac}html[data-theme=dark] .ex-y,body.dark .ex-y{background:rgba(217,119,6,.2);color:#fcd34d}html[data-theme=dark] .ex-r,body.dark .ex-r{background:rgba(220,38,38,.2);color:#fca5a5}html[data-theme=dark] .ex-warn{background:rgba(217,119,6,.18);color:#fcd34d}html[data-theme=dark] .ex-card{color:var(--ink,#f3f4f6)}
@media print{header.top,.bnav,.ex-acts,.ex-tabs,footer{display:none!important}.ex-tbl th,.ex-tbl td{white-space:normal}}
@media (prefers-reduced-motion:reduce){.ex-timer.low,.ex-badge.pulse{animation:none}}
.hw-sec{border:1px solid var(--line,#e5e7eb);border-radius:12px;padding:10px 12px;margin-bottom:10px}.hw-sec h4{margin:0 0 4px}.hw-sec label{min-width:0}
.hw-tl{margin:6px 0;padding-left:22px;display:flex;flex-direction:column;gap:6px}.hw-tl li{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap}.hw-tt{flex:1;min-width:180px}.hw-tt small,.hw-home small,.hw-cls small{display:block;color:var(--muted,#6b7280)}
.hw-ak{flex-basis:100%;padding:8px 12px;border-radius:10px;border:1px dashed var(--line,#d1d5db);background:transparent;color:inherit;font:inherit;font-size:14px}.hw-tl li:has(input[value=c]:checked) .hw-ak{display:none}
.hw-extra{margin:10px 0}.hw-extra h4{margin:0 0 6px}.hw-xl{display:flex;flex-direction:column;gap:8px;margin-bottom:8px}.hw-xr{display:grid;grid-template-columns:2fr 1fr auto;gap:8px;align-items:start}.hw-xr textarea,.hw-xr input{padding:8px 10px;border-radius:10px;border:1px solid var(--line,#d1d5db);background:transparent;color:inherit;font:inherit}
@media (max-width:620px){.hw-xr{grid-template-columns:1fr auto}.hw-xr input{grid-column:1}}
.hw-on{display:inline-block;margin-left:6px;padding:1px 8px;border-radius:999px;font-size:12px;font-weight:700;background:rgba(255,159,26,.18);color:#c2620a}
.ex-txt{margin-top:10px;display:grid;gap:6px}.ex-ti{width:100%;padding:12px 14px;border-radius:14px;border:2px solid var(--line,#d1d5db);background:transparent;color:inherit;font:600 17px/1.4 var(--f,inherit);resize:vertical}.ex-ti:focus{outline:none;border-color:var(--brand,#6d28d9)}
.ex-ta{margin:0;padding:10px 12px;border-radius:12px;border:1px solid var(--line,#d1d5db);font-weight:600}.ex-ta.ok{border-color:#22c55e;background:rgba(34,197,94,.12)}.ex-ta.no{border-color:#ef4444;background:rgba(239,68,68,.1)}.ex-tc-ok{margin:0;color:#15803d;font-weight:600}
.hw-seg{display:inline-flex;gap:0;border:1px solid var(--line,#d1d5db);border-radius:999px;overflow:hidden}.hw-seg label{flex-direction:row!important;align-items:center;gap:4px!important;padding:5px 12px;font-weight:600;cursor:pointer;min-width:0!important;flex:none}.hw-seg input{position:absolute;opacity:0;pointer-events:none}.hw-seg label:has(input:checked){background:var(--brand,#6d28d9);color:#fff}.hw-seg label:has(input:focus-visible){outline:2px solid var(--brand,#6d28d9)}
.hw-home{background:rgba(217,119,6,.09);border-radius:10px;padding:8px 10px;margin:8px 0}.hw-home ol,.hw-cls ol{margin:4px 0;padding-left:20px}.hw-cls{font-size:.9rem;margin:6px 0}.hw-cls summary{cursor:pointer;color:var(--muted,#6b7280)}.hw-note{margin:6px 0;font-size:.92rem}
.hw-ex{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px;padding-top:8px;border-top:1px dashed var(--line,#e5e7eb)}.hw-due{font-weight:700;margin:4px 0}.hw-due.soon{color:var(--ex-r)}.hw-ref{display:inline-block;margin-top:4px;font-size:.9rem}.hw-card.done{opacity:.92}.hw-k{background:#ede9fe;color:#5b21b6}.hw-panel{padding:14px;margin-bottom:12px}
.wk-two{display:grid;grid-template-columns:1fr 1fr;gap:14px}@media(max-width:820px){.wk-two{grid-template-columns:1fr}}.wk-board{margin:14px 0}.wk-board h3{margin:0 0 6px}.wk-nav{gap:12px}
.wk-stars{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin:8px 0}.wk-star{position:relative;border-radius:14px;padding:12px 12px 12px 58px;background:linear-gradient(135deg,rgba(250,204,21,.22),rgba(250,204,21,.06));border:1px solid rgba(202,138,4,.35);display:flex;flex-direction:column;gap:2px}.wk-star.cls{background:linear-gradient(135deg,rgba(59,130,246,.18),rgba(59,130,246,.05));border-color:rgba(37,99,235,.3)}.wk-star small{color:var(--muted,#6b7280)}.wk-star b{font-size:1.08rem}.wk-star span:last-child{font-size:.88rem}.wk-ic{position:absolute;left:12px;top:50%;transform:translateY(-50%);font-size:2rem}
.wk-cols{display:grid;grid-template-columns:3fr 2fr;gap:14px}@media(max-width:640px){.wk-cols{grid-template-columns:1fr}}.wk-cols h4{margin:8px 0 4px}.wk-l{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px}.wk-l li{display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:10px;background:var(--soft,rgba(0,0,0,.03))}.wk-l li.me{outline:2px solid var(--brand,#6d28d9)}.wk-n{width:28px;text-align:center;font-weight:800}.wk-nm{flex:1;min-width:0}.wk-nm small{color:var(--muted,#6b7280)}
.wk-board.pri .wk-star{border-width:2px}.zk-kids .wk-board.pri .wk-l li{font-size:1.08rem;padding:9px 10px}
.ex-live-bn{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(86px + env(safe-area-inset-bottom));z-index:900;background:linear-gradient(135deg,#7c3aed,#db2777);color:#fff!important;text-decoration:none;padding:12px 18px;border-radius:999px;box-shadow:0 10px 30px rgba(124,58,237,.45);display:flex;gap:8px;align-items:center;max-width:92vw;animation:exP 1.6s infinite}.ex-live-bn span{background:rgba(255,255,255,.22);border-radius:999px;padding:3px 10px;font-weight:800;white-space:nowrap}@media(min-width:761px){.ex-live-bn{bottom:24px}}
.lv-wrap{min-height:calc(100vh - 90px);padding:18px 14px 40px;box-sizing:border-box}.lv-lobby{max-width:900px;margin:0 auto;text-align:center}.lv-lobby h1{font-size:clamp(1.6rem,4vw,2.6rem)}.lv-join{font-size:1.25rem}
.lv-ppl{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:18px 0}.lv-ppl span{background:var(--card,#fff);border:1px solid var(--line,#e5e7eb);border-radius:999px;padding:8px 14px;font-weight:700;animation:lvIn .35s}@keyframes lvIn{from{transform:scale(.6);opacity:0}}
.lv-big{font-size:1.2rem;padding:14px 28px}.lv-q .ex-acts{justify-content:center}.lv-q{max-width:1100px;margin:0 auto}.lv-top{display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:1.1rem}.lv-tm{font-size:2.4rem;font-weight:900;background:#7c3aed;color:#fff;border-radius:50%;width:76px;height:76px;display:flex;align-items:center;justify-content:center}
.lv-qt{font-size:clamp(1.3rem,3.2vw,2.3rem);text-align:center;margin:18px 0;line-height:1.3}.lv-img{display:block;max-height:34vh;max-width:100%;margin:0 auto 14px;border-radius:12px}
.lv-opts{display:grid;grid-template-columns:1fr 1fr;gap:12px}.lv-o{background:var(--c);color:#fff;border-radius:14px;padding:22px 18px;font-size:clamp(1.05rem,2.2vw,1.6rem);font-weight:800;display:flex;gap:14px;align-items:center;min-height:84px}.lv-o span{font-size:1.6em}
.lv-bars{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;align-items:end;height:240px;margin:10px 0 18px}.lv-bar{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;gap:4px}.lv-bar i{display:block;width:70%;background:var(--c);border-radius:8px 8px 0 0;min-height:6px}.lv-bar.no{opacity:.4}.lv-bar b{font-size:1.3rem}.lv-bar span{font-weight:700;text-align:center;font-size:.95rem}
.lv-top5{list-style:none;padding:0;margin:0 auto;max-width:560px;display:flex;flex-direction:column;gap:6px}.lv-top5 li{display:flex;gap:10px;align-items:center;background:var(--card,#fff);border:1px solid var(--line,#e5e7eb);border-radius:12px;padding:10px 14px;font-size:1.1rem}.lv-top5 b{flex:1}.lv-top5 em{font-style:normal;font-weight:900}
.lv-phone{display:flex;align-items:center;justify-content:center}.lv-me{text-align:center;max-width:460px;font-size:1.1rem}.lv-me h2{font-size:1.8rem}.lv-me.ok h2{color:#16a34a}.lv-me.no h2{color:#dc2626}.lv-plus{font-size:2rem;font-weight:900}
.lv-play{width:100%;max-width:560px}.lv-pq{text-align:center;font-weight:800}.lv-ptxt{text-align:center;font-size:1.1rem;margin:4px 0 12px}.lv-pad{display:grid;grid-template-columns:1fr 1fr;gap:10px}.lv-pb{background:var(--c);color:#fff;border:0;border-radius:16px;min-height:120px;font:inherit;font-weight:800;font-size:1.05rem;padding:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;cursor:pointer}.lv-pb span{font-size:2rem}.lv-pb:active{transform:scale(.97)}
.lv-dots{display:flex;gap:8px;justify-content:center}.lv-dots i{width:12px;height:12px;border-radius:50%;background:#7c3aed;animation:exP 1s infinite}.lv-dots i:nth-child(2){animation-delay:.2s}.lv-dots i:nth-child(3){animation-delay:.4s}
@media(max-width:640px){.lv-opts{grid-template-columns:1fr}.lv-bars{height:170px}}@media (prefers-reduced-motion:reduce){.ex-live-bn,.lv-dots i,.lv-ppl span{animation:none}}`;
    document.head.appendChild(s);
  }

  /* ---------- Kirish nuqtasi ---------- */
  function render(app, route) {
    css();
    const a = A(); if (!a || !a.enabled || !a.user) { app.innerHTML = `<div class="wrap"><p class="ex-warn">${ui("Testlar bo'limi uchun tizimga kiring.")}</p></div>`; return; }
    const current = redraw.get(app.firstElementChild);
    if (current && current.route === route) return current.draw();
    if (route.startsWith('live/')) { const id = route.slice(5); const bn = document.getElementById('exLive'); if (bn) bn.remove(); return a.isStaff() ? liveHost(app, id) : livePlay(app, id); }
    stopLive();
    if (route.startsWith('exam/')) { if (a.isStaff()) { location.hash = '#exams'; return; } return runPage(app, route.slice(5)); }
    const m = route.match(/^exams\/a\/(.+)$/);
    if (a.isStaff()) { if (m) return monitor(app, m[1]); stopMon(); return teacherPage(app, drafts.get(app.querySelector("#exBody"))); }
    return studentPage(app);
  }
  function refreshLabels() {
    const a = A(), link = document.getElementById('navExams');
    if (!a || !a.user || !link) return;
    link.textContent = a.isStaff() ? ui("📝 Test yuborish") : ui("📝 Mening testlarim");
    link.title = link.textContent.replace(/^\S+\s/, '');
    if (!a.isStaff() && document.getElementById('exBell')) bell();
  }
  function boot() {
    const a = A(); if (!a || !a.enabled) return;
    (a.ready ? a.ready() : Promise.resolve()).then(() => {
      if (!a.user) return; css();
      const nav = document.getElementById('nav');
      if (nav && !document.getElementById('navExams')) { const l = document.createElement('a'); l.id = 'navExams'; l.href = '#exams'; l.dataset.nav = 'exams'; nav.appendChild(l); refreshLabels(); }
      if (a.isStaff()) { if (!bgT) { bgT = setInterval(bgGrade, 60000); setTimeout(bgGrade, 5000); } }
      else { startWatch(); setTimeout(bell, 500); }
      window.addEventListener('hashchange', () => { if (!location.hash.startsWith('#live/')) stopLive(); if (!a.isStaff()) bell(); });
    }).catch(() => { });
  }
  // «Bugungi dars» kartasi uchun: bajarilmagan test/uy vazifalari va haftalik reytingdagi o'rin (o'quvchi)
  function today() {
    const a = A(); if (!a || !a.user || a.isStaff()) return null;
    const todo = S2.assigns.filter((as) => ['new', 'work'].includes(stateOf(as))).sort((x, y) => (x.end || 0) - (y.end || 0)).map((as) => ({ id: as.id, title: as.title || '', end: as.end || 0, hw: isHw(as) }));
    const st = stageOf(a.user.cls), ws = weekStart(), uid = a.user.uid;
    const ws0 = S2.wk.filter((x) => x.wk && x.wk.ws === ws && (!st || x.wk.st === st)).sort((x, y) => (y.wk.upd || 0) - (x.wk.upd || 0));
    let rank = null; const w = ws0.find((x) => (x.wk.top || []).some((t) => t.u === uid)) || ws0[0];
    if (w) { const top = w.wk.top || [], i = top.findIndex((t) => t.u === uid); rank = { i: i >= 0 ? i + 1 : 0, c: i >= 0 ? top[i].c : 0, n: top.length, st: w.wk.st }; }
    return { todo, rank, ready: S2.stops.length > 0 };
  }
  // Sinflar bellashuvi tasmasi uchun joy (class-cup.js sahifadan keyin yuklanadi va o'zi to'ldiradi)
  const cupSlot = () => { setTimeout(() => { if (window.ZKCup) ZKCup.fill(); }, 0); return '<div data-zk-cup></div>'; };
  window.ZKExam = { kit: { A, B, S2, esc, l3, lang, srvNow, stageOf, fmtD, MEDAL, certSheets, refresh: () => { bell(); rerender(); } }, cupSlot, render, boot, today, refreshLabels, _grade: gradeAttempt, _rng: rng, _fx: fx, _rows: rowsToQs, _csv: parseCsv, _toQ: toQ, _paras: parseTestParas, _pdf: readPdf };
  boot();
})();
