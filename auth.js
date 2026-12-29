/* Zukko Kimyo — login tizimi (Firebase Authentication + Firestore)
 * firebase-config.js bo'sh bo'lsa -> login o'chiq (ochiq demo rejim).
 * URL'da ?mock bo'lsa -> sinov rejimi (hammasi brauzerda saqlanadi, serversiz).
 */
(function () {
  const CFG = window.ZK_CONFIG || {};
  const FB = CFG.firebase || {};
  const MOCK = CFG.mock === true || (/[?&]mock\b/.test(location.search) && !FB.apiKey); // haqiqiy sozlamada ?mock ishlamaydi
  const ON = MOCK || !!(FB.apiKey && FB.projectId);
  const DOMAIN = CFG.loginDomain || 'zukko-kimyo.uz';
  const PKEY = 'zk_prog';
  const SDK = 'https://www.gstatic.com/firebasejs/10.14.1/';

  const S = {
    uz: {
      title: 'Zukko Akademiyasi', sub: 'Zukko Xalqaro Maktabi darsliklari: matematika, tillar, kimyo va boshqa fanlar', login: 'Login', pass: 'Parol', remember: 'Shu qurilmada eslab qolish',
      enter: 'Kirish', hint: "Login va parolni o'qituvchingizdan oling.", e_empty: 'Login va parolni kiriting.', e_bad: "Login yoki parol noto'g'ri.",
      e_net: "Internet bilan aloqa yo'q. Qayta urinib ko'ring.", e_many: "Juda ko'p urinish. Bir necha daqiqadan so'ng qayta urinib ko'ring.",
      sync_fail: "Natijalar hozircha serverga saqlanmadi — internet tiklanganda avtomatik saqlanadi.",
      logout_unsynced: "Natijalaringiz hali serverga saqlanmadi (internet yo'q bo'lishi mumkin). Baribir chiqasizmi? Natijalar shu qurilmada saqlanib qoladi va keyingi kirishda yuboriladi.",
      e_inactive: "Bu hisob faol emas. O'qituvchingizga murojaat qiling.", e_cfg: "Sayt sozlanmagan: firebase-config.js ni tekshiring.",
      mk_admin: 'Administrator hisobini yaratish', mk_admin_q: "Hali administrator yo'qmi? Shu parol bilan administrator hisobini yaratish mumkin (faqat birinchi marta).",
      e_weak: "Parol kamida 6 belgidan iborat bo'lsin.", e_exists: "Administrator allaqachon bor — parol noto'g'ri.",
      loading: 'Yuklanmoqda…', logout: 'Chiqish', panel: "O'qituvchi paneli", student: "o'quvchi", teacher: "o'qituvchi", admin: 'administrator',
      no_acc: "Hisobingiz yo'qmi?", reg_go: "Ro'yxatdan o'tish", have_acc: 'Hisobingiz bormi?', reg_h: "Ro'yxatdan o'tish",
      reg_p: "Sinf kodini o'qituvchingizdan oling. O'qituvchi tasdiqlagach, saytga kira olasiz.", r_name: 'Familiya va ism', r_name_ph: 'masalan: Aliyev Vali',
      r_code: 'Sinf kodi', r_login: "O'zingiz uchun login", r_login_h: "Lotin harflari, raqam, nuqta. Kamida 3 belgi, masalan vali.a", r_pass2: 'Parolni takrorlang',
      reg_btn: "Ro'yxatdan o'tish", e_r_name: 'Familiya va ismingizni to\'liq yozing.', e_r_code: "Sinf kodi noto'g'ri yoki eskirgan. O'qituvchingizdan so'rang.",
      e_r_login: "Login faqat lotin harflari, raqam, nuqta va chiziqchadan iborat bo'lsin (kamida 3 belgi).", e_r_pass2: 'Parollar bir xil emas.', e_r_taken: 'Bu login band. Boshqasini tanlang.',
      sent_h: 'Arizangiz yuborildi!', sent_p: "{n}, siz {c} sinfiga ro'yxatdan o'tdingiz. O'qituvchingiz tasdiqlagach, shu login va parol bilan kirasiz.", sent_back: 'Kirish sahifasiga qaytish',
      e_pending: "Hisobingiz hali tasdiqlanmagan. O'qituvchingiz tasdiqlashini kuting.",
      adm_panel: 'Administrator paneli', ann_close: 'Yopish', reg_closed: "Hozircha ro'yxatdan o'tish yopiq. Login va parolni o'qituvchingizdan oling.",
      mock: 'Sinov rejimi — maʼlumotlar faqat shu brauzerda', saved: 'Saqlandi', offline: 'Internet yo‘q — natijalar keyin saqlanadi', cls: 'Sinf',
    },
    en: {
      title: 'Zukko Academy', sub: 'Zukko International School textbooks: maths, languages, chemistry and more', login: 'Login', pass: 'Password', remember: 'Remember me on this device',
      enter: 'Sign in', hint: 'Get your login and password from your teacher.', e_empty: 'Enter your login and password.', e_bad: 'Wrong login or password.',
      e_net: 'No internet connection. Please try again.', e_many: 'Too many attempts. Try again in a few minutes.',
      sync_fail: 'Your progress is not saved to the server yet — it will sync automatically when the connection returns.',
      logout_unsynced: 'Your progress is not saved to the server yet (you may be offline). Sign out anyway? It stays on this device and syncs at your next sign-in.',
      e_inactive: 'This account is not active. Please contact your teacher.', e_cfg: 'Site is not configured: check firebase-config.js.',
      mk_admin: 'Create administrator account', mk_admin_q: 'No administrator yet? You can create one with this password (first time only).',
      e_weak: 'Password must be at least 6 characters.', e_exists: 'An administrator already exists — wrong password.',
      loading: 'Loading…', logout: 'Sign out', panel: 'Teacher panel', student: 'student', teacher: 'teacher', admin: 'administrator',
      no_acc: "Don't have an account?", reg_go: 'Sign up', have_acc: 'Already have an account?', reg_h: 'Sign up',
      reg_p: 'Get the class code from your teacher. You can sign in after your teacher approves you.', r_name: 'Full name', r_name_ph: 'e.g. Aliyev Vali',
      r_code: 'Class code', r_login: 'Choose a login', r_login_h: 'Latin letters, digits, dot. At least 3 characters, e.g. vali.a', r_pass2: 'Repeat password',
      reg_btn: 'Sign up', e_r_name: 'Enter your full name (surname and first name).', e_r_code: 'The class code is wrong or expired. Ask your teacher.',
      e_r_login: 'Login may contain only Latin letters, digits, dot and dash (at least 3 characters).', e_r_pass2: 'Passwords do not match.', e_r_taken: 'This login is taken. Choose another one.',
      sent_h: 'Request sent!', sent_p: '{n}, you signed up for class {c}. You can sign in with this login and password once your teacher approves you.', sent_back: 'Back to sign in',
      e_pending: 'Your account is not approved yet. Please wait for your teacher.',
      adm_panel: 'Admin panel', ann_close: 'Close', reg_closed: 'Sign-up is closed for now. Get your login and password from your teacher.',
      mock: 'Test mode — data stays in this browser', saved: 'Saved', offline: 'Offline — results will be saved later', cls: 'Class',
    },
    ru: {
      title: "Zukko Akademiyasi",
      sub: "Учебники школы Zukko: математика, языки, химия и другие предметы",
      login: "Логин",
      pass: "Пароль",
      remember: "Запомнить на этом устройстве",
      enter: "Войти",
      hint: "Логин и пароль выдаёт учитель.",
      e_empty: "Введите логин и пароль.",
      e_bad: "Неверный логин или пароль.",
      e_net: "Нет подключения к интернету. Попробуйте ещё раз.",
      e_many: "Слишком много попыток. Попробуйте через несколько минут.",
      sync_fail: "Ваши результаты ещё не сохранены на сервере — они синхронизируются автоматически, когда появится связь.",
      logout_unsynced: "Ваши результаты ещё не сохранены на сервере (возможно, нет интернета). Всё равно выйти? Они останутся на этом устройстве и синхронизируются при следующем входе.",
      e_inactive: "Эта учётная запись не активна. Обратитесь к учителю.",
      e_cfg: "Сайт не настроен: проверьте firebase-config.js.",
      mk_admin: "Создать учётную запись администратора",
      mk_admin_q: "Администратора ещё нет? Можно создать его с этим паролем (только в первый раз).",
      e_weak: "Пароль должен быть не короче 6 символов.",
      e_exists: "Администратор уже существует — неверный пароль.",
      loading: "Загрузка…",
      logout: "Выйти",
      panel: "Панель учителя",
      student: "ученик",
      teacher: "учитель",
      admin: "администратор",
      no_acc: "Нет учётной записи?",
      reg_go: "Зарегистрироваться",
      have_acc: "Уже есть учётная запись?",
      reg_h: "Регистрация",
      reg_p: "Код класса выдаёт учитель. Войти можно будет после того, как учитель подтвердит регистрацию.",
      r_name: "Фамилия и имя",
      r_name_ph: "например: Алиев Вали",
      r_code: "Код класса",
      r_login: "Придумайте логин",
      r_login_h: "Латинские буквы, цифры, точка. Не меньше 3 символов, например vali.a",
      r_pass2: "Повторите пароль",
      reg_btn: "Зарегистрироваться",
      e_r_name: "Введите фамилию и имя.",
      e_r_code: "Код класса неверный или устарел. Спросите учителя.",
      e_r_login: "Логин может содержать только латинские буквы, цифры, точку и дефис (не меньше 3 символов).",
      e_r_pass2: "Пароли не совпадают.",
      e_r_taken: "Этот логин занят. Выберите другой.",
      sent_h: "Заявка отправлена!",
      sent_p: "{n}, вы зарегистрировались в класс {c}. Войти с этим логином и паролем можно будет после подтверждения учителем.",
      sent_back: "Вернуться ко входу",
      e_pending: "Ваша учётная запись ещё не подтверждена. Подождите, пока учитель её подтвердит.",
      adm_panel: "Панель администратора",
      ann_close: "Закрыть",
      reg_closed: "Регистрация сейчас закрыта. Логин и пароль выдаёт учитель.",
      mock: "Тестовый режим — данные хранятся только в этом браузере",
      saved: "Сохранено",
      offline: "Нет сети — результаты сохранятся позже",
      cls: "Класс",
    },
  };
  const lang = () => { try { const l = localStorage.getItem('zk_lang'); return l === 'en' || l === 'ru' ? l : 'uz'; } catch (e) { return 'uz'; } };
  const L3 = (uz, ru, en) => { const l = lang(); return l === 'ru' ? ru : l === 'en' ? en : uz; };
  const t = (k) => S[lang()][k] || S.uz[k] || k;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const normLogin = (s) => String(s || '').trim().toLowerCase().replace(/\s+/g, '');
  // Forma xatosi: maydonga oid bo'lsa — xabar shu maydon ostiga ko'chadi, maydon qizil bilan belgilanadi va ekranga olib kelinadi.
  // Aks holda xabar o'z joyida qoladi, lekin ko'rinmay qolmasligi uchun ekranga suriladi (telefonda forma pastda qolardi).
  const errAt = (E) => {
    const home = document.createComment('er'); E.before(home);
    const form = E.closest('form') || E.parentNode;
    form.addEventListener('input', (ev) => { if (ev.target.getAttribute && ev.target.getAttribute('aria-invalid')) { ev.target.removeAttribute('aria-invalid'); ev.target.removeAttribute('aria-describedby'); } });
    return (m, inp) => {
      form.querySelectorAll('[aria-invalid]').forEach((x) => { x.removeAttribute('aria-invalid'); x.removeAttribute('aria-describedby'); });
      E.textContent = m || ''; E.classList.toggle('on', !!m);
      const box = inp && (inp.closest('.in') || inp);
      if (m && box) { box.after(E); inp.setAttribute('aria-invalid', 'true'); inp.setAttribute('aria-describedby', E.id); }
      else if (E.previousSibling !== home) home.after(E);
      if (!m) return;
      if (inp) { try { inp.focus({ preventScroll: true }); } catch (e) { } }
      requestAnimationFrame(() => { try { (box || E).scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { } });
    };
  };
  const emailOf = (login) => (login.includes('@') ? login : `${login}@${DOMAIN}`);

  /* ================= BACKEND ================= */
  // Bir xil interfeys: init, signIn, signOut, createSelf, createAccount, changePassword, deleteAccount, get, set, del, list
  function mockBackend() {
    const K = 'zk_mock_db';
    const db = () => { try { return JSON.parse(localStorage.getItem(K)) || { auth: {}, col: {} }; } catch (e) { return { auth: {}, col: {} }; } };
    const put = (d) => localStorage.setItem(K, JSON.stringify(d));
    const SK = 'zk_mock_session';
    const wait = (v) => new Promise((r) => setTimeout(() => r(v), 120));
    const err = (code) => { const e = new Error(code); e.code = code; return e; };
    const uidOf = (d, email) => Object.keys(d.auth).find((u) => d.auth[u].email === email);
    // Faqat sinov rejimi: testlar tarmoq xatosini taqlid qiladi (localStorage zk_mock_fail = {"progress:get":true})
    const fail = (c, op) => { let f = {}; try { f = JSON.parse(localStorage.getItem('zk_mock_fail') || '{}'); } catch (e) { } if (f[c + ':' + op]) throw err('unavailable'); };
    return {
      async init() { const u = sessionStorage.getItem(SK) || localStorage.getItem(SK); const d = db(); return wait(u && d.auth[u] ? { uid: u, email: d.auth[u].email, google: !!d.auth[u].google, name: d.auth[u].name || '' } : null); },
      // Sinov rejimi: Google hisobi localStorage zk_mock_google = {"email","name"} dan olinadi
      async signInGoogle() { let g = {}; try { g = JSON.parse(localStorage.getItem('zk_mock_google') || '{}'); } catch (e) { } if (!g.email) throw err('auth/popup-closed-by-user'); const d = db(); let u = uidOf(d, g.email); if (!u) { u = 'g' + Math.random().toString(36).slice(2, 10); d.auth[u] = { email: g.email, google: true, name: g.name || '' }; put(d); } localStorage.setItem(SK, u); return wait({ uid: u, email: g.email, google: true, name: d.auth[u].name || g.name || '' }); },
      async signIn(email, pw, remember) { const d = db(); const u = uidOf(d, email); if (!u || d.auth[u].pw !== pw) throw err('auth/invalid-credential'); (remember ? localStorage : sessionStorage).setItem(SK, u); return wait({ uid: u, email }); },
      async signOut() { localStorage.removeItem(SK); sessionStorage.removeItem(SK); },
      async createSelf(email, pw) { const d = db(); if (uidOf(d, email)) throw err('auth/email-already-in-use'); if (pw.length < 6) throw err('auth/weak-password'); const u = 'u' + Math.random().toString(36).slice(2, 10); d.auth[u] = { email, pw }; put(d); localStorage.setItem(SK, u); return wait({ uid: u, email }); },
      async changeOwnPassword(oldPw, newPw) { const d = db(); const u = sessionStorage.getItem(SK) || localStorage.getItem(SK); if (!u || !d.auth[u]) throw err('auth/requires-recent-login'); if (d.auth[u].pw !== oldPw) throw err('auth/invalid-credential'); if (newPw.length < 6) throw err('auth/weak-password'); d.auth[u].pw = newPw; put(d); return wait(true); },
      async deleteSelf() { const d = db(); const u = sessionStorage.getItem(SK) || localStorage.getItem(SK); if (u) { delete d.auth[u]; put(d); } localStorage.removeItem(SK); sessionStorage.removeItem(SK); return wait(true); },
      async createAccount(email, pw) { const d = db(); if (uidOf(d, email)) throw err('auth/email-already-in-use'); if (pw.length < 6) throw err('auth/weak-password'); const u = 'u' + Math.random().toString(36).slice(2, 10); d.auth[u] = { email, pw }; put(d); return wait(u); },
      async changePassword(email, oldPw, newPw) { const d = db(); const u = uidOf(d, email); if (!u || d.auth[u].pw !== oldPw) throw err('auth/invalid-credential'); d.auth[u].pw = newPw; put(d); return wait(true); },
      async deleteAccount(email, pw) { const d = db(); const u = uidOf(d, email); if (u && d.auth[u].pw === pw) { delete d.auth[u]; put(d); } return wait(true); },
      async get(c, id) { fail(c, 'get'); const d = db(); return wait(((d.col[c] || {})[id]) || null); },
      async saveAttendance(id,data,ids) {
        fail('attendance','set');
        const d=db();
        (d.col.attendance ||= {})[id]=data;
        const rows=d.col.diaryAttendance ||= {};
        for (const uid of ids) {
          const key=data.date+'_'+uid, status=data.entries[uid];
          if (status) rows[key]={uid,date:data.date,status};
          else delete rows[key];
        }
        put(d);
      },
      async set(c, id, data, merge) { fail(c, 'set'); const d = db(); d.col[c] = d.col[c] || {}; d.col[c][id] = merge ? Object.assign({}, d.col[c][id] || {}, data) : data; put(d); return wait(true); },
      async del(c, id) { const d = db(); if (d.col[c]) delete d.col[c][id]; put(d); return wait(true); },
      async list(c, field, val) { const d = db(); return wait(Object.entries(d.col[c] || {}).filter(([, v]) => !field || v[field] === val).map(([id, v]) => Object.assign({ id }, v))); },
      // Test tizimi uchun: server vaqti (NOW), so'rov (==, array-contains) va real vaqt kuzatuvi (sinov rejimida — so'rov bilan)
      NOW: MOCK_NOW,
      async put(c, id, data, merge) { return this.set(c, id, mockVals(data), merge); },
      async getT(c, id) { return this.get(c, id); },
      async query(c, field, op, val) { fail(c, 'get'); const d = db(); return wait(Object.entries(d.col[c] || {}).filter(([, v]) => match(v, field, op, val)).map(([id, v]) => Object.assign({ id }, v))); },
      watch(c, field, op, val, cb) {
        let last = '', stop = false;
        const tick = () => { if (stop) return; const d = db(); const rows = Object.entries(d.col[c] || {}).filter(([, v]) => match(v, field, op, val)).map(([id, v]) => Object.assign({ id }, v)); const j = JSON.stringify(rows); if (j !== last) { last = j; try { cb(rows); } catch (e) { console.error(e); } } };
        tick(); const iv = setInterval(tick, 1200); const on = () => tick(); window.addEventListener('storage', on);
        return () => { stop = true; clearInterval(iv); window.removeEventListener('storage', on); };
      },
      watchDoc(c, id, cb) {
        let last = '', stop = false;
        const tick = () => { if (stop) return; const v = (db().col[c] || {})[id] || null; const j = JSON.stringify(v); if (j !== last) { last = j; try { cb(v); } catch (e) { console.error(e); } } };
        tick(); const iv = setInterval(tick, 1200); return () => { stop = true; clearInterval(iv); };
      },
    };
    function match(v, field, op, val) { if (!field) return true; if (field === '__id') return false; const x = v[field]; return op === 'array-contains' ? Array.isArray(x) && x.includes(val) : op === '>=' ? x >= val : x === val; }
  }
  // Sinov rejimi: server vaqti o'rniga brauzer vaqti; Date — millisekund
  const MOCK_NOW = { __now: 1 };
  function mockVals(o) { const r = {}; for (const k in o) { const v = o[k]; r[k] = v === MOCK_NOW ? Date.now() + (+window.ZK_MOCK_SKEW || 0) : v instanceof Date ? v.getTime() : v; } return r; }

  function firebaseBackend() {
    let A, F, app, auth, fs, sec, secAuth;
    async function load() {
      if (A) return;
      const [mApp, mAuth, mFs] = await Promise.all([import(SDK + 'firebase-app.js'), import(SDK + 'firebase-auth.js'), import(SDK + 'firebase-firestore.js')]);
      A = mAuth; F = mFs;
      app = mApp.initializeApp(FB);
      auth = A.getAuth(app);
      try { fs = F.initializeFirestore(app, { localCache: F.persistentLocalCache({ tabManager: F.persistentMultipleTabManager() }) }); } catch (e) { fs = F.getFirestore(app); }
      sec = mApp.initializeApp(FB, 'zk-secondary');
      secAuth = A.initializeAuth(sec, { persistence: A.inMemoryPersistence });
    }
    async function withSecondary(fn) { try { return await fn(); } finally { try { await A.signOut(secAuth); } catch (e) { } } }
    const user = (u) => (u ? { uid: u.uid, email: u.email, google: (u.providerData || []).some((p) => p.providerId === 'google.com'), name: u.displayName || '' } : null);
    return {
      async init() { await load(); try { await A.getRedirectResult(auth); } catch (e) { console.warn('google redirect', e && e.code); } await auth.authStateReady(); return user(auth.currentUser); },
      // Google orqali kirish: oyna (popup); telefon brauzeri oynani bloklasa — sahifa yo'naltiriladi (redirect)
      async signInGoogle() {
        await load(); await A.setPersistence(auth, A.browserLocalPersistence);
        const p = new A.GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account' });
        try { const c = await A.signInWithPopup(auth, p); return user(c.user); }
        catch (e) { if (/popup-blocked|operation-not-supported|web-storage-unsupported/.test(e.code || '')) { await A.signInWithRedirect(auth, p); return null; } throw e; }
      },
      async signIn(email, pw, remember) { await load(); await A.setPersistence(auth, remember ? A.browserLocalPersistence : A.browserSessionPersistence); const c = await A.signInWithEmailAndPassword(auth, email, pw); return user(c.user); },
      async signOut() { await load(); await A.signOut(auth); },
      // Telegram bot (tg.js) uchun: kirgan foydalanuvchining Firebase ID tokeni
      async idToken() { await load(); return auth.currentUser ? auth.currentUser.getIdToken() : null; },
      async createSelf(email, pw) { await load(); const c = await A.createUserWithEmailAndPassword(auth, email, pw); return user(c.user); },
      async changeOwnPassword(oldPw, newPw) { await load(); const u = auth.currentUser; if (!u) throw Object.assign(new Error('not signed in'), { code: 'auth/requires-recent-login' }); await A.reauthenticateWithCredential(u, A.EmailAuthProvider.credential(u.email, oldPw)); await A.updatePassword(u, newPw); return true; },
      async deleteSelf() { await load(); if (auth.currentUser) await A.deleteUser(auth.currentUser); },
      async createAccount(email, pw) { await load(); return withSecondary(async () => (await A.createUserWithEmailAndPassword(secAuth, email, pw)).user.uid); },
      async changePassword(email, oldPw, newPw) { await load(); return withSecondary(async () => { const c = await A.signInWithEmailAndPassword(secAuth, email, oldPw); await A.updatePassword(c.user, newPw); return true; }); },
      async deleteAccount(email, pw) { await load(); return withSecondary(async () => { try { const c = await A.signInWithEmailAndPassword(secAuth, email, pw); await A.deleteUser(c.user); } catch (e) { if (!/user-not-found|invalid-credential/.test(e.code || '')) throw e; } return true; }); },
      // Internetsiz: Firestore'ning qurilmadagi keshidan o'qiladi (avval ochilgan darslar, sahifalar)
      async get(c, id) { await load(); const r = F.doc(fs, c, id); const s = await (navigator.onLine === false ? F.getDocFromCache(r).catch(() => null) : F.getDoc(r).catch((e) => (e && e.code === 'unavailable' ? F.getDocFromCache(r).catch(() => null) : Promise.reject(e)))); return s && s.exists() ? s.data() : null; },
      async saveAttendance(id,data,ids) {
        await load();
        const batch=F.writeBatch(fs);
        batch.set(F.doc(fs,'attendance',id),data);
        for (const uid of ids) {
          const ref=F.doc(fs,'diaryAttendance',data.date+'_'+uid);
          const status=data.entries[uid];
          if (status) batch.set(ref,{uid,date:data.date,status});
          else batch.delete(ref);
        }
        await batch.commit();
      },
      async set(c, id, data, merge) { await load(); await F.setDoc(F.doc(fs, c, id), data, { merge: !!merge }); return true; },
      async del(c, id) { await load(); await F.deleteDoc(F.doc(fs, c, id)); return true; },
      async list(c, field, val) { await load(); const q = field ? F.query(F.collection(fs, c), F.where(field, '==', val)) : F.collection(fs, c); const s = await (navigator.onLine === false ? F.getDocsFromCache(q) : F.getDocs(q).catch((e) => (e && e.code === 'unavailable' ? F.getDocsFromCache(q) : Promise.reject(e)))); return s.docs.map((d) => ms(Object.assign({ id: d.id }, d.data()))); },
      // Test tizimi: NOW — server vaqti; o'qishda Timestamp → millisekund
      NOW: FB_NOW,
      async put(c, id, data, merge) { await load(); const o = {}; for (const k in data) o[k] = data[k] === FB_NOW ? F.serverTimestamp() : data[k]; await F.setDoc(F.doc(fs, c, id), o, { merge: !!merge }); return true; },
      async query(c, field, op, val) { await load(); const s = await F.getDocs(F.query(F.collection(fs, c), F.where(field, op, val))); return s.docs.map((d) => ms(Object.assign({ id: d.id }, d.data()))); },
      async getT(c, id) { await load(); const s = await F.getDoc(F.doc(fs, c, id)); return s.exists() ? ms(s.data({ serverTimestamps: 'estimate' })) : null; },
      watch(c, field, op, val, cb) {
        let un = null, stop = false;
        load().then(() => { if (stop) return; un = F.onSnapshot(F.query(F.collection(fs, c), F.where(field, op, val)), (s) => cb(s.docs.map((d) => ms(Object.assign({ id: d.id }, d.data({ serverTimestamps: 'estimate' }))))), (e) => console.warn('watch', c, e && e.code)); });
        return () => { stop = true; if (un) un(); };
      },
      watchDoc(c, id, cb) {
        let un = null, stop = false;
        load().then(() => { if (stop) return; un = F.onSnapshot(F.doc(fs, c, id), (s) => cb(s.exists() ? ms(s.data({ serverTimestamps: 'estimate' })) : null), (e) => console.warn('watchDoc', c, e && e.code)); });
        return () => { stop = true; if (un) un(); };
      },
    };
    function ms(o) { for (const k in o) { const v = o[k]; if (v && typeof v.toMillis === 'function') o[k] = v.toMillis(); } return o; }
  }
  const FB_NOW = { __now: 1 };

  const B = ON ? (MOCK ? mockBackend() : firebaseBackend()) : null;
  const errMsg = (e) => {
    const c = (e && e.code) || '';
    if (/invalid-credential|wrong-password|user-not-found|invalid-email|invalid-login/.test(c)) return t('e_bad');
    if (/too-many-requests/.test(c)) return t('e_many');
    if (/network|unavailable/.test(c)) return t('e_net');
    if (/weak-password/.test(c)) return t('e_weak');
    if (/api-key|configuration|invalid-api|app-deleted|project/.test(c)) return t('e_cfg');
    return (e && e.message) || String(e);
  };

  /* ================= SESSION & PROGRESS SYNC ================= */
  let me = null; // {uid, login, name, role, cls}
  let pushT = null, dirty = false, syncBlocked = false, warned = false;
  // localStorage: maxfiy rejim yoki to'lgan xotirada xato bermasin
  const LS = {
    get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } },
    del: (k) => { try { localStorage.removeItem(k); } catch (e) { } },
  };
  const BAK = (uid) => 'zk_prog_bak_' + uid; // chiqishda serverga yetib bormagan natijalar zaxirasi
  function parse(j) { try { return j ? JSON.parse(j) : null; } catch (e) { return null; } }
  function readLocal() { return parse(LS.get(PKEY)); }
  // Ikki nusxani birlashtirish (hech biri yo'qolmasin): son — kattasi, ha/yo'q — "ha", ro'yxat — birlashma,
  // obyekt — ichma-ich, matn — mahalliy (shu qurilmadagi oxirgi holat).
  function mergeProg(a, b) {
    if (a == null) return b; if (b == null) return a;
    if (typeof a === 'number' && typeof b === 'number') return Math.max(a, b);
    if (typeof a === 'boolean' || typeof b === 'boolean') return !!(a || b);
    if (Array.isArray(a) && Array.isArray(b)) return [...new Set([...a, ...b])];
    if (typeof a === 'object' && typeof b === 'object' && !Array.isArray(a) && !Array.isArray(b)) {
      if (typeof a._u === 'number' && typeof b._u === 'number') return a._u >= b._u ? a : b; // xatolar (xato.js): yozuv bo'laklab aralashmaydi, yangisi olinadi
      const o = {}; new Set([...Object.keys(a), ...Object.keys(b)]).forEach((k) => (o[k] = mergeProg(a[k], b[k]))); return o;
    }
    return a === '' ? b : a;
  }
  function summary(s) {
    const L = s.L || {}; const g = { g6: 0, g7: 0, g8: 0 }; let qs = 0, qn = 0, vis = 0;
    Object.entries(L).forEach(([k, v]) => { if (v.v) vis++; const gg = k.split('-')[0]; if (v.done && g[gg] != null) g[gg]++; if (v.best) { qs += Number(v.best) || 0; qn++; } });
    return { xp: Math.max(0, Number(s.xp) || 0), done6: g.g6, done7: g.g7, done8: g.g8, quizAvg: qn ? Math.round((qs / qn) * 10) / 10 : null, quizN: qn, labs: Object.keys(s.labs || {}).length, visited: vis, last: String(s.last || '').slice(0, 20) };
  }
  // Server nusxasini qayta o'qib, mahalliy natija bilan birlashtiradi (o'qish muvaffaqiyatsiz bo'lsa — false)
  async function resync() {
    let remote; try { remote = await B.get('progress', me.uid); } catch (e) { return false; }
    const local = (window.XP && XP.s) || readLocal();
    const merged = mergeProg(local, parse(remote && remote.data));
    if (merged) { LS.set(PKEY, JSON.stringify(merged)); try { window.dispatchEvent(new Event('zk:prog-merged')); } catch (e) { } }
    syncBlocked = false; return true;
  }
  // Natijani serverga yuborish. Muvaffaqiyatli bo'lsa (yoki yuboradigan narsa bo'lmasa) — true.
  async function push() {
    if (!me) return true;
    if (!dirty && LS.get('zk_dirty') !== me.uid) return true;
    if (syncBlocked && !(await resync())) { dirty = true; return false; } // server nusxasini ko'rmay turib ustidan yozilmaydi
    const s = (window.XP && XP.s) || readLocal(); if (!s) { dirty = false; return true; }
    dirty = false;
    try {
      await B.set('progress', me.uid, Object.assign({ data: JSON.stringify(s), updated: Date.now(), login: String(me.login || '').slice(0, 80), name: String(me.name || '').slice(0, 120), cls: String(me.cls || '').slice(0, 40), role: me.role } /* qoidalardagi chegaralar: uzun ism sinxronlashni to'xtatmasin */, summary(s)));
      LS.del('zk_dirty'); return true;
    } catch (e) {
      dirty = true; LS.set('zk_dirty', me.uid); console.warn('progress push failed', e);
      if (!warned && window.XP && XP.toast) { warned = true; XP.toast('⚠ ' + t('sync_fail'), 'warn'); }
      return false;
    }
  }
  function schedule() { dirty = true; if (me) LS.set('zk_dirty', me.uid); clearTimeout(pushT); pushT = setTimeout(push, 2500); }
  window.addEventListener('zk:save', () => { if (me) schedule(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') push(); });
  window.addEventListener('pagehide', push);
  window.addEventListener('online', push);

  async function startSession(u) {
    // Tezlik: profil va natijalar bir vaqtda so'raladi. Natijani o'qish XATOSI "natija yo'q" bilan adashtirilmaydi:
    // aks holda bo'sh natija serverdagi eski natijaning ustidan yozilib, XP yo'qolardi.
    let readOk = true;
    const [prof, remote] = await Promise.all([B.get('users', u.uid), B.get('progress', u.uid).catch(() => { readOk = false; return null; })]);
    if (!prof && u.google) throw Object.assign(new Error('profile'), { code: 'needProfile', user: u }); // Google: birinchi kirish — anketa
    if (!prof || prof.disabled) { await B.signOut(); throw Object.assign(new Error(t('e_inactive')), { code: 'inactive' }); }
    if (prof.status === 'pending') { await B.signOut(); throw Object.assign(new Error(prof.role === 'applicant' ? L3("O‘qituvchi so‘rovingiz administrator tasdiqlashini kutmoqda. Tasdiqlangach shu Google hisobi bilan kirasiz.", 'Ваша заявка учителя ждёт подтверждения администратора. После подтверждения войдите тем же аккаунтом Google.', 'Your teacher request is waiting for the administrator. After approval, sign in with the same Google account.') : t('e_pending')), { code: 'pending' }); }
    me = { uid: u.uid, login: prof.login || u.email.split('@')[0], name: prof.name || '', role: prof.role || 'student', cls: prof.cls || '', sub: prof.sub || null, subs: prof.subs || null, subjects: Array.isArray(prof.subjects) ? prof.subjects : null };
    const sameOwner = LS.get('zk_prog_owner') === u.uid;
    let local = sameOwner ? readLocal() : null; // boshqa odamning natijasi qolib ketmasin
    if (!sameOwner && LS.get('zk_prog_owner')) ['zk_sjp', 'zk_hist', 'zk_run'].forEach((k) => LS.del(k));
    const bak = parse(LS.get(BAK(u.uid))); if (bak) local = mergeProg(local, bak);
    const remoteData = parse(remote && remote.data);
    const merged = mergeProg(local, remoteData);
    if (merged) LS.set(PKEY, JSON.stringify(merged)); else LS.del(PKEY);
    LS.set('zk_prog_owner', u.uid); LS.del(BAK(u.uid));
    syncBlocked = !readOk;
    // Mahalliy nusxada serverda yo'q narsa bo'lsa — yuboriladi
    if (local && JSON.stringify(merged) !== JSON.stringify(remoteData)) { dirty = true; LS.set('zk_dirty', u.uid); setTimeout(push, 4000); }
    return me;
  }

  /* ================= SAYT SOZLAMALARI (settings/site) ================= */
  // { announce, announceOn, regOpen } — administrator panelidan o'zgartiriladi, hamma (kirmaganlar ham) o'qiy oladi.
  let SITE = {};
  async function loadSettings() { try { SITE = (await B.get('settings', 'site')) || {}; } catch (e) { SITE = {}; } return SITE; }
  // E'lon tanlangan tilda (announceRu / announceEn); tarjima kiritilmagan bo'lsa — o'zbekchasi
  const annText = () => { if (!SITE.announceOn) return ''; const l = lang(); const x = (l === 'ru' && SITE.announceRu) || (l === 'en' && SITE.announceEn) || SITE.announce; return x ? String(x) : ''; };
  const annHtml = () => (annText() ? `<div class="ann">📢 ${esc(annText())}</div>` : '');
  function applySettings(s) {
    if (s) SITE = Object.assign({}, SITE, s);
    css();
    let b = document.getElementById('zkAnn'); const txt = annText();
    const key = 'zk_ann_hide_' + txt.length + '_' + txt.slice(0, 20);
    if (!txt || sessionStorage.getItem(key)) { if (b) b.remove(); return; }
    if (!b) { b = document.createElement('div'); b.id = 'zkAnn'; const h = document.querySelector('header.top'); if (h) h.after(b); else document.body.prepend(b); }
    b.innerHTML = `<div class="wrap"><span>📢 ${esc(txt)}</span><button type="button" aria-label="${t('ann_close')}">✕</button></div>`;
    b.querySelector('button').onclick = () => { sessionStorage.setItem(key, '1'); b.remove(); };
  }

  /* ================= LOGIN SCREEN ================= */
  function css() {
    if (document.getElementById('zkAuthCss')) return;
    const st = document.createElement('style'); st.id = 'zkAuthCss';
    st.textContent = `
.zk-gate{position:fixed;inset:0;z-index:200;display:grid;place-items:center;padding:20px;overflow:auto;background:radial-gradient(1200px 600px at 10% -10%,#ffe0c2 0,transparent 60%),radial-gradient(900px 600px at 110% 110%,#e7dcff 0,transparent 55%),#fff8ef;font-family:var(--f,Nunito,system-ui,sans-serif)}
.zk-gate .card{width:min(420px,100%);background:#fff;border:2px solid #f1e4d3;border-radius:26px;box-shadow:0 6px 0 #f1e4d3,0 30px 60px -30px rgba(120,60,0,.25);padding:28px 26px 24px;position:relative}
.zk-gate .lg{display:flex;align-items:center;gap:12px;margin-bottom:18px;padding-right:78px}.zk-gate .mk{width:52px;height:52px;border-radius:16px;display:grid;place-items:center;font-size:28px;background:linear-gradient(135deg,#ff7a1a,#ff4d8d);box-shadow:0 4px 0 #d9560b}
.zk-gate h1{margin:0;font-size:24px;font-weight:900;color:#1f1a2e;line-height:1.1}.zk-gate .sb{font-size:13px;color:#8a7f73;font-weight:700;margin-top:3px}
.zk-gate label{display:block;font-weight:800;font-size:13.5px;color:#4b4256;margin:14px 0 6px}
.zk-gate .in{position:relative}.zk-gate input[type=text],.zk-gate input[type=password]{width:100%;box-sizing:border-box;border:2px solid #eadfce;border-radius:14px;padding:13px 44px 13px 14px;font:700 16px var(--f,Nunito,system-ui);background:#fffdf9;color:#1f1a2e;outline:none;transition:border-color .15s,box-shadow .15s}
.zk-gate input:focus{border-color:#ff7a1a;box-shadow:0 0 0 4px #ffe3cc}
.zk-gate .eye{position:absolute;right:6px;top:50%;transform:translateY(-50%);border:0;background:none;font-size:19px;padding:6px 8px;cursor:pointer;opacity:.7}
.zk-gate .rm{display:flex;align-items:center;gap:8px;margin:14px 0 4px;font-weight:700;font-size:13.5px;color:#5b5266;cursor:pointer}.zk-gate .rm input{width:18px;height:18px;accent-color:#ff7a1a}
.zk-gate .go{width:100%;margin-top:16px;border:0;border-radius:16px;padding:14px;font:900 17px var(--f,Nunito,system-ui);color:#fff;background:#ff7a1a;box-shadow:0 5px 0 #d9560b;cursor:pointer;transition:transform .1s,box-shadow .1s}
.zk-gate .go:active{transform:translateY(3px);box-shadow:0 2px 0 #d9560b}.zk-gate .go[disabled]{opacity:.6;cursor:wait}
.zk-gate .zk-or{display:flex;align-items:center;gap:10px;margin:14px 0 2px;color:#8a8f98;font-size:13px}.zk-gate .zk-or::before,.zk-gate .zk-or::after{content:"";flex:1;height:1px;background:rgba(127,127,127,.3)}
.zk-gate .zk-inapp{margin-top:10px;padding:12px;border-radius:14px;background:rgba(255,170,40,.12);border:1px solid rgba(255,150,30,.35);font-size:13.5px;line-height:1.45}.zk-gate .zk-inapp p{margin:0 0 8px}.zk-gate .zk-inapp .go{width:100%;margin:0 0 6px}.zk-gate .zk-inapp .u{font-size:12px;opacity:.75;word-break:break-all}
.zk-gate .zk-gbtn{width:100%;margin-top:10px;display:flex;align-items:center;justify-content:center;gap:10px;min-height:48px;border:1.5px solid rgba(127,127,127,.35);border-radius:16px;background:#fff;color:#1f1f1f;font:800 15px var(--f,Nunito,system-ui);cursor:pointer}.zk-gate .zk-gbtn:hover{background:#f6f7f9}.zk-gate .zk-gbtn[disabled]{opacity:.6;cursor:wait}.zk-gate .zk-gbtn:focus-visible{outline:3px solid #ff7a1a;outline-offset:2px}
.zk-gate .zk-role{border:0;padding:0;margin:14px 0 4px;display:grid;grid-template-columns:1fr 1fr;gap:8px}.zk-gate .zk-role legend{font-weight:800;margin-bottom:6px;padding:0}.zk-gate .zk-role label{display:flex;align-items:center;gap:8px;border:1.5px solid rgba(127,127,127,.35);border-radius:14px;padding:12px;cursor:pointer;font-weight:700;min-height:48px}.zk-gate .zk-role label.on{border-color:#ff7a1a;background:rgba(255,122,26,.08)}
.zk-gate .zk-prof select{width:100%;border:0;background:transparent;font:inherit;padding:12px 4px;color:inherit}.zk-gate .zk-sjs{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:8px 0}.zk-gate .zk-sjs label{display:flex;align-items:center;gap:8px;padding:8px;border-radius:10px;background:rgba(127,127,127,.08);min-height:44px}
.zk-gate .alt{width:100%;margin-top:10px;border:2px dashed #c9b8a5;border-radius:14px;padding:11px;font:800 14px var(--f,Nunito,system-ui);background:#fffaf3;color:#8a4b12;cursor:pointer}
.zk-gate .er{margin-top:12px;background:#fff0f0;border:2px solid #ffd2d2;color:#c0262d;border-radius:12px;padding:10px 12px;font-weight:800;font-size:13.5px;display:none}.zk-gate .er.on{display:block}.zk-gate .in+.er,.zk-gate .zk-role+.er,.zk-gate .zk-sjs+.er,.zk-gate select+.er{margin-top:6px;margin-bottom:4px}.zk-gate input[aria-invalid=true],.zk-gate select[aria-invalid=true]{border-color:#d94a50!important;box-shadow:0 0 0 3px rgba(217,74,80,.18)!important}.zk-gate fieldset[aria-invalid=true],.zk-gate .zk-sjs[aria-invalid=true]{outline:2px solid #d94a50;outline-offset:3px;border-radius:12px}
.zk-gate .nt{margin-top:10px;font-size:12.5px;color:#7a6f66;font-weight:700}
.zk-gate .ht{margin-top:16px;text-align:center;font-size:13px;color:#8a7f73;font-weight:700}
.zk-gate .lng{position:absolute;top:18px;right:18px;display:flex;background:#fff3e6;border-radius:11px;padding:3px}.zk-gate .lng button{border:0;background:none;padding:5px 9px;border-radius:8px;font:800 12.5px var(--f,Nunito);color:#8a7f73;cursor:pointer}.zk-gate .lng button.on{background:#fff;color:#d9560b;box-shadow:0 1px 4px rgba(0,0,0,.08)}
.zk-gate .sw{margin-top:12px;text-align:center;font-weight:800;font-size:14px;color:#5b5266}.zk-gate .lnk{border:0;background:none;color:#d9560b;font:900 14px var(--f,Nunito);cursor:pointer;text-decoration:underline;padding:2px}
.zk-gate .rh{margin:6px 0 0;font-size:20px;font-weight:900;color:#1f1a2e}.zk-gate .sent{text-align:center;padding:6px 0 4px}.zk-gate .sent .big{font-size:52px}.zk-gate .sent p{color:#5b5266;font-weight:700;line-height:1.5}.zk-gate .kv{background:#fff7ec;border-radius:12px;padding:10px;font-weight:800}.zk-gate .kv code{font-size:16px}
.zk-gate .ann{background:#fff7e0;border:2px solid #fde68a;color:#854d0e;border-radius:14px;padding:10px 12px;font-weight:800;font-size:13.5px;margin:4px 0 6px;line-height:1.45}
#zkAnn{background:#fff7e0;border-bottom:2px solid #fde68a;color:#854d0e;font-weight:800;font-size:14px}#zkAnn .wrap{display:flex;gap:10px;align-items:center;padding-top:9px;padding-bottom:9px}#zkAnn span{flex:1;line-height:1.4}#zkAnn button{border:0;background:none;color:#854d0e;font-size:16px;cursor:pointer;padding:4px 8px}
.zk-gate .mockb{margin-top:14px;text-align:center;font-size:12px;font-weight:800;color:#6d28d9;background:#f3ecff;border-radius:10px;padding:6px}
.zk-gate.boot .card{text-align:center;padding:40px 26px}.zk-gate .spin{width:34px;height:34px;border:4px solid #ffe0c2;border-top-color:#ff7a1a;border-radius:50%;margin:0 auto 12px;animation:zkspin .8s linear infinite}@keyframes zkspin{to{transform:rotate(360deg)}}
.uchip{position:relative}.uchip>button{display:flex;align-items:center;gap:8px;border:2px solid var(--line,#f1e4d3);background:#fff;border-radius:14px;padding:4px 10px 4px 4px;font:800 13.5px var(--f,Nunito);color:#1f1a2e;cursor:pointer;max-width:190px}
.uchip .av{width:30px;height:30px;border-radius:10px;display:grid;place-items:center;color:#fff;font-weight:900;font-size:14px;background:linear-gradient(135deg,#8b5cf6,#ec4899);flex:none}
.uchip .nm{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.uchip .mn{position:absolute;right:0;top:calc(100% + 8px);min-width:220px;background:#fff;border:2px solid var(--line,#f1e4d3);border-radius:16px;box-shadow:0 18px 40px -16px rgba(0,0,0,.25);padding:8px;display:none;z-index:60}
.uchip.open .mn{display:block}.uchip .mn .who{padding:8px 10px 10px;border-bottom:2px solid #f6eee3;margin-bottom:6px}.uchip .mn .who b{display:block;font-size:15px}.uchip .mn .who small{color:#8a7f73;font-weight:700}
.uchip .mn a,.uchip .mn button{display:flex;gap:10px;align-items:center;width:100%;text-align:left;border:0;background:none;padding:10px;border-radius:10px;font:800 14px var(--f,Nunito);color:#1f1a2e;cursor:pointer;text-decoration:none}
.uchip .mn a:hover,.uchip .mn button:hover{background:#fff3e6}
.zk-mockbar{position:fixed;left:10px;bottom:10px;z-index:70;background:#6d28d9;color:#fff;font:800 11.5px var(--f,Nunito);padding:5px 10px;border-radius:99px;opacity:.85;pointer-events:none}
.uchip .nm{display:none}.uchip>button{padding:3px}
@media (min-width:1581px){header.top .wrap:has(.uchip) .search input{width:180px}}
@media (min-width:961px) and (max-width:1100px){header.top .wrap:has(.uchip) .search input{width:84px}header.top .wrap:has(.uchip){gap:8px}}
@media (max-width:760px){.zk-mockbar{bottom:calc(76px + env(safe-area-inset-bottom))}}
`;
    document.head.appendChild(st);
  }

  function gate(resolve, needProfileUser) {
    css();
    const el = document.createElement('div'); el.className = 'zk-gate'; document.body.appendChild(el);
    // Kirish oynasi modal: orqadagi sayt klaviatura va ekran o'quvchidan yashiriladi
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', L3('Kirish', 'Вход', 'Sign in'));
    const BG = 'header.top,#app,#bnav,footer,#zkSkip';
    document.querySelectorAll(BG).forEach((n) => n.setAttribute('inert', ''));
    const closeGate = () => { document.querySelectorAll(BG).forEach((n) => n.removeAttribute('inert')); el.remove(); };
    let mode = needProfileUser ? 'profile' : 'login', gUser = needProfileUser || null;
    // Til almashganda: <html lang> (ekran o'qiydigan dastur va tungi rejim tugmasi yorlig'i shu bo'yicha) va oyna nomi ham yangilanadi
    const gateLang = (l) => {
      document.documentElement.lang = l === 'ru' || l === 'en' ? l : 'uz';
      const lb = { reg: L3("Ro'yxatdan o'tish", 'Регистрация', 'Sign up'), profile: L3('Profilni to‘ldirish', 'Заполнение профиля', 'Complete your profile') }[mode];
      el.setAttribute('aria-label', lb || L3('Kirish', 'Вход', 'Sign in'));
    };
    const themeBtn = '<button type="button" class="zk-theme zk-gate-theme" aria-pressed="false" aria-label="Tungi rejimga o‘tish"><svg class="zk-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg><svg class="zk-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg></button>';
    const langBar = (L) => themeBtn + `<div class="lng"><button type="button" data-l="uz" class="${L === 'uz' ? 'on' : ''}">UZ</button><button type="button" data-l="ru" class="${L === 'ru' ? 'on' : ''}">RU</button><button type="button" data-l="en" class="${L === 'en' ? 'on' : ''}">EN</button></div>`;
    // Kino daftar: logo va salomlashuv varaqdan tashqarida (kompyuterda chapda, telefonda tepada); varaq ichida — sarlavha va forma
    const intro = () => `<div class="zk-gintro"><span class="mk zk-mk-mark"><img src="assets/zukko-mark.svg" alt="" width="139" height="314" decoding="async"></span><span class="zk-brand-kicker zk-hand">${L3('Zukko Akademiyasi', 'Zukko Akademiyasi', 'Zukko Academy')}</span><h1 class="zk-gh">${L3('Xush kelibsiz!', 'Добро пожаловать!', 'Welcome back!')}<svg class="zk-uline" viewBox="0 0 600 30" preserveAspectRatio="none" aria-hidden="true"><path d="M5 20 C120 6 260 26 380 14 C460 6 540 12 595 18"/></svg></h1><p class="sb">${t('sub')}</p><div class="zk-gfloat" aria-hidden="true"><img class="f-globe" src="assets/hero/globe.webp" alt="" decoding="async"><img class="f-flask" src="assets/hero/flask.webp" alt="" decoding="async"><img class="f-calc" src="assets/hero/calc.webp" alt="" decoding="async"><img class="f-a" src="assets/hero/a.webp" alt="" decoding="async"><img class="f-b" src="assets/hero/b.webp" alt="" decoding="async"><img class="f-pencil" src="assets/hero/pencil.webp" alt="" decoding="async"><img class="f-cap" src="assets/hero/cap.webp" alt="" decoding="async"><img class="f-book" src="assets/hero/book.webp" alt="" decoding="async"></div></div>`;
    const head = () => `<h2 class="zk-gin">${t('enter')}</h2>`;
    const render = (keep) => {
      const L = lang(); const v = keep || {};
      el.setAttribute('aria-label', mode === 'reg' ? L3("Ro'yxatdan o'tish", 'Регистрация', 'Sign up') : L3('Kirish', 'Вход', 'Sign in'));
      if (mode === 'reg') return renderReg(v);
      if (mode === 'sent') return renderSent(v);
      if (mode === 'profile') return renderProfile(v);
      if (mode === 'tsent') return renderTeacherSent();
      el.innerHTML = intro() + `<form class="card" autocomplete="on" novalidate>
        ${langBar(L)}${head()}${annHtml()}
        <label for="zkL">${t('login')}</label><div class="in"><input id="zkL" type="text" name="username" autocomplete="username" autocapitalize="none" spellcheck="false" inputmode="email" value="${esc(v.l || '')}"></div>
        <label for="zkP">${t('pass')}</label><div class="in"><input id="zkP" type="password" name="password" autocomplete="current-password" value="${esc(v.p || '')}"><button type="button" class="eye" aria-label="${L3('Parolni ko‘rsatish', 'Показать пароль', 'Show password')}" aria-pressed="false"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></svg></button></div>
        <label class="rm"><input type="checkbox" id="zkR" ${v.r === false ? '' : 'checked'}> ${t('remember')}</label>
        <button class="go" type="submit">${t('enter')}</button>
        ${gBtn()}
        <div class="er" id="zkE" role="alert"></div><div id="zkX"></div>
        <div class="ht">${t('hint')}</div>
        ${SITE.regOpen === false ? '' : `<div class="sw">${t('no_acc')} <button type="button" class="lnk" data-reg>${t('reg_go')}</button></div>`}
        ${MOCK ? `<div class="mockb">🧪 ${t('mock')}</div>` : ''}
      </form>`;
      const f = el.querySelector('form'), iL = el.querySelector('#zkL'), iP = el.querySelector('#zkP'), iR = el.querySelector('#zkR'), E = el.querySelector('#zkE'), X = el.querySelector('#zkX'), go = el.querySelector('.go');
      const showErr = errAt(E);
      el.querySelectorAll('.lng button').forEach((b) => (b.onclick = () => { try { localStorage.setItem('zk_lang', b.dataset.l); } catch (e) { } gateLang(b.dataset.l); render({ l: iL.value, p: iP.value, r: iR.checked }); }));
      el.querySelector('.eye').onclick = (e) => { iP.type = iP.type === 'password' ? 'text' : 'password'; e.currentTarget.setAttribute('aria-pressed', String(iP.type === 'text')); e.currentTarget.setAttribute('aria-label', iP.type === 'text' ? (L3('Parolni yashirish', 'Скрыть пароль', 'Hide password')) : (L3('Parolni ko‘rsatish', 'Показать пароль', 'Show password'))); };
      const rg = el.querySelector('[data-reg]'); if (rg) rg.onclick = () => { mode = 'reg'; render(); };
      wireG(showErr);
      // Avoid opening the on-screen keyboard automatically on phones.
      if (!matchMedia('(pointer:coarse)').matches) (v.l ? iP : iL).focus();
      const busy = (b) => { go.disabled = b; go.textContent = b ? t('loading') : t('enter'); };
      f.onsubmit = async (ev) => {
        ev.preventDefault(); showErr(''); X.innerHTML = '';
        const login = normLogin(iL.value), pw = iP.value;
        if (!login || !pw) return showErr(t('e_empty'), login ? iP : iL);
        busy(true);
        try {
          const u = await B.signIn(emailOf(login), pw, iR.checked);
          await startSession(u); closeGate(); resolve(me);
        } catch (e) {
          busy(false); showErr(e.code === 'inactive' || e.code === 'pending' ? e.message : errMsg(e));
          if (login === 'admin' && /invalid-credential|user-not-found|wrong-password/.test(e.code || '')) {
            X.innerHTML = `<div class="nt">${t('mk_admin_q')}</div><button type="button" class="alt">🛡 ${t('mk_admin')}</button>`;
            X.querySelector('.alt').onclick = async () => {
              if (pw.length < 6) return showErr(t('e_weak'));
              busy(true); showErr('');
              try {
                const u = await B.createSelf(emailOf('admin'), pw);
                await B.set('users', u.uid, { login: 'admin', name: 'Administrator', role: 'admin', cls: '', created: Date.now() });
                await startSession(u); closeGate(); resolve(me);
              } catch (e2) { busy(false); showErr(/email-already-in-use/.test(e2.code || '') ? t('e_exists') : errMsg(e2)); }
            };
          }
        }
      };
    };
    // ---------- Google orqali kirish va birinchi kirishdagi anketa ----------
    const gIcon = '<svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.9 6.1C12.5 13.6 17.8 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z"/><path fill="#FBBC05" d="M10.6 28.6A14.6 14.6 0 0 1 9.5 24c0-1.6.3-3.2.8-4.6l-7.9-6.1A24 24 0 0 0 0 24c0 3.9.9 7.5 2.7 10.7l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.2 0-11.5-4.1-13.4-9.8l-7.9 6.1C6.6 42.6 14.6 48 24 48z"/></svg>';
    const gBtn = () => `<div class="zk-or"><span>${L3('yoki', 'или', 'or')}</span></div><button type="button" class="zk-gbtn" data-google>${gIcon}<span>${L3('Google (Gmail) bilan kirish', 'Войти через Google (Gmail)', 'Continue with Google (Gmail)')}</span></button>`;
    // Ilova ichidagi brauzer (Telegram, Instagram, Facebook...): Google bunday oynalarda kirishni taqiqlaydi (403 disallowed_useragent)
    const inApp = () => {
      let tg = false; try { tg = sessionStorage.getItem('zk_tg') === '1'; } catch (e) { }
      if (tg || window.TelegramWebviewProxy || /Telegram/i.test(navigator.userAgent)) return 'tg';
      return /FBAN|FBAV|FB_IAB|Instagram|Line\/|MicroMessenger|; wv\)/i.test(navigator.userAgent) ? 'app' : '';
    };
    const siteUrl = () => location.origin + location.pathname;
    // Telegram Mini App'dan havolani tashqi brauzerda ochish (telegram-web-app.js ishlatadigan usul)
    const openOutside = (url) => {
      const ev = { eventType: 'web_app_open_link', eventData: { url } };
      try { if (window.TelegramWebviewProxy) { window.TelegramWebviewProxy.postEvent(ev.eventType, JSON.stringify(ev.eventData)); return true; } } catch (e) { }
      try { if (window.external && 'notify' in window.external) { window.external.notify(JSON.stringify(ev)); return true; } } catch (e) { }
      try { if (window.parent !== window) { window.parent.postMessage(JSON.stringify(ev), '*'); return true; } } catch (e) { }
      if (/Android/i.test(navigator.userAgent)) { location.href = 'intent://' + url.replace(/^https?:\/\//, '') + '#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=' + encodeURIComponent(url) + ';end'; return true; }
      return false;
    };
    const showInApp = (b, kind) => {
      let box = el.querySelector('.zk-inapp'); if (box) { box.remove(); return; }
      box = document.createElement('div'); box.className = 'zk-inapp'; box.setAttribute('role', 'alert');
      box.innerHTML = `<p>${kind === 'tg'
        ? L3('Google Telegram ichida kirishga ruxsat bermaydi. Saytni Chrome yoki Safari brauzerida oching va o‘sha yerda «Google bilan kirish»ni bosing.', 'Google не разрешает вход внутри Telegram. Откройте сайт в Chrome или Safari и нажмите «Войти через Google» там.', 'Google does not allow sign-in inside Telegram. Open the site in Chrome or Safari and tap “Continue with Google” there.')
        : L3('Google bu ilova ichidagi brauzerda kirishga ruxsat bermaydi. Saytni Chrome yoki Safari brauzerida oching.', 'Google не разрешает вход во встроенном браузере приложения. Откройте сайт в Chrome или Safari.', 'Google does not allow sign-in in this in-app browser. Open the site in Chrome or Safari.')}</p>
        <button type="button" class="go" data-out>${L3('Brauzerda ochish', 'Открыть в браузере', 'Open in browser')}</button>
        <button type="button" class="lnk" data-copy>${L3('Havolani nusxalash', 'Скопировать ссылку', 'Copy link')}</button> <span class="u">${esc(siteUrl())}</span>`;
      b.insertAdjacentElement('afterend', box);
      box.querySelector('[data-out]').onclick = () => { if (!openOutside(siteUrl())) box.querySelector('[data-copy]').click(); };
      box.querySelector('[data-copy]').onclick = async (e) => { try { await navigator.clipboard.writeText(siteUrl()); e.currentTarget.textContent = L3('Nusxalandi ✓', 'Скопировано ✓', 'Copied ✓'); } catch (er) { const r = document.createRange(); r.selectNodeContents(box.querySelector('.u')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); } };
    };
    const wireG = (showErr) => {
      const b = el.querySelector('[data-google]'); if (!b) return;
      b.onclick = async () => {
        const kind = inApp(); if (kind) { showErr(''); return showInApp(b, kind); }
        showErr(''); b.disabled = true;
        try {
          if (!B.signInGoogle) throw Object.assign(new Error('google'), { code: 'auth/operation-not-allowed' });
          const u = await B.signInGoogle(); if (!u) return; // sahifa Google'ga yo'naltirildi
          try { await startSession(u); closeGate(); resolve(me); }
          catch (e) { if (e.code === 'needProfile') { gUser = u; mode = 'profile'; return render(); } b.disabled = false; showErr(e.code === 'inactive' || e.code === 'pending' ? e.message : errMsg(e)); }
        } catch (e) {
          b.disabled = false;
          if (/popup-closed|cancelled-popup/.test(e.code || '')) return;
          showErr(/operation-not-allowed|configuration-not-found/.test(e.code || '') ? L3('Google orqali kirish hali yoqilmagan. Administratorga murojaat qiling.', 'Вход через Google ещё не включён. Обратитесь к администратору.', 'Google sign-in is not enabled yet. Please contact the administrator.')
            : /unauthorized-domain/.test(e.code || '') ? L3('Bu manzildan Google orqali kirishga ruxsat berilmagan.', 'Вход через Google с этого адреса не разрешён.', 'Google sign-in is not allowed from this address.') : errMsg(e));
        }
      };
    };
    const CLS = ['1-SINF', '2-SINF', '3-SINF', '4-SINF', '5-SINF', '6-SINF', '7-SINF', '8-SINF', '9-SINF', '10-SINF', '11-SINF', 'ALEVEL'];
    const sjList = () => (window.ZKSubjects && ZKSubjects.list && ZKSubjects.list.length ? ZKSubjects.list.map((x) => [x.id, x.name[lang()] || x.name.uz]) : [['chem', L3('Kimyo', 'Химия', 'Chemistry')], ['math', L3('Matematika', 'Математика', 'Math')], ['eng', L3('Ingliz tili', 'Английский', 'English')], ['rus', L3('Rus tili', 'Русский', 'Russian')]]);
    function renderProfile(v) {
      const L = lang(), u = gUser || {}; v = v || {};
      // Fanlar ro'yxati (subjects.js) kirish oynasida oldindan yuklanmaydi — o'qituvchi fanlarini tanlash uchun shu yerda yuklanadi
      if (!window.ZKSubjects && !renderProfile.sjP) renderProfile.sjP = new Promise((ok) => { const e = document.createElement('script'); e.src = 'subjects.js?v=' + (window.ZK_VER || ''); e.onload = e.onerror = ok; document.body.appendChild(e); }).then(() => { if (mode === 'profile' && el.querySelector('.zk-prof')) renderProfile(renderProfile.keep ? renderProfile.keep() : v); });
      const role = v.role || '', closed = SITE.regOpen === false;
      el.setAttribute('aria-label', L3('Profilni to‘ldirish', 'Заполнение профиля', 'Complete your profile'));
      el.innerHTML = intro() + `<form class="card zk-prof" novalidate>
        ${langBar(L)}
        <h2 class="rh">${L3('Profilni to‘ldiring', 'Заполните профиль', 'Complete your profile')}</h2>
        <div class="nt" style="margin-top:2px">${L3('Google hisobi', 'Аккаунт Google', 'Google account')}: <b>${esc(u.email || '')}</b></div>
        ${closed ? `<div class="er on" role="alert">${L3('Ro‘yxatdan o‘tish hozir yopiq. Administratorga murojaat qiling.', 'Регистрация сейчас закрыта. Обратитесь к администратору.', 'Sign-up is closed right now. Please contact the administrator.')}</div>` : ''}
        <label for="zkN">${t('r_name')}</label><div class="in"><input id="zkN" type="text" autocomplete="name" placeholder="${t('r_name_ph')}" value="${esc(v.n != null ? v.n : u.name || '')}"></div>
        <fieldset class="zk-role"><legend>${L3('Siz kimsiz?', 'Кто вы?', 'Who are you?')}</legend>
          <label class="${role === 'student' ? 'on' : ''}"><input type="radio" name="role" value="student" ${role === 'student' ? 'checked' : ''}> 🎒 ${L3('Men o‘quvchiman', 'Я ученик', 'I am a student')}</label>
          <label class="${role === 'teacher' ? 'on' : ''}"><input type="radio" name="role" value="teacher" ${role === 'teacher' ? 'checked' : ''}> 👩‍🏫 ${L3('Men o‘qituvchiman', 'Я учитель', 'I am a teacher')}</label></fieldset>
        <div id="zkRoleBox">${role === 'student' ? `<label for="zkCl">${L3('Sinfingiz', 'Ваш класс', 'Your class')}</label><div class="in"><select id="zkCl"><option value="">— ${L3('tanlang', 'выберите', 'choose')} —</option>${CLS.map((c) => `<option ${v.cls === c ? 'selected' : ''}>${c}</option>`).join('')}<option value="__o" ${v.cls === '__o' ? 'selected' : ''}>${L3('Boshqa…', 'Другой…', 'Other…')}</option></select></div>${v.cls === '__o' ? `<div class="in" style="margin-top:6px"><input id="zkClO" type="text" maxlength="20" placeholder="${L3('masalan: 7-B', 'например: 7-Б', 'e.g. 7-B')}" value="${esc(v.clo || '')}" style="text-transform:uppercase"></div>` : ''}`
          : role === 'teacher' ? `<div class="nt">${L3('Qaysi fan(lar)dan dars berasiz?', 'Какие предметы вы ведёте?', 'Which subjects do you teach?')}</div><div class="zk-sjs">${sjList().map(([id, nm]) => `<label><input type="checkbox" value="${id}" ${(v.sj || []).includes(id) ? 'checked' : ''}> ${esc(nm)}</label>`).join('')}</div><div class="nt">${L3('So‘rovingiz administratorga yuboriladi. U tasdiqlagach, shu Google hisobi bilan o‘qituvchi sifatida kirasiz.', 'Заявка уйдёт администратору. После подтверждения войдите тем же аккаунтом Google как учитель.', 'Your request goes to the administrator. After approval, sign in with the same Google account as a teacher.')}</div>` : ''}</div>
        <button class="go" type="submit" ${closed ? 'disabled' : ''}>${role === 'teacher' ? L3('So‘rov yuborish', 'Отправить заявку', 'Send request') : L3('Davom etish', 'Продолжить', 'Continue')}</button>
        <div class="er" id="zkE" role="alert"></div>
        <div class="sw"><button type="button" class="lnk" data-other>${L3('Boshqa hisob bilan kirish', 'Войти с другим аккаунтом', 'Use another account')}</button></div>
      </form>`;
      const q = (x) => el.querySelector(x), E = q('#zkE'), go = q('.go');
      const showErr = errAt(E);
      const keepV = () => ({ n: q('#zkN').value, role: (q('[name=role]:checked') || {}).value || '', cls: q('#zkCl') ? q('#zkCl').value : v.cls, clo: q('#zkClO') ? q('#zkClO').value : v.clo, sj: [...el.querySelectorAll('.zk-sjs input:checked')].map((c) => c.value) });
      renderProfile.keep = keepV;
      el.querySelectorAll('.lng button').forEach((b) => (b.onclick = () => { try { localStorage.setItem('zk_lang', b.dataset.l); } catch (e) { } gateLang(b.dataset.l); renderProfile(keepV()); }));
      el.querySelectorAll('[name=role]').forEach((r) => (r.onchange = () => renderProfile(keepV())));
      const cl = q('#zkCl'); if (cl) cl.onchange = () => renderProfile(keepV());
      q('[data-other]').onclick = async () => { try { await B.signOut(); } catch (e) { } gUser = null; mode = 'login'; render(); };
      if (!matchMedia('(pointer:coarse)').matches && !role) q('#zkN').focus();
      q('form').onsubmit = async (ev) => {
        ev.preventDefault(); showErr(''); const k = keepV();
        const name = k.n.trim().replace(/\s+/g, ' ');
        if (name.length < 3 || !/\s/.test(name)) return showErr(t('e_r_name'), q('#zkN'));
        if (!k.role) return showErr(L3('O‘quvchi yoki o‘qituvchi ekaningizni tanlang.', 'Выберите: ученик или учитель.', 'Choose student or teacher.'), q('.zk-role'));
        const cls = k.cls === '__o' ? String(k.clo || '').trim().toUpperCase().replace(/\s+/g, '-').slice(0, 20) : k.cls;
        if (k.role === 'student' && !cls) return showErr(L3('Sinfingizni tanlang.', 'Выберите класс.', 'Choose your class.'), q('#zkClO') || q('#zkCl'));
        if (k.role === 'teacher' && !k.sj.length) return showErr(L3('Kamida bitta fanni belgilang.', 'Отметьте хотя бы один предмет.', 'Pick at least one subject.'), q('.zk-sjs'));
        go.disabled = true; go.textContent = t('loading');
        const base = { login: String(u.email || '').toLowerCase().slice(0, 60), email: u.email || '', name: name.slice(0, 80), created: Date.now(), self: true, google: true };
        try {
          if (k.role === 'student') {
            await B.set('users', u.uid, Object.assign(base, { role: 'student', cls, status: 'active' }));
            await startSession(u); closeGate(); resolve(me);
          } else {
            await B.set('users', u.uid, Object.assign(base, { role: 'applicant', status: 'pending', want: 'teacher', wantSubj: k.sj.slice(0, 8) }));
            try { await B.signOut(); } catch (e) { }
            gUser = null; mode = 'tsent'; render();
          }
        } catch (e) { go.disabled = false; go.textContent = k.role === 'teacher' ? L3('So‘rov yuborish', 'Отправить заявку', 'Send request') : L3('Davom etish', 'Продолжить', 'Continue'); showErr(errMsg(e)); }
      };
    }
    function renderTeacherSent() {
      const L = lang();
      el.innerHTML = intro() + `<div class="card">${langBar(L)}<h2 class="rh">✅ ${L3('So‘rov yuborildi', 'Заявка отправлена', 'Request sent')}</h2>
        <div class="nt">${L3('Administrator so‘rovingizni tasdiqlagach, «Google (Gmail) bilan kirish» tugmasi orqali o‘qituvchi sifatida kirasiz.', 'После подтверждения администратором войдите через «Войти через Google (Gmail)» как учитель.', 'Once the administrator approves, use “Continue with Google (Gmail)” to sign in as a teacher.')}</div>
        <button type="button" class="go" data-back>${L3('Kirish sahifasiga', 'На страницу входа', 'Back to sign in')}</button></div>`;
      el.querySelectorAll('.lng button').forEach((b) => (b.onclick = () => { try { localStorage.setItem('zk_lang', b.dataset.l); } catch (e) { } gateLang(b.dataset.l); renderTeacherSent(); }));
      el.querySelector('[data-back]').onclick = () => { mode = 'login'; render(); };
    }
    function renderReg(v) {
      const L = lang();
      if (SITE.regOpen === false) { mode = 'login'; return render({ l: v.l }); }
      el.innerHTML = intro() + `<form class="card" autocomplete="on" novalidate>
        ${langBar(L)}
        <h2 class="rh">${t('reg_h')}</h2><div class="nt" style="margin-top:2px">${t('reg_p')}</div>
        <label for="zkN">${t('r_name')}</label><div class="in"><input id="zkN" type="text" autocomplete="name" placeholder="${t('r_name_ph')}" value="${esc(v.n || '')}"></div>
        <label for="zkC">${t('r_code')}</label><div class="in"><input id="zkC" type="text" autocapitalize="characters" spellcheck="false" placeholder="${L3('masalan: K4M9Q2', 'например: K4M9Q2', 'e.g. K4M9Q2')}" value="${esc(v.c || '')}" style="text-transform:uppercase;letter-spacing:.12em"></div>
        <label for="zkL">${t('r_login')}</label><div class="in"><input id="zkL" type="text" name="username" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="${L3('masalan: vali.a', 'например: vali.a', 'e.g. vali.a')}" value="${esc(v.l || '')}"></div>
        <div class="nt" style="margin-top:4px">${t('r_login_h')}</div>
        <label for="zkP">${t('pass')}</label><div class="in"><input id="zkP" type="password" name="new-password" autocomplete="new-password" value="${esc(v.p || '')}"><button type="button" class="eye" aria-label="${L3('Parolni ko‘rsatish', 'Показать пароль', 'Show password')}" aria-pressed="false"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></svg></button></div>
        <label for="zkP2">${t('r_pass2')}</label><div class="in"><input id="zkP2" type="password" autocomplete="new-password" value="${esc(v.p2 || '')}"></div>
        <button class="go" type="submit">${t('reg_btn')}</button>
        ${gBtn()}
        <div class="er" id="zkE" role="alert"></div>
        <div class="sw">${t('have_acc')} <button type="button" class="lnk" data-login>${t('enter')}</button></div>
        ${MOCK ? `<div class="mockb">🧪 ${t('mock')}</div>` : ''}
      </form>`;
      const q = (s) => el.querySelector(s);
      const iN = q('#zkN'), iC = q('#zkC'), iL = q('#zkL'), iP = q('#zkP'), iP2 = q('#zkP2'), E = q('#zkE'), go = q('.go');
      const keepV = () => ({ n: iN.value, c: iC.value, l: iL.value, p: iP.value, p2: iP2.value });
      const showErr = errAt(E);
      el.querySelectorAll('.lng button').forEach((b) => (b.onclick = () => { try { localStorage.setItem('zk_lang', b.dataset.l); } catch (e) { } gateLang(b.dataset.l); renderReg(keepV()); }));
      q('.eye').onclick = (e) => { iP.type = iP2.type = iP.type === 'password' ? 'text' : 'password'; e.currentTarget.setAttribute('aria-pressed', String(iP.type === 'text')); e.currentTarget.setAttribute('aria-label', iP.type === 'text' ? (L3('Parolni yashirish', 'Скрыть пароль', 'Hide password')) : (L3('Parolni ko‘rsatish', 'Показать пароль', 'Show password'))); };
      q('[data-login]').onclick = () => { mode = 'login'; render({ l: iL.value }); };
      wireG(showErr);
      if (!matchMedia('(pointer:coarse)').matches) iN.focus();
      const busy = (b) => { go.disabled = b; go.textContent = b ? t('loading') : t('reg_btn'); };
      q('form').onsubmit = async (ev) => {
        ev.preventDefault(); showErr('');
        const name = iN.value.trim().replace(/\s+/g, ' '), code = iC.value.toUpperCase().replace(/[^A-Z0-9]/g, ''), login = normLogin(iL.value), pw = iP.value;
        if (name.length < 3 || !/\s/.test(name)) return showErr(t('e_r_name'), iN);
        if (code.length < 4) return showErr(t('e_r_code'), iC);
        if (!/^[a-z0-9][a-z0-9._-]{2,29}$/.test(login) || login === 'admin') return showErr(t('e_r_login'), iL);
        if (pw.length < 6) return showErr(t('e_weak'), iP);
        if (pw !== iP2.value) return showErr(t('e_r_pass2'), iP2);
        busy(true);
        let created = null;
        try {
          const c = await B.get('classes', code);
          if (!c || !c.active) { busy(false); return showErr(t('e_r_code'), iC); }
          try { created = await B.createSelf(emailOf(login), pw); }
          catch (e) { busy(false); return showErr(/email-already-in-use/.test(e.code || '') ? t('e_r_taken') : errMsg(e), /email-already-in-use/.test(e.code || '') ? iL : null); }
          await B.set('users', created.uid, { login, name, role: 'student', cls: c.cls, status: 'pending', code, created: Date.now(), self: true });
          await B.set('secrets', created.uid, { pw, role: 'student', login });
          await B.signOut();
          mode = 'sent'; render({ l: login, cls: c.cls, n: name });
        } catch (e) {
          if (created) { try { await B.deleteSelf(); } catch (e2) { } try { await B.signOut(); } catch (e3) { } }
          busy(false); showErr(errMsg(e));
        }
      };
    }
    function renderSent(v) {
      el.innerHTML = intro() + `<div class="card">${langBar(lang())}
        <div class="sent"><div class="big">📨</div><h2 class="rh">${t('sent_h')}</h2>
        <p>${t('sent_p').replace('{n}', esc(v.n || '')).replace('{c}', esc(v.cls || ''))}</p>
        <div class="kv"><span>${t('login')}:</span> <code>${esc(v.l || '')}</code></div></div>
        <button class="go" type="button" data-back>${t('sent_back')}</button></div>`;
      el.querySelectorAll('.lng button').forEach((b) => (b.onclick = () => { try { localStorage.setItem('zk_lang', b.dataset.l); } catch (e) { } gateLang(b.dataset.l); renderSent(v); }));
      el.querySelector('[data-back]').onclick = () => { mode = 'login'; render({ l: v.l }); };
    }
    render();
  }

  /* ================= HEADER CHIP ================= */
  function chip() {
    if (!me) return;
    css();
    const host = document.querySelector('header.top .wrap'); if (!host) return;
    let c = document.getElementById('uchip');
    if (!c) { c = document.createElement('div'); c.className = 'uchip'; c.id = 'uchip'; const lg = host.querySelector('.lang'); host.insertBefore(c, lg || null); }
    const staff = me.role === 'teacher' || me.role === 'admin';
    const nm = me.name || me.login;
    c.innerHTML = `<button type="button" aria-haspopup="true" aria-expanded="false"><span class="av">${esc(nm.trim()[0] || '?').toUpperCase()}</span><span class="nm">${esc(nm)}</span></button>
      <div class="mn"><a href="#kundalik">${L3("Elektron kundalik","Дневник","Diary")}</a><div class="who"><b>${esc(nm)}</b><small>${esc(me.login)} · ${t(me.role)}${me.cls ? ' · ' + esc(me.cls) : ''}</small></div>
      ${me.role === 'admin' ? `<a href="#admin">🛡 ${t('adm_panel')}</a>` : ''}${staff ? `<a href="#teacher">👩‍🏫 ${t('panel')}</a>` : ''}<a href="#me">🏆 ${L3('Mening yutuqlarim', 'Мои успехи', 'My progress')}</a>
      <button type="button" data-out>🚪 ${t('logout')}</button></div>`;
    const ub = c.querySelector('button'), setOpen = (v) => { c.classList.toggle('open', v); ub.setAttribute('aria-expanded', String(v)); };
    ub.onclick = (e) => { e.stopPropagation(); setOpen(!c.classList.contains('open')); };
    c.onkeydown = (e) => { if (e.key === 'Escape' && c.classList.contains('open')) { e.stopPropagation(); setOpen(false); ub.focus(); } };
    c.querySelector('[data-out]').onclick = logout;
    c.querySelectorAll('.mn a').forEach((a) => (a.onclick = () => setOpen(false)));
    if (!chip._doc) { chip._doc = true; document.addEventListener('click', (e) => { const cc = document.getElementById('uchip'); if (cc && !cc.contains(e.target) && cc.classList.contains('open')) { cc.classList.remove('open'); const b = cc.querySelector('button'); if (b) b.setAttribute('aria-expanded', 'false'); } }); }
    applySettings();
    if (MOCK && !document.querySelector('.zk-mockbar')) { const m = document.createElement('div'); m.className = 'zk-mockbar'; m.textContent = '🧪 ' + t('mock'); document.body.appendChild(m); }
  }

  async function logout() {
    const ok = await push();
    if (!ok) {
      if (!confirm(t('logout_unsynced'))) return;
      // yuborilmagan natija shu qurilmada shu foydalanuvchi uchun zaxiralanadi va keyingi kirishda birlashtiriladi
      const cur = (window.XP && XP.s) || readLocal(); if (cur && me) LS.set(BAK(me.uid), JSON.stringify(cur));
    }
    try { await B.signOut(); } catch (e) { }
    try { if (window.ZKChemBooks) ZKChemBooks.clear(); } catch (e) { } // kimyo darslari nusxasi chiqqandan keyin qolmasin
    LS.del(PKEY); LS.del('zk_prog_owner'); LS.del('zk_dirty'); LS.del('zk_hist'); LS.del('zk_sjp'); LS.del('zk_run'); // test tarixi, mavzu natijalari va yarim qolgan test keyingi foydalanuvchiga ko'rinmasin
    location.hash = '#home'; location.reload();
  }

  /* ================= PUBLIC ================= */
  let readyP = null;
  function ready() {
    if (readyP) return readyP;
    if (!ON) return (readyP = Promise.resolve(null));
    readyP = new Promise(async (resolve) => {
      css();
      const boot = document.createElement('div'); boot.className = 'zk-gate boot'; boot.innerHTML = `<div class="card" role="status" aria-live="polite"><div class="zk-orb" aria-hidden="true"><svg class="zk-orb-ring" viewBox="0 0 200 200"><circle class="tr" cx="100" cy="100" r="90"/><circle class="arc" cx="100" cy="100" r="90"/></svg><span class="zk-orb-halo"></span><img src="assets/zukko-mark.svg" width="139" height="314" alt="" decoding="sync"></div><svg class="zk-orb-pen" viewBox="0 0 160 14" aria-hidden="true"><path d="M4 9 C40 3 80 13 120 6 C135 4 148 6 156 8"/></svg><b>${t('loading').replace(/[.…]+$/, '')}<span class="zk-dots" aria-hidden="true"><i>.</i><i>.</i><i>.</i></span></b><p class="zk-boot-sub zk-hand">${L3('Zukko Xalqaro Maktabi', 'Международная школа Zukko', 'Zukko International School')}</p></div>`; document.body.appendChild(boot);
      let u = null;
      let setP = null;
      try { u = await B.init(); setP = loadSettings(); if (!u) await setP; } catch (e) { boot.querySelector('.card').innerHTML = `<b>${t('e_cfg')}</b><div class="nt">${esc(e.message || e)}</div>`; return; }
      // Tezlik: sayt sozlamalari va foydalanuvchi ma'lumotlari parallel yuklanadi.
      let needP = null;
      if (u) { try { await Promise.all([startSession(u), setP]); boot.remove(); return resolve(me); } catch (e) { await setP; if (e.code === 'needProfile') needP = u; /* aks holda login ekraniga */ } }
      boot.remove(); gate(resolve, needP);
    });
    return readyP;
  }
  window.ZKAuth = {
    enabled: ON, mock: MOCK, domain: DOMAIN, ready, chip, logout, push, t, esc, normLogin, emailOf, errMsg, applySettings, get site() { return SITE; },
    get user() { return me; }, get backend() { return B; },
    isStaff: () => !!me && (me.role === 'teacher' || me.role === 'admin'), isAdmin: () => !!me && me.role === 'admin',
    // Obuna (lib/sub.js): pullik qismlar — obunali o'quvchi, o'qituvchi va admin uchun; kirishsiz rejimda hammasi ochiq
    canPaid: (subject) => (window.ZKSub ? ZKSub.canPaid(me, Date.now(), ON, subject) : true),
    subStatus: (subject) => (window.ZKSub ? ZKSub.status(ZKSub.subOf(me, subject), Date.now()) : { active: false, expired: false, plan: null, until: 0, daysLeft: 0 }),
    // O'qituvchiga biriktirilgan fanlar (admin — hammasi)
    mySubjects: () => (!me ? [] : me.role === 'admin' ? (window.ZKSubjects ? ZKSubjects.ids : ['chem']) : window.ZKSub ? ZKSub.teacherSubjects(me) : ['chem']),
  };
})();
