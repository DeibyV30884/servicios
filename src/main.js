import './style.css';

const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const nativeScroll = CSS.supports('animation-timeline: scroll()');

/* ---- 1. Aparición al bajar (IntersectionObserver) ---- */
const targets = $$('[data-r]');
if (reduce || !('IntersectionObserver' in window)) {
  targets.forEach((el) => el.classList.add('in'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0.12 }
  );
  targets.forEach((el) => io.observe(el));
}

/* ---- 2. Respaldo del scroll ligado (si el navegador no soporta scroll-driven) ---- */
if (!reduce && !nativeScroll) {
  const spEls = $$('[data-sp]');
  let ticking = false;
  const update = () => {
    ticking = false;
    const max = root.scrollHeight - innerHeight;
    root.style.setProperty('--prog', max > 0 ? (scrollY / max).toFixed(4) : 0);
    root.style.setProperty('--sy', scrollY);
    spEls.forEach((el) => {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)));
      el.style.setProperty('--p', p.toFixed(4));
    });
  };
  addEventListener('scroll', () => !ticking && ((ticking = true), requestAnimationFrame(update)), { passive: true });
  addEventListener('resize', update);
  update();
}

/* ---- 3. Parallax: se apaga si el equipo va por debajo de 50 fps ---- */
if (!reduce) {
  let frames = 0;
  let start = 0;
  const probe = (t) => {
    if (!start) start = t;
    frames++;
    if (t - start < 1200) return requestAnimationFrame(probe);
    const fps = (frames * 1000) / (t - start);
    if (fps < 50) root.classList.add('no-parallax');
  };
  requestAnimationFrame(probe);
}

/* ---- 4. Barra fija: aparece tras el hero, se oculta en el cierre ---- */
const sticky = $('#sticky');
const hero = $('.hero');
const closing = $('#cierre');
const foot = $('.foot');
if (sticky && hero && closing && 'IntersectionObserver' in window) {
  let heroGone = false;
  let closeVisible = false;
  let footVisible = false;
  const sync = () => {
    const show = heroGone && !closeVisible && !footVisible;
    sticky.classList.toggle('show', show);
    sticky.setAttribute('aria-hidden', String(!show));
    $('a', sticky).tabIndex = show ? 0 : -1;
  };
  new IntersectionObserver(([e]) => ((heroGone = !e.isIntersecting && e.boundingClientRect.top < 0), sync())).observe(hero);
  new IntersectionObserver(([e]) => ((closeVisible = e.isIntersecting), sync()), { threshold: 0.15 }).observe(closing);
  if (foot) new IntersectionObserver(([e]) => ((footVisible = e.isIntersecting), sync())).observe(foot);
}

/* ---- 5. Test "¿Necesitas un sistema?" ---- */
const dataEl = $('#quiz-data');
const body = $('.quiz-body');
if (dataEl && body) {
  const D = JSON.parse(dataEl.textContent);
  const answers = [];
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };
  const join = (arr) => (arr.length > 1 ? arr.slice(0, -1).join(', ') + ` ${D.and} ` + arr[arr.length - 1] : arr[0]);

  const ask = (i) => {
    body.replaceChildren();
    const prog = el('div', 'q-prog');
    prog.setAttribute('aria-hidden', 'true');
    D.questions.forEach((_, k) => prog.append(el('i', k <= i ? 'on' : '')));
    const count = el('p', 'q-count', D.count.replace('{n}', i + 1).replace('{total}', D.questions.length));
    const q = el('p', 'q-text', D.questions[i].q);
    q.tabIndex = -1;
    const opts = el('div', 'q-opts');
    [
      [D.yes, true, 'btn btn-red'],
      [D.no, false, 'btn']
    ].forEach(([label, val, cls]) => {
      const b = el('button', cls, label);
      b.type = 'button';
      b.addEventListener('click', () => {
        answers[i] = val;
        i + 1 < D.questions.length ? ask(i + 1) : finish();
      });
      opts.append(b);
    });
    body.append(prog, count, q, opts);
    q.focus({ preventScroll: true });
  };

  const finish = () => {
    const yes = D.questions.filter((_, k) => answers[k]).map((x) => x.frag);
    const R = D.results;
    const tier = yes.length === 0 ? R.none : yes.length <= 2 ? R.some : R.many;
    const msg = yes.length === 0 ? R.none.msg : R.msgStart + join(yes) + R.msgEnd;
    body.replaceChildren();
    const t = el('p', 'res-t', tier.t);
    t.tabIndex = -1;
    body.append(t, el('p', 'q-count', D.answered.replace('{n}', yes.length).replace('{total}', D.questions.length)));
    if (yes.length) {
      const ul = el('ul', 'res-list');
      yes.forEach((y) => ul.append(el('li', '', y.charAt(0).toUpperCase() + y.slice(1) + '.')));
      body.append(ul);
    }
    body.append(el('p', '', tier.d));
    const a = document.createElement('a');
    a.className = 'btn';
    a.href = D.base + encodeURIComponent(msg);
    a.target = '_blank';
    a.rel = 'noopener';
    a.dataset.wa = 'test';
    a.innerHTML = D.icon + '<span></span>';
    a.lastChild.textContent = D.cta;
    const again = el('button', 'again', D.restart);
    again.type = 'button';
    again.addEventListener('click', () => ((answers.length = 0), ask(0)));
    body.append(a, again);
    t.focus({ preventScroll: true });
  };

  $('#quiz-start').addEventListener('click', () => ask(0));
}

/* ---- 6. Modo claro / oscuro (la preferencia se recuerda en el navegador) ---- */
const themeBtn = $('#theme');
if (themeBtn) {
  const apply = (t, save) => {
    root.dataset.theme = t;
    const dark = t === 'dark';
    themeBtn.setAttribute('aria-pressed', String(dark));
    themeBtn.setAttribute('aria-label', dark ? themeBtn.dataset.toLight : themeBtn.dataset.toDark);
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = dark ? '#000000' : '#141414';
    if (save) {
      try { localStorage.setItem('theme', t); } catch (e) { /* sin almacenamiento */ }
    }
  };
  apply(root.dataset.theme === 'dark' ? 'dark' : 'light', false);
  themeBtn.addEventListener('click', () => apply(root.dataset.theme === 'dark' ? 'light' : 'dark', true));
}

/* ---- 7. Video: se carga solo cuando la persona lo toca ---- */
$$('.vid-play').forEach((btn) => {
  btn.addEventListener('click', () => {
    const v = document.createElement('video');
    v.controls = true;
    v.autoplay = true;
    v.playsInline = true;
    v.preload = 'auto';
    v.poster = btn.dataset.poster;
    v.src = btn.dataset.src;
    v.setAttribute('aria-label', btn.getAttribute('aria-label'));
    btn.replaceWith(v);
    v.focus();
  });
});

/* ---- 8. Calculadora de tiempo (estimación; todo ocurre en el navegador) ---- */
const calc = $('#calc');
if (calc) {
  const num = (name, min, max, fallback) => {
    const v = parseFloat(calc.elements[name].value);
    return Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : fallback;
  };
  const fmtH = (n) => (Math.round(n * 10) / 10).toLocaleString('en-US');
  const fmtD = (n) => '₡' + Math.round(n).toLocaleString('en-US');
  const update = () => {
    const people = num('people', 1, 500, 5);
    const hours = num('hours', 0.5, 40, 9);
    const rate = num('rate', 100, 50000, 2800);
    const cut = parseFloat((calc.querySelector('input[name=cut]:checked') || {}).value) || 50;
    const week = people * hours * (cut / 100);
    const year = week * Number(calc.dataset.weeks);
    $('#o-week').textContent = fmtH(week);
    $('#o-year').textContent = fmtH(year);
    $('#o-value').textContent = fmtD(year * rate);
    $('#o-total').textContent = fmtD(people * hours * Number(calc.dataset.weeks) * rate);
    const msg = calc.dataset.msg
      .replace('{people}', people)
      .replace('{hours}', hours)
      .replace('{year}', fmtH(year))
      .replace('{value}', fmtD(year * rate))
      .replace('{total}', fmtD(people * hours * Number(calc.dataset.weeks) * rate));
    $('#calc-cta').href = calc.dataset.base + encodeURIComponent(msg);
  };
  calc.addEventListener('input', update);
  calc.addEventListener('submit', (e) => e.preventDefault());
}

/* ---- 9. Aviso de cookies: informativo (el sitio no usa cookies); se recuerda al aceptarlo ---- */
const cookie = $('#cookie');
if (cookie) {
  let seen = false;
  try { seen = localStorage.getItem('cookie-notice') === '1'; } catch (e) { /* sin almacenamiento */ }
  if (!seen) cookie.hidden = false;
  $('#cookie-ok').addEventListener('click', () => {
    cookie.hidden = true;
    try { localStorage.setItem('cookie-notice', '1'); } catch (e) { /* sin almacenamiento */ }
  });
}
