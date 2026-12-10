# Landing "Sistemas internos a la medida" — Deiby Vargas

Página estática bilingüe (español e inglés), pensada para celular, con modo claro y oscuro. Vite + HTML/CSS/JS, sin backend ni librerías de animación (CSS scroll-driven con IntersectionObserver de respaldo).

Estilo: constructivismo (diagonales, bloques, Anton) combinado con rejilla suiza (regla superior, título a la izquierda y contenido a la derecha en escritorio, tipografía Archivo). Paleta neutra: blanco frío, negro y carmesí profundo (`--accent` en `src/style.css`).

## Comandos

```bash
npm install
npm run dev          # http://localhost:5173/es/servicios/  y  /services/
npm run build        # genera dist/
npm run preview      # sirve dist/ en http://localhost:4173
node scripts/og.mjs  # regenera las imágenes Open Graph (requiere Chrome)
```

## Publicación

Vive dentro del repo del portafolio (mismo dominio), en rutas que no chocan con sus páginas `/es/proyectos/*.html`:

| Página | Español | Inglés |
|---|---|---|
| Landing | `/es/servicios/` | `/services/` |
| Coraje y Esperanza | `/es/servicios/casos/coraje-esperanza/` | `/services/cases/coraje-esperanza/` |
| Citas médicas | `/es/servicios/casos/citas-medicas/` | `/services/cases/medical-appointments/` |
| Entregas | `/es/servicios/casos/entregas/` | `/services/cases/delivery-platform/` |
| Libro de la Lengua | `/es/servicios/casos/libro-de-la-lengua/` | `/services/cases/libro-de-la-lengua/` |

Para publicar: `npm run build`, copiar el contenido de `dist/` a la raíz de `~/portfolio` (no pisa nada del portafolio), correr `node tools/build.mjs` allí (actualiza el sitemap) y hacer push a `main`. Los videos se muestran desde `https://deibyvargaschaves.com/assets/`.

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
