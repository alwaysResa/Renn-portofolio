export type Project = {
  slug: string
  title: string
  category: string
  year: string
  description: string
  stack: string[]
  // Links are optional: only filled fields are rendered.
  repo?: string
  live?: string
  // TODO: add a screenshot at /public/projects/<slug>.webp and set it here.
  image?: string
  featured?: boolean
  private?: boolean
}

export const projects: Project[] = [
  {
    slug: 'resa-ai-bot',
    title: 'RESA AI Bot',
    category: 'AI & automation',
    year: '2024',
    description:
      'An AI assistant on chat with productivity, media, and utility tools. Handles long-running tasks and returns structured results.',
    stack: ['TypeScript', 'Node.js', 'LLM APIs'],
    image: '/projects/resa-ai-bot.webp',
    live: 'https://bot.resa.ai.id',
    featured: true,
  },
  {
    slug: 'momoci',
    title: 'Momoci',
    category: 'Entertainment',
    year: '2024',
    description:
      'A place to browse films, read what they are about, and decide what to watch next without jumping between tabs.',
    stack: ['React', 'Public API'],
    image: '/projects/momoci.webp',
    private: true,
  },
  {
    slug: 'temp-mail',
    title: 'Temp Mail',
    category: 'Utility',
    year: '2024',
    description:
      'Temporary email for receiving disposable messages without signing up.',
    stack: ['Web', 'Email'],
    image: '/projects/temp-mail.webp',
    live: 'https://tmpmail.resa.my.id',
  },
  {
    slug: 'bot-dashboard',
    title: 'Bot Dashboard',
    category: 'Monitoring',
    year: '2023',
    description:
      'A dashboard for uptime, status, and activity across several bots, with history charts and alerting when something goes quiet.',
    stack: ['React', 'Node.js', 'SQLite'],
    image: '/projects/bot-dashboard.webp',
    live: 'https://bot.resa.ai.id',
  },
  {
    slug: 'resa-store',
    title: 'Resa Store',
    category: 'Commerce',
    year: '2023',
    description:
      'A digital top-up store with a short checkout flow: pick a product, pay, and get the order confirmed in one screen.',
    stack: ['Next.js', 'Payments API'],
    image: '/projects/resa-store.webp',
    private: true,
  },
  {
    slug: 'resacademy',
    title: 'Resacademy',
    category: 'Education',
    year: '2022',
    description:
      'An online tryout platform for practicing exam questions, with timed sessions and per-topic score breakdowns.',
    stack: ['React', 'Node.js', 'PostgreSQL'],
    image: '/projects/resacademy.webp',
    live: 'https://resacade.my.id',
  },
  {
    slug: 'ai-detector',
    title: 'AI Detector',
    category: 'AI & analysis',
    year: '2026',
    description:
      'Analyzes text to tell whether it was written by AI or a human, with per-sentence explanations and stylometry stats.',
    stack: ['Python', 'FastAPI', 'JavaScript'],
    image: '/projects/ai-detector.webp',
    repo: 'https://github.com/alwaysResa/LLM-Detector',
  },
]
