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

## Estructura de `dist/` (misma convención de tu portafolio)

| Idioma | Ruta |
|---|---|
| Español | `dist/es/servicios/index.html` → `https://deibyvargaschaves.com/es/servicios/` |
| Inglés | `dist/services/index.html` → `https://deibyvargaschaves.com/services/` |
| Casos (ES) | `/es/servicios/casos/coraje-esperanza/`, `citas-medicas/`, `entregas/` |
| Casos (EN) | `/services/cases/coraje-esperanza/`, `medical-appointments/`, `delivery-platform/` |

Además: `dist/assets/` (CSS, JS y fuentes con nombre único), `servicios-favicon.svg`, `servicios-og-es.png`, `servicios-og-en.png` y `logo-coraje-esperanza.webp`. Ningún archivo choca con los del portafolio (`favicon.svg`, `robots.txt`, `assets/` existentes). Puedes copiar el contenido de `dist/` encima del repositorio del portafolio. Rutas y URLs se cambian en `src/shared.js` (`site.paths`, `site.origin`).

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
| Slugs y videos de los casos | `src/shared.js` → `caseSlugs`, `media` (los videos se muestran desde `/assets/` del portafolio; no se enlaza a sus páginas) |
| Test "¿Necesitas un sistema?" | `quiz` en cada archivo de contenido |

Después de editar corre `npm run build`. Estilos en `src/style.css` (colores en `:root` y `[data-theme='dark']`), interacciones en `src/main.js`, HTML generado desde `src/render.js`.

## Tema, idioma y accesibilidad

- El tema sigue la preferencia del sistema y se puede cambiar con el botón de la cabecera (se recuerda en el navegador).
- Con `prefers-reduced-motion` todo aparece sin movimiento y la barra de progreso se oculta.
- El parallax se apaga solo si el equipo baja de 50 fps.
- Pendientes y supuestos: ver `PENDIENTES.md`.
