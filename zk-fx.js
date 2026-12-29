/* Zukko Akademiyasi — profil va dars effektlari (2026-12-06).
   1) «Mening yutuqlarim» tepasida o'quvchi profili: avatar (tanlanadi), «Zukko N-daraja», XP chizig'i, 🔥 seriya va hafta, nishon medallari.
   2) Dars sahifasida aylanadigan so'z kartochkalari (old tomoni — so'z, orqasi — tarjima).
   3) Test javobida: to'g'ri — yulduzcha portlashi va «ketma-ket» belgisi, noto'g'ri — yengil silkinish.
   Hammasi faqat brauzerda; avatar XP holati (zk_prog) ichida saqlanadi va natijalar bilan birga serverga sinxronlanadi.
   «Harakatni kamaytirish» yoki yengil rejimda (html.zk-lite) animatsiyalar o'chadi. */
(function () {
  'use strict';
  const lang = () => { const l = document.documentElement.lang; return l === 'en' || l === 'ru' ? l : 'uz'; };
  const L3 = (uz, ru, en) => ({ uz, ru, en })[lang()];
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const calm = () => document.documentElement.classList.contains('zk-lite') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const AV = ['🦊', '🐼', '🦁', '🐯', '🐨', '🐸', '🦉', '🐬', '🦄', '🐻', '🐧', '🐝', '🐙', '🦖', '⚽', '🎨'];
  const day = (d) => d.toLocaleDateString('sv');

  /* ---------- CSS (bir marta) ---------- */
  const CSS = `
.zkp{position:relative;padding:34px 0 8px;overflow:hidden}
.zkp-in{display:grid;grid-template-columns:auto 1fr auto;gap:28px;align-items:center;padding:26px 28px;border-radius:28px;border:1px solid var(--k-line,rgba(0,0,0,.1));
  background:radial-gradient(120% 140% at 0% 0%,rgba(126,245,218,.22),transparent 55%),radial-gradient(90% 120% at 100% 100%,rgba(255,180,60,.16),transparent 60%),var(--k-glass-2,#fff);
  box-shadow:var(--zk-lift,0 20px 40px -20px rgba(0,0,0,.3));position:relative}
.zkp-in::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.14) 45%,transparent 60%);background-size:250% 100%;animation:zkpSheen 7s ease-in-out infinite}
@keyframes zkpSheen{0%,60%{background-position:120% 0}100%{background-position:-120% 0}}
.zkp-av{position:relative;width:132px;height:132px;border-radius:50%;border:0;padding:0;cursor:pointer;background:none;display:grid;place-items:center}
.zkp-ring{position:absolute;inset:0;border-radius:50%;background:conic-gradient(var(--k-mint,#7ef5da) calc(var(--p)*1%),rgba(var(--k-w,0 45 50)/.12) 0);
  -webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 9px),#000 calc(100% - 8px));mask:radial-gradient(farthest-side,transparent calc(100% - 9px),#000 calc(100% - 8px));filter:drop-shadow(0 0 10px rgba(126,245,218,.55))}
.zkp-emo{width:104px;height:104px;border-radius:50%;display:grid;place-items:center;font-size:58px;line-height:1;background:linear-gradient(145deg,#1b4b50,#0b2427);box-shadow:inset 0 2px 0 rgba(255,255,255,.15),0 14px 30px -12px rgba(0,0,0,.6);transition:transform .35s cubic-bezier(.3,1.6,.5,1)}
html:not([data-theme="dark"]) .zkp-emo{background:linear-gradient(145deg,#d9fbf3,#a9efe0)}
.zkp-av:hover .zkp-emo{transform:scale(1.06) rotate(-4deg)}
.zkp-lv{position:absolute;right:2px;bottom:6px;min-width:38px;height:38px;padding:0 8px;border-radius:19px;display:grid;place-items:center;font:700 16px var(--fh);color:#04201c;background:linear-gradient(135deg,#ffd75e,#ff9f1a);box-shadow:0 6px 14px -4px rgba(255,150,20,.7);border:3px solid var(--k-node,#fff)}
.zkp-edit{position:absolute;left:4px;bottom:8px;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-size:14px;background:var(--k-glass-2,#fff);border:1px solid var(--k-line);color:var(--zk-ink)}
.zkp-id small.zk-hand{font-size:22px;color:var(--k-acc,#0a7a68);display:block;line-height:1}
.zkp-id h1{margin:4px 0 10px;font:700 clamp(26px,3.6vw,42px)/1.08 var(--fh);color:var(--zk-ink)}
.zkp-chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}
.zkp-chips span{padding:6px 12px;border-radius:999px;font-weight:700;font-size:13.5px;border:1px solid var(--k-line);background:rgba(var(--k-w,0 45 50)/.06);color:var(--zk-ink)}
.zkp-chips .zkp-rank{background:linear-gradient(135deg,rgba(126,245,218,.35),rgba(56,189,248,.25));border-color:rgba(126,245,218,.5)}
.zkp-bar{height:12px;border-radius:8px;background:rgba(var(--k-w,0 45 50)/.1);overflow:hidden;max-width:460px}
.zkp-bar i{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#38bdf8,var(--k-mint,#7ef5da),#ffd75e);background-size:200% 100%;animation:zkpFlow 3s linear infinite;box-shadow:0 0 14px rgba(126,245,218,.6)}
@keyframes zkpFlow{to{background-position:-200% 0}}
.zkp-xp small{display:block;margin-top:7px;color:var(--zk-muted);font-weight:600}
.zkp-streak{text-align:center;padding:14px 18px;border-radius:22px;background:rgba(var(--k-w,0 45 50)/.05);border:1px solid var(--k-line);min-width:220px}
.zkp-flame{display:inline-flex;align-items:center;gap:6px;font-size:44px;line-height:1}
.zkp-flame b{font:700 40px var(--fh);color:var(--zk-ink)}
.zkp-flame span{display:inline-block;transform-origin:50% 90%;animation:zkpFlick 1.6s ease-in-out infinite;filter:drop-shadow(0 0 12px rgba(255,120,20,.7))}
.zkp-streak.off .zkp-flame span{filter:grayscale(1) opacity(.5);animation:none}
@keyframes zkpFlick{0%,100%{transform:scale(1) rotate(-2deg)}30%{transform:scale(1.08,1.12) rotate(2deg)}60%{transform:scale(.97,1.04) rotate(-1deg)}}
.zkp-streak > small{display:block;color:var(--zk-muted);font-weight:700;margin:2px 0 10px}
.zkp-week{display:flex;gap:6px;justify-content:center;list-style:none;margin:0;padding:0}
.zkp-week li{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11.5px;font-weight:700;color:var(--zk-muted)}
.zkp-week i{width:24px;height:24px;border-radius:50%;border:2px dashed rgba(var(--k-w,0 45 50)/.25);display:grid;place-items:center;font-style:normal;font-size:12px}
.zkp-week li.on i{border:0;background:linear-gradient(135deg,#ffb33a,#ff6a1a);box-shadow:0 4px 12px -3px rgba(255,110,20,.7)}
.zkp-week li.on i::after{content:"✓";color:#fff;font-weight:800}
.zkp-week li.today{color:var(--zk-ink)}
.zkp-week li.today i{outline:2px solid var(--k-mint);outline-offset:2px}
.zkp-meds{margin-top:16px;padding:18px 22px;border-radius:24px;border:1px solid var(--k-line);background:var(--k-glass,rgba(255,255,255,.7))}
.zkp-meds h3{display:flex;align-items:center;gap:10px;margin:0 0 14px;font-size:18px}
.zkp-meds h3 small{color:var(--zk-muted);font:600 14px var(--f)}
.zkp-meds h3 a{margin-left:auto;font:700 14px var(--f);color:var(--k-acc)}
.zkp-row{display:flex;gap:18px;overflow-x:auto;padding:4px 2px 8px;scrollbar-width:thin}
.zkp-med{flex:0 0 auto;width:96px;text-align:center}
.zkp-med i{position:relative;display:grid;place-items:center;width:72px;height:72px;margin:0 auto 8px;border-radius:50%;font-style:normal;font-size:34px;overflow:hidden;
  background:radial-gradient(circle at 35% 30%,#fff6c9,#ffd75e 40%,#e8a317 75%,#b97a0c);box-shadow:inset 0 -4px 0 rgba(0,0,0,.18),inset 0 3px 0 rgba(255,255,255,.6),0 10px 20px -8px rgba(232,163,23,.8);border:3px solid #fff3c4}
.zkp-med i::after{content:"";position:absolute;inset:-20%;background:linear-gradient(115deg,transparent 40%,rgba(255,255,255,.75) 50%,transparent 60%);transform:translateX(-120%);animation:zkpShine 4.5s ease-in-out infinite;animation-delay:calc(var(--i)*.35s)}
@keyframes zkpShine{0%,70%{transform:translateX(-120%)}100%{transform:translateX(120%)}}
.zkp-med b{display:block;font-size:12.5px;line-height:1.2;color:var(--zk-ink)}
.zkp-med small{display:block;margin-top:3px;font-size:11px;line-height:1.25;color:var(--zk-muted)}
@media (min-width:761px){.zkp-row{flex-wrap:wrap;overflow:visible}}
.zkp-med.off i{background:rgba(var(--k-w,0 45 50)/.08);border:2px dashed rgba(var(--k-w,0 45 50)/.25);box-shadow:none;filter:grayscale(1);opacity:.55}
.zkp-med.off i::after{display:none}
.zkp-med.off b{color:var(--zk-muted);font-weight:600}
.zkp-pick{position:absolute;z-index:30;top:calc(100% - 6px);left:16px;display:grid;grid-template-columns:repeat(4,52px);gap:8px;padding:14px;border-radius:20px;background:var(--k-glass-2,#fff);border:1px solid var(--k-line);box-shadow:0 30px 60px -20px rgba(0,0,0,.6);backdrop-filter:blur(16px)}
.zkp-pick[hidden]{display:none}
.zkp-pick p{grid-column:1/-1;margin:0 0 4px;font-weight:700;color:var(--zk-ink)}
.zkp-pick button{width:52px;height:52px;border-radius:16px;border:1px solid var(--k-line);background:rgba(var(--k-w,0 45 50)/.05);font-size:28px;cursor:pointer;transition:transform .2s}
.zkp-pick button:hover{transform:scale(1.12) rotate(-6deg)}
.zkp-pick button[aria-pressed="true"]{outline:3px solid var(--k-mint);background:rgba(126,245,218,.2)}
.zkp + .page-h.me{display:none}
@media (max-width:820px){.zkp-in{grid-template-columns:auto 1fr;padding:20px}.zkp-streak{grid-column:1/-1}.zkp-av{width:104px;height:104px}.zkp-emo{width:82px;height:82px;font-size:46px}}
@media (max-width:520px){.zkp-in{grid-template-columns:1fr;text-align:center;justify-items:center}.zkp-chips{justify-content:center}.zkp-bar{margin:0 auto}}

/* So'z kartochkalari */
.zk-wpanel h3{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.zk-fcount{margin-left:auto;font:700 13px var(--f);padding:4px 10px;border-radius:999px;background:rgba(126,245,218,.2);color:var(--zk-ink)}
.zk-wpanel h3 .zk-flipall{font:700 13px var(--f);letter-spacing:0;min-height:0;padding:7px 14px;border-radius:999px}
.zk-word.zk-flip{padding:0;border:0;background:none;perspective:900px;min-height:178px;display:block}
.zk-flipbtn{position:absolute;inset:0;z-index:1;width:100%;border:0;background:transparent;border-radius:18px;cursor:pointer}
.zk-fin{position:relative;z-index:2;height:100%;min-height:178px;transform-style:preserve-3d;transition:transform .6s cubic-bezier(.3,1.35,.5,1);pointer-events:none}
.zk-flip.on .zk-fin{transform:rotateY(180deg)}
.zk-ff,.zk-fb{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:14px 10px;border-radius:18px;border:1px solid var(--zk-hair,var(--k-line));background:var(--zk-surface,#fff);-webkit-backface-visibility:hidden;backface-visibility:hidden;text-align:center}
.zk-ff .zk-sayw,.zk-ff .zk-say{pointer-events:auto;position:relative;z-index:3}
.zk-flip.on .zk-ff .zk-say{pointer-events:none}
.zk-fhint{font-size:11.5px;color:var(--zk-muted);font-weight:600;opacity:.8}
.zk-fb{transform:rotateY(180deg);background:linear-gradient(150deg,rgba(126,245,218,.28),rgba(56,189,248,.18)),var(--zk-surface,#fff);border-color:rgba(126,245,218,.55);box-shadow:0 0 0 1px rgba(126,245,218,.2),0 18px 30px -18px rgba(14,165,233,.6)}
.zk-fb .zk-ftr{font:700 20px var(--fh);color:var(--zk-ink)}
.zk-fb small{color:var(--zk-muted);font-weight:600}
.zk-flip:hover .zk-ff{border-color:rgba(126,245,218,.6);box-shadow:0 14px 26px -16px rgba(14,165,233,.55)}
.zk-flipbtn:focus-visible + .zk-fin .zk-ff{outline:3px solid var(--k-mint);outline-offset:2px}
.zk-wpanel.all-done .zk-fcount{background:linear-gradient(135deg,#ffd75e,#ff9f1a);color:#3a2300}

/* Test effektlari */
.zk-burst{position:fixed;left:0;top:0;width:0;height:0;pointer-events:none;z-index:9999}
.zk-burst span{position:absolute;left:0;top:0;width:var(--s,18px);height:var(--s,18px);background:var(--c);filter:drop-shadow(0 0 6px var(--c));clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%);animation:zkBurst .9s cubic-bezier(.2,.7,.3,1) forwards}
.zk-burst span.dot{clip-path:circle(50%);width:calc(var(--s)*.55);height:calc(var(--s)*.55)}
@keyframes zkBurst{0%{transform:translate(-50%,-50%) scale(.3);opacity:1}65%{opacity:1}100%{transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(1) rotate(var(--r));opacity:0}}
.tr-opts button.ok.zk-pop{animation:zkPop .5s cubic-bezier(.3,1.8,.5,1)}
@keyframes zkPop{0%{transform:scale(1)}40%{transform:scale(1.05)}100%{transform:scale(1)}}
.zk-shake{animation:zkShake .45s cubic-bezier(.36,.07,.19,.97)}
@keyframes zkShake{10%,90%{transform:translateX(-2px)}20%,80%{transform:translateX(4px)}30%,50%,70%{transform:translateX(-7px)}40%,60%{transform:translateX(7px)}}
.zk-combo{display:inline-flex;align-items:center;gap:6px;margin-left:10px;padding:3px 12px;border-radius:999px;font-weight:800;color:#3a1800;background:linear-gradient(135deg,#ffd75e,#ff8a1a);box-shadow:0 6px 16px -6px rgba(255,120,20,.8);animation:zkPop .5s cubic-bezier(.3,1.8,.5,1)}
/* Bugungi dars */
.zkt{margin:-6px auto 26px}
.zkt-in{display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:14px}
.zkt-c{position:relative;display:flex;flex-direction:column;gap:6px;padding:18px 20px;border-radius:24px;border:1px solid var(--k-line);background:var(--k-glass-2,#fff);box-shadow:var(--zk-lift);color:var(--zk-ink);text-decoration:none;overflow:hidden;min-height:150px;transition:transform .25s,box-shadow .25s}
a.zkt-c:hover{transform:translateY(-3px)}
.zkt-c > small{font:700 12px var(--f);letter-spacing:.06em;text-transform:uppercase;color:var(--zk-muted);display:flex;align-items:center;gap:6px}
.zkt-c b.big{font:700 clamp(17px,1.8vw,21px)/1.25 var(--fh)}
.zkt-c .mut{color:var(--zk-muted);font-weight:600;font-size:14px}
.zkt-go{background:radial-gradient(120% 160% at 100% 0%,color-mix(in srgb,var(--sjc,#7ef5da) 38%,transparent),transparent 60%),var(--k-glass-2,#fff);border-color:color-mix(in srgb,var(--sjc,#7ef5da) 45%,transparent)}
.zkt-go::after{content:"";position:absolute;right:-30px;bottom:-30px;width:130px;height:130px;border-radius:50%;background:var(--sjc,#7ef5da);opacity:.16;filter:blur(2px)}
.zkt-play{margin-top:auto;align-self:flex-start;display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border-radius:999px;font-weight:800;color:#fff;background:linear-gradient(135deg,var(--sjc,#0a7a68),color-mix(in srgb,var(--sjc,#0a7a68) 60%,#38bdf8));box-shadow:0 10px 22px -10px var(--sjc,#0a7a68);position:relative;z-index:1}
.zkt-play svg{width:14px;height:14px}
.zkt-n{position:absolute;right:18px;top:14px;font:700 54px/1 var(--fh);color:var(--sjc,#0a7a68);opacity:.18}
.zkt-bar{height:8px;border-radius:6px;background:rgba(var(--k-w,0 45 50)/.1);overflow:hidden;margin-top:4px;position:relative;z-index:1}
.zkt-bar i{display:block;height:100%;background:var(--sjc,#7ef5da);border-radius:inherit}
.zkt-num{font:700 38px/1 var(--fh);color:var(--zk-ink)}
.zkt-num sup{font-size:16px;color:var(--zk-muted);margin-left:4px;vertical-align:top}
.zkt-hw.has{border-color:rgba(255,159,26,.55);background:radial-gradient(120% 140% at 100% 0%,rgba(255,159,26,.22),transparent 60%),var(--k-glass-2,#fff)}
.zkt-hw.has .zkt-num{color:#ff8a1a}
.zkt-rk.top3{border-color:rgba(255,215,94,.6);background:radial-gradient(120% 140% at 100% 0%,rgba(255,215,94,.25),transparent 60%),var(--k-glass-2,#fff)}
.zkt-skel{display:inline-block;width:70%;height:14px;border-radius:7px;background:rgba(var(--k-w,0 45 50)/.1)}
@media (max-width:860px){.zkt-in{grid-template-columns:1fr 1fr}.zkt-go{grid-column:1/-1}}

/* Fan rangi butun sahifada */
html.zk-sjtheme #app :is(.btn.pri,.zk-sjgo){background:linear-gradient(135deg,var(--sjc),color-mix(in srgb,var(--sjc) 65%,#38bdf8))!important;color:#fff!important;border-color:transparent!important;box-shadow:0 12px 26px -14px var(--sjc)!important}
html.zk-sjtheme #app .tabs button[aria-selected="true"],html.zk-sjtheme #app .tabs button.on{background:var(--sjc)!important;color:#fff!important;box-shadow:0 10px 24px -12px var(--sjc)!important}
html.zk-sjtheme #app .panel h3::first-letter{color:var(--sjc)}
html.zk-sjtheme #app :is(.panel,.zk-sjbook){border-color:color-mix(in srgb,var(--sjc) 22%,var(--k-line,rgba(0,0,0,.1)))}
html.zk-sjtheme #app :is(.tr-prog > div,.xbar > div,.zk-sjring .fg){background:var(--sjc);stroke:var(--sjc)}
html.zk-sjtheme #app .tr-pal button.cur{border-color:var(--sjc)!important;box-shadow:0 0 0 2px color-mix(in srgb,var(--sjc) 40%,transparent)}
html.zk-sjtheme #app .seg button.on{background:var(--sjc)!important;color:#fff!important}
html.zk-sjtheme #app a.zk-sjtopic.cur .tt{border-color:var(--sjc);box-shadow:0 0 0 2px color-mix(in srgb,var(--sjc) 35%,transparent)}
html.zk-sjtheme #app a.zk-sjtopic .n{background:color-mix(in srgb,var(--sjc) 18%,transparent);color:var(--zk-ink)}
html.zk-sjtheme #app a.zk-sjtopic.done .n{background:var(--sjc);color:#fff}
html.zk-sjtheme #app .keyq,html.zk-sjtheme #app .fact{border-color:color-mix(in srgb,var(--sjc) 35%,transparent);background:color-mix(in srgb,var(--sjc) 9%,var(--k-glass-2,#fff))}
html.zk-sjtheme #app .keyq .ic,html.zk-sjtheme #app .fact .ic{color:var(--sjc)}
html.zk-sjtheme #app .zk-word:not(.zk-flip),html.zk-sjtheme #app .zk-ff{border-top:3px solid var(--sjc)}
html.zk-sjtheme #app .zk-fb{background:linear-gradient(150deg,color-mix(in srgb,var(--sjc) 30%,transparent),color-mix(in srgb,var(--sjc) 10%,transparent)),var(--zk-surface,#fff);border-color:color-mix(in srgb,var(--sjc) 55%,transparent)}
html.zk-sjtheme #app .crumbs a,html.zk-sjtheme #app .zk-sjmore a{color:color-mix(in srgb,var(--sjc) 75%,var(--zk-ink))}
html.zk-sjtheme[data-theme="dark"] #app .crumbs a,html.zk-sjtheme[data-theme="dark"] #app .zk-sjmore a{color:color-mix(in srgb,var(--sjc) 45%,#fff)}
html.zk-sjtheme body::after{content:"";position:fixed;left:0;right:0;top:0;height:3px;z-index:60;background:linear-gradient(90deg,transparent,var(--sjc),transparent);pointer-events:none}

/* So'z o'yinlari */
.zk-games h3{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.zkg-pick{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.zkg-card{display:flex;align-items:center;gap:14px;padding:16px 18px;border-radius:20px;border:1px solid var(--k-line);background:rgba(var(--k-w,0 45 50)/.04);cursor:pointer;text-align:left;color:var(--zk-ink);font:inherit;transition:transform .2s,border-color .2s}
.zkg-card:hover{transform:translateY(-2px);border-color:var(--sjc,#7ef5da)}
.zkg-card .gi{flex:0 0 auto;width:54px;height:54px;border-radius:16px;display:grid;place-items:center;font-size:28px;background:color-mix(in srgb,var(--sjc,#7ef5da) 22%,transparent)}
.zkg-card b{display:block;font:700 16px var(--fh)}
.zkg-card small{color:var(--zk-muted);font-weight:600}
.zkg-card .best{display:inline-block;margin-top:4px;font-size:12px;font-weight:800;color:#ff8a1a}
.zkg-top{display:flex;align-items:center;gap:12px;margin-bottom:12px;font-weight:700;color:var(--zk-muted)}
.zkg-top b{color:var(--zk-ink)}
.zkg-top .btn{margin-left:auto}
.zkg-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;perspective:900px}
.zkg-t{position:relative;aspect-ratio:4/3;border:0;padding:0;background:none;cursor:pointer;font:inherit}
.zkg-t .in{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .45s cubic-bezier(.3,1.35,.5,1)}
.zkg-t.up .in,.zkg-t.ok .in{transform:rotateY(180deg)}
.zkg-t .f,.zkg-t .b{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border-radius:16px;-webkit-backface-visibility:hidden;backface-visibility:hidden;padding:6px;text-align:center}
.zkg-t .f{background:linear-gradient(145deg,color-mix(in srgb,var(--sjc,#0a7a68) 80%,#000),color-mix(in srgb,var(--sjc,#0a7a68) 55%,#38bdf8));color:#fff;font:700 26px var(--fh);box-shadow:inset 0 2px 0 rgba(255,255,255,.2),0 10px 20px -12px rgba(0,0,0,.6)}
.zkg-t .f::before{content:"?";opacity:.85}
.zkg-t .b{transform:rotateY(180deg);background:var(--zk-surface,#fff);border:1px solid var(--k-line);color:var(--zk-ink);font:700 clamp(14px,1.6vw,18px)/1.15 var(--fh)}
.zkg-t .b .em{font-size:24px;line-height:1}
.zkg-t .b small{font:600 12px var(--f);color:var(--zk-muted)}
.zkg-t.ok .b{border:2px solid #22c55e;background:color-mix(in srgb,#22c55e 14%,var(--zk-surface,#fff))}
.zkg-t.bad .b{border:2px solid #ef4444}
.zkg-t:focus-visible{outline:3px solid var(--k-mint);outline-offset:3px;border-radius:16px}
.zkg-sp{display:grid;gap:14px;justify-items:center;text-align:center}
.zkg-clock{position:relative;width:86px;height:86px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(var(--sjc,#7ef5da) calc(var(--p)*1%),rgba(var(--k-w,0 45 50)/.12) 0)}
.zkg-clock::before{content:"";position:absolute;inset:7px;border-radius:50%;background:var(--k-glass-2,#fff)}
.zkg-clock b{position:relative;font:700 26px var(--fh);color:var(--zk-ink)}
.zkg-clock.low b{color:#ef4444}
.zkg-word{font:700 clamp(30px,5vw,46px)/1.1 var(--fh);color:var(--zk-ink)}
.zkg-word .em{display:block;font-size:44px;margin-bottom:4px}
.zkg-opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;width:100%;max-width:560px}
.zkg-opts button{padding:16px 12px;border-radius:16px;border:1px solid var(--k-line);background:rgba(var(--k-w,0 45 50)/.05);color:var(--zk-ink);font:700 17px var(--f);cursor:pointer;transition:transform .15s}
.zkg-opts button:hover{transform:translateY(-2px);border-color:var(--sjc,#7ef5da)}
.zkg-opts button.ok{background:color-mix(in srgb,#22c55e 25%,transparent);border-color:#22c55e}
.zkg-opts button.bad{background:color-mix(in srgb,#ef4444 22%,transparent);border-color:#ef4444}
.zkg-res{text-align:center;display:grid;gap:8px;justify-items:center;padding:10px 0}
.zkg-res .big{font:700 46px var(--fh);color:var(--zk-ink)}
.zkg-res .zk-hand{font-size:26px;color:var(--k-acc)}
@media (max-width:560px){.zkg-pick{grid-template-columns:1fr}.zkg-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (prefers-reduced-motion:reduce){.zkg-t .in{transition:none}}
html.zk-lite .zkp-in::after,html.zk-lite .zkp-bar i,html.zk-lite .zkp-flame span,html.zk-lite .zkp-med i::after{animation:none}
@media (prefers-reduced-motion:reduce){.zkp-in::after,.zkp-bar i,.zkp-flame span,.zkp-med i::after,.zk-fin,.zk-shake,.zk-pop,.zk-combo{animation:none!important;transition:none!important}}
`;
  function css() { if (document.getElementById('zkFxCss')) return; const s = document.createElement('style'); s.id = 'zkFxCss'; s.textContent = CSS; document.head.appendChild(s); }

  /* ---------- Profil ---------- */
  function avOf(s, u) { if (s.av && AV.includes(s.av)) return s.av; const n = String((u && (u.login || u.name)) || 'z'); let h = 0; for (const c of n) h = (h * 31 + c.charCodeAt(0)) >>> 0; return AV[h % AV.length]; }
  function profile(app) {
    const X = window.XP; if (!X || !X.s || !app) return; css();
    const s = X.s, lv = X.level(s.xp), sk = X.streak(), u = (window.ZKAuth && ZKAuth.user) || null;
    const name = (u && u.name) || L3('Zukko o‘quvchi', 'Ученик Zukko', 'Zukko learner');
    const p = Math.round(lv.p * 100), left = Math.max(0, lv.b - s.xp);
    const wd = { uz: ['Ya', 'Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh'], ru: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'], en: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'] }[lang()];
    const now = new Date(), week = [];
    for (let i = 6; i >= 0; i--) { const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i); week.push({ on: !!((s.days[day(d)] || {}).xp), w: wd[d.getDay()], today: i === 0 }); }
    const ach = X.ACH || [], got = ach.filter((a) => s.ach[a.id]).sort((a, b) => (s.ach[b.id] || 0) - (s.ach[a.id] || 0)), next = ach.filter((a) => !s.ach[a.id]);
    const nm = (a) => (a[lang()] || a.uz);
    const med = (a, i, on) => `<div class="zkp-med${on ? '' : ' off'}" style="--i:${i}" title="${esc(nm(a)[1])}"><i class="zkp-med3d" aria-hidden="true"><img class="zk-ach3d" src="assets/yutuqlar/${a.id}.webp" width="72" height="72" alt="" decoding="async"></i><b>${esc(nm(a)[0])}</b><small>${esc(nm(a)[1])}</small></div>`;
    const cls = u && u.cls ? `<span>🏫 ${esc(u.cls)} ${L3('sinf', 'класс', 'class')}</span>` : '';
    const av = avOf(s, u);
    const html = `<section class="zkp" aria-label="${L3('Mening profilim', 'Мой профиль', 'My profile')}"><div class="wrap">
      <div class="zkp-in" style="--p:${p}">
        <div style="position:relative"><button type="button" class="zkp-av zk-keep-emoji" id="zkpAv" aria-haspopup="true" aria-expanded="false" aria-label="${L3('Avatarni almashtirish', 'Сменить аватар', 'Change avatar')}"><span class="zkp-ring"></span><span class="zkp-emo" aria-hidden="true">${av}</span><span class="zkp-lv" aria-hidden="true">${lv.L}</span><span class="zkp-edit" aria-hidden="true">✎</span></button>
          <div class="zkp-pick zk-keep-emoji" id="zkpPick" hidden role="group" aria-label="${L3('Avatar tanlang', 'Выберите аватар', 'Choose an avatar')}"><p>${L3('Avataringni tanla', 'Выбери аватар', 'Pick your avatar')}</p>${AV.map((a) => `<button type="button" data-av="${a}" aria-pressed="${a === av}">${a}</button>`).join('')}</div></div>
        <div class="zkp-id">${X.badge ? `<span class="zkp-rkbig" title="${esc(X.rank(lv.L))}">${X.badge(lv.L, 96)}</span>` : ''}<small class="zk-hand">${L3('Mening profilim', 'Мой профиль', 'My profile')}</small><h1>${esc(name)}</h1>
          <div class="zkp-chips"><span class="zkp-rank">${X.badge ? X.badge(lv.L, 26) : '🏅'} ${L3(`Zukko ${lv.L}-daraja`, `Zukko · уровень ${lv.L}`, `Zukko level ${lv.L}`)} · ${esc(X.rank(lv.L))}</span>${cls}</div>
          <div class="zkp-xp"><div class="zkp-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}" aria-label="${L3('Keyingi darajagacha', 'До следующего уровня', 'To next level')}"><i style="width:${Math.max(3, p)}%"></i></div>
          <small>⚡ ${s.xp} XP · ${L3(`${lv.L + 1}-darajagacha ${left} XP qoldi`, `до уровня ${lv.L + 1}: ${left} XP`, `${left} XP to level ${lv.L + 1}`)}</small></div></div>
        <div class="zkp-streak zk-keep-emoji${sk ? '' : ' off'}"><div class="zkp-flame"><span aria-hidden="true">🔥</span><b>${sk}</b></div>
          <small>${sk ? L3('kun ketma-ket o‘qiyapsiz!', 'дней подряд — так держать!', 'days in a row — keep going!') : L3('Bugun o‘qib, seriyani boshlang', 'Начните серию сегодня', 'Start a streak today')}</small>
          <ol class="zkp-week" aria-label="${L3('Oxirgi 7 kun', 'Последние 7 дней', 'Last 7 days')}">${week.map((d) => `<li class="${d.on ? 'on' : ''}${d.today ? ' today' : ''}"><i aria-hidden="true"></i>${d.w}</li>`).join('')}</ol></div>
      </div>
      <div class="zkp-meds"><h3 aria-level="2">🎖 ${L3('Nishonlarim', 'Мои значки', 'My badges')} <small>${got.length}/${ach.length}</small></h3>
        <div class="zkp-row zk-keep-emoji" tabindex="0" role="group" aria-label="${L3('Nishonlarim', 'Мои значки', 'My badges')}">${got.map((a, i) => med(a, i, true)).join('')}${next.map((a, i) => med(a, i, false)).join('')}</div></div>
    </div></section>`;
    const ph = app.querySelector('.page-h.me');
    if (ph) ph.insertAdjacentHTML('beforebegin', html); else app.insertAdjacentHTML('afterbegin', html);
    const btn = app.querySelector('#zkpAv'), pick = app.querySelector('#zkpPick');
    const close = () => { pick.hidden = true; btn.setAttribute('aria-expanded', 'false'); };
    btn.onclick = () => { const o = pick.hidden; pick.hidden = !o; btn.setAttribute('aria-expanded', String(o)); if (o) { const c = pick.querySelector('[aria-pressed="true"]') || pick.querySelector('button'); c.focus(); } };
    pick.onkeydown = (e) => { if (e.key === 'Escape') { close(); btn.focus(); } };
    pick.querySelectorAll('button').forEach((b) => (b.onclick = () => {
      X.setAv(b.dataset.av); app.querySelector('.zkp-emo').textContent = b.dataset.av;
      pick.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); close(); btn.focus();
      burst(btn, 14);
    }));
    document.addEventListener('click', function off(e) { if (!pick.isConnected) { document.removeEventListener('click', off); return; } if (!pick.hidden && !pick.contains(e.target) && !btn.contains(e.target)) close(); });
  }

  /* ---------- Yulduzcha portlashi ---------- */
  function burst(el, n, wide) {
    if (!el || calm()) return; css();
    const r = el.getBoundingClientRect(), box = document.createElement('div'); box.className = 'zk-burst';
    box.style.left = r.left + r.width / 2 + 'px'; box.style.top = r.top + r.height / 2 + 'px';
    const cols = ['#ffd75e', '#7ef5da', '#ff9f1a', '#38bdf8', '#f472b6'];
    const R = wide ? 150 : 90;
    for (let i = 0; i < (n || 12); i++) {
      const a = (Math.PI * 2 * i) / (n || 12) + Math.random() * 0.5, d = R * (0.6 + Math.random() * 0.6), sp = document.createElement('span');
      if (i % 3 === 2) sp.className = 'dot';
      sp.style.cssText = `--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d}px;--r:${(Math.random() - 0.5) * 220}deg;--c:${cols[i % cols.length]};--s:${16 + Math.random() * 16}px;animation-delay:${Math.random() * 60}ms`;
      box.appendChild(sp);
    }
    document.body.appendChild(box); setTimeout(() => box.remove(), 1000);
  }

  /* ---------- So'z kartochkalari ---------- */
  function wireCards(host, key) {
    const cs = [...host.querySelectorAll('.zk-flip')]; if (!cs.length) return; css();
    const panel = cs[0].closest('.zk-wpanel'), cnt = panel && panel.querySelector('.zk-fcount'), all = panel && panel.querySelector('.zk-flipall');
    const seen = new Set(); let done = false;
    const upd = () => {
      if (cnt) { cnt.hidden = false; cnt.textContent = `${seen.size}/${cs.length} ${L3('ochildi', 'открыто', 'flipped')}`; }
      if (window.XP && XP.cards && key) XP.cards(key, seen.size);
      if (!done && seen.size === cs.length) { done = true; if (panel) panel.classList.add('all-done'); burst(cnt || panel, 18); }
    };
    const flip = (c, on) => {
      c.classList.toggle('on', on); const b = c.querySelector('.zk-flipbtn'); b.setAttribute('aria-pressed', String(on));
      c.querySelector('.zk-fb').setAttribute('aria-hidden', String(!on));
      if (on) seen.add(cs.indexOf(c));
    };
    cs.forEach((c) => (c.querySelector('.zk-flipbtn').onclick = () => { flip(c, !c.classList.contains('on')); upd(); }));
    if (all) { all.hidden = false; all.onclick = () => { const on = !cs.every((c) => c.classList.contains('on')); cs.forEach((c) => flip(c, on)); upd(); }; }
    upd();
  }

  /* ---------- Test javobi ---------- */
  function answer(el, ok) {
    if (!el) return; css();
    el.__zkCombo = ok ? (el.__zkCombo || 0) + 1 : 0;
    const b = el.querySelector(ok ? '.tr-opts button.ok' : '.tr-opts button.bad');
    if (calm()) return;
    if (ok) {
      if (b) { b.classList.add('zk-pop'); burst(b, el.__zkCombo >= 3 ? 18 : 12, true); }
      const fb = el.querySelector('.tr-fb'); const c = el.__zkCombo;
      if (fb && c >= 3) fb.insertAdjacentHTML('beforeend', `<span class="zk-combo">🔥 ${L3(`${c} ta ketma-ket!`, `${c} подряд!`, `${c} in a row!`)}</span>`);
      if (c > 0 && c % 5 === 0 && window.XP && XP.confetti) XP.confetti(90);
    } else {
      [b, el.querySelector('.tr-q')].forEach((x) => { if (x) { x.classList.remove('zk-shake'); void x.offsetWidth; x.classList.add('zk-shake'); } });
      try { if (navigator.vibrate && matchMedia('(pointer:coarse)').matches) navigator.vibrate(60); } catch (e) { }
    }
  }


  /* ---------- Fan rangi ---------- */
  function theme(color) {
    const r = document.documentElement, ok = /^#[0-9a-f]{6}$/i.test(color || '');
    r.classList.toggle('zk-sjtheme', ok);
    if (ok) r.style.setProperty('--sjc', color); else r.style.removeProperty('--sjc');
  }

  /* ---------- «Bugungi dars» kartasi ---------- */
  const ARR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  function today(o) {
    const u = window.ZKAuth && ZKAuth.user; if (!u || u.role !== 'student' || !o || !o.sj) return '';
    css();
    const X = window.XP, last = X && X.s && X.s.ls ? X.s.ls[o.sj.id] : null;
    const pre = '#s/' + o.sj.id + '/';
    const cont = last && last.h && last.h.startsWith(pre) ? last : null;
    const go = cont || o.next;
    const pct = o.all ? Math.round((100 * o.done) / o.all) : 0;
    const goH = go ? `<a class="zkt-c zkt-go" href="${esc(go.h)}"><small>${cont ? '▶ ' + L3('To‘xtagan joying', 'Ты остановился здесь', 'Pick up where you left off') : '✨ ' + L3('Bugungi dars', 'Урок на сегодня', 'Today’s lesson')}</small>${go.n ? `<span class="zkt-n" aria-hidden="true">${go.n}</span>` : ''}<b class="big">${esc(go.t)}</b><span class="mut">${esc(o.sj.name)} · ${esc(o.g)} · ${go.n ? L3(`${go.n}-mavzu`, `тема ${go.n}`, `topic ${go.n}`) : ''}</span><div class="zkt-bar" aria-hidden="true"><i style="width:${pct}%"></i></div><span class="mut">${L3(`${o.done}/${o.all} mavzu tugatilgan`, `Пройдено ${o.done} из ${o.all}`, `${o.done}/${o.all} topics done`)}</span><span class="zkt-play">${cont ? L3('Davom ettirish', 'Продолжить', 'Continue') : L3('Boshlash', 'Начать', 'Start')} ${ARR}</span></a>` : '';
    return `<section class="wrap zkt" aria-label="${L3('Bugungi dars', 'Урок на сегодня', 'Today')}"><div class="zkt-in">${goH}
      <a class="zkt-c zkt-hw" href="#exams" data-zkt="hw"><small>🏠 ${L3('Uy vazifasi va testlar', 'Домашка и тесты', 'Homework & tests')}</small><span class="zkt-skel"></span></a>
      <a class="zkt-c zkt-rk" href="#exams" data-zkt="rk"><small>🏆 ${L3('Haftalik reyting', 'Рейтинг недели', 'Weekly ranking')}</small><span class="zkt-skel"></span></a></div><div style="margin-top:14px">${window.ZKExam ? ZKExam.cupSlot() : ''}</div></section>`;
  }
  function fillToday() {
    const hw = document.querySelector('[data-zkt="hw"]'), rk = document.querySelector('[data-zkt="rk"]'); if (!hw || !rk) return;
    const d = window.ZKExam && ZKExam.today ? ZKExam.today() : null;
    const head = (el) => el.querySelector('small').outerHTML;
    if (!d || !d.ready) { hw.innerHTML = head(hw) + `<span class="mut">${L3('Yuklanmoqda…', 'Загрузка…', 'Loading…')}</span>`; rk.innerHTML = head(rk) + `<span class="mut">${L3('Yuklanmoqda…', 'Загрузка…', 'Loading…')}</span>`; return; }
    const n = d.todo.length, f = d.todo[0];
    const dl = (t) => { if (!t) return ''; const h = Math.round((t - Date.now()) / 36e5); return h < 24 ? L3(`${Math.max(1, h)} soat qoldi`, `осталось ${Math.max(1, h)} ч`, `${Math.max(1, h)} h left`) : L3(`${Math.round(h / 24)} kun qoldi`, `осталось ${Math.round(h / 24)} дн.`, `${Math.round(h / 24)} days left`); };
    hw.classList.toggle('has', n > 0);
    hw.innerHTML = head(hw) + (n ? `<span class="zkt-num">${n}<sup>${L3('ta', 'шт.', n > 1 ? 'tasks' : 'task')}</sup></span><b>${f.hw ? '🏠' : '📝'} ${esc(f.title)}</b><span class="mut">⏳ ${dl(f.end)}</span>` : `<span class="zkt-num">🎉</span><b>${L3('Hammasi bajarilgan!', 'Всё сделано!', 'All done!')}</b><span class="mut">${L3('Yangi vazifa kelsa, shu yerda chiqadi', 'Новые задания появятся здесь', 'New tasks will show up here')}</span>`);
    const r = d.rank;
    rk.classList.toggle('top3', !!(r && r.i && r.i <= 3));
    rk.innerHTML = head(rk) + (r && r.i ? `<span class="zkt-num">${['🥇', '🥈', '🥉'][r.i - 1] || ''}${r.i}<sup>${L3('-o‘rin', '-е место', r.i === 1 ? 'st' : r.i === 2 ? 'nd' : r.i === 3 ? 'rd' : 'th')}</sup></span><b>${r.c} ${L3('ball', 'баллов', 'points')}</b><span class="mut">${L3('Bu hafta, o‘z bosqichingda', 'на этой неделе, в своей ступени', 'this week, in your stage')}</span>`
      : `<span class="zkt-num">🚀</span><b>${L3('Reytingga chiq!', 'Попади в рейтинг!', 'Get on the board!')}</b><span class="mut">${L3('O‘qituvchi testini yechib ball to‘pla', 'Решай тесты учителя и набирай баллы', 'Solve your teacher’s tests to score')}</span>`);
  }
  let todayBound = false;
  function wireToday() { fillToday(); if (!todayBound) { todayBound = true; window.addEventListener('zk:exam', fillToday); } setTimeout(fillToday, 1500); }

  /* ---------- So'z o'yinlari ---------- */
  const shuf = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function games(host, key, words, ln, meta) {
    if (!host || !words || words.length < 3) return; css();
    const G = () => (window.XP && XP.s && XP.s.G && XP.s.G[key]) || {};
    const say = (w) => { try { if (!window.speechSynthesis) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(w); u.lang = ({ ru: 'ru-RU', en: 'en-GB', tr: 'tr-TR' })[ln] || 'en-GB'; u.rate = 0.9; speechSynthesis.speak(u); } catch (e) { } };
    const menu = () => {
      const g = G();
      host.innerHTML = `<h3>🎮 ${L3('So‘z o‘yinlari', 'Игры со словами', 'Word games')}</h3><div class="zkg-pick">
        <button type="button" class="zkg-card" data-g="m"><span class="gi zk-keep-emoji" aria-hidden="true">🧩</span><span><b>${L3('Juftini top', 'Найди пару', 'Find the pair')}</b><small>${L3('So‘z va tarjimasini juftlang', 'Соедини слово и перевод', 'Match each word with its translation')}</small>${g.m ? `<span class="best">✓ ${L3('Yutilgan', 'Пройдено', 'Won')}</span>` : ''}</span></button>
        <button type="button" class="zkg-card" data-g="s"><span class="gi zk-keep-emoji" aria-hidden="true">⚡</span><span><b>${L3('Tezkor so‘zlar', 'Быстрые слова', 'Speed words')}</b><small>${L3('60 soniyada iloji boricha ko‘p toping', 'Угадай как можно больше за 60 секунд', 'Get as many as you can in 60 seconds')}</small>${g.sp ? `<span class="best">🏆 ${L3('Rekord', 'Рекорд', 'Best')}: ${g.sp}</span>` : ''}</span></button></div>`;
      host.querySelector('[data-g="m"]').onclick = memory;
      host.querySelector('[data-g="s"]').onclick = speed;
    };
    const top = (inner) => `<div class="zkg-top">${inner}<button type="button" class="btn sec sm" data-back>← ${L3('O‘yinlar', 'Игры', 'Games')}</button></div>`;
    const bindBack = () => { const b = host.querySelector('[data-back]'); if (b) b.onclick = () => { stop(); menu(); }; };
    let timer = null; const stop = () => { if (timer) { clearInterval(timer); timer = null; } };
    function finish(kind, score, extra) {
      stop();
      const xp = window.XP && XP.game ? XP.game(key, kind, score) : 0, g = G();
      host.innerHTML = `<h3>🎮 ${kind === 'm' ? L3('Juftini top', 'Найди пару', 'Find the pair') : L3('Tezkor so‘zlar', 'Быстрые слова', 'Speed words')}</h3><div class="zkg-res" role="status"><span class="zk-hand">${L3('Barakalla!', 'Молодец!', 'Well done!')}</span><span class="big">${kind === 'm' ? '🧩 ' + extra : '⚡ ' + score}</span><span class="mut">${kind === 'm' ? L3('ta urinishda topding', 'ходов', 'moves') : L3(`to‘g‘ri javob · rekord ${g.sp || score}`, `верных · рекорд ${g.sp || score}`, `correct · best ${g.sp || score}`)}${xp ? ` · <b style="color:#ff8a1a">⚡ +${xp} XP</b>` : ''}</span><div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button type="button" class="btn pri" data-again>↻ ${L3('Yana o‘ynash', 'Ещё раз', 'Play again')}</button><button type="button" class="btn sec" data-back>← ${L3('O‘yinlar', 'Игры', 'Games')}</button></div></div>`;
      host.querySelector('[data-again]').onclick = kind === 'm' ? memory : speed; bindBack();
      burst(host.querySelector('.big'), 20, true); if (window.XP && XP.confetti) XP.confetti(110);
    }
    function memory() {
      stop();
      const pick = shuf(words).slice(0, Math.min(6, words.length));
      const tiles = shuf([].concat(...pick.map((w, i) => [{ i, k: 'w', txt: w.w, em: '' }, { i, k: 't', txt: w.tr, em: w.em }])));
      let open = [], found = 0, moves = 0, lock = false;
      host.innerHTML = `<h3>🧩 ${L3('Juftini top', 'Найди пару', 'Find the pair')}</h3>${top(`<span>${L3('Urinish', 'Ходы', 'Moves')}: <b data-mv>0</b></span><span>${L3('Topildi', 'Найдено', 'Found')}: <b data-fd>0</b>/${pick.length}</span>`)}
        <div class="zkg-grid zk-keep-emoji">${tiles.map((t, j) => `<button type="button" class="zkg-t" data-j="${j}" aria-label="${L3('Kartochka', 'Карточка', 'Card')} ${j + 1}"><span class="in"><span class="f" aria-hidden="true"></span><span class="b">${t.em ? `<span class="em" aria-hidden="true">${esc(t.em)}</span>` : ''}<span ${t.k === 'w' ? `lang="${esc(ln)}"` : ''}>${esc(t.txt)}</span></span></span></button>`).join('')}</div>`;
      bindBack();
      const btns = [...host.querySelectorAll('.zkg-t')];
      btns.forEach((b) => (b.onclick = () => {
        if (lock || b.classList.contains('up') || b.classList.contains('ok')) return;
        const t = tiles[+b.dataset.j]; b.classList.add('up'); b.setAttribute('aria-label', t.txt); open.push(b);
        if (t.k === 'w') say(t.txt);
        if (open.length < 2) return;
        moves++; host.querySelector('[data-mv]').textContent = moves;
        const [a, c] = open, ta = tiles[+a.dataset.j], tc = tiles[+c.dataset.j]; open = [];
        if (ta.i === tc.i && ta.k !== tc.k) {
          [a, c].forEach((x) => { x.classList.remove('up'); x.classList.add('ok'); x.disabled = true; }); found++; host.querySelector('[data-fd]').textContent = found; burst(c, 10);
          if (found === pick.length) setTimeout(() => finish('m', 1, moves), 650);
        } else {
          lock = true; [a, c].forEach((x) => x.classList.add('bad')); if (!calm()) [a, c].forEach((x) => { x.classList.remove('zk-shake'); void x.offsetWidth; x.classList.add('zk-shake'); });
          setTimeout(() => { [a, c].forEach((x) => { x.classList.remove('up', 'bad'); x.setAttribute('aria-label', L3('Kartochka', 'Карточка', 'Card')); }); lock = false; }, 850);
        }
      }));
    }
    function speed() {
      stop();
      const T = 60; let left = T, score = 0, combo = 0, cur = null, last = null, busy = false;
      host.innerHTML = `<h3>⚡ ${L3('Tezkor so‘zlar', 'Быстрые слова', 'Speed words')}</h3>${top(`<span>${L3('Ball', 'Очки', 'Score')}: <b data-sc>0</b></span>`)}<div class="zkg-sp zk-keep-emoji"><div class="zkg-clock" style="--p:100"><b data-tm>${T}</b></div><div class="zkg-word" data-w></div><div class="zkg-opts" data-o></div></div>`;
      bindBack();
      const wEl = host.querySelector('[data-w]'), oEl = host.querySelector('[data-o]'), clock = host.querySelector('.zkg-clock');
      const next = () => {
        let c; do { c = words[Math.floor(Math.random() * words.length)]; } while (words.length > 1 && c === last); last = cur = c;
        const opts = shuf([c].concat(shuf(words.filter((x) => x !== c && x.tr !== c.tr)).slice(0, 3)));
        wEl.innerHTML = `${c.em ? `<span class="em" aria-hidden="true">${esc(c.em)}</span>` : ''}<span lang="${esc(ln)}">${esc(c.w)}</span>`;
        oEl.innerHTML = opts.map((o) => `<button type="button" data-ok="${o === c ? 1 : 0}">${esc(o.tr)}</button>`).join('');
        oEl.querySelectorAll('button').forEach((b) => (b.onclick = () => {
          if (busy || !timer) return; busy = true;
          const ok = b.dataset.ok === '1';
          b.classList.add(ok ? 'ok' : 'bad');
          if (window.ZKMist && opts.length > 1) ZKMist.rec(Object.assign({ w: c.w, q: { uz: `${esc(c.em ? c.em + ' ' : '')}«${esc(c.w)}» so‘zining ma’nosi qaysi?`, ru: `${esc(c.em ? c.em + ' ' : '')}Что означает «${esc(c.w)}»?`, en: `${esc(c.em ? c.em + ' ' : '')}What does «${esc(c.w)}» mean?` }, o: opts.map((x) => esc(x.tr)), a: opts.indexOf(c) }, meta || {}), ok);
          if (ok) { score++; combo++; host.querySelector('[data-sc]').textContent = score; burst(b, combo >= 3 ? 14 : 8); }
          else { combo = 0; const r = oEl.querySelector('[data-ok="1"]'); if (r) r.classList.add('ok'); if (!calm()) { wEl.classList.remove('zk-shake'); void wEl.offsetWidth; wEl.classList.add('zk-shake'); } }
          setTimeout(() => { busy = false; if (timer) next(); }, ok ? 280 : 700);
        }));
      };
      next();
      timer = setInterval(() => {
        if (!host.isConnected) { stop(); return; }
        left--; host.querySelector('[data-tm]').textContent = left; clock.style.setProperty('--p', Math.round((100 * left) / T)); clock.classList.toggle('low', left <= 10);
        if (left <= 0) finish('s', score);
      }, 1000);
    }
    menu();
  }

  window.ZKFx = { profile, wireCards, answer, burst, theme, today, wireToday, games, calm, css };
})();
