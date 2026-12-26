import type { Dict } from './types';

export const pl: Dict = {
  langName: 'Polski',
  ogLocale: 'pl_PL',
  a11ySkip: 'Przejdź do treści',
  a11yMenu: 'Menu',

  header: {
    home: 'Mentarika, strona główna',
    language: 'Język',
    theme: 'Przełącz jasny i ciemny motyw',
    start: 'Zacznij za darmo',
  },

  analyticsConsent: {
    heading: 'Twoje ustawienia prywatności',
    description:
      'Ta opcja dotyczy wyłącznie opcjonalnej analityki. Pozostaje ona wyłączona, dopóki jej nie zaakceptujesz. Twój wybór jest zapisywany w pamięci lokalnej tej przeglądarki (nie w pliku cookie) i możesz go zmienić w ustawieniach prywatności.',
    accept: 'Zezwól na analitykę',
    reject: 'Odrzuć analitykę',
    settings: 'Ustawienia prywatności',
    privacy: 'Polityka prywatności',
  },

  meta: {
    title: 'Mentarika – trening rozmów z AI dla programistów, QA, DevOps i analityków',
    description:
      'Ćwicz ustrukturyzowaną rozmowę z AI pod swoją rolę, stack i poziom – albo pod konkretną ofertę pracy. Mów lub pisz, rozwiązuj zadania programistyczne oceniane ukrytymi testami i odbierz raport, który pokazuje, co poprawić.',
    tagline: 'Ćwicz rozmowę, nie tylko pytania.',
  },

  nav: [
    { label: 'Rozmowy', href: '#interview' },
    { label: 'Przykładowy raport', href: '/sample-report' },
    { label: 'Cennik', href: '#pricing' },
    { label: 'Dla zespołów', href: '/enterprise' },
    { label: 'Blog', href: '/blog' },
  ],

  bands: {
    above: 'Powyżej wymagań',
    at: 'Spełnia wymagania',
    close: 'Blisko wymagań',
    below: 'Poniżej wymagań',
    none: 'Nie oceniono',
  },
  roles: {
    frontend: 'Frontend',
    backend: 'Backend',
    algorithms: 'Algorytmy',
    qa: 'QA',
    devops: 'DevOps',
    'business-analyst': 'Analiza biznesowa',
    'data-analyst': 'Analiza danych',
    'product-manager': 'Zarządzanie produktem',
  },
  levels: {
    junior: { label: 'Junior', years: '0–2 lata' },
    middle: { label: 'Middle', years: '2–5 lat' },
    senior: { label: 'Senior', years: 'od 5 lat' },
  },
  technologies: {
    Databases: 'Bazy danych',
    'API design': 'Projektowanie API',
    Caching: 'Cache',
    'Data structures': 'Struktury danych',
    Complexity: 'Złożoność',
    'Test design': 'Projektowanie testów',
    'API testing': 'Testy API',
    'Bug investigation': 'Analiza błędów',
    Containers: 'Kontenery',
    Observability: 'Obserwowalność',
    'Requirements elicitation': 'Zbieranie wymagań',
    'User stories': 'Historyjki użytkownika',
    'Process modelling': 'Modelowanie procesów',
    'Stakeholder management': 'Współpraca z interesariuszami',
    Statistics: 'Statystyka',
    'A/B testing': 'Testy A/B',
    'Metrics & KPIs': 'Metryki i KPI',
    Prioritization: 'Priorytetyzacja',
    Roadmapping: 'Roadmapy',
  },
  interviewers: {
    'google-style': {
      name: 'Alex',
      manner: 'Spokojnie, po kolei',
      style: 'Pyta „dlaczego” i schodzi krok głębiej, gdy tylko odpowiedź jest dobra.',
    },
    'startup-cto': {
      name: 'Jordan',
      manner: 'Praktycznie i wprost',
      style: 'Liczy się, co naprawdę zrobisz i ile to kosztuje, a nie odpowiedź z podręcznika.',
    },
    'faang-strict': {
      name: 'Morgan',
      manner: 'Wymagająco i dokładnie',
      style: 'Sprawdza każde założenie i szuka granicy tego, co wiesz.',
    },
  },

  hero: {
    eyebrow: 'Trening rozmów dla programistów, QA, DevOps, analityków i product managerów',
    title: 'Ćwicz rozmowę techniczną, nie tylko pytania.',
    lede: 'Mentarika prowadzi z tobą rozmowę pod twoją rolę, stack i poziom i dopytuje o to, co naprawdę padło w odpowiedzi. Potem widzisz, które odpowiedzi nie wystarczyły i dlaczego – i wiesz, co ćwiczyć dalej.',
    sample: 'Zobacz przykładowy raport',
    free: 'Za darmo w przeglądarce, bez karty.',
    appsLater: 'Aplikacje na iOS i Androida pojawią się później.',
    facts: [
      {
        label: 'Role',
        value: 'Frontend, backend, algorytmy, QA, DevOps, analiza biznesowa i danych, produkt',
      },
      { label: 'Poziomy', value: 'Junior, middle, senior' },
      { label: 'Długość', value: '15, 30 lub 60 minut' },
      { label: 'Odpowiedzi', value: 'Pisane, dyktowane lub na głos' },
      { label: 'Języki', value: 'Polski, angielski, niemiecki, hiszpański, rosyjski' },
      { label: 'Kod', value: 'Osobne zadania, oceniane ukrytymi testami' },
    ],
  },

  demo: {
    heading: 'Jedno pytanie, dwie odpowiedzi.',
    lede: 'Otwórz odpowiedź i zobacz, o co rekruter zapyta dalej i co zostanie w raporcie.',
    role: 'Rola',
    question: 'Pytanie',
    answers: 'Co odpowiesz?',
    followUp: '{name} pyta dalej',
    report: 'W raporcie',
    note: 'To przygotowany przykład. W rozmowie odpowiadasz własnymi słowami.',
    tracks: [
      {
        role: 'frontend',
        level: 'senior',
        interviewer: 'google-style',
        question:
          'Twoja lista renderuje się ponownie przy każdym naciśnięciu klawisza w wyszukiwarce. Jak sprawdzisz dlaczego?',
        answers: [
          {
            text: 'Opakuję wiersze w React.memo.',
            followUp:
              'Może pomoże. Skąd będziesz wiedzieć, że problemem są wiersze, zanim je zmienisz?',
            skill: 'Wydajność webowa',
            band: 'close',
            note: 'Od razu poprawka, bez żadnego pomiaru.',
          },
          {
            text: 'Nagram jedno naciśnięcie w React Profilerze i sprawdzę, które komponenty się wyrenderowały i dlaczego.',
            followUp:
              'Załóżmy, że renderuje się cała lista. Jakie są dwie najbardziej prawdopodobne przyczyny?',
            skill: 'Wydajność webowa',
            band: 'at',
            note: 'Na początek pomiar. Następny krok: wskazać prawdopodobne przyczyny bez dodatkowego pytania.',
          },
        ],
      },
      {
        role: 'devops',
        level: 'middle',
        interviewer: 'faang-strict',
        question:
          'Dziesięć minut temu wyszło nowe wydanie i liczba błędów rośnie. Co robisz najpierw?',
        answers: [
          {
            text: 'Przejrzę zmiany i poszukam błędu.',
            followUp: 'Kiedy czytasz, błędów wciąż przybywa. Co zatrzyma szkody od razu?',
            skill: 'Reagowanie na incydenty',
            band: 'below',
            note: 'Szukanie przyczyny, gdy awaria wciąż dotyka użytkowników.',
          },
          {
            text: 'Wrócę do poprzedniej wersji, sprawdzę, czy błędów ubywa, i dopiero wtedy poszukam przyczyny.',
            followUp: 'Powrót się nie udaje, bo wydanie zawierało migrację bazy danych. Co teraz?',
            skill: 'Reagowanie na incydenty',
            band: 'at',
            note: 'Najpierw zatrzymane szkody i sprawdzone, że to zadziałało.',
          },
        ],
      },
      {
        role: 'product-manager',
        level: 'middle',
        interviewer: 'startup-cto',
        question:
          'W zeszłym miesiącu rejestracji przybyło o 20%, a przychód ani drgnął. Gdzie szukasz?',
        answers: [
          {
            text: 'Poproszę marketing o lepsze leady.',
            followUp:
              'Może. Co sprawdzisz najpierw, żeby wiedzieć, że chodzi o leady, a nie o produkt?',
            skill: 'Metryki i KPI',
            band: 'below',
            note: 'Rozwiązanie padło, zanim było wiadomo, gdzie ludzie odpadają.',
          },
          {
            text: 'Podzielę nowych użytkowników według kanałów i porównam, jak daleko dochodzi każda grupa, od rejestracji do pierwszej płatności.',
            followUp:
              'Jeden kanał daje połowę rejestracji i nikt z tych osób nie płaci. Wyłączasz go?',
            skill: 'Metryki i KPI',
            band: 'at',
            note: 'Od sumy do segmentów, z czytelnym lejkiem.',
          },
        ],
      },
    ],
  },

  interview: {
    heading: 'Ustaw rozmowę, do której się przygotowujesz.',
    lede: 'Wybierz rolę, poziom, długość i rekrutera. Każda rozmowa ma te same cztery etapy i toczy się na czas, więc ćwiczysz i odpowiedzi, i tempo.',
    role: 'Rola',
    level: 'Poziom',
    length: 'Długość',
    interviewer: 'Rekruter',
    minutes: '{n} min',
    plan: {
      heading: 'Twoja rozmowa',
      stages: [
        { title: 'Rozgrzewka', body: 'Łatwe pytanie na początek' },
        { title: 'Część techniczna', body: 'Pytania o twoją rolę i stack' },
        { title: 'Pogłębienie', body: 'Dopytywanie, które idzie dalej niż twoje odpowiedzi' },
        { title: 'Zakończenie', body: 'Twoje pytania do rekrutera' },
      ],
      firstAnswer: 'pierwsza odpowiedź',
      until: 'do {n}. minuty',
      last: 'ostatnie {n} min',
      topics: 'Tematy',
      atLeast: 'co najmniej {n}',
      hints: 'Podpowiedzi',
      upToThree: 'do 3',
      stack: 'Na start',
      language: 'Język',
      languages: 'polski, angielski, niemiecki, hiszpański lub rosyjski',
      qaLanguages: 'angielski lub rosyjski',
    },
    submit: 'Ustaw w aplikacji',
    account:
      'Potrzebujesz darmowego konta. W aplikacji możesz zmienić technologie i odpowiadać na głos. Jej interfejs jest po angielsku, a język rozmowy możesz wybrać.',
    tailored: {
      heading: 'Przygotowujesz się do konkretnej oferty?',
      items: [
        {
          title: 'Zacznij od CV',
          body: 'Wgraj PDF albo wklej tekst. Mentarika dobierze ścieżkę i poziom na podstawie twojego doświadczenia, a gdy twojej roli nie ma na liście, przygotuje osobną rozmowę. Dane kontaktowe są usuwane przed odczytem; ani plik, ani jego tekst nie są zapisywane.',
        },
        {
          title: 'Zacznij od oferty pracy',
          body: 'Wklej ofertę dla programisty frontend lub backend. Rozmowa pójdzie za jej stackiem, poziomem i tym, na co kładzie nacisk. Oferta jest czytana raz i nigdy nie jest zapisywana.',
        },
      ],
    },
  },

  report: {
    heading: 'Raport, który pokazuje, skąd wzięła się ocena.',
    lede: 'Każda umiejętność jest porównywana z wymaganiami dla twojego poziomu, a każda ocena wskazuje na coś, co padło w rozmowie. Gdy było tego za mało, w raporcie jest „nie oceniono”, a nie zgadywanie.',
    link: 'Otwórz pełny przykładowy raport',
    example: 'Przykład',
    title: 'Twój raport',
    duration: '{n} min',
    overall: 'Ocena ogólna',
    summary: 'Dobre podstawy. Hamuje cię współbieżność.',
    competenciesTitle: 'Według kompetencji',
    competencies: [
      {
        name: 'Cache',
        score: '7,5',
        band: 'at',
        good: 'Odczyt oddzielony od zapisu jeszcze przed wyborem cache.',
        improve: 'Powiedz, jak bardzo nieaktualny może być odczyt.',
      },
      {
        name: 'Projektowanie API',
        score: '6,0',
        band: 'close',
        good: 'Ponowienie zabezpieczone kluczem idempotencji.',
        improve: 'Powiedz, co zobaczy klient, gdy drugie żądanie dotrze pierwsze.',
      },
      {
        name: 'Współbieżność',
        score: '4,0',
        band: 'below',
        good: 'Zauważony wyścig między czyszczeniem cache a jego ponownym wypełnieniem.',
        improve: 'Zaproponuj coś więcej niż „dodać blokadę”.',
      },
      {
        name: 'Testowanie',
        score: '–',
        band: 'none',
        good: 'Rozmowa do tego nie doszła.',
        improve: '',
      },
    ],
    improve: 'Do poprawy',
    notesTitle: 'Notatki rekrutera',
    notes: [
      'O cache mówisz jak ktoś, kto utrzymywał go już na produkcji, i jasno wyjaśniasz swoje wybory.',
      'Do wymagań tego poziomu brakuje współbieżności: poćwicz czyszczenie cache, gdy zapisy wciąż napływają.',
    ],
    reviewTitle: 'Omówienie odpowiedzi',
    review: {
      question:
        'Strona produktu czyta ten sam wiersz tysiące razy na sekundę. Jak użyjesz tu cache?',
      answer:
        'Postawię Redis przed bazą i będę trzymać wiersz w cache po id, z TTL na kilka minut.',
      band: 'close',
      note: 'Wybrany cache read-through, ale bez informacji, jak długo cena może być nieaktualna.',
      strongerTitle: 'Mocna odpowiedź mówi też',
      stronger: [
        'jak zapis czyści lub aktualizuje wiersz w cache;',
        'co się stanie, gdy wiele żądań naraz nie znajdzie go w cache.',
      ],
      followUpTitle: 'Dopytanie',
      followUp: 'A gdy cena się zmieni?',
      followUpAnswer: 'Zajmie się tym TTL.',
      followUpBand: 'below',
      followUpNote: 'Wszystko opiera się na TTL. Dopóki nie minie, klienci widzą starą cenę.',
      retryTitle: 'Druga odpowiedź',
      retry:
        'Redis przed bazą. Gdy cena się zmienia, kod, który ją zapisuje, usuwa wiersz z cache, a następny odczyt wypełnia go na nowo.',
      retryBand: 'at',
    },
    planTitle: 'Co ćwiczyć dalej',
    plan: [
      {
        topic: 'Czyszczenie cache przy równoczesnych zapisach',
        reason: 'Jedyny temat poniżej wymagań dla tego poziomu.',
        time: '3 h',
      },
      {
        topic: 'Idempotentne żądania i ponowienia',
        reason: 'Blisko wymagań: zabrakło kolejności żądań.',
        time: '2 h',
      },
    ],
  },

  sampleReport: {
    metaTitle: 'Przykładowy raport z rozmowy – Mentarika',
    metaDescription:
      'Zobacz, co dostajesz po rozmowie w Mentarice: ocenę każdej umiejętności z uzasadnieniem, omówienie każdej odpowiedzi i wskazówkę, co ćwiczyć dalej.',
    title: 'Co dostajesz po rozmowie',
    lede: 'To raport z 24-minutowej rozmowy backendowej na poziomie middle. Osoba i odpowiedzi są zmyślone. Części są takie same jak w raporcie po każdej rozmowie.',
    guideTitle: 'Jak go czytać',
    guide: [
      {
        title: 'Wymagania są dla twojego poziomu',
        body: 'Ta sama odpowiedź może być powyżej wymagań dla juniora i tylko blisko nich dla seniora.',
      },
      {
        title: 'Każda ocena ma powód',
        body: 'Cytuje albo streszcza to, co padło w rozmowie. Umiejętność, o której było za mało, zostaje z adnotacją „nie oceniono”.',
      },
      {
        title: 'Możesz odpowiedzieć jeszcze raz',
        body: 'Na każde pytanie można odpowiedzieć drugi raz, a nowa odpowiedź jest porównywana z tymi samymi wymaganiami.',
      },
      {
        title: 'Następna rozmowa pamięta',
        body: 'Słabe strony z ostatnich sesji wpływają na to, o co rekruter zapyta dalej.',
      },
    ],
    ctaTitle: 'Odbierz raport z własnych odpowiedzi',
  },

  assessment: {
    heading: 'Napisz kod. Ocenią go ukryte testy.',
    lede: 'Kod jest oddzielony od rozmowy: osobne zadanie, prawdziwy edytor i testy, które zostają na serwerze. Przykłady uruchamiasz, ile razy chcesz. Po wysłaniu decydują ukryte testy, a omówienie wyjaśnia, jak czyta się kod i jak szybko działa.',
    facts: [
      { label: 'Języki', value: 'JavaScript, TypeScript, Python, Java, Go, C++' },
      { label: 'Rozmiar', value: 'Od 1 do 5 zadań' },
      { label: 'Limit czasu', value: 'Jeśli jest, pilnuje go serwer' },
    ],
    englishNote: 'Treść zadań w aplikacji jest po angielsku.',
    difficulty: 'Łatwe',
    language: 'Język kodu',
    examples: 'Przykłady',
    submitted: 'Po wysłaniu',
    input: 'Wejście',
    expected: 'Oczekiwano',
    received: 'Otrzymano',
    result: 'Wynik',
    passed: 'Zaliczony',
    hiddenTests: 'Ukryte testy',
    hiddenPassed: 'zaliczono {passed} z {total}',
    hiddenNote: 'Widzisz, ile testów przeszło, ale nie same testy.',
    score: 'Wynik zadania',
    outOf: '96 na 100',
    parts: ['Jakość kodu', 'Wydajność', 'Czytelność'],
    worksTitle: 'Co działa dobrze',
    works: 'Jedno przejście po tablicy i żadnych zbędnych porównań: czas O(n).',
    improveTitle: 'Co warto poprawić',
    improve: 'Zaznacz w komentarzu lub teście, co zwraca pusta tablica.',
  },

  quickPractice: {
    heading: 'Dziesięć pytań, kilka minut.',
    lede: 'Szybka praktyka jest na dni bez rozmowy: krótkie ćwiczenia z 15 tematów, z wyjaśnieniem po każdej odpowiedzi. To, co poszło źle, wraca później. Oto trzy ćwiczenia z aplikacji.',
    englishNote: 'Ćwiczenia w aplikacji są po angielsku.',
    answers: 'Wybierz odpowiedź',
    correct: 'Dobrze.',
    wrong: 'Niezupełnie. Poprawna odpowiedź: {answer}',
  },

  progress: {
    heading: 'Sprawdź, czy idzie ci coraz lepiej.',
    lede: 'Każdy raport zostaje w historii, razem z trendem wyników i słabymi stronami, które powracają. Z tej historii dobierane są codzienne wyzwania.',
    trend: 'Ocena ogólna, ostatnie osiem rozmów',
    trendSummary: 'Z {first} na {last}',
    challengesTitle: 'Dzisiejsze wyzwania',
    challenges: [
      { title: 'Ukończ jedną rozmowę', xp: '+30 XP', done: true },
      { title: 'Skończ bez podpowiedzi', xp: '+50 XP', done: false },
      { title: 'Wróć do współbieżności', xp: '+80 XP', done: false },
    ],
    done: 'Zrobione',
    points: [
      {
        title: 'Serie i poziomy',
        body: 'Ćwiczenie daje XP, od Intern do CTO. Zamrożenie serii ratuje pojedynczy opuszczony dzień.',
      },
      {
        title: 'Coach AI',
        body: 'Omów raport z coachem, który przeczytał twoją rozmowę.',
      },
    ],
  },

  why: {
    heading: 'Czytanie odpowiedzi to nie to samo, co ich udzielanie.',
    lede: 'Na rozmowie musisz wyjaśniać, ktoś drąży słaby punkt i idzie dalej, nawet jeśli nie nadążasz.',
    topic: 'Co się dzieje',
    them: 'Lista pytań lub chatbot',
    us: 'Mentarika',
    rows: [
      {
        topic: 'Wybór pytań',
        them: 'Wybierasz je ty, więc wybierasz łatwe',
        us: 'Wybiera je rekruter, pod twoją rolę, stack i poziom',
      },
      {
        topic: 'Po mglistej odpowiedzi',
        them: 'Nikt nie pyta „dlaczego?”',
        us: 'Dopytanie o to, co właśnie padło',
      },
      {
        topic: 'Twój kod',
        them: 'Nigdy nie jest uruchamiany, więc „wygląda dobrze” liczy się jako dobrze',
        us: 'Uruchamiany na testach, których nie widzisz',
      },
      {
        topic: 'Potem',
        them: 'Ocenę wystawiasz sobie ty, a następna sesja zaczyna się od zera',
        us: 'Raport z uzasadnieniem, a słabe strony kształtują następną rozmowę',
      },
    ],
  },

  teamsBand: {
    status: 'W przygotowaniu',
    heading: 'Dla zespołów inżynierskich: ta sama rozmowa dla każdego.',
    lede: 'Daj inżynierom ustrukturyzowane ćwiczenia na waszym stacku, a kandydatom za każdym razem tę samą rozmowę – bez zamieniania ćwiczeń w nadzór.',
    points: [
      {
        title: 'Rozmowy firmowe',
        body: 'Raz ustal rolę, poziom, stack, długość i pytania startowe. Każdy dostaje tę samą rozmowę.',
      },
      {
        title: 'Zaproszenia kandydatów',
        body: 'Wyślij jednorazowy link. Kandydat najpierw wyraża zgodę; ty widzisz raport, nie transkrypcję.',
      },
      {
        title: 'Raport zespołu',
        body: 'Aktywność na osobę, średnie umiejętności tylko dla grup od pięciu osób. Nikt nie czyta transkrypcji pracownika.',
      },
    ],
    cta: 'Zobacz Mentarikę dla zespołów',
  },

  pricing: {
    heading: 'Za darmo. Bez karty i bez okresu próbnego.',
    plan: 'Free',
    price: '0 $',
    blurb: 'Wszystko, czego potrzebujesz do regularnych ćwiczeń.',
    limitsTitle: 'Co 30 dni',
    limits: [
      { label: 'Rozmowy tekstowe', value: '5' },
      { label: 'Rozmowy głosowe', value: '3' },
      { label: 'Zadania programistyczne', value: '3' },
      { label: 'Sesje z coachem AI', value: '1' },
    ],
    includedTitle: 'Zawsze dostępne',
    included: [
      'Pełny raport po każdej rozmowie',
      'Wszystkie role, poziomy, technologie i rekruterzy',
      'Szybka praktyka, codzienne wyzwania i osiągnięcia',
      'Twoja historia i postępy',
    ],
    foot: 'Limity odnawiają się co 30 dni. Free to dziś jedyny plan.',
    proBlurb: 'Na tygodnie, gdy naprawdę chodzisz na rozmowy.',
    enterpriseBlurb: 'Dla zespołów inżynierskich i rekrutacji.',
  },

  faq: {
    heading: 'Pytania i odpowiedzi',
    items: [
      {
        q: 'Czym to się różni od pytania ChatGPT o pytania rekrutacyjne?',
        a: 'Chatbot odpowiada na to, o co pytasz. Mentarika prowadzi rozmowę: ma stałą strukturę i limit czasu, dopytuje przy słabych odpowiedziach, ocenia na podstawie dowodów według rubryki, uruchamia twój kod na ukrytych testach i pamięta twoje ostatnie sesje.',
      },
      {
        q: 'Czy rekruter AI jest jak prawdziwy człowiek?',
        a: 'Nie, i nie udajemy, że jest. Został zbudowany, by prowadzić spójną rozmowę techniczną – z dopytywaniem, zegarem i strukturą. To trening przed prawdziwą rozmową, a nie jej zamiennik.',
      },
      {
        q: 'Czy mogę pisać kod?',
        a: 'Tak, w zadaniu programistycznym: edytor, uruchamialne przykłady, limit czasu, jeśli zadanie go ma, i ukryte testy po wysłaniu. Sama rozmowa to konwersacja głosowa lub pisemna.',
      },
      {
        q: 'Czy mogę odpowiadać na głos?',
        a: 'Tak. W rozmowie głosowej rekruter zadaje pytania na głos, a ty odpowiadasz na głos – masz 3 takie rozmowy co 30 dni. W rozmowie pisemnej możesz napisać albo podyktować odpowiedź.',
      },
      {
        q: 'Czy mogę przygotować się do konkretnej oferty pracy?',
        a: 'Tak. Wklej ofertę dla programisty frontend lub backend, a rozmowa podąży za jej stackiem i poziomem. Albo wgraj CV, a Mentarika sama dobierze ścieżkę i poziom. Dane kontaktowe są usuwane z CV przed odczytem, a ani CV, ani oferta nie są zapisywane.',
      },
      {
        q: 'Kiedy mogę z tego korzystać?',
        a: 'Już teraz. Mentarika jest dostępna w przeglądarce i jest darmowa. Aplikacje na iOS i Androida pojawią się później.',
      },
      {
        q: 'Co dzieje się z moimi odpowiedziami?',
        a: 'Są zapisane razem z twoim kontem, żeby można było otworzyć stare raporty, i znikają, gdy usuniesz konto. Zanim odpowiedź trafi do modelu AI, usuwamy z niej adresy e-mail, numery telefonów i linki. Dostawca nie trenuje na niej swoich modeli.',
      },
    ],
  },

  cta: {
    heading: 'Twoja następna rozmowa już niedługo. Poćwicz przed nią.',
    lede: 'Mentarika jest darmowa w przeglądarce. Zarejestruj się i zrób pierwszą rozmowę już dziś.',
  },

  enterprise: {
    status: {
      label: 'W przygotowaniu',
      body: 'Mentarika dla zespołów jest w fazie aktywnych testów i nie jest jeszcze dostępna. Pojawi się później, razem z płatnymi planami.',
      contact: 'Chcesz wiedzieć, kiedy ruszy, albo porozmawiać o pilotażu? Napisz do nas:',
    },
    metaTitle: 'Mentarika dla zespołów – trening rozmów technicznych i selekcja kandydatów',
    metaDescription:
      'Ustrukturyzowany trening rozmów z AI i zadania programistyczne dla zespołów inżynierskich: rozmowy firmowe na waszym stacku, zaproszenia kandydatów za zgodą i raport zespołu, który nigdy nie ujawnia indywidualnych transkrypcji.',
    hero: {
      title: 'Ustrukturyzowane rozmowy techniczne dla całego zespołu.',
      lede: 'Pomóż inżynierom trzymać formę i oceniaj kandydatów za każdym razem tak samo. Mentarika daje twojej organizacji rozmowy firmowe, zadania programistyczne i raporty – z jasnymi granicami tego, co widzą menedżerowie.',
      primary: 'Porozmawiajmy',
      secondary: 'Przeczytaj: jak zespoły korzystają z treningu rozmów z AI',
    },
    useCases: {
      heading: 'Rozwijaj inżynierów. Oceniaj kandydatów spójnie.',
      items: [
        {
          tag: 'Rozwój',
          title: 'Ustrukturyzowane ćwiczenia dla twoich inżynierów',
          body: 'Umiejętność rozmów zanika między zmianami pracy a awansami. Miejsca dają każdemu inżynierowi ćwiczenia na poziomie Pro na stacku, którego zespół naprawdę używa.',
          points: [
            'Ćwiczenia na poziomie Pro dla każdego miejsca',
            'Rozmowy firmowe z waszych technologii i na waszym poziomie',
            'Raport zespołu z danych zbiorczych, nie z transkrypcji',
          ],
        },
        {
          tag: 'Rekrutacja',
          title: 'Ta sama pierwsza rozmowa dla każdego kandydata',
          body: 'Rozmowa firmowa ustala rolę, poziom, stack, długość, język i wasze pytania startowe, więc kandydaci są porównywani na równych zasadach.',
          points: [
            'Jednorazowe linki, które otwierają się tylko dla zaproszonego adresu e-mail',
            'Kandydat widzi jasną informację i najpierw wyraża zgodę',
            'Dostajesz raport i wyniki testów – nie transkrypcję ani kod',
          ],
        },
      ],
    },
    teamReport: {
      title: 'Raport zespołu',
      period: 'Ostatnie 30 dni',
      figures: [
        { label: 'Aktywne osoby', value: '9 z 14' },
        { label: 'Rozmowy', value: '37' },
        { label: 'Kandydaci po rozmowie', value: '6' },
      ],
      member: 'Osoba',
      interviews: 'Rozmowy',
      lastActive: 'Ostatnio',
      members: [
        { name: 'Anna', interviews: '8', lastActive: 'dziś' },
        { name: 'Marek', interviews: '5', lastActive: 'wczoraj' },
        { name: 'Lena', interviews: '3', lastActive: '4 dni temu' },
      ],
      averages: 'Średnie umiejętności zespołu',
      skills: [
        { label: 'Technika', value: '7,1' },
        { label: 'Rozwiązywanie problemów', value: '6,9' },
        { label: 'Komunikacja', value: '6,4' },
        { label: 'Przypadki brzegowe', value: '5,9' },
      ],
      averagesNote: 'Liczone z dziewięciu osób. Poniżej pięciu średnia nie jest pokazywana.',
    },
    invitation: {
      from: 'Acme zaprasza cię na próbną rozmowę',
      title: 'Rozmowa: senior, frontend',
      until: 'Otwarta przez 7 dni',
      seesTitle: 'Co zobaczy Acme',
      sees: [
        'Raport z tej rozmowy: twoje oceny, mocne strony, co poprawić i pisemny komentarz.',
        'Nie transkrypcję rozmowy.',
        'Nic z pozostałych twoich ćwiczeń w Mentarice.',
      ],
      accept: 'Zgadzam się, dalej',
      decline: 'Nie teraz',
    },
    steps: {
      heading: 'Od pierwszej rozmowy do pierwszego wywiadu.',
      items: [
        {
          title: 'Porozmawiajmy',
          body: 'Opowiedz o zespole i o tym, czy rekrutujecie, rozwijacie ludzi, czy jedno i drugie.',
        },
        {
          title: 'Rozpocznij okres próbny',
          body: 'Aktywujemy waszą organizację: 14 dni, 5 miejsc, 10 zaproszeń kandydatów.',
        },
        {
          title: 'Zaproś zespół',
          body: 'Udostępnij link z zaproszeniem. Owner i Admin zarządzają miejscami i rolami.',
        },
        {
          title: 'Zbuduj rozmowy firmowe',
          body: 'Wybierz rolę, poziom i stack, dodaj do 30 pytań startowych z oczekiwanymi pojęciami.',
        },
        {
          title: 'Ćwicz i zapraszaj',
          body: 'Inżynierowie ćwiczą; rekruterzy wysyłają zaproszenia kandydatom i czytają wyniki.',
        },
      ],
    },
    privacy: {
      heading: 'Ćwiczenia działają tylko wtedy, gdy nikt nie patrzy.',
      lede: 'Inżynierowie ćwiczą uczciwie, gdy ich błędy pozostają prywatne. Dlatego ograniczenia są wbudowane w produkt, a nie zostawione polityce.',
      sees: {
        label: 'Co widzi organizacja',
        points: [
          'Datę dołączenia, liczbę rozmów z ostatnich 30 dni i ostatnią aktywność każdego członka',
          'Średnie umiejętności zespołu – tylko gdy wkład wniosło co najmniej pięć osób',
          'U kandydatów, którzy wyrazili zgodę: raport i wyniki zadań',
        ],
      },
      never: {
        label: 'Czego nie widzi żadna rola',
        points: [
          'Transkrypcji rozmowy pracownika',
          'Indywidualnego raportu ani ocen pracownika',
          'Transkrypcji ani wysłanego kodu kandydata',
        ],
      },
    },
    roles: {
      heading: 'Cztery role, każda z jasnym zadaniem.',
      items: [
        {
          role: 'Owner',
          body: 'Wszystko, łącznie z zarządzaniem innymi właścicielami.',
        },
        {
          role: 'Admin',
          body: 'Członkowie i zaproszenia, rozmowy firmowe, zaproszenia kandydatów i raport zespołu.',
        },
        {
          role: 'Recruiter',
          body: 'Korzysta z rozmów firmowych, by wysyłać zaproszenia kandydatom i nimi zarządzać.',
        },
        {
          role: 'Member',
          body: 'Ćwiczy, także na waszych rozmowach firmowych.',
        },
      ],
    },
    notYet: {
      heading: 'Jeszcze niedostępne',
      lede: 'Wolimy powiedzieć to teraz niż na spotkaniu z działem zakupów.',
      items: [
        'SSO i provisioning SCIM',
        'Integracje z ATS',
        'Własny branding',
        'Zadania programistyczne tworzone przez firmę',
        'Samodzielny zakup – umowy zawierane są z nami',
      ],
    },
    form: {
      heading: 'Opowiedz nam o swoim zespole.',
      sub: 'Odpowiadamy e-mailem, zwykle w ciągu dwóch dni roboczych.',
      name: 'Imię i nazwisko',
      email: 'Służbowy e-mail',
      company: 'Firma',
      teamSize: 'Wielkość zespołu',
      useCase: 'Czego potrzebujecie?',
      useCases: {
        upskilling: 'Ćwiczeń dla naszych inżynierów',
        hiring: 'Selekcji kandydatów',
        both: 'Jednego i drugiego',
      },
      message: 'Coś jeszcze?',
      messageHint: 'Stack, terminy, liczba kandydatów – opcjonalnie.',
      submit: 'Wyślij',
      sending: 'Wysyłanie…',
      success: 'Dziękujemy – mamy twoją wiadomość i odpowiemy e-mailem.',
      invalid: 'Sprawdź pola powyżej i spróbuj ponownie.',
      rateLimited: 'Zbyt wiele zapytań z tej sieci. Spróbuj ponownie za godzinę.',
      error: 'Coś poszło nie tak po naszej stronie. Spróbuj za chwilę.',
      offNote: 'Formularz kontaktowy wkrótce ruszy.',
      privacyNote: 'Używamy tych danych wyłącznie, by ci odpowiedzieć.',
    },
  },

  contentHub: {
    compare: {
      label: 'Porównania',
      title: 'Wybierz metodę przygotowań, której naprawdę potrzebujesz.',
      lede: 'Porównania dla osób, które wybierają między samodzielnymi ćwiczeniami, próbnymi rozmowami z kimś, ćwiczeniem na głos, narzędziami AI i coachingiem.',
    },
    resources: {
      label: 'Co czytać',
      title: 'Co czytać, zależnie od tego, do czego się przygotowujesz.',
      lede: 'Zacznij tutaj, jeśli porównujesz narzędzia, ćwiczysz system design lub pytania behawioralne, przygotowujesz się do rozmów na poziomie senior lub staff albo prowadzisz rozmowy w zespole.',
    },
    blog: {
      label: 'Blog',
      title: 'Poradniki o rozmowach technicznych',
      lede: 'Praktyczne poradniki, porównania i nowości o produkcie.',
      latest: 'Z bloga',
      all: 'Wszystkie artykuły',
      search: 'Szukaj artykułów',
      topics: 'Temat',
      allTopics: 'Wszystkie tematy',
      found: 'Znalezione artykuły: {n}',
      nothing: 'Nic nie pasuje. Spróbuj innego słowa lub tematu.',
      minutes: '{n} min czytania',
      contents: 'Na tej stronie',
      relatedReading: 'Czytaj też',
      clusters: {
        compare: {
          title: 'Strony porównawcze',
          lede: 'Dla osób porównujących metody, formaty i narzędzia przygotowań do rozmów.',
          cta: {
            title: 'Zamiast porównywać narzędzia, zacznij ćwiczyć pod presją.',
            body: 'Jeśli potrzebujesz realistycznej praktyki rozmów zamiast kolejnych materiałów, Mentarika jest darmowa w przeglądarce.',
            primaryLabel: 'Zacznij za darmo',
            secondaryLabel: 'Zobacz porównania',
          },
        },
        'system-design': {
          title: 'System design i rundy techniczne',
          lede: 'Dla kandydatów, którzy potrzebują ukierunkowanej praktyki technicznej, a nie przypadkowej puli pytań.',
          cta: {
            title: 'Zamień samodzielne przygotowania w techniczną rozmowę, której możesz bronić.',
            body: 'Mentarika jest dla kandydatów, którzy potrzebują realistycznych pytań uzupełniających, a nie kolejnych zadań i gotowych rozwiązań.',
            primaryLabel: 'Zacznij za darmo',
            secondaryLabel: 'Zobacz wszystkie materiały',
          },
        },
        behavioral: {
          title: 'Rozmowy behawioralne i autoprezentacja',
          lede: 'Dla kandydatów, którzy chcą lepiej się komunikować, a nie tylko przedstawiać mocniejsze rozwiązania.',
          cta: {
            title: 'Ćwicz odpowiedzi, aż będą brzmiały jasno i naturalnie.',
            body: 'Dobra praktyka sprawdza strukturę, odpowiedzialność i reakcje na pytania uzupełniające, zanim zacznie się prawdziwa rozmowa.',
            primaryLabel: 'Zacznij za darmo',
            secondaryLabel: 'Przeglądaj materiały',
          },
        },
        senior: {
          title: 'Przygotowanie na stanowiska senior i staff',
          lede: 'Dla inżynierów przygotowujących się do rozmów, w których liczą się osąd i wpływ.',
          cta: {
            title:
              'Przygotuj się na rozmowy wymagające osądu, nie tylko trudniejsze zadania programistyczne.',
            body: 'Mentarika pomaga wcześniej ćwiczyć podejmowanie decyzji, komunikację i zachowanie spokoju – umiejętności ważne na stanowiskach senior i staff.',
            primaryLabel: 'Zacznij za darmo',
            secondaryLabel: 'Więcej strategii',
          },
        },
        teams: {
          title: 'Dla zespołów inżynierskich',
          lede: 'Dla liderów technicznych i rekruterów organizujących ćwiczenia lub pierwsze rundy rozmów dla zespołu.',
          cta: {
            title: 'Spójna praktyka rozmów i selekcja bez nadzoru.',
            body: 'W przygotowaniu: rozmowy oparte na waszym stosie technologicznym, zadania dla kandydatów za ich zgodą i raporty zespołowe z danych zbiorczych – nigdy z indywidualnych transkrypcji.',
            primaryLabel: 'Porozmawiaj z nami',
            secondaryLabel: 'Poznaj Mentarikę dla zespołów',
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
    blurb: 'Trening rozmów technicznych i zadania programistyczne dla programistów i zespołów.',
    product: 'Produkt',
    learn: 'Materiały',
    company: 'Firma',
    legal: 'Dokumenty',
    assessments: 'Zadania programistyczne',
    quickPractice: 'Szybka praktyka',
    contact: 'Kontakt',
    privacy: 'Polityka prywatności',
    terms: 'Regulamin',
  },

  legal: {
    privacyTitle: 'Polityka prywatności',
    termsTitle: 'Regulamin',
    notice: 'To jest tłumaczenie. W razie rozbieżności wiążąca jest wersja angielska.',
    updated: 'Ostatnia aktualizacja',
  },

  notFound: {
    title: 'Tej strony nie ma.',
    message: 'Może w adresie jest literówka albo strona została przeniesiona.',
    back: 'Na stronę główną',
  },
};
