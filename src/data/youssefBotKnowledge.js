// Grounded Q&A knowledge base and intent matcher for Youssef's interactive robot chatbot.
// Every fact strictly mirrors the portfolio content in Home, About, Resume, and Contact.

export const QUICK_PROMPTS = [
  'Who is Youssef?',
  'Show me his projects',
  'Work experience',
  'Education & NTI',
  'Top skills',
  'How to contact him?',
];

export const WELCOME_MESSAGE = {
  id: 'welcome',
  sender: 'bot',
  text: "Hey! I'm **Robo**, Youssef's portfolio assistant. 🤖\nAsk me anything about Youssef — his **education**, **work experience**, **projects**, **skills**, **robotics teaching**, or **how to contact him**!",
  actions: [
    { label: 'Explore Projects', type: 'scroll', target: 'projects' },
    { label: 'Connect', type: 'scroll', target: 'contact' },
  ],
  followUps: ['What are his skills?', 'Tell me about WeatherPulse', 'Robotics roles'],
};

const INTENTS = [
  {
    id: 'greeting',
    priority: 1,
    patterns: [
      /\b(hi|hello|hey|yo|sup|greetings|good morning|good afternoon|good evening|salaam|salam|marhaba)\b/i,
      /^(ازيك|اهلا|مرحبا|السلام عليكم)/i,
    ],
    reply: () => ({
      text: "Hey there! 😊 Great to meet you! I know everything about **Youssef Sayed**'s studies, experience, projects, skills, and contact details. What would you like to know first?",
      followUps: ['Who is Youssef?', 'Show me his projects', 'Work experience'],
    }),
  },
  {
    id: 'who_are_you',
    priority: 3,
    patterns: [
      /\b(who are you|what are you|your name|robot name|are you (a )?(bot|ai|human|robot))\b/i,
      /\b(beary|bear)\b/i,
    ],
    reply: () => ({
      text: "I'm **Robo**, Youssef's interactive coding companion in the About section! 🤖\nMy friend **Beary** hangs out in the **Connect** section — go hover the social links there to watch him cover his eyes! 🐻",
      actions: [{ label: 'Say hi to Beary', type: 'scroll', target: 'contact' }],
      followUps: ['Who is Youssef?', 'Show me his projects'],
    }),
  },
  {
    id: 'project_weather',
    priority: 6,
    patterns: [/\b(weather ?pulse|weather|noaa|forecast)/i],
    reply: () => ({
      text: "**WeatherPulse-DataScience** 🌦️\nA complete data science pipeline for weather analytics using **NOAA data**, including data acquisition, preprocessing, EDA, visualization, and machine learning forecasting.\n\n• **Tech:** Python, Data Science, Machine Learning, Data Visualization",
      actions: [
        { label: 'View on GitHub ↗', type: 'link', url: 'https://github.com/Y1522/WeatherPulse-DataScience' },
        { label: 'All Projects', type: 'scroll', target: 'projects' },
      ],
      followUps: ['Other data science projects', 'ML projects'],
    }),
  },
  {
    id: 'project_cardio',
    priority: 6,
    patterns: [/\b(cardio|heart|health|k-?medoids|logistic)/i],
    reply: () => ({
      text: "**cardio-risk-analysis** ❤️‍🩹\nA data mining and machine learning project analyzing cardiovascular health data using preprocessing, feature scaling, **K-Medoids clustering**, and **logistic regression** to discover hidden patterns and predict health risks.\n\n• **Tech:** Python, Scikit-learn, Pandas, Matplotlib, K-Medoids",
      actions: [
        { label: 'View on GitHub ↗', type: 'link', url: 'https://github.com/Y1522/cardio-risk-analysis' },
      ],
      followUps: ['WeatherPulse project', 'Housing regression'],
    }),
  },
  {
    id: 'project_car',
    priority: 6,
    patterns: [/\b(car ?price|used car|sas|multinomial)\b/i],
    reply: () => ({
      text: "**car-price-prediction-sas** 🚗\nAn end-to-end **SAS** data science and machine learning project for used car price prediction and price category classification using preprocessing, feature engineering, regression, and multinomial logistic models.",
      actions: [
        { label: 'View on GitHub ↗', type: 'link', url: 'https://github.com/Y1522/car-price-prediction-sas' },
      ],
      followUps: ['Show all projects', 'Top skills'],
    }),
  },
  {
    id: 'project_puzzle',
    priority: 6,
    patterns: [/\b(8-?puzzle|puzzle|ai ?vs ?human|a\*|a star|bfs|tkinter)\b/i],
    reply: () => ({
      text: "**AI-vs-Human-Puzzle** 🧩\nAn interactive 8-puzzle game built with **Python & Tkinter**, featuring AI-powered solving using **A\\*** and **BFS** search algorithms. Play yourself, watch the AI solve it in real time, or race against it!",
      actions: [
        { label: 'View on GitHub ↗', type: 'link', url: 'https://github.com/Y1522/AI-vs-Human-Puzzle' },
      ],
      followUps: ['Other ML projects', 'Web projects'],
    }),
  },
  {
    id: 'project_housing',
    priority: 6,
    patterns: [/\b(housing|california|house price|linear regression)\b/i],
    reply: () => ({
      text: "**housing-price-regression** 🏠\nA machine learning regression project analyzing the **California Housing** dataset using EDA, preprocessing, feature engineering, and linear regression modeling for house price prediction.\n\n• **Tech:** Python, Linear Regression, Pandas, Matplotlib",
      actions: [
        { label: 'View on GitHub ↗', type: 'link', url: 'https://github.com/Y1522/housing-price-regression' },
      ],
      followUps: ['Data science projects', 'Show all projects'],
    }),
  },
  {
    id: 'project_festivity',
    priority: 6,
    patterns: [/\b(science ?festivity|festiv|golden age|arab scientist|firebase)\b/i],
    reply: () => ({
      text: "**Science_Festivity-25** 🌍\nAn interactive educational website developed for Science Festivity 2025 showcasing Arab scientists during the Golden Age of Islam.\n\n• Features multilingual support, educational games, an AI-powered chatbot assistant, and an interactive map.\n• **Tech:** HTML, CSS, JavaScript, Firebase Hosting\n• *Note: Optimized for mobile users only.*",
      actions: [
        { label: 'View on GitHub ↗', type: 'link', url: 'https://github.com/Y1522/Science_Festivity-25' },
      ],
      followUps: ['Portfolio website', 'BA PSC experience'],
    }),
  },
  {
    id: 'project_portfolio',
    priority: 5,
    patterns: [/\b(this (site|website|portfolio|page)|portfolio (website|project|repo)|built with|made with|tech stack of this)\b/i],
    reply: () => ({
      text: "**Portfolio Website** 🌌\nThis very site is built with **React 18**, **Three.js** (3D starfield & Beary!), **Framer Motion** (smooth choreography), and **Styled Components** — featuring deep-space glassmorphism, filterable projects, and interactive companions.",
      actions: [
        { label: 'View Repo ↗', type: 'link', url: 'https://github.com/Y1522/YoussefPortfolio' },
      ],
      followUps: ['Show all projects', 'Top skills'],
    }),
  },
  {
    id: 'projects_data_science',
    priority: 4,
    patterns: [/\b(data ?science projects?|analytics projects?|eda projects?)\b/i],
    reply: () => ({
      text: "Youssef has **3 featured Data Science projects**:\n\n• **WeatherPulse-DataScience** — NOAA weather analytics & ML forecasting\n• **cardio-risk-analysis** — K-Medoids clustering & logistic regression\n• **car-price-prediction-sas** — End-to-end SAS car price prediction",
      actions: [{ label: 'Open Projects Tab', type: 'scroll', target: 'projects' }],
      followUps: ['Tell me about WeatherPulse', 'ML projects', 'Web projects'],
    }),
  },
  {
    id: 'projects_ml',
    priority: 4,
    patterns: [/\b(ml projects?|machine learning projects?|ai projects?)\b/i],
    reply: () => ({
      text: "Youssef's **Machine Learning & AI projects**:\n\n• **AI-vs-Human-Puzzle** — 8-puzzle game with A\\* & BFS search race mode\n• **housing-price-regression** — California Housing regression modeling\n\nPlus ML pipelines inside **WeatherPulse-DataScience** and **cardio-risk-analysis**!",
      actions: [{ label: 'Open Projects Tab', type: 'scroll', target: 'projects' }],
      followUps: ['AI-vs-Human-Puzzle', 'Data science projects'],
    }),
  },
  {
    id: 'projects_web',
    priority: 4,
    patterns: [/\b(web projects?|frontend projects?|websites?)\b/i],
    reply: () => ({
      text: "Youssef's **Web Development projects**:\n\n• **Science_Festivity-25** — Multilingual educational site with games, AI chatbot & interactive map *(mobile-optimized)*\n• **Portfolio Website** — React, Three.js, Framer Motion & Styled Components",
      actions: [{ label: 'Open Projects Tab', type: 'scroll', target: 'projects' }],
      followUps: ['Science_Festivity-25', 'How to contact him?'],
    }),
  },
  {
    id: 'projects_all',
    priority: 3,
    patterns: [
      /\b(projects?|projcts?|portfolio|work(s)? he built|built|repo|repos|github projects?)\b/i,
      /(مشاريع|المشاريع|شغله|اعمال)/i,
    ],
    reply: () => ({
      text: "Youssef has completed **20+ projects** overall! Here are the **7 featured** ones on this site:\n\n• **Data Science:** WeatherPulse-DataScience, cardio-risk-analysis, car-price-prediction-sas\n• **Machine Learning:** AI-vs-Human-Puzzle, housing-price-regression\n• **Web:** Science_Festivity-25 *(mobile-only)*, Portfolio Website\n\nAsk me about any project by name for full details!",
      actions: [
        { label: 'Explore Projects', type: 'scroll', target: 'projects' },
        { label: 'GitHub Profile ↗', type: 'link', url: 'https://github.com/Y1522' },
      ],
      followUps: ['Tell me about WeatherPulse', 'Science_Festivity-25', 'AI-vs-Human-Puzzle'],
    }),
  },
  {
    id: 'education',
    priority: 4,
    patterns: [
      /\b(educat\w*|study|studying|studied|university|uni|college|collage|faculty|alexandria university|degree|student|academic|year|third|nti|big data|hadoop|spark|intern\w*|course)\b/i,
      /(تعليم|دراسة|جامعة|كلية|فرقة|سنة|تدريب)/i,
    ],
    reply: () => ({
      text: "Here's Youssef's **Education & Training** 🎓:\n\n• **Alexandria University (2024 – Present)** — Third-year student, **Faculty of Computers and Data Science**. Studying CS fundamentals, algorithms, data structures, and web technologies.\n• **NTI (2026 – Present)** — **Big Data Intern**, learning **Hadoop, Spark**, and more.",
      actions: [{ label: 'View Education', type: 'scroll', target: 'education' }],
      followUps: ['Work experience', 'Top skills', 'Show me his projects'],
    }),
  },
  {
    id: 'exp_robotics',
    priority: 5,
    patterns: [
      /\b(robot\w*|innov|mindstorm|arduino|iot|judge|judging|mrc|orec|guins|robocup|fll|robofest|teach\w*|instructor|mentor\w*)\b/i,
      /(روبوت|روبوتات|تحكيم|تدريس)/i,
    ],
    reply: () => ({
      text: "Youssef is deeply involved in **Robotics & STEM Education** 🤖:\n\n• **Robotics Instructor @ Innov Academy (2026):** Teaching children and teenagers robotics, AI, coding, and IoT.\n• **Robotics Competition Judge (2025 – 2026):** Judging **MRC, OREC, Guins Cup & RoboCup** and giving feedback to teams.\n• **Mentor @ BA PSC:** Mentoring **FLL Challenge** and **Robofest** teams.\n• **Robotics skills:** Mindstorm (90%), C++ Arduino (80%), Robotics (80%).",
      actions: [{ label: 'View Experience', type: 'scroll', target: 'experience' }],
      followUps: ['All work experience', 'Top skills'],
    }),
  },
  {
    id: 'exp_specific',
    priority: 5,
    patterns: [/\b(ba psc|psc|planetarium|bibliotheca|children'?s library|events specialist|icom|techne|summit|volunteer\w*|av team|organizer)\b/i],
    reply: () => ({
      text: "Highlights from Youssef's **Event, IT & Volunteering roles**:\n\n• **Events Specialist @ BA PSC (2026):** Organizing large-scale scientific & educational events and managing the online organizing system.\n• **Part Time Organizer @ Icom Group (2026):** IT & AV teams on real-world projects and setups.\n• **IT Volunteer @ Techne Summit Alexandria (2025):** Networks, AV systems & live troubleshooting.\n• **Volunteer @ Bibliotheca Alexandrina (2017–Present):** Children's Library workshops (ages 6–11) & Planetarium Science Center (ages 6–18).",
      actions: [{ label: 'View Experience', type: 'scroll', target: 'experience' }],
      followUps: ['Robotics roles', 'Education & NTI'],
    }),
  },
  {
    id: 'experience',
    priority: 3,
    patterns: [
      /\b(experience|experiance|xp|work\w*|job\w*|career|roles?|resume|cv|history|background|years?)\b/i,
      /(خبرة|خبرات|شغل|عمل|وظيفة|سي في)/i,
    ],
    reply: () => ({
      text: "Youssef has **+2 years of experience** across **7 roles & activities** 💼:\n\n• **Events Specialist** — Events & Outreach Unit, BA PSC (2026)\n• **Part Time Organizer** — Icom Group (2026)\n• **Robotics Instructor** — Innov Academy (2026)\n• **Judge** — MRC, OREC, Guins Cup, RoboCup (2025–2026)\n• **IT Volunteer** — Techne Summit Alexandria (2025)\n• **Volunteer** — Bibliotheca Alexandrina: Planetarium Science Center (2023–Present) & Children's Library (2017–Present)",
      actions: [{ label: 'View Full Timeline', type: 'scroll', target: 'experience' }],
      followUps: ['Robotics roles', 'Education & NTI', 'Show me his projects'],
    }),
  },
  {
    id: 'skills',
    priority: 4,
    patterns: [
      /\b(skills?|skils?|tech\w*|stack|languages?|programming|coding|python|java|javascript|js|react|three\.?js|html|css|c\+\+|git|github|dsa|data structures?|algorithms?|problem solving|ai|ml|machine learning|it)\b/i,
      /(مهارات|لغات|برمجة|بايثون|تقنيات)/i,
    ],
    reply: () => ({
      text: "Here are Youssef's **13 core skills** (with proficiency) ⚡:\n\n• **95%:** Python, HTML / CSS\n• **90%:** Mindstorm\n• **85%:** Git / GitHub\n• **80%:** JavaScript, Java, C++ (Arduino), React & Three.js, Data Structures & Algorithms, Problem Solving, AI & ML, IT, Robotics\n\nPlus **Hadoop, Spark** (NTI Big Data internship) and **SAS**!",
      actions: [{ label: 'View Skills Tab', type: 'scroll', target: 'skills' }],
      followUps: ['Show me his projects', 'Education & NTI'],
    }),
  },
  {
    id: 'contact',
    priority: 4,
    patterns: [
      /\b(contact|connect|reach|email|mail|gmail|phone|number|call|whatsapp|wa|message|dm|social|linkedin|github|facebook|fb|hire|collaborat\w*|talk)\b/i,
      /(تواصل|اتصال|ايميل|رقم|واتس|واتساب|لينكد|جيت هاب)/i,
    ],
    reply: () => ({
      text: "You can reach Youssef easily here 📬:\n\n• **Email:** youssefssayed5@gmail.com\n• **Phone / WhatsApp:** +20 1204385018\n• **Location:** Alexandria, Egypt\n• **GitHub:** github.com/Y1522\n\nYou can also send him a message right from the **Connect** section below (and meet Beary 🐻)!",
      actions: [
        { label: 'WhatsApp ↗', type: 'link', url: 'https://wa.me/201204385018' },
        { label: 'Email ↗', type: 'link', url: 'mailto:youssefssayed5@gmail.com' },
        { label: 'LinkedIn ↗', type: 'link', url: 'https://www.linkedin.com/in/youssef-sayed-1459362b6?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app' },
        { label: 'Go to Connect', type: 'scroll', target: 'contact' },
      ],
      followUps: ['Show me his projects', 'Where does he live?'],
    }),
  },
  {
    id: 'location',
    priority: 4,
    patterns: [
      /\b(where|live|located|location|city|country|alex|alexandria|egypt|from)\b/i,
      /(فين|منين|ساكن|اسكندرية|مصر)/i,
    ],
    reply: () => ({
      text: "Youssef is based in **Alexandria, Egypt** 🌊 — studying at the Faculty of Computers and Data Science, Alexandria University!",
      actions: [{ label: 'Connect With Him', type: 'scroll', target: 'contact' }],
      followUps: ['Education & NTI', 'How to contact him?'],
    }),
  },
  {
    id: 'hire',
    priority: 4,
    patterns: [/\b(hire|available|freelance|open to|opportunity|opportunities|collab|team up|why should)\b/i],
    reply: () => ({
      text: "Youssef brings a rare mix of **Data Science & Big Data** (Alexandria University + NTI), **Web & 3D development** (React, Three.js), **Robotics & IoT instruction**, and real-world **IT/AV event experience** — backed by **20+ completed projects**!\n\nReach out directly on WhatsApp or Email to discuss internships, projects, or collaborations.",
      actions: [
        { label: 'Go to Connect', type: 'scroll', target: 'contact' },
        { label: 'WhatsApp ↗', type: 'link', url: 'https://wa.me/201204385018' },
      ],
      followUps: ['Work experience', 'Show me his projects'],
    }),
  },
  {
    id: 'about',
    priority: 2,
    patterns: [
      /\b(who is|about|tell me about|introduce|youssef|bio|summary|overview|everything|stats?|numbers?)\b/i,
      /(مين يوسف|عن يوسف|عرفني|نبذة)/i,
    ],
    reply: () => ({
      text: "**Youssef Sayed** is a third-year **Data Science student** at Alexandria University, **Big Data intern at NTI**, **Web & 3D developer**, **Events Specialist at BA PSC**, and **Robotics Instructor at Innov Academy**.\n\n• **+2** Years Experience\n• **20+** Projects Completed\n• **13+** Technical Skills\n• **7** Roles & Volunteering Activities",
      actions: [
        { label: 'Explore Projects', type: 'scroll', target: 'projects' },
        { label: 'Connect', type: 'scroll', target: 'contact' },
      ],
      followUps: ['Work experience', 'Education & NTI', 'Top skills'],
    }),
  },
  {
    id: 'thanks',
    priority: 1,
    patterns: [/\b(thanks?|thank you|thx|ty|awesome|cool|great|nice|bye|goodbye|see ya|شكرا|تسلم)\b/i],
    reply: () => ({
      text: "You're very welcome! 😊 Glad I could help! Feel free to ask anything else about Youssef, or hop down to **Connect** to send him a message directly.",
      actions: [{ label: 'Go to Connect', type: 'scroll', target: 'contact' }],
      followUps: ['Show me his projects', 'How to contact him?'],
    }),
  },
];

export function getBotReply(rawInput) {
  const input = (rawInput || '').trim();
  if (!input) {
    return {
      text: "Type any question about Youssef — like his **projects**, **skills**, **education**, **experience**, or **contact info**!",
      followUps: ['Who is Youssef?', 'Show me his projects', 'Work experience'],
    };
  }

  const matched = [];
  for (const intent of INTENTS) {
    if (intent.patterns.some((re) => re.test(input))) {
      matched.push(intent);
    }
  }

  if (matched.length === 0) {
    return {
      text: "Hmm, I don't have details on that yet — I only share verified info from Youssef's portfolio! 🤖\n\nTry asking about his **projects**, **education & NTI**, **work experience**, **skills**, **robotics roles**, or **contact details**.",
      actions: [{ label: 'Ask Youssef directly', type: 'scroll', target: 'contact' }],
      followUps: ['Who is Youssef?', 'Show me his projects', 'Work experience', 'How to contact him?'],
    };
  }

  matched.sort((a, b) => b.priority - a.priority);

  // Combine up to 2 distinct non-greeting intents if the user asked a compound question
  const meaningful = matched.filter((m) => m.id !== 'greeting' && m.id !== 'thanks');
  if (meaningful.length >= 2 && meaningful[0].priority <= 5 && meaningful[1].priority <= 5 && meaningful[0].id !== 'about') {
    const first = meaningful[0].reply();
    const second = meaningful[1].reply();
    if (
      meaningful[0].id !== meaningful[1].id &&
      !meaningful[0].id.startsWith('project') &&
      !meaningful[1].id.startsWith('project') &&
      meaningful[0].id !== 'exp_robotics' &&
      meaningful[1].id !== 'experience'
    ) {
      return {
        text: `${first.text}\n\n---\n\n${second.text}`,
        actions: [...(first.actions || []), ...(second.actions || [])].slice(0, 4),
        followUps: [...new Set([...(first.followUps || []), ...(second.followUps || [])])].slice(0, 3),
      };
    }
  }

  return (meaningful[0] || matched[0]).reply();
}
