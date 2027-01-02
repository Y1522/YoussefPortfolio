// Multilingual (English, Egyptian Arabic, German) smart NLU engine for Robo.
// Features:
// - Auto language detection (Arabic script, Franco-Arab/Arabizi, German, English)
// - Explicit language switching commands ("كلمني مصري", "speak german", "sprich englisch", ...)
// - Normalized fuzzy token matching (handles typos & diacritics)
// - Conversation context memory (remembers last discussed project/topic for follow-ups)
// - Dynamic portfolio queries (filter projects by tech, live counts, comparisons, highest skills)
// - Safe arithmetic evaluator (no eval) & live date/time
// - Smart routing to live internet tools (Wikipedia, GitHub API, Open-Meteo weather)

export const SUPPORTED_LANGS = [
  { id: 'auto', label: 'Auto', short: 'AUTO' },
  { id: 'en', label: 'English', short: 'EN' },
  { id: 'ar', label: 'مصري', short: '🇪🇬 AR' },
  { id: 'de', label: 'Deutsch', short: 'DE' },
];

export const VOICE_LOCALES = {
  en: 'en-US',
  ar: 'ar-EG',
  de: 'de-DE',
};

export const UI_TEXT = {
  en: {
    botTitle: "Robo · Youssef's AI Guide",
    status: 'Online · Fast + Web Access',
    placeholder: 'Ask in EN, مصري or DE… (or search the web)',
    searching: 'Searching the web…',
    typing: 'Thinking…',
    webToggleOn: 'Web search ON (forces internet search)',
    webToggleOff: 'Enable forced web search',
    webLabel: 'Web',
    resetTitle: 'Reset chat',
    closeTitle: 'Close chat',
    speakTitle: 'Read aloud',
    stopSpeakTitle: 'Stop reading',
    badgeLocal: '⚡ Instant',
    badgeWeb: '🌐 Live Web',
    badgeGithub: '🐙 Live GitHub',
    badgeWeather: '🌤️ Live Weather',
    quickPrompts: [
      'Who is Youssef?',
      'Show me his projects',
      'Latest GitHub repos',
      'Work experience',
      'Education & NTI',
      'Top skills',
      'Weather in Alexandria',
      'How to contact him?',
    ],
    dir: 'ltr',
    langTag: 'EN',
  },
  ar: {
    botTitle: 'روبو · مساعد يوسف الذكي',
    status: 'متاح · رد سريع + بحث نت',
    placeholder: 'اسألني بالمصري أو الإنجليزي أو الألماني…',
    searching: 'بدورلك ع النت ثواني…',
    typing: 'بفكر ثواني…',
    webToggleOn: 'وضع بحث النت شغال (هيدور ع النت علطول)',
    webToggleOff: 'شغّل بحث النت الإجباري',
    webLabel: 'نت',
    resetTitle: 'ابدأ محادثة جديدة',
    closeTitle: 'اقفل الشات',
    speakTitle: 'اسمع الرد بصوت',
    stopSpeakTitle: 'وقف الصوت',
    badgeLocal: '⚡ فوري',
    badgeWeb: '🌐 بحث مباشر',
    badgeGithub: '🐙 GitHub مباشر',
    badgeWeather: '🌤️ الطقس الآن',
    quickPrompts: [
      'مين يوسف؟',
      'وريني مشاريعه',
      'آخر ريبوز GitHub',
      'خبراته إيه؟',
      'تعليمه و NTI',
      'أقوى مهاراته',
      'الجو في إسكندرية',
      'إزاي أتواصل معاه؟',
    ],
    dir: 'rtl',
    langTag: 'مصري',
  },
  de: {
    botTitle: 'Robo · Youssefs KI-Guide',
    status: 'Online · Schnell + Websuche',
    placeholder: 'Frag auf DE, EN oder مصري… (oder Websuche)',
    searching: 'Ich suche im Web…',
    typing: 'Denke kurz nach…',
    webToggleOn: 'Websuche AN (erzwingt Internetsuche)',
    webToggleOff: 'Erzwungene Websuche einschalten',
    webLabel: 'Web',
    resetTitle: 'Chat zurücksetzen',
    closeTitle: 'Chat schließen',
    speakTitle: 'Vorlesen',
    stopSpeakTitle: 'Vorlesen stoppen',
    badgeLocal: '⚡ Sofort',
    badgeWeb: '🌐 Live-Web',
    badgeGithub: '🐙 Live GitHub',
    badgeWeather: '🌤️ Live-Wetter',
    quickPrompts: [
      'Wer ist Youssef?',
      'Zeig seine Projekte',
      'Neueste GitHub-Repos',
      'Berufserfahrung',
      'Ausbildung & NTI',
      'Top-Skills',
      'Wetter in Alexandria',
      'Kontakt aufnehmen',
    ],
    dir: 'ltr',
    langTag: 'DE',
  },
};

export function getWelcomeMessage(lang = 'en', persona = 'robo') {
  const isBeary = persona === 'beary';
  const nameEn = isBeary ? 'Beary' : 'Robo';
  const nameAr = isBeary ? 'بيري' : 'روبو';
  const emoji = isBeary ? '🐻' : '🤖';

  if (lang === 'ar') {
    return {
      id: `welcome-ar-${persona}`,
      sender: 'bot',
      lang: 'ar',
      source: 'local',
      text: `أهلاً بيك يا فندم! أنا **${nameAr}**، المساعد الذكي بتاع يوسف ${emoji}\nبكلمك **مصري** و**إنجليزي** و**ألماني**، وكمان أقدر أدورلك **ع النت** لو احتجت أي معلومة!\n\nاسألني أي حاجة عن **خبرة يوسف المهنية والتطوعية**، **تدريبات BA ICT و NTI**، **كل الـ 15 ريبو ع GitHub**، أو **التواصل معاه**!`,
      actions: [
        { label: 'شوف الـ 15 مشروع', type: 'scroll', target: 'projects' },
        { label: 'تواصل معاه', type: 'scroll', target: 'contact' },
      ],
      followUps: ['احكيلي عن تدريب WARC و Spark', 'إيه خبرته المهنية؟', 'Sprichst du Deutsch?'],
    };
  }
  if (lang === 'de') {
    return {
      id: `welcome-de-${persona}`,
      sender: 'bot',
      lang: 'de',
      source: 'local',
      text: `Hallo! Ich bin **${nameEn}**, Youssefs smarter Portfolio-Assistent ${emoji}\nIch spreche **Deutsch**, **Englisch** und **Ägyptisch-Arabisch (مصري)** – und suche bei Bedarf live im **Internet**!\n\nFrag mich alles über Youssefs **Berufserfahrung**, **Ehrenamt (OREC 2026 Head Judge)**, **Big-Data-Praktika (BA ICT & NTI)**, alle **15 GitHub-Repos** oder **Kontakt**!`,
      actions: [
        { label: '15 Projekte ansehen', type: 'scroll', target: 'projects' },
        { label: 'Kontakt', type: 'scroll', target: 'contact' },
      ],
      followUps: ['Erzähl vom WARC/Spark-Praktikum', 'Berufserfahrung', 'كلمني مصري'],
    };
  }
  return {
    id: `welcome-en-${persona}`,
    sender: 'bot',
    lang: 'en',
    source: 'local',
    text: `Hey! I'm **${nameEn}**, Youssef's smart portfolio assistant ${emoji}\nI speak **English**, **Egyptian Arabic (مصري)**, and **German (Deutsch)** — and I can **search the live internet** whenever you need extra info!\n\nAsk me about Youssef's **Professional & Volunteering roles**, **BA ICT (WARC/Spark) & NTI internships**, all **15 public GitHub repos**, **skills**, or **contact info**!`,
    actions: [
      { label: 'Explore 15 Repos', type: 'scroll', target: 'projects' },
      { label: 'Connect', type: 'scroll', target: 'contact' },
    ],
    followUps: ['Professional experience', 'BA ICT WARC internship', 'كلمني مصري'],
  };
}

export const WELCOME_MESSAGE = getWelcomeMessage('en');

// -------- Grounded Portfolio Data (mirrors Home, About, Resume, Contact) --------

const LINKS = {
  github: 'https://github.com/Y1522',
  linkedin:
    'https://www.linkedin.com/in/youssef-sayed-1459362b6?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
  facebook: 'https://www.facebook.com/profile.php?id=100046510189783',
  whatsapp: 'https://wa.me/201204385018',
  email: 'mailto:youssefssayed5@gmail.com',
};

const PROJECTS = [
  {
    id: 'project_weather',
    name: 'WeatherPulse-DataScience',
    category: 'dataScience',
    url: 'https://github.com/Y1522/WeatherPulse-DataScience',
    tech: ['Python', 'Data Science', 'Machine Learning', 'Data Visualization', 'NOAA'],
    keywords: ['weatherpulse', 'weather', 'noaa', 'forecast', 'طقس', 'الطقس', 'ويذر', 'wetter', 'vorhersage'],
    summary: {
      en: '**WeatherPulse-DataScience** 🌦️\nA complete data science pipeline for weather analytics using **NOAA data** — including data acquisition, preprocessing, EDA, visualization, and machine learning forecasting.\n\n• **Tech:** Python, Data Science, Machine Learning, Data Visualization',
      ar: '**WeatherPulse-DataScience** 🌦️\nده بايبلاين داتا ساينس كامل لتحليل الطقس باستخدام **بيانات NOAA** — بيبدأ من تجميع البيانات والتنضيف، للتحليل الاستكشافي (EDA)، والفيجواليزيشن، لحد التنبؤ بالـ Machine Learning.\n\n• **التقنيات:** Python, Data Science, Machine Learning, Data Visualization',
      de: '**WeatherPulse-DataScience** 🌦️\nEine vollständige Data-Science-Pipeline für Wetteranalysen mit **NOAA-Daten** – von Datenerfassung, Vorverarbeitung und EDA bis zu Visualisierung und ML-Prognosen.\n\n• **Tech:** Python, Data Science, Machine Learning, Datenvisualisierung',
    },
  },
  {
    id: 'project_cardio',
    name: 'cardio-risk-analysis',
    category: 'dataScience',
    url: 'https://github.com/Y1522/cardio-risk-analysis',
    tech: ['Python', 'Logistic Regression', 'K-Medoids', 'Scikit-learn', 'Pandas', 'Matplotlib'],
    keywords: ['cardio', 'heart', 'health', 'kmedoids', 'clustering', 'logistic', 'قلب', 'صحه', 'كارديو', 'herz', 'gesundheit'],
    summary: {
      en: '**cardio-risk-analysis** ❤️‍🩹\nData mining & ML project analyzing cardiovascular health using preprocessing, feature scaling, **K-Medoids clustering**, and **logistic regression** to uncover patterns and predict health risks.\n\n• **Tech:** Python, Scikit-learn, Pandas, Matplotlib, K-Medoids',
      ar: '**cardio-risk-analysis** ❤️‍🩹\nمشروع داتا ماينينج و ML بيحلل صحة القلب والأوعية الدموية باستخدام تنضيف البيانات، الـ Feature Scaling، وتجميع **K-Medoids** مع **Logistic Regression** عشان يكتشف الأنماط ويتوقع المخاطر.\n\n• **التقنيات:** Python, Scikit-learn, Pandas, Matplotlib, K-Medoids',
      de: '**cardio-risk-analysis** ❤️‍🩹\nData-Mining- und ML-Projekt zur Analyse kardiovaskulärer Risiken mit Vorverarbeitung, Feature Scaling, **K-Medoids-Clustering** und **logistischer Regression**.\n\n• **Tech:** Python, Scikit-learn, Pandas, Matplotlib, K-Medoids',
    },
  },
  {
    id: 'project_car',
    name: 'car-price-prediction-sas',
    category: 'dataScience',
    url: 'https://github.com/Y1522/car-price-prediction-sas',
    tech: ['SAS', 'Data Science', 'Feature Engineering', 'Regression', 'Multinomial Logistic'],
    keywords: ['carprice', 'car', 'used', 'sas', 'multinomial', 'عربيه', 'عربيات', 'سيارات', 'auto', 'autopreis'],
    summary: {
      en: '**car-price-prediction-sas** 🚗\nEnd-to-end **SAS** data science and machine learning project for used car price prediction and category classification using preprocessing, feature engineering, regression, and multinomial logistic models.',
      ar: '**car-price-prediction-sas** 🚗\nمشروع داتا ساينس و ML كامل بـ **SAS** لتوقع أسعار العربيات المستعملة وتصنيف فئاتها السعرية باستخدام الـ Regression و Multinomial Logistic Models.',
      de: '**car-price-prediction-sas** 🚗\nEnd-to-End **SAS**-Projekt zur Preisprognose und Kategorisierung von Gebrauchtwagen mit Feature Engineering, Regression und multinomialen logistischen Modellen.',
    },
  },
  {
    id: 'project_puzzle',
    name: 'AI-vs-Human-Puzzle',
    category: 'machineLearning',
    url: 'https://github.com/Y1522/AI-vs-Human-Puzzle',
    tech: ['Python', 'Tkinter', 'A*', 'BFS'],
    keywords: ['puzzle', '8puzzle', 'aivshuman', 'bfs', 'tkinter', 'astar', 'لغز', 'بازل', 'لعبه', 'raetsel', 'spiel'],
    summary: {
      en: '**AI-vs-Human-Puzzle** 🧩\nInteractive 8-puzzle game built with **Python & Tkinter**, featuring AI-powered solving using **A\\*** and **BFS** search algorithms. Play yourself, watch the AI solve in real time, or race against it!',
      ar: '**AI-vs-Human-Puzzle** 🧩\nلعبة 8-puzzle تفاعلية مبنية بـ **Python & Tkinter**، فيها ذكاء اصطناعي بيحل البازل بخوارزميات **A\\*** و **BFS**. تقدر تلعب بنفسك، تتفرج على الـ AI وهو بيحل لايف، أو تتسابق معاه!',
      de: '**AI-vs-Human-Puzzle** 🧩\nInteraktives 8-Puzzle-Spiel in **Python & Tkinter** mit KI-Lösung per **A\\*** und **BFS**. Spiele selbst, schau der KI in Echtzeit zu oder tritt im Rennmodus gegen sie an!',
    },
  },
  {
    id: 'project_housing',
    name: 'housing-price-regression',
    category: 'machineLearning',
    url: 'https://github.com/Y1522/housing-price-regression',
    tech: ['Python', 'Linear Regression', 'Pandas', 'Matplotlib'],
    keywords: ['housing', 'california', 'house', 'regression', 'بيوت', 'عقارات', 'اسكان', 'immobilien', 'hauspreis'],
    summary: {
      en: '**housing-price-regression** 🏠\nML regression project analyzing the **California Housing** dataset using EDA, preprocessing, feature engineering, and linear regression to predict house prices.\n\n• **Tech:** Python, Linear Regression, Pandas, Matplotlib',
      ar: '**housing-price-regression** 🏠\nمشروع Machine Learning بيحلل بيانات **California Housing** باستخدام الـ EDA والـ Feature Engineering و Linear Regression لتوقع أسعار البيوت.\n\n• **التقنيات:** Python, Linear Regression, Pandas, Matplotlib',
      de: '**housing-price-regression** 🏠\nML-Regressionsprojekt zum **California-Housing**-Datensatz mit EDA, Feature Engineering und linearer Regression zur Hauspreisprognose.\n\n• **Tech:** Python, Linear Regression, Pandas, Matplotlib',
    },
  },
  {
    id: 'project_festivity',
    name: 'Science_Festivity-25',
    category: 'web',
    url: 'https://github.com/Y1522/Science_Festivity-25',
    tech: ['HTML', 'CSS', 'JavaScript', 'Firebase Hosting'],
    keywords: ['festivity', 'sciencefestivity', 'golden', 'arab', 'firebase', 'فيستيفيتي', 'احتفاليه', 'علماء', 'fest'],
    summary: {
      en: '**Science_Festivity-25** 🌍\nInteractive educational website for Science Festivity 2025 showcasing Arab scientists during the Golden Age of Islam — with multilingual support, educational games, an AI chatbot, and an interactive map.\n• *Note: Optimized for mobile users only.*\n• **Tech:** HTML, CSS, JavaScript, Firebase Hosting',
      ar: '**Science_Festivity-25** 🌍\nموقع تعليمي تفاعلي اتعمل لـ Science Festivity 2025 بيعرض إنجازات العلماء العرب في العصر الذهبي للإسلام — فيه أكتر من لغة، ألعاب تعليمية، شات بوت AI، وخريطة تفاعلية.\n• *ملاحظة: الموقع متصمم للموبايل بس.*\n• **التقنيات:** HTML, CSS, JavaScript, Firebase Hosting',
      de: '**Science_Festivity-25** 🌍\nInteraktive Lernwebsite für Science Festivity 2025 über arabische Gelehrte im Goldenen Zeitalter – mehrsprachig, mit Lernspielen, KI-Chatbot und interaktiver Karte.\n• *Hinweis: Nur für mobile Geräte optimiert.*\n• **Tech:** HTML, CSS, JavaScript, Firebase Hosting',
    },
  },
  {
    id: 'project_portfolio',
    name: 'YoussefPortfolio',
    category: 'web',
    url: 'https://github.com/Y1522/YoussefPortfolio',
    tech: ['React', 'Three.js', 'Framer Motion', 'Styled Components', 'JavaScript'],
    keywords: ['portfolio', 'website', 'site', 'youssefportfolio', 'بورتفوليو', 'موقع', 'portfolioseite'],
    summary: {
      en: '**YoussefPortfolio** 🌌\nThis very site — built with **React 18**, **Three.js** (3D starfield & 3D Beary!), **Framer Motion**, and **Styled Components**, featuring live GitHub sync and a multilingual AI assistant.\n• **Live Demo:** https://youssefcv1-1.vercel.app',
      ar: '**YoussefPortfolio** 🌌\nالموقع اللي إنت عليه دلوقتي! مبني بـ **React 18**، **Three.js** (نجوم 3D وبيري 3D!)، **Framer Motion**، و **Styled Components** — وفيه مزامنة لايف مع GitHub ومساعد AI بيكلمك 3 لغات!\n• **لايف:** https://youssefcv1-1.vercel.app',
      de: '**YoussefPortfolio** 🌌\nGenau diese Seite – gebaut mit **React 18**, **Three.js** (3D-Sternenhimmel & 3D-Beary!), **Framer Motion** und **Styled Components**, mit Live-GitHub-Sync & mehrsprachiger KI.\n• **Live:** https://youssefcv1-1.vercel.app',
    },
  },
  {
    id: 'project_flight',
    name: 'Flight-reservation-system-with-GUI-and-DataBase',
    category: 'systems',
    url: 'https://github.com/Y1522/Flight-reservation-system-with-GUI-and-DataBase',
    tech: ['Java', 'GUI', 'Database', 'OOP'],
    keywords: ['flight', 'reservation', 'booking', 'database', 'طيران', 'حجز', 'جافا', 'flug', 'reservierung'],
    summary: {
      en: '**Flight-reservation-system-with-GUI-and-DataBase** ✈️\nA fully functional **Java** flight reservation desktop application with a professional GUI and relational database integration for flights, passengers, and bookings.',
      ar: '**Flight-reservation-system-with-GUI-and-DataBase** ✈️\nنظام حجز طيران كامل بـ **Java** بواجهة رسومية احترافية وقاعدة بيانات لإدارة الرحلات والركاب والحجوزات.',
      de: '**Flight-reservation-system-with-GUI-and-DataBase** ✈️\nVoll funktionsfähiges **Java**-Flugbuchungssystem mit GUI und Datenbank-Anbindung für Flüge, Passagiere und Buchungen.',
    },
  },
  {
    id: 'project_geocentric',
    name: 'Geocentric-Universe',
    category: 'web',
    url: 'https://github.com/Y1522/Geocentric-Universe',
    tech: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    keywords: ['geocentric', 'universe', 'astronomy', 'planet', 'فلك', 'كون', 'universum', 'astronomie'],
    summary: {
      en: '**Geocentric-Universe** 🪐\nInteractive astronomical visualization of the universe paired with a small educational game.\n• **Live Demo:** https://geocentric-universe.vercel.app',
      ar: '**Geocentric-Universe** 🪐\nتصور فلكي تفاعلي للكون مع لعبة تعليمية صغيرة.\n• **لايف:** https://geocentric-universe.vercel.app',
      de: '**Geocentric-Universe** 🪐\nInteraktive astronomische Visualisierung des Universums mit kleinem Lernspiel.\n• **Live:** https://geocentric-universe.vercel.app',
    },
  },
  {
    id: 'project_fireworks',
    name: 'Fireworks',
    category: 'web',
    url: 'https://github.com/Y1522/Fireworks',
    tech: ['JavaScript', 'HTML5 Canvas', 'Physics'],
    keywords: ['fireworks', 'canvas', 'العاب ناريه', 'feuerwerk'],
    summary: {
      en: '**Fireworks** 🎆\nInteractive fireworks display with HTML5 Canvas, realistic physics, and customizable visual effects.\n• **Live Demo:** https://fireworks-delta.vercel.app',
      ar: '**Fireworks** 🎆\nعرض ألعاب نارية تفاعلي بـ HTML5 Canvas مع فيزياء واقعية وتأثيرات قابلة للتخصيص.\n• **لايف:** https://fireworks-delta.vercel.app',
      de: '**Fireworks** 🎆\nInteraktives Feuerwerk mit HTML5 Canvas, realistischer Physik und anpassbaren Effekten.\n• **Live:** https://fireworks-delta.vercel.app',
    },
  },
  {
    id: 'project_pomodoro',
    name: 'Pomodoro-Timer',
    category: 'web',
    url: 'https://github.com/Y1522/Pomodoro-Timer',
    tech: ['HTML', 'CSS', 'JavaScript'],
    keywords: ['pomodoro', 'timer', 'focus', 'بومودورو', 'تايمر'],
    summary: {
      en: '**Pomodoro-Timer** ⏱️\nFocus & productivity Pomodoro timer web app for structured work and break cycles.\n• **Live Demo:** https://pomodoro-timer-one-snowy.vercel.app',
      ar: '**Pomodoro-Timer** ⏱️\nتطبيق تايمر بومودورو للتركيز والإنتاجية وتنظيم وقت الشغل والراحة.\n• **لايف:** https://pomodoro-timer-one-snowy.vercel.app',
      de: '**Pomodoro-Timer** ⏱️\nFokus- und Produktivitäts-App nach der Pomodoro-Technik.\n• **Live:** https://pomodoro-timer-one-snowy.vercel.app',
    },
  },
  {
    id: 'project_shooting_stars',
    name: 'Shooting-stars',
    category: 'web',
    url: 'https://github.com/Y1522/Shooting-stars',
    tech: ['CSS', 'HTML', 'Animation'],
    keywords: ['shooting stars', 'meteors', 'نجوم', 'شهب', 'sternschnuppen'],
    summary: {
      en: '**Shooting-stars** 🌠\nInteractive cosmic shooting stars animation experience.\n• **Live Demo:** https://shooting-stars-seven.vercel.app',
      ar: '**Shooting-stars** 🌠\nتجربة تفاعلية جميلة لنجوم وشهب متحركة في الفضاء.\n• **لايف:** https://shooting-stars-seven.vercel.app',
      de: '**Shooting-stars** 🌠\nInteraktive Sternschnuppen-Animation.\n• **Live:** https://shooting-stars-seven.vercel.app',
    },
  },
  {
    id: 'project_pingpong',
    name: 'Pingpong_Game',
    category: 'web',
    url: 'https://github.com/Y1522/Pingpong_Game',
    tech: ['JavaScript', 'HTML', 'CSS'],
    keywords: ['pingpong', 'ping pong', 'tennis', 'بينج بونج', 'تنس', 'tischtennis'],
    summary: {
      en: '**Pingpong_Game** 🏓\nClassic browser Ping Pong game built with HTML, CSS & JavaScript against a computer opponent.\n• **Live Demo:** https://pingpong-game-gules.vercel.app',
      ar: '**Pingpong_Game** 🏓\nلعبة بينج بونج كلاسيكية بالمتصفح ضد الكمبيوتر، مبنية بـ HTML و CSS و JavaScript.\n• **لايف:** https://pingpong-game-gules.vercel.app',
      de: '**Pingpong_Game** 🏓\nKlassisches Ping-Pong-Browserspiel gegen den Computer (HTML, CSS & JS).\n• **Live:** https://pingpong-game-gules.vercel.app',
    },
  },
  {
    id: 'project_ecommerce',
    name: 'E-commerce-website',
    category: 'web',
    url: 'https://github.com/Y1522/E-commerce-website',
    tech: ['Web', 'GitHub Fork'],
    keywords: ['ecommerce', 'e-commerce', 'shop', 'متجر', 'اونلاين شوب', 'onlineshop'],
    summary: {
      en: '**E-commerce-website** *(GitHub Fork)* 🛒\nPublic forked repository on Youssef\'s GitHub exploring e-commerce storefront development.',
      ar: '**E-commerce-website** *(Fork ع GitHub)* 🛒\nريبو عامة متعملها Fork على حساب يوسف لتجربة وتطوير متاجر إلكترونية.',
      de: '**E-commerce-website** *(GitHub-Fork)* 🛒\nÖffentlicher Fork auf Youssefs GitHub rund um E-Commerce-Webentwicklung.',
    },
  },
];

// -------- Text Normalization & Fuzzy Matching --------

function normalizeText(text) {
  return (text || '')
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '') // Arabic tashkeel
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^\p{L}\p{N}\s*+#]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function editDistance(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 99;
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[a.length][b.length];
}

function hasFuzzyToken(tokens, target) {
  if (target.length < 4) return tokens.includes(target);
  const maxDist = target.length >= 7 ? 2 : 1;
  return tokens.some((tok) => tok === target || (tok.length >= 4 && editDistance(tok, target) <= maxDist));
}

// -------- Language Detection & Explicit Switch --------

const FRANCO_RE =
  /\b(ezay\w*|ezayak|3amel|meen|feen|shoghl\w*|5ebra\w*|khebra\w*|masharee3\w*|mashro3\w*|maharat\w*|ta3leem\w*|tawasol\w*|rakam\w*|bta3\w*|ya3ni|hwa|hya|ana|enta|mosh|3awz|3ayz|awel|a5er|akher|gaw|elgaw|eb7as|dawer|shokran|teslam|salaam|marhaba|habibi|koll|haga|7aga|bardo|kaman|leh|ezzay|tayeb|tammam)\b/i;

const GERMAN_RE =
  /[äöüß]|\b(hallo|guten|moin|servus|wer|was|wie|wo|wann|warum|kannst|erzaehl\w*|erzahl\w*|ueber|uber|seine[nr]?|sein|projekte[n]?|\w*erfahrung\w*|faehigkeit\w*|fahigkeit\w*|kontakt\w*|ausbildung|studium|studiert|danke|bitte|sprich\w*|deutsch\w*|wetter|suche\w*|recherchier\w*|robotik|aktuell\w*|neueste[nr]?|arbeit\w*|lebenslauf|schule|uni|und|oder|nicht|ich|du|mir|ihm|gibt|zeig\w*|wohin|heute|uhrzeit|datum|tschues\w*|tschus\w*|bis\s+bald)\b/i;

const ENGLISH_RE =
  /\b(hi|hello|hey|who|what|where|when|why|how|tell|show|give|search|find|about|projects?|experience|education|contact|email|phone|whatsapp|weather|latest|robotics?|portfolio|thank|thanks|please|speak|english|time|date|summary|pitch|compare|hire|best|highest|many|more|link|tech|stack|built|code)\b/i;

function detectExplicitSwitch(raw) {
  const n = normalizeText(raw);
  if (
    /\b(speak|talk|switch to|use|reply in|answer in)\s+(arabic|egyptian|masri|masry)\b/i.test(n) ||
    /\bdo you speak\s+(arabic|egyptian|masri)\b/i.test(n) ||
    (/((كلمني|اتكلم|بتتكلم|احكيلي|رد|جاوب|غير اللغه|بالعربي|بالمصري|مصري).*(عربي|مصري)|(عربي|مصري).*(كلمني|اتكلم|بتتكلم|احكي|رد|جاوب))/.test(n) && n.split(' ').length <= 6) ||
    /^(مصري|عربي|egyptian|arabic|masri)$/i.test(n) ||
    /\b(sprich\w*|wechsel\w*\s+(zu|auf)|antworte\s+auf).*(arabisch|aegyptisch)\b/i.test(n)
  ) {
    return 'ar';
  }
  if (
    /\b(speak|talk|switch to|use|reply in|answer in)\s+(german|deutsch)\b/i.test(n) ||
    /\bdo you speak\s+(german|deutsch)\b/i.test(n) ||
    /\b(sprich\w*|wechsel\w*\s+(zu|auf)|antworte\s+auf|auf)(\s+du)?\s+deutsch\b/i.test(n) ||
    /^(deutsch|german|الماني|بالالماني)$/i.test(n) ||
    /(كلمني|اتكلم|بتتكلم|رد|جاوب).*(الماني|deutsch)/i.test(n)
  ) {
    return 'de';
  }
  if (
    /\b(speak|talk|switch to|use|reply in|answer in)\s+(english|inglish)\b/i.test(n) ||
    /\bdo you speak\s+english\b/i.test(n) ||
    /\b(sprich\w*|wechsel\w*\s+(zu|auf)|antworte\s+auf)(\s+du)?\s+englisch\b/i.test(n) ||
    /^(english|englisch|انجليزي|بالانجليزي)$/i.test(n) ||
    /(كلمني|اتكلم|بتتكلم|رد|جاوب).*(انجليزي|english)/i.test(n)
  ) {
    return 'en';
  }
  return null;
}

export function detectLanguage(raw, fallbackLang = 'en') {
  const s = (raw || '').trim();
  if (!s) return fallbackLang;

  const explicit = detectExplicitSwitch(s);
  if (explicit) return explicit;

  if (/[\u0600-\u06FF]/.test(s)) return 'ar';
  if (FRANCO_RE.test(s)) return 'ar';

  const hasGerman = GERMAN_RE.test(s);
  const hasEnglish = ENGLISH_RE.test(s);

  if (hasGerman && !hasEnglish) return 'de';
  if (hasGerman && hasEnglish) {
    // Disambiguate short mixed prompts by counting hits
    const deHits = (s.match(new RegExp(GERMAN_RE.source, 'gi')) || []).length;
    const enHits = (s.match(new RegExp(ENGLISH_RE.source, 'gi')) || []).length;
    return deHits >= enHits ? 'de' : 'en';
  }
  if (hasEnglish) return 'en';
  return fallbackLang;
}

// -------- Safe Simple Math Evaluator (no eval / Function) --------

function tryEvaluateMath(raw) {
  const cleaned = (raw || '')
    .toLowerCase()
    .replace(/^(what is|whats|calculate|calc|compute|احسب|كام|كم|wie viel ist|berechne|rechne)\s*/i, '')
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/[=?؟]/g, '')
    .trim();

  if (!/^[\d\s+\-*/().]+$/.test(cleaned)) return null;
  if (!/[+\-*/]/.test(cleaned)) return null;
  if (cleaned.length > 60) return null;

  const tokens = cleaned.match(/\d+(\.\d+)?|[+\-*/()]/g);
  if (!tokens) return null;

  let pos = 0;
  const parseExpr = () => {
    let left = parseTerm();
    while (tokens[pos] === '+' || tokens[pos] === '-') {
      const op = tokens[pos++];
      const right = parseTerm();
      left = op === '+' ? left + right : left - right;
    }
    return left;
  };
  const parseTerm = () => {
    let left = parseFactor();
    while (tokens[pos] === '*' || tokens[pos] === '/') {
      const op = tokens[pos++];
      const right = parseFactor();
      if (op === '/' && right === 0) return NaN;
      left = op === '*' ? left * right : left / right;
    }
    return left;
  };
  const parseFactor = () => {
    if (tokens[pos] === '(') {
      pos++;
      const val = parseExpr();
      if (tokens[pos] === ')') pos++;
      return val;
    }
    if (tokens[pos] === '-') {
      pos++;
      return -parseFactor();
    }
    const num = parseFloat(tokens[pos++]);
    return Number.isFinite(num) ? num : NaN;
  };

  const result = parseExpr();
  if (pos !== tokens.length || !Number.isFinite(result)) return null;
  return { expr: cleaned, result: Number(result.toFixed(6)) };
}

// -------- Localized Templates --------

const label = (lang, en, ar, de) => (lang === 'ar' ? ar : lang === 'de' ? de : en);

function buildProjectReply(proj, lang) {
  return {
    text: proj.summary[lang] || proj.summary.en,
    actions: [
      { label: label(lang, 'View on GitHub ↗', 'شوف ع GitHub ↗', 'Auf GitHub ↗'), type: 'link', url: proj.url },
      { label: label(lang, 'All Projects', 'كل المشاريع', 'Alle Projekte'), type: 'scroll', target: 'projects' },
    ],
    followUps: label(
      lang,
      ['What tech does it use?', 'Other projects', 'How to contact him?'],
      ['بيستخدم تقنيات إيه؟', 'وريني مشاريع تانية', 'إزاي أتواصل معاه؟'],
      ['Welche Tech nutzt es?', 'Andere Projekte', 'Kontakt']
    ),
    source: 'local',
    context: { lastProjectId: proj.id, lastTopic: 'project' },
  };
}

function buildFilteredProjectsReply(techName, matches, lang) {
  const list = matches.map((p) => `• **${p.name}** (${p.tech.slice(0, 3).join(', ')})`).join('\n');
  const text =
    lang === 'ar'
      ? `دي المشاريع اللي يوسف استخدم فيها **${techName}** (${matches.length}):\n\n${list}`
      : lang === 'de'
      ? `Diese Projekte von Youssef nutzen **${techName}** (${matches.length}):\n\n${list}`
      : `These featured projects use **${techName}** (${matches.length}):\n\n${list}`;

  return {
    text,
    actions: [
      { label: label(lang, 'Explore Projects', 'افتح المشاريع', 'Projekte öffnen'), type: 'scroll', target: 'projects' },
      ...matches.slice(0, 2).map((p) => ({ label: `${p.name} ↗`, type: 'link', url: p.url })),
    ],
    followUps: matches.slice(0, 2).map((p) =>
      lang === 'ar' ? `احكيلي عن ${p.name}` : lang === 'de' ? `Erzähl von ${p.name}` : `Tell me about ${p.name}`
    ),
    source: 'local',
    context: { lastProjectId: matches[0]?.id || null, lastTopic: 'projects' },
  };
}

// -------- Main Analyzer & Router --------

export function analyzeQuery(rawInput, { langMode = 'auto', currentLang = 'en', context = {}, forceWeb = false } = {}) {
  const raw = (rawInput || '').trim();
  const norm = normalizeText(raw);
  const tokens = norm.split(' ').filter(Boolean);

  // Resolve active language (Auto detects per message; explicit switch overrides)
  const explicitSwitch = detectExplicitSwitch(raw);
  const lang = explicitSwitch || (langMode === 'auto' ? detectLanguage(raw, currentLang) : langMode);

  if (!raw) {
    return {
      type: 'local',
      lang,
      reply: {
        text: label(
          lang,
          'Ask me anything about Youssef — or ask a general question and I can search the web! 🌐',
          'اسألني أي حاجة عن يوسف — أو أي سؤال عام وهجيبهولك من النت! 🌐',
          'Frag mich alles über Youssef – oder stell eine allgemeine Frage für die Websuche! 🌐'
        ),
        followUps: UI_TEXT[lang].quickPrompts.slice(0, 3),
        source: 'local',
      },
      context,
    };
  }

  // 1. Explicit language switch (short pure command)
  if (explicitSwitch && tokens.length <= 5) {
    return {
      type: 'local',
      lang: explicitSwitch,
      reply: {
        text:
          explicitSwitch === 'ar'
            ? "من عيوني يا فندم! 🇪🇬 هكلمك دلوقتي **بالمصري**. تحب تسألني إيه عن يوسف أو أدورلك على إيه ع النت؟"
            : explicitSwitch === 'de'
            ? "Sehr gerne! 🇩🇪 Ich antworte dir ab jetzt auf **Deutsch**. Was möchtest du über Youssef wissen?"
            : "You got it! 🇬🇧 Switching to **English**. What would you like to know about Youssef?",
        followUps: UI_TEXT[explicitSwitch].quickPrompts.slice(0, 3),
        source: 'local',
      },
      context,
    };
  }

  // 2. Forced Web Search toggle bypasses local intents
  if (forceWeb) {
    return { type: 'web', lang, searchQuery: raw, context };
  }

  // 3. Safe quick math
  const mathRes = tryEvaluateMath(raw);
  if (mathRes) {
    return {
      type: 'local',
      lang,
      reply: {
        text: label(
          lang,
          `🧮 \`${mathRes.expr}\` = **${mathRes.result}**`,
          `🧮 حسبتهالك علطول: \`${mathRes.expr}\` = **${mathRes.result}**`,
          `🧮 Schnell ausgerechnet: \`${mathRes.expr}\` = **${mathRes.result}**`
        ),
        source: 'local',
      },
      context,
    };
  }

  // 4. Date / Time
  if (
    /\b(what time|current time|time now|today'?s? date|what date|what day|uhrzeit|datum|welcher tag|wie spaet)\b/i.test(norm) ||
    /(الساعه كام|الوقت كام|التاريخ كام|تاريخ النهارده|النهارده كام)/.test(norm)
  ) {
    const now = new Date();
    const formatted = now.toLocaleString(VOICE_LOCALES[lang], {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
    return {
      type: 'local',
      lang,
      reply: {
        text: label(
          lang,
          `🕒 Right now it's **${formatted}**`,
          `🕒 دلوقتي الساعة / التاريخ: **${formatted}**`,
          `🕒 Aktuell ist es **${formatted}**`
        ),
        source: 'local',
      },
      context,
    };
  }

  // 5. Explicit web search requests ("search for ...", "ابحث عن ...", "suche nach ...")
  const explicitWebRe =
    /^(please\s+)?(search|google|look\s*up|find|web\s*search)(\s+(for|about|up))?\s+|^(ابحث|دور|سرش)\s+(عن|علي|على)|^(bitte\s+)?(suche|recherchiere|google)\s+(nach|ueber|uber)?/i;
  if (explicitWebRe.test(raw) && !/\b(youssef|يوسف)\b/i.test(norm)) {
    return { type: 'web', lang, searchQuery: raw, context };
  }

  // 6. Live Weather intent (Open-Meteo)
  const weatherTrigger =
    /\b(weather|temperature|temp|elgaw|gaw|wetter|temperatur)\b|(طقس|الطقس|الجو|درجه\s*الحراره|حراره)/i.test(norm);
  const mentionsWeatherProject = /weatherpulse|pulse|noaa|pipeline|project|مشروع|projekt/i.test(norm);
  if (weatherTrigger && !mentionsWeatherProject) {
    const cityMatch = raw.match(
      /(?:\b(?:in|at|for|von)\s+|(?:في|بـ?)\s+)([\p{L}\s-]{2,28})/iu
    );
    let city = (cityMatch ? cityMatch[1] : '')
      .replace(/[?!؟.,،]+$/g, '')
      .replace(/\b(now|today|right now|please|دلوقتي|النهارده|بليز|heute|gerade|bitte)\b/gi, '')
      .trim();
    if (!city || /alex|اسكندري|إسكندري|eskendr/i.test(city)) {
      city = 'Alexandria';
    }
    return { type: 'weather', lang, city, context };
  }

  // 7. Live GitHub stats / latest repos intent
  if (
    (/\b(latest|recent|live|newest|stars?|followers?|updated)\b/i.test(norm) &&
      /\b(github|repo|repos|repositories)\b/i.test(norm)) ||
    /\b(github\s+stats?|github\s+profile|how\s+many\s+repos?)\b/i.test(norm) ||
    /(اخر ريبو|احدث ريبو|ريبوز|جيت هاب مباشر|كام ريبو|عدد الريبو|فولورز|نجوم|حساب جيت هاب)/.test(norm) ||
    /\b(neueste|aktuelle|live|wie viele).*(github|repos?|repositories)\b/i.test(norm)
  ) {
    return { type: 'github_live', lang, context };
  }

  // 8. Follow-up memory resolution ("what tech does it use?", "link?", "طب واللينك؟", "und der Link?")
  if (context.lastProjectId) {
    const prevProj = PROJECTS.find((p) => p.id === context.lastProjectId);
    const isShortFollowUp = tokens.length <= 7;
    if (prevProj && isShortFollowUp) {
      if (/\b(link|url|repo|github)\b|لينك|رابط|جيت/.test(norm)) {
        return {
          type: 'local',
          lang,
          reply: {
            text: label(
              lang,
              `Here's the GitHub link for **${prevProj.name}**:\n${prevProj.url}`,
              `اتفضل لينك مشروع **${prevProj.name}** ع GitHub:\n${prevProj.url}`,
              `Hier ist der GitHub-Link zu **${prevProj.name}**:\n${prevProj.url}`
            ),
            actions: [{ label: `${prevProj.name} ↗`, type: 'link', url: prevProj.url }],
            source: 'local',
          },
          context,
        };
      }
      if (/\b(tech|stack|tools?|built|languages?|used|uses)\b|تقني|لغه|ادوات|تكنولوجي/.test(norm)) {
        return {
          type: 'local',
          lang,
          reply: {
            text: label(
              lang,
              `**${prevProj.name}** uses: **${prevProj.tech.join(', ')}**.`,
              `مشروع **${prevProj.name}** بيستخدم: **${prevProj.tech.join('، ')}**.`,
              `**${prevProj.name}** nutzt: **${prevProj.tech.join(', ')}**.`
            ),
            actions: [{ label: label(lang, 'View Repo ↗', 'افتح الريبو ↗', 'Repo öffnen ↗'), type: 'link', url: prevProj.url }],
            source: 'local',
          },
          context,
        };
      }
    }
  }

  // 9. Exact or fuzzy specific project lookup
  let bestProj = null;
  let bestProjScore = 0;
  for (const proj of PROJECTS) {
    let score = 0;
    const normName = normalizeText(proj.name).replace(/-/g, ' ');
    if (norm.includes(normName)) score += 10;
    for (const kw of proj.keywords) {
      const nkw = normalizeText(kw);
      if (norm.includes(nkw)) score += 5;
      else if (hasFuzzyToken(tokens, nkw)) score += 3;
    }
    if (score > bestProjScore) {
      bestProjScore = score;
      bestProj = proj;
    }
  }
  if (bestProj && bestProjScore >= 3 && !/^(what is|يعني ايه|was ist)\s+(weather|heart|car|housing|puzzle)\s*$/i.test(norm)) {
    return { type: 'local', lang, reply: buildProjectReply(bestProj, lang), context: { lastProjectId: bestProj.id, lastTopic: 'project' } };
  }

  // 10. Dynamic "which projects use <tech>?"
  if (/\b(project|projekte|مشاريع|مشاريعه|masharee3|built|uses?|nutzt|بيستخدم)\b/i.test(norm)) {
    const techQueries = [
      { key: 'Python', re: /\bpython\b|بايثون/i },
      { key: 'Machine Learning', re: /\b(ml|machine learning|ai)\b|ذكاء|تعلم الي/i },
      { key: 'SAS', re: /\bsas\b/i },
      { key: 'React', re: /\breact|three\.?js\b|رياكت/i },
      { key: 'Firebase', re: /\bfirebase|html|javascript\b|ويب/i },
      { key: 'A* / BFS', re: /\b(a\*|bfs|tkinter|puzzle)\b/i },
    ];
    for (const tq of techQueries) {
      if (tq.re.test(norm)) {
        const matches = PROJECTS.filter((p) => {
          if (tq.key === 'Machine Learning') {
            return ['dataScience', 'machineLearning'].includes(p.category);
          }
          if (tq.key === 'Firebase') {
            return p.category === 'web';
          }
          return p.tech.some((t) => normalizeText(t).includes(normalizeText(tq.key.split(' ')[0])));
        });
        if (matches.length > 0 && !(tq.key === 'Firebase' && /\b(all|كل|alle)\b/i.test(norm))) {
          return {
            type: 'local',
            lang,
            reply: buildFilteredProjectsReply(tq.key, matches, lang),
            context: { lastProjectId: matches[0].id, lastTopic: 'projects' },
          };
        }
      }
    }
  }

  // 11. General-knowledge web question detector (if clearly NOT asking about Youssef)
  const aboutYoussef = /\b(youssef|yusef|joseph|his|he|him|robo|beary|portfolio|nti|warc|orec|robocup|icom|innov)\b|يوسف|عنه|مشاريعه|مهاراته|خبراته|تعليمه|دراسته|تدريب|تواصل|روبو|بيري|\b(sein|seine|seinen|seiner|ihm|ihn)\b/i.test(norm);
  const isGeneralQuestion =
    /^(what('?s|\s+is|\s+are)|who('?s|\s+is|\s+was|\s+invented|\s+created)|explain|define|how\s+does|how\s+do|why\s+is|meaning\s+of)\b/i.test(norm) ||
    /^(يعني\s+ايه|ايه\s+هو|ايه\s+هي|مين\s+هو|مين\s+هي|اشرحلي|احكيلي\s+عن|قولي\s+عن)/.test(norm) ||
    /^(was\s+ist|was\s+sind|wer\s+ist|wer\s+war|wer\s+hat|wie\s+funktioniert|erklaer\w*)\b/i.test(norm);

  if (isGeneralQuestion && !aboutYoussef) {
    return { type: 'web', lang, searchQuery: raw, context };
  }

  // 12. Weighted portfolio intents (multilingual EN / Egyptian AR / DE + Franco + typos)
  // Note: detect explicit "no match" for pure weather/search phrases already handled above.
  const intentDefs = [
    {
      id: 'who_are_you',
      keywords: ['who are you', 'your name', 'are you ai', 'are you bot', 'beary', 'bear', 'مين انت', 'اسمك ايه', 'بيري', 'الدب', 'wer bist du', 'dein name', 'was kannst du', 'what can you do', 'بتعرف تعمل ايه', 'languages', 'لغات', 'sprachen'],
      scoreBonus: 3,
      build: () => ({
        text: label(
          lang,
          "I'm **Robo**, Youssef's smart portfolio assistant 🤖\n• I speak **English**, **Egyptian Arabic (مصري)**, and **German (Deutsch)**\n• I answer instantly about Youssef's **skills, projects, education & experience**\n• I can also **search the live web**, check **Youssef's live GitHub**, check **weather**, and solve quick math!\n• My friend **Beary** lives down in the **Connect** section 🐻",
          "أنا **روبو**، المساعد الذكي بتاع يوسف 🤖\n• بكلمك **مصري** و**إنجليزي** و**ألماني**\n• برد عليك فوري في كل حاجة تخص يوسف: **دراسته، خبراته، مشاريعه، مهاراته**\n• وكمان عندي **بحث مباشر ع النت**، وبجيبلك **آخر ريبوز GitHub**، و**الطقس** لايف!\n• وصاحبي **بيري الدب** قاعد تحت في قسم **Connect** 🐻",
          "Ich bin **Robo**, Youssefs smarter Portfolio-Assistent 🤖\n• Ich spreche **Deutsch**, **Englisch** und **Ägyptisch-Arabisch (مصري)**\n• Ich antworte sofort zu Youssefs **Skills, Projekten, Studium & Erfahrung**\n• Außerdem kann ich **live im Web suchen**, **Youssefs GitHub** abfragen, **Wetter** prüfen und rechnen!\n• Mein Freund **Beary** wartet unten im **Kontakt**-Bereich 🐻"
        ),
        actions: [{ label: label(lang, 'Say hi to Beary', 'روح لـ بيري', 'Zu Beary'), type: 'scroll', target: 'contact' }],
        followUps: UI_TEXT[lang].quickPrompts.slice(0, 3),
        source: 'local',
      }),
    },
    {
      id: 'stats',
      keywords: ['how many', 'stats', 'numbers', 'count', 'highest skill', 'strongest', 'top skill', 'كام مشروع', 'كام مهاره', 'احصائيات', 'اقوي مهاره', 'wie viele', 'zahlen', 'staerkste'],
      build: () => {
        return {
          text: label(
            lang,
            `Here are Youssef's verified numbers 📊:\n\n• **+2** Years Experience\n• **15** Public GitHub Repos (**8** with live Vercel demos!)\n• **20+** Total Projects Built\n• **3** Professional Roles (2 current, 1 completed) + **4** Volunteering Roles (through 2026)\n• **2** Big Data Internships (**BA ICT Section** & **NTI**)`,
            `دي أرقام يوسف المظبوطة 📊:\n\n• **+2** سنين خبرة\n• **15** ريبو عامة ع GitHub (**8** ليهم لايف ديمو!)\n• **+20** مشروع إجمالي\n• **3** أدوار مهنية (2 حاليين، 1 منتهي) + **4** أدوار تطوعية (لحد 2026)\n• **تدريبين Big Data** في **BA ICT Section** و **NTI**`,
            `Hier sind Youssefs Zahlen im Überblick 📊:\n\n• **+2** Jahre Erfahrung\n• **15** öffentliche GitHub-Repos (**8** mit Live-Demo!)\n• **20+** Projekte insgesamt\n• **3** berufliche Rollen (2 aktuell, 1 abgeschlossen) + **4** Ehrenämter (bis 2026)\n• **2** Big-Data-Praktika (**BA ICT Section** & **NTI**)`
          ),
          actions: [{ label: label(lang, 'View Projects', 'شوف المشاريع', 'Projekte ansehen'), type: 'scroll', target: 'projects' }],
          followUps: UI_TEXT[lang].quickPrompts.slice(1, 4),
          source: 'local',
        };
      },
    },
    {
      id: 'projects_all',
      keywords: ['projects', 'projcts', 'project', 'portfolio', 'repos', 'work built', 'مشاريع', 'مشاريعه', 'المشاريع', 'شغله', 'masharee3', 'mashro3', 'projekte', 'projekt', 'arbeiten'],
      build: () => ({
        text: label(
          lang,
          `ALL **15 public GitHub repos** from **@Y1522** are in the **My Projects** section (with **8 live Vercel demos**!) 🚀\n\n• **Data Science:** WeatherPulse-DataScience, cardio-risk-analysis, car-price-prediction-sas\n• **ML & AI:** AI-vs-Human-Puzzle, housing-price-regression\n• **Systems:** Flight-reservation-system-with-GUI-and-DataBase (Java)\n• **Web & Interactive:** Science_Festivity-25 *(mobile-only)*, YoussefPortfolio, Geocentric-Universe, Fireworks, Pomodoro-Timer, Shooting-stars, Pingpong_Game, E-commerce-website *(fork)*\n• **Profile:** Y1522`,
          `كل الـ **15 ريبو عامة** على حساب **@Y1522** معروضة في قسم **المشاريع** (وفيها **8 لايف ديمو** شغالين!) 🚀\n\n• **Data Science:** WeatherPulse-DataScience، cardio-risk-analysis، car-price-prediction-sas\n• **ML & AI:** AI-vs-Human-Puzzle، housing-price-regression\n• **Systems:** Flight-reservation-system-with-GUI-and-DataBase (Java)\n• **Web & Interactive:** Science_Festivity-25 *(موبايل بس)*، YoussefPortfolio، Geocentric-Universe، Fireworks، Pomodoro-Timer، Shooting-stars، Pingpong_Game، E-commerce-website *(fork)*\n• **Profile:** Y1522`,
          `Alle **15 öffentlichen GitHub-Repos** von **@Y1522** sind im Bereich **Projekte** (**8 mit Live-Demo**!) 🚀\n\n• **Data Science:** WeatherPulse-DataScience, cardio-risk-analysis, car-price-prediction-sas\n• **ML & AI:** AI-vs-Human-Puzzle, housing-price-regression\n• **Systems:** Flight-reservation-system-with-GUI-and-DataBase (Java)\n• **Web & Interactive:** Science_Festivity-25 *(nur mobil)*, YoussefPortfolio, Geocentric-Universe, Fireworks, Pomodoro-Timer, Shooting-stars, Pingpong_Game, E-commerce-website *(Fork)*\n• **Profile:** Y1522`
        ),
        actions: [
          { label: label(lang, 'Explore All 15 Repos', 'افتح كل المشاريع', 'Alle 15 Repos'), type: 'scroll', target: 'projects' },
          { label: 'GitHub ↗', type: 'link', url: LINKS.github },
        ],
        followUps: label(
          lang,
          ['WeatherPulse', 'Flight reservation system', 'Latest GitHub repos'],
          ['احكيلي عن WeatherPulse', 'نظام حجز الطيران', 'آخر ريبوز GitHub'],
          ['WeatherPulse', 'Flugbuchungssystem', 'Neueste GitHub-Repos']
        ),
        source: 'local',
      }),
    },
    {
      id: 'education',
      keywords: ['education', 'educaton', 'study', 'studying', 'university', 'college', 'faculty', 'alexandria university', 'degree', 'student', 'nti', 'ict', 'warc', 'chunking', 'multilingual', 'big data', 'hadoop', 'spark', 'pyspark', 'hdfs', 'intern', 'تعليم', 'دراسه', 'جامعه', 'كليه', 'سنه كام', 'تدريب', 'وارك', 'سبارك', 'ta3leem', 'ausbildung', 'studium', 'studiert', 'uni', 'hochschule', 'praktikum'],
      build: () => ({
        text: label(
          lang,
          "Youssef's **Education & Big Data Internships** 🎓:\n\n• **Alexandria University (2024 – Present)** — Year 3, **Faculty of Computers and Data Science** (CS, algorithms, DSA, ML & web technologies).\n• **Big Data Intern — NTI (2026 · Completed)** — Intensive track covering **Apache Hadoop (HDFS, MapReduce)**, **Apache Spark / PySpark**, ETL pipelines, partitioning & distributed analytics.\n• **Big Data Intern — ICT Section, Bibliotheca Alexandrina (2026 · Completed)** — Multilingual Big Data pipeline processing large-scale **WARC (Web ARChive)** files with **chunking**, parsing, preprocessing & **Apache Spark**!",
          "تعليم يوسف وتدريبات الـ Big Data 🎓:\n\n• **جامعة الإسكندرية (2024 – دلوقتي)** — سنة تالتة **كلية الحاسبات وعلوم البيانات** (CS، خوارزميات، DSA، ML وويب).\n• **متدرب Big Data — NTI (2026 · مكتمل)** — درس **Apache Hadoop (HDFS, MapReduce)**، **Apache Spark / PySpark**، تصميم **ETL Pipelines** ومعالجة البيانات الموزعة.\n• **متدرب Big Data — قطاع تكنولوجيا المعلومات (ICT Section)، مكتبة الإسكندرية (2026 · مكتمل)** — اشتغل على مشروع ضخم متعدد اللغات لملفات **WARC** باستخدام **Chunking** وتنضيف البيانات وتطبيقات **Apache Spark**!",
          "Youssefs **Studium & Big-Data-Praktika** 🎓:\n\n• **Alexandria University (2024 – heute)** – 3. Jahr, **Faculty of Computers and Data Science** (Informatik, Algorithmen, DSA, ML & Web).\n• **Big-Data-Praktikant — NTI (2026 · abgeschlossen)** – **Apache Hadoop (HDFS, MapReduce)**, **Apache Spark / PySpark**, ETL-Pipelines & verteilte Analysen.\n• **Big-Data-Praktikant — ICT Section, Bibliotheca Alexandrina (2026 · abgeschlossen)** – Mehrsprachiges Big-Data-Projekt mit **WARC-Dateien**, **Chunking**, Parsing & **Apache Spark**!"
        ),
        actions: [{ label: label(lang, 'View Education', 'شوف التعليم', 'Ausbildung ansehen'), type: 'scroll', target: 'education' }],
        followUps: UI_TEXT[lang].quickPrompts.slice(3, 6),
        source: 'local',
      }),
    },
    {
      id: 'robotics',
      keywords: ['robotics', 'robot', 'innov', 'mindstorm', 'arduino', 'iot', 'judge', 'head judge', 'mrc', 'orec', 'football', 'guins', 'robocup', 'fll', 'robofest', 'instructor', 'mentor', 'teach', 'روبوت', 'روبوتات', 'تحكيم', 'حكم', 'تدريس', 'انوف', 'robotik', 'lehrer', 'juror'],
      build: () => ({
        text: label(
          lang,
          "Youssef's **Robotics Roles** 🤖:\n\n• **Head Judge — OREC 2026 (Football Category)** & **Judge** across **MRC, OREC, Guins Cup & RoboCup** (2025–2026, Volunteering).\n• **Robotics Instructor — Innov Academy** *(Part-Time · 2026, 2 months · Completed)* — taught kids & teens robotics, AI, coding & IoT.\n• **Mentor — BA PSC (2023–2026)** — mentored **FLL Challenge** & **Robofest** teams.",
          "دور يوسف في الـ **Robotics** 🤖:\n\n• **Head Judge — OREC 2026 (فئة الفوتبول)** وكمان **حكم** في **MRC و OREC و Guins Cup و RoboCup** (2025–2026، تطوع).\n• **مدرب روبوتيكس — Innov Academy** *(بارت تايم · 2026 · شهرين، منتهي)* — علّم الطلاب روبوتيكس و AI وبرمجة و IoT.\n• **مينتور — مكتبة الإسكندرية (BA PSC، 2023–2026)** — درّب فرق **FLL Challenge** و **Robofest**.",
          "Youssefs **Robotik-Rollen** 🤖:\n\n• **Head Judge — OREC 2026 (Football-Kategorie)** & **Juror** bei **MRC, OREC, Guins Cup & RoboCup** (2025–2026, Ehrenamt).\n• **Robotik-Trainer — Innov Academy** *(Teilzeit · 2026 · 2 Monate, abgeschlossen)* – unterrichtete Robotik, KI, Coding & IoT.\n• **Mentor — BA PSC (2023–2026)** – betreute **FLL Challenge**- & **Robofest**-Teams."
        ),
        actions: [{ label: label(lang, 'View Experience', 'شوف الخبرات', 'Erfahrung ansehen'), type: 'scroll', target: 'experience' }],
        source: 'local',
      }),
    },
    {
      id: 'experience',
      keywords: ['experience', 'exprience', 'experiance', 'work', 'job', 'career', 'roles', 'resume', 'cv', 'volunteer', 'volunteering', 'professional', 'bibliotheca', 'psc', 'icom', 'techne', 'events specialist', 'organizer', 'خبره', 'خبرات', 'شغل', 'وظيفه', 'تطوع', 'مهني', 'مكتبه', 'ايكوم', 'تكني', '5ebra', 'shoghl', 'erfahrung', 'berufserfahrung', 'job', 'karriere', 'lebenslauf', 'ehrenamt'],
      build: () => ({
        text: label(
          lang,
          "**Professional Experience (3 roles):** 💼\n• **Events Specialist — BA PSC** *(Full-Time · 2026–Present)*\n• **IT & AV Organizer — Icom Group** *(Part-Time · 2026–Present)*\n• **Robotics Instructor — Innov Academy** *(Part-Time · 2026, 2 months · Completed)*\n\n**Volunteering Experience (4 roles, through 2026):** 🤝\n• **Head Judge (OREC 2026 Football) & Judge** — MRC, OREC, Guins Cup, RoboCup (2025–2026)\n• **IT Volunteer** — Techne Summit Alexandria (2025)\n• **Planetarium Science Center Volunteer** — BA (2023–2026)\n• **Children's Library Volunteer** — BA (2017–2026)",
          "**الخبرة المهنية (3 وظائف):** 💼\n• **Events Specialist — BA PSC** *(فول تايم · 2026–دلوقتي)*\n• **IT & AV Organizer — Icom Group** *(بارت تايم · 2026–دلوقتي)*\n• **Robotics Instructor — Innov Academy** *(بارت تايم · 2026 · شهرين، منتهي)*\n\n**الخبرة التطوعية (4 أدوار، لحد 2026):** 🤝\n• **Head Judge (OREC 2026 فوتبول) وحكم** — MRC، OREC، Guins Cup، RoboCup (2025–2026)\n• **IT Volunteer** — Techne Summit Alexandria (2025)\n• **متطوع القبة السماوية** — مكتبة الإسكندرية (2023–2026)\n• **متطوع مكتبة الطفل** — مكتبة الإسكندرية (2017–2026)",
          "**Berufserfahrung (3 Rollen):** 💼\n• **Events Specialist — BA PSC** *(Vollzeit · seit 2026)*\n• **IT & AV Organizer — Icom Group** *(Teilzeit · seit 2026)*\n• **Robotics Instructor — Innov Academy** *(Teilzeit · 2026, 2 Monate · abgeschlossen)*\n\n**Ehrenamt (4 Rollen, bis 2026):** 🤝\n• **Head Judge (OREC 2026 Football) & Juror** – MRC, OREC, Guins Cup, RoboCup (2025–2026)\n• **IT Volunteer** – Techne Summit Alexandria (2025)\n• **Planetarium Science Center** – BA (2023–2026)\n• **Kinderbibliothek** – BA (2017–2026)"
        ),
        actions: [{ label: label(lang, 'View Full Timeline', 'شوف التايم لاين', 'Zeitachse ansehen'), type: 'scroll', target: 'experience' }],
        followUps: UI_TEXT[lang].quickPrompts.slice(1, 3),
        source: 'local',
      }),
    },
    {
      id: 'skills',
      keywords: ['skills', 'skils', 'tech stack', 'languages', 'programming', 'coding', 'python', 'java', 'javascript', 'react', 'threejs', 'html', 'css', 'cpp', 'git', 'dsa', 'algorithms', 'problem solving', 'مهارات', 'لغات برمجه', 'برمجه', 'بايثون', 'تقنيات', 'maharat', 'faehigkeiten', 'fahigkeiten', 'kenntnisse', 'programmiersprachen'],
      build: () => ({
        text: label(
          lang,
          "Youssef's **Capability Matrix** (organized by domain — no arbitrary % bars!) ⚡:\n\n• **Data & Big Data:** Python, Pandas, NumPy, Apache Spark/PySpark, Hadoop/HDFS, WARC Chunking, Matplotlib, SAS\n• **AI, ML & CS:** Scikit-learn, Regression/Classification, K-Medoids, DSA, A\\*/BFS, Problem Solving\n• **Web & 3D:** React 18, Three.js, JS, TypeScript, HTML5/CSS3, Framer Motion, Styled Components, Firebase\n• **Robotics & IT/AV:** LEGO Mindstorms, C++ (Arduino), IoT, Judging, Networking, AV Systems\n• **Workflow:** Git/GitHub, Java (GUI & DB), Tkinter, Vercel",
          "مصفوفة **مهارات يوسف** (متقسمة حسب المجال بشكل احترافي!) ⚡:\n\n• **داتا و Big Data:** Python، Pandas، NumPy، Apache Spark/PySpark، Hadoop/HDFS، WARC Chunking، Matplotlib، SAS\n• **AI & ML و CS:** Scikit-learn، Regression/Classification، K-Medoids، DSA، A\\*/BFS، Problem Solving\n• **ويب و 3D:** React 18، Three.js، JS، TypeScript، HTML5/CSS3، Framer Motion، Styled Components، Firebase\n• **روبوتيكس و IT/AV:** LEGO Mindstorms، C++ (Arduino)، IoT، تحكيم، شبكات، أنظمة AV\n• **سوفت وير:** Git/GitHub، Java (GUI & DB)، Tkinter، Vercel",
          "Youssefs **Skill-Matrix** nach Fachbereichen ⚡:\n\n• **Data & Big Data:** Python, Pandas, NumPy, Apache Spark/PySpark, Hadoop/HDFS, WARC-Chunking, Matplotlib, SAS\n• **KI, ML & Informatik:** Scikit-learn, Regression/Klassifikation, K-Medoids, DSA, A\\*/BFS, Problemlösung\n• **Web & 3D:** React 18, Three.js, JS, TypeScript, HTML5/CSS3, Framer Motion, Styled Components, Firebase\n• **Robotik & IT/AV:** LEGO Mindstorms, C++ (Arduino), IoT, Judging, Netzwerke, AV-Systeme\n• **Workflow:** Git/GitHub, Java (GUI & DB), Tkinter, Vercel"
        ),
        actions: [{ label: label(lang, 'View Skill Matrix', 'افتح المهارات', 'Skill-Matrix öffnen'), type: 'scroll', target: 'skills' }],
        source: 'local',
      }),
    },
    {
      id: 'contact',
      keywords: ['contact', 'connect', 'reach', 'email', 'mail', 'gmail', 'phone', 'number', 'whatsapp', 'linkedin', 'github', 'facebook', 'hire', 'message', 'تواصل', 'اتصال', 'ايميل', 'رقم', 'تليفون', 'واتس', 'واتساب', 'لينكد', 'توظيف', 'tawasol', 'rakam', 'kontakt', 'telefon', 'nummer', 'nachricht', 'erreichen', 'einstellen'],
      build: () => ({
        text: label(
          lang,
          "Reach Youssef anytime here 📬:\n\n• **Email:** youssefssayed5@gmail.com\n• **Phone / WhatsApp:** +20 1204385018\n• **Location:** Alexandria, Egypt\n• **GitHub:** github.com/Y1522",
          "تقدر تتواصل مع يوسف في أي وقت من هنا 📬:\n\n• **الإيميل:** youssefssayed5@gmail.com\n• **الموبايل / واتساب:** +20 1204385018\n• **المكان:** إسكندرية، مصر\n• **GitHub:** github.com/Y1522",
          "So erreichst du Youssef jederzeit 📬:\n\n• **E-Mail:** youssefssayed5@gmail.com\n• **Telefon / WhatsApp:** +20 1204385018\n• **Ort:** Alexandria, Ägypten\n• **GitHub:** github.com/Y1522"
        ),
        actions: [
          { label: 'WhatsApp ↗', type: 'link', url: LINKS.whatsapp },
          { label: label(lang, 'Email ↗', 'إيميل ↗', 'E-Mail ↗'), type: 'link', url: LINKS.email },
          { label: 'LinkedIn ↗', type: 'link', url: LINKS.linkedin },
          { label: label(lang, 'Go to Connect', 'قسم التواصل', 'Kontakt-Bereich'), type: 'scroll', target: 'contact' },
        ],
        source: 'local',
      }),
    },
    {
      id: 'location',
      keywords: ['where', 'live', 'location', 'city', 'country', 'alexandria', 'egypt', 'فين', 'ساكن', 'اسكندريه', 'مصر', 'feen', 'wo', 'wohnt', 'stadt', 'land', 'aegypten'],
      build: () => ({
        text: label(
          lang,
          'Youssef lives in **Alexandria, Egypt** 🌊 — studying at the Faculty of Computers and Data Science, Alexandria University!',
          'يوسف من **إسكندرية، مصر** 🌊 — وبيدرس في كلية الحاسبات وعلوم البيانات بجامعة الإسكندرية!',
          'Youssef lebt in **Alexandria, Ägypten** 🌊 – und studiert dort an der Faculty of Computers and Data Science!'
        ),
        actions: [{ label: label(lang, 'Connect', 'تواصل معاه', 'Kontakt'), type: 'scroll', target: 'contact' }],
        source: 'local',
      }),
    },
    {
      id: 'about',
      keywords: ['who is youssef', 'about youssef', 'tell me about', 'introduce', 'bio', 'summary', 'pitch', 'youssef', 'مين يوسف', 'عن يوسف', 'عرفني يوسف', 'نبذه', 'meen youssef', 'wer ist youssef', 'ueber youssef', 'zusammenfassung'],
      build: () => ({
        text: label(
          lang,
          "**Youssef Sayed** is a third-year **Data Science student** at Alexandria University, **Big Data intern at NTI**, **Web & 3D developer**, **Events Specialist at BA PSC**, and **Robotics Instructor at Innov Academy**.\n\n• **+2** Years Experience · **20+** Projects · **13+** Skills · **7** Roles",
          "**يوسف سيد** طالب في **سنة تالتة علوم بيانات** بجامعة الإسكندرية، **متدرب Big Data في NTI**، مطور **ويب و 3D**، **Events Specialist** في مكتبة الإسكندرية (BA PSC)، و**مدرب روبوتيكس** في Innov Academy.\n\n• **+2** سنين خبرة · **+20** مشروع · **+13** مهارة · **7** أدوار",
          "**Youssef Sayed** studiert im dritten Jahr **Data Science** an der Alexandria University, ist **Big-Data-Praktikant bei NTI**, **Web- & 3D-Entwickler**, **Events Specialist bei BA PSC** und **Robotik-Trainer bei Innov Academy**.\n\n• **+2** Jahre Erfahrung · **20+** Projekte · **13+** Skills · **7** Rollen"
        ),
        actions: [
          { label: label(lang, 'Explore Projects', 'شوف المشاريع', 'Projekte ansehen'), type: 'scroll', target: 'projects' },
          { label: label(lang, 'Connect', 'تواصل معاه', 'Kontakt'), type: 'scroll', target: 'contact' },
        ],
        followUps: UI_TEXT[lang].quickPrompts.slice(2, 5),
        source: 'local',
      }),
    },
    {
      id: 'greeting',
      keywords: ['hello', 'hey', 'hi', 'yo', 'good morning', 'good evening', 'salaam', 'salam', 'marhaba', 'ازيك', 'اهلا', 'مرحبا', 'سلام', 'صباح', 'مساء', 'ezayak', 'ezay', 'hallo', 'moin', 'guten tag', 'servus'],
      build: () => ({
        text: label(
          lang,
          "Hey! 😊 I'm ready — ask me anything about **Youssef** (fast local answers) or any general topic (live web search)!",
          "أهلاً بيك يا غالي! 😊 جاهز أجاوبك على أي حاجة عن **يوسف** بسرعة، أو أدورلك على أي معلومة **ع النت**!",
          "Hallo! 😊 Frag mich gerne alles über **Youssef** (sofortige Antwort) oder jedes andere Thema (live aus dem Web)!"
        ),
        followUps: UI_TEXT[lang].quickPrompts.slice(0, 3),
        source: 'local',
      }),
    },
    {
      id: 'thanks',
      keywords: ['thanks', 'thank you', 'thx', 'awesome', 'great', 'cool', 'bye', 'goodbye', 'شكرا', 'تسلم', 'حبيبي', 'ممتاز', 'باي', 'shokran', 'teslam', 'danke', 'super', 'toll', 'tschuess', 'ciao'],
      build: () => ({
        text: label(
          lang,
          "Anytime! 😊 Glad I could help! Feel free to ask more or head to **Connect** to message Youssef directly.",
          "العفو يا فندم، ده واجبي! 😊 لو احتجت أي حاجة تانية أنا موجود، أو انزل لقسم **Connect** وابعت ليوسف رسالة علطول.",
          "Sehr gerne! 😊 Wenn du noch Fragen hast, schreib einfach – oder geh direkt zu **Kontakt**, um Youssef zu schreiben!"
        ),
        actions: [{ label: label(lang, 'Go to Connect', 'قسم التواصل', 'Kontakt-Bereich'), type: 'scroll', target: 'contact' }],
        source: 'local',
      }),
    },
  ];

  let bestIntent = null;
  let bestScore = 0;

  for (const intent of intentDefs) {
    let score = 0;
    const matchedTokens = new Set();
    for (const kw of intent.keywords) {
      const nkw = normalizeText(kw);
      if (nkw.includes(' ')) {
        if (norm.includes(nkw)) score += 6;
      } else {
        const hit = tokens.find(
          (tok) => tok === nkw || (nkw.length >= 4 && tok.length >= 4 && editDistance(tok, nkw) <= (nkw.length >= 7 ? 2 : 1))
        );
        if (hit && !matchedTokens.has(hit)) {
          matchedTokens.add(hit);
          score += hit === nkw ? 4 : 2.5;
        }
      }
    }
    if (score > 0 && intent.scoreBonus) score += intent.scoreBonus;
    if (score > bestScore) {
      bestScore = score;
      bestIntent = intent;
    }
  }

  if (bestIntent && bestScore >= 2.5) {
    return {
      type: 'local',
      lang,
      reply: bestIntent.build(),
      context: { ...context, lastTopic: bestIntent.id },
    };
  }

  // 13. Fallback: use the live internet (Wikipedia + Google/DDG link) so Robo stays genuinely helpful!
  if (raw.length >= 2) {
    return { type: 'web', lang, searchQuery: raw, context };
  }

  return {
    type: 'local',
    lang,
    reply: {
      text: label(
        lang,
        "Ask me about Youssef's **projects, skills, education, experience**, or anything you'd like me to search on the web! 🌐",
        "اسألني عن **مشاريع يوسف أو مهاراته أو تعليمه أو خبراته**، أو أي سؤال تاني أدورلك عليه ع النت! 🌐",
        "Frag mich nach Youssefs **Projekten, Skills, Studium, Erfahrung** oder einem Thema für die Websuche! 🌐"
      ),
      followUps: UI_TEXT[lang].quickPrompts.slice(0, 3),
      source: 'local',
    },
    context,
  };
}
