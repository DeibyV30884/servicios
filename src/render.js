import { caseDirs, caseSlugs, media, legalDirs } from './shared.js';

// Convierte el contenido (src/content.*.js + src/shared.js) en HTML estático al construir.

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const WA_ICON =
  '<svg class="wa" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path fill="#25D366" d="M12 1.5a10.5 10.5 0 0 0-9 15.9L1.5 22.5l5.3-1.4A10.5 10.5 0 1 0 12 1.5z"/><path fill="#fff" d="M8.4 6.6c-.6 0-1.5.5-1.5 1.8 0 3.9 4.7 8.7 8.7 8.7 1.3 0 1.8-.9 1.8-1.5l-2.5-1.3-1.2 1c-1.4-.5-2.8-1.9-3.3-3.3l1-1.2-1.3-2.5z"/></svg>';

// Estructura que se arma pieza por pieza: escalera de módulos que sube en diagonal
function heroBlocks() {
  const cls = ['b-red', 'b-sand', 'b-line'];
  let out = '';
  let n = 0;
  for (let c = 0; c < 4; c++) {
    for (let r = 0; r <= c; r++) {
      const x = c * 84 + 2;
      const y = 420 - (r + 1) * 84 + 2;
      out += `<rect class="blk ${cls[(c + r) % 3]}" style="--n:${n++}" x="${x}" y="${y}" width="80" height="80"/>`;
    }
  }
  out += '<g transform="rotate(18 294 40)"><rect class="blk b-red" style="--n:11" x="262" y="8" width="64" height="64"/></g>';
  return out;
}

export function pageUrls(c, caseId) {
  const { origin, paths } = c.site;
  const L = c.lang;
  const other = L === 'es' ? 'en' : 'es';
  if (!caseId) {
    const root = L === 'es' ? '../../' : '../';
    return { self: origin + paths[L], alt: origin + paths[other], altLang: other, root, altHref: root + paths[other], back: '' };
  }
  if (caseId === 'privacy') {
    const r = L === 'es' ? '../../../' : '../../';
    const t = (lang) => `${paths[lang]}${legalDirs[lang]}/`;
    return { self: origin + t(L), alt: origin + t(other), altLang: other, root: r, altHref: r + t(other), back: '../' };
  }
  const root = L === 'es' ? '../../../../' : '../../../';
  const tail = (lang) => `${paths[lang]}${caseDirs[lang]}/${caseSlugs[caseId][lang]}/`;
  return { self: origin + tail(L), alt: origin + tail(other), altLang: other, root, altHref: root + tail(other), back: '../../' };
}

const caseHref = (c, id) => `${caseDirs[c.lang]}/${caseSlugs[id][c.lang]}/`;

const money = (n) => '₡' + Math.round(n).toLocaleString('en-US');
const hrs = (n) => (Math.round(n * 10) / 10).toLocaleString('en-US');
const CALC_DEF = { people: 5, hours: 9, cut: 50, rate: 2800, weeks: 48 };

const cookieNotice = (c, privHref) => `
<div class="cookie" id="cookie" role="region" aria-label="${esc(c.cookie.label)}" hidden>
  <p>${esc(c.cookie.text)} <a href="${privHref}">${esc(c.cookie.more)}</a></p>
  <button type="button" id="cookie-ok">${esc(c.cookie.ok)}</button>
</div>`;

export function renderPage(c) {
  const u = pageUrls(c);
  const wa = (key) => c.whatsapp.base + encodeURIComponent(c.whatsapp.messages[key] || c.whatsapp.messages.default);
  const btn = (key, label, cls = '') =>
    `<a class="btn ${cls}" href="${wa(key)}" target="_blank" rel="noopener" data-wa="${key}">${WA_ICON}<span>${esc(label)}</span></a>`;

  const heroTitle = c.hero.title
    .map(
      (w, i) =>
        `<span class="hw" style="--i:${i};--a:${[-14, 10, -8, 16, -12, 8][i % 6]}deg;--x:${[-60, 70, -50, 60, -40, 50][i % 6]}px">${esc(w)}</span>`
    )
    .join(' ');

  const problem = c.problem.items
    .map(
      (t, i) =>
        `<li class="sym" data-r="fall" style="--i:${i};--r:${['-2.5deg', '1.8deg', '-1.5deg', '2.5deg'][i]}"><span class="sym-n" aria-hidden="true">${i + 1}</span><p>${esc(t)}</p></li>`
    )
    .join('');

  const steps = c.how.steps
    .map(
      (s, i) => `<li class="step" data-r="side" style="--i:${i}">
        <span class="num" aria-hidden="true">${s.n}</span>
        <div><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></div>
      </li>`
    )
    .join('');

  const d = c.diagnostic;
  const modules = c.build.modules
    .map(
      (m, i) =>
        `<li class="mod" data-r="tile" style="--i:${i};--fx:${i % 2 ? 60 : -60}px;--fy:${i < 2 ? 30 : 60}px"><span class="mod-n" aria-hidden="true"></span><p>${esc(m)}</p></li>`
    )
    .join('');

  const sectors = c.sectors.items
    .map((s, i) => `<li data-r="side" style="--i:${i}"><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></li>`)
    .join('');

  const L = c.work.labels;
  const f = c.work.featured;
  const featured = `<article class="case" data-r="side">
      <p class="tag">${esc(f.tag)}</p>
      <img class="case-logo" src="${u.root}${esc(f.logo.file)}" alt="${esc(f.logo.alt)}" width="120" height="118" loading="lazy" decoding="async">
      <h3>${esc(f.name)}</h3>
      <p class="small">${esc(f.subtitle)}</p>
      <p class="stat"><b>${esc(f.stat.value)}</b> ${esc(f.stat.label)}</p>
      <dl>
        <dt>${L.problem}</dt><dd>${esc(f.problem)}</dd>
        <dt>${L.solution}</dt><dd>${esc(f.solution)}</dd>
        <dt>${L.result}</dt><dd>${esc(f.result)}</dd>
      </dl><a class="link" href="${caseHref(c, f.caseId)}">${esc(c.ui.more)}<span class="sr"> — ${esc(f.name)}</span></a></article>`;

  const more = c.work.more
    .map((p, i) => {
      const logo = p.logo ? `<img class="proj-logo" src="${u.root}${esc(p.logo.file)}" alt="${esc(p.logo.alt)}" width="64" height="64" loading="lazy" decoding="async">` : '';
      const stat = p.stat ? `<p class="stat"><b>${esc(p.stat.value)}</b> ${esc(p.stat.label)}</p>` : '';
      const link = p.caseId
        ? `<a class="link" href="${caseHref(c, p.caseId)}">${esc(c.ui.more)}<span class="sr"> — ${esc(p.name)}</span></a>`
        : `<a class="link" href="${esc(p.href)}" target="_blank" rel="noopener">${esc(c.ui.site)}<span class="sr"> — ${esc(p.name)}</span></a>`;
      return `<li class="proj" data-r="tile" style="--i:${i};--fx:${i % 2 ? 40 : -40}px;--fy:40px"><p class="tag">${esc(p.tag)}</p>${logo}<h3>${esc(p.name)}</h3><p>${esc(p.d)}</p>${stat}${link}</li>`;
    })
    .join('');

  const K = c.calc;
  const D = CALC_DEF;
  const wkSaved = D.people * D.hours * (D.cut / 100);
  const yrSaved = wkSaved * D.weeks;
  const yrTotal = D.people * D.hours * D.weeks;
  const calcMsg = (c.whatsapp.messages.calc || '')
    .replace('{people}', D.people).replace('{hours}', D.hours).replace('{year}', hrs(yrSaved)).replace('{value}', money(yrSaved * D.rate)).replace('{total}', money(yrTotal * D.rate));
  const cutOpts = K.cutOpts
    .map((o) => `<label class="opt"><input type="radio" name="cut" value="${o.v}"${o.v === D.cut ? ' checked' : ''}><span><b>${esc(o.t)}</b> ${esc(o.s)}</span></label>`)
    .join('');
  const cmpRows = c.compare.rows
    .map(
      (r, i) => `<li data-r="side" style="--i:${i}"><h3>${esc(r.t)}</h3><p class="cmp-big"><b>${esc(r.big)}</b> <span>${esc(r.sub)}</span></p>${r.extra ? `<p class="cmp-extra">${esc(r.extra)}</p>` : ''}<p>${esc(r.d)}</p><p class="cmp-links">${r.links
        .map((l) => `<a class="link" href="${esc(l.h)}" target="_blank" rel="noopener">${esc(l.l)}</a>`)
        .join('')}</p></li>`
    )
    .join('');

  const why = c.why.items
    .map((w, i) => `<li data-r="side" style="--i:${i}"><h3>${esc(w.t)}</h3><p>${esc(w.d)}</p></li>`)
    .join('');

  const plans = c.pricing.plans
    .map(
      (p, i) => `<li class="plan${p.featured ? ' plan-main' : ''}" data-r="side" style="--i:${i}">
      <h3>${esc(p.name)}</h3><p class="price">${esc(p.price)}</p><p>${esc(p.note)}</p></li>`
    )
    .join('');

  const faq = c.faq.items
    .map(
      (q) => `<details><summary><span>${esc(q.q)}</span><svg class="arr" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M3 10h12V4l8 8-8 8v-6H3z" fill="currentColor"/></svg></summary><p>${esc(q.a)}</p></details>`
    )
    .join('');

  const s = c.site;
  const footerLinks = [
    `<a href="mailto:${esc(s.email)}">${esc(s.email)}</a>`,
    `<a href="${esc(s.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`,
    `<a href="${esc(s.portfolio)}${c.lang === 'es' ? '/es/' : '/'}">deibyvargaschaves.com</a>`,
    `<a href="${legalDirs[c.lang]}/">${esc(c.cookie.more)}</a>`
  ]
    .map((l) => `<li>${l}</li>`)
    .join('');

  const Q = c.quiz;
  const quizData = {
    base: c.whatsapp.base,
    questions: Q.questions,
    results: Q.results,
    yes: Q.yes,
    no: Q.no,
    restart: Q.restart,
    cta: Q.cta,
    count: Q.count,
    answered: Q.answered,
    and: Q.and,
    icon: WA_ICON
  };

  return `
<div class="bar" aria-hidden="true"><i></i></div>

<header class="top">
  <a class="brand" href="#inicio" aria-label="${esc(c.ui.home)}"><span class="brand-sq" aria-hidden="true"></span>Deiby Vargas</a>
  <div class="top-tools">
    <a class="tool" href="${u.altHref}" hreflang="${u.altLang}" lang="${u.altLang}" aria-label="${esc(c.ui.langShort)} · ${esc(c.ui.langName)}">${esc(c.ui.langShort)}</a>
    <button class="tool" id="theme" type="button" aria-pressed="false" data-to-dark="${esc(c.ui.themeToDark)}" data-to-light="${esc(c.ui.themeToLight)}" aria-label="${esc(c.ui.themeToDark)}"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></svg></button>
  </div>
</header>

<main id="inicio">
  <section class="hero" aria-labelledby="h1">
    <div class="shapes" aria-hidden="true">
      <svg class="sh sh-blocks" style="--k:-.10" viewBox="0 0 400 420" focusable="false">${heroBlocks()}</svg>
      <i class="sh sh-tri" style="--k:-.22"></i>
      <i class="sh sh-bar" style="--k:-.16"></i>
    </div>
    <div class="wrap hero-in">
      <h1 id="h1">${heroTitle}</h1>
      <p class="sub">${esc(c.hero.sub)}</p>
      <div class="hero-cta">
        ${btn('hero', c.hero.cta)}
        <a class="link" href="#como">${esc(c.hero.link)}</a>
      </div>
      <p class="micro">${esc(c.hero.micro)}</p>
    </div>
  </section>

  <section class="band band-black" aria-label="${esc(c.hero.tagline)}">
    <div class="wrap"><p class="tagline" data-r="side">${esc(c.hero.tagline)}</p></div>
  </section>

  <section id="problema" class="sec" aria-labelledby="t-problema">
    <div class="wrap sw">
      <h2 id="t-problema" class="h2">${esc(c.problem.title)}</h2>
      <ul class="syms">${problem}</ul>
      <p class="closer" data-r="side">${esc(c.problem.closing)}</p>
    </div>
  </section>

  <section id="test" class="sec" aria-labelledby="t-test">
    <div class="wrap">
      <div class="quiz" id="quiz">
        <h2 id="t-test" class="h2">${esc(Q.title)}</h2>
        <p>${esc(Q.sub)}</p>
        <div class="quiz-body" aria-live="polite">
          <button class="btn btn-red" type="button" id="quiz-start">${esc(Q.start)}</button>
        </div>
        <noscript><p>${esc(Q.noscript)} <a href="${wa('default')}">WhatsApp</a>.</p></noscript>
        <script type="application/json" id="quiz-data">${JSON.stringify(quizData).replace(/</g, '\\u003c')}</script>
      </div>
    </div>
  </section>

  <section id="como" class="sec" aria-labelledby="t-como">
    <div class="wrap sw">
      <h2 id="t-como" class="h2">${esc(c.how.title)}</h2>
      <ol class="steps" data-sp>${steps}</ol>
    </div>
  </section>

  <section id="modulos" class="sec sec-black" aria-labelledby="t-build">
    <div class="wrap sw">
      <h2 id="t-build" class="h2 on-dark">${esc(c.build.title)}</h2>
      <ul class="mods">${modules}</ul>
      <div class="ai" data-r="side">
        <h3>${esc(c.build.ai.title)}</h3>
        <ul>${c.build.ai.items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      </div>
    </div>
  </section>

  <section id="sectores" class="sec" aria-labelledby="t-sec">
    <div class="wrap sw">
      <h2 id="t-sec" class="h2">${esc(c.sectors.title)}</h2>
      <p class="sec-sub">${esc(c.sectors.sub)}</p>
      <ul class="rows">${sectors}</ul>
    </div>
  </section>

  <section id="casos" class="sec sec-paper2" aria-labelledby="t-work">
    <div class="wrap sw">
      <h2 id="t-work" class="h2">${esc(c.work.title)}</h2>
      <div class="cases">${featured}</div>
      <h3 class="more-t">${esc(c.work.moreTitle)}</h3>
      <ul class="more">${more}</ul>
      <div class="midcta" data-r="side"><p>${esc(c.midCta.text)}</p>${btn('casos', c.midCta.cta, 'btn-red')}</div>
    </div>
  </section>

  <section id="porque" class="sec" aria-labelledby="t-why">
    <div class="wrap sw">
      <h2 id="t-why" class="h2">${esc(c.why.title)}</h2>
      <ul class="rows rows-red">${why}</ul>
    </div>
  </section>

  <section id="calculo" class="sec sec-paper2" aria-labelledby="t-calc">
    <div class="wrap sw">
      <h2 id="t-calc" class="h2">${esc(K.title)}</h2>
      <form id="calc" class="calc" novalidate data-base="${esc(c.whatsapp.base)}" data-msg="${esc(c.whatsapp.messages.calc)}" data-weeks="${D.weeks}">
        <p class="lead">${esc(K.lead)}</p>
        <div class="calc-grid">
          <label class="fld"><span>${esc(K.people)}</span><input name="people" type="number" inputmode="numeric" min="1" max="500" value="${D.people}"></label>
          <label class="fld"><span>${esc(K.hours)}</span><input name="hours" type="number" inputmode="decimal" min="0.5" max="40" step="0.5" value="${D.hours}"><small>${esc(K.hoursHint)}</small></label>
          <label class="fld"><span>${esc(K.rate)}</span><input name="rate" type="number" inputmode="decimal" min="100" max="50000" step="100" value="${D.rate}"><small>${esc(K.rateHint)}</small></label>
          <fieldset class="fld"><legend>${esc(K.cut)}</legend><div class="opts">${cutOpts}</div></fieldset>
        </div>
        <div class="calc-out" role="group" aria-live="polite">
          <p class="out-total"><b id="o-total">${money(yrTotal * D.rate)}</b> <span>${esc(K.total)}</span></p>
          <p class="out-main"><b id="o-value">${money(yrSaved * D.rate)}</b> <span>${esc(K.value)}</span></p>
          <p class="out-sub"><b id="o-year">${hrs(yrSaved)}</b> ${esc(K.hoursOut)} (<b id="o-week">${hrs(wkSaved)}</b> ${esc(K.weekOut)})</p>
        </div>
        <p class="small">${esc(K.note)}</p>
        <a id="calc-cta" class="btn btn-red" href="${c.whatsapp.base}${encodeURIComponent(calcMsg)}" target="_blank" rel="noopener" data-wa="calculo">${WA_ICON}<span>${esc(K.cta)}</span></a>
      </form>
    </div>
  </section>

  <section id="comparar" class="sec" aria-labelledby="t-cmp">
    <div class="wrap sw">
      <h2 id="t-cmp" class="h2">${esc(c.compare.title)}</h2>
      <div>
        <p class="lead">${esc(c.compare.lead)}</p>
        <p class="cmp-example">${esc(c.compare.example)}</p>
        <ul class="rows rows-red cmp">${cmpRows}</ul>
        <div class="midcta" data-r="side">${btn('comparar', c.compare.cta, 'btn-red')}</div>
      </div>
    </div>
  </section>

  <section id="diagnostico" class="diag" aria-labelledby="t-diag">
    <div class="wrap diag-in" data-r="reveal-diag">
      <div class="cut" aria-hidden="true"></div>
      <h2 id="t-diag" class="h2 on-red">${esc(d.title)}</h2>
      <p class="lead">${esc(d.lead)}</p>
      <p class="dur"><b>${esc(d.duration)}</b></p>
      <h3 class="inc-t">${esc(d.includesTitle)}</h3>
      <ul class="inc">${d.includes.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      <p class="bigprice">${esc(d.price)}</p>
      <p class="pnote">${esc(d.priceNote)}</p>
      <h3 class="inc-t">${esc(d.nextTitle)}</h3>
      <ol class="next">${d.next.map((t, i) => `<li><b>${i + 1}</b><span>${esc(t)}</span></li>`).join('')}</ol>
      ${btn('diagnostico', d.cta, 'btn-onred')}
    </div>
  </section>

  <section id="precios" class="sec sec-paper2" aria-labelledby="t-price">
    <div class="wrap sw">
      <h2 id="t-price" class="h2">${esc(c.pricing.title)}</h2>
      <ul class="plans">${plans}</ul>
      ${btn('precios', c.pricing.cta, 'btn-red')}
    </div>
  </section>

  <section id="faq" class="sec" aria-labelledby="t-faq">
    <div class="wrap sw">
      <h2 id="t-faq" class="h2">${esc(c.faq.title)}</h2>
      <div class="faq">${faq}</div>
      ${btn('faq', c.faq.cta, 'btn-red')}
    </div>
  </section>

  <section id="cierre" class="close" aria-labelledby="t-close">
    <div class="wrap">
      <h2 id="t-close" class="close-t" data-sp>${esc(c.closing.title)}</h2>
      ${btn('cierre', c.closing.cta, 'btn-onred')}
    </div>
  </section>
</main>

<footer class="foot">
  <div class="wrap">
    <p><b>${esc(s.name)}</b><br><a href="${esc(s.map)}" target="_blank" rel="noopener">${esc(s.place)}, Costa Rica</a></p>
    <ul>${footerLinks}</ul>
    <p class="small">© ${s.year} ${esc(s.name)}</p>
  </div>
</footer>
${cookieNotice(c, legalDirs[c.lang] + '/')}

<div class="sticky" id="sticky" aria-hidden="true">
  <a class="btn" href="${wa('barra')}" target="_blank" rel="noopener" data-wa="barra" tabindex="-1">${WA_ICON}<span>${esc(c.stickyCta)}</span></a>
</div>`;
}

export function renderPrivacy(c) {
  const u = pageUrls(c, 'privacy');
  const P = c.privacy;
  const secs = P.sections
    .map(
      (x) => `<section class="legal-sec"><h2>${esc(x.h)}</h2>${(x.p || []).map((t) => `<p>${esc(t)}</p>`).join('')}${x.list ? `<ul>${x.list.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}${x.after ? `<p>${esc(x.after)}</p>` : ''}${x.link ? `<p><a class="link" href="${esc(x.link.h)}" target="_blank" rel="noopener">${esc(x.link.l)}</a></p>` : ''}</section>`
    )
    .join('');
  return `
<header class="top">
  <a class="brand" href="${u.back}" aria-label="${esc(c.ui.home)}"><span class="brand-sq" aria-hidden="true"></span>Deiby Vargas</a>
  <div class="top-tools">
    <a class="tool" href="${u.altHref}" hreflang="${u.altLang}" lang="${u.altLang}" aria-label="${esc(c.ui.langShort)} · ${esc(c.ui.langName)}">${esc(c.ui.langShort)}</a>
    <button class="tool" id="theme" type="button" aria-pressed="false" data-to-dark="${esc(c.ui.themeToDark)}" data-to-light="${esc(c.ui.themeToLight)}" aria-label="${esc(c.ui.themeToDark)}"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></svg></button>
  </div>
</header>
<main id="inicio" class="legal">
  <div class="wrap">
    <a class="link back" href="${u.back}">${esc(P.back)}</a>
    <h1>${esc(P.title)}</h1>
    <p class="small">${esc(P.updated)}</p>
    ${secs}
  </div>
</main>
<footer class="foot">
  <div class="wrap">
    <p><b>${esc(c.site.name)}</b><br><a href="${esc(c.site.map)}" target="_blank" rel="noopener">${esc(c.site.place)}, Costa Rica</a></p>
    <ul><li><a href="mailto:${esc(c.site.email)}">${esc(c.site.email)}</a></li></ul>
    <p class="small">© ${c.site.year} ${esc(c.site.name)}</p>
  </div>
</footer>
${cookieNotice(c, '')}`;
}

function caseMeta(c, id) {
  if (c.work.featured.caseId === id) return c.work.featured;
  return c.work.more.find((m) => m.caseId === id);
}

export function renderCase(c, id) {
  const u = pageUrls(c, id);
  const K = c.cases[id];
  const M = caseMeta(c, id);
  const T = c.caseUi;
  const waUrl = (msg) => c.whatsapp.base + encodeURIComponent(msg);
  const btn = (label, cls = '') =>
    `<a class="btn ${cls}" href="${waUrl(K.msg)}" target="_blank" rel="noopener" data-wa="caso-${id}">${WA_ICON}<span>${esc(label)}</span></a>`;
  const hasVideo = Boolean(media[id]);
  const poster = hasVideo ? media.base + media[id].poster : '';
  const src = hasVideo ? media.base + media[id].video : '';
  const others = Object.keys(c.cases)
    .filter((k) => k !== id)
    .map((k, i) => {
      const m = caseMeta(c, k);
      return `<li class="proj" data-r="tile" style="--i:${i};--fx:${i % 2 ? 40 : -40}px;--fy:40px"><p class="tag">${esc(m.tag)}</p><h3>${esc(m.name)}</h3><p>${esc(c.cases[k].sub)}</p><a class="link" href="../${caseSlugs[k][c.lang]}/">${esc(c.ui.more)}<span class="sr"> — ${esc(m.name)}</span></a></li>`;
    })
    .join('');
  const rowsOf = (items) => items.map((t, i) => `<li data-r="side" style="--i:${i}"><h3>${esc(t)}</h3></li>`).join('');
  const why = c.why.items.map((w, i) => `<li data-r="side" style="--i:${i}"><h3>${esc(w.t)}</h3><p>${esc(w.d)}</p></li>`).join('');
  const story = [[T.challenge, K.challenge], [T.did, K.did], [T.result, K.result]]
    .map(([h, t], i) => `<li data-r="side" style="--i:${i}"><h3>${esc(h)}</h3><p>${esc(t)}</p></li>`)
    .join('');
  const logo = M.logo ? `<img class="case-logo" src="${u.root}${esc(M.logo.file)}" alt="${esc(M.logo.alt)}" width="120" height="118" decoding="async">` : '';

  return `
<div class="bar" aria-hidden="true"><i></i></div>
<header class="top">
  <a class="brand" href="${u.back}" aria-label="${esc(c.ui.home)}"><span class="brand-sq" aria-hidden="true"></span>Deiby Vargas</a>
  <div class="top-tools">
    <a class="tool" href="${u.altHref}" hreflang="${u.altLang}" lang="${u.altLang}" aria-label="${esc(c.ui.langShort)} · ${esc(c.ui.langName)}">${esc(c.ui.langShort)}</a>
    <button class="tool" id="theme" type="button" aria-pressed="false" data-to-dark="${esc(c.ui.themeToDark)}" data-to-light="${esc(c.ui.themeToLight)}" aria-label="${esc(c.ui.themeToDark)}"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></svg></button>
  </div>
</header>

<main id="inicio">
  <section class="hero case-hero" aria-labelledby="h1">
    <div class="shapes" aria-hidden="true">
      <svg class="sh sh-blocks" style="--k:-.10" viewBox="0 0 400 420" focusable="false">${heroBlocks()}</svg>
      <i class="sh sh-tri" style="--k:-.22"></i>
    </div>
    <div class="wrap hero-in">
      <a class="link back" href="${u.back}#casos">${esc(T.back)}</a>
      <p class="tag">${esc(M.tag)}</p>
      ${logo}
      <h1 id="h1">${esc(K.title)}</h1>
      <p class="sub">${esc(K.sub)}</p>
      ${M.stat ? `<p class="stat"><b>${esc(M.stat.value)}</b> ${esc(M.stat.label)}</p>` : ''}
      <div class="hero-cta">${btn(T.ctaButton)}${K.site ? `<a class="link" href="${esc(K.site)}" target="_blank" rel="noopener">${esc(T.visit)}</a>` : ''}</div>
    </div>
  </section>

  ${hasVideo ? `<section class="sec" aria-labelledby="t-video">
    <div class="wrap sw">
      <h2 id="t-video" class="h2">${esc(T.watch)}</h2>
      <figure class="vid">
        <button class="vid-play" type="button" data-src="${src}" data-poster="${poster}" aria-label="${esc(T.play)}: ${esc(M.name)}">
          <img src="${poster}" alt="" width="1280" height="720" loading="lazy" decoding="async"><span class="vid-icon" aria-hidden="true"></span>
        </button>
        <noscript><video controls preload="none" poster="${poster}" src="${src}"></video></noscript>
      </figure>
    </div>
  </section>` : ''}

  <section class="sec sec-paper2" aria-labelledby="t-story">
    <div class="wrap sw">
      <h2 id="t-story" class="h2">${esc(M.name)}</h2>
      <ul class="rows">${story}</ul>
    </div>
  </section>

  <section class="sec" aria-labelledby="t-gets">
    <div class="wrap sw">
      <h2 id="t-gets" class="h2">${esc(T.gets)}</h2>
      <ul class="rows rows-red">${rowsOf(K.gets)}</ul>
    </div>
  </section>

  <section class="sec sec-paper2" aria-labelledby="t-trust">
    <div class="wrap sw">
      <h2 id="t-trust" class="h2">${esc(T.trust)}</h2>
      <ul class="rows rows-red">${why}</ul>
    </div>
  </section>

  <section id="cierre" class="diag" aria-labelledby="t-cta">
    <div class="wrap diag-in" data-r="reveal-diag">
      <div class="cut" aria-hidden="true"></div>
      <h2 id="t-cta" class="h2 on-red">${esc(K.cta)}</h2>
      <p class="lead">${esc(T.ctaPrice)}</p>
      <h3 class="inc-t">${esc(T.next)}</h3>
      <ol class="next">${c.diagnostic.next.map((t, i) => `<li><b>${i + 1}</b><span>${esc(t)}</span></li>`).join('')}</ol>
      ${btn(T.ctaButton, 'btn-onred')}
    </div>
  </section>

  <section class="sec" aria-labelledby="t-others">
    <div class="wrap sw">
      <h2 id="t-others" class="h2">${esc(T.others)}</h2>
      <ul class="more">${others}</ul>
    </div>
  </section>
</main>

<footer class="foot">
  <div class="wrap">
    <p><b>${esc(c.site.name)}</b><br><a href="${esc(c.site.map)}" target="_blank" rel="noopener">${esc(c.site.place)}, Costa Rica</a></p>
    <ul><li><a href="mailto:${esc(c.site.email)}">${esc(c.site.email)}</a></li><li><a href="${esc(c.site.linkedin)}" target="_blank" rel="noopener">LinkedIn</a></li><li><a href="../../${legalDirs[c.lang]}/">${esc(c.cookie.more)}</a></li></ul>
    <p class="small">© ${c.site.year} ${esc(c.site.name)}</p>
  </div>
</footer>
${cookieNotice(c, '../../' + legalDirs[c.lang] + '/')}

<div class="sticky" id="sticky" aria-hidden="true">
  <a class="btn" href="${waUrl(K.msg)}" target="_blank" rel="noopener" data-wa="caso-${id}-barra" tabindex="-1">${WA_ICON}<span>${esc(c.stickyCta)}</span></a>
</div>`;
}

export function jsonLd(c) {
  const u = pageUrls(c, c.caseId);
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: c.lang === 'es' ? 'Deiby Vargas Chaves, sistemas internos a la medida' : 'Deiby Vargas Chaves, custom internal systems',
    description: c.seo.description,
    url: u.self,
    inLanguage: c.lang,
    telephone: '+' + c.whatsapp.number,
    email: c.site.email,
    areaServed: { '@type': 'Country', name: 'Costa Rica' },
    founder: { '@type': 'Person', name: c.site.name },
    priceRange: '$100+'
  });
}
