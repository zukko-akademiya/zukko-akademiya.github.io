(function () {
  const I18N = {
    school: { uz: 'Zukko Xalqaro Maktabi', en: 'Zukko International School', ru: "Международная школа Zukko" },
    nav_home: { uz: 'Bosh sahifa', en: 'Home', ru: "Главная" }, nav_g6: { uz: '6-sinf', en: 'Grade 6', ru: "6 класс" }, nav_g7: { uz: '7-sinf', en: 'Grade 7', ru: "7 класс" }, nav_g8: { uz: '8-sinf', en: 'Grade 8', ru: "8 класс" }, nav_grades: { uz: 'Sinflar', en: 'Grades', ru: "Классы" }, ng6: { uz: 'Boshlang‘ich bosqich', en: 'Foundation', ru: "Начальный уровень" }, ng7: { uz: 'Keyingi bosqich', en: 'Intermediate', ru: "Следующий уровень" }, ng8: { uz: 'Chuqurlashtirish', en: 'Advanced', ru: "Углублённый уровень" },
    nav_lab: { uz: '3D laboratoriya', en: '3D Lab', ru: "3D-лаборатория" }, nav_pt: { uz: 'Davriy jadval', en: 'Periodic table', ru: "Таблица Менделеева" }, nav_me: { uz: 'Yutuqlarim', en: 'My progress', ru: "Мои успехи" }, b_home: { uz: 'Bosh', en: 'Home', ru: "Главная" }, b_tests: { uz: 'Testlar', en: 'Tests', ru: "Тесты" }, tool_h: { uz: 'Interaktiv vosita', en: 'Interactive tool', ru: "Интерактивный инструмент" }, pt_desc: { uz: "Elementlarni bosib o‘rganing: tartib raqami, massa, elektron qavatlar, oilalar va o‘yin rejimi.", en: 'Explore elements by clicking: atomic number, mass, shells, families and a game mode.', ru: "Изучайте элементы нажатием: порядковый номер, масса, электронные слои, семейства и режим игры." }, nav_book: { uz: 'Darslik', en: 'Textbook', ru: "Учебник" },
    search: { uz: 'Qidirish', en: 'Search', ru: "Поиск" },
    foot: { uz: 'Maktab darsliklari asosidagi interaktiv o‘quv sayti', en: 'Interactive learning site based on the school textbooks', ru: "Интерактивный учебный сайт по школьным учебникам" },
    foot2: { uz: 'Bilim — kuch! Tadqiqot — kelajak!', en: 'Knowledge is power! Research is the future!', ru: "Знание — сила! Исследование — будущее!" },
    hero_pill: { uz: '🧪 6–8-sinf kimyo • 2 tilda', en: '🧪 Grade 6–8 chemistry • 2 languages', ru: "🧪 Химия, 6–8 классы" },
    hero_h: { uz: 'Kimyoni <span>ko\'rib, tajriba qilib</span> o\'rganamiz!', en: 'Learn chemistry by <span>seeing and experimenting!</span>', ru: "Изучаем химию, <span>наблюдая и экспериментируя!</span>" },
    hero_p: { uz: "Zukko Xalqaro Maktabi darsliklaridagi barcha mavzular, darslik sahifalari, testlar va har bir tajribaning 3D animatsiyasi — o‘zbek va ingliz tillarida.", en: 'Every topic from the Zukko International School textbooks, the original pages, quizzes and a 3D animation of every experiment — in Uzbek and English.', ru: "Все темы учебников Международной школы Zukko, страницы учебника, тесты и 3D-анимация каждого опыта — на узбекском и английском языках." },
    start6: { uz: '6-sinfdan boshlash', en: 'Start Grade 6', ru: "Начать с 6 класса" }, start7: { uz: '7-sinf', en: 'Grade 7', ru: "7 класс" }, open_lab: { uz: '3D laboratoriya', en: '3D Lab', ru: "3D-лаборатория" },
    st_lessons: { uz: 'ta dars', en: 'lessons', ru: "уроков" }, st_exps: { uz: 'ta 3D tajriba', en: '3D experiments', ru: "3D-опытов" }, st_pages: { uz: 'ta darslik sahifasi', en: 'textbook pages', ru: "страниц учебника" },
    books_h: { uz: 'Darsliklar', en: 'Textbooks', ru: "Учебники" }, books_p: { uz: 'Sinfni tanlang va mavzular bo\'yicha o\'rganing', en: 'Choose a grade and study topic by topic', ru: "Выберите класс и учитесь по темам" },
    g6_t: { uz: '6-sinf Kimyo', en: 'Grade 6 Chemistry', ru: "Химия, 6 класс" }, g7_t: { uz: '7-sinf Kimyo', en: 'Grade 7 Chemistry', ru: "Химия, 7 класс" }, g8_t: { uz: '8-sinf Kimyo', en: 'Grade 8 Chemistry', ru: "Химия, 8 класс" }, start8: { uz: '8-sinf', en: 'Grade 8', ru: "8 класс" },
    g8_d: { uz: "Noorganik birikmalar sinflari, davriy qonun va atom tuzilishi, kimyoviy bog‘lanish, oksidlanish-qaytarilish, nometallar va galogenlar, Avogadro qonuni, oltingugurt, azot va fosfor.", en: 'Classes of inorganic compounds, the periodic law and atomic structure, chemical bonding, redox reactions, nonmetals and halogens, Avogadro’s law, sulfur, nitrogen and phosphorus.', ru: "Классы неорганических соединений, периодический закон и строение атома, химическая связь, окислительно-восстановительные реакции, неметаллы и галогены, закон Авогадро, сера, азот и фосфор." },
    g6_d: { uz: "Modda va uning xossalari, atom, aralashmalar, reaksiyalar, suv, havo, oziq-ovqat, dorilar va ekologiya kimyosi.", en: 'Substances and properties, atoms, mixtures, reactions, water, air, food, medicines and ecology.', ru: "Вещество и его свойства, атом, смеси, реакции, вода, воздух, пища, лекарства и химия экологии." },
    g7_d: { uz: "Atom tuzilishi, element va izotoplar, valentlik, formula va tenglamalar, mol, davriy jadval, kislorod, vodorod, kislotalar va suv.", en: 'Atomic structure, elements and isotopes, valency, formulas and equations, the mole, the periodic table, oxygen, hydrogen, acids and water.', ru: "Строение атома, элементы и изотопы, валентность, формулы и уравнения, моль, периодическая таблица, кислород, водород, кислоты и вода." },
    orig_uz: { uz: 'Asl darslik: o\'zbekcha', en: 'Original: Uzbek', ru: "Оригинал учебника: на узбекском" }, orig_en: { uz: 'Asl darslik: inglizcha', en: 'Original: English', ru: "Оригинал учебника: на английском" },
    feat_h: { uz: 'Saytda nimalar bor?', en: "What’s inside?", ru: "Что есть на сайте?" },
    f1: { uz: 'Dars mazmuni', en: 'Lesson content', ru: "Содержание урока" }, f1d: { uz: 'Asosiy tushunchalar, atamalar va qiziqarli faktlar ikki tilda.', en: 'Key ideas, terms and fun facts in two languages.', ru: "Основные понятия, термины и интересные факты." },
    f2: { uz: '3D tajribalar', en: '3D experiments', ru: "3D-опыты" }, f2d: { uz: 'Har bir tajriba bosqichma-bosqich 3D animatsiyada, mikro-ko\'rinish bilan.', en: 'Every experiment as a step-by-step 3D animation with a micro view.', ru: "Каждый опыт — пошаговая 3D-анимация с микро-видом." },
    f3: { uz: 'Darslik sahifalari', en: 'Textbook pages', ru: "Страницы учебника" }, f3d: { uz: 'Har bir darsning asl sahifalari — rasmlar va topshiriqlar bilan.', en: 'The original pages of every lesson — with pictures and tasks.', ru: "Оригинальные страницы каждого урока — с рисунками и заданиями." },
    f4: { uz: 'Testlar', en: 'Quizzes', ru: "Тесты" }, f4d: { uz: "Har bir mavzudan 10+ test (oson, o‘rtacha, qiyin), tasodifiy to‘plamlar va natija tahlili.", en: '10+ questions per topic (easy, medium, hard), random sets and result analysis.', ru: "10+ вопросов по каждой теме (лёгкие, средние, сложные), случайные наборы и разбор результатов." },
    lab_h: { uz: '3D laboratoriya', en: '3D Laboratory', ru: "3D-лаборатория" }, lab_p: { uz: 'Darsliklardagi tajribalarni xavfsiz, istalgancha takrorlang. Sahnani aylantiring, yaqinlashtiring, bosqichlarni o\'tkazing.', en: 'Repeat the textbook experiments safely, as often as you like. Rotate, zoom and step through each stage.', ru: "Повторяйте опыты из учебников безопасно и сколько угодно. Вращайте сцену, приближайте, переходите по этапам." },
    all: { uz: 'Barchasi', en: 'All', ru: "Все" }, with3d: { uz: '3D tajribali', en: 'With 3D', ru: "С 3D-опытом" },
    lessons_of: { uz: 'darslar', en: 'lessons', ru: "уроки" }, lesson: { uz: 'Dars', en: 'Lesson', ru: "Урок" },
    t_content: { uz: 'Dars mazmuni', en: 'Lesson', ru: "Содержание урока" }, t_pages: { uz: 'Darslik sahifalari', en: 'Textbook pages', ru: "Страницы учебника" }, t_lab: { uz: '3D tajriba', en: '3D experiment', ru: "3D-опыт" }, t_quiz: { uz: 'Test', en: 'Quiz', ru: "Тест" }, ts_content: { uz: 'Mazmun', en: 'Lesson', ru: "Урок" }, ts_pages: { uz: 'Sahifalar', en: 'Pages', ru: "Страницы" }, ts_lab: { uz: '3D tajriba', en: '3D lab', ru: "3D-опыт" }, ts_quiz: { uz: 'Test', en: 'Quiz', ru: "Тест" }, swipe_hint: { uz: '👆 Barmoq bilan suring', en: '👆 Swipe to scroll', ru: "👆 Листайте пальцем" },
    keyq: { uz: 'Asosiy savol', en: 'Key question', ru: "Главный вопрос" }, main_ideas: { uz: 'Asosiy fikrlar', en: 'Main ideas', ru: "Основные мысли" }, terms: { uz: 'Atamalar', en: 'Key terms', ru: "Термины" }, fact: { uz: 'Bilib oling!', en: 'Did you know?', ru: "Знаете ли вы?" },
    exps_here: { uz: 'Bu darsdagi tajribalar', en: 'Experiments in this lesson', ru: "Опыты этого урока" }, watch: { uz: '▶ 3D da ko\'rish', en: '▶ Watch in 3D', ru: "▶ Смотреть в 3D" },
    pages_note_uz: { uz: 'Darslikning asl sahifalari (o\'zbek tilida). Kattalashtirish uchun bosing.', en: 'Original textbook pages (in Uzbek). Click to enlarge.', ru: "Оригинальные страницы учебника (на узбекском). Нажмите, чтобы увеличить." },
    pages_note_en: { uz: 'Darslikning asl sahifalari (ingliz tilida). Kattalashtirish uchun bosing.', en: 'Original textbook pages (in English). Click to enlarge.', ru: "Оригинальные страницы учебника (на английском). Нажмите, чтобы увеличить." },
    quiz_h: { uz: 'Ha yoki yo\'q?', en: 'True or false?', ru: "Да или нет?" }, yes: { uz: 'Ha', en: 'True', ru: "Да" }, no: { uz: 'Yo\'q', en: 'False', ru: "Нет" },
    right: { uz: '✓ To\'g\'ri!', en: '✓ Correct!', ru: "✓ Верно!" }, wrong: { uz: '✗ Noto\'g\'ri. To\'g\'ri javob: ', en: '✗ Not quite. Correct answer: ', ru: "✗ Неверно. Правильный ответ: " },
    score: { uz: 'Natija', en: 'Score', ru: "Результат" }, retry: { uz: 'Qayta', en: 'Retry', ru: "Ещё раз" },
    prev: { uz: '← Oldingi dars', en: '← Previous', ru: "← Предыдущий урок" }, next: { uz: 'Keyingi dars →', en: 'Next →', ru: "Следующий урок →" }, all_lessons: { uz: 'Barcha darslar', en: 'All lessons', ru: "Все уроки" },
    no_lab: { uz: "Bu darsda alohida laboratoriya tajribasi yo‘q. Boshqa 3D tajribalarni ko‘ring:", en: 'This lesson has no separate lab experiment. Explore other 3D experiments:', ru: "В этом уроке нет отдельного лабораторного опыта. Посмотрите другие 3D-опыты:" },
    safety: { uz: "Xavfsizlik: tajribalar faqat o‘qituvchi nazoratida, himoya ko‘zoynagi va xalatda o‘tkaziladi.", en: 'Safety: carry out experiments only under teacher supervision, wearing goggles and a lab coat.', ru: "Безопасность: опыты проводятся только под контролем учителя, в защитных очках и халате." },
    related: { uz: 'Bog\'liq darslar', en: 'Related lessons', ru: "Связанные уроки" }, open: { uz: 'Ochish', en: 'Open', ru: "Открыть" },
    book_h: { uz: 'Darslikni varaqlash', en: 'Flip through the textbook', ru: "Листать учебник" }, page: { uz: 'bet', en: 'page', ru: "стр." },
    nores: { uz: 'Hech narsa topilmadi', en: 'Nothing found', ru: "Ничего не найдено" }, no_lesson_n: { uz: '{n}-dars topilmadi (6-sinfda 35, 7-sinfda 72, 8-sinfda 68 ta dars bor)', en: 'Lesson {n} not found (grade 6 has 35, grade 7 has 72, grade 8 has 68 lessons)', ru: "Урок {n} не найден (в 6 классе 35, в 7 классе 72, в 8 классе 68 уроков)" }, of_word: { uz: 'dan', en: 'of', ru: "из" }, kb_hint: { uz: 'Klaviaturada ← → tugmalari bilan ham o\'tish mumkin', en: 'You can also use the ← → keys', ru: "Можно переключать и клавишами ← →" }, grade: { uz: 'sinf', en: 'grade', ru: "класс" },
    exp_word: { uz: 'tajriba', en: 'experiment', ru: "опыт" }, back_lab: { uz: '← Barcha tajribalar', en: '← All experiments', ru: "← Все опыты" },
    hero_badge: { uz: '3D • aylantiring', en: '3D • drag to rotate', ru: "3D • вращайте" },
    nav_tests: { uz: 'Testlar', en: 'Tests', ru: "Тесты" }, nav_subj: { uz: 'Fanlar', en: 'Subjects', ru: "Предметы" }, b_pick: { uz: 'Fanni almashtirish', en: 'Change subject', ru: 'Сменить предмет' },
    t_h: { uz: 'Testlar markazi', en: 'Test centre', ru: "Центр тестов" }, t_p: { uz: "Har bir mavzu bo‘yicha kamida 10 ta savol: 3 ta oson, 4 ta o‘rtacha, 3 ta qiyin. Har safar yangi tasodifiy to‘plam tuziladi.", en: 'At least 10 questions per topic: 3 easy, 4 medium, 3 hard. A new random set is built every time.', ru: "По каждой теме не меньше 10 вопросов: 3 лёгких, 4 средних, 3 сложных. Каждый раз составляется новый случайный набор." },
    t_grade: { uz: 'Sinf', en: 'Grade', ru: "Класс" }, t_both: { uz: 'Hammasi', en: 'All', ru: "Все" }, t_topics: { uz: 'Mavzular', en: 'Topics', ru: "Темы" }, t_all: { uz: 'Hammasini belgilash', en: 'Select all', ru: "Отметить все" }, t_none: { uz: 'Tozalash', en: 'Clear', ru: "Очистить" },
    t_count: { uz: 'Savollar soni', en: 'Number of questions', ru: "Количество вопросов" }, t_diff: { uz: 'Qiyinlik', en: 'Difficulty', ru: "Сложность" }, t_mix: { uz: 'Aralash (3:4:3)', en: 'Mixed (3:4:3)', ru: "Смешанно (3:4:3)" },
    easy: { uz: 'Oson', en: 'Easy', ru: "Лёгкий" }, medium: { uz: "O‘rtacha", en: 'Medium', ru: "Средний" }, hard: { uz: 'Qiyin', en: 'Hard', ru: "Сложный" },
    t_mode: { uz: 'Rejim', en: 'Mode', ru: "Режим" }, t_practice: { uz: 'Mashq — javob darhol ko\'rinadi', en: 'Practice — instant feedback', ru: "Тренировка — ответ виден сразу" }, t_exam: { uz: 'Imtihon — natija oxirida, vaqt bilan', en: 'Exam — results at the end, timed', ru: "Экзамен — результат в конце, на время" },
    t_start: { uz: 'Testni boshlash', en: 'Start test', ru: "Начать тест" }, t_quick: { uz: '⚡ Tasodifiy 20 ta savol', en: '⚡ Random 20 questions', ru: "⚡ Случайные 20 вопросов" }, t_bank: { uz: 'Savollar bazasi', en: 'Question bank', ru: "База вопросов" },
    t_selected: { uz: 'ta mavzu tanlandi', en: 'topics selected', ru: "тем выбрано" }, t_pick: { uz: 'Kamida bitta mavzu tanlang', en: 'Select at least one topic', ru: "Выберите хотя бы одну тему" },
    q_word: { uz: 'Savol', en: 'Question', ru: "Вопрос" }, prev_q: { uz: '← Oldingi', en: '← Previous', ru: "← Назад" }, next_q: { uz: 'Keyingi →', en: 'Next →', ru: "Далее →" }, finish: { uz: 'Yakunlash', en: 'Finish', ru: "Завершить" },
    check: { uz: 'Tekshirish', en: 'Check', ru: "Проверить" }, res_h: { uz: 'Natija', en: 'Result', ru: "Результат" }, res_grade: { uz: 'Baho', en: 'Grade', ru: "Оценка" }, by_diff: { uz: 'Qiyinlik bo\'yicha', en: 'By difficulty', ru: "По сложности" }, by_topic: { uz: 'Mavzular bo\'yicha', en: 'By topic', ru: "По темам" },
    review: { uz: 'Javoblar tahlili', en: 'Answer review', ru: "Разбор ответов" }, your: { uz: 'Sizning javobingiz', en: 'Your answer', ru: "Ваш ответ" }, correct_a: { uz: "To‘g‘ri javob", en: 'Correct answer', ru: "Правильный ответ" }, noans: { uz: 'Javob berilmagan', en: 'Not answered', ru: "Нет ответа" },
    retry_wrong: { uz: 'Xatolar ustida ishlash', en: 'Practise mistakes', ru: "Работа над ошибками" }, new_test: { uz: 'Yangi test', en: 'New test', ru: "Новый тест" }, back_setup: { uz: '← Sozlamalar', en: '← Settings', ru: "← Настройки" }, history: { uz: 'Oxirgi natijalar', en: 'Recent results', ru: "Последние результаты" },
    time_left: { uz: 'Qolgan vaqt', en: 'Time left', ru: "Осталось времени" }, study: { uz: 'Mavzuni takrorlash', en: 'Review topic', ru: "Повторить тему" }, new_set: { uz: '🔀 Yangi to\'plam', en: '🔀 New set', ru: "🔀 Новый набор" },
    lesson_bank: { uz: "Bu mavzu bo‘yicha savollar bazasi", en: 'Question bank for this topic', ru: "База вопросов по этой теме" }, calc_gen: { uz: 'hisoblash masalalari har safar yangidan tuziladi', en: 'calculation problems are generated fresh each time', ru: "расчётные задачи каждый раз составляются заново" },
    tf_hint: { uz: "Ha yoki yo‘q?", en: 'True or false?', ru: "Да или нет?" }, finished_q: { uz: 'Hamma savollarga javob berildi. Natijani ko\'rish uchun «Yakunlash» tugmasini bosing.', en: 'All questions answered. Press "Finish" to see your result.', ru: "На все вопросы есть ответы. Нажмите «Завершить», чтобы увидеть результат." },
    pages_tr: { uz: "Sahifalar matni (o‘zbekcha tarjima)", en: 'Page text (English translation)', ru: "Текст страниц (перевод на узбекский)" }, show_orig: { uz: '📷 Asl sahifalarni ko\'rish', en: '📷 Show original pages', ru: "📷 Показать оригинальные страницы" }, show_tr: { uz: '📝 Tarjima matnini ko\'rish', en: '📝 Show translated text', ru: "📝 Показать текст перевода" },
    pg_in_uz: { uz: "Darslik sahifalari — o‘zbek tilida. Kattalashtirish uchun bosing.", en: 'Textbook pages — Uzbek edition. Click to enlarge.', ru: "Страницы учебника — узбекское издание. Нажмите, чтобы увеличить." }, pg_in_en: { uz: 'Darslik sahifalari — ingliz tilida. Kattalashtirish uchun bosing.', en: 'Textbook pages — English edition. Click to enlarge.', ru: "Страницы учебника — английское издание. Нажмите, чтобы увеличить." }, see_en: { uz: '🇬🇧 Inglizcha nusxasi', en: '🇬🇧 English edition', ru: "🇬🇧 Английское издание" }, see_uz: { uz: "🇺🇿 O‘zbekcha nusxasi", en: '🇺🇿 Uzbek edition', ru: "🇺🇿 Узбекское издание" }, both_ed: { uz: "📚 O‘zbekcha va inglizcha nashr", en: '📚 Uzbek and English editions', ru: "📚 Узбекское и английское издания" },
    tr_note_uz: { uz: "Darslikning asl sahifalari inglizcha. Quyida ushbu ikki sahifaning to‘liq o‘zbekcha tarjimasi berilgan.", en: '', ru: "Оригинальные страницы учебника на английском. Ниже — полный перевод этих двух страниц на узбекский." }, tr_note_en: { uz: '', en: 'The original pages are in Uzbek. Below is a full English translation of these two pages.', ru: "" }, page_n: { uz: 'sahifa', en: 'page', ru: "стр." }
  };
  const B = window.BOOKS;
  let showOrig = false, bookFlip = false;
  let lang = 'uz'; try { lang = localStorage.getItem('zk_lang') || 'uz'; } catch (e) { }
  const t = (k) => (I18N[k] ? (I18N[k][lang] ?? I18N[k].uz) : k);
  // Uch tilli matn (o'zbek, rus, ingliz): L3('…', '…', '…')
  const L3 = (uz, ru, en) => (lang === 'ru' ? ru : lang === 'en' ? en : uz);
  const tr = (o) => (o == null ? '' : typeof o === 'string' ? o : (o[lang] || o.uz || ''));
  const app = document.getElementById('app');
  let labHandle = null, modalHandle = null;
  const GC = { g6: '#2563c9', g7: '#217a51', g8: '#00555a' }; // sinf ranglari — brend palitrasi
  const GN = { g6: 6, g7: 7, g8: 8 }; const GRADES = ['g6', 'g7', 'g8'];
  // Kimyo: o'quvchiga faqat o'z sinfi (admin bergan daraja ham hisobga olinadi). Xodim/mehmon — hammasi
  const chemMine = () => { const g = myGrade('chem'); return g >= 6 && g <= 8 ? 'g' + g : null; };
  const visG = () => { const m = chemMine(); return m ? [m] : GRADES; };
  // Darslik bo'limlari ranglari — oldingi versiyadagidek (foydalanuvchi talabi, 2026-11-13).
  // Dars sahifasida ham shu bo'lim rangi ishlatiladi (--uc).
  const UC = ['#ff7a1a', '#8b5cf6', '#22c55e', '#ec4899', '#0ea5e9', '#f59e0b', '#14b8a6', '#ef4444', '#6366f1', '#84cc16'];
  // Bo'lim rangi ustidagi matn rangi: oq yetarli o'qilmasa (WCAG, katta matn 3:1) — to'q rang.
  const onCol = (hex) => { const v = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4))); const L = 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; return 1.05 / (L + 0.05) >= 3 ? '#ffffff' : '#0f2a2c'; };
  // Kichik matn uchun (4.5:1): bo'lim rangi o'zi yetmasa — biroz to'qroq fon + oq matn.
  const ucStrong = (hex) => {
    const lum = (h) => { const v = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4))); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
    const L = lum(hex); if (1.05 / (L + 0.05) >= 4.5) return [hex, '#ffffff']; if ((L + 0.05) / 0.0717 >= 4.5) return [hex, '#0f2a2c'];
    let c = hex; for (let k = 0; k < 12 && 1.05 / (lum(c) + 0.05) < 4.6; k++) c = '#' + [1, 3, 5].map((i) => Math.round(parseInt(c.slice(i, i + 2), 16) * 0.92).toString(16).padStart(2, '0')).join('');
    return [c, '#ffffff'];
  };
  const unitIdx = (g, n) => Math.max(0, (B[g].units || []).filter((u) => u.from <= n).length - 1);
  const XPok = () => !!window.XP;
  const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

  function pagesOf(g, n) { return g === 'g6' ? [2 * n + 1, 2 * n + 2] : [2 * n + 2, 2 * n + 3]; }
  const PMAX = { g6: 75, g7: 150, g8: 142 };
  const PH = { g6: 1273, g6en: 1273, g7: 1271, g7uz: 1273, g8: 1273, g8en: 1273 };
  // Har bir darslik sahifasi alohida fayl (oldin bitta faylda 4 sahifa edi — 2 sahifa uchun ~780 KB yuklanardi)
  const ptag = (set, i, extra = '') => `<img ${extra} src="pages/p/${set}/${String(i).padStart(3, '0')}.webp" data-h="${PH[set]}" decoding="async" style="aspect-ratio:900/${PH[set]};object-fit:cover">`;
  const img = (g, i) => ptag(g, i);
  const ALT = { g6: 'g6en', g7: 'g7uz', g8: 'g8en' }, ORIG = { g6: 'uz', g7: 'en', g8: 'uz' };
  const altHas = (g, i) => (g === 'g6' ? i !== 2 && i >= 0 && i < 75 : i >= 0 && i < PMAX[g]);
  const pageLang = (g, i, flip) => { const bl = lang === 'en' ? 'en' : 'uz', want = flip ? (bl === 'uz' ? 'en' : 'uz') : bl; return want !== ORIG[g] && altHas(g, i) ? want : ORIG[g]; };
  const pimg = (g, i, flip, extra) => ptag(pageLang(g, i, flip) === ORIG[g] ? g : ALT[g], i, extra);
  const TOOLS = [{ id: 'ptable', href: '#ptable', icon: '🧩', t: 'nav_pt', d: 'pt_desc', lessons: [['g7', 17], ['g7', 18], ['g7', 26], ['g7', 27], ['g7', 35], ['g7', 36], ['g7', 37], ['g7', 38], ['g8', 4], ['g8', 5], ['g8', 6], ['g8', 7], ['g8', 13], ['g8', 26], ['g8', 43], ['g8', 55], ['g7', 13], ['g7', 14], ['g6', 5]] }];
  function toolsOf(g, n) { return TOOLS.filter((x) => x.lessons.some((l) => l[0] === g && l[1] === n)); }
  const toolCard = (x) => `<a class="toolcard" href="${x.href}"><div class="ic">${x.icon}</div><div><small>${t('tool_h')}</small><h4>${t(x.t)}</h4><p>${t(x.d)}</p></div><span class="go">→</span></a>`;
  function expsOf(g, n) { const gr = GN[g]; return Lab.list.filter((e) => (e.lessons || []).some((l) => l[0] === gr && l[1] === n)); }
  function lessonsOfExp(e) { return (e.lessons || []).map(([gr, n]) => ({ g: 'g' + gr, n, L: B['g' + gr].lessons[n - 1] })).filter((x) => x.L); }

  function setLang(l) {
    lang = l; showOrig = false; bookFlip = false; Lab.lang = l; try { localStorage.setItem('zk_lang', l); } catch (e) { }
    document.documentElement.lang = l;
    document.querySelectorAll('.lang button[data-lang]').forEach((b) => b.classList.toggle('on', b.dataset.lang === l));
    { const lc = document.getElementById('langCur'); if (lc) lc.textContent = l.toUpperCase(); }
    // Test muharriri va boshqa jadvallarda data-i qator raqami ham bo'lishi mumkin.
    document.querySelectorAll('[data-i]').forEach((el) => {
      if (Object.prototype.hasOwnProperty.call(I18N, el.dataset.i)) el.innerHTML = t(el.dataset.i);
    });
    buildSubjMenu();
    document.getElementById('q').placeholder = t('search');
    // ekran o'quvchilar uchun nomlar (til bilan birga almashadi)
    const uz = l === 'uz', setA = (id, v) => { const e = document.getElementById(id); if (e) e.setAttribute('aria-label', v); };
    setA('zoom', L3('Darslik sahifasi', 'Страница учебника', 'Textbook page')); setA('sres', L3('Qidiruv natijalari', 'Результаты поиска', 'Search results'));
    setA('q', L3('Mavzu yoki dars raqamini qidirish', 'Поиск по темам или номеру урока', 'Search topics or lesson number'));
    setA('burger', L3('Menyu', 'Меню', 'Menu')); setA('bnav', L3('Pastki menyu', 'Нижнее меню', 'Bottom navigation')); setA('nav', L3('Asosiy menyu', 'Главное меню', 'Main menu'));
    document.querySelectorAll('.lang button[data-lang]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.lang === l)); b.setAttribute('lang', b.dataset.lang); });
    const sk = document.getElementById('zkSkip'); if (sk) sk.textContent = L3('Asosiy qismga o‘tish', 'Перейти к основному содержимому', 'Skip to main content');
    if (window.ZKAuth && ZKAuth.user) ZKAuth.chip();
    window.ZKExam?.refreshLabels?.();
    route('language');
  }
  function destroyLab() { if (labHandle) { labHandle.destroy(); labHandle = null; } }

  /* ---------- views ---------- */
  // Bosh sahifa: "Davom ettirish" kartasi — saytga faqat login bilan kiriladi, demak har bir kiruvchi o'quvchi.
  function heroCont() {
    if (!XPok() || !XP.s) return '';
    const cm = chemMine(); // o'quvchi — faqat o'z sinfi darsi
    let g = cm || 'g6', n = 1, started = false;
    if (/^g[678]-[1-9]\d*$/.test(XP.s.last || '')) { const p = XP.s.last.split('-'); if (!cm || p[0] === cm) { g = p[0]; n = +p[1]; started = true; } }
    const L = B[g] && B[g].lessons[n - 1]; if (!L) return '';
    const col = UC[unitIdx(g, n) % UC.length], u = (B[g].units || [])[unitIdx(g, n)];
    const uz = lang === 'uz', arrow = '<svg class="zi zk-hc-arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    const gp = XP.grade(g, B[g].lessons.length).p, C = 2 * Math.PI * 30;
    return `<a class="zk-hero-cont" href="#${g}-${n}" style="--uc:${col};--uc-on:${onCol(col)}">
      <span class="zk-hc-ring" title="${GN[g]}-${L3('sinf', 'класс', 'grade')}: ${gp}%"><svg viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="30" class="tr"/><circle cx="36" cy="36" r="30" class="fg" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C * (1 - gp / 100)).toFixed(1)}" style="stroke:${col}"/></svg><span class="lnum" style="background:${col};color:${onCol(col)}">${n}</span></span>
      <span class="zk-hc-t"><small class="zk-hand">${started ? (L3('Davom ettirish', 'Продолжить', 'Continue')) : (L3('Birinchi dars', 'Первый урок', 'First lesson'))} · ${GN[g]}-${L3('sinf', 'класс', 'grade')}</small><b>${esc(tr(L.t))}</b>${u ? `<span>${esc(tr(u.t))}</span>` : ''}</span>
      <span class="zk-hc-go">${started ? (L3('Davom etish', 'Продолжить', 'Continue')) : (L3('Boshlash', 'Начать', 'Start'))}${arrow}</span></a>`;
  }

  // ---- Bosh sahifa (Shisha 2.0 dizayni) yordamchilari ----
  let homeGrade = 'g6';
  function homeGoal() {
    if (!XPok() || !XP.s) return '';
    const uz = lang === 'uz', st = XP.s, days = st.days || {}, goal = Math.max(1, +st.goal || 2);
    const dk = (d) => d.toLocaleDateString('sv'), now = new Date();
    const td = days[dk(now)] || {}, n = Array.isArray(td.ls) ? td.ls.length : 0, p = Math.min(100, Math.round((100 * n) / goal));
    const names = L3(['Ya', 'Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh'], ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'], ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']);
    const wk = []; for (let i = 6; i >= 0; i--) { const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i); const on = +((days[dk(d)] || {}).xp) > 0; wk.push(`<span class="${on ? 'on' : ''}${i === 0 ? ' today' : ''}" title="${dk(d)}">${names[d.getDay()]}</span>`); }
    return `<a class="zk-goal" href="#me"><div class="zk-goal-h"><b>${L3('Bugungi maqsad', 'Цель на сегодня', 'Today’s goal')}</b><span><b>${n}</b> / ${goal} ${L3('dars', 'урока', 'lessons')}</span></div>
      <div class="zk-goal-bar" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100" aria-label="${L3('Bugungi maqsad', 'Цель на сегодня', 'Today’s goal')}"><i style="width:${Math.max(p, 3)}%"></i></div>
      <div class="zk-week" aria-label="${L3('Oxirgi 7 kun faolligi', 'Активность за последние 7 дней', 'Activity in the last 7 days')}">${wk.join('')}</div></a>`;
  }
  function gradeCard(g) {
    const uz = lang === 'uz', n = GN[g], o = XPok() ? XP.grade(g, B[g].lessons.length) : { done: 0, p: 0 };
    const stage = { g6: L3('Boshlang‘ich bosqich', 'Начальный уровень', 'Foundation'), g7: L3('Keyingi bosqich', 'Следующий уровень', 'Intermediate'), g8: L3('Chuqurlashtirish', 'Углублённый уровень', 'Advanced') }[g];
    return `<a class="gcard ${g}" href="#${g}"><span class="zk-gglow" aria-hidden="true"></span>
      <img class="zk-gart" src="assets/kimyo/${g}.webp" width="112" height="112" alt="" loading="lazy" decoding="async"><div class="zk-gtop"><span class="zk-grade-number">${n}</span><span class="zk-ggo" aria-hidden="true"><svg class="zi" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div>
      <h3>${n}-${L3('sinf', 'класс', 'grade')} · ${stage}</h3><p>${t(g + '_d')}</p>
      <div class="zk-gmeta"><span><b>${B[g].lessons.length}</b> ${L3('dars', 'уроков', 'lessons')}</span><span><b>${(B[g].units || []).length}</b> ${L3('bo‘lim', 'разделов', 'units')}</span><span><b>${o.done}</b> ${L3('bajarildi', 'выполнено', 'done')}</span></div>
      <div class="zk-gbar" role="progressbar" aria-valuenow="${o.p}" aria-valuemin="0" aria-valuemax="100" aria-label="${n}-${L3('sinf', 'класс', 'grade')}"><i style="width:${Math.max(o.p, 2)}%"></i></div></a>`;
  }
  function miniPt() {
    let h = '';
    for (let r = 1; r <= 7; r++) for (let c = 1; c <= 18; c++) {
      const on = r === 1 ? c === 1 || c === 18 : r <= 3 ? c <= 2 || c >= 13 : true;
      const k = !on ? '' : c === 1 ? (r === 1 ? 'h' : 'a') : c === 2 ? 'ae' : c <= 12 ? 't' : c <= 16 ? 'p' : c === 17 ? 'x' : 'n';
      h += `<i class="${k}"></i>`;
    }
    return h;
  }
  function homeLessons(g, pg) {
    const uz = lang === 'uz', bk = B[g]; if (!bk) return '';
    const units = (bk.units || [{ from: 1, t: { uz: '', en: '' } }]).slice(0, 3);
    const seg = visG().filter((x) => B[x]).map((x) => `<button type="button" data-hg="${x}" class="${x === g ? 'on' : ''}" aria-pressed="${x === g}">${GN[x]}-${L3('sinf', 'класс', 'grade')}</button>`).join('');
    const ui = visG().filter((x) => B[x]).indexOf(g);
    const body = units.map((u, i) => {
      const next = (bk.units[i + 1] || {}).from || bk.lessons.length + 1, total = next - u.from;
      const col = UC[i % UC.length], ls = [];
      for (let n = u.from; n < Math.min(next, u.from + 3); n++) {
        const L = bk.lessons[n - 1], st = XPok() ? XP.state(g, n) : '', ex = expsOf(g, n).length;
        const stat = st === 'done' ? `<span class="zk-st done">${L3('Bajarildi', 'Выполнено', 'Done')}</span>` : st ? `<span class="zk-st go" style="--uc:${col}">${L3('Davom etmoqda', 'В процессе', 'In progress')}</span>` : `<span class="zk-st">${L3('Yangi', 'Новый', 'New')}</span>`;
        ls.push(`<a class="lcard zk-hl ${st}${lessonOk(n) ? '' : ' locked'}" href="#${g}-${n}" style="--uc:${col};--uc-on:${onCol(col)}"><div class="lnum" style="background:${col};color:${onCol(col)}">${st === 'done' ? '✓' : n}</div><div><h4>${esc(tr(L.t))}${lessonOk(n) ? '' : lockIc}</h4><div class="tags">${stat}${ex ? '<span class="zk-st x">3D</span>' : ''}</div></div></a>`);
      }
      return `<div class="zk-hunit"><div class="unit-h" style="--uc:${col};--uc-on:${onCol(col)}"><span>${i + 1}</span>${esc(tr(u.t))}<i></i><a href="#${g}">${L3('Barchasi', 'Все', 'All')} · ${total} ${L3('dars', 'уроков', 'lessons')}</a></div><div class="zk-hgrid">${ls.join('')}</div></div>`;
    }).join('');
    return `<div class="zk-lhead"><div><h2>${GN[g]}-${L3('sinf darslari', 'класс, уроки', 'grade lessons')}</h2><p>${L3('Bo‘lim ranglari darslikdagidek saqlangan', 'Цвета разделов — как в учебнике', 'Unit colours match the textbook')}</p></div>
      <div class="zk-seg3" role="group" aria-label="${L3('Sinfni tanlash', 'Выбрать класс', 'Choose grade')}"><span class="zk-seg3-t" style="--i:${ui};--p:${pg ? Math.max(0, visG().filter((x) => B[x]).indexOf(pg)) : ui}" aria-hidden="true"></span>${seg}</div></div>${body}`;
  }
  function bindHomeLessons() {
    const box = document.getElementById('zkLessons'); if (!box) return;
    box.querySelectorAll('[data-hg]').forEach((b) => (b.onclick = () => { const pg = homeGrade; homeGrade = b.dataset.hg; box.innerHTML = homeLessons(homeGrade, pg); box.classList.remove('zk-swap'); void box.offsetWidth; box.classList.add('zk-swap'); bindHomeLessons(); }));
  }

  const academyArrow = '<svg class="zi zk-arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  function academyHero(selected = false) {
    const tag = selected ? 'h1' : 'div';
    const hc = selected && pickable().includes('chem') && XPok() && /^g[678]-/.test(XP.s?.last || '') ? heroCont() : '';
    const ARR = academyArrow;
    return `
    <section class="hero zk-hero-v3 za-sky"><div class="wrap">
      <div class="za-copy">
        <div class="za-sign"><img src="assets/zukko-mark.svg" alt=""> ZUKKO AKADEMIYASI</div>
        <${tag} class="za-title">${L3('Bugun nimani','Что изучим','What will we')}<br><span>${L3('o‘rganamiz?','сегодня?','learn today?')}</span></${tag}>
        <p>${hc ? L3('Fanni tanlang yoki oxirgi darsingizni davom ettiring.', 'Выберите предмет или продолжите последний урок.', 'Choose a subject or continue your last lesson.') : L3('Fan tanlang, test yeching yoki 3D tajribani boshlang.', 'Выберите предмет, пройдите тест или начните 3D-опыт.', 'Choose a subject, take a quiz or start a 3D experiment.')}</p>
        <div class="za-actions"><a href="#fanlar">${L3('Fanlarni ko‘rish','Все предметы','All subjects')} ${ARR}</a><a href="#kundalik">${L3('Kundalik','Дневник','Diary')}</a></div>
        ${hc}
      </div>
      <nav class="za-cosmos" aria-label="${L3('Tezkor havolalar','Быстрые ссылки','Quick links')}">
        <svg viewBox="0 0 600 370" fill="none" aria-hidden="true">
          <g stroke="currentColor"><ellipse cx="300" cy="185" rx="279" ry="122" transform="rotate(-14 300 185)" opacity=".38"/>
          <ellipse cx="300" cy="185" rx="246" ry="136" transform="rotate(21 300 185)" stroke-dasharray="4 7" opacity=".5"/>
          <circle cx="300" cy="185" r="139" opacity=".17"/></g>
          <g fill="currentColor">${Array.from({length:72},(_,k)=>`<circle cx="${(k*137)%582+9}" cy="${(k*k*19+41*k)%344+12}" r="${k%4*.42+.45}" opacity="${.2+k%5*.14}"/>`).join('')}</g>
          <path fill="#ffcb71" d="M200 61l4 12 12 4-12 4-4 12-4-12-12-4 12-4Z M417 241l3 9 9 3-9 3-3 9-3-9-9-3 9-3Z"/>
        </svg>
        <a class="za-world" href="#fanlar" aria-label="${L3('Fanlar','Предметы','Subjects')}"><img src="assets/hero/globe.webp" alt=""></a>
        ${[['book','fanlar',L3('Fanlar','Предметы','Subjects')],['pencil','tests',L3('Testlar','Тесты','Quizzes')],['flask','lab',L3('3D tajribalar','3D-опыты','3D lab')],['cap','me',L3('Yutuqlarim','Достижения','My progress')]].map(([pic,url,title],i)=>`<a class="za-moon za-m${i}" href="#${url}"><img src="assets/hero/${pic}.webp" alt=""><span>${title}</span></a>`).join('')}
      </nav>
    </div></section>`;
  }
  function home() {
    const nL = GRADES.reduce((a, g) => a + (B[g] ? B[g].lessons.length : 0), 0);
    const ARR = academyArrow;
    app.innerHTML = `
    <section class="page-h"><div class="wrap">
      <div class="crumbs"><a href="#home">${t('nav_home')}</a> / <a href="#fanlar">${t('nav_subj')}</a></div>
      <h1>${L3('Kimyo','Химия','Chemistry')}</h1>
      ${heroCont()}
    </div></section>
    <section class="zk-home-row"><div class="wrap">
      <div class="zk-stats">
        <div><b>${nL}</b><span>${L3('ta dars, 3 ta darslik', 'уроков, 3 учебника', 'lessons, 3 textbooks')}</span></div>
        <div><b>${Lab.list.length}</b><span>${t('st_exps')}</span></div>
        <div><b>2</b><span>${L3('til: o‘zbek, ingliz', 'языка: узбекский, английский', 'languages: Uzbek, English')}</span></div>
      </div>
      ${homeGoal()}
    </div></section>
    <section class="blk zk-grades2"><div class="wrap">
      <div class="sec-h"><div><h2>${L3('Sinfingizni tanlang', 'Выберите свой класс', 'Choose your grade')}</h2></div><p class="zk-sec-note">${L3('Har bir sinf — o‘z darsligi asosida', 'Каждый класс — по своему учебнику', 'Each grade follows its own textbook')}</p></div>
      <div class="grades">${visG().filter((g) => B[g]).map(gradeCard).join('')}</div>
    </div></section>
    <section class="blk zk-bento-sec"><div class="wrap"><div class="zk-bento">
      <a class="zk-bcard zk-bpt" href="#ptable"><div class="zk-bh"><b>${L3('Davriy jadval', 'Таблица Менделеева', 'Periodic table')}</b><small>${L3('118 element', '118 элементов', '118 elements')}</small></div><div class="zk-minipt" aria-hidden="true">${miniPt()}</div><small>${L3('Elementni bosing — atom tuzilishi 3D ko‘rinishda ochiladi', 'Нажмите на элемент — строение атома откроется в 3D', 'Tap an element to open its atom in 3D')}</small></a>
      <a class="zk-bcard" href="#lab"><span class="zk-bic zk-bic3d"><img src="assets/kimyo/lab.webp" width="72" height="72" alt="" loading="lazy" decoding="async"></span><b>${L3('3D laboratoriya', '3D-лаборатория', '3D laboratory')}</b><small>${L3(`${Lab.list.length} ta tajriba: reaksiyalar, kristall panjaralar va molekulalarni aylantirib ko‘ring.`, `${Lab.list.length} опытов: вращайте реакции, кристаллические решётки и молекулы.`, `${Lab.list.length} experiments: rotate reactions, crystal lattices and molecules.`)}</small><span class="zk-blink">${L3('Laboratoriyaga kirish', 'Войти в лабораторию', 'Open the lab')} ${ARR}</span></a>
      <a class="zk-bcard" href="#tests"><span class="zk-bic zk-bic3d"><img src="assets/kimyo/tests.webp" width="72" height="72" alt="" loading="lazy" decoding="async"></span><b>${L3('Testlar', 'Тесты', 'Quizzes')}</b><small>${L3('Har bir darsga 10+ savol, uch darajada. Natija XP ga qo‘shiladi.', '10+ вопросов к каждому уроку, на трёх уровнях. Результаты добавляют XP.', '10+ questions per lesson at three levels. Results add XP.')}</small><span class="zk-lvls"><span class="dchip easy">${t('easy')}</span><span class="dchip medium">${t('medium')}</span><span class="dchip hard">${t('hard')}</span></span></a>
    </div></div></section>
    <section class="blk zk-lessons-sec"><div class="wrap"><div class="zk-lpanel" id="zkLessons">${homeLessons(chemMine() || homeGrade)}</div></div></section>`;
    bindHomeLessons();
    if (window.ZKLazy) ZKLazy.prefetch();
  }
  function gp(g) { if (!XPok()) return ''; const o = XP.grade(g, B[g].lessons.length); return `<div class="gpmini"><div class="xbar"><div style="width:${o.p}%"></div></div><small>⭐ ${o.done}/${o.total} • ${o.p}%</small></div>`; }
  function countExps(gr) { return Lab.list.filter((e) => (e.lessons || []).some((l) => l[0] === gr)).length; }
  function xcard(e) {
    const all = lessonsOfExp(e), MAXC = 3;
    const ls = all.slice(0, MAXC).map((x) => `<span class="chip ${x.g === 'g7' ? 'g' : x.g === 'g8' ? 'p' : ''}">${L3(`${GN[x.g]}-sinf, ${x.n}-dars`, `${GN[x.g]} кл., урок ${x.n}`, `Gr ${GN[x.g]}, lesson ${x.n}`)}</span>`).join(' ')
      + (all.length > MAXC ? ` <span class="chip more" title="${esc(all.slice(MAXC).map((x) => GN[x.g] + '-' + x.n).join(', '))}">+${all.length - MAXC}</span>` : '');
    const lk = !labOk(e.id);
    return `<a class="xcard${lk ? ' locked' : ''}" href="#lab-${e.id}"><div class="th">${e.icon || '🧪'}</div><div class="bd"><h4 aria-level="3">${tr(e.title)}${lk ? lockIc : ''}</h4><p>${tr(e.desc)}</p><div class="tags">${ls}</div><span class="go">${t('watch')}</span></div></a>`;
  }

  let filter3d = false;
  function list(g) {
    const bk = B[g]; const gr = GN[g];
    let html = '', cnt = 0;
    bk.lessons.forEach((L, i) => {
      const n = i + 1; if (bk.units) { const u = bk.units.find((u) => u.from === n); if (u && !filter3d) html += `<div class="unit-h" style="--uc:${UC[unitIdx(g, n) % UC.length]};--uc-on:${onCol(UC[unitIdx(g, n) % UC.length])}"><span>${unitIdx(g, n) + 1}</span>${tr(u.t)}</div>`; }
      const ex = expsOf(g, n); if (filter3d && !ex.length) return;
      const col = UC[unitIdx(g, n) % UC.length]; const ls = XPok() ? XP.state(g, n) : ''; const best = ls ? XP.s.L[g + '-' + n].best : 0;
      html += `<a class="lcard ${ls}${lessonOk(n) ? '' : ' locked'}" href="#${g}-${n}" style="--uc:${col};--uc-on:${onCol(col)};--i:${Math.min(cnt++, 24)}"><div class="lnum" style="background:${col};color:${onCol(col)}">${ls === 'done' ? '★' : n}</div><div><h4 aria-level="2">${tr(L.t)}${lessonOk(n) ? '' : lockIc}</h4><div class="tags">${ls === 'done' ? `<span class="chip ok">⭐ ${best}/10</span>` : ls ? `<span class="chip st">▶ ${XP.t('st_start')}</span>` : ''}${ex.length ? `<span class="chip p" title="${L3('3D tajribalar soni', 'Количество 3D-опытов', 'Number of 3D experiments')}">🧪 ${ex.length} ${L3('ta 3D', '3D', '3D')}</span>` : ''}<span class="chip o" title="${L3('Dars testidagi savollar', 'Вопросы в тесте урока', 'Questions in the lesson test')}">✅ ${L3('10+ savol', '10+ вопросов', '10+ questions')}</span></div></div>${ls === 'done' ? '<span class="lstate">✓</span>' : ''}</a>`;
    });
    app.innerHTML = `<div class="page-h ${g}"><div class="wrap"><div class="crumbs"><a href="#home">${t('nav_home')}</a> / <a href="#kimyo">${L3('Kimyo', 'Химия', 'Chemistry')}</a> / ${t('nav_' + g)}</div><h1>${t(g + '_t')}</h1><p>${t(g + '_d')}</p>${XPok() ? (() => { const o = XP.grade(g, bk.lessons.length); return `<div class="phprog"><div class="xbar big"><div style="width:${o.p}%"></div><i style="width:${Math.round((100 * (o.done + o.started)) / o.total)}%"></i></div><span>⭐ ${o.done} / ${o.total} ${XP.t('st_done').toLowerCase()} • ${o.p}%</span></div>`; })() : ''}</div></div>
      <div class="wrap"><div class="toolbar"><div class="seg"><button data-f="0" class="${filter3d ? '' : 'on'}">${t('all')} (${bk.lessons.length})</button><button data-f="1" class="${filter3d ? 'on' : ''}">🧪 ${t('with3d')}</button></div><a class="btn sec" href="#book-${g}" style="padding:8px 14px;font-size:14px">📖 ${t('nav_book')}</a></div>
      <div class="lgrid">${html}</div></div>`;
    app.querySelectorAll('.seg button').forEach((b) => (b.onclick = () => { filter3d = b.dataset.f === '1'; list(g); }));
  }

  /* ---------- Zukko Akademiyasi: fanlar (subjects.js). Kimyo — mavjud bo'lim; boshqa fanlar — darsliklar asosida ---------- */
  const SJ = () => window.ZKSubjects || { list: [], get: () => null, books: () => [], book: () => null };
  const SN = (sj) => (sj ? sj.name[lang] || sj.name.uz : '');
  const gradeRange = (sj) => (sj.grades.length > 1 ? `${sj.grades[0]}–${sj.grades[sj.grades.length - 1]}` : `${sj.grades[0]}`);
  // Daraja yozuvi: Turk tili «A1/A2», boshqa fanlar «3-sinf»; GR — oraliq («1–11-sinflar» yoki «A1–A2»)
  const GL = (sj, g) => SJ().glabel(sj.id, g, lang);
  const GR = (sj) => (sj.glabels ? sj.grades.map((g) => sj.glabels[g]).join('–') : `${gradeRange(sj)}-${L3('sinflar', 'классы', 'grades')}`);
  const visibleSj = () => { const ok = pickable(); return SJ().list.filter((sj) => ok.includes(sj.id)); }; // o'qituvchi — faqat biriktirilgan fanlari
  // Fan ikonkalari: «liquid glass» 3D rasmlar (assets/fanlar/<id>.webp; Higgsfield, fin — ChatGPT)
  const SJ3D_IDS = ['chem', 'math', 'eng', 'rus', 'art', 'sport', 'life', 'tech', 'info', 'ona', 'oqish', 'tur', 'fin'];
  const SJ3D = (id, sz) => SJ3D_IDS.includes(id) ? `<img class="zk-sj3d" src="assets/fanlar/${id}.webp" width="${sz}" height="${sz}" alt="" loading="lazy" decoding="async">` : '';
  function subjectCards(grade) {
    return visibleSj().filter(sj => !grade || availableGrades(sj).includes(grade)).map((sj) => {
      const ready = sj.native ? sj.grades : [...new Set((sj.books || []).map((b) => b.grade))];
      const href = sj.native ? (grade ? "#g"+grade : sj.home) : `#s/${sj.id}${grade ? "/"+grade : ""}`;
      // sinf sahifasida (#sinf/N): fanning barcha sinflari emas, shu sinfdagi mavzular soni
      const nT = grade ? (sj.native ? ((B['g' + grade] && B['g' + grade].lessons.length) || 0) : SJ().books(sj.id, grade).reduce((a, b) => a + ((b.topics && b.topics.length) || 0), 0)) : 0;
      const note = grade && nT ? (sj.native ? L3(`${nT} ta dars · 3D tajribalar`, `${nT} уроков · 3D-опыты`, `${nT} lessons · 3D experiments`) : L3(`${nT} ta mavzu`, `Тем: ${nT}`, `${nT} topics`))
        : sj.native ? (L3('3D tajribalar, testlar, darsliklar', '3D-опыты, тесты, учебники', '3D experiments, tests, textbooks'))
        : ready.length ? (sj.glabels ? L3('Tayyor: ', 'Готово: ', 'Ready: ') + ready.map((g) => GL(sj, g)).join(', ') : L3(`Tayyor: ${ready.join(', ')}-sinf`, `Готово: ${ready.join(', ')} класс`, `Ready: grade ${ready.join(', ')}`)) : (L3('Tez orada', 'Скоро', 'Coming soon'));
      return `<a class="zk-sjcard" href="${href}" style="--sj:${sj.color}">${SJ3D(sj.id, 56) ? `<span class="zk-sj-ic zk-sj-ic3d" aria-hidden="true">${SJ3D(sj.id, 56)}</span>` : `<span class="zk-sj-ic" aria-hidden="true">${sj.icon}</span>`}<span class="zk-sj-t"><b>${SN(sj)}</b><small>${grade ? GL(sj, grade) : GR(sj)}</small><small class="zk-sj-rd${ready.length || sj.native ? '' : ' soon'}">${note.replace(/(\S+-(?:sinf|класс))$/, '<span class="zk-nw">$1</span>')}</small></span></a>`;
    }).join('');
  }
  function subjectsPage() {
    app.innerHTML = `<div class="page-h"><div class="wrap"><div class="crumbs"><a href="#home">${t('nav_home')}</a> / ${t('nav_subj')}</div><h1>${L3('Fanlar', 'Предметы', 'Subjects')}</h1><p>${L3('Zukko Akademiyasi: fanni tanlang.', 'Zukko Akademiyasi: выберите предмет.', 'Zukko Academy: choose a subject.')} <a class="zk-chg" href="#pick">⇄ ${t('b_pick')}</a></p></div></div>
      <div class="wrap" style="padding-bottom:48px"><div class="zk-sjgrid">${subjectCards()}</div></div>`;
  }
  // "Fanlar" menyusi (header): har bir fan — o'z oynasi
  // ---------- Fan tanlash (ADR-0008, 4-bosqich) ----------
  // Kirgandan keyin foydalanuvchi o'z fanini tanlaydi va «Davom etish» bilan tasdiqlaydi; bosh sahifa, menyu va sarlavha shu fanga moslashadi.
  // Tanlov shu qurilmada saqlanadi (zk_subj). O'qituvchi faqat o'ziga biriktirilgan fanlardan tanlaydi.
  // Admin bergan daraja: raqam (masalan 3) yoki 'all' — shu fanning barcha darsliklari (o'quvchi darajani o'zi tanlaydi)
  const lvOn = (v) => +v >= 1 || v === 'all';
  function pickable() {
    const A = window.ZKAuth, all = SJ().ids;
    if (A && A.isStaff && A.isStaff() && !A.isAdmin() && A.mySubjects) { const mine = A.mySubjects().filter((x) => all.includes(x)); return mine.length ? mine : all; }
    // O'quvchi — faqat admin obuna bergan fanlar (faol yoki tugagan: tugaganida uzaytirish xabari ko'rinadi).
    // Hech qaysi fanga obunasi yo'q o'quvchi — hamma fanlarning bepul mavzularini ko'radi.
    const u = A && A.user;
    let base = all;
    if (u && u.role === 'student' && window.ZKSub) { const mine = all.filter((id) => ZKSub.subOf(u, id)); if (mine.length) base = mine; }
    // O'quvchiga faqat o'z bosqichi: 1–4-sinf — boshlang'ich darsliklar, 5–11 — yuqori (A/B/C darajalar ham).
    // Admin sinfga alohida daraja biriktirgan fan (masalan, 3-A → Turk tili A1) baribir ko'rinadi.
    if (u && u.role === 'student' && SJ().clsStage) {
      const st = SJ().clsStage(u.cls);
      if (st) {
        let L = {}; try { L = JSON.parse((A.site && A.site.levels) || '{}') || {}; } catch (e) { }
        const lv = L[u.cls || ''] || {};
        const f = base.filter((id) => { const sj = SJ().list.find((x) => x.id === id); return lvOn(lv[id]) || (sj && sj.grades.some((g) => SJ().stage(id, g) === st)); });
        if (f.length) base = f;
        // Undan ham aniqroq: faqat o'quvchining o'z sinfiga darsligi bor fanlar (yoki admin daraja biriktirgan fan)
        const g = parseInt(String(u.cls || ''), 10);
        if (g >= 1 && g <= 11) {
          const f2 = base.filter((id) => { const sj = SJ().get(id); if (!sj) return false; if (lvOn(lv[id])) return true; return sj.native ? sj.grades.includes(g) : SJ().books(id, g).length > 0; });
          if (f2.length) base = f2;
        }
        // Raqamsiz sinf (A/B/C-level): admin darslik biriktirgan bo'lsa — faqat o'sha fanlar (masalan B-LEVEL → kimyo 7 + turk tili)
        else { const f3 = base.filter((id) => lvOn(lv[id])); if (f3.length) base = f3; }
      }
    }
    return base;
  }
  // Kichiklar rejimi: 1–4-sinf o'quvchisida avtomatik (kattaroq tugmalar, yorqin ranglar, kamroq matn).
  // ?kids=1 / ?kids=0 yoki profildagi tugma — qo'lda yoqish/o'chirish (zk_kids).
  function kidsOn() {
    let v = null; try { const m = location.search.match(/[?&]kids=([01])/); if (m) localStorage.setItem('zk_kids', m[1]); v = localStorage.getItem('zk_kids'); } catch (e) { }
    if (v === '1') return true; if (v === '0') return false;
    const u = window.ZKAuth && ZKAuth.user; return !!(u && u.role === 'student' && SJ().clsStage && SJ().clsStage(u.cls) === 'pri');
  }
  function applyKids() { document.documentElement.classList.toggle('zk-kids', kidsOn()); }
  function curSubj() {
    let v = null; try { v = localStorage.getItem('zk_subj'); } catch (e) { }
    const ok = pickable();
    if (v && ok.includes(v)) return v;
    return ok.length === 1 ? ok[0] : null; // bitta fan biriktirilgan o'qituvchi — tanlashga hojat yo'q
  }
  function setSubj(id) { try { localStorage.setItem('zk_subj', id); } catch (e) { } applySubj(); }
  // Menyu: kimyoga oid bo'limlar (sinflar, testlar, 3D, davriy jadval, darslik) faqat kimyo tanlanganda
  function applySubj() {
    const m = document.getElementById('navSubjMenu'); if (m && m._k !== visibleSj().map((x) => x.id).join() + lang) buildSubjMenu();
    const cs = curSubj(); SJ().ids.forEach((id) => document.body.classList.toggle('zk-subj-' + id, cs === id));
    document.body.classList.toggle('zk-subj-none', !cs);
    // Kimyo menyusidagi sinflar: o'quvchiga faqat o'z sinfi
    const cm = chemMine();
    document.querySelectorAll('a[href="#g6"], a[href="#g7"], a[href="#g8"]').forEach((a) => { a.hidden = !!cm && a.getAttribute('href') !== '#' + cm; });
    document.querySelectorAll('a[data-nav="book"]').forEach((a) => { a.setAttribute('href', '#book-' + (cm || 'g6')); });
  }
  // Fan ikonkalari — bir xil chiziqli SVG (tillar — nutq pufagi ichida harf); halqa kartalari, fan sarlavhasi va menyu uchun
  const SJI = (() => {
    const bub = (ch) => `<path d="M4 4.5h16v11H10l-5 4v-4H4z"/><text x="12" y="13.1" text-anchor="middle" font-size="8.2" font-weight="700" stroke="none" fill="currentColor" font-family="Georgia,serif">${ch}</text>`;
    const P = {
      chem: '<path d="M9.5 3h5M10.5 3v6.2L5.2 18.4A1.8 1.8 0 0 0 6.8 21h10.4a1.8 1.8 0 0 0 1.6-2.6L13.5 9.2V3"/><path d="M7.6 15h8.8"/>',
      math: '<path d="M4 7h6M7 4v6M14 7h6M5 15l4 4M9 15l-4 4M14 17h6"/><circle cx="17" cy="14.6" r=".6"/><circle cx="17" cy="19.4" r=".6"/>',
      eng: bub('A'), rus: bub('Я'), tur: bub('Ç'),
      art: '<path d="M12 3a9 9 0 1 0 0 18c1 0 1.6-.8 1.6-1.6 0-.9-.7-1.3-.7-2.1 0-.9.7-1.6 1.6-1.6H17a4 4 0 0 0 4-4C21 6.9 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
      sport: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5l4 2.9-1.5 4.7h-5L8 10.4z"/><path d="M12 3v4.5M16 10.4l4.3-1.3M14.5 15.1l2.7 3.7M9.5 15.1l-2.7 3.7M8 10.4 3.7 9.1"/>',
      life: '<path d="M12 21v-9"/><path d="M12 12C12 8.2 9.4 6 5 6c0 4 2.8 6 7 6zM12 10.2c0-3.2 2.4-5.2 6.5-5.2 0 3.6-2.6 5.2-6.5 5.2z"/>',
      tech: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.1L4 16.7 7.3 20l5.3-5.3a4 4 0 0 0 5.1-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
      ona: '<path d="M4 20l4.2-1L19 8.2 15.8 5 5 15.8z"/><path d="M13.8 7l3.2 3.2M4 20h16"/>',
      oqish: '<path d="M3 6.2c3-1 6-.8 9 1.3 3-2.1 6-2.3 9-1.3v12.2c-3-1-6-.8-9 1.3-3-2.1-6-2.3-9-1.3z"/><path d="M12 7.5v12"/>',
      info: '<rect x="3" y="4.5" width="18" height="12" rx="1.8"/><path d="M8 20h8M12 16.5V20M7.5 9.5l2.2 2-2.2 2M11.5 13.5h4"/>',
    };
    const def = '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>';
    return (id, w) => `<svg class="zk-sji" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="${w || 1.6}" stroke-linecap="round" stroke-linejoin="round">${P[id] || def}</svg>`;
  })();
  // Kartadagi sinf yorlig'i: darsligi bor sinflar («2-sinf», «A1, A2»); darslik hali yo'q bo'lsa — «tez orada»
  function bookGrades(sj) {
    const ready = sj.native ? sj.grades : sj.grades.filter((g) => SJ().books(sj.id, g).length);
    if (!ready.length) return L3('Tez orada', 'Скоро', 'Coming soon');
    if (sj.glabels) return ready.map((g) => sj.glabels[g]).join(', ');
    const a = ready[0], b = ready[ready.length - 1], range = a === b ? `${a}` : (ready.length === b - a + 1 ? `${a}–${b}` : ready.join(', '));
    return L3(`${range}-sinf`, `${range} класс`, a === b ? `Grade ${range}` : `Grades ${range}`);
  }
  // Fan tanlash: Kino daftar — fanlar aylanuvchi 3D halqada. Kartani bosish → halqa shu fanga buriladi va fan ochiladi.
  // Strelkalar, sudrash va klaviatura (← →, Enter) bilan aylantiriladi; fon rangi oldingi fanga moslashadi.
  function pickPage() {
    const cs = curSubj(), ok = pickable();
    const items = SJ().list.filter((sj) => ok.includes(sj.id));
    const stat = (sj) => {
      if (sj.native) { const nL = ['g6', 'g7', 'g8'].reduce((a, g) => a + ((B[g] && B[g].lessons.length) || 0), 0); return nL ? `${nL} ${L3('dars', 'уроков', 'lessons')}` : ''; }
      const nT = sj.grades.reduce((a, g) => a + SJ().books(sj.id, g).reduce((b, k) => b + k.topics.length, 0), 0);
      return nT ? `${nT} ${L3('mavzu', 'тем', 'topics')}` : '';
    };
    const badge = (sj) => { const A = window.ZKAuth; if (!A || !A.user) return ''; if (A.isAdmin && A.isAdmin()) return ''; if (A.isStaff && A.isStaff()) return `<span class="zk-pk-b">${L3('Sizga biriktirilgan', 'Закреплён за вами', 'Assigned to you')}</span>`; return A.canPaid && A.canPaid(sj.id) ? `<span class="zk-pk-b on">${L3('Obuna faol', 'Подписка активна', 'Subscription active')}</span>` : ''; };
    const A = window.ZKAuth, nm = A && A.user && A.user.name ? String(A.user.name).split(' ')[0] : '';
    const hi = nm ? L3(`Salom, ${esc(nm)}!`, `Привет, ${esc(nm)}!`, `Hi, ${esc(nm)}!`) : L3('Xush kelibsiz!', 'Добро пожаловать!', 'Welcome!');
    const arr = (d) => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="${d}"/></svg>`;
    app.innerHTML = academyHero() + `<section class="zk-pick zk-ringpage" data-kino-tint="${(items[0] || {}).color || '#7ef5da'}"><div class="wrap">
      <div class="zk-pick-h"><div><span class="zk-pick-k zk-hand">${hi}</span>
        <h1>${L3('Qaysi fanni o‘rganamiz?', 'Какой предмет изучаем?', 'Which subject shall we learn?')}</h1>
        <p>${L3('Halqani aylantiring yoki strelkalarni bosing. Kartani bosing — fan ochiladi.', 'Вращайте кольцо или нажимайте стрелки. Нажмите на карточку — откроется предмет.', 'Spin the ring or use the arrows. Tap a card to open the subject.')}</p></div>
        <div class="zk-ring-nav"><button type="button" class="zk-ib" data-d="-1" aria-label="${L3('Oldingi fan', 'Предыдущий предмет', 'Previous subject')}">${arr('M15 5l-7 7 7 7')}</button><button type="button" class="zk-ib" data-d="1" aria-label="${L3('Keyingi fan', 'Следующий предмет', 'Next subject')}">${arr('M9 5l7 7-7 7')}</button></div></div>
      <div class="zk-scene"><div class="zk-ring" role="list">
        ${items.map((sj, i) => `<div role="listitem" class="zk-ring-slot"><button type="button" class="zk-pcard${cs === sj.id ? ' on' : ''}" data-id="${sj.id}" data-i="${i}" style="--k:${sj.color}"${cs === sj.id ? ' aria-current="true"' : ''}>
          <span class="zk-pc-ic${SJ3D(sj.id, 1) ? ' zk-pc-ic3d' : ''}">${SJ3D(sj.id, 72) || SJI(sj.id, 1.5)}</span><b>${SN(sj)}</b>${cs === sj.id ? `<span class="zk-pc-mark">${L3('Hozirgi', 'Текущий', 'Current')}</span>` : ''}${badge(sj)}</button></div>`).join('')}
      </div></div>
      <div class="zk-ring-cap" aria-live="polite"><b></b></div>
      <div class="zk-gpick" hidden></div>
    </div></section>`;
    const sec = app.querySelector('.zk-ringpage'), ring = app.querySelector('.zk-ring'), slots = [...ring.children], cards = slots.map((x) => x.firstElementChild), n = cards.length;
    if (!n) return;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, step = 360 / n;
    let ang = 0, idx = 0, busy = false;
    const start = Math.max(0, items.findIndex((x) => x.id === cs)); ang = -start * step;
    const set = () => {
      const R = +ring.dataset.r || 0; ring.style.transform = `translateZ(${-R}px) rotateY(${ang}deg)`;
      idx = ((Math.round(-ang / step)) % n + n) % n;
      cards.forEach((c, i) => { c.classList.toggle('front', i === idx); c.tabIndex = i === idx ? 0 : -1; });
      const sj = items[idx]; app.querySelector('.zk-ring-cap b').textContent = SN(sj);
      sec.setAttribute('data-kino-tint', sj.color); if (window.ZKKino) ZKKino.sync();
    };
    const lay = () => {
      const w = Math.min(232, Math.max(148, innerWidth * (innerWidth < 600 ? 0.42 : 0.21))); ring.style.setProperty('--w', w + 'px');
      const R = Math.round((w / 2) / Math.tan(Math.PI / n)) + 40; ring.dataset.r = R;
      slots.forEach((c, i) => (c.style.transform = `rotateY(${i * step}deg) translateZ(${R}px)`)); set();
    };
    const turn = (d) => { ang -= d * step; set(); };
    // Fan ochilganda sinf tanlanadi (o'quvchining sinfi ma'lum bo'lsa — to'g'ridan-to'g'ri o'z sinfiga)
    const gp = app.querySelector('.zk-gpick'), hH = app.querySelector('.zk-pick-h h1'), hP = app.querySelector('.zk-pick-h p'), h0 = [hH.textContent, hP.textContent];
    const gradesOf = (sj) => (sj.native ? sj.grades : sj.grades.filter((g) => SJ().books(sj.id, g).length));
    const closeG = () => { app.querySelector('.za-sky').hidden = false; sec.classList.remove('gp'); gp.hidden = true; gp.innerHTML = ''; hH.textContent = h0[0]; hP.textContent = h0[1]; busy = false; cards[idx].classList.remove('opening'); cards[idx].focus(); };
    const showG = (sj) => {
      const gs = gradesOf(sj);
      hH.textContent = L3('Qaysi sinf?', 'Какой класс?', 'Which grade?');
      hP.textContent = L3(`${SN(sj)}: sinfni tanlang — mavzular ochiladi.`, `${SN(sj)}: выберите класс — откроются темы.`, `${SN(sj)}: choose a grade to see the topics.`);
      gp.innerHTML = `<div class="zk-gp-top"><button type="button" class="zk-ib zk-gp-back" aria-label="${L3('Fanlarga qaytish', 'Назад к предметам', 'Back to subjects')}">${arr('M15 5l-7 7 7 7')}</button><span class="zk-gp-sj" style="--k:${sj.color}"><span class="zk-pc-ic">${SJI(sj.id, 1.6)}</span>${SN(sj)}</span></div>
        ${['pri', 'up'].map((st) => { const l = gs.filter((g) => (sj.native ? (g <= 4 ? 'pri' : 'up') : SJ().stage(sj.id, g)) === st); return l.length ? `<section class="zk-gp-sec"><h3 class="zk-gp-h">${SJ().stageName(st, lang)}</h3><div class="zk-gp-grid" role="list">${l.map((g, k) => { const lb = sj.glabels ? sj.glabels[g] : String(g); return `<a role="listitem" class="zk-gp-g" href="${sj.native ? '#g' + g : `#s/${sj.id}/${g}`}" data-g="${g}" style="--k:${sj.color};--i:${gs.indexOf(g)}"><b>${esc(lb)}</b>${sj.glabels ? '' : `<small>${L3('sinf', 'класс', 'grade')}</small>`}</a>`; }).join('')}</div></section>` : ''; }).join('')}`;
      app.querySelector('.za-sky').hidden = true;
      sec.classList.add('gp'); gp.hidden = false; sec.setAttribute('data-kino-tint', sj.color); if (window.ZKKino) ZKKino.sync();
      gp.querySelector('.zk-gp-back').onclick = closeG;
      gp.querySelectorAll('.zk-gp-g').forEach((a) => (a.onclick = () => { setSubj(sj.id); sjPick[sj.id] = +a.dataset.g; }));
      gp.onkeydown = (e) => { if (e.key === 'Escape') { e.preventDefault(); closeG(); } };
      const f = gp.querySelector('.zk-gp-g'); if (f) f.focus(); else gp.querySelector('.zk-gp-back').focus();
    };
    const open = (i) => {
      if (busy) return; busy = true; const id = items[i].id;
      const go = () => { if (!sec.isConnected) return; const sj = items[i], mine = myGrade(id); if (!mine && gradesOf(sj).length) return showG(sj); setSubj(id); location.hash = sj.native ? sj.home : '#s/' + id; };
      if (i !== idx) { ang = -i * step + Math.round((ang + i * step) / 360) * 360; set(); setTimeout(go, calm ? 0 : 650); } else if (calm) go(); else { cards[i].classList.add('opening'); setTimeout(go, 380); }
    };
    app.querySelectorAll('.zk-ring-nav button').forEach((b) => (b.onclick = () => turn(+b.dataset.d)));
    ring.onkeydown = (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); turn(1); cards[idx].focus(); } else if (e.key === 'ArrowLeft') { e.preventDefault(); turn(-1); cards[idx].focus(); } };
    // sudrash (sichqoncha/barmoq); kichik siljish — bosish hisoblanadi
    let sx = null, sa = 0, moved = false;
    const scene = app.querySelector('.zk-scene');
    scene.onpointerdown = (e) => { sx = e.clientX; sa = ang; moved = false; };
    scene.onpointermove = (e) => { if (sx === null) return; const dx = e.clientX - sx; if (Math.abs(dx) > 6) { moved = true; ring.classList.add('drag'); ang = sa + dx * 0.35; set(); } };
    const up = () => { if (sx === null) return; sx = null; ring.classList.remove('drag'); if (moved) { ang = Math.round(ang / step) * step; set(); } };
    scene.onpointerup = up; scene.onpointercancel = up; scene.onpointerleave = up;
    cards.forEach((c, i) => {
      c.onclick = (e) => { if (moved) { e.preventDefault(); return; } open(i); };
      c.onpointermove = (e) => { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%'); c.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%'); };
    });
    lay();
    const onR = () => { if (!document.body.contains(ring)) return removeEventListener('resize', onR); lay(); };
    addEventListener('resize', onR, { passive: true });
  }
  function studyLinks() {
    const items = [
      ['xarita', 'yutuqlar/goal', L3('Bilim xaritasi', 'Карта знаний', 'Learning map')],
      ['ustoz', 'yutuqlar/streak7', L3('AI ustoz', 'AI-помощник', 'AI tutor')],
      ['arena', 'darajalar/r7', 'Zukko Arena'],
    ];
    return `<nav class="wrap zstud-nav" aria-label="${L3('Mashg‘ulotlar','Занятия','Study tools')}">${items.map(([key, pic, label]) =>
      `<a href="#${key}"${location.hash.split('/')[0] === '#' + key ? ' aria-current="page"' : ''}><img src="assets/${pic}.webp" width="48" height="48" alt="">${label}</a>`).join('')}</nav>`;
  }
  function homeRoute() {
    app.innerHTML = academyHero(true) + studyLinks() + `
    <section class="blk zk-sj-sec"><div class="wrap"><div class="sec-h"><h2>${L3('Zukko Akademiyasi fanlari', 'Предметы Zukko Akademiyasi', 'Zukko Academy subjects')}</h2><a href="#fanlar">${L3('Barchasi', 'Все', 'All')} →</a></div><div class="zk-sjgrid">${subjectCards()}</div></div></section>
    <div class="wrap" style="padding-bottom:80px">${homeGoal()}</div>`;
  }

  function availableGrades(sj) {
    const mine = myGrade(sj.id);
    return sj.grades.filter(g => (!mine || mine === g) && (sj.native || SJ().books(sj.id, g).length));
  }
  function gradeMenuFor(sj) {
    const menu = document.getElementById('navGradesMenu');
    const grades = sj ? availableGrades(sj) : [...new Set(visibleSj().flatMap(availableGrades))].sort((a,b)=>a-b);
    document.getElementById('navGrades').hidden = !grades.length;
    menu.innerHTML = grades.map(g => {
      const dest = !sj ? 'sinf/'+g : sj.native ? 'g'+g : 's/'+sj.id+'/'+g;
      const name = sj ? GL(sj,g) : L3(g+'-sinf',g+' класс','Grade '+g);
      // umumiy menyu: har sinf bir xil rangda, ostida shu sinfda nechta fan borligi (kimyo menyusi o'z sinf ranglarini saqlaydi)
      const n = sj ? 0 : visibleSj().filter((x) => availableGrades(x).includes(g)).length;
      const sub = sj ? SN(sj) : L3(n + ' ta fan', 'Предметов: ' + n, n + (n === 1 ? ' subject' : ' subjects'));
      return `<a href="#${dest}" data-nav="${dest}"><span class="zk-ngrp-n${sj ? ' g' + g : ''}">${String(g).padStart(2,'0')}</span><span class="zk-ngrp-t"><b>${name}</b><small>${sub}</small></span></a>`;
    }).join('');
    const mobile = document.getElementById('mobileGradesMenu');
    if (mobile) {
      document.getElementById('mobileGradesToggle').hidden = !grades.length;
      mobile.querySelectorAll('a').forEach(a => a.remove());
      for (const link of menu.querySelectorAll('a')) {
        const item = link.cloneNode(false);
        item.innerHTML = `<span class="zk-grade-pill">${link.querySelector('.zk-ngrp-n').textContent}</span><span>${link.querySelector('b').textContent}</span><span class="zk-arrow">›</span>`;
        mobile.append(item);
      }
    }
  }
  function gradeSubjects(g) {
    const has = [...new Set(visibleSj().flatMap(availableGrades))];
    if (!has.includes(g) && has.length === 1) { location.replace('#sinf/' + has[0]); return; } // o'quvchi — o'z sinfi
    app.innerHTML = `<div class="page-h zk-gradeh"><div class="wrap"><div class="crumbs"><a href="#home">${t('nav_home')}</a> / ${L3(g+'-sinf', g+' класс', 'Grade '+g)}</div><h1>${L3(g+'-sinf fanlari', 'Предметы '+g+' класса', 'Grade '+g+' subjects')}</h1><p>${L3('Fanni tanlang va darsni boshlang.', 'Выберите предмет и начните урок.', 'Choose a subject and start a lesson.')}</p></div></div>
      <div class="wrap">${has.includes(g) ? `<div class="zk-sjgrid">${subjectCards(g)}</div>` : `<div class="panel tc-empty">${L3('Bu sinf uchun fanlar hali qo‘shilmagan.', 'Для этого класса предметы пока не добавлены.', 'No subjects for this grade yet.')} <a href="#fanlar">${L3('Barcha fanlar', 'Все предметы', 'All subjects')} →</a></div>`}</div>`;
  }
  function buildSubjMenu() {
    const m = document.getElementById('navSubjMenu'); if (!m || !window.ZKSubjects) return;
    const vis = visibleSj(); m._k = vis.map((x) => x.id).join() + lang;
    m.innerHTML = vis.map((sj) => `<a href="${sj.native ? sj.home : '#s/' + sj.id}" data-nav="fanlar"><span class="zk-ngrp-n zk-sj-n zk-sj-n-line" style="--sj:${sj.color}" aria-hidden="true">${SJI(sj.id)}</span><span class="zk-ngrp-t"><b>${SN(sj)}</b><small>${sj.glabels ? GR(sj) : `${gradeRange(sj)}-${L3('sinf', 'класс', 'grade')}`}</small></span></a>`).join('')
      + `<a href="#pick" data-nav="pick" class="zk-ngrp-pick"><span class="zk-ngrp-n" aria-hidden="true">⇄</span><span class="zk-ngrp-t"><b>${t('b_pick')}</b><small>${L3('Fan va sinfni tanlang', 'Выберите предмет и класс', 'Choose a subject and grade')}</small></span></a>`;
  }
  // O'quvchining sinfi (profil: "7A" → 7). Xodim yoki sinfi noma'lum — null (sinf tanlanadi)
  // Fan bo'yicha darslik darajasi (admin belgilaydi, settings/site.levels): masalan «5-SINF → rus tili 3-sinf darsligi»
  function myGrade(id) {
    const u = window.ZKAuth && ZKAuth.user; if (!u || u.role !== 'student') return null;
    if (id) { let L = null; try { L = JSON.parse((ZKAuth.site && ZKAuth.site.levels) || '{}'); } catch (e) { } const r = L && L[u.cls || ''] && L[u.cls || ''][id]; if (r === 'all') return null; const x = +r; if (x >= 1 && x <= 11) return x; }
    const g = parseInt(String(u.cls || ''), 10); return g >= 1 && g <= 11 ? g : null;
  }
  const sjPick = {}; // xodim tanlagan sinf (fan bo'yicha)
  // Fan oynasi: faqat bitta (tanlangan) sinf ko'rinadi. O'quvchi — o'z sinfi; xodim — sinfni tanlaydi.
  function subjectPage(id, gArg) {
    const sj = SJ().get(id);
    if (!sj) { location.replace('#fanlar'); return; }
    if (!pickable().includes(id)) { location.replace('#' + (pickable()[0] === 'chem' ? 'home' : 's/' + pickable()[0])); return; } // boshqa fan o'qituvchiga ko'rinmaydi
    const mine = myGrade(id);
    if (sj.native) { location.replace(mine >= 6 && mine <= 8 ? `#g${mine}` : '#g6'); return; }
    const uz = lang === 'uz', withBook = sj.grades.filter((g) => SJ().books(id, g).length);
    const g = mine || gArg || sjPick[id] || withBook[0] || sj.grades[0];
    if (!mine) sjPick[id] = g;
    const bs = SJ().books(id, g);
    // Sinflar ikki guruhda: boshlang'ich (1–4) va yuqori (5–11, A/B/C darajalar)
    const pick1 = (gs) => gs.map((x) => `<a href="#s/${id}/${x}" class="${x === g ? 'on' : ''}${SJ().books(id, x).length ? '' : ' off'}" ${x === g ? 'aria-current="page"' : ''}>${SJ().glabel(id, x, lang, true)}</a>`).join('');
    const stG = ['pri', 'up'].map((k) => [k, sj.grades.filter((x) => SJ().stage(id, x) === k)]).filter(([, l]) => l.length);
    const picker = mine ? '' : stG.length > 1 ? `<div class="zk-stgs">${stG.map(([k, l]) => `<div class="zk-stg"><span class="zk-stg-l" id="stg-${k}">${SJ().stageName(k, lang)}</span><div class="seg zk-sjpick" role="group" aria-labelledby="stg-${k}">${pick1(l)}</div></div>`).join('')}</div>`
      : `<div class="zk-stgs"><div class="zk-stg"><span class="zk-stg-l" id="stg-one">${SJ().stageName(stG[0] ? stG[0][0] : 'up', lang)}</span><div class="seg zk-sjpick" role="group" aria-labelledby="stg-one">${pick1(sj.grades)}</div></div></div>`;
    let curSet = '', nDone = 0, nAll = 0;
    const parts = bs.map((b) => {
      let html = `<section class="zk-sjbook" id="zkbook-${b.part}"><h2>${esc(b.title)}</h2>`;
      b.topics.forEach((tp, i) => {
        const n = i + 1, u = (b.units || []).find((x) => x.from === n);
        if (u) html += `<h3 class="zk-sjunit">${esc(uz ? u.t.uz : u.t.orig)}${uz && u.t.orig !== u.t.uz ? ` <small>${esc(u.t.orig)}</small>` : ''}</h3>`;
        const lk = window.ZKAuth && !ZKAuth.canPaid(id) && !ZKSub.lessonOpen(false, gnum(b, n), freeN());
        const done = sjBest(`${id}-${g}-${b.part}-${n}`) >= 70, isCur = !done && !curSet && !lk; if (isCur) curSet = `#s/${id}/${g}/${b.part}/${n}`; if (done) nDone++; nAll++;
        html += `<a class="zk-sjtopic${lk ? ' locked' : ''}${done ? ' done' : ''}${isCur ? ' cur' : ''}" href="#s/${id}/${g}/${b.part}/${n}" style="--sj:${sj.color}"><span class="n">${gnum(b, n)}</span><span class="tt"><b>${esc(tp.t)}${lk ? lockIc : ''}${sjBest(`${id}-${g}-${b.part}-${n}`) >= 70 ? ' <span class="zk-sjstar" aria-label="' + L3('test topshirilgan', 'тест пройден', 'quiz passed') + '">⭐</span>' : ''}</b>${(tp[lang] || tp.uz) && (tp[lang] || tp.uz) !== tp.t ? `<small>${esc(tp[lang] || tp.uz)}</small>` : ''}</span></a>`;
      });
      return html + '</section>';
    }).join('') || `<div class="panel tc-empty zk-sjsoon">${L3(`${GL(sj, g)} uchun ${SN(sj).toLowerCase()} darsligi tez orada qo‘shiladi.`, `Учебник «${SN(sj)}» (${GL(sj, g)}) скоро появится.`, `The ${SN(sj)} textbook (${GL(sj, g)}) is coming soon.`)}${!mine && withBook.length ? `<div class="zk-ready"><span>${L3('Hozir tayyor:', 'Уже доступно:', 'Available now:')}</span>${withBook.map((x) => `<a class="btn sec sm" href="#s/${id}/${x}">${GL(sj, x)}</a>`).join('')}</div>` : ''}</div>`;
    if (id === 'info' && uz && bs.length) return infoPage(g, parts, curSet, bs, nAll);
    const curT = (() => { const mm = curSet.match(/\/(\d+)\/(\d+)$/); if (!mm) return null; const bb = bs.find((x) => x.part === +mm[1]); const tt = bb && bb.topics[+mm[2] - 1]; return tt ? { t: tt.t, n: gnum(bb, +mm[2]) } : null; })();
    const todayH = window.ZKFx ? ZKFx.today({ sj: { id, color: sj.color, name: SN(sj), ic: SJI(sj.id, 1.8) }, g: GL(sj, g), next: curSet ? { h: curSet, t: curT ? curT.t : '', n: curT ? curT.n : 0 } : null, done: nDone, all: nAll }) : '';
    const pct = nAll ? Math.round(nDone / nAll * 100) : 0;
    const ringP = nAll ? `<div class="zk-sjring" role="img" aria-label="${L3(`${nDone} / ${nAll} mavzu tugatilgan`, `Пройдено тем: ${nDone} из ${nAll}`, `${nDone} of ${nAll} topics done`)}"><svg viewBox="0 0 190 190" aria-hidden="true"><circle class="tr" cx="95" cy="95" r="86"/><circle class="fg" cx="95" cy="95" r="86" style="stroke-dashoffset:${(540 * (1 - pct / 100)).toFixed(1)}"/></svg><div><b>${nDone}/${nAll}</b><small>${L3('mavzu tugatildi', 'тем пройдено', 'topics done')}</small></div></div>` : '';
    app.innerHTML = `<div class="page-h zk-sjhead" style="--sj:${sj.color}" data-kino-tint="${sj.color}"><div class="wrap"><div class="zk-sjhero"><div><div class="crumbs"><a href="#home">${t('nav_home')}</a> / ${SN(sj)}</div>
      <h1><span class="zk-sj-ic zk-sj-ic-line" aria-hidden="true">${SJI(sj.id, 1.8)}</span> ${SN(sj)} · <span class="zk-nw">${GL(sj, g)}</span></h1><p>${L3('Har bir mavzu: darslik sahifalari, dars mazmuni va test.', 'Каждая тема: страницы учебника, содержание урока и тест.', 'Each topic: textbook pages, the lesson and a quiz.')} <a class="zk-chg" href="#pick">⇄ ${t('b_pick')}</a></p><p class="zk-sjact">${curSet ? `<a class="btn pri zk-sjgo" href="${curSet}">${nDone ? L3('Davom ettirish', 'Продолжить', 'Continue') : L3('Boshlash', 'Начать', 'Start')}</a>` : ''}${bs.length ? `<a class="btn sm${curSet ? ' ghost' : ' pri'}" href="#s/${id}/${g}/test">✅ ${L3('Testlar markazi', 'Центр тестов', 'Test centre')}</a>` : ''}</p>${picker}</div>${ringP}</div></div></div>
      <div class="wrap" id="sjSoon"></div>${todayH}<div class="wrap" style="padding-bottom:48px">${bs.length > 1 ? `<nav class="zk-sjparts" aria-label="${L3('Darslik qismlari', 'Части учебника', 'Textbook parts')}">${bs.map((b) => `<button type="button" data-part="${b.part}"><b>${b.part}-${L3('qism', 'часть', 'part')}</b><small>${gnum(b, 1)}–${gnum(b, b.topics.length)}</small></button>`).join('')}</nav>` : ''}${parts}</div>`;
    if (window.ZKFx) ZKFx.wireToday(app);
    if (bs.length) sjSoon(sj, bs);
    app.querySelectorAll('.zk-sjparts button').forEach((x) => (x.onclick = () => { const el = document.getElementById('zkbook-' + x.dataset.part); if (el) el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }));
  }
  function infoPage(g, parts, curSet, bs, total) {
    const subj = SJ().get('info'),
      grades = availableGrades(subj),
      last = window.XP?.s?.ls?.info;
    const recent = last?.h?.startsWith('#s/info/' + g + '/') && /^#s\/info\/\d+\/\d+\/\d+$/.test(last.h);
    const dest = recent ? last.h : curSet || '#s/info/' + g + '/1/1';
    const path = dest.split('/'),
      topic = bs.find((b) => b.part == +path[3])?.topics[+path[4] - 1];
    const count = (b) => b.reduce((sum, x) => sum + x.topics.length, 0);
    const icon = (d) =>
      `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="${d}"/></svg>`;
    const symbols = [
      'M2 12Q12 -2 22 12Q12 26 2 12ZM15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0',
      'M5 3h14v18H5zM8 8h8M8 12h8M8 16h4',
      'M3 4h18v13H3zM8 21h8M12 17v4',
      'M9 3h6v5H9zM12 8v4M5 16v-4h14v4M2 16h6v5H2zM16 16h6v5h-6z',
      'M2 5h20v14H2zM6 9h1m3 0h1m3 0h1m3 0h1M7 15h10',
      'M4 4h16v16H4zM4 9h16M4 14h16M10 4v16',
      'M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16',
      'M8 6h8q4 0 5 6l1 6q-1 4-6-2H8q-5 6-6 2l1-6q1-6 5-6M6 11h4M8 9v4M16 10h.1M18 12h.1',
    ];
    const colors = ['#61ddff', '#b99cff', '#64e8ba', '#ffba75', '#f88ec3', '#80baff', '#63edff', '#ffcf72'];
    const card = grades
      .map((n) => {
        const b = SJ().books('info', n),
          m = count(b),
          d = b.reduce(
            (s, k) => s + k.topics.filter((_, i) => sjBest('info-' + n + '-' + k.part + '-' + (i + 1)) >= 70).length,
            0,
          );
        return `<a class="it-grade" style="--accent:${colors[n - 1]}" href="#s/info/${n}" ${g === n ? 'aria-current="page"' : ''}><b>${GL(subj, n)}</b>${icon(symbols[n - 1])}<span>${m} mavzu · ${d} ta bajarildi</span><i><u style="width:${(100 * d) / m}%"></u></i></a>`;
      })
      .join('');
    app.innerHTML = `<div class="it zk-sjhead" data-kino-tint="#2874ff"><div class="wrap">
   <div class="it-top"><div><div class="it-bread"><a href="#home">Bosh sahifa</a>　/　<a href="#fanlar">Fanlar</a>　/　${g}-sinf</div>
   <h1>Informatika</h1>
   <a class="it-next" href="${dest}"><i>${path[4]}</i><span><small>${recent ? 'Oxirgi dars' : 'Navbatdagi dars'} · ${g}-sinf</small><b>${esc(topic?.t || 'Mavzular')}</b></span><strong>${recent ? 'Davom etish' : 'Boshlash'}　→</strong></a></div>
   <div class="it-art"><svg viewBox="0 0 550 270" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
  <linearGradient id="edge" x2=".7" y2="1"><stop stop-color="#b7faff"/><stop offset=".4" stop-color="#438df5"/><stop offset="1" stop-color="#5e49de"/></linearGradient>
  <linearGradient id="scr" x2="1" y2=".8"><stop stop-color="#11264d"/><stop offset="1" stop-color="#092046"/></linearGradient>
  <linearGradient id="kb" x2=".9" y2="1"><stop stop-color="#79eaff"/><stop offset=".4" stop-color="#4270d8"/><stop offset="1" stop-color="#182961"/></linearGradient>
  <pattern id="keys" width="16" height="9" patternUnits="userSpaceOnUse"><rect x="1" y="1" width="14" height="7" rx="2" fill="#101f50" stroke="#7faaff" stroke-width=".5"/></pattern>
  <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#82ceff" opacity=".32"/></pattern>
  </defs>
  <rect x="12" y="18" width="524" height="232" fill="url(#dots)"/>
  <g transform="translate(126 56) skewY(-7)">
  <rect x="5" y="-3" width="266" height="159" rx="12" fill="#5063b4" stroke="#b6e8ff"/>
  <rect width="267" height="158" rx="12" fill="#091b48" stroke="url(#edge)" stroke-width="3"/>
  <rect x="9" y="9" width="249" height="139" rx="6" fill="url(#scr)"/>
  <path d="M10 30H257M40 30V148" stroke="#244371"/>
  <circle cx="22" cy="20" r="3" fill="#ff838c"/><circle cx="33" cy="20" r="3" fill="#ffd15b"/><circle cx="44" cy="20" r="3" fill="#51ecb1"/>
  <g font-family="monospace" font-size="11" fill="#7098c7"><text x="103" y="23">zukko.html</text><text x="23" y="51">1<tspan x="23" dy="19">2</tspan><tspan x="23" dy="19">3</tspan><tspan x="23" dy="19">4</tspan><tspan x="23" dy="19">5</tspan></text></g>
  <g stroke-linecap="round" stroke-width="6"><path stroke="#be94ff" d="M56 47h45M56 124h38M132 85h50"/><path stroke="#48e5ee" d="M76 66h54M94 85h24M76 104h57"/><path stroke="#518aff" d="M112 47h53M146 104h43M144 66h67"/><path stroke="#fec177" d="M196 85h28"/></g>
  <path d="M106 116v15" stroke="#88faff" stroke-width="2" class="it-cursor"/>
  <path d="M0 154H266L339 204V211Q339 216 332 216H78L0 161Z" fill="#122766" stroke="#608df5"/>
  <path d="M0 154H266L339 204Q341 209 333 209H78Z" fill="url(#kb)" stroke="#92deff"/>
  <g transform="translate(22 158) skewX(54)"><rect width="224" height="35" fill="url(#keys)" rx="3"/><rect x="78" y="37" width="65" height="11" fill="#5688d9" stroke="#98ceff" rx="2"/></g></g>
  <g class="it-float" transform="translate(47 78) rotate(-9)"><rect width="102" height="77" rx="20" fill="#1f4cac" stroke="#67dfff" stroke-width="2"/><path d="M30 26L17 39L30 51M72 26L85 39L72 51M57 19L44 58" stroke="#aafaff" stroke-width="7" fill="none" stroke-linejoin="round" stroke-linecap="round"/></g>
  <g class="it-float" style="animation-delay:-2s" transform="translate(404 50) rotate(10)"><rect width="82" height="65" rx="16" fill="#5844bc" stroke="#beabff" stroke-width="2"/><text x="41" y="44" text-anchor="middle" font-family="monospace" font-size="34" font-weight="bold" fill="white">{ }</text></g>
  <path fill="#65edff" d="M83 183l5 13 13 5-13 5-5 13-5-13-13-5 13-5zM452 127l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
  </svg>
  </div></div>
   <div class="it-summary"><div class="it-counts">${[
     [grades.length, 'Sinf'],
     [grades.reduce((s, n) => s + count(SJ().books('info', n)), 0), 'Jami mavzu'],
     [total, g + '-sinf mavzulari'],
   ]
     .map(([v, k]) => `<div><b>${v}</b>${k}</div>`)
     .join('')}</div>${homeGoal()}</div>
   <div class="it-title"><h2>Sinfingizni tanlang</h2><span>${g}-sinf tanlangan</span></div>
   <div class="it-grid">${card}</div>
   <div class="it-title"><h2>Amaliyot</h2><span>${g}-sinf</span></div>
   <div class="it-tools">${[
     ['robot', 'Kod laboratoriyasi', 'Robotni manzilga olib boring', symbols[6]],
     ['pc', 'Virtual kompyuter', 'Qurilma va uning vazifasini toping', symbols[2]],
     ['quiz', 'Tezkor test', '5 savol bilan bilimingizni sinang', symbols[1]],
   ]
     .map(
       ([id, title, desc, d]) =>
         `<button data-it="${id}">${icon(d)}<span><b>${title}</b><small>${desc}</small></span>↗</button>`,
     )
     .join('')}</div>
   <div class="it-title"><h2>${g}-sinf darslari</h2><a href="#s/info/${g}/test">Testlar markazi →</a></div>
   <div class="it-books">${parts}</div></div>
   <dialog id="it-lab" aria-labelledby="it-title"><form method="dialog"><button aria-label="Yopish">×</button></form><div id="it-body"></div></dialog></div>`;
    const modal = app.querySelector('#it-lab'),
      body = app.querySelector('#it-body');
    app.querySelectorAll('[data-it]').forEach(
      (btn) =>
        (btn.onclick = () => {
          modal.showModal();
          if (btn.dataset.it === 'robot') {
            body.innerHTML = `<h2 id="it-title">Kod laboratoriyasi</h2><p>Robotni ko‘k katakdan yulduzga olib boring. Har qatorda bitta yo‘nalish va qadam sonini yozing. Qizil kataklardan chetlab o‘ting.</p><div class="it-task"><div id="it-board"></div><div><label>Buyruqlar<textarea spellcheck="false" rows="5">o‘ng 2\npast 1</textarea></label><small>o‘ng · chap · yuqori · past</small></div></div><p role="status">Boshlanish nuqtasi — yuqori chap burchak.</p><button class="it-go">▶　Ishga tushirish</button>`;
            const board = body.querySelector('#it-board'),
              msg = body.querySelector('[role=status]'),
              run = body.querySelector('.it-go'),
              ta = body.querySelector('textarea');
            let walls = [3, 6, 8, 11, 15, 18, 21],
              seen = [];
            function draw(pos) {
              board.innerHTML = Array.from(
                { length: 25 },
                (_, i) =>
                  '<i class="' +
                  (i === pos ? 'bot' : walls.includes(i) ? 'wall' : seen.includes(i) ? 'visited' : '') +
                  '">' +
                  (i === pos ? '◆' : i === 24 ? '★' : walls.includes(i) ? '×' : '') +
                  '</i>',
              ).join('');
            }
            draw(0);
            run.onclick = async () => {
              const moves = [],
                dirs = { ong: [1, 0], chap: [-1, 0], yuqori: [0, -1], past: [0, 1] };
              for (const line of ta.value.trim().toLowerCase().split(/\n/)) {
                const m = line
                  .trim()
                  .replace(/['‘’ʻʼ]/g, '')
                  .match(/^(ong|chap|yuqori|past)\s+([1-4])$/);
                if (!m) {
                  msg.textContent = 'Yo‘nalish va 1–4 oralig‘idagi sonni yozing. Masalan, past 2.';
                  return;
                }
                for (let i = 0; i < +m[2]; i++) moves.push(dirs[m[1]]);
                if (moves.length > 48) {
                  msg.textContent = '48 qadamdan oshmang.';
                  return;
                }
              }
              let x = 0,
                y = 0;
              seen = [0];
              draw(0);
              run.disabled = ta.disabled = true;
              try {
                for (const [dx, dy] of moves) {
                  await new Promise((r) => setTimeout(r, 230));
                  if (!modal.isConnected || !modal.open || !board.isConnected) return;
                  x += dx;
                  y += dy;
                  const n = 5 * y + x;
                  if (x < 0 || y < 0 || x > 4 || y > 4 || walls.includes(n)) {
                    msg.textContent = 'To‘siq yoki chegara! ' + seen.length + '-qadamni tekshiring.';
                    return;
                  }
                  seen.push(n);
                  draw(n);
                  msg.textContent = seen.length - 1 + '-qadam';
                }
                msg.textContent =
                  x === 4 && y === 4 ? 'Barakalla! Robot manzilga yetdi.' : 'Yulduzga yetish uchun yana buyruq qo‘shing.';
              } finally {
                run.disabled = ta.disabled = false;
              }
            };
            return;
          }
          const pc = btn.dataset.it === 'pc';
          const qs = pc
            ? [
                ['Matn kiritish', 'Klaviatura', 'Monitor', 'Printer'],
                ['Tasvirni ekranda ko‘rsatish', 'Monitor', 'Mikrofon', 'Sichqoncha'],
                ['Hisoblash amallarini bajarish', 'Protsessor', 'Klaviatura', 'Karnay'],
                ['Fayllarni uzoq muddat saqlash', 'SSD', 'Tezkor xotira', 'Skaner'],
              ]
            : g <= 4
              ? [
                  ['Qaysi biri axborot manbai?', 'Kitob', 'Bo‘sh quti', 'Bo‘sh varaq'],
                  ['Matnni nima bilan yozamiz?', 'Klaviatura', 'Karnay', 'Printer'],
                  ['Ovoz chiqaruvchi qurilma qaysi?', 'Karnay', 'Monitor tagligi', 'Sichqoncha'],
                  ['Rasmni qog‘ozga nima chiqaradi?', 'Printer', 'Mikrofon', 'Klaviatura'],
                  ['Parolni kimga berish mumkin?', 'Begonalarga berilmaydi', 'Har kimga', 'Internetdagi do‘stga'],
                ]
              : [
                  ['1 bayt necha bit?', '8', '4', '16'],
                  ['Nusxalash tugmalari qaysi?', 'Ctrl + C', 'Ctrl + V', 'Ctrl + X'],
                  ['Elektron jadval formulasi qaysi belgi bilan boshlanadi?', '=', '@', '?'],
                  ['HTML da eng yuqori darajadagi sarlavha tegi qaysi?', 'h1', 'p', 'img'],
                  ['Algoritm nima?', 'Aniq amallar ketma-ketligi', 'Fayl nomi', 'Kompyuter qurilmasi'],
                ];
          let idx = 0,
            score = 0;
          function show() {
            body.innerHTML = '<h2 id="it-title">' + (pc ? 'Virtual kompyuter' : 'Tezkor test') + '</h2>';
            if (idx === qs.length) {
              body.innerHTML +=
                '<p>Natija — ' +
                score +
                ' / ' +
                idx +
                ' (' +
                Math.round((100 * score) / idx) +
                '%)</p><button class="it-go">Qayta sinash</button>';
              body.querySelector('button').onclick = () => {
                idx = score = 0;
                show();
              };
              return;
            }
            const [q, ...choices] = qs[idx];
            body.innerHTML +=
              '<small>' +
              (idx + 1) +
              ' / ' +
              qs.length +
              '</small><h3>' +
              q +
              '</h3>' +
              (pc ? '<p>Bu vazifani qaysi qurilma bajaradi?</p>' : '');
            const right = choices[0];
            for (let i = choices.length - 1; i > 0; i--) {
              let j = Math.floor(Math.random() * (i + 1));
              [choices[i], choices[j]] = [choices[j], choices[i]];
            }
            choices.forEach((txt) => {
              const b = document.createElement('button');
              b.textContent = txt;
              b.className = 'it-option';
              body.append(b);
              b.onclick = () => {
                const ok = txt === right;
                if (ok) score++;
                body.querySelectorAll('button').forEach((el) => {
                  el.disabled = true;
                  if (el.textContent === right) el.style.borderColor = '#55eab8';
                });
                const feedback = document.createElement('p');
                feedback.textContent = ok ? 'To‘g‘ri!' : 'To‘g‘ri javob — ' + right;
                body.append(feedback);
                const next = document.createElement('button');
                next.className = 'it-go';
                next.textContent = idx === qs.length - 1 ? 'Natijani ko‘rish' : 'Keyingi savol →';
                next.onclick = () => {
                  idx++;
                  show();
                };
                body.append(next);
              };
            });
          }
          show();
        }),
    );
  }

  function subjectGrade(id, g) { return subjectPage(id, g); }
  // Mavzu sahifasi (1-bosqich): nomi, bo'limi, sahifalari. Darslik sahifalari va so'zlar Firebase'dan — keyingi bosqichda.
  // Mavzu sahifasi — kimyo darsi kabi: "Darslik / Dars mazmuni / Test". Mazmun va sahifalar Firebase'da (firestore.rules: bepul mavzu, obuna, xodim).
  // Avval darslik sahifalari ochiladi, keyin dars mazmuni (foydalanuvchi talabi, 2026-12-23). Sahifasi yuklanmagan darslikda — darrov dars mazmuni.
  const SJT = ['pages', 'content', 'quiz'];
  let sjTab = 'pages', sjLast = null;
  const sjSpeech = { eng: 'en-GB', rus: 'ru-RU', math: 'en-GB', tur: 'tr-TR' };
  // Mavzu raqami kitobdagidek: 2-qism 51-mavzudan boshlanadi (book.first). Bepul mavzular — shu raqam bo'yicha (faqat 1-qism boshi)
  const gnum = (b, n) => (b && b.first ? b.first : 1) + n - 1;
  // Eng yaxshi natija foizda (0–100); eski 5 savollik natijalar (0–5) foizga aylantiriladi. ⭐ — 70% va undan yuqori
  // Mavzu natijasi (%): shu qurilmadagi (zk_sjp) va hisobga saqlangan (zk_prog.S, 0–10 ball) natijaning kattasi —
  // o'quvchi boshqa qurilmadan kirganda ham tugatgan mavzulari ko'rinadi
  const sjBest = (k, v) => { try { const o = JSON.parse(localStorage.getItem('zk_sjp') || '{}'); const loc = o[k] == null ? null : (o[k] <= 5 ? o[k] * 20 : o[k]), acc = XPok() && XP.s && XP.s.S ? XP.s.S[String(k).slice(0, 60)] : null; const cur = loc == null && acc == null ? null : Math.max(loc || 0, (Number(acc) || 0) * 10); if (v == null) return cur; if (!(cur >= v)) { o[k] = v; localStorage.setItem('zk_sjp', JSON.stringify(o)); } } catch (e) { } return null; };
  function sjSay(txt, lng) {
    try { if (!window.speechSynthesis || !txt) return false; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(String(txt)); u.lang = lng; u.rate = 0.85; speechSynthesis.speak(u); return true; } catch (e) { return false; }
  }
  // ---------- Talaffuz yozuvlari: audio/<fan>-<sinf>-<qism>-<mavzu> { c: { kalit: "data:audio/..." } } ----------
  // Admin yoki shu fan o'qituvchisi so'z/gapni o'z ovozi bilan yozadi; o'quvchi 🔊 da shu yozuvni eshitadi (qurilma ovozi kerak emas).
  const sjAudioCache = {};
  const auKey = (t) => { let h = 0x811c9dc5; const x = String(t || '').trim().toLowerCase(); for (let i = 0; i < x.length; i++) { h ^= x.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return 'k' + h.toString(36); };
  const auDoc = (sj, b, n) => `${sj.id}-${b.grade}-${b.part}-${n}`;
  async function loadSjAudio(sj, b, n) {
    const k = auDoc(sj, b, n); if (sjAudioCache[k]) return sjAudioCache[k];
    const B = window.ZKAuth && ZKAuth.backend; let c = {};
    try { const d = B && await B.get('audio', k); c = (d && d.c && typeof d.c === 'object') ? d.c : {}; } catch (e) { c = {}; }
    return (sjAudioCache[k] = c);
  }
  let auPlayer = null;
  function playClip(src) {
    try { if (window.speechSynthesis) speechSynthesis.cancel(); if (auPlayer) auPlayer.pause(); auPlayer = new Audio(src); const pr = auPlayer.play(); if (pr && pr.catch) pr.catch(() => {}); return true; } catch (e) { return false; }
  }
  // Qurilmada shu tilning ovozi bormi: true / false / null (ro'yxat hali yuklanmagan). Yo'q bo'lsa — noto'g'ri talaffuz o'rniga 🔊 yashiriladi
  function hasVoice(lng) {
    try { const v = window.speechSynthesis ? speechSynthesis.getVoices() : []; if (!v || !v.length) return null; const p = String(lng || '').slice(0, 2).toLowerCase(); return v.some((x) => String(x.lang || '').toLowerCase().startsWith(p)); } catch (e) { return false; }
  }
  const canRec = (sj) => { const u = window.ZKAuth && ZKAuth.user; if (!u) return false; return u.role === 'admin' || (u.role === 'teacher' && (Array.isArray(u.subjects) ? u.subjects : ['chem']).includes(sj.id)); };
  const recOk = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  const recMime = () => { try { return ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus'].find((m) => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) || ''; } catch (e) { return ''; } };
  let sjAuto = '';
  function subjectTopic(id, g, part, n, tab, redraw) {
    { const mine = myGrade(id); if (mine && mine !== g) return subjectPage(id); }
    const sj = SJ().get(id); const b = SJ().book(id, g, part); const tp = b && b.topics[n - 1]; if (!tp) return subjectGrade(id, g);
    const key = `${id}-${g}-${part}-${n}`;
    const first = !tab && (sjLast !== key || sjAuto === key); // mavzu endi ochildi, tab hali tanlanmagan (yuklanish paytida qayta chizilsa ham)
    sjAuto = first ? key : '';
    if (!tab) tab = first ? 'pages' : sjTab;
    if (!SJT.includes(tab)) tab = 'pages';
    sjLast = key; sjTab = tab;
    const uz = lang === 'uz'; const unit = (b.units || []).filter((x) => x.from <= n).pop();
    const base = `#s/${id}/${g}/${part}/`, nT = b.topics.length;
    const prev = n > 1 ? b.topics[n - 2] : null, next = n < nT ? b.topics[n] : null;
    const sub = (x) => { const v = x[lang] || x.uz; return v && v !== x.t ? v : ''; };
    const gn = gnum(b, n), open = !window.ZKAuth || ZKAuth.canPaid(id) || ZKSub.lessonOpen(false, gn, freeN());
    const best = sjBest(key);
    if (open && window.XP && XP.setLast) XP.setLast(id, { h: `#s/${id}/${g}/${part}/${n}`, t: tp.t, n: gn });
    const TL = { content: ['📘', L3('Dars mazmuni', 'Содержание урока', 'Lesson')], pages: ['📖', L3('Darslik', 'Учебник', 'Textbook')], quiz: ['✅', L3('Test', 'Тест', 'Quiz')] };
    const ti = SJT.indexOf(tab);
    const navl = b.topics.map((x, i) => { const lk = window.ZKAuth && !ZKAuth.canPaid(id) && !ZKSub.lessonOpen(false, gnum(b, i + 1), freeN()); return `<a href="${base}${i + 1}" class="${i + 1 === n ? 'on' : ''}"><i>${gnum(b, i + 1)}</i>${esc(x.t)}${lk ? lockIc : ''}</a>`; }).join('');
    const col = sj.color, ucv = `--uc:${col};--uc-on:${onCol(col)};--sj:${col}`;
    app.innerHTML = `<div class="lesson-top zk-sjlesson" style="${ucv}" data-kino-tint="${col}"><div class="wrap">
        <div class="crumbs" style="color:var(--muted)"><a href="#home">${t('nav_home')}</a> / <a href="#s/${id}/${g}">${SN(sj)} · ${GL(sj, g)}</a>${SJ().books(id, g).length > 1 ? ` / ${b.part}-${L3('qism', 'часть', 'part')}` : ''} / ${gn}</div>
        <div class="lhead"><h1><span class="zk-sr">${L3(gn + '-mavzu: ', 'Тема ' + gn + ': ', 'Topic ' + gn + ': ')}</span><span class="lnum" aria-hidden="true" style="background:${col};color:${onCol(col)}">${gn}</span>${esc(tp.t)}${best >= 70 ? ' <span class="zk-sjstar" title="' + L3('Test topshirildi', 'Тест пройден', 'Quiz passed') + '">⭐</span>' : ''}</h1>
          <div class="lnav">${prev ? `<a class="lnb" href="${base}${n - 1}" aria-label="${t('prev')}">‹</a>` : '<span class="lnb off">‹</span>'}<span class="lpos"><b>${gn}</b> / ${gnum(b, nT)}</span>${next ? `<a class="lnb" href="${base}${n + 1}" aria-label="${t('next')}">›</a>` : '<span class="lnb off">›</span>'}</div></div>
        ${sub(tp) ? `<p class="zk-sjsub">${esc(sub(tp))}</p>` : ''}
        <div class="tabs" role="tablist" style="--tn:${SJT.length}"><span class="tthumb" aria-hidden="true" style="--ti:${ti};--tp:${ti}"></span>${SJT.map((k) => `<button data-tab="${k}" role="tab" id="ltab-${k}" aria-controls="lpanel" aria-selected="${tab === k}" tabindex="${tab === k ? 0 : -1}" class="${tab === k ? 'on' : ''}"><span aria-hidden="true">${TL[k][0]}</span> ${TL[k][1]}${k === 'quiz' ? ' <span class="cnt">10</span>' : ''}</button>`).join('')}</div>
      </div></div>
      <div class="wrap lesson-body" style="${ucv}">
        <div><div id="lpanel" role="tabpanel" aria-labelledby="ltab-${tab}"><div id="sjBody"></div></div>
          <div class="pn">${prev ? `<a href="${base}${n - 1}"><small>${t('prev')}</small>${esc(prev.t)}</a>` : '<span style="flex:1"></span>'}${next ? `<a class="r" href="${base}${n + 1}"><small>${t('next')}</small>${esc(next.t)}</a>` : '<span style="flex:1"></span>'}</div>
        </div>
        <aside class="side"><div class="panel"><h4 aria-level="2">📖 ${L3('Darslikda', 'В учебнике', 'In the textbook')}</h4><p class="zk-sjref">${unit ? esc(uz ? unit.t.uz : unit.t.orig) + '<br>' : ''}${L3('sahifalar', 'страницы', 'pages')} ${tp.p.join(', ')}</p></div>
          ${window.ZKAuth && ZKAuth.user && ZKAuth.isStaff && ZKAuth.isStaff() ? `<div class="panel zk-sjcomp"><h4 aria-level="2">🏆 ${L3('Sinfga musobaqa', 'Соревнование для класса', 'Class challenge')}</h4><p class="tc-mut">${L3('Shu mavzu savollaridan 10 talik test tuziladi. Yuborgach, kim ko‘p to‘g‘ri va tez yechgani reytingda chiqadi.', 'Из вопросов этой темы составится тест из 10 вопросов. Рейтинг покажет, кто ответил верно и быстрее.', 'A 10-question test is built from this topic. The ranking shows who answered correctly and fastest.')}</p><button type="button" class="btn sm pri" id="sjComp">${L3('Test tuzib yuborish', 'Составить и отправить', 'Build and send')}</button></div><div class="panel zk-sjhw"><h4 aria-level="2">🏠 ${L3('Uy vazifasi', 'Домашнее задание', 'Homework')}</h4><p class="tc-mut">${L3('Darslik topshiriqlarini darsda va uyga bo‘lasiz (masalan, 4 tasi darsda, 2 tasi uyga). Saytdagi 10 ta mashq avtomatik baholanadi.', 'Разделите задания учебника на классные и домашние (например, 4 в классе, 2 дома). 10 упражнений на сайте проверяются автоматически.', 'Split textbook tasks into class and home work (e.g. 4 in class, 2 at home). 10 exercises on the site are graded automatically.')}</p><button type="button" class="btn sm sec" id="sjHw">${L3('Uy vazifasi berish', 'Задать на дом', 'Set homework')}</button></div>` : ''}
          <div class="panel"><h4 aria-level="2">📚 ${L3('Barcha mavzular', 'Все темы', 'All topics')}</h4><div class="navl">${navl}</div></div></aside>
      </div>`;
    const host = document.getElementById('sjBody');
    { const hb = document.getElementById('sjHw'); if (hb) hb.onclick = () => { try { sessionStorage.setItem('zk_hw_from', JSON.stringify({ subj: id, g, part, n, title: `${gn}. ${tp.t}`, ref: `#s/${id}/${g}/${part}/${n}` })); } catch (e) { } location.hash = '#exams'; }; }
    { const cb = document.getElementById('sjComp'); if (cb) cb.onclick = () => { try { sessionStorage.setItem('zk_ex_from', JSON.stringify({ subj: id, g, part, n, title: `${gn}. ${tp.t}`, ref: `#s/${id}/${g}/${part}/${n}` })); } catch (e) { } location.hash = '#exams'; }; }
    const goTab = (k, focus) => { subjectTopic(id, g, part, n, k); window.scrollTo({ top: 0 }); if (focus) { const nb = document.getElementById('ltab-' + k); if (nb) nb.focus({ preventScroll: true }); } };
    app.querySelectorAll('.tabs button').forEach((x) => (x.onclick = () => goTab(x.dataset.tab, true)));
    const tl = app.querySelector('.tabs[role=tablist]');
    if (tl) tl.onkeydown = (e) => {
      const bs = [...tl.querySelectorAll('[role=tab]')], cur = bs.indexOf(document.activeElement), i0 = cur >= 0 ? cur : ti;
      const j = { ArrowRight: i0 + 1, ArrowLeft: i0 - 1, Home: 0, End: bs.length - 1 }[e.key]; if (j == null) return;
      e.preventDefault(); e.stopPropagation(); const nb = bs[(j + bs.length) % bs.length]; bs.forEach((x) => (x.tabIndex = x === nb ? 0 : -1)); nb.focus();
    };
    { const on = app.querySelector('.navl a.on'), nl = on && on.closest('.navl'); if (on && nl) nl.scrollTop += on.getBoundingClientRect().top - nl.getBoundingClientRect().top - nl.clientHeight / 2; }
    if (!open) { host.innerHTML = paywall('lesson', sj); bindPaywall(); return; }
    if (tab === 'pages') { host.innerHTML = `<div class="panel"><div id="sjPages" class="zk-sjpages">${lazyBox()}</div></div>`; return loadSjPages(document.getElementById('sjPages'), sj, b, n, tp, first ? () => subjectTopic(id, g, part, n, 'content') : null); }
    host.innerHTML = `<div class="panel">${lazyBox()}</div>`;
    loadSjLesson(host, sj, b, n).then((Ls) => { if (Ls && host.isConnected) (tab === 'quiz' ? sjQuiz : sjContent)(host, sj, b, n, tp, Ls, key, redraw); });
  }
  // Darslik qismi saytga yuklanganmi: { pages, lessons }. Yuklangani eslab qolinadi, yuklanmagani har safar qayta so'raladi. Bilib bo'lmasa — null.
  const sjReadyCache = {};
  async function sjReady(sj, b) {
    const id = `${sj.id}-${b.grade}-${b.part}`; if (sjReadyCache[id]) return sjReadyCache[id];
    const B = window.ZKAuth && ZKAuth.user && ZKAuth.backend; if (!B) return null;
    try {
      const [p, l] = await Promise.all([B.get('contentIndex', id), B.get('lessonIndex', id)]);
      const r = { pages: !!p, lessons: !!(l && l.count) }; if (r.pages && r.lessons) sjReadyCache[id] = r; return r;
    } catch (e) { return null; }
  }
  const adminBooks = () => (window.ZKAuth && ZKAuth.user && ZKAuth.isAdmin() ? `<a class="btn sec sm" href="#admin">${L3('Admin panelidan yuklash', 'Загрузить в панели администратора', 'Upload in the admin panel')}</a>` : '');
  // Mavzuning darsi (content) yoki sahifalari (pages) yo'q: nima borligi aytiladi va o'sha joyga tugma beriladi
  async function sjMissing(box, sj, b, n, what) {
    if (!box) return;
    const other = what === 'pages' ? 'content' : 'pages', r = await sjReady(sj, b);
    if (!box.isConnected) return;
    const has = r && (other === 'pages' ? r.pages : r.lessons);
    box.className = 'zk-lazy zk-none';
    box.innerHTML = `<b>${what === 'pages' ? L3('Bu darslikning sahifalari hali yuklanmagan', 'Страницы этого учебника ещё не загружены', 'This textbook’s pages have not been uploaded yet') : L3('Bu mavzuning dars mazmuni hali yuklanmagan', 'Содержание этой темы ещё не загружено', 'This topic’s lesson has not been uploaded yet')}</b>
      <span>${has ? (other === 'pages' ? L3('Hozircha mavzuni darslik sahifalaridan o‘qing.', 'Пока читайте тему по страницам учебника.', 'For now, read the topic in the textbook pages.') : L3('Hozircha dars mazmunini o‘qing.', 'Пока читайте содержание урока.', 'For now, read the lesson.')) : L3('Tez orada qo‘shiladi. Hozircha boshqa fanni tanlang.', 'Скоро появится. Пока выберите другой предмет.', 'Coming soon. For now, choose another subject.')}</span>
      <div class="zk-none-a">${has ? `<button type="button" class="btn pri sm">${other === 'pages' ? L3('Darslikni ochish', 'Открыть учебник', 'Open the textbook') : L3('Darsni ochish', 'Открыть урок', 'Open the lesson')}</button>` : `<a class="btn sec sm" href="#fanlar">${L3('Fanlar', 'Предметы', 'Subjects')}</a>`}${adminBooks()}</div>`;
    const go = box.querySelector('button'); if (go) go.onclick = () => { subjectTopic(sj.id, b.grade, b.part, n, other); window.scrollTo({ top: 0 }); };
  }
  // Fan sahifasi: hali yuklanmagan qismlar haqida izoh; hech bir qismi tayyor bo'lmasa, «Boshlash» bo'sh darsga olib bormaydi
  async function sjSoon(sj, bs) {
    const host = document.getElementById('sjSoon'); if (!host) return;
    const rs = await Promise.all(bs.map((b) => sjReady(sj, b)));
    if (!host.isConnected || rs.includes(null)) return;
    const miss = bs.filter((b, i) => !rs[i].pages && !rs[i].lessons); if (!miss.length) return;
    const all = miss.length === bs.length, nums = miss.map((b) => b.part).join(', ');
    if (all) app.querySelectorAll('.zk-sjgo, .zk-sjact a[href$="/test"], a.zkt-go').forEach((x) => x.remove());
    host.innerHTML = `<div class="panel zk-soon" role="status"><div><b>${all ? L3('Bu darslik hali yuklanmagan', 'Этот учебник ещё не загружен', 'This textbook has not been uploaded yet') : L3(`${nums}-qism hali yuklanmagan`, `Ещё не загружены части: ${nums}`, `Not uploaded yet: part ${nums}`)}</b><span>${all ? L3('Mavzular ro‘yxati tayyor, sahifalar va darslar tez orada qo‘shiladi.', 'Список тем готов, страницы и уроки скоро появятся.', 'The topic list is ready; pages and lessons are coming soon.') : L3('Qolgan qismlar ochiq.', 'Остальные части открыты.', 'The other parts are open.')}</span></div><div class="zk-none-a">${all ? `<a class="btn sec sm" href="#fanlar">${L3('Boshqa fanlar', 'Другие предметы', 'Other subjects')}</a>` : ''}${adminBooks()}</div></div>`;
  }
  // Dars mazmuni Firebase'dan: lessons/<fan>-<sinf>-<qism>-<mavzu> (j — JSON matn; faqat admin yozadi)
  const sjLessonCache = {};
  async function loadSjLesson(host, sj, b, n) {
    const k = `${sj.id}-${b.grade}-${b.part}-${n}`;
    if (sjLessonCache[k]) return sjLessonCache[k];
    const B = window.ZKAuth && ZKAuth.backend;
    const msg = (h) => { host.innerHTML = `<div class="panel"><div class="zk-lazy">${h}</div></div>`; return null; };
    if (!B) return msg(L3('Dars mazmuni kirish bilan ochiladi.', 'Содержание урока открывается после входа.', 'Sign in to see the lesson.'));
    try {
      const d = await B.get('lessons', k);
      if (!host.isConnected) return null;
      if (!d || !d.j) { msg(''); sjMissing(host.querySelector('.zk-lazy'), sj, b, n, 'content'); return null; }
      const Ls = JSON.parse(d.j); return (sjLessonCache[k] = Ls);
    } catch (e) {
      if (!host.isConnected) return null;
      if (/permission/i.test((e && (e.code || e.message)) || '')) { host.innerHTML = paywall('lesson', sj); bindPaywall(); return null; }
      host.innerHTML = `<div class="zk-lazy zk-lazy-err" role="alert"><b>${L3('Dars yuklanmadi', 'Урок не загрузился', 'The lesson did not load')}</b><span>${L3('Internet aloqasini tekshiring.', 'Проверьте подключение к интернету.', 'Check your internet connection.')}</span><button type="button" class="btn sec">${L3('Qayta urinish', 'Повторить', 'Try again')}</button></div>`;
      host.querySelector('button').onclick = () => renderRoute();
      return null;
    }
  }
  const sjL = (o) => (o == null ? '' : typeof o === 'string' ? o : (o[lang] || o.uz || o.en || ''));
  const arr = (x) => (Array.isArray(x) ? x : []);
  function sjContent(host, sj, b, n, tp, Ls, key) {
    const sp = sjSpeech[sj.id] || 'en-GB', isLang = sj.id !== 'math' && sj.tongue !== 'uz', canSp = sj.tongue !== 'uz', ed = canSp && canRec(sj) && recOk();
    const say = (w) => !canSp ? '' : `<span class="zk-sayw" data-t="${esc(w)}"><button type="button" class="zk-say" data-say="${esc(w)}" aria-label="${esc(L3('Tinglash: ', 'Слушать: ', 'Listen: ') + w)}"><span aria-hidden="true">🔊</span></button>${ed ? `<button type="button" class="zk-rec" aria-label="${esc(L3('Ovoz yozish: ', 'Записать голос: ', 'Record: ') + w)}"><span aria-hidden="true">🎙</span></button>` : ''}</span>`;
    let h = '';
    if (Ls.goal) h += `<div class="keyq"><div class="ic">🎯</div><div><b>${L3('Bugun o‘rganamiz', 'Сегодня узнаем', 'Today we learn')}</b>${esc(sjL(Ls.goal))}</div></div>`;
    const sm = arr(Ls.summary && (Ls.summary[lang] || Ls.summary.uz));
    if (sm.length) h += `<div class="panel"><h3 aria-level="2">💡 ${t('main_ideas')}</h3><ul class="pts">${sm.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
    const ws = arr(Ls.words), ps = arr(Ls.phrases);
    if (ed && (ws.length || ps.length)) h += `<div class="note zk-recnote" id="sjRecNote">🎙 <b>${L3('Ovoz yozish', 'Запись голоса', 'Voice recording')}:</b> ${L3('so‘z yonidagi 🎙 ni bosing, so‘zni ayting va ⏹ bilan to‘xtating. Tinglab ko‘rib, «Saqlash»ni bosing — o‘quvchilar 🔊 da shu ovozni eshitadi.', 'нажмите 🎙 рядом со словом, произнесите его и остановите ⏹. Прослушайте и нажмите «Сохранить» — ученики услышат вашу запись по 🔊.', 'press 🎙 next to a word, say it and stop with ⏹. Listen, then press “Save” — students will hear your recording on 🔊.')} <span class="zk-reccnt"></span></div>`;
    if (ws.length) h += `<div class="panel zk-wpanel"><h3 aria-level="2">${isLang ? '🗣 ' + L3('Yangi so‘zlar', 'Новые слова', 'New words') : '📖 ' + L3('Asosiy tushunchalar', 'Основные понятия', 'Key ideas')}<span class="zk-fcount" hidden></span><button type="button" class="btn sec sm zk-flipall" hidden>↻ ${L3('Hammasini aylantirish', 'Перевернуть все', 'Flip all')}</button></h3>
      <div class="zk-words">${ws.map((w) => { const tw = sjL(w) === w.w ? '' : sjL(w), em = w.emoji ? `<span class="em" aria-hidden="true">${esc(w.emoji)}</span>` : '';
        // Aylanadigan kartochka: old tomonda so'z, bosilsa orqada tarjima (o'qituvchi ovoz yozayotganda va tarjima bo'lmasa — oddiy kartochka)
        if (!tw || ed) return `<div class="zk-word">${em}<b lang="${sp.slice(0, 2)}">${esc(w.w)}</b><span>${esc(tw)}</span>${say(w.w)}</div>`;
        return `<div class="zk-word zk-flip"><button type="button" class="zk-flipbtn" aria-pressed="false" aria-label="${esc(L3('Kartochkani aylantirish: ', 'Перевернуть карточку: ', 'Flip card: ') + w.w)}"></button><div class="zk-fin"><div class="zk-ff">${em}<b lang="${sp.slice(0, 2)}">${esc(w.w)}</b><small class="zk-fhint" aria-hidden="true">${L3('bosing — tarjimasi', 'нажми — перевод', 'tap to translate')} ↻</small>${say(w.w)}</div><div class="zk-fb" aria-hidden="true">${em}<span class="zk-ftr">${esc(tw)}</span><small lang="${sp.slice(0, 2)}">${esc(w.w)}</small></div></div></div>`; }).join('')}</div></div>`;
    const gw = ws.filter((w) => w && w.w && sjL(w) && sjL(w) !== w.w).map((w) => ({ w: w.w, tr: sjL(w), em: w.emoji || '' }));
    // Darslik mashqlari (Ls.ex) kiritilgan mavzuda «So'z o'yinlari» o'rnida shular chiqadi
    const hasEx = !!window.ZKEx && ZKEx.has(Ls.ex);
    if (hasEx) h += `<div class="panel" id="sjEx"></div>`; else if (gw.length >= 3) h += `<div class="panel zk-games" id="sjGames"></div>`;
    if (ps.length) h += `<div class="panel"><h3 aria-level="2">💬 ${isLang ? L3('Gaplar', 'Фразы', 'Phrases') : L3('Eslab qoling', 'Запомни', 'Remember')}</h3><ul class="zk-phr">${ps.map((p) => `<li><div><b lang="${sp.slice(0, 2)}">${esc(p.t)}</b>${sjL(p) && sjL(p) !== p.t ? `<span>${esc(sjL(p))}</span>` : ''}</div>${say(p.t)}</li>`).join('')}</ul></div>`;
    if (canSp && (ws.length || ps.length)) h += `<p class="zk-novoice" id="sjNoVoice" hidden>🔇 ${L3('Bu qurilmada bu tilning ovozi o‘rnatilmagan, shuning uchun 🔊 faqat o‘qituvchi ovozi yozilgan so‘zlarda chiqadi.', 'На этом устройстве нет голоса для этого языка, поэтому 🔊 есть только у слов, записанных учителем.', 'This device has no voice for this language, so 🔊 appears only for words recorded by the teacher.')}</p>`;
    const tk = arr(Ls.tasks);
    if (tk.length) h += `<div class="panel"><h3 aria-level="2">✏️ ${L3('Darslikdagi topshiriqlar', 'Задания в учебнике', 'Textbook activities')}</h3><ol class="zk-tasks">${tk.map((x) => `<li>${esc(sjL(x))}</li>`).join('')}</ol></div>`;
    h += `<div class="fact"><div class="ic">✅</div><div><b>${L3('Bilimingni sinab ko‘r', 'Проверь себя', 'Check yourself')}</b> ${L3('10 ta savol: 3 ta oson, 4 ta o‘rtacha, 3 ta qiyin.', '10 вопросов: 3 лёгких, 4 средних, 3 трудных.', '10 questions: 3 easy, 4 medium, 3 hard.')} <button type="button" class="btn pri sm" id="sjGoQuiz">${L3('Testni boshlash', 'Начать тест', 'Start quiz')}</button></div></div>`;
    host.innerHTML = h;
    let clips = sjAudioCache[auDoc(sj, b, n)] || {};
    // 🔊: avval o'qituvchi yozuvi, bo'lmasa qurilma ovozi; ikkalasi ham yo'q bo'lsa — tugma yashiriladi
    const refresh = () => {
      if (!host.isConnected) return;
      const hv = hasVoice(sp); let hidden = 0, have = 0, all = 0;
      host.querySelectorAll('.zk-sayw').forEach((wr) => {
        const c = clips[auKey(wr.dataset.t)], sb = wr.querySelector('.zk-say'); all++; if (c) have++;
        const show = !!c || (!!window.speechSynthesis && hv !== false);
        sb.hidden = !show; if (!show) hidden++; sb.classList.toggle('has-au', !!c);
        const rb = wr.querySelector('.zk-rec'); if (rb) { rb.classList.toggle('has-au', !!c); rb.title = c ? L3('Qayta yozish', 'Перезаписать', 'Record again') : L3('Ovoz yozish', 'Записать', 'Record'); }
      });
      const nv = document.getElementById('sjNoVoice'); if (nv) nv.hidden = !(hidden && !ed);
      const cnt = host.querySelector('.zk-reccnt'); if (cnt) cnt.textContent = L3(`Yozilgan: ${have} / ${all}`, `Записано: ${have} / ${all}`, `Recorded: ${have} / ${all}`);
    };
    host.querySelectorAll('.zk-say').forEach((x) => (x.onclick = () => { const c = clips[auKey(x.dataset.say)]; if (c) { playClip(c); return; } if (!sjSay(x.dataset.say, sp)) x.disabled = true; }));
    refresh();
    if (window.speechSynthesis && speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', refresh, { once: true });
    loadSjAudio(sj, b, n).then((c) => { clips = c; refresh(); });
    if (ed) host.querySelectorAll('.zk-rec').forEach((rb) => (rb.onclick = () => sjRecord(rb, sj, b, n, () => clips, (c) => { clips = c; refresh(); })));
    if (window.ZKFx) ZKFx.wireCards(host, key);
    const meta = { ttl: `${SN(sj)} · ${GL(sj, b.grade)} • ${gnum(b, n)}. ${tp.t}`, href: `#s/${sj.id}/${b.grade}/${b.part}/${n}` }; // xatolar ro'yxatida qaysi mavzudan ekani
    if (hasEx) {
      const bid = `${sj.id}-${b.grade}-${b.part}`;
      ZKEx.mount(document.getElementById('sjEx'), key, Ls.ex, {
        page: async (p) => { const k = `${bid}-${p}`; return sjPageCache[k] || (await ZKAuth.backend.get('content', k).then((d) => (d && (sjPageCache[k] = d), d))); },
        say: canSp ? (w) => { const c = clips[auKey(w)]; if (c) playClip(c); else sjSay(w, sp); } : null, meta,
      });
    }
    else if (window.ZKFx && gw.length >= 3) ZKFx.games(document.getElementById('sjGames'), key, gw, sp.slice(0, 2), meta);
    const gq = document.getElementById('sjGoQuiz'); if (gq) gq.onclick = () => { subjectTopic(sj.id, b.grade, b.part, n, 'quiz'); window.scrollTo({ top: 0 }); };
  }
  // Bitta so'z/gapni yozish: 🎙 → ⏹ (eng ko'pi 10 soniya) → tinglash, «Saqlash» yoki «Bekor qilish»; yozuv bo'lsa — «O'chirish»
  let recNow = null;
  async function sjRecord(rb, sj, b, n, getClips, setClips) {
    const wr = rb.closest('.zk-sayw'), txt = wr.dataset.t, k = auKey(txt), item = wr.parentElement;
    if (recNow && recNow.rb === rb) { recNow.stop(); return; }
    if (recNow) recNow.stop();
    const old = item.querySelector('.zk-recbar'); if (old) old.remove();
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true } }); }
    catch (e) { bar(`<span class="ad-err">⚠ ${L3('Mikrofonga ruxsat berilmadi. Brauzer manzil satridagi 🔒 belgisidan mikrofonni yoqing.', 'Нет доступа к микрофону. Разрешите его через значок 🔒 в адресной строке.', 'No microphone access. Allow it via the 🔒 icon in the address bar.')}</span>`); return; }
    const mime = recMime(); let mr;
    try { mr = new MediaRecorder(stream, Object.assign({ audioBitsPerSecond: 32000 }, mime ? { mimeType: mime } : {})); } catch (e) { mr = new MediaRecorder(stream); }
    const parts = []; mr.ondataavailable = (e) => { if (e.data && e.data.size) parts.push(e.data); };
    const tmr = setTimeout(() => stop(), 10000);
    function stop() { clearTimeout(tmr); if (mr.state !== 'inactive') mr.stop(); }
    function bar(hh) { let x = item.querySelector('.zk-recbar'); if (!x) { x = document.createElement('div'); x.className = 'zk-recbar'; item.appendChild(x); } x.innerHTML = hh; return x; }
    recNow = { rb, stop };
    rb.classList.add('on'); rb.innerHTML = '<span aria-hidden="true">⏹</span>'; rb.setAttribute('aria-label', L3('To‘xtatish', 'Остановить', 'Stop'));
    bar(`<span class="zk-recdot" aria-hidden="true"></span> ${L3('Yozilmoqda… ayting:', 'Идёт запись… скажите:', 'Recording… say:')} <b lang="${(sjSpeech[sj.id] || 'en').slice(0, 2)}">${esc(txt)}</b>`);
    mr.onstop = async () => {
      stream.getTracks().forEach((tr) => tr.stop()); recNow = null;
      rb.classList.remove('on'); rb.innerHTML = '<span aria-hidden="true">🎙</span>'; rb.setAttribute('aria-label', L3('Ovoz yozish: ', 'Записать голос: ', 'Record: ') + txt);
      const blob = new Blob(parts, { type: (mr.mimeType || mime || 'audio/webm').split(';')[0] });
      if (blob.size < 800) { bar(`<span class="ad-err">⚠ ${L3('Ovoz yozilmadi. Qaytadan urinib ko‘ring.', 'Голос не записан. Попробуйте ещё раз.', 'Nothing was recorded. Try again.')}</span>`); return; }
      const data = await new Promise((r) => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.onerror = () => r(''); fr.readAsDataURL(blob); });
      if (!data || data.length > 150000) { bar(`<span class="ad-err">⚠ ${L3('Yozuv juda uzun. Qisqaroq ayting (10 soniyagacha).', 'Запись слишком длинная. Скажите короче (до 10 секунд).', 'The recording is too long. Keep it under 10 seconds.')}</span>`); return; }
      const has = !!getClips()[k];
      const x = bar(`<button type="button" class="btn sec sm" data-r="play">▶ ${L3('Tinglash', 'Прослушать', 'Play')}</button><button type="button" class="btn pri sm" data-r="save">✓ ${L3('Saqlash', 'Сохранить', 'Save')}</button><button type="button" class="btn sec sm" data-r="no">✗ ${L3('Bekor qilish', 'Отмена', 'Cancel')}</button>${has ? `<button type="button" class="btn sec sm" data-r="del">🗑 ${L3('Eskisini o‘chirish', 'Удалить прежнюю', 'Delete old')}</button>` : ''}<span class="zk-recmsg" role="status"></span>`);
      playClip(data);
      const msg = (hh) => { const m = x.querySelector('.zk-recmsg'); if (m) m.innerHTML = hh; };
      const save = async (val) => {
        x.querySelectorAll('button').forEach((q) => (q.disabled = true)); msg(`<span class="ad-mut">${L3('Saqlanmoqda…', 'Сохраняется…', 'Saving…')}</span>`);
        try {
          const B = ZKAuth.backend, id = auDoc(sj, b, n); let cur = {};
          try { const d = await B.get('audio', id); cur = (d && d.c) || {}; } catch (e) { cur = Object.assign({}, getClips()); }
          const c = Object.assign({}, cur); if (val) c[k] = val; else delete c[k];
          if (JSON.stringify(c).length > 900000) throw new Error(L3('Bu dars uchun yozuvlar hajmi to‘ldi.', 'Лимит записей для этого урока исчерпан.', 'This lesson’s recording space is full.'));
          await B.set('audio', id, { s: sj.id, g: b.grade, part: b.part, n, c, at: Date.now(), by: ZKAuth.user.uid });
          sjAudioCache[id] = c; setClips(c); x.remove();
        } catch (e) { msg(`<span class="ad-err">⚠ ${esc((e && e.message && !/permission/i.test(e.code || e.message)) ? e.message : L3('Saqlanmadi: ruxsat yo‘q yoki internet uzildi.', 'Не сохранено: нет доступа или нет интернета.', 'Not saved: no permission or no connection.'))}</span>`); x.querySelectorAll('button').forEach((q) => (q.disabled = false)); }
      };
      x.querySelector('[data-r=play]').onclick = () => playClip(data);
      x.querySelector('[data-r=save]').onclick = () => save(data);
      x.querySelector('[data-r=no]').onclick = () => x.remove();
      const dl = x.querySelector('[data-r=del]'); if (dl) dl.onclick = () => save(null);
    };
    mr.start();
  }
  // ---------- Fan testlari: har darsdan 3 darajali savollar (kimyodagi kabi 3 oson + 4 o'rtacha + 3 qiyin) ----------
  // Savollar dars mazmunidan (so'zlar, gaplar, tayyor savollar) avtomatik tuziladi; variantlar har safar aralashtiriladi.
  const SJQ = (() => {
    const shuf = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const same = (a, b) => String(a || '').trim().toLowerCase() === String(b || '').trim().toLowerCase();
    // So'zning tarjimasi har bir interfeys tilida; o'rganilayotgan til bilan bir xil bo'lsa — o'zbekchasi (yoki inglizchasi)
    const trOf = (x, base) => { const o = {}; ['uz', 'ru', 'en'].forEach((L) => { let v = x[L]; if (!v || same(v, base)) v = L === 'uz' ? (same(x.en, base) ? x.ru : x.en) : x.uz; o[L] = v || x.uz || x.en || base; }); return o; };
    const T3 = (uz, ru, en) => ({ uz, ru, en });
    // Variantlar: to'g'ri javob + boshqa (takrorlanmaydigan) 3 ta; yetmasa — savol tuzilmaydi
    const opts = (right, pool, key) => { const k = key || ((x) => (typeof x === 'string' ? x : x.uz)); const seen = new Set([String(k(right)).toLowerCase()]); const d = [];
      for (const x of shuf(pool)) { const kk = String(k(x)).toLowerCase(); if (!kk || seen.has(kk)) continue; seen.add(kk); d.push(x); if (d.length === 3) break; }
      if (d.length < 3) return null; const o = shuf([right].concat(d)); return { o, a: o.indexOf(right) }; };
    const tokens = (t) => String(t).split(/\s+/).map((w) => w.replace(/^[«"'(]+|[.,!?;:»"')]+$/g, '')).filter((w) => /^[\p{L}-]{3,}$/u.test(w));
    function pool(sjId, L, extra, clips) {
      const easy = [], medium = [], hard = [];
      const others = (extra || []).filter((x) => x && x !== L);
      const W = (L.words || []).filter((w) => w && w.w), allW = W.concat(...others.map((x) => (x.words || []).filter((w) => w && w.w)));
      const P = (L.phrases || []).filter((p) => p && p.t), allP = P.concat(...others.map((x) => (x.phrases || []).filter((p) => p && p.t)));
      const sjo = SJ().get(sjId) || {}, uzs = sjo.tongue === 'uz'; // o'zbek tilidagi fan: tarjima va tinglash savollari yo'q, so'z — tushuntirish bilan
      const lng = sjSpeech[sjId] || 'en-GB', CL = clips || {}, dev = !uzs && typeof window !== 'undefined' && !!window.speechSynthesis && hasVoice(lng) !== false; // qurilmada shu til ovozi yo'q bo'lsa — faqat o'qituvchi yozuvi bilan
      const canSay = (t) => !uzs && (!!CL[auKey(t)] || dev);
      W.forEach((w) => {
        const tw = trOf(w, w.w), em = w.emoji ? w.emoji + ' ' : '';
        // oson: so'z → ma'nosi; rasm → so'z
        let r = opts(tw, allW.map((x) => trOf(x, x.w)), (x) => x.uz + '|' + x.ru);
        if (r) easy.push({ q: uzs ? T3(`${em}«${w.w}» — bu nima?`, `${em}Как по-русски «${w.w}»?`, `${em}What is «${w.w}» in English?`) : T3(`${em}«${w.w}» so‘zining ma’nosi qaysi?`, `${em}Что означает «${w.w}»?`, `${em}What does «${w.w}» mean?`), o: r.o, a: r.a, d: 'easy', w: w.w });
        if (w.emoji) { r = opts(w.w, allW.filter((x) => x.emoji !== w.emoji).map((x) => x.w)); if (r) easy.push({ q: T3(`<span class="tr-em">${w.emoji}</span> Rasmga mos so‘zni toping`, `<span class="tr-em">${w.emoji}</span> Найди слово к картинке`, `<span class="tr-em">${w.emoji}</span> Find the word for the picture`), o: r.o, a: r.a, d: 'easy', w: w.w }); }
        // o'rtacha: ma'nosi → so'z
        r = opts(w.w, allW.map((x) => x.w));
        if (r) medium.push({ q: uzs ? T3(`Qaysi tushuncha: «${tw.uz}»?`, `Какое слово значит «${tw.ru}»?`, `Which word means «${tw.en}»?`) : T3(`Qaysi so‘z «${tw.uz}» degani?`, `Какое слово значит «${tw.ru}»?`, `Which word means «${tw.en}»?`), o: r.o, a: r.a, d: 'medium', w: w.w });
        // qiyin: tinglab topish
        r = canSay(w.w) && opts(w.w, allW.map((x) => x.w));
        if (r) hard.push({ q: T3('Tinglang va eshitgan so‘zingizni tanlang', 'Послушай и выбери услышанное слово', 'Listen and choose the word you hear'), o: r.o, a: r.a, d: 'hard', w: w.w, say: w.w, sayLang: lng, au: CL[auKey(w.w)] || '' });
      });
      // o'rtacha: darsdagi tayyor savollar
      (L.quiz || []).filter((q) => q && Array.isArray(q.o) && q.a >= 0 && q.a < q.o.length).forEach((q) => {
        const o = q.o.map((x, i) => [x, i]); const numeric = o.every((x) => /^\s*\d+\s*$/.test(typeof x[0] === 'string' ? x[0] : (x[0].uz || '')));
        const oo = numeric ? o : shuf(o), dd = ['easy', 'medium', 'hard'].includes(q.d) ? q.d : 'medium'; // darslikdagi savolning darajasi (bo'lsa)
        ({ easy, medium, hard })[dd].push({ q: q.q, o: oo.map((x) => x[0]), a: oo.findIndex((x) => x[1] === q.a), d: dd, cur: 1 });
      });
      P.forEach((p) => {
        const tp = trOf(p, p.t);
        // o'rtacha: gap → tarjimasi (o'zbek tilidagi fanda yo'q)
        let r = !uzs && opts(tp, allP.map((x) => trOf(x, x.t)), (x) => x.uz + '|' + x.ru);
        if (r) medium.push({ q: T3(`«${p.t}» — tarjimasi qaysi?`, `«${p.t}» — какой перевод верный?`, `«${p.t}» — which translation is right?`), o: r.o, a: r.a, d: 'medium' });
        // qiyin: gapni to'ldirish (eng uzun so'z o'rniga ___)
        const tk = tokens(p.t).sort((a, b) => b.length - a.length)[0];
        if (tk) { const blank = p.t.replace(tk, '___'); const cand = allW.map((x) => x.w).concat(...allP.filter((x) => x !== p).map((x) => tokens(x.t))).filter((x) => /^[\p{L}-]+$/u.test(x) && !same(x, tk) && !tokens(p.t).some((y) => same(y, x)));
          r = opts(tk, cand); if (r) hard.push({ q: T3(`Gapni to‘ldiring: «${blank}»`, `Вставь пропущенное слово: «${blank}»`, `Fill in the gap: «${blank}»`), o: r.o, a: r.a, d: 'hard' }); }
        // qiyin: gapni tinglab topish
        r = canSay(p.t) && opts(p.t, allP.map((x) => x.t));
        if (r) hard.push({ q: T3('Tinglang: qaysi gap aytildi?', 'Послушай: какая фраза прозвучала?', 'Listen: which sentence did you hear?'), o: r.o, a: r.a, d: 'hard', say: p.t, sayLang: lng, au: CL[auKey(p.t)] || '' });
      });
      return { easy, medium, hard };
    }
    // Kerakli miqdor: yetmasa qo'shni darajadan olinadi (kimyodagi QB.lessonTest kabi)
    function take(P, counts, preferCur) { // preferCur — avval darslikdan tuzilgan savollar
      const out = [], used = new Set(), fb = { easy: ['medium', 'hard'], medium: ['easy', 'hard'], hard: ['medium', 'easy'] };
      ['easy', 'medium', 'hard'].forEach((d) => { let need = counts[d] || 0;
        for (const src of [d].concat(fb[d])) { for (const x of (preferCur ? shuf(P[src] || []).sort((a, b) => (b.cur || 0) - (a.cur || 0)) : shuf(P[src] || []))) { if (!need) break; if (used.has(x)) continue; used.add(x); out.push(Object.assign({}, x, { d: src })); need--; } if (!need) break; } });
      return out;
    }
    const merge = (Ps) => ({ easy: [].concat(...Ps.map((p) => p.easy)), medium: [].concat(...Ps.map((p) => p.medium)), hard: [].concat(...Ps.map((p) => p.hard)) });
    const MIX = { easy: 0.3, medium: 0.4, hard: 0.3 };
    function plan(total, mode) { if (mode !== 'mix') return { [mode]: total }; const e = Math.round(total * MIX.easy), h = Math.round(total * MIX.hard); return { easy: e, medium: total - e - h, hard: h }; }
    return { pool, take, merge, plan, size: (P) => P.easy.length + P.medium.length + P.hard.length };
  })();
  window.ZKSJQ = SJQ; // o'qituvchi testlari (exams.js) mavzu savollaridan foydalanadi
  function sjQuiz(host, sj, b, n, tp, Ls, key, redraw) {
    const ttl = `${SN(sj)} · ${GL(sj, b.grade)} • ${gnum(b, n)}. ${tp.t}`, href = `#s/${sj.id}/${b.grade}/${b.part}/${n}`;
    host.innerHTML = `<div class="panel"><div id="quiz"></div></div><p class="zk-sjmore">${L3('Ko‘proq savol va bir nechta mavzu bo‘yicha test:', 'Больше вопросов и тест по нескольким темам:', 'More questions and tests across topics:')} <a href="#s/${sj.id}/${b.grade}/test">✅ ${L3('Testlar markazi', 'Центр тестов', 'Test centre')}</a></p>`;
    if (redraw) return redraw(host.querySelector('#quiz'));
    const P = SJQ.pool(sj.id, Ls, null, sjAudioCache[auDoc(sj, b, n)]);
    const run = () => { const items = SJQ.take(P, { easy: 3, medium: 4, hard: 3 }, sj.tongue === 'uz').map((x) => Object.assign(x, { g: 's', n, ttl, href }));
      runTest(document.getElementById('quiz'), items, { mode: 'practice', compact: true, title: ttl, onNew: run, onFinish: (s, tot) => { sjBest(key, Math.round(100 * s / (tot || items.length || 1))); return window.XP && XP.sjQuiz ? XP.sjQuiz(key, s, tot || items.length) : 0; } }); };
    if (sjAudioCache[auDoc(sj, b, n)] || sj.tongue === 'uz') run();
    else loadSjAudio(sj, b, n).then((c) => { if (!host.isConnected) return; const Q = SJQ.pool(sj.id, Ls, null, c); ['easy', 'medium', 'hard'].forEach((d) => (P[d] = Q[d])); run(); });
  }
  // Fan testlar markazi: mavzularni tanlash, savollar soni, qiyinligi va rejim (kimyodagi «Testlar markazi» kabi)
  const SJTS = {};
  function subjectTests(id, g, redraw) {
    const sj = SJ().get(id); if (!sj || sj.native) return homeRoute();
    { const mine = myGrade(id); if (mine && mine !== g) return subjectTests(id, mine, redraw); }
    const books = SJ().books(id, g); const S = SJTS[id + g] || (SJTS[id + g] = { sel: null, count: 10, diff: 'mix', mode: 'practice' });
    const ok = (b, n) => !window.ZKAuth || ZKAuth.canPaid(id) || ZKSub.lessonOpen(false, gnum(b, n), freeN());
    const all = []; books.forEach((b) => b.topics.forEach((tp, i) => all.push({ b, n: i + 1, tp, k: b.part + '-' + (i + 1) })));
    if (!S.sel) S.sel = new Set(all.filter((x) => ok(x.b, x.n)).map((x) => x.k));
    S.sel = new Set([...S.sel].filter((k) => { const x = all.find((y) => y.k === k); return x && ok(x.b, x.n); }));
    const col = sj.color;
    const header = `<div class="page-h tests zk-sjhead" style="--sj:${col}"><div class="wrap"><div class="crumbs"><a href="#home">${t('nav_home')}</a> / <a href="#s/${id}/${g}">${SN(sj)} · ${GL(sj, g)}</a> / ${L3('Testlar', 'Тесты', 'Tests')}</div>
      <h1>✅ ${SN(sj)}: ${L3('testlar markazi', 'центр тестов', 'test centre')}</h1><p>${L3('Mavzularni, savollar sonini va qiyinligini tanlang. Har bir darsdan oson, o‘rtacha va qiyin savollar tuziladi.', 'Выберите темы, количество и сложность вопросов. По каждому уроку составляются лёгкие, средние и трудные вопросы.', 'Choose topics, number and difficulty. Easy, medium and hard questions are made from every lesson.')}</p>
      <div class="stats" style="margin-top:14px"><div><b>${all.length}</b><span>${t('t_topics')}</span></div><div><b>3 : 4 : 3</b><span>${t('easy')} : ${t('medium')} : ${t('hard')}</span></div><div><b>🔊</b><span>${L3('tinglab topish', 'на слух', 'listening')}</span></div></div></div></div>`;
    if (redraw) return refreshTestCentre(header, redraw);
    const seg = (name, opts) => `<div class="seg" data-seg="${name}">${opts.map(([v, l]) => `<button data-v="${v}" class="${String(S[name]) === String(v) ? 'on' : ''}">${l}</button>`).join('')}</div>`;
    const list = books.map((b) => (books.length > 1 ? `<div class="tg-h">${esc(b.title)}</div>` : '') + b.topics.map((tp, i) => { const n = i + 1, k = b.part + '-' + n, u = (b.units || []).find((x) => x.from === n), o = ok(b, n);
      return `${u ? `<div class="tu-h">${esc(lang === 'uz' ? u.t.uz : u.t.orig)}</div>` : ''}<label class="tl${o ? '' : ' locked'}"><input type="checkbox" data-k="${k}" ${S.sel.has(k) ? 'checked' : ''} ${o ? '' : 'disabled'}><span class="lnum s" style="background:${col};color:${onCol(col)}">${gnum(b, n)}</span><span>${esc(tp.t)}${(tp[lang] || tp.uz) && (tp[lang] || tp.uz) !== tp.t ? ` <small style="color:var(--muted)">· ${esc(tp[lang] || tp.uz)}</small>` : ''}</span>${o ? '' : lockIc}</label>`; }).join('')).join('');
    const at = `s/${id}/${g}`, pend = runLoad(at);
    app.innerHTML = header + `
      <div class="wrap" id="tWrap">${runBanner(pend)}<div class="tsetup">
        <div class="panel ts-l"><h3 aria-level="2">📚 ${t('t_topics')} <small id="selc" style="font-weight:600;color:var(--muted);font-size:13px"></small></h3>
          <div class="ts-row"><button class="btn sec sm" id="sa">${t('t_all')}</button><button class="btn sec sm" id="sn">${t('t_none')}</button></div>
          ${all.some((x) => !ok(x.b, x.n)) ? `<div class="zk-lock-note">🔒 ${L3(`Obunasiz dastlabki ${freeN()} ta mavzu ochiq.`, `Без подписки открыты первые ${freeN()} темы.`, `Without a subscription the first ${freeN()} topics are open.`)}</div>` : ''}
          <div class="tlist">${list}</div></div>
        <div class="ts-r"><div class="panel"><h3>⚙️ ${L3('Sozlamalar', 'Настройки', 'Settings')}</h3>
          <div class="ts-f" role="group" aria-labelledby="tsl1"><label id="tsl1">${t('t_count')}</label>${seg('count', [[10, '10'], [20, '20'], [30, '30'], [50, '50']])}</div>
          <div class="ts-f" role="group" aria-labelledby="tsl2"><label id="tsl2">${t('t_diff')}</label>${seg('diff', [['mix', t('t_mix')], ['easy', t('easy')], ['medium', t('medium')], ['hard', t('hard')]])}</div>
          <div class="ts-f" role="group" aria-labelledby="tsl3"><label id="tsl3">${t('t_mode')}</label><div class="modes"><label><input type="radio" name="md" value="practice" ${S.mode === 'practice' ? 'checked' : ''}> ${t('t_practice')}</label><label><input type="radio" name="md" value="exam" ${S.mode === 'exam' ? 'checked' : ''}> ${t('t_exam')}</label></div></div>
          <div class="ts-go"><button class="btn grn big" id="tgo">▶ ${t('t_start')}</button><div id="terr" class="terr" role="alert"></div></div></div></div></div></div>`;
    const updC = () => (document.getElementById('selc').textContent = `(${S.sel.size} ${t('t_selected')})`); updC();
    app.querySelectorAll('.tlist input').forEach((c) => (c.onchange = () => { c.checked ? S.sel.add(c.dataset.k) : S.sel.delete(c.dataset.k); updC(); }));
    app.querySelectorAll('[data-seg]').forEach((sg) => sg.querySelectorAll('button').forEach((bt) => (bt.onclick = () => { const k = sg.dataset.seg; S[k] = k === 'count' ? +bt.dataset.v : bt.dataset.v; sg.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === bt)); })));
    app.querySelectorAll('input[name=md]').forEach((r) => (r.onchange = () => (S.mode = r.value)));
    document.getElementById('sa').onclick = () => { S.sel = new Set(all.filter((x) => ok(x.b, x.n)).map((x) => x.k)); app.querySelectorAll('.tlist input:not(:disabled)').forEach((c) => (c.checked = true)); updC(); };
    document.getElementById('sn').onclick = () => { S.sel = new Set(); app.querySelectorAll('.tlist input').forEach((c) => (c.checked = false)); updC(); };
    wireResume(pend, { onNew: () => subjectTests(id, g), onBack: () => subjectTests(id, g) });
    document.getElementById('tgo').onclick = async () => {
      const err = document.getElementById('terr'), btn = document.getElementById('tgo');
      const sel = all.filter((x) => S.sel.has(x.k)); if (!sel.length) { err.textContent = t('t_pick'); return; }
      err.textContent = ''; btn.disabled = true; const txt = btn.textContent; btn.textContent = L3('Savollar tayyorlanmoqda…', 'Готовим вопросы…', 'Preparing questions…');
      const got = await Promise.all(sel.map((x) => fetchSjLesson(sj, x.b, x.n).then((Ls) => (Ls ? { x, Ls } : null))));
      const ready = got.filter(Boolean); btn.disabled = false; btn.textContent = txt;
      if (!ready.length) { err.textContent = L3('Tanlangan mavzularning dars mazmuni hali yuklanmagan yoki ochilmadi.', 'Содержание выбранных тем ещё не загружено или недоступно.', 'The selected topics are not uploaded yet or are not available.'); return; }
      const lessons = ready.map((r) => r.Ls);
      const Ps = ready.map((r) => { const P = SJQ.pool(id, r.Ls, lessons); const meta = { g: 's', n: r.x.n, ttl: `${gnum(r.x.b, r.x.n)}. ${r.x.tp.t}`, href: `#s/${id}/${g}/${r.x.b.part}/${r.x.n}` }; ['easy', 'medium', 'hard'].forEach((d) => P[d].forEach((q) => Object.assign(q, meta))); return P; });
      const P = SJQ.merge(Ps), want = SJQ.plan(S.count, S.diff);
      const go = () => { const items = SJQ.take(P, want).sort(() => Math.random() - 0.5); const w = document.getElementById('tWrap'); w.innerHTML = '<div class="panel tr-panel"><div id="tRun"></div></div>';
        runTest(document.getElementById('tRun'), items, { mode: S.mode, title: `${SN(sj)} — ${L3('test', 'тест', 'test')} (${ready.length} ${L3('mavzu', 'тем', 'topics')})`, onNew: go, onBack: () => subjectTests(id, g), focus: true, keep: at }); window.scrollTo({ top: 0 }); };
      go();
    };
  }
  // Bitta dars mazmuni (testlar markazi uchun): xato yoki ruxsat yo'q bo'lsa — null
  async function fetchSjLesson(sj, b, n) {
    const k = `${sj.id}-${b.grade}-${b.part}-${n}`; if (sjLessonCache[k]) return sjLessonCache[k];
    const B = window.ZKAuth && ZKAuth.backend; if (!B) return null;
    try { const d = await B.get('lessons', k); if (!d || !d.j) return null; return (sjLessonCache[k] = JSON.parse(d.j)); } catch (e) { return null; }
  }
  // Darslik sahifalari Firebase'dan (content/<fan>-<sinf>-<qism>-<sahifa>); ruxsat — firestore.rules (bepul mavzu, obuna, xodim)
  const sjPageCache = {};
  async function loadSjPages(host, sj, b, n, tp, onNone) {
    if (!host) return;
    const uz = lang === 'uz', bid = `${sj.id}-${b.grade}-${b.part}`;
    const open = !window.ZKAuth || ZKAuth.canPaid(sj.id) || ZKSub.lessonOpen(false, gnum(b, n), freeN());
    if (!open) { host.innerHTML = paywall('lesson', sj); bindPaywall(); return; }
    const B = window.ZKAuth && ZKAuth.backend;
    if (!B) { host.innerHTML = `<div class="zk-lazy">${L3('Darslik sahifalari kirish bilan ochiladi.', 'Страницы учебника открываются после входа.', 'Sign in to see textbook pages.')}</div>`; return; }
    try {
      const idx = await B.get('contentIndex', bid);
      if (!host.isConnected) return;
      if (!idx && onNone) return onNone();
      if (!idx) { host.innerHTML = '<div class="zk-lazy"></div>'; sjMissing(host.firstChild, sj, b, n, 'pages'); return; }
      const docs = await Promise.all(tp.p.map((p) => { const k = `${bid}-${p}`; return sjPageCache[k] ? Promise.resolve(sjPageCache[k]) : B.get('content', k).then((d) => (d && (sjPageCache[k] = d), d)); }));
      if (!host.isConnected) return;
      const ok = docs.filter((d) => d && d.img);
      if (!ok.length && onNone) return onNone();
      if (!ok.length) { host.innerHTML = `<div class="zk-lazy">${L3('Sahifalar topilmadi.', 'Страницы не найдены.', 'Pages not found.')}</div>`; return; }
      host.innerHTML = `<div class="pages zk-sjimgs">${ok.map((d) => `<img src="${d.img}" alt="${esc((L3('Darslik, ', 'Учебник, ', 'Textbook, ')) + d.p + (L3('-sahifa', ' стр.', ' page')))}" loading="lazy" decoding="async" style="aspect-ratio:${d.w || 900}/${d.h || 1273}">`).join('')}</div><p class="zk-sjnext" style="margin:18px 0 0;text-align:center"><button type="button" class="btn pri" id="sjGoLesson">${L3('Dars mazmuniga o‘tish', 'Перейти к содержанию урока', 'Go to the lesson')} →</button></p>`;
      { const gl = document.getElementById('sjGoLesson'); if (gl) gl.onclick = () => { subjectTopic(sj.id, b.grade, b.part, n, 'content'); window.scrollTo({ top: 0 }); }; }
      host.querySelectorAll('img').forEach((im) => pressable(im, () => zoomImg(im), im.alt));
      if (ok.length > 1 && document.documentElement.classList.contains('zk-kino')) sjBook(host);
    } catch (e) {
      if (!host.isConnected) return;
      if (/permission/i.test((e && (e.code || e.message)) || '')) { host.innerHTML = paywall('lesson', sj); bindPaywall(); return; }
      host.innerHTML = `<div class="zk-lazy zk-lazy-err" role="alert"><b>${L3('Sahifalar yuklanmadi', 'Страницы не загрузились', 'Pages did not load')}</b><span>${L3('Internet aloqasini tekshiring.', 'Проверьте подключение к интернету.', 'Check your internet connection.')}</span><button type="button" class="btn sec">${L3('Qayta urinish', 'Повторить', 'Try again')}</button></div>`;
      host.querySelector('button').onclick = () => loadSjPages(host, sj, b, n, tp, onNone);
    }
  }
  /* ---------- obuna: qulflangan bo'lim oynasi (lib/sub.js, firestore.rules: obunani faqat admin beradi) ---------- */
  const PAY = {
    uz: {
      lesson: 'Bu dars obuna bilan ochiladi', lab: 'Bu tajriba obuna bilan ochiladi', tests: 'Bu mavzular testi obuna bilan ochiladi', pages: 'Darslikning qolgan sahifalari obuna bilan ochiladi',
      p: 'Har bir sinfda dastlabki {n} ta mavzu — darsi, 3D tajribasi, testi va darslik sahifalari bilan — bepul. Qolganlari obuna bilan ochiladi.',
      inc: ['6, 7 va 8-sinflarning barcha darslari', 'Barcha 3D tajribalar', 'Barcha mavzular bo‘yicha testlar va imtihon', 'Darslikning barcha sahifalari va tarjimasi'],
      plans: 'Tariflar', d_month: '30 kun', d_quarter: '3 oy', d_year: '30-iyungacha', how: 'Qanday olish mumkin?',
      how_def: "To‘lov uchun maktab administratsiyasi yoki o‘qituvchingizga murojaat qiling. To‘lovdan so‘ng administrator obunangizni yoqadi.",
      exp: 'Obunangiz {d} kuni tugagan.', re: 'Obuna yoqildimi? Tekshirish', free: 'Bepul darslarga qaytish',
      me_h: 'Obuna', me_on: 'Faol — {d} gacha', me_left: '{n} kun qoldi', me_off: "Obuna yo‘q — har sinfda dastlabki {n} ta mavzu bepul", me_exp: 'Tugagan: {d}', me_more: 'Batafsil',
      t_lock: 'Obunasiz faqat har sinfdagi dastlabki {n} ta mavzu testlari ochiq. Qolganlari 🔒 belgisi bilan.',
    },
    ru: {
      lesson: 'Этот урок открывается по подписке', lab: 'Этот опыт открывается по подписке', tests: 'Тесты по этим темам открываются по подписке', pages: 'Остальные страницы учебника открываются по подписке',
      p: 'Первые {n} темы каждого класса бесплатны: урок, 3D-опыт, тест и страницы учебника. Остальные открываются по подписке.',
      inc: ['Все уроки 6, 7 и 8 классов', 'Все 3D-опыты', 'Тесты и экзамены по всем темам', 'Все страницы учебника и их перевод'],
      plans: 'Тарифы', d_month: '30 дней', d_quarter: '3 месяца', d_year: 'до 30 июня', how: 'Как получить?',
      how_def: 'Для оплаты обратитесь в администрацию школы или к учителю. После оплаты администратор включит подписку.',
      exp: 'Ваша подписка закончилась {d}.', re: 'Подписку включили? Проверить', free: 'К бесплатным урокам',
      me_h: 'Подписка', me_on: 'Активна до {d}', me_left: 'осталось дней: {n}', me_off: 'Подписки нет. В каждом классе бесплатны первые {n} темы', me_exp: 'Закончилась: {d}', me_more: 'Подробнее',
      t_lock: 'Без подписки открыты тесты только по первым {n} темам каждого класса. Остальные отмечены 🔒.',
    },
    en: {
      lesson: 'This lesson is available with a subscription', lab: 'This experiment is available with a subscription', tests: 'Tests on these topics are available with a subscription', pages: 'The rest of the textbook is available with a subscription',
      p: 'The first {n} topics of every grade — lesson, 3D experiment, test and textbook pages — are free. The rest opens with a subscription.',
      inc: ['Every lesson of grades 6, 7 and 8', 'Every 3D experiment', 'Tests and exams on every topic', 'All textbook pages and their translation'],
      plans: 'Plans', d_month: '30 days', d_quarter: '3 months', d_year: 'until 30 June', how: 'How to get it',
      how_def: 'Contact the school office or your teacher to pay. After payment, the administrator turns your subscription on.',
      exp: 'Your subscription ended on {d}.', re: 'Subscription turned on? Check', free: 'Back to free lessons',
      me_h: 'Subscription', me_on: 'Active — until {d}', me_left: '{n} days left', me_off: 'No subscription — the first {n} topics of every grade are free', me_exp: 'Ended: {d}', me_more: 'Details',
      t_lock: 'Without a subscription only the tests of the first {n} topics of each grade are open. The rest are marked 🔒.',
    },
  };
  // Kirish huquqi: obuna yoki xodim — hammasi; aks holda har sinfdagi dastlabki freeN mavzu va ularning tajribalari
  const fullAccess = () => !window.ZKAuth || !window.ZKSub || ZKAuth.canPaid();
  const freeN = () => (window.ZKSub ? ZKSub.freeCount(window.ZKAuth && ZKAuth.site) : 999);
  const lessonOk = (n) => fullAccess() || ZKSub.lessonOpen(false, n, freeN());
  const labOk = (id) => fullAccess() || !(window.Lab && Lab.exps[id]) || ZKSub.labOpen(false, Lab.exps[id], freeN());
  const lockIc = '<span class="zk-lock" aria-hidden="true">🔒</span>';
  const pt = (k, o) => { let x = (PAY[lang] || PAY.uz)[k]; if (o) Object.keys(o).forEach((q) => (x = x.replace('{' + q + '}', o[q]))); return x; };
  function paywall(feature, sj) {
    // Obuna — faqat o'quvchilar uchun. Xodimga hech qachon to'lov oynasi ko'rsatilmaydi.
    const A = window.ZKAuth;
    if (A && A.isStaff && A.isStaff()) {
      const adm = A.isAdmin && A.isAdmin();
      return `<section class="zk-pay zk-pay-staff" aria-labelledby="zkPayH"><div class="zk-pay-ic" aria-hidden="true">${adm ? '🛡' : '👩‍🏫'}</div>
        <h2 id="zkPayH">${adm ? L3('Administrator uchun hammasi ochiq', 'Для администратора всё открыто', 'Everything is open for the administrator') : L3('Bu fan sizga biriktirilmagan', 'Этот предмет не закреплён за вами', 'This subject is not assigned to you')}</h2>
        <p>${adm ? L3('Bu bo‘lim yuklanmadi. Internet aloqasini tekshirib, sahifani yangilang.', 'Раздел не загрузился. Проверьте интернет и обновите страницу.', 'This part did not load. Check your connection and refresh the page.') : L3('Obuna faqat o‘quvchilar uchun. Fanni administrator biriktiradi: «Admin paneli → O‘qituvchilar».', 'Подписка — только для учеников. Предмет закрепляет администратор: «Панель администратора → Учителя».', 'Subscriptions are for students only. The administrator assigns subjects: Admin panel → Teachers.')}</p>
        <div class="zk-pay-act"><button type="button" class="btn" id="zkPayRe">${L3('Sahifani yangilash', 'Обновить страницу', 'Refresh page')}</button></div></section>`;
    }
    const site = (window.ZKAuth && ZKAuth.site) || {}, prices = site.prices || {}, st = window.ZKAuth ? ZKAuth.subStatus(sj ? sj.id : 'chem') : {};
    const esc2 = (v) => (window.ZKAuth ? ZKAuth.esc(v) : String(v));
    const plans = (window.ZKSub ? ZKSub.PLANS : []).map((k) => `<div class="zk-plan"><b>${ZKSub.NAMES[lang][k]}</b>${prices[k] ? `<span>${esc2(prices[k])}</span>` : ''}<small>${pt('d_' + k)}</small></div>`).join('');
    return `<section class="zk-pay" aria-labelledby="zkPayH"><div class="zk-pay-ic" aria-hidden="true">🔒</div>
      <h2 id="zkPayH" tabindex="-1">${sj ? (L3(`Bu mavzu ${SN(sj).toLowerCase()} obunasi bilan ochiladi`, `Эта тема открывается по подписке «${SN(sj)}»`, `This topic opens with a ${SN(sj)} subscription`)) : pt(feature) || pt('lesson')}</h2>
      <p>${sj ? (L3(`Har bir sinfda dastlabki ${freeN()} ta mavzu bepul. Obuna bilan ${SN(sj).toLowerCase()} fanining barcha mavzulari — darslik sahifalari va mashqlari ochiladi.`, `Первые ${freeN()} темы каждого класса бесплатны. Подписка открывает все темы предмета «${SN(sj)}» — страницы учебника и упражнения.`, `The first ${freeN()} topics of every grade are free. A subscription opens every ${SN(sj)} topic — textbook pages and exercises.`)) : pt('p', { n: freeN() })}</p>
      ${st.expired ? `<p class="zk-pay-exp" role="status">${pt('exp', { d: ZKSub.fmtDate(st.until) })}</p>` : ''}
      ${sj ? '' : `<ul class="zk-pay-inc">${pt('inc').map((x) => `<li>${x}</li>`).join('')}</ul>`}
      <h3>${pt('plans')}</h3><div class="zk-pay-plans">${plans}</div>
      <div class="zk-pay-how"><b>${pt('how')}</b><p>${esc2(site.payInfo || pt('how_def'))}</p></div>
      <div class="zk-pay-act"><button type="button" class="btn" id="zkPayRe">${pt('re')}</button><a class="btn sec" href="${sj ? `#s/${sj.id}` : '#g6-1'}">${pt('free')}</a></div></section>`;
  }
  // Obuna yoqilgach profil qayta o'qilishi uchun sahifa yangilanadi
  function bindPaywall() { const b = document.getElementById('zkPayRe'); if (b) b.onclick = () => location.reload(); }
  function subCard() {
    if (!window.ZKAuth || !ZKAuth.enabled || !ZKAuth.user || ZKAuth.isStaff() || !window.ZKSub) return '';
    const st = ZKAuth.subStatus(), nm = st.plan ? ZKSub.NAMES[lang][st.plan] + ' · ' : '';
    const line = st.active ? `${nm}${pt('me_on', { d: ZKSub.fmtDate(st.until) })} <small>(${pt('me_left', { n: st.daysLeft })})</small>`
      : st.expired ? pt('me_exp', { d: ZKSub.fmtDate(st.until) }) : pt('me_off', { n: freeN() });
    return `<div class="wrap"><div class="panel zk-subcard ${st.active ? 'on' : 'off'}"><h3>💳 ${pt('me_h')}</h3><p>${line}</p>${st.active ? '' : `<a class="btn sec sm" href="#g6-${freeN() + 1}">${pt('me_more')}</a>`}</div></div>`;
  }
  /* ---------- kerak bo'lganda yuklanadigan qismlar (index.html → window.ZKLazy) ---------- */
  // Yuklangach sahifa o'sha joyda qayta chiziladi; foydalanuvchi boshqa sahifaga o'tib ketgan bo'lsa — hech narsa qilinmaydi.
  const lazyBox = () => `<div class="zk-lazy" role="status"><span class="zk-lazy-spin" aria-hidden="true"></span>${L3('Yuklanmoqda…', 'Загрузка…', 'Loading…')}</div>`;
  function need(key, redo, host) {
    const Z = window.ZKLazy; if (!Z || !Z[key]) return;
    const h = location.hash;
    Z[key]().then(() => {
      if (location.hash !== h || (host && !host.isConnected)) return;
      // qayta chizishda fokus yo'qolmasin (masalan, dars tabida turgan bo'lsa)
      const fid = document.activeElement && document.activeElement !== document.body && document.activeElement.id;
      redo();
      if (fid) { const f = document.getElementById(fid); if (f && f !== document.activeElement) f.focus({ preventScroll: true }); }
    }).catch(() => {
      if (location.hash !== h || (host && !host.isConnected)) return;
      const box = host || app, d = document.createElement('div');
      d.className = 'zk-lazy zk-lazy-err'; d.setAttribute('role', 'alert');
      d.innerHTML = `<b>${L3('Bu qism yuklanmadi', 'Эта часть не загрузилась', 'This part did not load')}</b><span>${L3('Internet aloqasini tekshiring.', 'Проверьте подключение к интернету.', 'Check your internet connection.')}</span><button type="button" class="btn sec">${L3('Qayta urinish', 'Повторить', 'Try again')}</button>`;
      d.querySelector('button').onclick = () => { d.remove(); need(key, redo, host); };
      if (host) { host.innerHTML = ''; host.appendChild(d); } else { const w = box.querySelector('.zk-lazy'); if (w) w.replaceWith(d); else box.prepend(d); }
    });
  }
  // 3D sahna: three.js va tajriba fayllari birinchi marta kerak bo'lganda yuklanadi
  function withLab(host, fn) {
    if (!host) return;
    if (window.Lab && Lab.ready) return fn();
    host.innerHTML = lazyBox();
    need('three', () => { host.innerHTML = ''; fn(); }, host);
  }
  // Grafik protsessor dasturiy (SwiftShader/llvmpipe) yoki juda kuchsiz bo'lsa — 3D'ni o'zi boshlamaymiz
  let softGpuV = null;
  function softGpu() {
    if (softGpuV !== null) return softGpuV;
    try {
      const c = document.createElement('canvas'), gl = c.getContext('webgl'); if (!gl) return (softGpuV = true);
      const ext = gl.getExtension('WEBGL_debug_renderer_info'), r = String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
      softGpuV = /swiftshader|llvmpipe|softpipe|microsoft basic|software/i.test(r) || (navigator.deviceMemory && navigator.deviceMemory <= 2);
      const lose = gl.getExtension('WEBGL_lose_context'); if (lose) lose.loseContext();
    } catch (e) { softGpuV = false; }
    return softGpuV;
  }
  function lesson(g, n, tab, redraw) {
    const bk = B[g]; const L = bk.lessons[n - 1]; if (!L) return list(g);
    destroyLab(); // tab almashganda oldingi 3D sahna yashirincha ishlab qolmasin
    const ex = expsOf(g, n); const gr = GN[g]; tab = tab || 'pages';
    if (XPok()) XP.visit(g, n);
    const col = UC[unitIdx(g, n) % UC.length]; const lst = XPok() ? XP.state(g, n) : '';
    const pg = pagesOf(g, n);
    // Obuna: har bir sinfda dastlabki mavzular to'liq bepul (barcha tablari bilan), qolganlari — obuna bilan (lib/sub.js)
    const lockF = lessonOk(n) ? null : 'lesson';
    // Darslik sahifalari (yoki tarjimasi). Tarjima fayli keyinroq yuklansa, faqat shu panel qayta chiziladi — sarlavha va tablar joyida qoladi
    const pagesBody = () => {
      let body = '';
      if (pg.every((i) => altHas(g, i))) {
        const pl = pageLang(g, pg[0], showOrig);
        body += `<div class="panel"><div class="tr-bar"><div class="note" style="margin:0;flex:1">${t(pl === 'uz' ? 'pg_in_uz' : 'pg_in_en')}</div><button class="btn sec" id="trToggle" style="padding:8px 14px;font-size:13.5px">${t(pl === 'uz' ? 'see_en' : 'see_uz')}</button></div><div class="pages">${pg.map((i) => pimg(g, i, showOrig, `loading="lazy" alt="${t('page')} ${i}"`)).join('')}</div></div>`;
      } else {
        const origLang = g === 'g6' ? 'uz' : 'en';
        const trData = window.PAGES_TR && window.PAGES_TR[g] && window.PAGES_TR[g][n - 1];
        const showTr = lang !== origLang && trData && !showOrig;
        const imgs = `<div class="pages">${pg.map((i) => ptag(g, i, `loading="lazy" alt="${t('page')} ${i}"`)).join('')}</div>`;
        if (lang !== origLang && trData) {
          body += `<div class="panel"><div class="tr-bar"><div class="note" style="margin:0;flex:1">${t(g === 'g6' ? 'tr_note_en' : 'tr_note_uz')}</div><button class="btn sec" id="trToggle" style="padding:8px 14px;font-size:13.5px">${showTr ? t('show_orig') : t('show_tr')}</button></div>
            ${showTr ? `<div class="trpages">${trData.map((p, k) => `<article class="trpage"><div class="trp-h"><span>${GN[g]}-${L3('SINF KIMYO', 'КЛАСС, ХИМИЯ', 'GRADE CHEMISTRY')}</span><span>${t('lesson')} ${n} • ${pg[k] - (g === 'g6' ? 2 : 3)}-${t('page_n')}</span></div>${p}</article>`).join('')}</div>` : imgs}</div>`;
        } else body += `<div class="panel"><div class="note">${t(g === 'g6' ? 'pages_note_uz' : 'pages_note_en')}</div>${imgs}</div>`;
      }
      return body;
    };
    let body = '';
    if (lockF) body = paywall(lockF);
    else if (tab === 'content') {
      body += L.q ? `<div class="keyq"><div class="ic">❓</div><div><b>${t('keyq')}</b>${tr(L.q)}</div></div>` : '';
      body += `<div class="panel prose"><h3>📘 ${tr(L.t)}</h3>${(L.intro ? [].concat(L.intro) : []).map((p) => `<p>${tr(p)}</p>`).join('')}</div>`;
      if (L.pts && L.pts.length) body += `<div class="panel"><h3>💡 ${t('main_ideas')}</h3><ul class="pts">${L.pts.map((p) => `<li>${tr(p)}</li>`).join('')}</ul></div>`;
      if (L.eq) body += `<div class="panel"><h3>⚗️ ${L3('Formulalar va tenglamalar', 'Формулы и уравнения', 'Formulas and equations')}</h3>${[].concat(L.eq).map((e) => `<div class="eqbox" style="margin-bottom:8px">${e}</div>`).join('')}</div>`;
      if (L.terms && L.terms.length) body += `<div class="panel"><h3>📖 ${t('terms')}</h3><div class="terms">${L.terms.map((x) => `<div class="term"><b>${tr(x[0])}</b><span>${tr(x[1])}</span></div>`).join('')}</div></div>`;
      if (ex.length) body += `<div class="panel"><h3>🧪 ${t('exps_here')}</h3>${ex.map(xinline).join('')}</div>`;
      const tl = toolsOf(g, n); if (tl.length) body += `<div class="panel"><h3>🧩 ${t('tool_h')}</h3>${tl.map(toolCard).join('')}</div>`;
      if (L.fact) body += `<div class="fact"><div class="ic">🌟</div><div><b>${t('fact')}</b> ${tr(L.fact)}</div></div>`;
    } else if (tab === 'pages') {
      body += pagesBody();
    } else if (tab === 'lab') {
      if (ex.length) {
        body += `<div class="panel" style="padding:14px"><div class="seg" style="margin-bottom:12px;flex-wrap:wrap" id="exSel">${ex.map((e, i) => `<button data-x="${e.id}" class="${i ? '' : 'on'}">${e.icon} ${tr(e.title)}</button>`).join('')}</div><div class="labpage"><div class="lab-host" id="lessonLab"></div></div><div class="safety">⚠️ ${t('safety')}</div></div>`;
      } else if (toolsOf(g, n).length) body += `<div class="panel">${toolsOf(g, n).map(toolCard).join('')}</div>`;
      else body += `<div class="panel"><p>${t('no_lab')}</p><div class="xgrid">${Lab.list.slice(0, 3).map(xcard).join('')}</div></div>`;
    } else if (tab === 'quiz') {
      const c = window.QB ? QB.counts(g, n) : { easy: 0, medium: 0, hard: 0 };
      body += `<div class="panel"><div class="bankline"><b>${t('lesson_bank')}:</b> <span class="dchip easy">${t('easy')}: ${c.easy}</span><span class="dchip medium">${t('medium')}: ${c.medium}</span><span class="dchip hard">${t('hard')}: ${c.hard}</span>${window.QB && QB.hasGen(g, n) ? `<small>∞ — ${t('calc_gen')}</small>` : ''}<button class="btn sec" id="newSet" style="margin-left:auto;padding:7px 12px;font-size:13px">${t('new_set')}</button></div><div id="quiz"></div></div>`;
    }
    const navl = bk.lessons.map((x, i) => `<a href="#${g}-${i + 1}" class="${i + 1 === n ? 'on' : ''}"><i>${i + 1}</i>${tr(x.t)}${lessonOk(i + 1) ? '' : lockIc}</a>`).join('');
    const prev = bk.lessons[n - 2], next = bk.lessons[n];
    const TABS = ['pages', 'content', 'lab', 'quiz']; const ti = Math.max(0, TABS.indexOf(tab)); const tp = lastTab && lastTab.key === g + '-' + n ? lastTab.i : ti; lastTab = { key: g + '-' + n, i: ti };
    const ucs = ucStrong(col); const ucv = `--uc:${col};--uc-on:${onCol(col)};--uc-bs:${ucs[0]};--uc-os:${ucs[1]}`;
    app.innerHTML = `<div class="lesson-top" style="${ucv}"><div class="wrap">
        <div class="crumbs" style="color:var(--muted)"><a href="#home">${t('nav_home')}</a> / <a href="#${g}">${t('nav_' + g)}</a> / ${t('lesson')} ${n}</div>
        <div class="lhead"><h1><span class="zk-sr">${L3(n + '-dars: ', 'Урок ' + n + ': ', 'Lesson ' + n + ': ')}</span><span class="lnum" aria-hidden="true" style="background:${col};color:${onCol(col)}">${n}</span>${tr(L.t)}${lst === 'done' ? `<span class="lstat done">⭐ ${XP.t('st_done')}</span>` : ''}</h1>
          <div class="lnav" title="${t('kb_hint')}">${prev ? `<a class="lnb" href="#${g}-${n - 1}" aria-label="${t('prev')}">‹</a>` : '<span class="lnb off">‹</span>'}<span class="lpos"><b>${n}</b> / ${bk.lessons.length}</span>${next ? `<a class="lnb" href="#${g}-${n + 1}" aria-label="${t('next')}">›</a>` : '<span class="lnb off">›</span>'}</div></div>
        <div class="tabs" role="tablist" style="--tn:${TABS.length}"><span class="tthumb" aria-hidden="true" style="--ti:${ti};--tp:${tp}"></span>${TABS.map((k) => `<button data-tab="${k}" role="tab" id="ltab-${k}" aria-controls="lpanel" aria-selected="${tab === k}" tabindex="${tab === k ? 0 : -1}" class="${tab === k ? 'on' : ''}"><i class="ti" aria-hidden="true">${{ content: '📘', pages: '📄', lab: '🧪', quiz: '✅' }[k]}</i><span class="tlong">${t('t_' + k)}</span><span class="tsh">${t('ts_' + k)}</span>${k === 'lab' && (ex.length || toolsOf(g, n).length) ? `<span class="cnt">${ex.length + toolsOf(g, n).length}</span>` : ''}${k === 'quiz' ? `<span class="cnt q">10</span>` : ''}</button>`).join('')}</div>
      </div></div>
      <div class="wrap lesson-body" style="${ucv}">
        <div><div id="lpanel" role="tabpanel" aria-labelledby="ltab-${tab}">${body}</div>
          <div class="pn">${prev ? `<a href="#${g}-${n - 1}"><small>${t('prev')}</small>${tr(prev.t)}</a>` : '<span style="flex:1"></span>'}${next ? `<a class="r" href="#${g}-${n + 1}"><small>${t('next')}</small>${tr(next.t)}</a>` : '<span style="flex:1"></span>'}</div>
        </div>
        <aside class="side">
          ${ex.length ? `<div class="panel"><h4 aria-level="2">🧪 ${t('t_lab')}</h4>${ex.map((e) => `<a href="#lab-${e.id}" class="sidex">${e.icon} ${tr(e.title)}</a>`).join('')}</div>` : ''}
          <div class="panel"><h4 aria-level="2">📚 ${t('all_lessons')}</h4><div class="navl">${navl}</div></div>
        </aside>
      </div>
      <div class="fnav">${prev ? `<a href="#${g}-${n - 1}" title="${esc(tr(prev.t))}">‹ <span>${t('prev').replace(/[←→]/g, '').trim()}</span></a>` : '<span class="off">‹</span>'}<b>${n} / ${bk.lessons.length}</b>${next ? `<a href="#${g}-${n + 1}" title="${esc(tr(next.t))}"><span>${t('next').replace(/[←→]/g, '').trim()}</span> ›</a>` : '<span class="off">›</span>'}</div>`;
    // Tablar: bosilganda ham, strelkalar bilan ham; fokus yangi tabda qoladi
    const goTab = (k, focus) => { curTab = k; lesson(g, n, curTab); window.scrollTo({ top: 0 }); if (focus) { const nb = document.getElementById('ltab-' + k); if (nb) nb.focus({ preventScroll: true }); } };
    app.querySelectorAll('.tabs button').forEach((b) => (b.onclick = () => goTab(b.dataset.tab, true)));
    const tl = app.querySelector('.tabs[role=tablist]');
    if (tl) tl.onkeydown = (e) => {
      const i = TABS.indexOf(tab), j = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: TABS.length - 1 }[e.key];
      if (j == null) return; e.preventDefault(); e.stopPropagation();
      // faqat fokus siljiydi (har bosishda dars qayta chizilmasin, 3D yuklanmasin); Enter/Space — tanlash
      const bs = [...tl.querySelectorAll('[role=tab]')], cur = bs.indexOf(document.activeElement), base = cur >= 0 ? cur : i;
      const jj = { ArrowRight: base + 1, ArrowLeft: base - 1, Home: 0, End: bs.length - 1 }[e.key];
      const nb = bs[(jj + bs.length) % bs.length]; if (nb) { bs.forEach((x) => (x.tabIndex = x === nb ? 0 : -1)); nb.focus(); }
    };
    const bindPages = () => {
      app.querySelectorAll('.pages img').forEach((im) => pressable(im, () => zoomImg(im), `${t('page')} ${(im.getAttribute('alt') || '').replace(/\D+/g, '')} — ${L3('kattalashtirish', 'увеличить', 'enlarge')}`));
      const tg = document.getElementById('trToggle'); if (tg) tg.onclick = () => { showOrig = !showOrig; lesson(g, n, 'pages'); };
    };
    bindPages();
    app.querySelectorAll('.xinline').forEach((el) => { const h4 = el.querySelector('h4'); pressable(el, () => openModal(el.dataset.x), (h4 ? h4.textContent.trim() + ' — ' : '') + (L3('3D tajribani ochish', 'открыть 3D-опыт', 'open 3D experiment'))); });
    const on = app.querySelector('.navl a.on'); const nl = on && on.closest('.navl');
    if (on && nl) { const d = on.getBoundingClientRect().top - nl.getBoundingClientRect().top; nl.scrollTop += d - nl.clientHeight / 2 + on.offsetHeight / 2; } // faqat ro'yxat suriladi, sahifa sakramaydi
    if (lockF) bindPaywall();
    if (!lockF && tab === 'lab' && ex.length) {
      const run = (id) => { destroyLab(); const hh = document.getElementById('lessonLab'); withLab(hh, () => { destroyLab(); labHandle = Lab.open(hh, id, { autoplay: false }); }); };
      run(ex[0].id);
      app.querySelectorAll('#exSel button').forEach((b) => (b.onclick = () => { app.querySelectorAll('#exSel button').forEach((x) => x.classList.remove('on')); b.classList.add('on'); run(b.dataset.x); }));
    }
    if (!lockF && tab === 'quiz' && !window.QB) { const qz = document.getElementById('quiz'); if (qz) qz.innerHTML = lazyBox(); need('tests', () => lesson(g, n, 'quiz')); }
    if (!lockF && tab === 'pages' && !window.PAGES_TR) { const lp = document.getElementById('lpanel'); need('tr', () => { if (lp && lp.isConnected) { lp.innerHTML = pagesBody(); bindPages(); } }); }
    if (!lockF && tab === 'quiz' && window.QB) { const run = () => runTest(document.getElementById('quiz'), QB.lessonTest(g, n), { mode: 'practice', compact: true, onNew: run, onFinish: (s, tot) => (XPok() ? XP.quiz(g, n, s, tot) : 0) });
      if (redraw) redraw(document.getElementById('quiz')); else run();
      document.getElementById('newSet').onclick = run;
    }
  }

  /* ---------- test runner ---------- */
  // Holat test oynasiga bog'langan. Sahifadan chiqilsa, eski urinish qayta ochilmaydi.
  const testRedraw = new WeakMap();
  function refreshTestCentre(header, redraw) {
    app.querySelector('.page-h.tests').outerHTML = header;
    redraw();
  }
  const DL = { easy: 'easy', medium: 'medium', hard: 'hard' };
  function lessonTitle(it) { if (it.ttl) return it.ttl; const L = B[it.g].lessons[it.n - 1]; return `${GN[it.g]}-${t('grade')} • ${t('lesson')} ${it.n}: ${tr(L.t)}`; }
  const uzL = () => lang === 'uz';
  // Yarim qolgan test (2026-12-27): testlar markazidagi javoblar shu qurilmada saqlanadi — sahifa yopilsa yoki yangilansa,
  // «Davom ettirish» bilan o'sha joydan davom etadi. Bitta (oxirgi) test, 24 soat; imtihon vaqti to'xtamaydi.
  const RUN_KEY = 'zk_run', RUN_TTL = 24 * 3600e3;
  const runUid = () => (window.ZKAuth && ZKAuth.user && ZKAuth.user.uid) || '';
  const examLimit = (n) => n * 60;
  function runLoad(at) {
    try {
      const r = JSON.parse(localStorage.getItem(RUN_KEY) || 'null');
      if (!r || r.at !== at || r.uid !== runUid() || !Array.isArray(r.items) || !r.items.length || !Array.isArray(r.ans) || r.ans.length !== r.items.length) return null;
      if (Date.now() - r.t > RUN_TTL || (r.mode === 'exam' && (Date.now() - r.start) / 1000 >= examLimit(r.items.length))) { runClear(); return null; }
      return r;
    } catch (e) { return null; }
  }
  function runClear() { try { localStorage.removeItem(RUN_KEY); } catch (e) { } }
  function runBanner(r) {
    if (!r) return '';
    const n = r.ans.filter((x) => x != null).length, left = r.mode === 'exam' ? Math.max(1, Math.ceil((examLimit(r.items.length) - (Date.now() - r.start) / 1000) / 60)) : 0;
    return `<section class="panel zk-resume" aria-labelledby="zkResH"><div><h2 id="zkResH">${L3('Tugallanmagan test bor', 'Есть незаконченный тест', 'You have an unfinished test')}</h2><p>${L3(`${r.items.length} ta savoldan ${n} tasiga javob berilgan`, `Отвечено: ${n} из ${r.items.length}`, `${n} of ${r.items.length} questions answered`)}${left ? L3(` · ${left} daqiqa qoldi`, ` · осталось ${left} мин`, ` · ${left} min left`) : ''}</p></div>
      <div class="zk-resume-b"><button type="button" class="btn pri" id="runGo">${L3('Davom ettirish', 'Продолжить', 'Continue')}</button><button type="button" class="btn sec" id="runDel">${L3('O‘chirish', 'Удалить', 'Discard')}</button></div></section>`;
  }
  function wireResume(r, opts) {
    const go = document.getElementById('runGo'), del = document.getElementById('runDel'); if (!r || !go) return;
    del.onclick = () => { runClear(); const b = app.querySelector('.zk-resume'); if (b) b.remove(); const h = app.querySelector('h1'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } };
    go.onclick = () => {
      if (!runLoad(r.at)) { opts.onBack(); return; } // imtihon vaqti shu orada tugagan
      document.getElementById('tWrap').innerHTML = '<div class="panel tr-panel"><div id="tRun"></div></div>';
      runTest(document.getElementById('tRun'), r.items, Object.assign({ mode: r.mode, title: r.title, focus: true, keep: r.at, resume: r }, opts)); window.scrollTo({ top: 0 });
    };
  }
  function runTest(el, items, opts = {}) {
    const st = { i: 0, ans: items.map(() => null), done: false, start: Date.now(), timer: null };
    const exam = opts.mode === 'exam'; const limit = exam ? examLimit(items.length) : 0;
    if (opts.resume) { const r = opts.resume; st.ans = r.ans.slice(); st.i = Math.min(Math.max(0, r.i | 0), items.length - 1); st.start = exam ? r.start : Date.now() - (r.spent || 0); }
    // tovush yozuvi (au) saqlanmaydi: hajmi katta, davom ettirilganda brauzer ovozi o'qiydi
    const keep = () => { if (!opts.keep || st.done) return; try { localStorage.setItem(RUN_KEY, JSON.stringify({ at: opts.keep, uid: runUid(), t: Date.now(), mode: opts.mode, title: opts.title, start: st.start, spent: Date.now() - st.start, i: st.i, ans: st.ans, items }, (k, v) => (k === 'au' ? undefined : v))); } catch (e) { runClear(); } };
    function clearT() { if (st.timer) { clearInterval(st.timer); st.timer = null; } }
    const tmText = () => { const left = Math.max(0, limit - Math.floor((Date.now() - st.start) / 1000)); return `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; };
    if (exam) st.timer = setInterval(() => { const left = limit - Math.floor((Date.now() - st.start) / 1000); const tEl = el.querySelector('.tm'); if (!document.body.contains(el)) return clearT(); if (left <= 0) { finish(); return; } if (tEl) tEl.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; }, 1000);
    const letters = ['A', 'B', 'C', 'D', 'E'];
    function draw() {
      if (st.done) return results();
      const it = items[st.i]; const a = st.ans[st.i]; const reveal = !exam && a != null;
      const answered = st.ans.filter((x) => x != null).length;
      el.innerHTML = `<div class="tr-run">
        <div class="tr-top"><div class="tr-prog"><div style="width:${100 * answered / items.length}%"></div></div><span>${t('q_word')} ${st.i + 1} / ${items.length}</span>${exam ? `<span class="tm-box">⏱ <b class="tm">${tmText()}</b></span>` : ''}</div>
        <div class="tr-meta"><span class="dchip ${it.d}">${t(DL[it.d])}</span><a href="${it.href || `#${it.g}-${it.n}`}" class="tr-topic">${lessonTitle(it)}</a></div>
        <div class="tr-q" id="trq" tabindex="-1">${it.tf ? `<small>${t('tf_hint')}</small>` : ''}${tr(it.q)}${it.say ? ` <button type="button" class="zk-say tr-say" aria-label="${L3('Qayta tinglash', 'Прослушать ещё раз', 'Listen again')}"><span aria-hidden="true">🔊</span></button>` : ''}</div>
        <div class="tr-opts ${it.tf ? 'tf' : ''}" role="radiogroup" aria-labelledby="trq">${it.o.map((o, k) => { let cls = ''; if (a === k) cls = 'sel'; if (reveal) { if (k === it.a) cls = 'ok'; else if (a === k) cls = 'bad'; } return `<button type="button" role="radio" aria-checked="${a === k}" tabindex="${(a == null ? k === 0 : a === k) ? 0 : -1}" data-k="${k}" class="${cls}" ${reveal ? 'aria-disabled="true"' : ''}><i>${it.tf ? (k ? '✗' : '✓') : letters[k]}</i><span>${tr(o)}</span></button>`; }).join('')}</div>
        ${reveal ? `<div class="tr-fb ${a === it.a ? 'ok' : 'bad'}">${a === it.a ? t('right') : t('wrong') + '<b>' + tr(it.o[it.a]) + '</b>'}${it.e ? ' — ' + tr(it.e) : ''}</div>` : ''}
        ${answered === items.length && !opts.compact ? `<div class="note" style="margin-top:12px">${t('finished_q')}</div>` : ''}
        <div class="tr-nav"><button class="btn sec" id="qp" ${st.i ? '' : 'disabled'}>${t('prev_q')}</button>
          <div class="tr-pal" role="group" aria-label="${L3('Savollar', 'Вопросы', 'Questions')}">${items.map((x, k) => { const stt = st.ans[k] == null ? '' : exam ? (L3(', javob berilgan', ', отвечен', ', answered')) : st.ans[k] === x.a ? (L3(', to‘g‘ri', ', верно', ', correct')) : (L3(', noto‘g‘ri', ', неверно', ', wrong')); return `<button type="button" data-j="${k}" aria-label="${t('q_word')} ${k + 1}${stt}" ${k === st.i ? 'aria-current="step"' : ''} class="${k === st.i ? 'cur' : ''} ${st.ans[k] != null ? (exam ? 'done' : (st.ans[k] === x.a ? 'okk' : 'badd')) : ''}">${k + 1}</button>`; }).join('')}</div>
          ${st.i < items.length - 1 ? `<button class="btn pri" id="qn">${t('next_q')}</button>` : `<button class="btn grn" id="qf">${t('finish')}</button>`}</div>
      </div>`;
      // Klaviatura va ekran o'quvchilar: javobdan keyin natija e'lon qilinadi, fokus mantiqiy joyga o'tadi
      const fq = () => { const x = el.querySelector('#trq'); if (x) x.focus({ preventScroll: true }); };
      const say = (txt) => { const an = document.getElementById('zkAnnounce'); if (an) { an.textContent = ''; setTimeout(() => (an.textContent = txt), 40); } };
      { const sb = el.querySelector('.tr-say'); if (sb) { const lc = /-/.test(it.sayLang || '') ? it.sayLang : ({ eng: 'en-GB', rus: 'ru-RU', en: 'en-GB', tur: 'tr-TR' }[it.sayLang] || 'en-GB'); const play = () => (it.au ? playClip(it.au) : sjSay(it.say, lc)); sb.onclick = play; if (!it.au && !window.speechSynthesis) sb.remove(); else if (st.spoken !== st.i) { st.spoken = st.i; setTimeout(play, 250); } } }
      el.querySelectorAll('.tr-opts button').forEach((b) => (b.onclick = () => {
        if (b.getAttribute('aria-disabled') === 'true') return;
        st.ans[st.i] = +b.dataset.k; const was = st.i; if (!exam && window.ZKMist) ZKMist.rec(items[was], st.ans[was] === items[was].a); if (exam && st.i < items.length - 1) { st.i++; } keep(); draw();
        if (!exam && window.ZKFx) ZKFx.answer(el, st.ans[was] === items[was].a);
        if (!exam) { const fb = el.querySelector('.tr-fb'); if (fb) say(fb.textContent); const nx = el.querySelector('#qn,#qf'); if (nx) { nx.focus({ preventScroll: true }); if (nx.scrollIntoView) nx.scrollIntoView({ block: 'nearest' }); } }
        else if (st.i !== was) fq(); else { const o = el.querySelector(`.tr-opts [data-k="${st.ans[st.i]}"]`); if (o) o.focus({ preventScroll: true }); }
      }));
      { const og = el.querySelector('.tr-opts'); if (og) og.onkeydown = (e) => {
          // radiogroup: strelkalar fokusni siljitadi (javobni o'zi tanlamaydi — tanlash qaytarib bo'lmaydi), Enter/Space tanlaydi
          const bs = [...og.querySelectorAll('button')], i = bs.indexOf(document.activeElement); if (i < 0) return;
          const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; let j = null;
          if (d) j = (i + d + bs.length) % bs.length; else if (e.key === 'Home') j = 0; else if (e.key === 'End') j = bs.length - 1;
          if (j == null) return; e.preventDefault(); e.stopPropagation(); bs.forEach((b, k) => (b.tabIndex = k === j ? 0 : -1)); bs[j].focus();
        }; }
      el.querySelectorAll('.tr-pal button').forEach((b) => (b.onclick = () => { st.i = +b.dataset.j; draw(); fq(); }));
      const qp = el.querySelector('#qp'), qn = el.querySelector('#qn'), qf = el.querySelector('#qf');
      if (qp) qp.onclick = () => { st.i--; draw(); fq(); }; if (qn) qn.onclick = () => { st.i++; draw(); fq(); }; if (qf) qf.onclick = finish;
    }
    function finish() {
      if (st.done) return;
      clearT(); st.done = true; if (opts.keep) runClear(); if (exam && window.ZKMist) items.forEach((it, k) => { if (st.ans[k] != null) ZKMist.rec(it, st.ans[k] === it.a); }); st.secs = Math.round((Date.now() - st.start) / 1000);
      save(); st.gain = opts.onFinish ? opts.onFinish(score(), items.length) || 0 : 0;
      results(true);
      { const an = document.getElementById('zkAnnounce'); if (an) an.textContent = `${t('res_h')}: ${score()} / ${items.length}`; const h = el.querySelector('.tr-res h3'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } } if (!opts.compact) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90 }); }
    function score() { return items.reduce((s, it, k) => s + (st.ans[k] === it.a ? 1 : 0), 0); }
    function save() { try { const h = JSON.parse(localStorage.getItem('zk_hist') || '[]'); h.unshift({ d: Date.now(), s: score(), n: items.length, title: opts.title || lessonTitle(items[0]) }); localStorage.setItem('zk_hist', JSON.stringify(h.slice(0, 10))); } catch (e) { } }
    function results(animate = false) {
      const s = score(), pct = Math.round(100 * s / items.length); const mark = pct >= 86 ? 5 : pct >= 71 ? 4 : pct >= 56 ? 3 : 2;
      const by = {}; ['easy', 'medium', 'hard'].forEach((d) => (by[d] = { ok: 0, n: 0 }));
      const topics = {}; items.forEach((it, k) => { by[it.d].n++; if (st.ans[k] === it.a) by[it.d].ok++; const key = it.g + '-' + it.n; topics[key] = topics[key] || { it, ok: 0, n: 0 }; topics[key].n++; if (st.ans[k] === it.a) topics[key].ok++; });
      const wrong = items.filter((it, k) => st.ans[k] !== it.a);
      const secs = st.secs;
      el.innerHTML = `<div class="tr-res">
        ${document.documentElement.classList.contains('zk-kids') ? (() => { const ns = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 40 ? 1 : 0; const w = [L3('Yana bir urinib ko‘r!', 'Попробуй ещё раз!', 'Try once more!'), L3('Yaxshi harakat!', 'Хорошая попытка!', 'Nice try!'), L3('Ofarin!', 'Молодец!', 'Well done!'), L3('Barakalla! Sen zo‘rsan!', 'Браво! Ты супер!', 'Amazing! You rock!')][ns]; return `<div class="zk-stars" role="img" aria-label="${L3(`3 yulduzdan ${ns} ta`, `${ns} из 3 звёзд`, `${ns} of 3 stars`)}">${[0, 1, 2].map((i) => `<svg class="zk-star${i < ns ? ' on' : ''}" style="--i:${i}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.3l-5.6 2.9 1.1-6.3L2.9 9.5l6.3-.9z"/></svg>`).join('')}<p class="zk-praise">${w}</p></div>`; })() : ''}
        <div class="res-top"><img class="zk-res-art" src="assets/natija/${pct >= 86 ? 'a' : pct >= 56 ? 'b' : 'c'}.webp" width="120" height="120" alt="" decoding="async"><div class="ring${pct < 50 ? ' low' : ''}" style="--p:${pct}"><b data-to="${pct}">${pct}%</b><small>${s}/${items.length}</small></div>
          <div><span class="zk-res-word" aria-hidden="true">${pct >= 86 ? L3('Zo‘r natija!', 'Отлично!', 'Excellent!') : pct >= 71 ? L3('Yaxshi!', 'Хорошо!', 'Good job!') : pct >= 56 ? L3('Yomon emas', 'Неплохо', 'Not bad') : L3('Yana bir bor urinib ko‘ring', 'Попробуйте ещё раз', 'Give it another try')}</span><h3>${t('res_h')}: ${s} / ${items.length}</h3><p class="res-mark">${t('res_grade')}: <b class="m${mark}">${mark}</b> &nbsp;•&nbsp; ⏱ ${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}${st.gain ? ` &nbsp;<span class="xpgain">⚡ +${st.gain} XP</span>` : ''}</p>
          <div class="btns">${wrong.length ? `<button class="btn grn" id="rw">${t('retry_wrong')} (${wrong.length})</button>` : ''}<button class="btn pri" id="rn">${t('new_test')}</button>${opts.onBack ? `<button class="btn sec" id="rb">${t('back_setup')}</button>` : ''}</div></div></div>${window.ZKMist ? ZKMist.note(items.filter((it, k) => st.ans[k] != null && st.ans[k] !== it.a).length) : ''}
        <h4>${t('by_diff')}</h4><div class="bars">${['easy', 'medium', 'hard'].filter((d) => by[d].n).map((d) => `<div class="bar"><span class="dchip ${d}">${t(d)}</span><div class="bt"><div class="bf ${d}" style="width:${100 * by[d].ok / by[d].n}%"></div></div><b>${by[d].ok}/${by[d].n}</b></div>`).join('')}</div>
        ${Object.keys(topics).length > 1 ? `<h4>${t('by_topic')}</h4><div class="tops">${Object.values(topics).sort((a, b) => a.ok / a.n - b.ok / b.n).map((x) => `<a href="${x.it.href || `#${x.it.g}-${x.it.n}`}" class="top-row"><span>${lessonTitle(x.it)}</span><b class="${x.ok === x.n ? 'g' : x.ok / x.n < 0.5 ? 'r' : ''}">${x.ok}/${x.n}</b></a>`).join('')}</div>` : ''}
        <h4>${t('review')}</h4><div class="rev">${items.map((it, k) => { const a = st.ans[k], ok = a === it.a; return `<div class="rev-i ${ok ? 'ok' : 'bad'}"><div class="rev-h"><span class="num">${k + 1}</span><span class="dchip ${it.d}">${t(it.d)}</span><span class="rev-q">${tr(it.q)}</span></div>${ok ? `<div class="rev-a ok">✓ ${tr(it.o[it.a])}</div>` : `<div class="rev-a bad">✗ ${t('your')}: ${a == null ? t('noans') : tr(it.o[a])}</div><div class="rev-a ok">✓ ${t('correct_a')}: ${tr(it.o[it.a])}</div><a class="rev-l" href="${it.href || `#${it.g}-${it.n}`}">📘 ${t('study')}</a>`}</div>`; }).join('')}</div>
      </div>`;
      // Kino daftar: ball 0 dan sanaladi (halqa CSS bilan to'ladi), 70% va undan yuqori — uchqunlar
      if (animate && document.documentElement.classList.contains('zk-kino')) {
        const rb0 = el.querySelector('.res-top .ring b'), calmR = matchMedia('(prefers-reduced-motion: reduce)').matches || (window.ZKKino && ZKKino.lite());
        if (rb0 && !calmR && pct > 0) { const t0 = performance.now(); const tick = (now) => { const k = Math.min(1, (now - t0) / 1300), e = 1 - Math.pow(1 - k, 3); rb0.textContent = Math.round(pct * e) + '%'; if (k < 1 && rb0.isConnected) requestAnimationFrame(tick); }; rb0.textContent = '0%'; requestAnimationFrame(tick); }
        if (pct >= 70 && window.ZKKino && ZKKino.burst) setTimeout(() => ZKKino.burst(el.querySelector('.res-top')), 500);
      }
      const rw = el.querySelector('#rw'); if (rw) rw.onclick = () => runTest(el, wrong.map((x) => Object.assign({}, x)), Object.assign({}, opts, { mode: 'practice', onFinish: null, keep: null, resume: null }));
      el.querySelector('#rn').onclick = () => (opts.onNew ? opts.onNew() : null);
      const rb = el.querySelector('#rb'); if (rb) rb.onclick = opts.onBack;
    }
    testRedraw.set(el, (slot) => {
      if (slot) slot.replaceWith(el); // Dars sahifasi tarjima qilinganda eski testni joyiga qaytaramiz.
      draw();
    });
    draw();
    if (opts.focus) { const x = el.querySelector('#trq'); if (x) x.focus({ preventScroll: true }); }
  }

  /* ---------- tests centre ---------- */
  const TS = { grade: 'both', sel: null, count: 20, diff: 'mix', mode: 'practice' };
  function allLessons() { const out = []; GRADES.forEach((g) => { if (TS.grade !== 'both' && TS.grade !== g) return; B[g].lessons.forEach((L, i) => out.push([g, i + 1])); }); return out; }
  function testsPage(redraw) {
    if (chemMine()) { if (TS.grade !== chemMine()) TS.sel = null; TS.grade = chemMine(); }
    if (!window.QB) { app.innerHTML = `<div class="wrap">${lazyBox()}</div>`; need('tests', renderRoute); return; }
    // Obunasiz: faqat har sinfdagi dastlabki bepul mavzular tanlanadi (lib/sub.js)
    const openLessons = () => allLessons().filter((x) => lessonOk(x[1]));
    if (!TS.sel) TS.sel = new Set(openLessons().map((x) => x.join('-')));
    if (!fullAccess()) TS.sel = new Set([...TS.sel].filter((k) => lessonOk(+k.split('-')[1])));
    let bankTotal = 0; GRADES.forEach((g) => B[g].lessons.forEach((L, i) => { const P = QB.pool(g, i + 1); bankTotal += P.easy.length + P.medium.length + P.hard.length; }));
    const header = `<div class="page-h tests"><div class="wrap"><div class="crumbs"><a href="#home">${t('nav_home')}</a> / ${t('nav_tests')}</div><h1><img class="zk-ik zk-ik-h" src="assets/ikonkalar/clip.webp" width="52" height="52" alt=""> ${t('t_h')}</h1><p>${t('t_p')}</p><div class="stats" style="margin-top:14px"><div><b>${bankTotal}+</b><span>${t('t_bank')}</span></div><div><b>${GRADES.reduce((a, g) => a + B[g].lessons.length, 0)}</b><span>${t('t_topics')}</span></div><div><b>3 : 4 : 3</b><span>${t('easy')} : ${t('medium')} : ${t('hard')}</span></div></div></div></div>`;
    if (redraw) return refreshTestCentre(header, redraw);
    let hist = []; try { hist = JSON.parse(localStorage.getItem('zk_hist') || '[]'); } catch (e) { }
    const groups = GRADES.filter((g) => TS.grade === 'both' || TS.grade === g).map((g) => {
      const bk = B[g]; let html = `<div class="tg-h">${t(g + '_t')}</div>`;
      bk.lessons.forEach((L, i) => { const n = i + 1; const u = (bk.units || []).find((u) => u.from === n); if (u) html += `<div class="tu-h">${tr(u.t)}</div>`; const key = g + '-' + n; const ok = lessonOk(n); html += `<label class="tl${ok ? '' : ' locked'}"><input type="checkbox" data-k="${key}" ${TS.sel.has(key) ? 'checked' : ''} ${ok ? '' : 'disabled'}><span class="lnum s" style="background:${ucStrong(UC[unitIdx(g, n) % UC.length])[0]};color:${ucStrong(UC[unitIdx(g, n) % UC.length])[1]}">${n}</span><span>${tr(L.t)}</span>${ok ? '' : lockIc}</label>`; });
      return html;
    }).join('');
    const seg = (name, val, opts) => `<div class="seg" data-seg="${name}">${opts.map(([v, l]) => `<button data-v="${v}" class="${String(TS[name]) === String(v) ? 'on' : ''}">${l}</button>`).join('')}</div>`;
    const pend = runLoad('tests');
    app.innerHTML = header + `
    <div class="wrap" id="tWrap">${runBanner(pend)}<div class="tsetup">
      <div class="panel ts-l"><h3 aria-level="2">📚 ${t('t_topics')} <small id="selc" style="font-weight:600;color:var(--muted);font-size:13px"></small></h3>
        <div class="ts-row">${chemMine() ? '' : seg('grade', TS.grade, [['both', t('t_both')], ['g6', t('nav_g6')], ['g7', t('nav_g7')], ['g8', t('nav_g8')]])}<button class="btn sec sm" id="sa">${t('t_all')}</button><button class="btn sec sm" id="sn">${t('t_none')}</button></div>
        ${fullAccess() ? '' : `<div class="zk-lock-note">🔒 ${pt('t_lock', { n: freeN() })} <a href="#g6-${freeN() + 1}">${pt('me_more')}</a></div>`}
        <div class="tlist">${groups}</div></div>
      <div class="ts-r"><div class="panel"><h3>⚙️ ${L3('Sozlamalar', 'Настройки', 'Settings')}</h3>
        <div class="ts-f" role="group" aria-labelledby="tsl1"><label id="tsl1">${t('t_count')}</label>${seg('count', TS.count, [[10, '10'], [20, '20'], [30, '30'], [50, '50']])}</div>
        <div class="ts-f" role="group" aria-labelledby="tsl2"><label id="tsl2">${t('t_diff')}</label>${seg('diff', TS.diff, [['mix', t('t_mix')], ['easy', t('easy')], ['medium', t('medium')], ['hard', t('hard')]])}</div>
        <div class="ts-f" role="group" aria-labelledby="tsl3"><label id="tsl3">${t('t_mode')}</label><div class="modes"><label><input type="radio" name="md" value="practice" ${TS.mode === 'practice' ? 'checked' : ''}> ${t('t_practice')}</label><label><input type="radio" name="md" value="exam" ${TS.mode === 'exam' ? 'checked' : ''}> ${t('t_exam')}</label></div></div>
        <div class="ts-go"><button class="btn grn big" id="tgo">▶ ${t('t_start')}</button></div><button class="btn sec big" id="tq" style="margin-top:8px">${t('t_quick')}</button><div id="terr" class="terr" role="alert"></div></div>
        ${hist.length ? `<div class="panel"><h3>🕘 ${t('history')}</h3>${hist.map((h) => `<div class="hist"><span>${new Date(h.d).toLocaleDateString()} — ${h.title}</span><b>${h.s}/${h.n}</b></div>`).join('')}</div>` : ''}
      </div></div></div>`;
    const updC = () => (document.getElementById('selc').textContent = `(${TS.sel.size} ${t('t_selected')})`); updC();
    app.querySelectorAll('.tlist input').forEach((c) => (c.onchange = () => { c.checked ? TS.sel.add(c.dataset.k) : TS.sel.delete(c.dataset.k); updC(); }));
    app.querySelectorAll('[data-seg]').forEach((s) => s.querySelectorAll('button').forEach((b) => (b.onclick = () => { const k = s.dataset.seg; TS[k] = k === 'count' ? +b.dataset.v : b.dataset.v; if (k === 'grade') TS.sel = new Set(openLessons().map((x) => x.join('-'))); testsPage(); const f = app.querySelector(`[data-seg="${k}"] [data-v="${b.dataset.v}"]`); if (f) f.focus({ preventScroll: true }); })));
    app.querySelectorAll('input[name=md]').forEach((r) => (r.onchange = () => (TS.mode = r.value)));
    document.getElementById('sa').onclick = () => { TS.sel = new Set(openLessons().map((x) => x.join('-'))); testsPage(); const f = document.getElementById('sa'); if (f) f.focus({ preventScroll: true }); };
    document.getElementById('sn').onclick = () => { TS.sel = new Set(); testsPage(); const f = document.getElementById('sn'); if (f) f.focus({ preventScroll: true }); };
    const tOpts = { onBack: () => testsPage(), onFinish: (s) => { if (XPok()) XP.test(s); return s; } };
    wireResume(pend, Object.assign({ onNew: () => testsPage() }, tOpts));
    const start = (sel, count, diff) => {
      if (!sel.length) { document.getElementById('terr').textContent = t('t_pick'); return; }
      const go = () => { const items = QB.build(sel, count, diff); const w = document.getElementById('tWrap'); w.innerHTML = '<div class="panel tr-panel"><div id="tRun"></div></div>'; runTest(document.getElementById('tRun'), items, { mode: TS.mode, title: `${t('nav_tests')} (${sel.length} ${L3('mavzu', 'тем', 'topics')})`, onNew: go, focus: true, keep: 'tests', ...tOpts }); window.scrollTo({ top: 0 }); };
      go();
    };
    document.getElementById('tgo').onclick = () => start([...TS.sel].map((k) => { const [g, n] = k.split('-'); return [g, +n]; }), TS.count, TS.diff);
    document.getElementById('tq').onclick = () => start(openLessons(), 20, 'mix');
  }
  let curTab = 'pages'; let lastTab = null; let lastAnnounced = '';
  function xinline(e) { return `<div class="xinline" data-x="${e.id}"><div class="ic">${e.icon || '🧪'}</div><div><h4>${tr(e.title)}</h4><p>${tr(e.desc)}</p></div><span class="play">${t('watch')}</span></div>`; }

  function quiz(el, qs) {
    let ans = {};
    function draw() {
      const done = Object.keys(ans).length, ok = Object.keys(ans).filter((k) => ans[k] === qs[k][1]).length;
      el.innerHTML = qs.map((q, i) => {
        const a = ans[i]; const st = a == null ? '' : a === q[1] ? 'ok' : 'bad';
        return `<div class="q ${st}"><div class="qt">${i + 1}. ${tr(q[0])}</div><div class="qa"><button data-i="${i}" data-v="1" ${a != null ? 'disabled' : ''}>${t('yes')}</button><button data-i="${i}" data-v="0" ${a != null ? 'disabled' : ''}>${t('no')}</button></div>${a != null ? `<div class="fb">${a === q[1] ? t('right') : t('wrong') + (q[1] ? t('yes') : t('no'))}${q[2] ? ' — ' + tr(q[2]) : ''}</div>` : ''}</div>`;
      }).join('') + (done === qs.length && qs.length ? `<div class="score">🏆 ${t('score')}: ${ok} / ${qs.length} <button class="btn sec" style="margin-left:auto;padding:7px 14px" id="qr">${t('retry')}</button></div>` : '');
      el.querySelectorAll('.qa button').forEach((b) => (b.onclick = () => { ans[b.dataset.i] = b.dataset.v === '1'; draw(); }));
      const r = el.querySelector('#qr'); if (r) r.onclick = () => { ans = {}; draw(); };
    }
    draw();
  }

  let labGrade = 0, labQ = ''; // 3D laboratoriya: sinf saralash va qidiruv (sahifa qayta ochilganda saqlanadi)
  function labList() {
    const groups = [[6, t('g6_t')], [7, t('g7_t')], [8, t('g8_t')]];
    const norm = (x) => String(x || '').toLowerCase().replace(/[‘’ʻʼ`']/g, '');
    const body = () => {
      const q = norm(labQ.trim());
      const html = groups.filter(([gr]) => !labGrade || labGrade === gr).map(([gr, name]) => {
        const items = Lab.list.filter((e) => (e.lessons || []).some((l) => l[0] === gr) && ((e.lessons[0] || [])[0] === gr) && (!q || norm(tr(e.title) + ' ' + tr(e.desc)).includes(q)));
        return items.length ? `<div class="sec-h" style="margin-top:28px"><h2>${name}</h2></div><div class="xgrid">${items.map(xcard).join('')}</div>` : '';
      }).join('');
      return html || `<div class="panel tc-empty" style="margin-top:28px">${L3('Bu so‘z bo‘yicha tajriba topilmadi.', 'Опыты по этому запросу не найдены.', 'No experiments match this search.')}</div>`;
    };
    app.innerHTML = `<div class="page-h lab"><div class="wrap"><div class="crumbs"><a href="#home">${t('nav_home')}</a> / ${t('nav_lab')}</div><h1>🧪 ${t('lab_h')}</h1><p>${t('lab_p')}</p></div></div>
    <div class="wrap"><div class="toolbar zk-labbar"><div class="seg" role="group" aria-label="${L3('Sinf', 'Класс', 'Grade')}"><button type="button" data-lg="0" class="${labGrade ? '' : 'on'}">${t('all')}</button>${groups.map(([gr]) => `<button type="button" data-lg="${gr}" class="${labGrade === gr ? 'on' : ''}">${L3(gr + '-sinf', gr + ' класс', 'Grade ' + gr)}</button>`).join('')}</div><input type="search" id="labQ" class="zk-labq" value="${labQ.replace(/"/g, '&quot;')}" placeholder="${L3('Tajriba qidirish…', 'Поиск опыта…', 'Search experiments…')}" aria-label="${L3('Tajriba qidirish', 'Поиск опыта', 'Search experiments')}" autocomplete="off"></div>
    <div id="labBody">${body()}</div></div>`;
    app.querySelectorAll('.zk-labbar [data-lg]').forEach((b) => (b.onclick = () => { labGrade = +b.dataset.lg; app.querySelectorAll('.zk-labbar [data-lg]').forEach((x) => x.classList.toggle('on', x === b)); document.getElementById('labBody').innerHTML = body(); }));
    const qi = document.getElementById('labQ');
    qi.oninput = () => { labQ = qi.value; document.getElementById('labBody').innerHTML = body(); };
  }
  function labPage(id) {
    const e = Lab.exps[id]; if (!e) return labList();
    const ls = lessonsOfExp(e);
    app.innerHTML = `<div class="wrap" style="padding-top:20px;padding-bottom:30px">
      <div class="crumbs" style="color:var(--muted);margin-bottom:10px"><a href="#lab">${t('back_lab')}</a></div>
      <h1 class="zk-lab-title"><span aria-hidden="true">${e.icon}</span> ${tr(e.title)}</h1><p style="margin:0 0 16px;color:var(--muted)">${tr(e.desc)}</p>
      <div class="labpage"><div class="lab-host" id="bigLab"></div></div>
      <div class="safety">⚠️ ${t('safety')}</div>
      <div id="zkLabGuide"></div>
      <div class="panel" style="margin-top:18px"><h3>📚 ${t('related')}</h3>${ls.map((x) => `<a href="#${x.g}-${x.n}" style="display:flex;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid var(--line)"><span class="lnum" style="width:32px;height:32px;font-size:13px;background:${ucStrong(UC[unitIdx(x.g, x.n) % UC.length])[0]};color:${ucStrong(UC[unitIdx(x.g, x.n) % UC.length])[1]}">${x.n}</span><span><b>${tr(x.L.t)}</b><br><small style="color:var(--muted)">${GN[x.g]}-${t('grade')}</small></span></a>`).join('')}</div>
    </div>`;
    const big = document.getElementById('bigLab');
    withLab(big, () => {
      labHandle = Lab.open(big, id, { autoplay: true });
      if (window.ZKLabGuide && labHandle) ZKLabGuide.mount(document.getElementById('zkLabGuide'), labHandle, { lang });
    });
  }
  // Klaviatura bilan bosiladigan element (div/img uchun): Enter/Space, fokuslanadi, nomi bor
  function pressable(el, fn, label) {
    el.onclick = fn; if (!/^(BUTTON|A)$/.test(el.tagName)) { el.tabIndex = 0; el.setAttribute('role', 'button'); }
    if (label) el.setAttribute('aria-label', label);
    el.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } };
  }
  // Oyna (dialog): ochilganda fokus ichkariga, Tab ichida aylanadi, yopilganda fokus joyiga qaytadi
  let dlgBack = null;
  const BG = 'header.top,#app,#bnav,footer,#zkSkip';
  const setInert = (on) => document.querySelectorAll(BG).forEach((n) => { if (on) n.setAttribute('inert', ''); else n.removeAttribute('inert'); });
  function dlgOpen(box, focusEl) {
    dlgBack = document.activeElement; setInert(true);
    box.onkeydown = (e) => {
      if (e.key !== 'Tab') return;
      const F = [...box.querySelectorAll('button,a[href],input,select,[tabindex]:not([tabindex="-1"])')].filter((x) => x.offsetParent !== null);
      if (!F.length) { e.preventDefault(); return; }
      const a = F[0], z = F[F.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    setTimeout(() => (focusEl || box).focus({ preventScroll: true }), 30);
  }
  function dlgClose() { setInert(false); const b = dlgBack; dlgBack = null; if (b && document.contains(b) && b.focus) b.focus({ preventScroll: true }); }
  function openModal(id) {
    const e = Lab.exps[id]; if (!e) return; destroyLab();
    document.getElementById('lmTitle').textContent = tr(e.title); document.getElementById('lmIcon').textContent = e.icon || '🧪';
    const m = document.getElementById('labModal'); m.classList.add('on');
    document.getElementById('lmClose').setAttribute('aria-label', L3('Yopish', 'Закрыть', 'Close'));
    const lh = document.getElementById('lmHost');
    if (!labOk(id)) { lh.innerHTML = `<div class="zk-pay-modal">${paywall('lab')}</div>`; bindPaywall(); dlgOpen(m, document.getElementById('lmClose')); return; }
    withLab(lh, () => { if (m.classList.contains('on')) modalHandle = Lab.open(lh, id, { autoplay: !matchMedia('(prefers-reduced-motion: reduce)').matches }); });
    dlgOpen(m, document.getElementById('lmClose'));
  }
  function closeModal() { const m = document.getElementById('labModal'); const was = m.classList.contains('on'); m.classList.remove('on'); if (modalHandle) { modalHandle.destroy(); modalHandle = null; } if (was) dlgClose(); }
  function closeZoom() { const z = document.getElementById('zoom'); if (z.classList.contains('on') || z.classList.contains('big')) { const zi = z.querySelector('img'); if (z.classList.contains('big') && zi && zi.dataset.cs != null) { zi.style.cssText = zi.dataset.cs; } z.classList.remove('on', 'big'); dlgClose(); } }
  document.getElementById('lmClose').onclick = closeModal;
  document.getElementById('labModal').onclick = (ev) => { if (ev.target.id === 'labModal') closeModal(); };

  function book(g, p) {
    const max = PMAX[g]; p = Math.max(0, Math.min(max - 1, p || 0)); if (p % 2 && p > 0) p -= 1;
    // Obunasiz: darslikning bepul mavzular sahifalarigacha qismi ochiq
    let lim = Infinity;
    if (!fullAccess()) { lim = 1; for (let k = 1; k <= Math.min(freeN(), B[g].lessons.length); k++) pagesOf(g, k).forEach((i) => { if (i > lim) lim = i; }); }
    const origLang = g === 'g6' ? 'uz' : 'en';
    if (!window.PAGES_TR) need('tr', () => book(g, bookPos[g] != null ? bookPos[g] : p));
    const trOf = (i) => { const T = window.PAGES_TR && window.PAGES_TR[g]; if (!T) return null; const off = g === 'g6' ? 1 : 2; const n = Math.floor((i - off) / 2), k = (i - off) % 2; return n >= 1 && T[n - 1] && T[n - 1][k] ? { n, k, h: T[n - 1][k] } : null; };
    const trAvail = lang !== origLang && ((!altHas(g, p) && trOf(p)) || (p + 1 < max && !altHas(g, p + 1) && trOf(p + 1)));
    const useTr = trAvail && bookTr;
    const cell = (i) => { const x = useTr && !altHas(g, i) && trOf(i); return x ? `<article class="trpage"><div class="trp-h"><span>${GN[g]}-${L3('SINF KIMYO', 'КЛАСС, ХИМИЯ', 'GRADE CHEMISTRY')}</span><span><a href="#${g}-${x.n}">${t('lesson')} ${x.n}</a> • ${i + 1}</span></div>${x.h}</article>` : pimg(g, i, bookFlip, 'alt=""'); };
    app.innerHTML = `<div class="page-h ${g}"><div class="wrap"><div class="crumbs"><a href="#home">${t('nav_home')}</a> / ${t('nav_book')}</div><h1>📖 ${t(g + '_t')}</h1><p>${t('book_h')}</p></div></div>
    <div class="wrap reader">
      <div class="seg"><button data-b="g6" class="${g === 'g6' ? 'on' : ''}">${t('nav_g6')}</button><button data-b="g7" class="${g === 'g7' ? 'on' : ''}">${t('nav_g7')}</button><button data-b="g8" class="${g === 'g8' ? 'on' : ''}">${t('nav_g8')}</button></div>
      <div class="ctl"><button type="button" class="btn sec" id="bp" aria-label="${L3('Oldingi sahifa', 'Предыдущая страница', 'Previous page')}">←</button><input id="bi" type="number" min="1" max="${max}" value="${p + 1}" aria-label="${L3('Sahifa raqami', 'Номер страницы', 'Page number')}"><span style="color:var(--muted)">/ ${max}</span><button type="button" class="btn sec" id="bn" aria-label="${L3('Keyingi sahifa', 'Следующая страница', 'Next page')}">→</button></div>
      ${trAvail ? `<div class="tr-bar" style="margin:4px 0 12px"><div class="note" style="margin:0;flex:1">${t(g === 'g6' ? 'tr_note_en' : 'tr_note_uz')}</div><button class="btn sec" id="bkTr" style="padding:8px 14px;font-size:13.5px">${bookTr ? t('show_orig') : t('show_tr')}</button></div>` : ''}
      <div class="tr-bar" style="margin:4px 0 12px"><div class="note" style="margin:0;flex:1">${t(pageLang(g, p, bookFlip) === 'uz' ? 'pg_in_uz' : 'pg_in_en')}</div><button class="btn sec" id="bkFlip" style="padding:8px 14px;font-size:13.5px">${t(pageLang(g, p, bookFlip) === 'uz' ? 'see_en' : 'see_uz')}</button></div>
      ${p > lim ? paywall('pages') : `<div class="spread${useTr ? ' trspread' : ''}">${cell(p)}${p + 1 < max && p + 1 <= lim ? cell(p + 1) : ''}</div>`}
    </div>`;
    document.getElementById('bkFlip').onclick = () => { bookFlip = !bookFlip; book(g, p); };
    const bt = document.getElementById('bkTr'); if (bt) bt.onclick = () => { bookTr = !bookTr; book(g, p); };
    const go = (q) => { bookPos[g] = q; book(g, q); };
    document.getElementById('bp').onclick = () => go(p - 2); document.getElementById('bn').onclick = () => go(p + 2);
    bindPaywall();
    document.getElementById('bi').onchange = (e) => go(+e.target.value - 1);
    app.querySelectorAll('[data-b]').forEach((b) => (b.onclick = () => (location.hash = 'book-' + b.dataset.b)));
    app.querySelectorAll('.spread img').forEach((im) => pressable(im, () => zoomImg(im), L3('Sahifani kattalashtirish', 'Увеличить страницу', 'Enlarge page')));
  }
  const bookPos = { g6: 0, g7: 0, g8: 0 }; let bookTr = true;
  document.onkeydown = (e) => {
    if (e.key === 'Escape') { closeModal(); closeZoom(); return; }
    if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !e.altKey && !e.ctrlKey && !e.metaKey) {
      const tg = e.target; if (tg && (tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA' || tg.tagName === 'SELECT' || tg.isContentEditable)) return;
      if (tg && tg.closest && tg.closest('[role=tablist],[role=radiogroup],[role=toolbar],.lab-host,.ptgrid')) return; // o'z strelkalari bor elementlar
      if (document.getElementById('labModal').classList.contains('on') || document.getElementById('zoom').classList.contains('on')) return;
      const m = (location.hash || '').match(/^#(g[678])-(\d+)$/); if (!m) return;
      const n = +m[2] + (e.key === 'ArrowRight' ? 1 : -1); if (n < 1 || n > B[m[1]].lessons.length) return;
      e.preventDefault(); location.hash = `${m[1]}-${n}`;
    }
  };

  // Darslik sahifalari — ochiq kitob: kompyuterda ikki sahifa yonma-yon, varaq aylanib o'tadi; telefonda bitta sahifa.
  // Rasmni bosish — avvalgidek kattalashtiradi. Klaviatura: ← → (kitob fokusda bo'lganda).
  function sjBook(host) {
    const src = [...host.querySelectorAll('.zk-sjimgs img')]; if (src.length < 2) return;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, one = () => innerWidth <= 760;
    const arr = (d) => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="${d}"/></svg>`;
    const wrap = document.createElement('div'); wrap.className = 'zk-bk'; wrap.tabIndex = 0; wrap.setAttribute('aria-label', L3('Darslik sahifalari', 'Страницы учебника', 'Textbook pages'));
    wrap.innerHTML = `<div class="zk-bk-spread"><div class="zk-bk-pg l"></div><div class="zk-bk-pg r"></div></div><div class="zk-bk-ctl"><button type="button" class="zk-ib" data-d="-1" aria-label="${L3('Oldingi sahifa', 'Предыдущая страница', 'Previous page')}">${arr('M15 5l-7 7 7 7')}</button><span aria-live="polite"></span><button type="button" class="zk-ib" data-d="1" aria-label="${L3('Keyingi sahifa', 'Следующая страница', 'Next page')}">${arr('M9 5l7 7-7 7')}</button></div>`;
    const list = host.querySelector('.zk-sjimgs'); list.hidden = true; list.style.display = 'none'; list.after(wrap);
    const sp = wrap.querySelector('.zk-bk-spread'), L = wrap.querySelector('.zk-bk-pg.l'), R = wrap.querySelector('.zk-bk-pg.r'), lab = wrap.querySelector('.zk-bk-ctl span');
    let i = 0, busy = false;
    const put = (slot, k) => { slot.innerHTML = ''; slot.classList.toggle('empty', !src[k]); if (!src[k]) return; const im = src[k].cloneNode(); im.removeAttribute('loading'); slot.appendChild(im); pressable(im, () => zoomImg(im), im.alt); };
    const draw = () => {
      const o = one(); sp.classList.toggle('one', o);
      if (o) { put(R, i); L.innerHTML = ''; lab.textContent = `${i + 1} / ${src.length}`; }
      else { if (i % 2) i -= 1; put(L, i); put(R, i + 1); lab.textContent = `${i + 1}–${Math.min(i + 2, src.length)} / ${src.length}`; }
      wrap.querySelector('[data-d="-1"]').disabled = i <= 0; wrap.querySelector('[data-d="1"]').disabled = i + (o ? 1 : 2) >= src.length;
    };
    const flip = (d) => {
      const st = one() ? 1 : 2, ni = i + d * st; if (busy || ni < 0 || ni >= src.length) return;
      if (one() || calm) { i = ni; draw(); return; }
      busy = true; const leaf = document.createElement('div'); leaf.className = 'zk-bk-leaf ' + (d > 0 ? 'fwd' : 'bwd');
      const face = (k) => `<div class="zk-bk-face">${src[k] ? `<img src="${src[k].getAttribute('src')}" alt="">` : ''}</div>`;
      leaf.innerHTML = d > 0 ? face(i + 1) + face(ni).replace('zk-bk-face', 'zk-bk-face b') : face(i) + face(ni + 1).replace('zk-bk-face', 'zk-bk-face b');
      if (d > 0) put(R, ni + 1); else put(L, ni);
      sp.appendChild(leaf); requestAnimationFrame(() => requestAnimationFrame(() => { leaf.style.transform = `rotateY(${d > 0 ? -180 : 180}deg)`; }));
      setTimeout(() => { i = ni; draw(); leaf.remove(); busy = false; }, 900);
    };
    wrap.querySelectorAll('.zk-bk-ctl button').forEach((b) => (b.onclick = () => flip(+b.dataset.d)));
    wrap.onkeydown = (e) => { if (e.target !== wrap) return; if (e.key === 'ArrowRight') { e.preventDefault(); flip(1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); flip(-1); } };
    let w0 = one(); const onR = () => { if (!wrap.isConnected) return removeEventListener('resize', onR); if (one() !== w0) { w0 = one(); draw(); } };
    addEventListener('resize', onR, { passive: true });
    draw();
  }
  function zoomImg(im) { const z = document.getElementById('zoom'); const zi = z.querySelector('img'); zi.src = im.getAttribute('src'); const h = +im.dataset.h || 1273; zi.style.cssText = `aspect-ratio:900/${h};object-fit:cover;object-position:${im.style.objectPosition};height:min(96vh, ${(96 * h / 900).toFixed(1)}vw);width:auto`; z.classList.remove('big'); z.classList.add('on'); zi.alt = im.getAttribute('alt') || ''; const zx = document.getElementById('zoomX'); if (zx) { zx.setAttribute('aria-label', L3('Yopish', 'Закрыть', 'Close')); zx.onclick = (e) => { e.stopPropagation(); closeZoom(); }; } dlgOpen(z, zx); }
  { const z = document.getElementById('zoom'); const zi = z.querySelector('img'); const touch = matchMedia('(pointer:coarse)').matches;
    z.onclick = (e) => { if (touch && e.target === zi) { const r0 = zi.getBoundingClientRect(); const fx = (e.clientX - r0.left) / r0.width, fy = (e.clientY - r0.top) / r0.height; const big = z.classList.toggle('big'); if (big) { zi.dataset.cs = zi.style.cssText; zi.style.height = 'auto'; zi.style.width = '240vw'; zi.style.maxWidth = 'none'; zi.style.maxHeight = 'none'; requestAnimationFrame(() => { const r = zi.getBoundingClientRect(); z.scrollTo({ left: fx * r.width - innerWidth / 2 + 20, top: fy * r.height - innerHeight / 2 + 20 }); }); } else { zi.style.cssText = zi.dataset.cs || ''; z.scrollTo(0, 0); } return; } z.classList.remove('on', 'big'); z.scrollTo(0, 0); dlgClose(); }; }

  /* ---------- search ---------- */
  const q = document.getElementById('q'), sres = document.getElementById('sres');
  let sIdx = -1;
  // lesson-number query: "5", "5-dars", "dars 5", "lesson 5", "7-12", "7 12", "7-sinf 12", "g7 12", "6.5"
  function parseNum(s) {
    s = s.replace(/[’'`ʻʼ]/g, '').trim();
    let m = s.match(/^(?:g)?([678])\s*(?:-?\s*sinf|-?\s*grade|-?\s*class)?\s*[-.,:/ ]\s*(?:dars|lesson|mavzu|topic|l)?\s*-?\s*(\d{1,2})(?:\s*-?\s*(?:dars|lesson|mavzu))?$/i);
    if (m) return { g: 'g' + m[1], n: +m[2] };
    m = s.match(/^(?:dars|lesson|mavzu|topic|№|#|l)?\s*-?\s*(\d{1,2})\s*-?\s*(?:dars|lesson|mavzu|topic)?$/i);
    if (m) return { g: null, n: +m[1] };
    return null;
  }
  const hit = (g, n, L, cls) => `<a href="#${g}-${n}" class="${cls || ''}"><span class="snum ${g}">${n}</span><span class="stx">${esc(tr(L.t))}<small>${GN[g]}-${t('grade')} • ${t('lesson')} ${n}</small></span></a>`;
  q.oninput = () => {
    const raw = q.value.trim(), s = raw.toLowerCase(); sIdx = -1;
    const num = parseNum(s);
    if (!num && s.length < 2) { clearTimeout(srchSay._t); sres.classList.remove('on'); q.setAttribute('aria-expanded', 'false'); return; }
    const out = [], seen = new Set();
    if (num) {
      visG().forEach((g) => { if (num.g && num.g !== g) return; const L = B[g].lessons[num.n - 1]; if (L) { out.push(hit(g, num.n, L, 'top')); seen.add(g + num.n); } });
      if (!out.length) out.push(`<a class="muted" role="option" aria-disabled="true">${t('no_lesson_n').replace('{n}', num.n)}</a>`);
    }
    if (s.length >= 2) {
      visG().forEach((g) => B[g].lessons.forEach((L, i) => { if (seen.has(g + (i + 1))) return; const hay = [L.t.uz, L.t.en, ...(L.pts || []).flatMap((p) => [p.uz, p.en]), ...(L.terms || []).flatMap((x) => [x[0].uz, x[0].en])].join(' ').toLowerCase(); if (hay.includes(s)) out.push(hit(g, i + 1, L)); }));
      Lab.list.forEach((e) => { if ((e.title.uz + e.title.en + e.desc.uz + e.desc.en).toLowerCase().includes(s)) out.push(`<a href="#lab-${e.id}"><span class="snum lab">${e.icon}</span><span class="stx">${esc(tr(e.title))}<small>3D ${t('exp_word')}</small></span></a>`); });
    }
    sres.innerHTML = out.slice(0, 14).join('') || `<a class="muted" role="option" aria-disabled="true">${t('nores')}</a>`; sres.classList.add('on');
    links().forEach((a, i) => { a.id = 'sr' + i; a.tabIndex = -1; a.setAttribute('role', 'option'); a.setAttribute('aria-selected', 'false'); });
    q.setAttribute('aria-expanded', 'true'); q.removeAttribute('aria-activedescendant');
    clearTimeout(srchSay._t); srchSay._t = setTimeout(() => { const an = document.getElementById('zkAnnounce'); if (!an) return; const n = links().length; an.textContent = ''; setTimeout(() => (an.textContent = n ? `${n} ${L3('ta natija', 'результатов', 'results')}` : t('nores')), 40); }, 450);
    if (num && sres.querySelector('a[href]')) { sIdx = 0; mark(); }
  };
  const links = () => [...sres.querySelectorAll('a[href]')]; const srchSay = {};
  function mark() { links().forEach((a, i) => { a.classList.toggle('sel', i === sIdx); a.setAttribute('aria-selected', String(i === sIdx)); }); const a = links()[sIdx]; if (a) { a.scrollIntoView({ block: 'nearest' }); q.setAttribute('aria-activedescendant', a.id); } }
  q.onkeydown = (e) => {
    const L = links(); if (!sres.classList.contains('on') || !L.length) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); sIdx = (sIdx + 1) % L.length; mark(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sIdx = (sIdx - 1 + L.length) % L.length; mark(); }
    else if (e.key === 'Enter') { e.preventDefault(); clearTimeout(srchSay._t); const a = L[Math.max(0, sIdx)]; location.hash = a.getAttribute('href'); q.value = ''; q.blur(); sres.classList.remove('on'); }
    else if (e.key === 'Escape') { e.preventDefault(); clearTimeout(srchSay._t); sres.classList.remove('on'); q.setAttribute('aria-expanded', 'false'); q.blur(); }
  };
  q.onfocus = () => { if (q.value.trim()) q.oninput(); };
  q.onblur = () => setTimeout(() => { clearTimeout(srchSay._t); sres.classList.remove('on'); q.setAttribute('aria-expanded', 'false'); }, 200);
  sres.onclick = () => { q.value = ''; sres.classList.remove('on'); };

  // «Xatolar ustida ishlash» (xato.js) uchun: mavzu nomi va tinglash savollarining ovozi (o'qituvchi yozuvi darsdan qayta olinadi)
  const mistCtx = {
    title: (it) => (B[it.g] && B[it.g].lessons[it.n - 1] ? lessonTitle({ g: it.g, n: it.n }) : L3('Kimyo', 'Химия', 'Chemistry')),
    prep: (items) => Promise.all(items.filter((x) => x.say).map(async (x) => {
      const m = (x.h || '').match(/^#s\/([a-z]+)\/(\d+)\/(\d+)\/(\d+)$/), sj = m && SJ().get(m[1]); if (!sj) return;
      x.au = (await loadSjAudio(sj, { grade: +m[2], part: +m[3] }, +m[4]))[auKey(x.say)] || '';
    })),
    canPlay: (it) => !!it.au || (!!window.speechSynthesis && hasVoice(it.sl) !== false),
    play: (it) => (it.au ? playClip(it.au) : sjSay(it.say, it.sl || 'en-GB')),
  };

  /* ---------- router ---------- */
  let lastRoute = '';
  // Sahifalar orasida silliq o'tish: View Transitions API (Chrome/Edge 111+, Safari 18+) bilan
  // eski sahifa tez so'nadi, yangisi yumshoq paydo bo'ladi; header va pastki menyu joyida qoladi.
  // Qo'llamaydigan brauzerda — oddiy qisqa fade (brand.css). "Harakatni kamaytirish" yoqilgan bo'lsa — animatsiyasiz.
  function route(reason) {
    const render = () => renderRoute(reason);
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (document.startViewTransition && !reduce && lastRoute !== '' && document.visibilityState === 'visible') {
      const root = document.documentElement, sw = document.body.dataset.swipe; // telefonda surish yo'nalishi
      const cls = ['zk-vt'].concat(sw === 'l' || sw === 'r' ? ['zk-vt-' + sw] : []);
      root.classList.add(...cls);
      try {
        const seq = String(Date.now() + Math.random()); root.dataset.vtSeq = seq;
        const vt = document.startViewTransition(render);
        // tez-tez almashganda oldingi animatsiya "skipped" bo'ladi — bu xato emas, jim yutiladi;
        // klass faqat oxirgi animatsiya tugaganda olinadi
        const quiet = () => {}; vt.ready.catch(quiet); vt.updateCallbackDone.catch((e) => console.error('route render', e));
        vt.finished.catch(quiet).finally(() => { if (root.dataset.vtSeq === seq) root.classList.remove(...cls); });
        return;
      } catch (e) { root.classList.remove('zk-vt'); }
    }
    render();
  }
  // <html> uslubiga tegmaymiz: har o'zgarishi butun sahifa uslubini qayta hisoblatardi (sahifa o'tishida 2 marta). Allaqachon tepada bo'lsa — hech narsa qilmaymiz.
  function toTop() { if (!window.scrollY && !document.documentElement.scrollTop) return; try { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); } catch (e) { const st = document.documentElement.style; const prev = st.scrollBehavior; st.scrollBehavior = 'auto'; window.scrollTo(0, 0); st.scrollBehavior = prev; } }
  // Segment tugmalari (.seg / .modes) holati ekran o'quvchiga aria-pressed orqali bildiriladi.
  // Tugmalar ko'p joyda qo'lda yaratiladi, shuning uchun bitta kuzatuvchi .on klassini kuzatib boradi.
  const syncPressed = (root) => root.querySelectorAll('.seg > button, .modes > button, #tcTabs > button, .tc-chips > button').forEach((b) => {
    if (b.getAttribute('role') === 'tab' || b.getAttribute('role') === 'radio') return;
    const v = String(b.classList.contains('on')); if (b.getAttribute('aria-pressed') !== v) b.setAttribute('aria-pressed', v);
    if (!b.hasAttribute('type')) b.type = 'button';
  });
  // Yonga suriladigan jadvallar klaviatura bilan ham surilsin (Tab, keyin strelkalar).
  const syncScroll = (root) => root.querySelectorAll('.ad-tw, .tc-wrap, .ex-tbl-w, .ad-students-panel').forEach((e) => {
    const on = e.scrollWidth > e.clientWidth + 1 || (e.scrollHeight > e.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(e).overflowY));
    if (on && !e.hasAttribute('tabindex')) { e.tabIndex = 0; e.setAttribute('role', 'region'); e.setAttribute('aria-label', L3('Jadval', 'Таблица', 'Table')); }
  });
  try {
    const appEl = document.getElementById('app');
    if (appEl && 'MutationObserver' in window) new MutationObserver((ms) => {
      for (const m of ms) { if (m.type === 'childList') { if (!syncPressed._q) { syncPressed._q = 1; requestAnimationFrame(() => { syncPressed._q = 0; syncPressed(appEl); syncScroll(appEl); }); } return; } const tg = m.target; if (tg.parentElement && tg.parentElement.matches('.seg,.modes,#tcTabs,.tc-chips')) { syncPressed(tg.parentElement); } }
    }).observe(appEl, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
  } catch (e) { }
  function renderRoute(reason) {
    window.ZKStudy?.dispose();
    applyKids();
    const h = (location.hash || '#home').slice(1);
    const newPage = h !== lastRoute && !(h.match(/-\d+$/) && lastRoute === h);
    // Faqat til o'zgarganda shu sahifadagi urinishni saqlaymiz.
    const redraw = !newPage && reason === 'language' ? testRedraw.get(app.querySelector('#tRun, #quiz')) : null;
    if (newPage) toTop();
    destroyLab(); closeModal(); closeZoom(); document.getElementById('nav').classList.remove('open'); document.getElementById('burger').setAttribute('aria-expanded', 'false');
    let m, navKey = 'home';
    { // sarlavhadagi fan nomi faqat fan tanlanganda: fan sahifalari (#s/<fan>) va kimyo bo'limlari; bosh sahifa va boshqa joylarda — yashirin
      const chip = document.querySelector('header.top .zk-subject'); const sm = h.match(/^s\/([a-z]+)/); const sj = sm && window.ZKSubjects ? ZKSubjects.get(sm[1]) : null;
      const chem = /^(kimyo|g[678](-\d+)?|lab(-.+)?|tests|ptable(-\d+)?|book-g[678])$/.test(h);
      const landing = h === 'home' || !h;
      document.body.classList.toggle('za-landing', landing);
      applySubj();
      const cur = sj && !sj.native ? sj : null;
      if (window.ZKFx) ZKFx.theme(cur ? cur.color : null);
      // umumiy sahifalar (fanlar ro'yxati, sinf, profil, kundalik, panellar): menyu bosh sahifadagidek — kimyo bo'limlari yo'qolib qolmaydi
      const neutral = landing || /^(fanlar|sinf\/\d+|me|xatolar|kundalik|certificate|teacher|admin|exams(\/.*)?|exam\/.+|live\/.+)$/.test(h);
      document.body.classList.toggle('zk-chemctx', chem || !!sj?.native || (neutral && pickable().includes('chem')));
      gradeMenuFor(chem ? SJ().get('chem') : sj);
      {
        const gm = h.match(/^s\/[a-z]+\/(\d+)/);
        const gg = cur ? (myGrade(cur.id) || (gm && +gm[1]) || sjPick[cur.id] || availableGrades(cur)[0] || cur.grades[0]) : 0;
        const topics = document.getElementById('zaTopics');
        topics.hidden = !cur;
        if (cur) {
          topics.href = `#s/${cur.id}/${gg}/topics`;
          topics.setAttribute('aria-label', SN(cur) + ' · ' + GL(cur,gg) + ' · ' + t('t_topics'));
        } else topics.removeAttribute('href');
        document.querySelectorAll('.zk-sjtests').forEach((a) => { a.href = cur ? `#s/${cur.id}/${gg}/test` : '#fanlar'; a.hidden = !cur; });
      }
      if (chip) { const nm = sj ? SN(sj) : chem ? L3('Kimyo', 'Химия', 'Chemistry') : ''; chip.hidden = !nm; chip.textContent = nm.toUpperCase(); if (nm) chip.setAttribute('aria-label', nm); else chip.removeAttribute('aria-label'); }
    }
    { const cm = chemMine(), gm = h.match(/^(?:book-)?(g[678])(?:-\d+)?$/); if (cm && gm && gm[1] !== cm) { location.replace('#' + (h.startsWith('book-') ? 'book-' : '') + cm); return; } } // o'quvchi boshqa sinf kimyosini ochmaydi
    let lockR = null, lm;
    if (!fullAccess()) {
      if ((lm = h.match(/^(g[678])-(\d+)$/)) && !lessonOk(+lm[2])) lockR = lm[1];
      else if ((lm = h.match(/^lab-(.+)$/)) && window.Lab && Lab.exps[lm[1]] && !labOk(lm[1])) lockR = 'lab';
    }
    if (lockR) { app.innerHTML = `<div class="page-h"><div class="wrap"><div class="crumbs"><a href="#home">${t('nav_home')}</a></div></div></div><div class="wrap" style="padding-bottom:48px">${paywall(lockR === 'lab' ? 'lab' : 'lesson')}</div>`; bindPaywall(); navKey = lockR; }
    else if (h === 'home' || h === '') homeRoute();
    else if (h === 'kundalik' && window.ZKAuth?.user && window.ZKDiary) {
      ZKDiary(app,lang); navKey='me';
    }
    else if (/^(xarita|ustoz|arena)(\/\d+){0,2}$/.test(h)) {
      if (!window.ZKStudy) { app.innerHTML = `<div class="wrap">${lazyBox()}</div>`; need('study', renderRoute); }
      else {
        const courses = visibleSj().flatMap(sj => availableGrades(sj).map(g => ({
          id: sj.id, title: SN(sj), grade: GL(sj, g), g,
          topics: () => {
            if (sj.native) {
              const k = 'g' + g;
              return (B[k]?.lessons || []).map((l, i) => ({
                title: tr(l.t), n: i + 1, href: '#' + k + '-' + (i + 1), open: lessonOk(i + 1),
                score: XPok() ? XP.s.L?.[k + '-' + (i + 1)]?.best * 10 : null,
                read: () => [...(l.pts || []), ...(l.intro || [])].map(tr),
              }));
            }
            return SJ().books(sj.id, g).flatMap(b => b.topics.map((tp, i) => {
              const n = i + 1, num = gnum(b, n);
              return {
                title: tp[lang] || tp.t, n: num, href: `#s/${sj.id}/${g}/${b.part}/${n}`,
                open: !window.ZKAuth || ZKAuth.canPaid(sj.id) || ZKSub.lessonOpen(false, num, freeN()),
                score: sjBest(`${sj.id}-${g}-${b.part}-${n}`),
                read: async () => {
                  const d = await fetchSjLesson(sj, b, n);
                  if (!d) return [];
                  return [...arr(d.words).map(w => w.w + ' — ' + sjL(w)),
                    ...arr(d.summary?.[lang] || d.summary?.uz), ...arr(d.phrases).map(w => w.t + ' — ' + sjL(w)), sjL(d.goal)];
                },
              };
            }));
          },
        })));
        ZKStudy.render(app, { h, lang, t: L3, courses, nav: studyLinks() });
      }
    }
    else if (h === 'kimyo') home();
    else if ((m = h.match(/^s\/([a-z]+)\/(\d+)\/topics$/))) {
      subjectPage(m[1], +m[2]);
      navKey = 'topics';
    }
    else if ((m = h.match(/^sinf\/(\d+)$/))) { gradeSubjects(+m[1]); navKey = h; }
    else if (h === 'pick') { pickPage(); navKey = 'pick'; }
    else if (h === 'fanlar') { subjectsPage(); navKey = 'fanlar'; }
    else if ((m = h.match(/^s\/([a-z]+)\/(\d+)\/test$/))) { navKey = 'sjtest'; subjectTests(m[1], +m[2], redraw); }
    else if ((m = h.match(/^s\/([a-z]+)(?:\/(\d+)(?:\/(\d+)\/(\d+))?)?$/))) {
      navKey = 'fanlar';
      if (m[4]) subjectTopic(m[1], +m[2], +m[3], +m[4], undefined, redraw); else if (m[2]) subjectGrade(m[1], +m[2]); else subjectPage(m[1]);
    }
    else if (h === 'g6' || h === 'g7' || h === 'g8') { list(h); navKey = h; }
    else if ((m = h.match(/^(g[678])-(\d+)$/))) { if (lastRoute.split('-')[0] !== m[1] || !lastRoute.match(/-\d+$/)) curTab = 'pages'; lesson(m[1], +m[2], curTab, redraw); navKey = m[1]; }
    else if (h === 'tests') { testsPage(redraw); navKey = 'tests'; }
    else if ((m = h.match(/^ptable(?:-(\d+))?$/))) { if (window.PT) PT.render(app, { lang, t, tr, B, z: m[1] ? +m[1] : null }); else { app.innerHTML = `<div class="wrap">${lazyBox()}</div>`; need('pt', renderRoute); } navKey = 'pt'; }
    else if (h === 'me') { if (XPok()) { XP.page(app, { t, tr, B }); if (window.ZKDashboard) { const ph = app.querySelector('.page-h'); const dash = ZKDashboard.render({ lang, tr, B }); if (ph) ph.insertAdjacentHTML('afterend', dash); else app.insertAdjacentHTML('afterbegin', dash); } const sc = subCard(); if (sc) { const ph2 = app.querySelector('.page-h'); if (ph2) ph2.insertAdjacentHTML('afterend', sc); } if (window.ZKPwa) { const pc = ZKPwa.card(); if (pc) { app.insertAdjacentHTML('beforeend', `<div class="wrap zk-pwa-wrap">${pc}</div>`); ZKPwa.wire(app); } } /* profil oxirida: ilova sifatida o‘rnatish */ if (window.ZKTg) ZKTg.mount(app); { const u = window.ZKAuth && ZKAuth.user, pri = u && u.role === 'student' && SJ().clsStage && SJ().clsStage(u.cls) === 'pri'; let v = null; try { v = localStorage.getItem('zk_kids'); } catch (e) { }
        if (pri || v !== null) { const on = kidsOn(); app.insertAdjacentHTML('beforeend', `<div class="wrap zk-pwa-wrap"><section class="panel zk-kids-card"><div><h3>🧸 ${L3('Kichiklar ko‘rinishi', 'Режим для младших', 'Kids view')}</h3><p class="tc-mut">${L3('Katta tugmalar, yorqin ranglar, kamroq matn va yulduzchali natija.', 'Крупные кнопки, яркие цвета, меньше текста и звёзды за результат.', 'Big buttons, bright colours, less text and stars for results.')}</p></div><button type="button" class="btn ${on ? 'sec' : 'pri'}" id="kidsTg" aria-pressed="${on}">${on ? L3('O‘chirish', 'Выключить', 'Turn off') : L3('Yoqish', 'Включить', 'Turn on')}</button></section></div>`);
          app.querySelector('#kidsTg').onclick = () => { try { localStorage.setItem('zk_kids', kidsOn() ? '0' : '1'); } catch (e) { } renderRoute(); }; } } if (window.ZKFx) ZKFx.profile(app, { lang }); } else home(); navKey = 'me'; }
    else if (h === 'xatolar' && XPok()) { if (window.ZKMist) ZKMist.page(app, mistCtx, !newPage && reason === 'language'); else app.innerHTML = `<div class="wrap">${lazyBox()}</div>`; navKey = 'me'; }
    else if (h === 'certificate') { if (window.ZKCertificate && XPok()) ZKCertificate.render(app, { lang, B }); else home(); navKey = 'me'; }
    else if (h === 'admin' && window.ZKAuth && ZKAuth.isAdmin()) { if (window.ZKA) ZKA.render(app, { t, tr, B, lang, GC }); else { app.innerHTML = `<div class="wrap">${lazyBox()}</div>`; need('staff', renderRoute); } navKey = 'admin'; }
    else if (h === 'teacher' && window.ZKAuth && ZKAuth.isStaff()) { if (window.ZKT) ZKT.render(app, { t, tr, B, lang, GC }); else { app.innerHTML = `<div class="wrap">${lazyBox()}</div>`; need('staff', renderRoute); } navKey = 'teacher'; }
    else if (h === 'exams' || h.startsWith('exams/') || h.startsWith('exam/') || h.startsWith('live/')) { if (window.ZKExam) ZKExam.render(app, h); else app.innerHTML = `<div class="wrap">${lazyBox()}</div>`; navKey = 'exams'; }
    else if (h === 'lab') { labList(); navKey = 'lab'; }
    else if ((m = h.match(/^lab-(.+)$/))) { labPage(m[1]); navKey = 'lab'; }
    else if ((m = h.match(/^book-(g[678])$/))) { book(m[1], bookPos[m[1]]); navKey = 'book'; }
    else homeRoute();
    if (window.ZKMist) ZKMist.place(app, h);
    if (newPage) { toTop(); requestAnimationFrame(toTop); } // silliq scroll emas — darhol yuqoriga (rasmlar yuklansa ham)
    lastRoute = h;
    document.querySelectorAll('nav.main a, .bnav a').forEach((a) => {
      const on = a.closest('#navSubjMenu')
        ? a.hash === '#' + h || (a.hash.startsWith('#s/') && h.startsWith(a.hash.slice(1) + '/'))
        : a.dataset.nav === navKey;
      a.classList.toggle('on', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    // Sahifa sarlavhasi (brauzer tabi) va ekran o'quvchilar uchun e'lon; yangi sahifada fokus sarlavhaga o'tadi
    const h1 = app.querySelector('h1'), hc = h1 && h1.cloneNode(true); if (hc) hc.querySelectorAll('.lnum,.lstat,[aria-hidden="true"]').forEach((x) => x.remove()); const h1t = hc ? hc.textContent.replace(/\s+/g, ' ').trim() : '';
    const isHome = !!app.querySelector('.zk-hero-v3'); const fbT = ({ tests: t('nav_tests'), ptable: t('nav_pt'), kundalik: L3('Elektron kundalik', 'Электронный дневник', 'E-diary') })[h.split('-')[0]] || ''; // sarlavha hali chizilmagan (yuklanayotgan) sahifalar uchun
    const tt = (h1t || fbT).replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, '').trim();
    document.title = (tt && !isHome ? tt + ' · ' : '') + (L3('Zukko Akademiyasi', 'Zukko Akademiyasi', 'Zukko Academy'));
    if (newPage && lastAnnounced !== '') {
      const an = document.getElementById('zkAnnounce'); if (an) { an.textContent = ''; setTimeout(() => (an.textContent = h1t || document.title), 60); }
      // fokus sahifa chizilgandan keyin beriladi: darhol focus() yangi sahifani majburan joylashtirardi, keyin icons.js va XP yana o'zgartirib, ikkinchi marta (telefonda ~0.2 s sekinlik)
      const canF = () => document.activeElement && (document.activeElement === document.body || !document.activeElement.closest('header,#bnav,.zk-gate,.lesson-top .tabs'));
      const was = document.activeElement; // kutish paytida foydalanuvchi boshqa joyni tanlasa, fokusni tortib olmaymiz
      if (h1 && canF()) requestAnimationFrame(() => setTimeout(() => { const ae = document.activeElement; if (h1.isConnected && (ae === was || ae === document.body || !ae)) { h1.tabIndex = -1; h1.focus({ preventScroll: true }); } }, 0));
    }
    if (navKey === 'topics') requestAnimationFrame(() => requestAnimationFrame(() => {
      if (location.hash === '#' + h) app.querySelector('.zk-sjbook, .zk-sjsoon')?.scrollIntoView({block:'start'});
    }));
    lastAnnounced = h;
    const gBtn = document.getElementById('navGradesBtn'); if (gBtn) { gBtn.classList.toggle('on', /^(g[678]|sinf\/\d+)$/.test(navKey)); gradesMenu(false); }
    const sBtn = document.getElementById('navSubjBtn'); if (sBtn) sBtn.classList.toggle('on', navKey === 'fanlar');
    if (XPok()) XP.refresh();
    /* yangi sahifa elementlari #app.enter ostida o'z-o'zidan animatsiya oladi — majburiy qayta hisoblash (offsetWidth) shart emas, u har o'tishda butun sahifani ikki marta joylashtirardi */
    app.classList.toggle('enter', !document.documentElement.classList.contains('zk-vt'));
  }
  window.addEventListener('hashchange', route);
  window.addEventListener('zk:mist', () => { const h = location.hash.slice(1) || 'home'; if (h === 'xatolar') renderRoute(); else ZKMist.place(app, h); }, { once: true });
  document.querySelectorAll('.lang button[data-lang]').forEach((b) => (b.onclick = () => { const inMenu = !!b.closest('#langMenu'); if (inMenu) { langMenu(false); const lb = document.getElementById('langBtn'); if (lb) lb.focus({ preventScroll: true }); } setLang(b.dataset.lang); }));
  // Til tanlash — pastga ochiladigan menyu (UZ / RU / EN)
  function langMenu(open) {
    const dd = document.getElementById('langDD'), btn = document.getElementById('langBtn'), menu = document.getElementById('langMenu');
    if (!dd || !btn || !menu) return;
    menu.hidden = !open; btn.setAttribute('aria-expanded', String(open)); dd.classList.toggle('open', open);
  }
  {
    const dd = document.getElementById('langDD'), btn = document.getElementById('langBtn'), menu = document.getElementById('langMenu');
    if (dd && btn && menu) {
      btn.onclick = (e) => { e.stopPropagation(); const open = menu.hidden; langMenu(open); if (open) (menu.querySelector('.on') || menu.querySelector('button')).focus({ preventScroll: true }); };
      document.addEventListener('click', (e) => { if (!menu.hidden && !dd.contains(e.target)) langMenu(false); });
      dd.addEventListener('focusout', (e) => { if (!menu.hidden && e.relatedTarget && !dd.contains(e.relatedTarget)) langMenu(false); });
      dd.addEventListener('keydown', (e) => {
        const Ls = [...menu.querySelectorAll('button')], i = Ls.indexOf(document.activeElement);
        if (e.key === 'Escape' && !menu.hidden) { e.preventDefault(); e.stopPropagation(); langMenu(false); btn.focus(); }
        else if (e.key === 'ArrowDown') { e.preventDefault(); if (menu.hidden) langMenu(true); Ls[(i + 1) % Ls.length].focus(); }
        else if (e.key === 'ArrowUp' && !menu.hidden) { e.preventDefault(); Ls[(i - 1 + Ls.length) % Ls.length].focus(); }
      });
    }
  }
  document.getElementById('burger').onclick = () => { const nv = document.getElementById('nav'), o = nv.classList.toggle('open'); document.getElementById('burger').setAttribute('aria-expanded', String(o)); if (o) { const f = nv.querySelector('a[href],button'); if (f) setTimeout(() => f.focus(), 30); } };
  document.getElementById('burger').addEventListener('keydown', (e) => { const nv = document.getElementById('nav'); if (e.key === 'Escape' && nv.classList.contains('open')) { nv.classList.remove('open'); e.currentTarget.setAttribute('aria-expanded', 'false'); } });
  document.getElementById('nav').addEventListener('keydown', (e) => { const nv = e.currentTarget; if (e.key === 'Escape' && nv.classList.contains('open')) { nv.classList.remove('open'); const bg = document.getElementById('burger'); bg.setAttribute('aria-expanded', 'false'); bg.focus(); } });
  // "Asosiy qismga o'tish": klaviatura foydalanuvchisi header tugmalarini aylanib o'tmaydi
  { const sk = document.getElementById('zkSkip'); if (sk) sk.onclick = () => { const h1 = app.querySelector('h1'); const tg = h1 || app; if (h1) h1.tabIndex = -1; tg.focus(); }; }
  // Header'dagi ochiladigan menyular: "Sinflar" (kimyo 6–8) va "Fanlar" (Zukko Akademiyasi fanlari)
  var DD = [['navGrades', 'navGradesBtn', 'navGradesMenu'], ['navSubj', 'navSubjBtn', 'navSubjMenu']];
  function ddMenu(k, open) {
    if (!DD) return; // yuklanish boshida (var — hali qiymatsiz)
    const btn = document.getElementById(DD[k][1]), menu = document.getElementById(DD[k][2]);
    if (!btn || !menu) return;
    menu.hidden = !open; btn.setAttribute('aria-expanded', String(open)); btn.classList.toggle('open', open);
    if (menu.id === 'navSubjMenu') document.documentElement.classList.toggle('zk-subject-menu-open', open);
  }
  // Ekran torayganda menyu yashirinsa, sahifa qulflangan holda qolmasin.
  const compactNav = matchMedia('(max-width: 1180px)');
  const closeHiddenSubjects = () => {
    if (compactNav.matches && !document.getElementById('nav').classList.contains('open')) ddMenu(1, false);
  };
  if (compactNav.addEventListener) compactNav.addEventListener('change', closeHiddenSubjects);
  else compactNav.addListener(closeHiddenSubjects);
  function gradesMenu(open) { ddMenu(0, open); if (!open) ddMenu(1, false); }
  DD.forEach(([g, b, m], k) => {
    const grp = document.getElementById(g), btn = document.getElementById(b), menu = document.getElementById(m);
    if (!grp || !btn || !menu) return;
    btn.onclick = (e) => { e.stopPropagation(); const open = menu.hidden; DD.forEach((_, o) => o !== k && ddMenu(o, false)); ddMenu(k, open); if (open) menu.querySelector('a')?.focus(); };
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) ddMenu(k, false); });
    document.addEventListener('click', (e) => { if (!menu.hidden && !grp.contains(e.target)) ddMenu(k, false); });
    grp.addEventListener('focusout', (e) => { if (!menu.hidden && e.relatedTarget && !grp.contains(e.relatedTarget)) ddMenu(k, false); });
    grp.addEventListener('keydown', (e) => {
      const Ls = [...menu.querySelectorAll('a')], i = Ls.indexOf(document.activeElement);
      if (e.key === 'Escape' && !menu.hidden) { e.preventDefault(); e.stopPropagation(); ddMenu(k, false); btn.focus(); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); if (menu.hidden) ddMenu(k, true); Ls[(i + 1) % Ls.length].focus(); }
      else if (e.key === 'ArrowUp' && !menu.hidden) { e.preventDefault(); Ls[(i - 1 + Ls.length) % Ls.length].focus(); }
    });
  });
  setLang(lang);
})();

// Yuqori panel sig'ishi (kompyuter): avval qidiruv kapsulasi (belgi + «Qidirish») va to'liq menyu.
// Panel ekranga sig'masa (masalan, ruscha uzun menyu bandlari) bosqichma-bosqich ixchamlanadi:
// zk-nc — menyu bandlari zichroq, zk-qc — qidiruv faqat belgi, zk-lc — logotip yozuvisiz. Uslublar design-v4.css da.
(function () {
  const h = document.querySelector('header.top'), w = h && h.querySelector('.wrap');
  if (!w) return;
  const STEPS = ['zk-nc', 'zk-qc', 'zk-lc'];
  let raf = 0;
  const over = () => w.scrollWidth > w.clientWidth + 1;
  let key = '';
  function fit() {
    raf = 0;
    // panel kengligi va yozuvlari o'zgarmagan bo'lsa o'lchamaymiz: har o'lchash butun sahifa uslubini qayta hisoblatadi (sahifa o'tishida sekinlik)
    const k = innerWidth + '|' + document.documentElement.lang + '|' + w.textContent.length + '|' + w.querySelectorAll('[hidden]').length;
    if (k === key) return;
    key = k;
    const has = STEPS.filter((c) => h.classList.contains(c)); // yo'q klassni olib tashlash ham atributni «o'zgartiradi» — faqat borini
    if (has.length) h.classList.remove(...has);
    if (innerWidth <= 1100) return; // menyu yashirin — ixchamlash kerak emas
    for (const c of STEPS) { if (!over()) break; h.classList.add(c); }
  }
  const later = () => { if (!raf) raf = requestAnimationFrame(fit); };
  addEventListener('resize', later);
  new MutationObserver(later).observe(w, { childList: true, subtree: true, characterData: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { key = ''; later(); });
  later();
  // sahifa aylantirilganda panel qalinroq shisha bo'ladi (design-v4.css: header.top.zk-scrolled)
  let sraf = 0;
  const onScroll = () => { sraf = 0; h.classList.toggle('zk-scrolled', scrollY > 8); };
  addEventListener('scroll', () => { if (!sraf) sraf = requestAnimationFrame(onScroll); }, { passive: true });
  onScroll();
})();
