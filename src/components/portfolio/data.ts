export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tech: string;
  repoUrl: string;
  liveUrl: string;
  imageUrl: string;
  featured: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export const PROFILE = {
  name: 'ASWIN C',
  firstName: 'ASWIN',
  lastName: 'C',
  role: 'Entry-Level Software Engineer',
  tagline: 'Python, AI/LLM & Full-Stack',
  location: 'Kochi, Kerala, India',
  email: 'aswinc1235@gmail.com',
  phone: '+91 90374 12920',
  github: 'https://github.com/aswin-c123',
  githubUser: 'aswin-c123',
  linkedin: 'https://www.linkedin.com/in/aswin-c-bb0b04320',
  resumeSummary:
    'Computer Science graduate (2026) with strong foundations in data structures, algorithms and object-oriented design. Solved 300+ LeetCode problems and built scalable REST APIs, RAG pipelines and LLM-integrated full-stack applications in Python and Golang — experienced across the full software development lifecycle, from design and coding to deployment and debugging.',
  stats: [
    { value: 300, suffix: '+', label: 'LeetCode problems solved' },
    { value: 80, suffix: '%', label: 'Faster retrieval with RAG' },
    { value: 3, suffix: '', label: 'Engineering internships' },
    { value: 15, suffix: '+', label: 'Practice modules shipped' },
  ],
  roles: ['Software Engineer', 'AI / LLM Builder', 'Full-Stack Developer', 'Problem Solver'],
};

export const EXPERIENCE = [
  {
    company: 'ioNob Innovations LLP',
    title: 'Software Testing Intern',
    period: 'Oct 2026 — Present',
    location: 'Kozhikode, Kerala',
    points: [
      'Test AI/LLM-powered features by designing test cases for output accuracy, relevance and edge-case handling, logging defects with reproducible prompts and inputs.',
      'Write Python scripts to automate validation of backend and AI/ML model API endpoints — checking response format, latency and error handling across builds.',
      'Work with developers to identify failure patterns, verify fixes and improve reliability in an Agile workflow.',
    ],
  },
  {
    company: 'Luminar Technolab',
    title: 'Web Development Intern',
    period: 'May 2025 — Jun 2025',
    location: 'Kochi, Kerala',
    points: [
      'Designed and built RESTful APIs and order transaction workflows for an e-commerce platform using Python, Django and Django REST Framework.',
      'Integrated MySQL databases with backend services; handled deployment and debugging of production web applications.',
      'Explored load balancing and scaling with Nginx, HAProxy and round-robin; optimized concurrency with Nameko and green threads; explored Docker containerization.',
    ],
  },
  {
    company: 'IBM CSRBOX',
    title: 'AI Intern',
    period: 'Aug 2024',
    location: 'Remote',
    points: [
      'Led a student group building a real-time enterprise query-resolution chatbot on IBM watsonX.',
      'Implemented NLP sentiment analysis to adapt responses, plus database persistence for chat history and session logs.',
    ],
  },
];

export const EDUCATION = {
  school: 'Cochin University of Science and Technology',
  degree: 'B.Tech in Computer Science and Engineering',
  period: 'Aug 2022 — Jun 2026',
  detail: 'B.Tech: 70% · Class XII: 85% · Class X: 99%',
};

export const SKILL_ROWS: { label: string; items: string[] }[] = [
  {
    label: 'Languages & Backend',
    items: ['Python', 'Golang', 'TypeScript', 'JavaScript ES6+', 'SQL', 'FastAPI', 'Django', 'Express.js', 'REST API Design'],
  },
  {
    label: 'Frontend & Data',
    items: ['React.js', 'Next.js', 'Redux Toolkit', 'Tailwind CSS', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Firebase', 'Supabase'],
  },
  {
    label: 'AI / ML & Core CS',
    items: ['RAG', 'LLM Integration', 'OpenAI', 'Ollama', 'Whisper', 'IBM watsonX', 'Scikit-Learn', 'TensorFlow', 'NLP', 'Generative AI', 'Data Structures', 'Algorithms', 'System Design'],
  },
];

export const SKILL_GRID = [
  {
    category: 'Core CS',
    symbol: '#',
    items: ['Data Structures & Algorithms', 'Object-Oriented Design', 'Complexity Analysis', 'DBMS', 'Operating Systems', 'Computer Networks', 'Load Balancing & Scaling'],
  },
  {
    category: 'Backend / APIs',
    symbol: '</>',
    items: ['FastAPI', 'REST API Design', 'Express.js', 'Django & DRF', 'Golang'],
  },
  {
    category: 'Frontend',
    symbol: '✳',
    items: ['React.js', 'Next.js', 'Redux Toolkit', 'Tailwind CSS'],
  },
  {
    category: 'Databases',
    symbol: '⌁',
    items: ['SQL', 'MySQL', 'MongoDB', 'Firebase', 'Supabase', 'PostgreSQL', 'Redis'],
  },
  {
    category: 'AI / ML',
    symbol: '◇',
    items: ['Scikit-Learn', 'TensorFlow', 'NLP', 'Generative AI', 'RAG', 'OpenAI / Ollama / Whisper', ],
  },
  {
    category: 'Tooling',
    symbol: '⌘',
    items: ['Git / GitHub', 'Docker', 'Nginx', 'HAProxy', 'Linux'],
  },
];
