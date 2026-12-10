// =====================================================================
// ENGLISH CONTENT. Prices and contact details live in src/shared.js
// =====================================================================
import { P } from './shared.js';

export const en = {
  lang: 'en',
  ui: {
    home: 'Deiby Vargas, home',
    langShort: 'ES',
    langName: 'Español',
    themeToDark: 'Turn on dark mode',
    themeToLight: 'Turn on light mode',
    more: 'See the case',
    site: 'Visit the site'
  },

  seo: {
    title: 'Custom internal systems for businesses | Deiby Vargas, Costa Rica',
    description: `Custom internal systems for Costa Rican mid-size companies. Start with a 2-week process diagnostic for ${P.diag} and book it on WhatsApp.`,
    ogAlt: 'Your company grew. Your processes did not. Custom internal systems.'
  },

  whatsapp: {
    messages: {
      default: 'Hi Deiby, I saw your page and I want to book a diagnostic for my company.',
      hero: 'Hi Deiby, I saw your page (top) and I want to book a diagnostic for my company.',
      barra: 'Hi Deiby, I saw your page (bottom bar) and I want to book a diagnostic for my company.',
      diagnostico: `Hi Deiby, I saw the ${P.diag} diagnostic section and I want my diagnostic.`,
      precios: 'Hi Deiby, I saw your pricing and I want to talk about the diagnostic.',
      faq: 'Hi Deiby, I read the FAQ and I have a question before booking a diagnostic.',
      casos: 'Hi Deiby, I saw your work and I want something similar for my company.',
      calc: "Hi Deiby, I used your calculator: we are {people} people with {hours} h per week of manual work. Today we pay ≈ {total} a year for it and could recover ≈ {value} ({year} hours). I want a diagnostic to measure it with real data.",
      comparar: "Hi Deiby, I saw the cost comparison on your page and I want a quote for my case.",
      cierre: 'Hi Deiby, I reached the end of your page and I want to start by understanding my operation with a diagnostic.'
    }
  },

  hero: {
    title: ['YOUR', 'COMPANY', 'GREW.', 'YOUR', 'PROCESSES', 'DIDN’T.'],
    sub: 'I design custom internal systems: I organize your processes, speed them up and cut the licenses you no longer need.',
    cta: 'Book a diagnostic on WhatsApp',
    micro: `2-week diagnostic for ${P.diag}. If we move forward, it is deducted.`,
    link: 'See how I work',
    tagline: 'I don’t sell software: I organize your operation and turn it into a system you own.'
  },

  problem: {
    title: 'Sound familiar?',
    items: [
      'Orders or payments lost between WhatsApp and paper.',
      'Inventory that never adds up.',
      'Production payroll or shifts calculated by hand.',
      'Reports that take days and arrive late.'
    ],
    closing: 'It is not a lack of effort. It is a lack of system.'
  },

  how: {
    title: 'How I work',
    steps: [
      { n: '01', t: 'Diagnostic', d: 'I map your processes, find what can be sped up and which licenses you can cut, and hand you a clear proposal.' },
      { n: '02', t: 'System in phases', d: 'I build first the module that saves you the most money.' },
      { n: '03', t: 'Growth and support', d: 'The system grows with your company, for a fixed monthly fee.' }
    ]
  },

  diagnostic: {
    title: 'The diagnostic',
    lead: 'The way in. I understand your operation before I propose anything.',
    duration: '2 weeks, with 3 or 4 meetings',
    includesTitle: 'What is included',
    includes: [
      'Meetings with your team',
      'Map of your current processes',
      'Problem list ranked by impact',
      'Tools and licenses you can cut',
      'Proposal with scope, phases, timeline and cost'
    ],
    price: P.diag,
    priceNote: 'If we move forward with the project, the diagnostic cost is deducted.',
    nextTitle: 'How it starts',
    next: [
      'You message me on WhatsApp and tell me your case.',
      'First meeting, online.',
      'If we close, we start the 2-week diagnostic.'
    ],
    cta: 'I want my diagnostic'
  },

  midCta: { text: 'Does your operation look like this? Tell me your case.', cta: 'Talk on WhatsApp' },

  build: {
    title: 'What I build',
    modules: [
      'Inventory and warehouses',
      'Pre-sales, routes and on-route collection',
      'Production and piecework payroll',
      'Materials control by job site',
      'Shifts, attendance and security rounds',
      'Dashboards and reports'
    ],
    ai: {
      title: 'AI included',
      items: [
        'Ask the system in plain language: “how much did we sell this week by branch?”',
        'Automatic invoice reading.',
        'Inventory alerts.'
      ]
    }
  },

  sectors: {
    title: 'Who I work for',
    sub: 'Companies with 10 to 150 employees.',
    items: [
      { t: 'Distribution and wholesale', d: 'Pre-sales, routes and collection in one place.' },
      { t: 'Agribusiness', d: 'Production payroll without a calculator.' },
      { t: 'Construction', d: 'Every material assigned to its job site.' },
      { t: 'Private security', d: 'Shifts, attendance and rounds without paper.' },
      { t: 'Labor-heavy services', d: 'Schedules, tasks and reports up to date.' }
    ]
  },

  work: {
    title: 'What I have built',
    labels: { problem: 'Before', solution: 'What we did', result: 'Now' },
    featured: {
      tag: 'In development with a real client',
      name: 'Coraje y Esperanza System',
      subtitle: 'Day center',
      logo: { file: 'logo-coraje-esperanza.webp', alt: 'Logo of Centro Diurno Asociación Coraje y Esperanza' },
      problem: 'Everything was done in Excel and by hand.',
      solution: 'We moved all that manual work into a modern, complete system, with access by role: older adults, TCU students (community service) and more.',
      result: 'What used to be done by hand is now automated, and each person only sees what is theirs.',
      caseId: 'coraje',
      stat: { value: '18', label: 'modules' }
    },
    moreTitle: 'More work',
    more: [
      {
        tag: 'In production',
        name: 'Libro de la Lengua',
        d: 'Learning web platform with user accounts, daily progress, scheduled review, a dictionary and an AI assistant, in Spanish and English.',
        caseId: 'libro'
      },
      {
        tag: 'In production',
        name: 'DS Virtual',
        d: 'Online store with over 1,000 products, faster and ready to take card payments.',
        logo: { file: 'logo-ds-virtual.webp', alt: 'DS Virtual logo' },
        href: 'https://ds-virtual.com'
      },
      {
        tag: 'In production',
        name: 'Dr. Luis Picado',
        d: 'Professional website in production, with ongoing support.',
        logo: { file: 'logo-luis-picado.webp', alt: 'Dr. Luis Picado logo' },
        href: 'https://drluispicado.com'
      },
      {
        tag: 'Development',
        name: 'Medical appointments system',
        d: 'Appointments, records and prescriptions in one place, with access for admin, front desk, doctor and patient.',
        caseId: 'citas',
        stat: { value: '4', label: 'role-based portals' }
      },
      {
        tag: 'Development',
        name: 'Internal delivery platform',
        d: 'See where every order is in real time and confirm it reached the right person with a code.',
        caseId: 'entregas',
        stat: { value: '4', label: 'role-based portals' }
      }
    ]
  },

  caseUi: {
    back: '← All work',
    watch: 'See it working',
    play: 'Play video',
    challenge: 'The challenge',
    did: 'What we did',
    result: 'The result',
    gets: 'What you get with a system like this',
    trust: 'Why you can trust me',
    next: 'How it starts',
    others: 'More work',
    ctaPrice: `Start with a 2-week diagnostic for ${P.diag}. If we move forward, it is deducted.`,
    ctaButton: 'I want something like this on WhatsApp',
    visit: 'See the live site'
  },

  cases: {
    libro: {
      title: 'A complete learning platform, live and in two languages',
      seo: 'Learning web platform with user accounts, progress, scheduled review, a dictionary and an AI assistant, in Spanish and English. Case by Deiby Vargas.',
      sub: 'Libro de la Lengua is a web platform for learning Spanish: user accounts, daily progress, scheduled review and an AI assistant.',
      site: 'https://librodelalengua.deibyvargaschaves.com',
      challenge: 'Build a complete platform for learning a language, designed mobile-first.',
      did: 'I built the platform end to end: user accounts, a mission map, scheduled review of phrases and words, a dictionary, daily progress tracking and an AI assistant that answers questions, in Spanish and English.',
      result: 'It is live on its own domain, and each person moves at their own pace with their progress saved.',
      gets: [
        'User accounts and progress saved per person.',
        'Scheduled review: the system reminds each person what to review.',
        'An AI assistant that answers questions using the context of what the person is doing.',
        'Everything in Spanish and English, designed mobile-first.'
      ],
      cta: 'Do you need a platform with accounts, tracking and review for your team or your customers?',
      msg: 'Hi Deiby, I saw the Libro de la Lengua platform and I want something similar for my company.'
    },
    coraje: {
      title: 'A day center that left Excel behind and now works in one system',
      seo: 'How a day center went from Excel and manual work to a modern system with access for every person. Case by Deiby Vargas, Costa Rica.',
      sub: 'A day center’s management moved from spreadsheets and manual work to a modern system, with access for every kind of person.',
      challenge: 'Everything was done in Excel and by hand.',
      did: 'We moved all that manual work into a modern, complete system, with access by role: older adults, TCU students (community service) and more.',
      result: 'What used to be done by hand is now automated, and each person only sees what is theirs.',
      gets: [
        'Less manual work: the system handles the repetitive tasks.',
        'Each person only sees what is theirs, based on their role.',
        'One system instead of scattered files.',
        'A system that grows in phases, with you.'
      ],
      cta: 'Does your operation also live in Excel and by hand?',
      msg: 'Hi Deiby, I saw the Coraje y Esperanza case and I want something similar for my company.'
    },
    citas: {
      title: 'Appointments, records and prescriptions in one place',
      seo: 'Medical appointments web system with records and prescriptions, with access for admin, front desk, doctor and patient. Case by Deiby Vargas.',
      sub: 'A web application that organizes a clinic’s work: each person sees only what concerns them.',
      challenge: 'Speed up the management of appointments, medical records and prescriptions.',
      did: 'I built a web application with four portals by role: admin, front desk, doctor and patient.',
      result: 'Appointments, records and prescriptions live in one system, and each person logs in with their own access.',
      gets: [
        'Appointments, records and prescriptions in one place.',
        'Access for admin, front desk, doctor and patient.',
        'Each person sees only what they need.',
        'Less back and forth in the clinic’s daily work.'
      ],
      cta: 'Is your team losing time between calendars, paper and files?',
      msg: 'Hi Deiby, I saw the medical appointments system and I want something similar for my company.'
    },
    entregas: {
      title: 'Know where every order is and that it reached the right person',
      seo: 'Delivery platform with live tracking, a real-time map and code confirmation. Case by Deiby Vargas, Costa Rica.',
      sub: 'A platform for a restaurant courier service: live tracking, a real-time map and confirmation with a code.',
      challenge: 'A restaurant courier service needed to know where every order was and confirm it was delivered properly.',
      did: 'I built the complete platform: orders with live tracking, a real-time map and delivery verification with a code.',
      result: 'Every order is followed on the map and delivery is confirmed with a code.',
      gets: [
        'Live tracking of every order.',
        'A real-time map.',
        'Delivery confirmed with a code.',
        'Role-based access for each person on the team.'
      ],
      cta: 'Do you want to know where your operation stands at all times?',
      msg: 'Hi Deiby, I saw the delivery platform and I want something similar for my company.'
    }
  },

  why: {
    title: 'Why me',
    items: [
      { t: 'I understand operations', d: 'I have run them, not just coded for them.' },
      { t: 'It is all yours', d: 'The code, the documentation and the backups are yours.' },
      { t: 'Everything in order', d: 'Electronic invoicing and a contract with a clear scope.' },
      { t: '60-day warranty', d: 'Bug fixes for 60 days.' }
    ]
  },

  privacy: {
    "title": "Privacy and cookie policy",
    "seo": "What data this page collects, what it stores in your browser and how to exercise your rights. No tracking or advertising cookies.",
    "updated": "Updated December 10, 2026",
    "back": "← Back to home",
    "sections": [
      {
        "h": "Who is responsible",
        "p": [
          "Deiby Vargas Chaves, Zaragoza, Palmares, Alajuela, Costa Rica. Privacy contact: deibyvargaschaves@gmail.com."
        ]
      },
      {
        "h": "Cookies",
        "p": [
          "This page does not use cookies, neither its own nor third-party. It also uses no analytics, advertising or tracking tools."
        ]
      },
      {
        "h": "What is stored in your browser",
        "p": [
          "To remember your preferences, your browser's local storage is used (it is not a cookie and never leaves your device):"
        ],
        "list": [
          "theme: whether you prefer light or dark mode.",
          "cookie-notice: that you already saw this page's notice."
        ],
        "after": "You can delete it at any time by clearing the site's data in your browser."
      },
      {
        "h": "Personal data I receive",
        "p": [
          "This page has no forms, accounts or sign-up. I only receive data if you write to me:"
        ],
        "list": [
          "By WhatsApp or email: your name, your number or email and whatever you tell me, to reply and, if you ask, prepare a diagnostic or a quote.",
          "The calculator and the quiz run in your browser: the numbers you type are not sent or stored. They only travel in the message if you press the WhatsApp button."
        ],
        "after": "I do not sell or share your data. I keep it for as long as the conversation or the business relationship lasts and for as long as the law requires."
      },
      {
        "h": "Third-party services",
        "list": [
          "Hosting: the page is served from GitHub Pages, which may log technical data about the visit, such as the IP address.",
          "WhatsApp (Meta), LinkedIn and Google Maps: they only open if you press their links, and each has its own privacy policy.",
          "Case videos load only when you press play."
        ]
      },
      {
        "h": "Your rights",
        "p": [
          "Under Costa Rica's Law 8968 on the Protection of Individuals regarding the Processing of their Personal Data, you can ask for access, correction or deletion of your data by writing to deibyvargaschaves@gmail.com. If you believe your rights were not respected, you can go to the Data Protection Agency (PRODHAB)."
        ],
        "link": {
          "l": "PRODHAB website",
          "h": "https://www.prodhab.go.cr"
        }
      },
      {
        "h": "Changes",
        "p": [
          "If this page starts using cookies or measurement tools, this policy will be updated and your consent will be requested before they are turned on."
        ]
      }
    ]
  },
  cookie: {
    "text": "This page uses no tracking or advertising cookies. It only stores your light or dark mode preference in your browser.",
    "ok": "Got it",
    "more": "Privacy policy",
    "label": "Cookie notice"
  },
  calc: {
    "title": "How much extra do you pay each year for manual work?",
    "lead": "Enter your numbers to see what manual work costs today and how much you could recover. It is an estimate; the diagnostic replaces it with your company's real hours.",
    "people": "People working on these processes",
    "hours": "Hours per week on manual tasks, per person",
    "hoursHint": "Re-entering data, building reports, fixing mistakes, hunting for files, asking for status. Reference: 9 hours.",
    "cut": "How much would a system cut?",
    "cutOpts": [
      {
        "v": 30,
        "t": "Conservative",
        "s": "30%"
      },
      {
        "v": 50,
        "t": "Realistic",
        "s": "50%"
      },
      {
        "v": 65,
        "t": "Favorable",
        "s": "65%"
      }
    ],
    "rate": "Hourly cost of your team (₡)",
    "rateHint": "Reference: a skilled minimum-wage role in Costa Rica costs ≈ ₡2,800 per hour including employer social charges. If your team earns more, raise it.",
    "total": "you pay today each year for manual work",
    "value": "extra per year you could recover",
    "hoursOut": "hours recovered per year",
    "weekOut": "per week",
    "note": "Illustrative estimate over 48 weeks a year. It is not a guarantee or a measured result: it changes from company to company, which is why we start with a diagnostic.",
    "cta": "I want to measure it with real data"
  },
  compare: {
    "title": "What each path usually costs",
    "lead": "Public references from Costa Rica and well-known platforms, gathered here so you don't have to look everywhere. They all use the same example so you can compare.",
    "example": "Example: a team of 5 people spending 9 hours a week on manual tasks (2,160 hours a year). Reference conversion: ₡500 per US$ 1, approximate. Checked in December 2026; prices change, confirm them at each link.",
    "rows": [
      {
        "t": "Staying with Excel and manual work",
        "big": "₡6.0 million",
        "sub": "a year in manual hours",
        "extra": "2,160 hours × ₡2,800 per hour",
        "d": "It never arrives as an invoice, but you pay it every month. ₡2,800 is the cost of one hour of a skilled minimum-wage role plus employer charges (26.83%), over about 190 hours a month (our own calculation).",
        "links": [
          {
            "l": "2026 minimum wage",
            "h": "https://wageindicator.org/es-cr/ai/trabajo-en-costa-rica/salario-minimo/"
          },
          {
            "l": "2026 employer charges (EY)",
            "h": "https://www.ey.com/es_ce/technical/tax/tax-alerts/costa-rica-aumento-en-cuotas-obrero-patronales-aplicable-desde-enero-20261"
          }
        ]
      },
      {
        "t": "Hiring a full-time developer",
        "big": "₡19.2 million",
        "sub": "a year",
        "extra": "≈ ₡1.6 million a month with charges",
        "d": "A mid-level developer earns US$ 2,000 to 2,500 a month; with 26.83% charges that is about ₡1.6 million. It is one person, with hiring time and time to learn your operation.",
        "links": [
          {
            "l": "Developer salaries (Talently)",
            "h": "https://talently.tech/herramientas/costa-rica/salario"
          },
          {
            "l": "2026 employer charges (EY)",
            "h": "https://www.ey.com/es_ce/technical/tax/tax-alerts/costa-rica-aumento-en-cuotas-obrero-patronales-aplicable-desde-enero-20261"
          }
        ]
      },
      {
        "t": "Agency or freelance developer per project",
        "big": "₡1.5 to ₡7 million",
        "sub": "one-time, for a small system",
        "extra": "≈ 120 to 300 hours × US$ 25–49 per hour (our estimate)",
        "d": "Listed Costa Rican firms publish rates of US$ 25–49 per hour, and US$ 50–99 for the larger ones. A small internal system can take a few hundred hours (our estimate); the real cost depends on scope.",
        "links": [
          {
            "l": "Directory of firms in Costa Rica (Clutch)",
            "h": "https://clutch.co/cr/developers"
          }
        ]
      }
    ],
    "cta": "I want a quote for my case"
  },
  pricing: {
    title: 'How pricing works',
    plans: [
      { name: 'Diagnostic', price: P.diag, note: 'One-time payment. 2 weeks.', featured: true },
      { name: 'Project in phases', price: `From ${P.project}`, note: 'Milestone payments.', featured: false },
      { name: 'Monthly growth plan', price: `From ${P.plan}`, note: 'Fixed monthly fee.', featured: false }
    ],
    cta: 'Let’s talk on WhatsApp'
  },

  faq: {
    title: 'Frequently asked questions',
    items: [
      { q: 'Do you issue electronic invoices?', a: 'Yes. I work with electronic invoicing and a contract with a clear scope.' },
      { q: 'Do I own the code?', a: 'Yes. The code, the documentation and the backups are yours. You are not tied to me.' },
      {
        q: 'How long does a system take?',
        a: 'It depends on what you need. The diagnostic takes 2 weeks and ends with a proposal that includes timelines per phase. I build first the module that saves you the most money.'
      },
      {
        q: 'What if I already have a system or use Excel?',
        a: 'I start from what you already use. In the diagnostic I map how your team works today and we decide what stays, what improves and which licenses you can stop paying.'
      },
      {
        q: 'Do you work outside the Greater Metropolitan Area (GAM)?',
        a: 'Yes. The first meeting is online, so distance is not a problem. If we close, I come to your site in person.'
      }
    ],
    cta: 'Ask on WhatsApp'
  },

  closing: { title: 'LET’S START BY UNDERSTANDING YOUR OPERATION.', cta: 'Book a diagnostic on WhatsApp' },
  stickyCta: 'Book a diagnostic',

  quiz: {
    title: 'Do you need a system?',
    sub: 'Five questions, one minute. Answer yes or no.',
    start: 'Start the test',
    yes: 'Yes',
    no: 'No',
    restart: 'Take the test again',
    cta: 'Send my answers on WhatsApp',
    count: 'Question {n} of {total}',
    answered: 'You answered yes to {n} of {total}.',
    and: 'and',
    noscript: 'Turn on JavaScript to take the test, or message me directly:',
    questions: [
      { q: 'Do orders or payments get lost between WhatsApp and paper?', frag: 'we lose orders and payments' },
      { q: 'Does your inventory never add up?', frag: 'our inventory does not add up' },
      { q: 'Do you calculate payroll or shifts by hand?', frag: 'we calculate payroll or shifts by hand' },
      { q: 'Do your reports take days and arrive late?', frag: 'our reports arrive late' },
      { q: 'Do you pay for several programs or licenses that do not talk to each other?', frag: 'we pay for several programs that do not connect' }
    ],
    results: {
      none: {
        t: 'For now, your operation holds up.',
        d: 'If you want to get it in order before it grows, let’s talk.',
        msg: 'Hi Deiby, I took the test and I have no clear symptoms for now, but I want to talk about organizing my operation.'
      },
      some: { t: 'There are signs.', d: 'A diagnostic tells you what to fix first and what it costs.' },
      many: { t: 'Your operation already needs a system.', d: 'A diagnostic tells you where to start and what it costs.' },
      msgStart: 'Hi Deiby, I took the test: ',
      msgEnd: '. I want to book a diagnostic.'
    }
  }
};
