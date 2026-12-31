// Every fact here comes from Aswin's résumé and his projects' READMEs.

export const PROFILE = {
  name: 'Aswin C',
  role: 'Software engineer, RAG and AI agents.',
  line: 'I build AI features that cite sources and pass their tests.',
  location: 'Kochi, India.',
  email: 'aswinc1235@gmail.com',
  phone: '+91 90374 12920',
  phoneHref: 'tel:+919037412920',
  github: 'https://github.com/aswin-c123',
  linkedin: 'https://www.linkedin.com/in/aswin-c-bb0b04320',
};

export type Fact = { value: string; count?: number; label: string };

export const CASES: {
  id: string;
  title: string;
  tags: string[];
  summary: string;
  facts: Fact[];
  repo: string;
  live?: string;
  caption: string;
  diagram: 'issuepilot' | 'hireready' | 'support';
  diagramLabel: string;
}[] = [
  {
    id: 'issuepilot',
    title: 'IssuePilot',
    tags: ['2026', 'Go and Next.js', 'Claude agents', 'GitHub App'],
    summary: 'An AI agent for GitHub issues: it checks the issue, writes a fix, runs the tests and hands back a patch that becomes a pull request.',
    facts: [
      { value: '3', count: 3, label: 'runs at once by default' },
      { value: '23', count: 23, label: 'Go tests' },
      { value: '0', label: 'GitHub write access for the agent' },
    ],
    repo: 'https://github.com/aswin-c123/issue-pilot',
    live: 'https://issue-pilot-c123-demo.vercel.app',
    caption: 'The agent only reads the code. A person reviews and merges.',
    diagram: 'issuepilot',
    diagramLabel:
      'IssuePilot architecture diagram: the browser and GitHub webhooks reach one Go server, which keeps runs in Postgres and queues them in Redis; workers start a Claude agent in its own sandbox, check the patch it returns and open a pull request on GitHub for a person to merge.',
  },
  {
    id: 'hireready',
    title: 'HireReady',
    tags: ['2026', 'Go and Next.js', 'Local LLM', 'Sandboxed judge'],
    summary: 'Placement prep with a code judge in throwaway containers and a mock interview you can speak to, all on a local 4B model.',
    facts: [
      { value: '7,004', count: 7004, label: 'aptitude questions' },
      { value: '75', count: 75, label: 'DSA problems' },
      { value: '0', label: 'cloud AI calls' },
    ],
    repo: 'https://github.com/aswin-c123/HIREREADY',
    caption: 'Go owns all state, so an AI service can crash mid-interview.',
    diagram: 'hireready',
    diagramLabel:
      'HireReady architecture diagram: browser to the Next.js web app to the Go API; the API owns Postgres, starts the runner that judges code in sandbox containers, and calls the LangGraph brain running qwen3 4B on Ollama; voice runs Whisper and Kokoro.',
  },
  {
    id: 'support',
    title: 'Support Agent',
    tags: ['2026', 'Agents', 'Evals', 'LLM Ops'],
    summary: 'A store support agent run like production: evals that catch made-up answers, SLOs, and a router to the cheapest model that works.',
    facts: [
      { value: '114', count: 114, label: 'eval tasks' },
      { value: '61', count: 61, label: 'offline tests' },
      { value: '16', count: 16, label: 'agent tools' },
    ],
    repo: 'https://github.com/aswin-c123/support-agent-evals',
    caption: 'A prompt ships only when the eval gate shows a real gain.',
    diagram: 'support',
    diagramLabel:
      'Support agent architecture diagram: a customer reaches the FastAPI service, a kNN router picks a model, a gateway with retries and fallback calls Gemini or a self-hosted vLLM model on an RTX 3050; the agent uses 16 tools on a SQLite store; offline evals over 114 tasks feed a CI gate and the routing matrix.',
  },
];

export const MORE = [
  { title: 'Night Shift', sub: 'Node, Gemini, git', sticker: 'Hackathon', href: 'https://github.com/aswin-c123/night-shift-flaky-hunter', blurb: 'Overnight agents that find flaky tests and fix them on a branch.' },
  { title: 'RealRails EV Map', sub: 'Next.js, FastAPI', sticker: 'Live', href: 'https://realrails-ev-map.vercel.app', image: '/screens/realrails.png', alt: 'RealRails EV Map: a dark map of Europe beside the charging network panel' },
  { title: 'FinanceHub', sub: 'React, TypeScript', sticker: 'Live', href: 'https://finance-hub-green.vercel.app', image: '/screens/financehub.png', alt: 'FinanceHub dashboard with balance cards and spending charts' },
  { title: 'SpecForge', sub: 'AI PC builds', sticker: 'Live', href: 'https://spec-forge-woad.vercel.app', image: '/screens/specforge.png', alt: 'SpecForge, an AI PC build recommender' },
];

export const HIGHLIGHTS = [
  { title: 'WeMakeDevs Night Shift', line: 'Hackathon build: agents that hunt flaky tests.' },
  { title: 'B.Tech, CUSAT', line: 'Computer science, 2022 to 2026.' },
];

export const JOBS = [
  {
    company: 'ioNob Innovations', role: 'Software testing intern, AI features', when: 'Oct 2026 to now', where: 'Kozhikode, Kerala',
    points: [
      'Test AI and LLM features with cases for output accuracy, relevance and edge cases, logging defects with reproducible prompts and inputs.',
      'Write Python scripts that validate backend and model API endpoints across builds: response format, latency and error handling.',
      'Work with developers to find failure patterns, verify fixes and improve reliability in an Agile team.',
    ],
  },
  {
    company: 'Luminar Technolab', role: 'Web development intern', when: 'May to Jun 2025', where: 'Kochi, Kerala',
    points: [
      'Designed and built REST APIs and order transaction flows for an e-commerce platform in Python, Django and Django REST Framework.',
      'Connected MySQL to the backend services, and deployed and debugged production web apps.',
      'Explored load balancing with Nginx, HAProxy and round-robin, concurrency with Nameko and green threads, and Docker.',
    ],
  },
  {
    company: 'IBM CSRBOX', role: 'AI intern, watsonX chatbot', when: 'Aug 2024', where: 'Remote',
    points: [
      'Led a student team building a real-time enterprise query chatbot on IBM watsonX.',
      'Added NLP sentiment analysis to adapt replies, and stored chat history and session logs in a database.',
    ],
  },
];

export const SKILLS: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Python', 'Go', 'TypeScript', 'JavaScript', 'SQL'] },
  { group: 'Backend', items: ['FastAPI', 'Django', 'Express', 'REST APIs', 'Gin', 'GitHub API', 'Webhooks', 'JWT'] },
  { group: 'AI and ML', items: ['RAG', 'LLM agents', 'Claude Managed Agents', 'LLM evals', 'Model routing', 'LangGraph', 'LiteLLM', 'Gemini', 'vLLM', 'Ollama', 'Whisper', 'scikit-learn', 'TensorFlow'] },
  { group: 'Frontend', items: ['React', 'Next.js', 'Redux', 'Tailwind', 'GSAP'] },
  { group: 'Data', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'SQLite', 'Supabase'] },
  { group: 'Tooling', items: ['Git', 'Docker', 'GitHub Actions', 'Vercel', 'Caddy', 'Prometheus', 'Grafana', 'OpenTelemetry', 'pytest', 'Playwright', 'Nginx', 'HAProxy', 'Linux'] },
];

// Every project on GitHub (forks, the profile README and this site left out), newest first.
export const ALL: { name: string; what: string; stack: string; year: string; code?: string; live?: string; shot?: string }[] = [
  { name: 'IssuePilot', what: 'An AI agent that turns issues into pull requests', stack: 'Go, Next.js, Claude', year: '2026', code: 'https://github.com/aswin-c123/issue-pilot', live: 'https://issue-pilot-c123-demo.vercel.app', shot: '/screens/issuepilot.png' },
  { name: 'Night Shift', what: 'Overnight agents that fix flaky tests', stack: 'Node, Gemini', year: '2026', code: 'https://github.com/aswin-c123/night-shift-flaky-hunter' },
  { name: 'Support Agent Evals', what: 'Agent, evals, LLM ops and routing', stack: 'Python, FastAPI, vLLM', year: '2026', code: 'https://github.com/aswin-c123/support-agent-evals' },
  { name: 'HireReady', what: 'Placement prep on a local LLM', stack: 'Go, Next.js, Ollama', year: '2026', code: 'https://github.com/aswin-c123/HIREREADY' },
  { name: 'Expense Tracker', what: 'Log and review spending', stack: 'JavaScript, CSS', year: '2026', code: 'https://github.com/aswin-c123/expense-tracker-aswin-c', live: 'https://expense-tracker-aswin-c.vercel.app' },
  { name: 'NeetCode Submissions', what: 'My solved problems, in Python', stack: 'Python', year: '2026', code: 'https://github.com/aswin-c123/neetcode-submissions' },
  { name: 'AI Plays Snake', what: 'An agent that teaches itself Snake', stack: 'Python, Pygame, RL', year: '2026', code: 'https://github.com/aswin-c123/Training-AI-to-Play-SNAKE-PYGAME' },
  { name: 'Recommendation Engine', what: 'Candidates, scoring and ranking', stack: 'Python, ML', year: '2026', code: 'https://github.com/aswin-c123/POC-49-Recommendation-Engine-Sandbox-Aswin' },
  { name: 'RealRails EV Map', what: 'Charging stations on a live map', stack: 'Next.js, FastAPI', year: '2026', code: 'https://github.com/aswin-c123/realrails-ev-map', live: 'https://realrails-ev-map.vercel.app', shot: '/screens/realrails.png' },
  { name: 'InterviewPrep', what: 'Mock interviews on Whisper and Ollama', stack: 'React, FastAPI', year: '2026', code: 'https://github.com/aswin-c123/INTERVIEWPREP' },
  { name: 'Food Dodger', what: 'An arcade game for desktop and phone', stack: 'JavaScript', year: '2026', code: 'https://github.com/aswin-c123/FOOD-DODGER-Game-', live: 'https://food-dodger-game-fsiq.vercel.app/' },
  { name: 'FinanceHub', what: 'A dashboard for spending patterns', stack: 'React, TypeScript', year: '2026', code: 'https://github.com/aswin-c123/FinanceHub', live: 'https://finance-hub-green.vercel.app', shot: '/screens/financehub.png' },
  { name: 'GSAP Animations', what: 'A scroll-animated site, built to learn GSAP', stack: 'React, GSAP', year: '2026', code: 'https://github.com/aswin-c123/GSAP-Animations-website', live: 'https://gsap-animations-website.vercel.app' },
  { name: 'SpecForge', what: 'AI PC build recommender', stack: 'TypeScript', year: '2025', code: 'https://github.com/aswin-c123/-SpecForge', live: 'https://spec-forge-woad.vercel.app', shot: '/screens/specforge.png' },
  { name: 'Spam Detector', what: 'Spam or ham, by trained classifier', stack: 'Python, scikit-learn', year: '2025', code: 'https://github.com/aswin-c123/spam-detector-app' },
  { name: 'Docu-Copilot', what: 'RAG over long documents, with citations', stack: 'FastAPI, OpenAI', year: '' },
];
