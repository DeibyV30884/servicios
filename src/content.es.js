// =====================================================================
// CONTENIDO EN ESPAÑOL. Precios y contacto: src/shared.js
// Todo lo que esté marcado con [[PENDIENTE: ...]] falta confirmar.
// =====================================================================
import { P } from './shared.js';

export const es = {
  lang: 'es',
  ui: {
    home: 'Deiby Vargas, inicio',
    langShort: 'EN',
    langName: 'English',
    themeToDark: 'Activar modo oscuro',
    themeToLight: 'Activar modo claro',
    more: 'Ver el caso',
    site: 'Ver el sitio'
  },

  seo: {
    title: 'Sistemas internos a la medida para empresas | Deiby Vargas, Costa Rica',
    description: `Sistemas internos a la medida para pymes de Costa Rica. Empieza con un diagnóstico de procesos de 2 semanas por ${P.diag} y agéndalo por WhatsApp.`,
    ogAlt: 'Tu empresa creció. Tus procesos no. Sistemas internos a la medida.'
  },

  whatsapp: {
    messages: {
      default: 'Hola Deiby, vi tu página y quiero agendar un diagnóstico para mi empresa.',
      hero: 'Hola Deiby, vi tu página (inicio) y quiero agendar un diagnóstico para mi empresa.',
      barra: 'Hola Deiby, vi tu página (barra inferior) y quiero agendar un diagnóstico para mi empresa.',
      diagnostico: `Hola Deiby, vi la sección del diagnóstico de ${P.diag} y quiero mi diagnóstico.`,
      precios: 'Hola Deiby, vi tus precios y quiero conversar sobre el diagnóstico.',
      faq: 'Hola Deiby, leí las preguntas frecuentes y tengo una consulta antes de agendar un diagnóstico.',
      casos: 'Hola Deiby, vi tus desarrollos y quiero algo parecido para mi empresa.',
      cierre: 'Hola Deiby, llegué al final de tu página y quiero empezar por entender mi operación con un diagnóstico.'
    }
  },

  hero: {
    title: ['TU', 'EMPRESA', 'CRECIÓ.', 'TUS', 'PROCESOS', 'NO.'],
    sub: 'Diseño sistemas internos a la medida: ordeno tus procesos, los agilizo y te ahorro las licencias que ya no necesitas.',
    cta: 'Agendar diagnóstico por WhatsApp',
    micro: `Diagnóstico de 2 semanas por ${P.diag}. Si avanzamos, se descuenta.`,
    link: 'Ver cómo trabajo',
    tagline: 'No vendo software: ordeno tu operación y la convierto en un sistema que es tuyo.'
  },

  problem: {
    title: '¿Te suena?',
    items: [
      'Pedidos o cobros que se pierden entre WhatsApp y papel.',
      'Inventario que nunca cuadra.',
      'Planillas por producción o turnos calculadas a mano.',
      'Reportes que tardan días y llegan tarde.'
    ],
    closing: 'No es falta de esfuerzo. Es falta de sistema.'
  },

  how: {
    title: 'Cómo trabajo',
    steps: [
      { n: '01', t: 'Diagnóstico', d: 'Mapeo tus procesos, detecto qué se puede agilizar y qué licencias puedes ahorrar, y te entrego una propuesta clara.' },
      { n: '02', t: 'Sistema por fases', d: 'Construyo primero el módulo que más dinero te ahorra.' },
      { n: '03', t: 'Evolución y soporte', d: 'El sistema crece con tu empresa, con una cuota mensual fija.' }
    ]
  },

  diagnostic: {
    title: 'El diagnóstico',
    lead: 'La puerta de entrada. Entiendo tu operación antes de proponerte nada.',
    duration: '2 semanas, con 3 o 4 reuniones',
    includesTitle: 'Qué incluye',
    includes: [
      'Reuniones con tu equipo',
      'Mapa de procesos actual',
      'Lista de problemas priorizada por impacto',
      'Herramientas y licencias que puedes ahorrar',
      'Propuesta con alcance, fases, tiempos y costo'
    ],
    price: P.diag,
    priceNote: 'Si avanzamos con el proyecto, el costo del diagnóstico se descuenta.',
    nextTitle: 'Así empieza',
    next: [
      'Me escribes por WhatsApp y me cuentas tu caso.',
      'Primera reunión virtual.',
      'Si hay cierre, arrancamos el diagnóstico de 2 semanas.'
    ],
    cta: 'Quiero mi diagnóstico'
  },

  midCta: { text: '¿Tu operación se parece a esta? Cuéntame tu caso.', cta: 'Hablar por WhatsApp' },

  build: {
    title: 'Qué construyo',
    modules: [
      'Inventario y bodegas',
      'Preventa, rutas y cobro en ruta',
      'Planillas por producción y destajo',
      'Control de materiales por obra',
      'Turnos, asistencia y rondas',
      'Tableros y reportes'
    ],
    ai: {
      title: 'Con IA incluida',
      items: [
        'Pregúntale al sistema en lenguaje normal: «¿cuánto vendimos esta semana por sucursal?»',
        'Lectura automática de facturas.',
        'Alertas de inventario.'
      ]
    }
  },

  sectors: {
    title: 'Para quién trabajo',
    sub: 'Empresas de 10 a 150 empleados.',
    items: [
      { t: 'Distribución y mayoristas', d: 'Preventa, rutas y cobro en un solo lugar.' },
      { t: 'Agroindustria', d: 'Planillas por producción sin calculadora.' },
      { t: 'Construcción', d: 'Cada material, asignado a su obra.' },
      { t: 'Seguridad privada', d: 'Turnos, asistencia y rondas sin papel.' },
      { t: 'Servicios con mucho personal', d: 'Horarios, tareas y reportes al día.' }
    ]
  },

  work: {
    title: 'Lo que ya construí',
    labels: { problem: 'Antes', solution: 'Lo que hicimos', result: 'Ahora' },
    featured: {
      tag: 'En desarrollo con cliente real',
      name: 'Sistema Coraje y Esperanza',
      subtitle: 'Centro diurno',
      logo: { file: 'logo-coraje-esperanza.webp', alt: 'Logo del Centro Diurno Asociación Coraje y Esperanza' },
      problem: 'Todo se trabajaba en Excel y a mano.',
      solution: 'Pasamos todo ese trabajo manual a un sistema moderno y completo, con acceso según el rol: adultos mayores, estudiantes de TCU y más.',
      result: 'Lo que antes se hacía a mano ahora se automatiza, y cada persona entra solo a lo suyo.',
      caseId: 'coraje',
      stat: { value: '18', label: 'módulos' }
    },
    moreTitle: 'Otros desarrollos',
    more: [
      {
        tag: 'En producción',
        name: 'Libro de la Lengua',
        d: 'Plataforma web de aprendizaje con cuentas de usuario, progreso diario, repaso programado, diccionario y asistente con IA, en español e inglés.',
        caseId: 'libro'
      },
      {
        tag: 'En producción',
        name: 'DS Virtual',
        d: 'Tienda en línea con más de 1,000 productos, más rápida y lista para cobrar con tarjeta.',
        logo: { file: 'logo-ds-virtual.webp', alt: 'Logo de DS Virtual' },
        href: 'https://ds-virtual.com'
      },
      {
        tag: 'En producción',
        name: 'Dr. Luis Picado',
        d: 'Sitio web profesional en producción, con soporte continuo.',
        logo: { file: 'logo-luis-picado.webp', alt: 'Logo de Dr. Luis Picado' },
        href: 'https://drluispicado.com'
      },
      {
        tag: 'Desarrollo',
        name: 'Sistema de citas médicas',
        d: 'Citas, expedientes y recetas en un solo lugar, con acceso para administración, secretaría, médico y paciente.',
        caseId: 'citas',
        stat: { value: '4', label: 'portales por rol' }
      },
      {
        tag: 'Desarrollo',
        name: 'Plataforma interna de entregas',
        d: 'Sabes dónde va cada pedido en tiempo real y confirmas que llegó a la persona correcta con un código.',
        caseId: 'entregas',
        stat: { value: '4', label: 'portales por rol' }
      }
    ]
  },

  caseUi: {
    back: '← Todos los desarrollos',
    watch: 'Míralo funcionando',
    play: 'Reproducir video',
    challenge: 'El reto',
    did: 'Lo que hicimos',
    result: 'El resultado',
    gets: 'Lo que obtienes con un sistema así',
    trust: 'Por qué puedes confiar',
    next: 'Así empieza',
    others: 'Otros desarrollos',
    ctaPrice: `Empieza con un diagnóstico de 2 semanas por ${P.diag}. Si avanzamos, se descuenta.`,
    ctaButton: 'Quiero algo así por WhatsApp',
    visit: 'Ver el sitio en vivo'
  },

  cases: {
    libro: {
      title: 'Una plataforma de aprendizaje completa, en producción y en dos idiomas',
      seo: 'Plataforma web de aprendizaje con cuentas de usuario, progreso, repaso programado, diccionario y asistente con IA, en español e inglés. Caso de Deiby Vargas.',
      sub: 'Libro de la Lengua es una plataforma web para aprender español: cuentas de usuario, progreso diario, repaso programado y un asistente con IA.',
      site: 'https://librodelalengua.deibyvargaschaves.com',
      challenge: 'Construir una plataforma completa para aprender un idioma, pensada primero para el celular.',
      did: 'Construí la plataforma de principio a fin: cuentas de usuario, mapa de misiones, repaso programado de frases y palabras, diccionario, seguimiento del progreso diario y un asistente con IA que responde dudas, en español e inglés.',
      result: 'Está en producción, en su propio dominio, y cada persona avanza a su ritmo con su progreso guardado.',
      gets: [
        'Cuentas de usuario y progreso guardado por persona.',
        'Repaso programado: el sistema recuerda a cada persona lo que le toca repasar.',
        'Un asistente con IA que responde dudas con el contexto de lo que la persona está haciendo.',
        'Todo en español e inglés, pensado primero para el celular.'
      ],
      cta: '¿Necesitas una plataforma con cuentas, seguimiento y repaso para tu equipo o tus clientes?',
      msg: 'Hola Deiby, vi la plataforma Libro de la Lengua y quiero algo parecido para mi empresa.'
    },
    coraje: {
      title: 'Un centro diurno que dejó el Excel y trabaja en un solo sistema',
      seo: 'Cómo un centro diurno pasó del Excel y el trabajo manual a un sistema moderno, con acceso para cada persona. Caso de Deiby Vargas, Costa Rica.',
      sub: 'La gestión de un centro diurno pasó de hojas de cálculo y trabajo manual a un sistema moderno, con acceso para cada tipo de persona.',
      challenge: 'Todo se trabajaba en Excel y a mano.',
      did: 'Pasamos todo ese trabajo manual a un sistema moderno y completo, con acceso según el rol: adultos mayores, estudiantes de TCU y más.',
      result: 'Lo que antes se hacía a mano ahora se automatiza, y cada persona entra solo a lo suyo.',
      gets: [
        'Menos trabajo manual: lo repetitivo lo hace el sistema.',
        'Cada persona entra solo a lo suyo, según su rol.',
        'Un solo sistema en lugar de archivos sueltos.',
        'Un sistema que crece por fases, contigo.'
      ],
      cta: '¿Tu operación también vive en Excel y a mano?',
      msg: 'Hola Deiby, vi el caso de Coraje y Esperanza y quiero algo parecido para mi empresa.'
    },
    citas: {
      title: 'Citas, expedientes y recetas en un solo lugar',
      seo: 'Sistema web de citas médicas con expedientes y recetas, con acceso para administración, secretaría, médico y paciente. Caso de Deiby Vargas.',
      sub: 'Una aplicación web que ordena el trabajo de un consultorio: cada persona ve solo lo que le toca.',
      challenge: 'Agilizar la gestión de citas, expedientes médicos y recetas.',
      did: 'Construí una aplicación web con cuatro portales según el rol: administración, secretaría, médico y paciente.',
      result: 'Citas, expedientes y recetas viven en un solo sistema, y cada persona entra con su propio acceso.',
      gets: [
        'Citas, expedientes y recetas en un solo lugar.',
        'Acceso para administración, secretaría, médico y paciente.',
        'Cada persona ve solo lo que necesita.',
        'Menos vueltas en el trabajo diario del consultorio.'
      ],
      cta: '¿Tu equipo pierde tiempo entre agendas, papeles y archivos?',
      msg: 'Hola Deiby, vi el sistema de citas médicas y quiero algo parecido para mi empresa.'
    },
    entregas: {
      title: 'Saber dónde va cada pedido y que llegó a la persona correcta',
      seo: 'Plataforma de entregas con seguimiento en vivo, mapa en tiempo real y confirmación con código. Caso de Deiby Vargas, Costa Rica.',
      sub: 'Una plataforma para una mensajería de restaurantes: seguimiento en vivo, mapa en tiempo real y confirmación con código.',
      challenge: 'Una mensajería de restaurantes necesitaba saber dónde estaba cada pedido y confirmar que se entregaba bien.',
      did: 'Construí la plataforma completa: pedidos con seguimiento en vivo, mapa en tiempo real y verificación de la entrega con un código.',
      result: 'Cada pedido se sigue en el mapa y la entrega se confirma con un código.',
      gets: [
        'Seguimiento de cada pedido en vivo.',
        'Un mapa en tiempo real.',
        'Entrega confirmada con un código.',
        'Acceso por rol para cada persona del equipo.'
      ],
      cta: '¿Quieres saber en todo momento dónde está tu operación?',
      msg: 'Hola Deiby, vi la plataforma de entregas y quiero algo parecido para mi empresa.'
    }
  },

  why: {
    title: 'Por qué yo',
    items: [
      { t: 'Entiendo operaciones', d: 'Las he dirigido, no solo programado.' },
      { t: 'Todo es tuyo', d: 'El código, la documentación y los respaldos son tuyos.' },
      { t: 'Todo en regla', d: 'Factura electrónica y contrato con alcance claro.' },
      { t: 'Garantía de 60 días', d: 'Corrección de errores por 60 días.' }
    ]
  },

  pricing: {
    title: 'Cómo se cobra',
    plans: [
      { name: 'Diagnóstico', price: P.diag, note: 'Pago único. 2 semanas.', featured: true },
      { name: 'Proyecto por fases', price: `Desde ${P.project}`, note: 'Pagos por hitos.', featured: false },
      { name: 'Plan de evolución mensual', price: `Desde ${P.plan}`, note: 'Cuota mensual fija.', featured: false }
    ],
    cta: 'Conversemos por WhatsApp'
  },

  faq: {
    title: 'Preguntas frecuentes',
    items: [
      { q: '¿Emites factura electrónica?', a: 'Sí. Trabajo con factura electrónica y un contrato con alcance claro.' },
      { q: '¿El código es mío?', a: 'Sí. El código, la documentación y los respaldos son tuyos. No quedas atado a mí.' },
      {
        q: '¿Cuánto tarda un sistema?',
        a: 'Depende de lo que necesites. El diagnóstico dura 2 semanas y termina con una propuesta que trae tiempos por fase. Construyo primero el módulo que más dinero te ahorra.'
      },
      {
        q: '¿Y si ya tengo un sistema o uso Excel?',
        a: 'Parto de lo que ya usas. En el diagnóstico mapeo cómo trabaja tu equipo hoy y definimos qué se queda, qué se mejora y qué licencias puedes dejar de pagar.'
      },
      {
        q: '¿Trabajas fuera del GAM?',
        a: 'Sí. La primera reunión es virtual, así que la distancia no es un problema. Si hay cierre, voy personalmente a tu local.'
      }
    ],
    cta: 'Preguntar por WhatsApp'
  },

  closing: { title: 'EMPECEMOS POR ENTENDER TU OPERACIÓN.', cta: 'Agendar diagnóstico por WhatsApp' },
  stickyCta: 'Agendar diagnóstico',

  quiz: {
    title: '¿Necesitas un sistema?',
    sub: 'Cinco preguntas, un minuto. Responde sí o no.',
    start: 'Empezar el test',
    yes: 'Sí',
    no: 'No',
    restart: 'Hacer el test otra vez',
    cta: 'Enviar mis respuestas por WhatsApp',
    count: 'Pregunta {n} de {total}',
    answered: 'Respondiste sí a {n} de {total}.',
    and: 'y',
    noscript: 'Activa JavaScript para hacer el test, o escríbeme directo:',
    questions: [
      { q: '¿Se te pierden pedidos o cobros entre WhatsApp y papel?', frag: 'se nos pierden pedidos y cobros' },
      { q: '¿Tu inventario nunca cuadra?', frag: 'el inventario no cuadra' },
      { q: '¿Calculas planillas o turnos a mano?', frag: 'calculamos planillas o turnos a mano' },
      { q: '¿Tus reportes tardan días y llegan tarde?', frag: 'los reportes llegan tarde' },
      { q: '¿Pagas varios programas o licencias que no se conectan entre sí?', frag: 'pagamos varios programas que no se conectan' }
    ],
    results: {
      none: {
        t: 'Por ahora tu operación aguanta.',
        d: 'Si quieres ordenarla antes de que crezca, conversemos.',
        msg: 'Hola Deiby, hice el test y por ahora no tengo síntomas claros, pero quiero conversar sobre ordenar mi operación.'
      },
      some: { t: 'Ya hay señales.', d: 'Un diagnóstico te dice cuál arreglar primero y cuánto cuesta.' },
      many: { t: 'Tu operación ya pide un sistema.', d: 'Un diagnóstico te dice por dónde empezar y cuánto cuesta.' },
      msgStart: 'Hola Deiby, hice el test: ',
      msgEnd: '. Quiero agendar un diagnóstico.'
    }
  }
};
