import type { Dict } from './types';

export const es: Dict = {
  langName: 'Español',
  ogLocale: 'es_ES',
  a11ySkip: 'Saltar al contenido',
  a11yMenu: 'Menú',
  analyticsConsent: {
    heading: 'Tus opciones de privacidad',
    description:
      'Esta opción solo controla las analíticas opcionales. Permanecen desactivadas hasta que las aceptes. Tu elección se guarda en el almacenamiento local de este navegador (no en una cookie) y puedes cambiarla en la configuración de privacidad.',
    accept: 'Aceptar analíticas',
    reject: 'Rechazar analíticas',
    settings: 'Configuración de privacidad',
    privacy: 'Política de privacidad',
  },

  meta: {
    title: 'Mentarika – entrevistas con IA para desarrollo, QA, DevOps y análisis',
    description: 'Practica una entrevista estructurada con IA para tu rol, tu stack y tu nivel, o para una oferta concreta. Habla o escribe, resuelve pruebas de código evaluadas con tests ocultos y recibe un informe que muestra qué mejorar.',
    tagline: 'Practica la entrevista, no solo las preguntas.',
    launchLabel: 'Abierto en la web · Gratis',
  },

  nav: [
    { label: 'Entrevistas', href: '#interview' },
    { label: 'Evaluaciones', href: '#assessments' },
    { label: 'Precios', href: '#pricing' },
    { label: 'Blog', href: '/blog' },
  ],

  hero: {
    eyebrow: 'Práctica de entrevistas para desarrolladores y equipos',
    titleLead: 'Practica la entrevista técnica,',
    titleAccent: 'no solo las preguntas.',
    lede: 'Mentarika hace una entrevista estructurada para tu rol y tu stack, repregunta sobre lo que realmente dijiste, califica tu código con tests ocultos y te da un informe que señala tus puntos débiles – para que la siguiente sesión vaya a por ellos.',
    availability: 'Abierto en la web · Gratis · iOS y Android más adelante',
    teamsLink: 'Para equipos de ingeniería',
  },

  proof: [
    'Desarrollo · QA · DevOps · Análisis · PM',
    '24 tecnologías de desarrollo',
    'De junior a senior',
    '15, 30 o 60 minutos',
    'Escribe, dicta o habla',
    '5 idiomas de entrevista',
  ],

  why: {
    eyebrow: 'Por qué practicar aquí',
    heading: 'Leer respuestas no es lo mismo que darlas.',
    lede: 'Casi toda la preparación acaba en una lista de preguntas leídas. Una entrevista te pide explicar, aprieta en la parte débil y sigue adelante estés listo o no. Eso es lo que Mentarika te deja practicar.',
    them: {
      label: 'Listas de preguntas y un chatbot genérico',
      points: [
        'Tú eliges las preguntas, así que eliges las fáciles',
        'Nadie pregunta «¿por qué?» tras una respuesta vaga',
        'El código nunca se ejecuta: «parece correcto» cuenta como correcto',
        'Te calificas tú, y cada sesión empieza de cero',
      ],
    },
    us: {
      label: 'Una sesión de Mentarika',
      points: [
        'Una entrevista cronometrada para tu rol, nivel y stack, con estructura fija',
        'Repreguntas construidas sobre tu propia respuesta',
        'Evaluaciones de código calificadas con tests que no ves',
        'Un informe con evidencia, y puntos débiles que guían tu próxima sesión',
      ],
    },
  },

  interview: {
    eyebrow: 'Entrevistas con IA',
    heading: 'Una entrevista estructurada que reacciona a tus respuestas.',
    lede: 'Cada entrevista pasa por calentamiento, preguntas técnicas, una inmersión a fondo y un cierre. El entrevistador repregunta sobre lo que dijiste, acota la pregunta cuando te atascas y va más allá cuando la respuesta es buena.',
    steps: [
      {
        title: 'Elige tu rol',
        body: 'Frontend, backend, algoritmos, QA, DevOps, análisis o producto, en nivel junior, middle o senior. O deja que lo elija tu currículum o una oferta de empleo.',
      },
      {
        title: 'Elige tu stack',
        body: 'Hasta seis tecnologías: React, TypeScript, Node.js, Python, Java, Go, system design y más.',
      },
      {
        title: 'Configura la entrevista',
        body: '15, 30 o 60 minutos, uno de tres entrevistadores, feedback estricto o de apoyo, en uno de cinco idiomas.',
      },
      {
        title: 'Responde en voz alta o por escrito',
        body: 'En una entrevista de voz el entrevistador habla y tú respondes en voz alta. En una de texto, escribe o dicta. Hasta tres pistas si te atascas.',
      },
      {
        title: 'Recibe tu informe',
        body: 'Puntuaciones, evidencia y una ruta de aprendizaje en cuanto termina la entrevista.',
      },
    ],
    tailored: {
      heading: 'O prepárate para un empleo concreto.',
      items: [
        {
          title: 'Desde tu currículum',
          body: 'Sube un PDF o pega el texto. Mentarika elige la especialidad y el nivel según tu experiencia, y prepara una entrevista a medida cuando tu rol no está entre los nuestros. Los datos de contacto se eliminan antes de leerlo; no se guarda ni el archivo ni su texto.',
        },
        {
          title: 'Desde una oferta de empleo',
          body: 'Pega una oferta de desarrollo frontend o backend. La entrevista sigue su stack, su nivel y lo que prioriza. La oferta se lee una vez y nunca se guarda.',
        },
      ],
    },
    honesty:
      'Es un entrevistador de IA, no una persona. Está hecho para llevar una entrevista técnica consistente y estructurada – y tus últimas sesiones influyen en lo que pregunta después.',
    mock: {
      label: 'Entrevista · Frontend · Senior · 30 min',
      phases: ['Calentamiento', 'Técnica', 'A fondo', 'Cierre'],
      interviewer: 'Entrevistador',
      you: 'Tú',
      q: 'Tu lista se vuelve a renderizar con cada tecla en el buscador. ¿Cómo averiguarías por qué?',
      a: 'Abriría el React Profiler, grabaría una pulsación y miraría qué componentes se renderizaron y por qué…',
      followUp:
        'Supón que el profiler muestra que se renderiza toda la lista. ¿Cuáles son las dos causas más probables?',
      hints: 'Quedan 2 de 3 pistas',
      voice: 'Toca para responder',
    },
  },

  roles: {
    eyebrow: 'Roles',
    heading: 'Un formato de entrevista, seis roles.',
    lede: 'Cada rol tiene la misma entrevista estructurada, las mismas preguntas de seguimiento y el mismo informe basado en evidencia, de junior a senior.',
    items: [
      {
        title: 'Desarrollo de software',
        body: 'Frontend, backend y algoritmos con 24 tecnologías, de React y Node.js a Go, Java y system design.',
      },
      {
        title: 'Ingeniería QA',
        body: 'Diseño de pruebas, pruebas de API, análisis de bugs, automatización de pruebas y estrategia de calidad.',
      },
      {
        title: 'Ingeniería DevOps',
        body: 'CI/CD, contenedores, Kubernetes, infraestructura como código, plataformas cloud, observabilidad, respuesta a incidentes, redes y secretos.',
      },
      {
        title: 'Análisis de negocio',
        body: 'Obtención de requisitos, historias de usuario y criterios de aceptación, modelado de procesos, UML, gestión de stakeholders, SQL y caso de negocio.',
      },
      {
        title: 'Análisis de datos',
        body: 'SQL, estadística, tests A/B, métricas y KPI, visualización de datos, calidad de datos, Python y pandas.',
      },
      {
        title: 'Product management',
        body: 'Product discovery, priorización, métricas, roadmap, tests A/B, gestión de stakeholders y go-to-market.',
      },
    ],
    guide: 'Leer la guía de práctica',
  },

  assessment: {
    eyebrow: 'Evaluaciones de código',
    heading: 'Escribe el código. Los tests ocultos lo califican.',
    lede: 'El código tiene su propio espacio en Mentarika: una evaluación aparte, con tiempo, editor, ejemplos ejecutables y un envío real. La entrevista sigue siendo una conversación; la evaluación comprueba el código.',
    steps: [
      {
        title: 'Lee el problema',
        body: 'De uno a cinco problemas, con ejemplos. Si la evaluación tiene temporizador, lo aplica el servidor.',
      },
      {
        title: 'Escribe tu solución',
        body: 'JavaScript, TypeScript, Python, Java, Go o C++. Puedes cambiar de lenguaje a mitad del intento.',
      },
      {
        title: 'Ejecuta los ejemplos',
        body: 'Ejecuta los ejemplos visibles o tu propia entrada tantas veces como quieras antes de enviar.',
      },
      {
        title: 'Envía',
        body: 'Tu código se califica con tests ocultos que nunca salen del servidor.',
      },
      {
        title: 'Lee la revisión',
        body: 'Una revisión con IA de calidad del código, eficiencia y legibilidad, por problema, con puntos fuertes y débiles.',
      },
    ],
    separate:
      '¿Por qué por separado? Explicar un diseño y escribir código que funciona son habilidades distintas. Mezclarlas en un chat oculta cuál necesita trabajo.',
    mock: {
      label: 'Evaluación de código · 2 problemas',
      timer: 'quedan 38:12',
      problem: 'Fusionar intervalos solapados',
      run: 'Ejecutar ejemplos',
      submit: 'Enviar',
      examples: 'Ejemplos',
      passed: '3 / 3 superados',
      review: 'Revisión',
      reviewLines: [
        'Correcto en casos límite: entrada vacía, intervalos que se tocan',
        'O(n log n): domina la ordenación',
        'Conviene dar un nombre más claro al acumulador',
      ],
    },
  },

  report: {
    eyebrow: 'Feedback',
    heading: 'Sabe exactamente qué mejorar después.',
    lede: 'La entrevista termina con un informe, no con una palmadita en la espalda. Cada puntuación está ligada a algo que dijiste, y las carencias se convierten en tu próximo plan de práctica.',
    points: [
      {
        title: 'Puntuaciones que puedes rastrear',
        body: 'Global, más profundidad técnica, comunicación, casos límite y resolución de problemas. Salen de la evidencia en tus respuestas, no de un número que se inventa el modelo.',
      },
      {
        title: 'Resultados por competencia',
        body: 'Cada habilidad que cubrió la entrevista se marca como fuerte, sólida, en desarrollo o a mejorar – o «no evaluada» cuando no hubo evidencia suficiente.',
      },
      {
        title: 'Puntos fuertes y débiles',
        body: 'Qué fue bien, qué mejorar, y citas de tus propias respuestas que muestran por qué.',
      },
      {
        title: 'Una ruta de aprendizaje',
        body: 'Temas priorizados con una estimación de tiempo. Tu próxima entrevista retoma tus puntos débiles.',
      },
      {
        title: 'Revisión de respuestas',
        body: 'Cada pregunta frente al listón de tu nivel, con lo que añadiría una respuesta sólida. Vuelve a responder y recibe la nueva respuesta revisada.',
      },
      {
        title: 'Un coach de IA',
        body: 'Comenta el informe con un coach que ha leído tu entrevista y pregúntale qué practicar primero.',
      },
    ],
    mock: {
      label: 'Tu informe',
      overall: 'Global',
      categories: ['Técnica', 'Comunicación', 'Casos límite', 'Resolución'],
      competencyTitle: 'Por competencia',
      competencies: [
        { name: 'Renderizado en React', band: 'Fuerte' },
        { name: 'Gestión de estado', band: 'Sólida' },
        { name: 'Rendimiento web', band: 'En desarrollo' },
      ],
      evidenceTitle: 'Evidencia de tus respuestas',
      evidence:
        '«Memoizaría el componente de fila»: arreglo correcto, pero nunca se nombró la causa (un callback nuevo en cada render).',
      nextTitle: 'Siguiente foco',
      next: 'Rendimiento web · ~3 h',
    },
  },

  progress: {
    eyebrow: 'Sigue adelante',
    heading: 'Un motivo para volver mañana.',
    lede: 'La habilidad para entrevistas se pierde sin práctica. Los retos diarios te dan una tarea pequeña y concreta cada día, basada en tu propio historial.',
    points: [
      {
        title: 'Retos diarios',
        body: 'Hasta tres al día: terminar sin pistas, superar tu última puntuación, repasar un punto débil, practicar una tecnología.',
      },
      {
        title: 'Rachas y niveles',
        body: 'La XP te lleva de Intern a CTO. Una congelación de racha cubre algún día perdido.',
      },
      {
        title: 'Logros',
        body: 'Recorridos de constancia, mejora, roles y tecnologías – se ganan practicando, no abriendo la app.',
      },
      {
        title: 'Progreso en el tiempo',
        body: 'Tu evolución de puntuación, tus puntos débiles recurrentes y todos tus informes en un solo lugar.',
      },
    ],
    mock: {
      label: 'Reto de hoy',
      challenges: [
        { title: 'Completa una entrevista', xp: '+30 XP', done: true },
        { title: 'Termina sin pistas', xp: '+50 XP', done: false },
        { title: 'Repasa Rendimiento web', xp: '+80 XP', done: false },
      ],
      streak: 'Racha de 12 días',
      level: 'Nivel · Mid',
    },
  },

  pricing: {
    eyebrow: 'Precios',
    heading: 'Gratis. Sin tarjeta y sin periodo de prueba.',
    flag: 'Para búsquedas activas',
    foot: 'Los límites se renuevan cada 30 días.',
    tiers: [
      {
        tier: 'Free',
        price: '0 $',
        cadence: 'para siempre',
        blurb: 'Todo lo que necesitas para practicar con regularidad.',
        features: [
          '5 entrevistas de texto cada 30 días',
          '3 entrevistas de voz cada 30 días',
          'Informe completo tras cada entrevista',
          'Todos los roles, niveles y tecnologías',
          '3 evaluaciones de código cada 30 días',
          '1 sesión con el coach de IA cada 30 días',
          'Retos diarios y logros',
        ],
        featured: false,
        cta: 'Empezar gratis',
        href: '#waitlist',
      },
      {
        tier: 'Pro',
        price: 'Sin definir',
        cadence: '',
        blurb: 'Para las semanas en que te estás entrevistando de verdad.',
        features: [
          'Todo lo de Free',
          'Entrevistas de texto ilimitadas',
          'Entrevistas de voz ilimitadas',
          'Modo realista: muestra dónde te atascaste y cuánto valdría la sesión sin ayuda externa',
        ],
        featured: true,
        cta: 'Sobre el lanzamiento',
        href: '#waitlist',
      },
      {
        tier: 'Enterprise',
        price: 'A medida',
        cadence: 'por puesto',
        blurb: 'Para equipos de ingeniería y contratación.',
        features: [
          'Pro para cada puesto',
          'Entrevistas de empresa con vuestro stack',
          'Invitaciones a candidatos con consentimiento',
          'Informe de equipo respetuoso con la privacidad',
          'Prueba de 14 días con 5 puestos',
        ],
        featured: false,
        cta: 'Hablemos',
        href: '/enterprise#contact',
      },
    ],
  },

  teamsBand: {
    eyebrow: 'Mentarika para equipos',
    heading: 'Práctica de entrevistas y cribado consistentes para equipos de ingeniería.',
    lede: 'Da a tus ingenieros práctica estructurada con vuestro stack, y a los candidatos la misma entrevista siempre – sin convertir la práctica en vigilancia.',
    points: [
      {
        title: 'Entrevistas de empresa',
        body: 'Fija una vez el rol, nivel, stack, duración y preguntas semilla. Todos reciben la misma entrevista.',
      },
      {
        title: 'Invitaciones a candidatos',
        body: 'Envía un enlace de un solo uso. El candidato consiente primero; tú ves el informe, no la transcripción.',
      },
      {
        title: 'Informe de equipo',
        body: 'Actividad por persona y medias de habilidad solo para grupos de cinco o más. Nadie lee la transcripción de un empleado.',
      },
    ],
    cta: 'Ver Mentarika para equipos',
  },

  faq: {
    eyebrow: 'FAQ',
    heading: 'Respuestas claras.',
    items: [
      {
        q: '¿En qué se diferencia de pedirle preguntas de entrevista a ChatGPT?',
        a: 'Un chatbot responde lo que le preguntas. Mentarika dirige la entrevista: tiene estructura fija y límite de tiempo, repregunta cuando tu respuesta es débil, te puntúa con evidencia según una rúbrica, ejecuta tu código contra tests ocultos y recuerda tus últimas sesiones.',
      },
      {
        q: '¿El entrevistador de IA es como una persona real?',
        a: 'No, y no fingimos que lo sea. Está hecho para llevar una entrevista técnica consistente: repreguntas, reloj y estructura. Es práctica para la de verdad, no un sustituto.',
      },
      {
        q: '¿Puedo escribir código?',
        a: 'Sí, en una evaluación de código: editor, ejemplos ejecutables, temporizador si la evaluación lo tiene y tests ocultos al enviar. La entrevista en sí es una conversación hablada o escrita.',
      },
      {
        q: '¿Puedo responder en voz alta?',
        a: 'Sí. En una entrevista de voz el entrevistador pregunta en voz alta y tú respondes en voz alta; tienes 3 cada 30 días. En una entrevista de texto puedes escribir o dictar tu respuesta.',
      },
      {
        q: '¿Puedo prepararme para un empleo concreto?',
        a: 'Sí. Pega una oferta de desarrollo frontend o backend y la entrevista sigue su stack y su nivel, o sube tu currículum y Mentarika elige la especialidad y el nivel por ti. Los datos de contacto se eliminan del currículum antes de leerlo, y no se guarda ni el currículum ni la oferta.',
      },
      {
        q: '¿Cuándo puedo usarlo?',
        a: 'Ahora. Mentarika está abierto en la web y es gratis. Las apps para iOS y Android llegarán más adelante.',
      },
    ],
  },

  cta: {
    eyebrow: 'Abierto en la web',
    titleLead: 'Tu próxima entrevista se acerca.',
    titleAccent: 'Practica antes de que llegue.',
    lede: 'Mentarika es gratis en la web. Regístrate y haz tu primera entrevista hoy.',
  },

  enterprise: {
    status: {
      label: "En desarrollo",
      body: "Mentarika para equipos está en pruebas activas y todavía no está disponible. Llegará más adelante, junto con los planes de pago.",
      contact: "¿Quieres saber cuándo se abre o hablar de un piloto? Escríbenos:",
    },
    metaTitle: 'Mentarika para equipos – práctica de entrevistas técnicas y cribado de candidatos',
    metaDescription:
      'Práctica de entrevistas con IA y evaluaciones de código para equipos de ingeniería: entrevistas de empresa con vuestro stack, invitaciones a candidatos con consentimiento y un informe de equipo que nunca expone transcripciones individuales.',
    hero: {
      eyebrow: 'Mentarika para equipos',
      title: 'Entrevistas técnicas estructuradas para todo tu equipo.',
      lede: 'Ayuda a tus ingenieros a mantenerse en forma y evalúa a los candidatos siempre igual. Mentarika da a tu organización entrevistas específicas de la empresa, evaluaciones de código e informes – con límites claros sobre lo que pueden ver los responsables.',
      primary: 'Hablemos',
      secondary: 'Lee: cómo usan los equipos la práctica de entrevistas con IA',
    },
    useCases: {
      eyebrow: 'Dos usos',
      heading: 'Haz crecer a tus ingenieros. Evalúa candidatos de forma consistente.',
      items: [
        {
          tag: 'Formación',
          title: 'Práctica estructurada para tus ingenieros',
          body: 'La habilidad para entrevistas se pierde entre cambios de trabajo y ascensos. Los puestos dan a cada ingeniero práctica de nivel Pro con el stack que vuestro equipo usa de verdad.',
          points: [
            'Práctica de nivel Pro para cada puesto',
            'Entrevistas de empresa con vuestras tecnologías y nivel',
            'Un informe de equipo hecho de agregados, no de transcripciones',
          ],
        },
        {
          tag: 'Contratación',
          title: 'La misma primera entrevista para cada candidato',
          body: 'Una entrevista de empresa fija el rol, nivel, stack, duración, idioma y vuestras preguntas semilla, para comparar a los candidatos en igualdad de condiciones.',
          points: [
            'Enlaces de un solo uso que solo se abren con el correo invitado',
            'El candidato ve un aviso claro y consiente primero',
            'Recibes el informe y los resultados de los tests – no la transcripción ni el código',
          ],
        },
      ],
    },
    steps: {
      eyebrow: 'Cómo funciona',
      heading: 'De la primera llamada a la primera entrevista.',
      items: [
        {
          title: 'Hablemos',
          body: 'Cuéntanos sobre tu equipo y si buscáis contratar, formar o ambas cosas.',
        },
        {
          title: 'Empieza la prueba',
          body: 'Activamos vuestra organización: 14 días, 5 puestos, 10 invitaciones a candidatos.',
        },
        {
          title: 'Invita a tu equipo',
          body: 'Comparte un enlace de invitación. Owners y admins gestionan puestos y roles.',
        },
        {
          title: 'Crea entrevistas de empresa',
          body: 'Elige rol, nivel y stack, y añade hasta 30 preguntas semilla con los conceptos que esperas.',
        },
        {
          title: 'Practica e invita',
          body: 'Los ingenieros practican; los reclutadores envían invitaciones a candidatos y leen los resultados.',
        },
      ],
    },
    privacy: {
      eyebrow: 'Privacidad desde el diseño',
      heading: 'Practicar solo funciona si nadie te está vigilando.',
      lede: 'Los ingenieros practican con honestidad cuando sus errores son privados. Por eso los límites están dentro del producto, no en una política.',
      sees: {
        label: 'Lo que ve la organización',
        points: [
          'Fecha de alta, entrevistas de los últimos 30 días y última actividad de cada miembro',
          'Medias de habilidad del equipo – solo si han contribuido al menos cinco personas',
          'De candidatos que consintieron: el informe y los resultados de la evaluación',
        ],
      },
      never: {
        label: 'Lo que ningún rol puede ver',
        points: [
          'La transcripción de la entrevista de un empleado',
          'El informe o las puntuaciones individuales de un empleado',
          'La transcripción o el código enviado por un candidato',
        ],
      },
    },
    roles: {
      eyebrow: 'Roles',
      heading: 'Cuatro roles, cada uno con una tarea clara.',
      items: [
        { role: 'Owner', body: 'Todo, incluida la gestión de otros owners.' },
        {
          role: 'Admin',
          body: 'Miembros e invitaciones, entrevistas de empresa, invitaciones a candidatos e informe de equipo.',
        },
        {
          role: 'Recruiter',
          body: 'Usa las entrevistas de empresa para enviar y gestionar invitaciones a candidatos.',
        },
        { role: 'Member', body: 'Practica, también con vuestras entrevistas de empresa.' },
      ],
    },
    notYet: {
      heading: 'Todavía no disponible',
      lede: 'Preferimos decirlo ahora que en una reunión de compras.',
      items: [
        'SSO y aprovisionamiento SCIM',
        'Integraciones con ATS',
        'Marca personalizada',
        'Problemas de código creados por la empresa',
        'Compra self-service – los contratos se acuerdan con nosotros',
      ],
    },
    article: {
      eyebrow: 'Para leer más',
      title:
        'Práctica de entrevistas con IA para equipos de ingeniería: qué puede y qué no (en inglés)',
      cta: 'Leer el artículo',
    },
    form: {
      eyebrow: 'Hablemos',
      heading: 'Cuéntanos sobre tu equipo.',
      sub: 'Respondemos por correo, normalmente en dos días laborables.',
      name: 'Tu nombre',
      email: 'Correo del trabajo',
      company: 'Empresa',
      teamSize: 'Tamaño del equipo',
      useCase: '¿Qué necesitáis?',
      useCases: {
        upskilling: 'Práctica para nuestros ingenieros',
        hiring: 'Cribado de candidatos',
        both: 'Ambas cosas',
      },
      message: '¿Algo más?',
      messageHint: 'Stack, plazos, número de candidatos – opcional.',
      submit: 'Enviar',
      sending: 'Enviando…',
      success: 'Gracias – hemos recibido tu mensaje y te responderemos por correo.',
      invalid: 'Revisa los campos de arriba y vuelve a intentarlo.',
      rateLimited: 'Demasiadas solicitudes desde esta red. Inténtalo de nuevo en una hora.',
      error: 'Algo falló por nuestro lado. Vuelve a intentarlo en un momento.',
      offNote: 'El formulario de contacto abrirá en breve.',
      privacyNote: 'Solo usamos estos datos para responderte.',
    },
  },

  contentHub: {
    compare: {
      eyebrow: 'Comparar',
      title: 'Elige el método de preparación que de verdad necesitas.',
      lede: 'Páginas de comparación para quienes dudan entre drills en solitario, mocks con otra persona, práctica por voz, herramientas de IA y coaching.',
      primary: 'Ver páginas de comparación',
      secondary: 'Ver todos los recursos',
    },
    resources: {
      eyebrow: 'Recursos',
      title: 'Rutas de lectura estructuradas para preparar entrevistas técnicas.',
      lede: 'Puntos de entrada agrupados para quienes comparan herramientas, practican system design, afinan respuestas behavioral, se preparan para loops senior y staff – y para equipos.',
    },
    blog: {
      eyebrow: 'Blog',
      title: 'Preparación de entrevistas: guías, comparativas y novedades del producto.',
      lede: 'Guías prácticas para preparar entrevistas técnicas y para que los equipos practiquen juntos.',
      primary: 'Visitar el blog',
      pathsEyebrow: 'Rutas de lectura',
      pathsTitle: 'Agrupados según lo que estás preparando.',
      relatedReading: 'Lecturas relacionadas',
      clusters: {
        compare: {
          title: 'Páginas comparativas',
          lede: 'Para quienes comparan métodos, formatos y herramientas de preparación para entrevistas.',
          cta: {
            eyebrow: 'Qué aporta Mentarika',
            title: 'Pasa de comparar herramientas a practicar bajo presión.',
            body: 'Si necesitas practicar entrevistas de forma realista en vez de leer más contenido, Mentarika se está creando para dar ese paso.',
            primaryLabel: 'Detalles del lanzamiento',
            secondaryLabel: 'Ver comparativas',
          },
        },
        'system-design': {
          title: 'System design y rondas técnicas',
          lede: 'Para quienes necesitan práctica técnica enfocada, no acumular preguntas al azar.',
          cta: {
            eyebrow: 'Practica la conversación',
            title: 'Convierte la preparación en solitario en una conversación técnica que puedas defender.',
            body: 'Mentarika está pensado para quienes necesitan preguntas de seguimiento realistas, no solo más ejercicios o soluciones resueltas.',
            primaryLabel: 'Acceso al lanzamiento',
            secondaryLabel: 'Ver todos los recursos',
          },
        },
        behavioral: {
          title: 'Entrevistas conductuales y perfil profesional',
          lede: 'Para quienes quieren comunicar con más claridad, no solo presentar mejores soluciones.',
          cta: {
            eyebrow: 'Comunicación más clara',
            title: 'Practica tus respuestas hasta que suenen claras y naturales.',
            body: 'Una buena rutina de práctica pone a prueba la estructura, la responsabilidad y las respuestas a preguntas de seguimiento antes de la entrevista real.',
            primaryLabel: 'Detalles del lanzamiento',
            secondaryLabel: 'Ver recursos',
          },
        },
        senior: {
          title: 'Preparación para puestos senior y staff',
          lede: 'Para ingenieros que preparan entrevistas donde el criterio y el impacto son lo más importante.',
          cta: {
            eyebrow: 'Para entrevistas de mayor exigencia',
            title: 'Prepárate para entrevistas que exigen criterio, no solo para ejercicios de código más difíciles.',
            body: 'Mentarika ayuda a hacer visibles desde la práctica las decisiones, la comunicación y la serenidad, aspectos clave en entrevistas senior y staff.',
            primaryLabel: 'Acceso al lanzamiento',
            secondaryLabel: 'Leer más estrategias',
          },
        },
        teams: {
          title: 'Para equipos de ingeniería',
          lede: 'Para responsables de ingeniería y selección que organizan prácticas o primeras rondas para todo un equipo.',
          cta: {
            eyebrow: 'Mentarika para equipos',
            title: 'Práctica y selección coherentes, sin vigilancia.',
            body: 'Entrevistas con la tecnología del equipo, pruebas para candidatos con su consentimiento e informes agregados del equipo; nunca transcripciones individuales.',
            primaryLabel: 'Contactar',
            secondaryLabel: 'Ver Mentarika para equipos',
          },
        },
      },
    },
  },

  badges: {
    comingSoon: 'Próximamente en',
    ios: 'App Store',
    android: 'Google Play',
    web: 'la Web',
  },

  footer: {
    blurb:
      'Práctica de entrevistas técnicas y evaluaciones de código para desarrolladores y equipos.',
    explore: 'Explorar',
    legal: 'Legal',
    privacy: 'Privacidad',
    terms: 'Términos',
  },

  legal: {
    privacyTitle: 'Política de privacidad',
    termsTitle: 'Términos del servicio',
    notice: 'Esta es una traducción. En caso de discrepancia prevalece la versión en inglés.',
    updated: 'Última actualización',
    back: 'Volver al inicio',
  },

  notFound: {
    eyebrow: 'Error',
    message: 'Esta página no existe – o todavía no se ha publicado.',
    back: 'Volver al inicio',
  },
};
