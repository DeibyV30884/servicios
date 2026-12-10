import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { shared, caseDirs, caseSlugs } from './src/shared.js';
import { es } from './src/content.es.js';
import { en } from './src/content.en.js';
import { renderPage, renderCase, jsonLd, pageUrls } from './src/render.js';

const pages = { es, en };
const build = (lang) => ({ ...shared, ...pages[lang], whatsapp: { ...shared.whatsapp, ...pages[lang].whatsapp } });

// Inyecta el contenido de cada idioma en su página, al construir y en desarrollo
const injectContent = {
  name: 'inject-content',
  transformIndexHtml: {
    order: 'pre',
    handler(html, ctx) {
      const lang = /\/services/.test(ctx.path || ctx.filename || '') ? 'en' : 'es';
      const where = ctx.path || ctx.filename || '';
      const m = where.match(/\/(?:casos|cases)\/([^/]+)/);
      const caseId = m && Object.keys(caseSlugs).find((k) => caseSlugs[k][lang] === m[1]);
      const c = { ...build(lang), caseId };
      const u = pageUrls(c, caseId);
      const vars = {
        lang,
        locale: lang === 'es' ? 'es_CR' : 'en_US',
        title: caseId ? `${c.cases[caseId].title} | Deiby Vargas` : c.seo.title,
        description: caseId ? c.cases[caseId].seo : c.seo.description,
        ogAlt: c.seo.ogAlt,
        self: u.self,
        urlEs: caseId ? pageUrls({ ...c, lang: 'es' }, caseId).self : c.site.origin + c.site.paths.es,
        urlEn: caseId ? pageUrls({ ...c, lang: 'en' }, caseId).self : c.site.origin + c.site.paths.en,
        origin: c.site.origin,
        root: u.root,
        jsonld: jsonLd({ ...c, seo: { ...c.seo, description: caseId ? c.cases[caseId].seo : c.seo.description } })
      };
      return html
        .replace('<!--APP-->', caseId ? renderCase(c, caseId) : renderPage(c))
        .replace(/\{\{(\w+)\}\}/g, (_, k) => (k === 'jsonld' ? vars[k] : String(vars[k] ?? '').replace(/"/g, '&quot;')));
    }
  }
};

const inputs = { es: resolve('es/servicios/index.html'), en: resolve('services/index.html') };
for (const lang of ['es', 'en']) {
  for (const id of Object.keys(caseSlugs)) {
    inputs[`${lang}-${id}`] = resolve(shared.site.paths[lang], caseDirs[lang], caseSlugs[id][lang], 'index.html');
  }
}

export default defineConfig({
  base: './', // rutas relativas: funciona en cualquier carpeta
  plugins: [injectContent],
  build: {
    target: 'es2020',
    cssTarget: 'chrome90',
    rollupOptions: { input: inputs }
  }
});
