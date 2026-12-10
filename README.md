# Landing "Sistemas internos a la medida" — Deiby Vargas

Página estática bilingüe (español e inglés), pensada para celular, con modo claro y oscuro. Vite + HTML/CSS/JS, sin backend ni librerías de animación (CSS scroll-driven con IntersectionObserver de respaldo).

Estilo: constructivismo (diagonales, bloques, Anton) combinado con rejilla suiza (regla superior, título a la izquierda y contenido a la derecha en escritorio, tipografía Archivo). Paleta neutra: blanco frío, negro y carmesí profundo (`--accent` en `src/style.css`).

## Comandos

```bash
npm install
npm run dev          # http://localhost:5173/  y  /en/
npm run build        # genera dist/
npm run preview      # sirve dist/ en http://localhost:4173
npm run deploy       # construye y publica en la rama gh-pages
node scripts/og.mjs  # regenera las imágenes Open Graph (requiere Chrome)
```

## Publicación

Proyecto independiente del portafolio, en su propio subdominio: **https://servicios.deibyvargaschaves.com/** (repo propio en GitHub Pages: el código vive en `main` y el sitio construido en la rama `gh-pages`; para publicar corre `npm run deploy`). El subdominio se configura con `public/CNAME` y un registro DNS `CNAME servicios → deibyv30884.github.io`.

| Página | Español | Inglés |
|---|---|---|
| Landing | `/` | `/en/` |
| Coraje y Esperanza | `/casos/coraje-esperanza/` | `/en/cases/coraje-esperanza/` |
| Citas médicas | `/casos/citas-medicas/` | `/en/cases/medical-appointments/` |
| Entregas | `/casos/entregas/` | `/en/cases/delivery-platform/` |

Videos y logos están en `public/` (sin depender del portafolio). Para cambiar de dominio o subcarpeta: `src/shared.js` (`site.origin`, `site.paths`) y `public/CNAME`.

## Cómo editar

| Qué | Dónde |
|---|---|
| Precios ($297, desde $4,000, desde $100) | `src/shared.js` → `P` |
| Número de WhatsApp | `src/shared.js` → `whatsapp` (`number`, `base`, `display`) |
| Correo, LinkedIn, portafolio, año, URLs públicas | `src/shared.js` → `site` |
| Textos en español | `src/content.es.js` |
| Textos en inglés | `src/content.en.js` |
| Mensajes de WhatsApp por sección | `whatsapp.messages` en cada archivo de contenido |
| Tarjetas de casos y otros desarrollos | `work` en cada archivo de contenido |
| Páginas de caso (reto, solución, resultado, beneficios, mensaje de WhatsApp) | `cases` en cada archivo de contenido |
| Slugs y videos de los casos | `src/shared.js` → `caseSlugs`, `media` (archivos en `public/media/`) |
| Test "¿Necesitas un sistema?" | `quiz` en cada archivo de contenido |

Después de editar corre `npm run build`. Estilos en `src/style.css` (colores en `:root` y `[data-theme='dark']`), interacciones en `src/main.js`, HTML generado desde `src/render.js`.

## Tema, idioma y accesibilidad

- El tema sigue la preferencia del sistema y se puede cambiar con el botón de la cabecera (se recuerda en el navegador).
- Con `prefers-reduced-motion` todo aparece sin movimiento y la barra de progreso se oculta.
- El parallax se apaga solo si el equipo baja de 50 fps.
- Pendientes y supuestos: ver `PENDIENTES.md`.
