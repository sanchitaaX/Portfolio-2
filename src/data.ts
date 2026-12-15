// Every fact on the page lives here. Sources: résumé PDF, sanchita-portfolio-nu.vercel.app,
// and the public GitHub profile github.com/sanchitaaX (repo descriptions + READMEs).

export const person = {
  first: 'Sanchita',
  last: 'Vinchu',
  email: 'sanchitavinchu@gmail.com',
  location: 'Nashik, India',
  github: 'https://github.com/sanchitaaX',
  linkedin: 'https://www.linkedin.com/in/sanchita-vinchu-636a83369',
  instagram: 'https://www.instagram.com/sanchitaa9__/',
  whatsapp: 'https://wa.me/918432530490',
  resume: '/Sanchita-Vinchu-Resume.pdf',
}

// The photo behind the mask (public/img/identity.jpg, 720 × 1028). To swap it, replace the
// file, then nudge left / top / width until the eyes sit behind the lenses.
// Percentages of the hero image (1600 × 893): lenses sit at 39% down, the chin at 67%.
export const identity = {
  src: '/img/identity.jpg',
  // Fitted so crown, eyes and chin land on the mask's crown (3%), lenses (39%) and chin (67%).
  left: '13.9%',
  top: '-15.7%',
  width: '69.1%',
  backdrop: '#30373c', // fills any gap around the photo inside the suit outline
  face: '50% 0%', // object-position for the square crop on the ID card
}

export const marquee = {
  top: ['Python', 'React', 'C++', 'Java', 'SQL', 'JavaScript', 'Tailwind CSS', 'Flask'],
  bottom: ['AI / ML', 'Web apps', 'Hackathons', 'Problem solving', 'NumPy', 'Pandas', 'Git'],
}

export const about = {
  intro:
    "I'm Sanchita, an Information Technology student pursuing my B.Tech at K. K. Wagh Institute of Engineering Education & Research, Nashik. I like turning complex problems into clean code, from Python scripts to full-stack web apps and AI/ML models.",
  training:
    'Building a strong foundation in frontend development, data structures and algorithms, C++, Java, SQL and Python, while exploring artificial intelligence and machine learning.',
  field:
    'Hackathons, competitions and hands-on projects are where I sharpen my technical, problem-solving and project management skills.',
  quote: "Learning code isn't about memorizing syntax. It's about solving problems.",
  education: [
    {
      years: '2024 – 2028',
      what: 'B.Tech in Information Technology',
      where: 'K. K. Wagh Institute of Engineering Education and Research',
    },
    {
      years: '2022 – 2024',
      what: '11th – 12th, science stream',
      where: 'RNC Arts, JDB Commerce & NSC Science College, Nashik',
    },
  ],
  speaks: ['English', 'Marathi', 'Hindi'],
}

export const skills = [
  {
    title: 'Languages',
    items: ['Python', 'JavaScript', 'C++', 'C', 'Java', 'SQL', 'HTML / CSS'],
  },
  {
    title: 'Frameworks & libraries',
    items: ['React', 'Flask', 'Node.js', 'TensorFlow', 'NumPy', 'Pandas', 'Tailwind CSS'],
  },
  {
    title: 'Platforms & tools',
    items: ['Git', 'GitHub', 'Vercel', 'VS Code', 'AWS', 'NetBeans', 'Code::Blocks'],
  },
  {
    title: 'Working with people',
    items: ['Communication', 'Problem solving', 'Team collaboration', 'Adaptability'],
  },
]

export type Project = {
  name: string
  kind: string
  blurb: string
  points: string[]
  stack: string[]
  image: string
  alt: string
  repo: string
  live?: string
}

export const projects: Project[] = [
  {
    name: 'MindSense AI',
    kind: 'Mental health support platform',
    blurb:
      'An AI-powered mental wellness platform with real-time chat, voice analysis and facial expression tracking.',
    points: [
      'Groq-powered chat with streaming replies and crisis detection',
      'Reads facial expressions over the webcam with DeepFace',
      'Fuses face and text signals into one smoothed risk score',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'FastAPI', 'Python', 'Groq AI', 'OpenCV', 'DeepFace'],
    image: '/img/mindsense.webp',
    alt: 'MindSense AI landing page: “Listen to your inner signals.”',
    repo: 'https://github.com/sanchitaaX/MindSense-AI-',
    live: 'https://mindsense-ai.vercel.app/',
  },
  {
    name: 'Provn',
    kind: 'AI code security review',
    blurb:
      'Provn reviews GitHub commits for security issues and shows developers how to fix them.',
    points: [
      'Explains each finding in plain language',
      'Shows test results before and after the proposed fix',
      'Opens a pull request only when the developer approves',
    ],
    stack: ['Python', 'FastAPI', 'Jinja2', 'Bandit', 'pytest'],
    image: '/img/provn.webp',
    alt: 'Provn sign-in page with a sample commit review and test results',
    repo: 'https://github.com/sanchitaaX/Provn',
    live: 'https://provn-green-six.vercel.app/',
  },
  {
    name: 'WealthIQ',
    kind: 'Gamified personal finance',
    blurb:
      'A fintech web app that helps you track expenses, monitor savings and build better money habits by turning saving into a game.',
    points: [
      'XP, levels, streaks and badges for sticking to a budget',
      'Challenges such as “No Food Delivery Week” and “Save ₹100 Daily”',
      'A financial health score from 0 to 100, with Chart.js analytics',
    ],
    stack: ['Python', 'Flask', 'SQLite', 'Bootstrap 5', 'Chart.js'],
    image: '/img/wealthiq.webp',
    alt: 'WealthIQ landing page: “Understand your money. Build better habits.”',
    repo: 'https://github.com/sanchitaaX/WealthIQ',
    live: 'https://wealth-iq-tau.vercel.app/',
  },
  {
    name: 'Last Minute Life Saver',
    kind: 'AI productivity companion',
    blurb:
      'A proactive productivity companion that helps you plan, prioritize and finish tasks before deadlines are missed. Not a passive reminder app.',
    points: [
      'Scores every task by urgency, impact, effort and dependencies',
      'Auto-schedules the day into open calendar slots',
      'Dashboard, Kanban, calendar, goals and AI chat, with voice input',
    ],
    stack: ['HTML', 'JavaScript', 'Tailwind CSS', 'Web Speech API', 'localStorage'],
    image: '/img/lifesaver.webp',
    alt: 'Last Minute Life Saver welcome screen: “Your proactive AI co-pilot.”',
    repo: 'https://github.com/sanchitaaX/Last-minute-Life-saver',
  },
  {
    name: 'ID Frame Generator',
    kind: 'Hacker House Goa 2026, task #1',
    blurb:
      'An interactive 3D photo frame and ID card generator built as a submission for Hacker House Goa 2026.',
    points: [
      'Three.js ocean with custom wave shaders and procedural palm trees',
      '3D tilt card with a laser depth-scan effect',
      'Squad passes for up to four builders, HD PNG export, share to X',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Three.js', 'Tailwind CSS', 'Web Audio API'],
    image: '/img/idframe.webp',
    alt: 'HH Goa 2026 ID card generator with a 3D ocean and palm trees behind the pass',
    repo: 'https://github.com/sanchitaaX/ID-Frame-Generator',
    live: 'https://id-frame-generator-alpha.vercel.app',
  },
]

export const headlines = {
  lead: {
    section: 'Hackathons',
    title: 'Mental health chatbot takes Best Startup title at Codesphere 2026',
    dateline: 'Jalgaon',
    body: 'Sanchita won the Best Startup title at Codesphere Hackathon 2026 under the Healthcare domain, for a mental health chatbot that analyzes text, voice tone and facial expressions to assess emotional well-being.',
    image: '/img/hackathon.jpg',
    alt: 'Prize ceremony at Codesphere Hackathon 2026',
  },
  side: [
    {
      section: 'Campus',
      title: 'On the committee at two technical clubs',
      body: 'Creative committee member on the MIBCS core committee, helping plan and run club events, and a core committee member at ANTARIKSH. Both are technical clubs at KKWIEER.',
      image: '/img/club.jpg',
      alt: 'MIBCS club members after an event',
    },
    {
      section: 'Academics',
      title: 'SGPA holds at 8.5+ across semesters',
      body: 'Steady grades alongside hackathons, club work and side projects.',
    },
  ],
}
