import type { Dict } from './types';

export const de: Dict = {
  langName: 'Deutsch',
  ogLocale: 'de_DE',
  a11ySkip: 'Zum Inhalt springen',
  a11yMenu: 'Menü',

  header: {
    home: 'Mentarika, zur Startseite',
    language: 'Sprache',
    theme: 'Zwischen hell und dunkel wechseln',
    start: 'Kostenlos starten',
  },

  analyticsConsent: {
    heading: 'Deine Datenschutz-Einstellungen',
    description:
      'Diese Auswahl betrifft nur optionale Analysen. Sie bleiben deaktiviert, bis du zustimmst. Deine Auswahl wird im lokalen Speicher dieses Browsers (nicht als Cookie) gespeichert und kann später in den Datenschutz-Einstellungen geändert werden.',
    accept: 'Analysen erlauben',
    reject: 'Analysen ablehnen',
    settings: 'Datenschutz-Einstellungen',
    privacy: 'Datenschutzerklärung',
  },

  meta: {
    title: 'Mentarika – KI-Interviewtraining für Entwicklung, QA, DevOps und Analyse',
    description:
      'Übe ein strukturiertes KI-Interview für deine Rolle, deinen Stack und dein Level – oder für eine konkrete Stellenanzeige. Sprich oder tippe, löse Coding-Assessments mit versteckten Tests und erhalte einen Bericht, der zeigt, was du verbessern solltest.',
    tagline: 'Übe das Interview, nicht nur die Fragen.',
  },

  nav: [
    { label: 'Interviews', href: '#interview' },
    { label: 'Beispielbericht', href: '/sample-report' },
    { label: 'Preise', href: '#pricing' },
    { label: 'Für Teams', href: '/enterprise' },
    { label: 'Blog', href: '/blog' },
  ],

  bands: {
    above: 'Über den Anforderungen',
    at: 'Erfüllt die Anforderungen',
    close: 'Nah an den Anforderungen',
    below: 'Unter den Anforderungen',
    none: 'Nicht bewertet',
  },
  roles: {
    frontend: 'Frontend',
    backend: 'Backend',
    algorithms: 'Algorithmen',
    qa: 'QA',
    devops: 'DevOps',
    'business-analyst': 'Business-Analyse',
    'data-analyst': 'Datenanalyse',
    'product-manager': 'Produktmanagement',
  },
  levels: {
    junior: { label: 'Junior', years: '0–2 Jahre' },
    middle: { label: 'Middle', years: '2–5 Jahre' },
    senior: { label: 'Senior', years: 'ab 5 Jahren' },
  },
  technologies: {
    Databases: 'Datenbanken',
    'API design': 'API-Design',
    'Data structures': 'Datenstrukturen',
    Complexity: 'Komplexität',
    'Test design': 'Testdesign',
    'API testing': 'API-Tests',
    'Bug investigation': 'Fehleranalyse',
    Containers: 'Container',
    'Requirements elicitation': 'Anforderungserhebung',
    'User stories': 'User Stories',
    'Process modelling': 'Prozessmodellierung',
    'Stakeholder management': 'Stakeholder-Management',
    Statistics: 'Statistik',
    'A/B testing': 'A/B-Tests',
    'Metrics & KPIs': 'Metriken und KPIs',
    Prioritization: 'Priorisierung',
  },
  interviewers: {
    'google-style': {
      name: 'Alex',
      manner: 'Ruhig, strukturiert',
      style: 'Fragt nach dem Warum und geht einen Schritt tiefer, sobald eine Antwort gut ist.',
    },
    'startup-cto': {
      name: 'Jordan',
      manner: 'Praktisch, direkt',
      style:
        'Will wissen, was du wirklich tun würdest und was es kostet, nicht die Lehrbuchantwort.',
    },
    'faang-strict': {
      name: 'Morgan',
      manner: 'Fordernd, genau',
      style: 'Prüft jede Annahme und sucht die Grenze dessen, was du weißt.',
    },
  },

  hero: {
    eyebrow: 'Interview-Training für Entwicklung, QA, DevOps, Analyse und Produktmanagement',
    title: 'Übe das technische Interview, nicht nur die Fragen.',
    lede: 'Mentarika führt mit dir ein Interview für deine Rolle, deinen Stack und dein Level und hakt bei dem nach, was du wirklich gesagt hast. Danach siehst du, welche Antworten nicht gereicht haben und warum – und weißt, was du als Nächstes üben solltest.',
    sample: 'Beispielbericht ansehen',
    free: 'Kostenlos im Web, ohne Karte.',
    appsLater: 'Apps für iOS und Android folgen später.',
    facts: [
      {
        label: 'Rollen',
        value: 'Frontend, Backend, Algorithmen, QA, DevOps, Business- und Datenanalyse, Produkt',
      },
      { label: 'Level', value: 'Junior, Middle, Senior' },
      { label: 'Dauer', value: '15, 30 oder 60 Minuten' },
      { label: 'Antworten', value: 'Getippt, diktiert oder gesprochen' },
      { label: 'Sprachen', value: 'Deutsch, Englisch, Spanisch, Russisch, Polnisch' },
      { label: 'Code', value: 'Eigene Assessments, bewertet mit versteckten Tests' },
    ],
  },

  demo: {
    heading: 'Eine Frage, zwei Antworten.',
    lede: 'Öffne eine Antwort und sieh, was der Interviewer als Nächstes fragt und was im Bericht steht.',
    role: 'Rolle',
    question: 'Frage',
    answers: 'Was würdest du sagen?',
    followUp: '{name} hakt nach',
    report: 'Im Bericht',
    note: 'Ein vorbereitetes Beispiel. Im Interview antwortest du mit eigenen Worten.',
    tracks: [
      {
        role: 'frontend',
        level: 'senior',
        interviewer: 'google-style',
        question:
          'Deine Liste rendert bei jedem Tastendruck im Suchfeld neu. Wie findest du heraus, warum?',
        answers: [
          {
            text: 'Ich packe die Zeilen in React.memo.',
            followUp:
              'Das könnte helfen. Woher weißt du, dass die Zeilen das Problem sind, bevor du sie änderst?',
            skill: 'Web-Performance',
            band: 'close',
            note: 'Du hast gleich eine Lösung genannt, ohne vorher zu messen.',
          },
          {
            text: 'Ich zeichne einen Tastendruck im React Profiler auf und schaue, welche Komponenten gerendert haben und warum.',
            followUp:
              'Angenommen, die ganze Liste rendert neu. Was sind die zwei wahrscheinlichsten Ursachen?',
            skill: 'Web-Performance',
            band: 'at',
            note: 'Du hast mit einer Messung begonnen. Nächster Schritt: die wahrscheinlichen Ursachen von selbst nennen.',
          },
        ],
      },
      {
        role: 'devops',
        level: 'middle',
        interviewer: 'faang-strict',
        question:
          'Vor zehn Minuten ging ein Release raus, und die Fehlerrate steigt. Was tust du zuerst?',
        answers: [
          {
            text: 'Ich gehe die Änderungen durch und suche den Bug.',
            followUp:
              'Während du liest, werden es immer mehr Fehler. Was würde den Schaden jetzt sofort stoppen?',
            skill: 'Incident Response',
            band: 'below',
            note: 'Du hast die Ursache gesucht, während Nutzer noch betroffen waren.',
          },
          {
            text: 'Ich rolle auf die vorige Version zurück, prüfe, ob die Fehler nachlassen, und suche erst dann die Ursache.',
            followUp:
              'Das Rollback schlägt fehl, weil das Release eine Datenbankmigration enthielt. Was jetzt?',
            skill: 'Incident Response',
            band: 'at',
            note: 'Du hast zuerst den Schaden gestoppt und geprüft, dass es gewirkt hat.',
          },
        ],
      },
      {
        role: 'product-manager',
        level: 'middle',
        interviewer: 'startup-cto',
        question:
          'Die Anmeldungen sind letzten Monat um 20 % gestiegen, der Umsatz nicht. Wo schaust du hin?',
        answers: [
          {
            text: 'Ich bitte das Marketing um bessere Leads.',
            followUp:
              'Vielleicht. Was prüfst du zuerst, damit du weißt, dass es an den Leads liegt und nicht am Produkt?',
            skill: 'Metriken und KPIs',
            band: 'below',
            note: 'Du hast eine Lösung genannt, bevor klar war, wo die Leute abspringen.',
          },
          {
            text: 'Ich teile die neuen Nutzer nach Kanal auf und vergleiche, wie weit jede Gruppe kommt, von der Anmeldung bis zur ersten Zahlung.',
            followUp:
              'Ein Kanal bringt die Hälfte der Anmeldungen, und niemand davon zahlt. Schaltest du ihn ab?',
            skill: 'Metriken und KPIs',
            band: 'at',
            note: 'Du bist von der Gesamtzahl zu Segmenten gegangen, mit einem klaren Funnel.',
          },
        ],
      },
    ],
  },

  interview: {
    heading: 'Stell das Interview ein, auf das du dich vorbereitest.',
    lede: 'Wähle Rolle, Level, Dauer und Interviewer. Jedes Interview hat dieselben vier Phasen und läuft nach der Uhr, damit du das Tempo genauso übst wie die Antworten.',
    role: 'Rolle',
    level: 'Level',
    length: 'Dauer',
    interviewer: 'Interviewer',
    minutes: '{n} Min.',
    plan: {
      heading: 'Dein Interview',
      stages: [
        { title: 'Warm-up', body: 'Eine leichte Einstiegsfrage' },
        { title: 'Technik', body: 'Fragen zu deiner Rolle und deinem Stack' },
        { title: 'Deep Dive', body: 'Nachfragen, die tiefer in deine Antworten gehen' },
        { title: 'Abschluss', body: 'Deine Fragen an den Interviewer' },
      ],
      firstAnswer: 'erste Antwort',
      until: 'bis Minute {n}',
      last: 'letzte {n} Minuten',
      topics: 'Themen',
      atLeast: 'mindestens {n}',
      hints: 'Hinweise',
      upToThree: 'bis zu 3',
      stack: 'Startet mit',
      language: 'Sprache',
      languages: 'Deutsch, Englisch, Spanisch, Russisch oder Polnisch',
      qaLanguages: 'Englisch oder Russisch',
    },
    submit: 'In der App einstellen',
    account:
      'Du brauchst ein kostenloses Konto. In der App kannst du die Technologien ändern und laut antworten. Ihre Oberfläche ist auf Englisch, die Sprache des Interviews wählst du selbst.',
    tailored: {
      heading: 'Du bereitest dich auf eine bestimmte Stelle vor?',
      items: [
        {
          title: 'Mit deinem Lebenslauf starten',
          body: 'Lade ein PDF hoch oder füge den Text ein. Mentarika wählt Richtung und Level anhand deiner Erfahrung und baut ein eigenes Interview, wenn deine Rolle nicht auf der Liste steht. Kontaktdaten werden vor dem Lesen entfernt; weder die Datei noch ihr Text wird gespeichert.',
        },
        {
          title: 'Mit der Stellenanzeige starten',
          body: 'Füge eine Anzeige für Frontend- oder Backend-Entwicklung ein. Das Interview folgt ihrem Stack, ihrem Level und ihren Schwerpunkten. Die Anzeige wird einmal gelesen und nie gespeichert.',
        },
      ],
    },
  },

  report: {
    heading: 'Ein Bericht, der seine Belege zeigt.',
    lede: 'Jede Fähigkeit wird mit den Anforderungen deines Levels verglichen, und jede Bewertung verweist auf etwas, das du gesagt hast. Wo das zu wenig war, steht im Bericht „nicht bewertet“ statt einer Vermutung.',
    link: 'Ganzen Beispielbericht öffnen',
    example: 'Beispiel',
    title: 'Dein Bericht',
    duration: '{n} Min.',
    overall: 'Gesamtwertung',
    summary: 'Gute Grundlagen. Nebenläufigkeit bremst dich noch.',
    competenciesTitle: 'Nach Kompetenz',
    competencies: [
      {
        name: 'Caching',
        score: '7,5',
        band: 'at',
        good: 'Du hast den Lesepfad vom Schreibpfad getrennt, bevor du einen Cache gewählt hast.',
        improve: 'Sag, wie alt gelesene Daten sein dürfen.',
      },
      {
        name: 'API-Design',
        score: '6,0',
        band: 'close',
        good: 'Du hast die Wiederholung mit einem Idempotenzschlüssel abgesichert.',
        improve: 'Nenne, was der Client sieht, wenn die zweite Anfrage zuerst ankommt.',
      },
      {
        name: 'Nebenläufigkeit',
        score: '4,0',
        band: 'below',
        good: 'Du hast die Race Condition zwischen Leeren und erneutem Füllen des Caches erkannt.',
        improve: 'Biete mehr an als „ein Lock einbauen“.',
      },
      {
        name: 'Testen',
        score: '–',
        band: 'none',
        good: 'Dazu kam das Interview nicht.',
        improve: '',
      },
    ],
    improve: 'Verbessern',
    notesTitle: 'Notizen des Interviewers',
    notes: [
      'Über Caches sprichst du wie jemand, der schon einen in Produktion betrieben hat, und du erklärst deine Entscheidungen klar.',
      'Zu den Anforderungen dieses Levels fehlt dir noch die Nebenläufigkeit: Übe, einen Cache zu leeren, während weiter geschrieben wird.',
    ],
    reviewTitle: 'Antwort-Review',
    review: {
      question:
        'Eine Produktseite liest dieselbe Zeile tausende Male pro Sekunde. Wie würdest du sie cachen?',
      answer:
        'Ich würde Redis vor die Datenbank setzen und die Zeile nach ID mit einer TTL von ein paar Minuten cachen.',
      band: 'close',
      note: 'Du hast einen Read-through-Cache gewählt, aber nicht gesagt, wie lange ein Preis veraltet sein darf.',
      strongerTitle: 'Eine starke Antwort sagt auch',
      stronger: [
        'wie ein Schreibvorgang die Zeile im Cache löscht oder aktualisiert;',
        'was passiert, wenn viele Anfragen den Cache gleichzeitig verfehlen.',
      ],
      followUpTitle: 'Nachfrage',
      followUp: 'Und wenn sich der Preis ändert?',
      followUpAnswer: 'Darum kümmert sich die TTL.',
      followUpBand: 'below',
      followUpNote:
        'Du hast dich allein auf die TTL verlassen. Bis sie abläuft, sehen Kunden den alten Preis.',
      retryTitle: 'Noch einmal beantwortet',
      retry:
        'Redis vor der Datenbank. Ändert sich der Preis, löscht der schreibende Code die Zeile aus dem Cache, und der nächste Lesezugriff füllt ihn wieder.',
      retryBand: 'at',
    },
    planTitle: 'Als Nächstes üben',
    plan: [
      {
        topic: 'Einen Cache bei gleichzeitigen Schreibzugriffen leeren',
        reason: 'Das einzige Thema unter den Anforderungen dieses Levels.',
        time: '3 Std.',
      },
      {
        topic: 'Idempotente Anfragen und Wiederholungen',
        reason: 'Nah an den Anforderungen: Die Reihenfolge der Anfragen fehlt.',
        time: '2 Std.',
      },
    ],
  },

  sampleReport: {
    metaTitle: 'Beispielbericht eines Interviews – Mentarika',
    metaDescription:
      'Sieh, was du nach einem Interview mit Mentarika bekommst: eine Bewertung pro Fähigkeit mit ihren Belegen, ein Review jeder Antwort und was du als Nächstes üben solltest.',
    title: 'Das bekommst du nach einem Interview',
    lede: 'Das ist der Bericht zu einem 24-minütigen Backend-Interview auf Middle-Level. Person und Antworten sind erfunden. Die Teile sind dieselben, die du nach jedem Interview bekommst.',
    guideTitle: 'So liest du ihn',
    guide: [
      {
        title: 'Gemessen wird an deinem Level',
        body: 'Dieselbe Antwort kann bei Junior über den Anforderungen liegen und bei Senior nur nah daran.',
      },
      {
        title: 'Jede Bewertung hat einen Grund',
        body: 'Sie zitiert oder fasst zusammen, was du gesagt hast. Eine Fähigkeit mit zu wenig Belegen bleibt „nicht bewertet“.',
      },
      {
        title: 'Du kannst noch einmal antworten',
        body: 'Jede Frage lässt sich ein zweites Mal beantworten, und die neue Antwort wird an denselben Anforderungen gemessen.',
      },
      {
        title: 'Das nächste Interview erinnert sich',
        body: 'Schwächen aus deinen letzten Sessions bestimmen mit, was der Interviewer als Nächstes fragt.',
      },
    ],
    ctaTitle: 'Hol dir einen Bericht zu deinen eigenen Antworten',
  },

  assessment: {
    heading: 'Schreib den Code. Versteckte Tests bewerten ihn.',
    lede: 'Code ist vom Interview getrennt: ein eigenes Assessment, ein echter Editor und Tests, die auf dem Server bleiben. Die Beispiele kannst du beliebig oft ausführen. Nach der Abgabe entscheiden die versteckten Tests, und ein Review erklärt, wie gut sich der Code liest und wie schnell er ist.',
    facts: [
      { label: 'Sprachen', value: 'JavaScript, TypeScript, Python, Java, Go, C++' },
      { label: 'Umfang', value: '1 bis 5 Aufgaben' },
      { label: 'Timer', value: 'Läuft auf dem Server, wenn es einen gibt' },
    ],
    englishNote: 'Die Aufgabentexte sind in der App auf Englisch.',
    difficulty: 'Leicht',
    language: 'Programmiersprache',
    examples: 'Beispiele',
    submitted: 'Nach der Abgabe',
    input: 'Eingabe',
    expected: 'Erwartet',
    received: 'Erhalten',
    result: 'Ergebnis',
    passed: 'Bestanden',
    hiddenTests: 'Versteckte Tests',
    hiddenPassed: '{passed} von {total} bestanden',
    hiddenNote: 'Du siehst, wie viele bestanden sind, nie die Tests selbst.',
    score: 'Ergebnis des Assessments',
    outOf: '96 von 100',
    parts: ['Codequalität', 'Effizienz', 'Lesbarkeit'],
    worksTitle: 'Was gut funktioniert',
    works: 'Ein Durchlauf durch das Array und keine unnötigen Vergleiche: O(n) Zeit.',
    improveTitle: 'Was besser geht',
    improve: 'Sag in einem Kommentar oder Test, was ein leeres Array zurückgibt.',
  },

  quickPractice: {
    heading: 'Zehn Fragen, ein paar Minuten.',
    lede: 'Quick Practice ist für die Tage ohne Interview: kurze Übungen zu 15 Themen, mit einer Erklärung nach jeder Antwort. Was du falsch hattest, kommt später wieder. Hier sind drei Übungen aus der App.',
    englishNote: 'Die Übungen sind in der App auf Englisch.',
    answers: 'Wähle eine Antwort',
    correct: 'Richtig.',
    wrong: 'Nicht ganz. Die richtige Antwort: {answer}',
  },

  progress: {
    heading: 'Sieh, ob du besser wirst.',
    lede: 'Jeder Bericht bleibt in deinem Verlauf, zusammen mit deiner Punkteentwicklung und den Schwächen, die immer wiederkommen. Aus diesem Verlauf kommen auch die täglichen Challenges.',
    trend: 'Gesamtwertung, letzte acht Interviews',
    trendSummary: 'Von {first} auf {last}',
    challengesTitle: 'Challenges von heute',
    challenges: [
      { title: 'Ein Interview abschließen', xp: '+30 XP', done: true },
      { title: 'Ohne Hinweise fertig werden', xp: '+50 XP', done: false },
      { title: 'Nebenläufigkeit wiederholen', xp: '+80 XP', done: false },
    ],
    done: 'Erledigt',
    points: [
      {
        title: 'Streaks und Level',
        body: 'Üben bringt XP, vom Intern bis zum CTO. Ein Streak-Freeze fängt den einen oder anderen verpassten Tag ab.',
      },
      {
        title: 'KI-Coach',
        body: 'Sprich einen Bericht mit einem Coach durch, der dein Interview gelesen hat.',
      },
    ],
  },

  why: {
    heading: 'Antworten lesen ist nicht dasselbe wie Antworten geben.',
    lede: 'Im Interview musst du erklären, jemand hakt beim schwachen Punkt nach, und es geht weiter, ob du bereit bist oder nicht.',
    topic: 'Was passiert',
    them: 'Fragenliste oder Chatbot',
    us: 'Mentarika',
    rows: [
      {
        topic: 'Auswahl der Fragen',
        them: 'Du wählst sie aus, also wählst du die leichten',
        us: 'Der Interviewer wählt sie, passend zu Rolle, Stack und Level',
      },
      {
        topic: 'Nach einer vagen Antwort',
        them: 'Niemand fragt „warum?“',
        us: 'Eine Nachfrage zu dem, was du gerade gesagt hast',
      },
      {
        topic: 'Dein Code',
        them: 'Wird nie ausgeführt, „sieht richtig aus“ gilt als richtig',
        us: 'Läuft gegen Tests, die du nicht siehst',
      },
      {
        topic: 'Danach',
        them: 'Du bewertest dich selbst, und die nächste Session beginnt bei null',
        us: 'Ein Bericht mit Belegen, und deine Schwächen prägen das nächste Interview',
      },
    ],
  },

  teamsBand: {
    status: 'In Entwicklung',
    heading: 'Für Engineering-Teams: dasselbe Interview für alle.',
    lede: 'Gib Entwicklern strukturierte Übung auf eurem Stack und Kandidaten jedes Mal dasselbe Interview – ohne Übung in Überwachung zu verwandeln.',
    points: [
      {
        title: 'Firmen-Interviews',
        body: 'Rolle, Level, Stack, Dauer und Startfragen einmal festlegen. Alle bekommen dasselbe Interview.',
      },
      {
        title: 'Kandidaten-Einladungen',
        body: 'Schick einen Einmal-Link. Der Kandidat willigt zuerst ein; du siehst den Bericht, nicht das Transkript.',
      },
      {
        title: 'Team-Bericht',
        body: 'Aktivität pro Person, Skill-Durchschnitte nur für Gruppen ab fünf Personen. Niemand liest das Transkript eines Mitarbeiters.',
      },
    ],
    cta: 'Mentarika für Teams ansehen',
  },

  pricing: {
    heading: 'Kostenlos. Ohne Karte, ohne Testphase.',
    plan: 'Free',
    price: '0 $',
    blurb: 'Alles, was du zum regelmäßigen Üben brauchst.',
    limitsTitle: 'Alle 30 Tage',
    limits: [
      { label: 'Text-Interviews', value: '5' },
      { label: 'Voice-Interviews', value: '3' },
      { label: 'Coding-Assessments', value: '3' },
      { label: 'Sitzungen mit dem KI-Coach', value: '1' },
    ],
    includedTitle: 'Immer dabei',
    included: [
      'Der vollständige Bericht nach jedem Interview',
      'Alle Rollen, Level, Technologien und Interviewer',
      'Quick Practice, tägliche Challenges und Achievements',
      'Dein Verlauf und dein Fortschritt',
    ],
    foot: 'Die Limits erneuern sich alle 30 Tage. Free ist derzeit der einzige Tarif.',
    proBlurb: 'Für die Wochen, in denen du echte Interviews hast.',
    enterpriseBlurb: 'Für Engineering-Teams und Recruiting.',
  },

  faq: {
    heading: 'Fragen und Antworten',
    items: [
      {
        q: 'Was ist anders, als ChatGPT nach Interviewfragen zu fragen?',
        a: 'Ein Chatbot beantwortet, was du fragst. Mentarika führt das Interview: mit fester Struktur und Zeitlimit, Nachfragen bei schwachen Antworten, Bewertung aus Belegen nach einem Raster, Code-Prüfung mit versteckten Tests – und berücksichtigt deine letzten Sessions.',
      },
      {
        q: 'Ist der KI-Interviewer wie ein echter Mensch?',
        a: 'Nein, und wir tun auch nicht so. Er ist dafür gebaut, ein konsistentes technisches Interview zu führen – mit Nachfragen, Uhr und Struktur. Es ist Training für das echte Interview, kein Ersatz dafür.',
      },
      {
        q: 'Kann ich Code schreiben?',
        a: 'Ja, in einem Coding-Assessment: Editor, ausführbare Beispiele, ein Timer, falls vorgesehen, und versteckte Tests bei der Abgabe. Das Interview selbst ist ein gesprochenes oder getipptes Gespräch.',
      },
      {
        q: 'Kann ich laut antworten?',
        a: 'Ja. Im Voice-Interview stellt der Interviewer die Fragen laut und du antwortest laut – davon hast du 3 alle 30 Tage. Im Text-Interview kannst du deine Antwort tippen oder diktieren.',
      },
      {
        q: 'Kann ich für einen konkreten Job üben?',
        a: 'Ja. Füge eine Stellenanzeige für Frontend- oder Backend-Entwicklung ein, und das Interview folgt ihrem Stack und Level. Oder lade deinen Lebenslauf hoch, und Mentarika wählt Richtung und Level für dich. Kontaktdaten werden vor dem Lesen aus dem Lebenslauf entfernt, und weder Lebenslauf noch Anzeige werden gespeichert.',
      },
      {
        q: 'Wann kann ich es nutzen?',
        a: 'Jetzt. Mentarika ist im Web verfügbar und kostenlos. Apps für iOS und Android folgen später.',
      },
      {
        q: 'Was passiert mit meinen Antworten?',
        a: 'Sie werden mit deinem Konto gespeichert, damit du alte Berichte öffnen kannst, und gelöscht, wenn du das Konto löschst. Bevor eine Antwort an das KI-Modell geht, entfernen wir E-Mail-Adressen, Telefonnummern und Links. Der Anbieter trainiert seine Modelle nicht damit.',
      },
    ],
  },

  cta: {
    heading: 'Dein nächstes Interview kommt. Übe, bevor es so weit ist.',
    lede: 'Mentarika ist im Web kostenlos. Registriere dich und mach noch heute dein erstes Interview.',
  },

  enterprise: {
    status: {
      label: 'In Entwicklung',
      body: 'Mentarika für Teams wird derzeit aktiv getestet und ist noch nicht verfügbar. Es wird später zusammen mit den kostenpflichtigen Tarifen freigeschaltet.',
      contact:
        'Du möchtest erfahren, wann es losgeht, oder über einen Piloten sprechen? Schreib uns:',
    },
    metaTitle: 'Mentarika für Teams – technisches Interview-Training und Kandidaten-Screening',
    metaDescription:
      'Strukturiertes KI-Interview-Training und Coding-Assessments für Engineering-Teams: Firmen-Interviews auf eurem Stack, Kandidaten-Einladungen mit Einwilligung und ein Team-Bericht, der nie einzelne Transkripte offenlegt.',
    hero: {
      title: 'Strukturierte technische Interviews für dein ganzes Team.',
      lede: 'Halte Entwickler in Form und prüfe Kandidaten jedes Mal auf dieselbe Weise. Mentarika gibt deiner Organisation firmenspezifische Interviews, Coding-Assessments und Reporting – mit klaren Grenzen dafür, was Manager sehen können.',
      primary: 'Kontakt aufnehmen',
      secondary: 'Lesen: wie Teams KI-Interview-Training nutzen',
    },
    useCases: {
      heading: 'Entwickler weiterbringen. Kandidaten einheitlich prüfen.',
      items: [
        {
          tag: 'Weiterbildung',
          title: 'Strukturierte Übung für deine Entwickler',
          body: 'Interview-Können verblasst zwischen Jobwechseln und Beförderungen. Plätze geben jedem Entwickler Übung auf Pro-Niveau auf dem Stack, den euer Team wirklich nutzt.',
          points: [
            'Übung auf Pro-Niveau für jeden Platz',
            'Firmen-Interviews zu euren Technologien und eurem Level',
            'Ein Team-Bericht aus Aggregaten, nicht aus Transkripten',
          ],
        },
        {
          tag: 'Recruiting',
          title: 'Dasselbe erste Interview für jeden Kandidaten',
          body: 'Ein Firmen-Interview legt Rolle, Level, Stack, Dauer, Sprache und eure Startfragen fest – so werden Kandidaten auf gleicher Grundlage verglichen.',
          points: [
            'Einmal-Links, die sich nur für die eingeladene E-Mail öffnen',
            'Der Kandidat sieht einen klaren Hinweis und willigt zuerst ein',
            'Du bekommst Bericht und Testergebnisse – nicht Transkript oder Code',
          ],
        },
      ],
    },
    teamReport: {
      title: 'Team-Bericht',
      period: 'Letzte 30 Tage',
      figures: [
        { label: 'Aktive Mitglieder', value: '9 von 14' },
        { label: 'Interviews', value: '37' },
        { label: 'Fertige Kandidaten', value: '6' },
      ],
      member: 'Mitglied',
      interviews: 'Interviews',
      lastActive: 'Zuletzt aktiv',
      members: [
        { name: 'Anna', interviews: '8', lastActive: 'heute' },
        { name: 'Marek', interviews: '5', lastActive: 'gestern' },
        { name: 'Lena', interviews: '3', lastActive: 'vor 4 Tagen' },
      ],
      averages: 'Skill-Durchschnitte im Team',
      skills: [
        { label: 'Technik', value: '7,1' },
        { label: 'Problemlösung', value: '6,9' },
        { label: 'Kommunikation', value: '6,4' },
        { label: 'Randfälle', value: '5,9' },
      ],
      averagesNote:
        'Berechnet aus neun Personen. Bei weniger als fünf wird kein Durchschnitt gezeigt.',
    },
    invitation: {
      from: 'Acme lädt dich zu einem Probeinterview ein',
      title: 'Frontend-Interview, Senior',
      until: '7 Tage offen',
      seesTitle: 'Was Acme sehen wird',
      sees: [
        'Den Bericht zu diesem Interview: deine Bewertungen, deine Stärken, was besser werden soll und das schriftliche Feedback.',
        'Nicht das Transkript des Interviews.',
        'Nichts von deinem übrigen Training bei Mentarika.',
      ],
      accept: 'Einverstanden, weiter',
      decline: 'Jetzt nicht',
    },
    steps: {
      heading: 'Vom ersten Gespräch zum ersten Interview.',
      items: [
        {
          title: 'Sprich mit uns',
          body: 'Erzähl uns von deinem Team und ob ihr rekrutiert, weiterbildet oder beides.',
        },
        {
          title: 'Testphase starten',
          body: 'Wir aktivieren eure Organisation: 14 Tage, 5 Plätze, 10 Kandidaten-Einladungen.',
        },
        {
          title: 'Team einladen',
          body: 'Teile einen Einladungslink. Owner und Admins verwalten Plätze und Rollen.',
        },
        {
          title: 'Firmen-Interviews bauen',
          body: 'Rolle, Level und Stack wählen, bis zu 30 Startfragen mit den erwarteten Konzepten hinzufügen.',
        },
        {
          title: 'Üben und einladen',
          body: 'Entwickler üben; Recruiter verschicken Kandidaten-Einladungen und lesen die Ergebnisse.',
        },
      ],
    },
    privacy: {
      heading: 'Üben funktioniert nur, wenn niemand zuschaut.',
      lede: 'Entwickler üben ehrlich, wenn Fehler privat bleiben. Deshalb sind die Grenzen ins Produkt eingebaut, nicht einer Richtlinie überlassen.',
      sees: {
        label: 'Was die Organisation sieht',
        points: [
          'Beitrittsdatum, Interviews der letzten 30 Tage und letzte Aktivität jedes Mitglieds',
          'Team-Skill-Durchschnitte – nur wenn mindestens fünf Personen beigetragen haben',
          'Bei Kandidaten mit Einwilligung: Bericht und Assessment-Ergebnisse',
        ],
      },
      never: {
        label: 'Was keine Rolle sehen kann',
        points: [
          'Das Interview-Transkript eines Mitarbeiters',
          'Den persönlichen Bericht oder die Scores eines Mitarbeiters',
          'Das Transkript oder den eingereichten Code eines Kandidaten',
        ],
      },
    },
    roles: {
      heading: 'Vier Rollen, jede mit klarer Aufgabe.',
      items: [
        {
          role: 'Owner',
          body: 'Alles, einschließlich der Verwaltung anderer Owner.',
        },
        {
          role: 'Admin',
          body: 'Mitglieder und Einladungen, Firmen-Interviews, Kandidaten-Einladungen und Team-Bericht.',
        },
        {
          role: 'Recruiter',
          body: 'Nutzt Firmen-Interviews, um Kandidaten-Einladungen zu verschicken und zu verwalten.',
        },
        {
          role: 'Member',
          body: 'Übt, auch mit euren Firmen-Interviews.',
        },
      ],
    },
    notYet: {
      heading: 'Noch nicht verfügbar',
      lede: 'Lieber sagen wir es jetzt als im Einkaufsgespräch.',
      items: [
        'SSO und SCIM-Provisioning',
        'ATS-Integrationen',
        'Eigenes Branding',
        'Eigene Coding-Aufgaben des Unternehmens',
        'Self-Service-Checkout – Verträge schließt ihr mit uns',
      ],
    },
    form: {
      heading: 'Erzähl uns von deinem Team.',
      sub: 'Wir antworten per E-Mail, meist innerhalb von zwei Werktagen.',
      name: 'Dein Name',
      email: 'Geschäftliche E-Mail',
      company: 'Unternehmen',
      teamSize: 'Teamgröße',
      useCase: 'Was braucht ihr?',
      useCases: {
        upskilling: 'Übung für unsere Entwickler',
        hiring: 'Kandidaten-Screening',
        both: 'Beides',
      },
      message: 'Noch etwas?',
      messageHint: 'Stack, Zeitplan, Anzahl Kandidaten – optional.',
      submit: 'Senden',
      sending: 'Wird gesendet…',
      success: 'Danke – wir haben deine Nachricht und antworten per E-Mail.',
      invalid: 'Bitte prüf die Felder oben und versuch es erneut.',
      rateLimited: 'Zu viele Anfragen aus diesem Netzwerk. Versuch es in einer Stunde erneut.',
      error: 'Bei uns ist etwas schiefgelaufen. Versuch es gleich noch einmal.',
      offNote: 'Das Kontaktformular öffnet in Kürze.',
      privacyNote: 'Wir nutzen diese Angaben nur, um dir zu antworten.',
    },
  },

  contentHub: {
    compare: {
      label: 'Vergleiche',
      title: 'Wähle die Vorbereitung, die du wirklich brauchst.',
      lede: 'Vergleiche für alle, die zwischen Übungen allein, Probeinterviews mit anderen, Sprachpraxis, KI-Tools und Coaching abwägen.',
    },
    resources: {
      label: 'Lesepfade',
      title: 'Was du lesen solltest, je nachdem, worauf du dich vorbereitest.',
      lede: 'Fang hier an, wenn du Tools vergleichst, System Design oder Verhaltensfragen übst, dich auf Senior- oder Staff-Runden vorbereitest oder Interviews für ein Team führst.',
    },
    blog: {
      label: 'Blog',
      title: 'Leitfäden für technische Interviews',
      lede: 'Praktische Leitfäden, Vergleiche und Produktneuigkeiten.',
      latest: 'Aus dem Blog',
      all: 'Alle Artikel',
      search: 'Artikel durchsuchen',
      topics: 'Thema',
      allTopics: 'Alle Themen',
      found: 'Gefundene Artikel: {n}',
      nothing: 'Kein Artikel passt. Versuch ein anderes Wort oder Thema.',
      minutes: '{n} Min. Lesezeit',
      contents: 'Auf dieser Seite',
      relatedReading: 'Weiterlesen',
      clusters: {
        compare: {
          title: 'Vergleichsseiten',
          lede: 'Für alle, die Methoden, Formate und Tools zur Interview-Vorbereitung vergleichen.',
          cta: {
            title: 'Vom Vergleich der Vorbereitungstools zum Üben unter Druck.',
            body: 'Wenn dir realistische Interviewpraxis statt weiterer Inhalte fehlt: Mentarika ist kostenlos im Web.',
            primaryLabel: 'Kostenlos starten',
            secondaryLabel: 'Vergleiche ansehen',
          },
        },
        'system-design': {
          title: 'System Design und technische Runden',
          lede: 'Für alle, die gezielt technisch üben wollen, statt beliebig viele Fragen zu sammeln.',
          cta: {
            title:
              'Mach aus der Vorbereitung allein ein technisches Gespräch, das du sicher führen kannst.',
            body: 'Mentarika ist für alle, die realistische Rückfragen brauchen – nicht nur weitere Aufgaben oder Musterlösungen.',
            primaryLabel: 'Kostenlos starten',
            secondaryLabel: 'Alle Ressourcen ansehen',
          },
        },
        behavioral: {
          title: 'Verhaltensinterviews und Positionierung',
          lede: 'Für alle, die klarer kommunizieren und nicht nur bessere Lösungen präsentieren möchten.',
          cta: {
            title: 'Übe Antworten, bis sie klar und nicht auswendig gelernt klingen.',
            body: 'Eine gute Übung prüft Aufbau, Eigenverantwortung und Antworten auf Rückfragen, bevor das echte Interview beginnt.',
            primaryLabel: 'Kostenlos starten',
            secondaryLabel: 'Ressourcen ansehen',
          },
        },
        senior: {
          title: 'Vorbereitung auf Senior- und Staff-Rollen',
          lede: 'Für Engineers, die sich auf Interviews vorbereiten, in denen Urteilsvermögen und Wirkung zählen.',
          cta: {
            title:
              'Bereite dich auf Interviews mit schwierigen Abwägungen vor, nicht nur auf härtere Coding-Aufgaben.',
            body: 'Mit Mentarika lassen sich Abwägungen, Kommunikation und Ruhe schon beim Üben sichtbar machen – besonders wichtig für Senior- und Staff-Rollen.',
            primaryLabel: 'Kostenlos starten',
            secondaryLabel: 'Weitere Strategien lesen',
          },
        },
        teams: {
          title: 'Für Engineering-Teams',
          lede: 'Für Engineering-Leitungen und Recruiting-Teams, die Interviewtraining oder erste Auswahlrunden im Team organisieren.',
          cta: {
            title: 'Einheitliches Interviewtraining und Vorauswahl – ohne Überwachung.',
            body: 'In Entwicklung: Interviews mit eurem Tech-Stack, Einladungen für Kandidaten mit deren Einwilligung und Teamberichte auf Basis aggregierter Daten – niemals einzelne Transkripte.',
            primaryLabel: 'Kontakt aufnehmen',
            secondaryLabel: 'Mentarika für Teams ansehen',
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
    blurb: 'Technisches Interview-Training und Coding-Assessments für Entwickler und Teams.',
    product: 'Produkt',
    learn: 'Lesen',
    company: 'Unternehmen',
    legal: 'Rechtliches',
    assessments: 'Coding-Assessments',
    quickPractice: 'Quick Practice',
    contact: 'Kontakt',
    privacy: 'Datenschutzerklärung',
    terms: 'Nutzungsbedingungen',
  },

  legal: {
    privacyTitle: 'Datenschutzerklärung',
    termsTitle: 'Nutzungsbedingungen',
    notice: 'Dies ist eine Übersetzung. Bei Abweichungen gilt die englische Fassung.',
    updated: 'Zuletzt aktualisiert',
  },

  notFound: {
    title: 'Diese Seite gibt es nicht.',
    message: 'Vielleicht ist die Adresse vertippt oder die Seite ist umgezogen.',
    back: 'Zur Startseite',
  },
};
