import type { Dict } from './types';

export const es: Dict = {
  langName: 'Español',
  ogLocale: 'es_ES',
  a11ySkip: 'Saltar al contenido',
  a11yMenu: 'Menú',

  header: {
    home: 'Mentarika, ir al inicio',
    language: 'Idioma',
    theme: 'Cambiar entre tema claro y oscuro',
    start: 'Empezar gratis',
  },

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
    title: 'Mentarika – práctica de entrevistas con IA para desarrollo, QA, DevOps y análisis',
    description:
      'Practica una entrevista estructurada con IA para tu rol, tu stack y tu nivel, o para una oferta concreta. Habla o escribe, resuelve evaluaciones de código calificadas con tests ocultos y recibe un informe que muestra qué mejorar.',
    tagline: 'Practica la entrevista, no solo las preguntas.',
  },

  nav: [
    { label: 'Entrevistas', href: '#interview' },
    { label: 'Informe de ejemplo', href: '/sample-report' },
    { label: 'Precios', href: '#pricing' },
    { label: 'Para equipos', href: '/enterprise' },
    { label: 'Blog', href: '/blog' },
  ],

  bands: {
    above: 'Por encima de lo esperado',
    at: 'Cumple lo esperado',
    close: 'Cerca de lo esperado',
    below: 'Por debajo de lo esperado',
    none: 'Sin evaluar',
  },
  roles: {
    frontend: 'Frontend',
    backend: 'Backend',
    algorithms: 'Algoritmos',
    qa: 'QA',
    devops: 'DevOps',
    'business-analyst': 'Análisis de negocio',
    'data-analyst': 'Análisis de datos',
    'product-manager': 'Gestión de producto',
  },
  levels: {
    junior: { label: 'Junior', years: '0–2 años' },
    middle: { label: 'Middle', years: '2–5 años' },
    senior: { label: 'Senior', years: 'Más de 5 años' },
  },
  technologies: {
    Databases: 'Bases de datos',
    'API design': 'Diseño de APIs',
    Caching: 'Caché',
    'Data structures': 'Estructuras de datos',
    Complexity: 'Complejidad',
    'Test design': 'Diseño de pruebas',
    'API testing': 'Pruebas de API',
    'Bug investigation': 'Análisis de errores',
    Containers: 'Contenedores',
    Observability: 'Observabilidad',
    'Requirements elicitation': 'Obtención de requisitos',
    'User stories': 'Historias de usuario',
    'Process modelling': 'Modelado de procesos',
    'Stakeholder management': 'Gestión de stakeholders',
    Statistics: 'Estadística',
    'A/B testing': 'Tests A/B',
    'Metrics & KPIs': 'Métricas y KPI',
    Prioritization: 'Priorización',
    Roadmapping: 'Roadmaps',
  },
  interviewers: {
    'google-style': {
      name: 'Alex',
      manner: 'Con calma y estructura',
      style: 'Pregunta por qué y va un paso más allá en cuanto una respuesta es buena.',
    },
    'startup-cto': {
      name: 'Jordan',
      manner: 'Al grano, con sentido práctico',
      style: 'Quiere saber qué harías de verdad y cuánto cuesta, no la respuesta de manual.',
    },
    'faang-strict': {
      name: 'Morgan',
      manner: 'Con exigencia y precisión',
      style: 'Comprueba cada supuesto y busca el límite de lo que sabes.',
    },
  },

  hero: {
    eyebrow: 'Práctica de entrevistas para desarrollo, QA, DevOps, análisis y producto',
    title: 'Practica la entrevista técnica, no solo las preguntas.',
    lede: 'Mentarika te entrevista para tu rol, tu stack y tu nivel, y repregunta sobre lo que realmente dijiste. Después ves qué respuestas se quedaron cortas y por qué, y sabes qué practicar a continuación.',
    sample: 'Ver un informe de ejemplo',
    free: 'Gratis en la web, sin tarjeta.',
    appsLater: 'Las apps para iOS y Android llegarán más adelante.',
    facts: [
      {
        label: 'Roles',
        value:
          'Frontend, backend, algoritmos, QA, DevOps, análisis de negocio y de datos, producto',
      },
      { label: 'Niveles', value: 'Junior, middle, senior' },
      { label: 'Duración', value: '15, 30 o 60 minutos' },
      { label: 'Respuestas', value: 'Escritas, dictadas o habladas' },
      { label: 'Idiomas', value: 'Español, inglés, alemán, ruso, polaco' },
      { label: 'Código', value: 'Evaluaciones aparte, calificadas con tests ocultos' },
    ],
  },

  demo: {
    heading: 'Una pregunta, dos respuestas.',
    lede: 'Abre una respuesta y mira qué pregunta después el entrevistador y qué queda en el informe.',
    role: 'Rol',
    question: 'Pregunta',
    answers: '¿Qué dirías?',
    followUp: '{name} pregunta después',
    report: 'En el informe',
    note: 'Es un ejemplo preparado. En una entrevista respondes con tus propias palabras.',
    tracks: [
      {
        role: 'frontend',
        level: 'senior',
        interviewer: 'google-style',
        question:
          'Tu lista se vuelve a renderizar con cada tecla en el buscador. ¿Cómo averiguarías por qué?',
        answers: [
          {
            text: 'Envolvería las filas en React.memo.',
            followUp:
              'Puede que ayude. ¿Cómo sabrías que el problema son las filas antes de cambiarlas?',
            skill: 'Rendimiento web',
            band: 'close',
            note: 'Propusiste un arreglo sin medir nada antes.',
          },
          {
            text: 'Grabaría una pulsación en React Profiler y miraría qué componentes se renderizaron y por qué.',
            followUp:
              'Supón que se renderiza toda la lista. ¿Cuáles son las dos causas más probables?',
            skill: 'Rendimiento web',
            band: 'at',
            note: 'Empezaste por medir. Siguiente paso: nombrar las causas probables sin que te lo pregunten.',
          },
        ],
      },
      {
        role: 'devops',
        level: 'middle',
        interviewer: 'faang-strict',
        question:
          'Hace diez minutos salió una versión y la tasa de errores está subiendo. ¿Qué haces primero?',
        answers: [
          {
            text: 'Revisaría los cambios hasta encontrar el bug.',
            followUp:
              'Mientras lees, los errores siguen creciendo. ¿Qué pararía el daño ahora mismo?',
            skill: 'Respuesta a incidentes',
            band: 'below',
            note: 'Buscaste la causa mientras los usuarios seguían afectados.',
          },
          {
            text: 'Volvería a la versión anterior, comprobaría que los errores bajan y solo entonces buscaría la causa.',
            followUp:
              'La vuelta atrás falla porque la versión incluía una migración de base de datos. ¿Y ahora?',
            skill: 'Respuesta a incidentes',
            band: 'at',
            note: 'Primero paraste el daño y comprobaste que había funcionado.',
          },
        ],
      },
      {
        role: 'product-manager',
        level: 'middle',
        interviewer: 'startup-cto',
        question:
          'Los registros crecieron un 20 % el mes pasado, pero los ingresos no se movieron. ¿Dónde miras?',
        answers: [
          {
            text: 'Pediría a marketing que traiga mejores leads.',
            followUp:
              'Puede ser. ¿Qué comprobarías primero para saber que son los leads y no el producto?',
            skill: 'Métricas y KPI',
            band: 'below',
            note: 'Propusiste un arreglo antes de saber dónde se pierde la gente.',
          },
          {
            text: 'Separaría a los usuarios nuevos por canal y compararía hasta dónde llega cada grupo, del registro al primer pago.',
            followUp: 'Un canal trae la mitad de los registros y ninguno paga. ¿Lo cierras?',
            skill: 'Métricas y KPI',
            band: 'at',
            note: 'Pasaste del total a los segmentos, con un embudo claro.',
          },
        ],
      },
    ],
  },

  interview: {
    heading: 'Configura la entrevista que estás preparando.',
    lede: 'Elige rol, nivel, duración y entrevistador. Todas las entrevistas tienen las mismas cuatro fases y van con reloj, así que practicas el ritmo además de las respuestas.',
    role: 'Rol',
    level: 'Nivel',
    length: 'Duración',
    interviewer: 'Entrevistador',
    minutes: '{n} min',
    plan: {
      heading: 'Tu entrevista',
      stages: [
        { title: 'Calentamiento', body: 'Una pregunta fácil para empezar' },
        { title: 'Parte técnica', body: 'Preguntas sobre tu rol y tu stack' },
        { title: 'A fondo', body: 'Repreguntas que van más allá de tus respuestas' },
        { title: 'Cierre', body: 'Tus preguntas al entrevistador' },
      ],
      firstAnswer: 'primera respuesta',
      until: 'hasta el minuto {n}',
      last: 'últimos {n} minutos',
      topics: 'Temas',
      atLeast: 'al menos {n}',
      hints: 'Pistas',
      upToThree: 'hasta 3',
      stack: 'Empieza con',
      language: 'Idioma',
      languages: 'español, inglés, alemán, ruso o polaco',
      qaLanguages: 'inglés o ruso',
    },
    submit: 'Configurarla en la app',
    account:
      'Necesitas una cuenta gratuita. En la app puedes cambiar las tecnologías y responder en voz alta. Su interfaz está en inglés; el idioma de la entrevista lo eliges tú.',
    tailored: {
      heading: '¿Preparas un empleo concreto?',
      items: [
        {
          title: 'Empieza por tu currículum',
          body: 'Sube un PDF o pega el texto. Mentarika elige la especialidad y el nivel según tu experiencia, y prepara una entrevista a medida cuando tu rol no está en la lista. Los datos de contacto se eliminan antes de leerlo; no se guarda ni el archivo ni su texto.',
        },
        {
          title: 'Empieza por la oferta',
          body: 'Pega una oferta de desarrollo frontend o backend. La entrevista sigue su stack, su nivel y lo que prioriza. La oferta se lee una vez y nunca se guarda.',
        },
      ],
    },
  },

  report: {
    heading: 'Un informe que enseña en qué se basa.',
    lede: 'Cada habilidad se compara con lo que se espera de tu nivel, y cada valoración remite a algo que dijiste. Si dijiste demasiado poco, el informe pone «sin evaluar» en lugar de adivinar.',
    link: 'Abrir el informe de ejemplo completo',
    example: 'Ejemplo',
    title: 'Tu informe',
    duration: '{n} min',
    overall: 'Puntuación global',
    summary: 'Buena base. La concurrencia es lo que te frena.',
    competenciesTitle: 'Por competencia',
    competencies: [
      {
        name: 'Caché',
        score: '7,5',
        band: 'at',
        good: 'Separaste la lectura de la escritura antes de elegir una caché.',
        improve: 'Di hasta qué punto puede estar desfasado un dato.',
      },
      {
        name: 'Diseño de APIs',
        score: '6,0',
        band: 'close',
        good: 'Protegiste el reintento con una clave de idempotencia.',
        improve: 'Di qué ve el cliente si la segunda petición llega antes.',
      },
      {
        name: 'Concurrencia',
        score: '4,0',
        band: 'below',
        good: 'Viste la carrera entre vaciar la caché y volver a llenarla.',
        improve: 'Propón algo más que «poner un lock».',
      },
      {
        name: 'Pruebas',
        score: '–',
        band: 'none',
        good: 'La entrevista no llegó a este tema.',
        improve: '',
      },
    ],
    improve: 'Para mejorar',
    notesTitle: 'Notas del entrevistador',
    notes: [
      'Razonas sobre cachés como alguien que ya ha mantenido una en producción, y explicas tus decisiones con claridad.',
      'Lo que te falta para este nivel es la concurrencia: practica cómo vaciar una caché mientras siguen llegando escrituras.',
    ],
    reviewTitle: 'Revisión de respuestas',
    review: {
      question:
        'Una página de producto lee la misma fila miles de veces por segundo. ¿Cómo la pondrías en caché?',
      answer:
        'Pondría Redis delante de la base de datos y guardaría la fila por id con un TTL de unos minutos.',
      band: 'close',
      note: 'Elegiste una caché read-through, pero no dijiste cuánto tiempo puede estar desfasado un precio.',
      strongerTitle: 'Una respuesta sólida también dice',
      stronger: [
        'cómo una escritura borra o actualiza la fila en caché;',
        'qué pasa cuando muchas peticiones a la vez no la encuentran en caché.',
      ],
      followUpTitle: 'Repregunta',
      followUp: '¿Y cuando cambia el precio?',
      followUpAnswer: 'De eso se encarga el TTL.',
      followUpBand: 'below',
      followUpNote:
        'Lo dejaste todo en manos del TTL. Hasta que vence, los clientes ven el precio antiguo.',
      retryTitle: 'Segunda respuesta',
      retry:
        'Redis delante de la base de datos. Cuando cambia el precio, el código que lo escribe borra la fila de la caché y la siguiente lectura la vuelve a llenar.',
      retryBand: 'at',
    },
    planTitle: 'Qué practicar ahora',
    plan: [
      {
        topic: 'Vaciar una caché con escrituras concurrentes',
        reason: 'El único tema por debajo de lo esperado para este nivel.',
        time: '3 h',
      },
      {
        topic: 'Peticiones idempotentes y reintentos',
        reason: 'Cerca de lo esperado: falta el orden de las peticiones.',
        time: '2 h',
      },
    ],
  },

  sampleReport: {
    metaTitle: 'Informe de ejemplo de una entrevista – Mentarika',
    metaDescription:
      'Mira qué recibes tras una entrevista en Mentarika: una valoración por habilidad con su evidencia, una revisión de cada respuesta y qué practicar después.',
    title: 'Lo que recibes después de una entrevista',
    lede: 'Este es el informe de una entrevista de backend de 24 minutos, nivel middle. La persona y las respuestas son inventadas. Los apartados son los que recibes después de cada entrevista.',
    guideTitle: 'Cómo leerlo',
    guide: [
      {
        title: 'Se mide con lo esperado para tu nivel',
        body: 'La misma respuesta puede estar por encima de lo esperado para un junior y solo cerca para un senior.',
      },
      {
        title: 'Cada valoración tiene un motivo',
        body: 'Cita o resume lo que dijiste. Una habilidad con muy poca evidencia se queda «sin evaluar».',
      },
      {
        title: 'Puedes responder otra vez',
        body: 'Cada pregunta se puede responder una segunda vez, y la nueva respuesta se compara con el mismo criterio.',
      },
      {
        title: 'La próxima entrevista se acuerda',
        body: 'Los puntos débiles de tus últimas sesiones influyen en lo que el entrevistador pregunta después.',
      },
    ],
    ctaTitle: 'Consigue un informe sobre tus propias respuestas',
  },

  assessment: {
    heading: 'Escribe el código. Lo califican tests ocultos.',
    lede: 'El código va aparte de la entrevista: una evaluación propia, un editor de verdad y tests que se quedan en el servidor. Ejecuta los ejemplos tantas veces como quieras. Tras el envío deciden los tests ocultos, y una revisión explica si el código se lee bien y lo rápido que es.',
    facts: [
      { label: 'Lenguajes', value: 'JavaScript, TypeScript, Python, Java, Go, C++' },
      { label: 'Tamaño', value: 'De 1 a 5 problemas' },
      { label: 'Temporizador', value: 'Lo lleva el servidor, cuando lo hay' },
    ],
    englishNote: 'Los enunciados están en inglés en la app.',
    difficulty: 'Fácil',
    language: 'Lenguaje del código',
    examples: 'Ejemplos',
    submitted: 'Después de enviar',
    input: 'Entrada',
    expected: 'Esperado',
    received: 'Obtenido',
    result: 'Resultado',
    passed: 'Superado',
    hiddenTests: 'Tests ocultos',
    hiddenPassed: '{passed} de {total} superados',
    hiddenNote: 'Ves cuántos se superan, nunca los tests en sí.',
    score: 'Puntuación de la evaluación',
    outOf: '96 de 100',
    parts: ['Calidad del código', 'Eficiencia', 'Legibilidad'],
    worksTitle: 'Qué funciona bien',
    works: 'Una sola pasada por el array y ninguna comparación de más: tiempo O(n).',
    improveTitle: 'Qué mejorar',
    improve: 'Di en un comentario o en un test qué devuelve un array vacío.',
  },

  quickPractice: {
    heading: 'Diez preguntas, unos minutos.',
    lede: 'La práctica rápida es para los días sin entrevista: ejercicios cortos sobre 15 temas, con una explicación tras cada respuesta. Lo que fallaste vuelve más adelante. Aquí tienes tres ejercicios de la app.',
    englishNote: 'Los ejercicios están en inglés en la app.',
    answers: 'Elige una respuesta',
    correct: 'Correcto.',
    wrong: 'No del todo. La respuesta correcta: {answer}',
  },

  progress: {
    heading: 'Comprueba si estás mejorando.',
    lede: 'Todos tus informes quedan en tu historial, con la evolución de tu puntuación y los puntos débiles que se repiten. De ese historial salen los retos diarios.',
    trend: 'Puntuación global, últimas ocho entrevistas',
    trendSummary: 'De {first} a {last}',
    challengesTitle: 'Retos de hoy',
    challenges: [
      { title: 'Completa una entrevista', xp: '+30 XP', done: true },
      { title: 'Termina sin pistas', xp: '+50 XP', done: false },
      { title: 'Repasa la concurrencia', xp: '+80 XP', done: false },
    ],
    done: 'Hecho',
    points: [
      {
        title: 'Rachas y niveles',
        body: 'Practicar da XP, de Intern a CTO. Una congelación de racha cubre algún día perdido.',
      },
      {
        title: 'Coach de IA',
        body: 'Comenta un informe con un coach que ha leído tu entrevista.',
      },
    ],
  },

  why: {
    heading: 'Leer respuestas no es lo mismo que darlas.',
    lede: 'Una entrevista te pide explicar, insiste en la parte débil y sigue adelante aunque no te dé tiempo.',
    topic: 'Qué pasa',
    them: 'Lista de preguntas o chatbot',
    us: 'Mentarika',
    rows: [
      {
        topic: 'Elegir las preguntas',
        them: 'Las eliges tú, así que eliges las fáciles',
        us: 'Las elige el entrevistador, según tu rol, tu stack y tu nivel',
      },
      {
        topic: 'Tras una respuesta vaga',
        them: 'Nadie pregunta «¿por qué?»',
        us: 'Una repregunta sobre lo que acabas de decir',
      },
      {
        topic: 'Tu código',
        them: 'Nunca se ejecuta: «parece correcto» cuenta como correcto',
        us: 'Se ejecuta contra tests que no ves',
      },
      {
        topic: 'Después',
        them: 'Te calificas tú, y la siguiente sesión empieza de cero',
        us: 'Un informe con evidencia, y puntos débiles que guían la próxima entrevista',
      },
    ],
  },

  teamsBand: {
    status: 'En desarrollo',
    heading: 'Para equipos de ingeniería: la misma entrevista para todos.',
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

  pricing: {
    heading: 'Gratis. Sin tarjeta y sin periodo de prueba.',
    plan: 'Free',
    price: '0 $',
    blurb: 'Todo lo que necesitas para practicar con regularidad.',
    limitsTitle: 'Cada 30 días',
    limits: [
      { label: 'Entrevistas de texto', value: '5' },
      { label: 'Entrevistas de voz', value: '3' },
      { label: 'Evaluaciones de código', value: '3' },
      { label: 'Sesiones con el coach de IA', value: '1' },
    ],
    includedTitle: 'Siempre incluido',
    included: [
      'El informe completo tras cada entrevista',
      'Todos los roles, niveles, tecnologías y entrevistadores',
      'Práctica rápida, retos diarios y logros',
      'Tu historial y tu progreso',
    ],
    foot: 'Los límites se renuevan cada 30 días. Hoy Free es el único plan.',
    proBlurb: 'Para las semanas en que te entrevistas de verdad.',
    enterpriseBlurb: 'Para equipos de ingeniería y contratación.',
  },

  faq: {
    heading: 'Preguntas y respuestas',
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
      {
        q: '¿Qué pasa con mis respuestas?',
        a: 'Se guardan con tu cuenta, para que puedas abrir informes antiguos, y se borran cuando eliminas la cuenta. Antes de que una respuesta llegue al modelo de IA quitamos direcciones de correo, teléfonos y enlaces. El proveedor no entrena sus modelos con ella.',
      },
    ],
  },

  cta: {
    heading: 'Tu próxima entrevista se acerca. Practica antes de que llegue.',
    lede: 'Mentarika es gratis en la web. Regístrate y haz tu primera entrevista hoy.',
  },

  enterprise: {
    status: {
      label: 'En desarrollo',
      body: 'Mentarika para equipos está en pruebas activas y todavía no está disponible. Llegará más adelante, junto con los planes de pago.',
      contact: '¿Quieres saber cuándo se abre o hablar de un piloto? Escríbenos:',
    },
    metaTitle: 'Mentarika para equipos – práctica de entrevistas técnicas y cribado de candidatos',
    metaDescription:
      'Práctica de entrevistas con IA y evaluaciones de código para equipos de ingeniería: entrevistas de empresa con vuestro stack, invitaciones a candidatos con consentimiento y un informe de equipo que nunca expone transcripciones individuales.',
    hero: {
      title: 'Entrevistas técnicas estructuradas para todo tu equipo.',
      lede: 'Ayuda a tus ingenieros a mantenerse en forma y evalúa a los candidatos siempre igual. Mentarika da a tu organización entrevistas específicas de la empresa, evaluaciones de código e informes – con límites claros sobre lo que pueden ver los responsables.',
      primary: 'Hablemos',
      secondary: 'Lee: cómo usan los equipos la práctica de entrevistas con IA',
    },
    useCases: {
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
    teamReport: {
      title: 'Informe de equipo',
      period: 'Últimos 30 días',
      figures: [
        { label: 'Miembros activos', value: '9 de 14' },
        { label: 'Entrevistas', value: '37' },
        { label: 'Candidatos que han terminado', value: '6' },
      ],
      member: 'Miembro',
      interviews: 'Entrevistas',
      lastActive: 'Última actividad',
      members: [
        { name: 'Anna', interviews: '8', lastActive: 'hoy' },
        { name: 'Marek', interviews: '5', lastActive: 'ayer' },
        { name: 'Lena', interviews: '3', lastActive: 'hace 4 días' },
      ],
      averages: 'Medias de habilidad del equipo',
      skills: [
        { label: 'Técnica', value: '7,1' },
        { label: 'Resolución de problemas', value: '6,9' },
        { label: 'Comunicación', value: '6,4' },
        { label: 'Casos límite', value: '5,9' },
      ],
      averagesNote: 'Calculado con nueve personas. Con menos de cinco no se muestra ninguna media.',
    },
    invitation: {
      from: 'Acme te invita a una entrevista de prueba',
      title: 'Entrevista de frontend, senior',
      until: 'Abierta 7 días',
      seesTitle: 'Qué verá Acme',
      sees: [
        'El informe de esta entrevista: tus puntuaciones, tus puntos fuertes, qué mejorar y los comentarios por escrito.',
        'No la transcripción de la entrevista.',
        'Nada del resto de tu práctica en Mentarika.',
      ],
      accept: 'Acepto, continuar',
      decline: 'Ahora no',
    },
    steps: {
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
      heading: 'Cuatro roles, cada uno con una tarea clara.',
      items: [
        {
          role: 'Owner',
          body: 'Todo, incluida la gestión de otros owners.',
        },
        {
          role: 'Admin',
          body: 'Miembros e invitaciones, entrevistas de empresa, invitaciones a candidatos e informe de equipo.',
        },
        {
          role: 'Recruiter',
          body: 'Usa las entrevistas de empresa para enviar y gestionar invitaciones a candidatos.',
        },
        {
          role: 'Member',
          body: 'Practica, también con vuestras entrevistas de empresa.',
        },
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
    form: {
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
      label: 'Comparativas',
      title: 'Elige el método de preparación que de verdad necesitas.',
      lede: 'Comparativas para quienes dudan entre practicar por su cuenta, entrevistas de prueba con otra persona, práctica por voz, herramientas de IA y coaching.',
    },
    resources: {
      label: 'Rutas de lectura',
      title: 'Qué leer, según lo que estés preparando.',
      lede: 'Empieza aquí si comparas herramientas, practicas system design, trabajas respuestas sobre tu experiencia, preparas un proceso senior o staff, o haces entrevistas para un equipo.',
    },
    blog: {
      label: 'Blog',
      title: 'Guías para preparar entrevistas técnicas',
      lede: 'Guías prácticas, comparativas y novedades del producto.',
      latest: 'Del blog',
      all: 'Todos los artículos',
      search: 'Buscar artículos',
      topics: 'Tema',
      allTopics: 'Todos los temas',
      found: 'Artículos encontrados: {n}',
      nothing: 'Ningún artículo coincide. Prueba con otra palabra u otro tema.',
      minutes: '{n} min de lectura',
      contents: 'En esta página',
      relatedReading: 'Sigue leyendo',
      clusters: {
        compare: {
          title: 'Páginas comparativas',
          lede: 'Para quienes comparan métodos, formatos y herramientas de preparación para entrevistas.',
          cta: {
            title: 'Pasa de comparar herramientas a practicar bajo presión.',
            body: 'Si necesitas practicar entrevistas de forma realista en vez de leer más contenido, Mentarika es gratis en la web.',
            primaryLabel: 'Empezar gratis',
            secondaryLabel: 'Ver comparativas',
          },
        },
        'system-design': {
          title: 'System design y rondas técnicas',
          lede: 'Para quienes necesitan práctica técnica enfocada, no acumular preguntas al azar.',
          cta: {
            title:
              'Convierte la preparación en solitario en una conversación técnica que puedas defender.',
            body: 'Mentarika está pensado para quienes necesitan preguntas de seguimiento realistas, no solo más ejercicios o soluciones resueltas.',
            primaryLabel: 'Empezar gratis',
            secondaryLabel: 'Ver todos los recursos',
          },
        },
        behavioral: {
          title: 'Entrevistas conductuales y perfil profesional',
          lede: 'Para quienes quieren comunicar con más claridad, no solo presentar mejores soluciones.',
          cta: {
            title: 'Practica tus respuestas hasta que suenen claras y naturales.',
            body: 'Una buena rutina de práctica pone a prueba la estructura, la responsabilidad y las respuestas a preguntas de seguimiento antes de la entrevista real.',
            primaryLabel: 'Empezar gratis',
            secondaryLabel: 'Ver recursos',
          },
        },
        senior: {
          title: 'Preparación para puestos senior y staff',
          lede: 'Para ingenieros que preparan entrevistas donde el criterio y el impacto son lo más importante.',
          cta: {
            title:
              'Prepárate para entrevistas que exigen criterio, no solo para ejercicios de código más difíciles.',
            body: 'Mentarika ayuda a hacer visibles desde la práctica las decisiones, la comunicación y la serenidad, aspectos clave en entrevistas senior y staff.',
            primaryLabel: 'Empezar gratis',
            secondaryLabel: 'Leer más estrategias',
          },
        },
        teams: {
          title: 'Para equipos de ingeniería',
          lede: 'Para responsables de ingeniería y selección que organizan prácticas o primeras rondas para todo un equipo.',
          cta: {
            title: 'Práctica y selección coherentes, sin vigilancia.',
            body: 'En desarrollo: entrevistas con la tecnología del equipo, pruebas para candidatos con su consentimiento e informes agregados del equipo; nunca transcripciones individuales.',
            primaryLabel: 'Contactar',
            secondaryLabel: 'Ver Mentarika para equipos',
          },
        },
      },
    },
  },

  stores: {
    ios: 'App Store',
    android: 'Google Play',
  },

  footer: {
    blurb:
      'Práctica de entrevistas técnicas y evaluaciones de código para desarrolladores y equipos.',
    product: 'Producto',
    learn: 'Aprender',
    company: 'Empresa',
    legal: 'Legal',
    assessments: 'Evaluaciones de código',
    quickPractice: 'Práctica rápida',
    contact: 'Contacto',
    privacy: 'Política de privacidad',
    terms: 'Términos del servicio',
  },

  legal: {
    privacyTitle: 'Política de privacidad',
    termsTitle: 'Términos del servicio',
    notice: 'Esta es una traducción. En caso de discrepancia prevalece la versión en inglés.',
    updated: 'Última actualización',
  },

  notFound: {
    title: 'Esta página no existe.',
    message: 'Puede que la dirección esté mal escrita o que la página se haya movido.',
    back: 'Volver al inicio',
  },
};
