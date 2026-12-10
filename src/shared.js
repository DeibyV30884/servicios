// Datos que no cambian entre idiomas: precios, contacto, URLs.
export const P = { diag: '$297', project: '$4,000', plan: '$100' };

export const shared = {
  site: {
    name: 'Deiby Vargas Chaves',
    email: 'deibyvargaschaves@gmail.com',
    linkedin: 'https://www.linkedin.com/in/deiby-vargas-chaves-239839258/',
    portfolio: 'https://deibyvargaschaves.com',
    year: 2026,
    // Proyecto independiente en su propio subdominio: español en la raíz, inglés bajo /en/
    origin: 'https://deibyvargaschaves.com/',
    place: 'Zaragoza, Palmares, Alajuela',
    map: 'https://www.google.com/maps?q=10.042409,-84.42225',
    paths: { es: 'es/servicios/', en: 'services/' }
  },
  whatsapp: { number: '50672267110', display: '+506 7226 7110', base: 'https://wa.me/50672267110?text=' }
};

// Páginas de caso (una por proyecto). Cada idioma tiene su carpeta y su propio slug.
export const caseDirs = { es: 'casos', en: 'cases' };
export const caseSlugs = {
  coraje: { es: 'coraje-esperanza', en: 'coraje-esperanza' },
  citas: { es: 'citas-medicas', en: 'medical-appointments' },
  entregas: { es: 'entregas', en: 'delivery-platform' },
  libro: { es: 'libro-de-la-lengua', en: 'libro-de-la-lengua' }
};
// Videos y pósters propios del proyecto (public/media/).
export const media = {
  base: 'https://deibyvargaschaves.com/assets/',
  coraje: { video: 'coraje-esperanza-demo.mp4', poster: 'coraje-esperanza-poster.jpg' },
  citas: { video: 'citas-demo.mp4', poster: 'citas-poster.jpg' },
  entregas: { video: 'entregas-demo.mp4', poster: 'entregas-poster.jpg' }
};


// Página de privacidad y cookies
export const legalDirs = { es: 'privacidad', en: 'privacy' };
