export type JourneyItem = {
  period: string
  title: string
  description: string
  kind: string
}

export const journey: JourneyItem[] = [
  {
    period: '2026 — now',
    title: 'Freelance software engineer',
    description:
      'Building web apps, AI tools, and digital services for clients, from the first sketch to the deployed product.',
    kind: 'Work',
  },
  {
    period: '2023 — 2026',
    title: 'Senior high school',
    description:
      'Where the curiosity started: tinkering with code, breaking things, and learning to put them back together.',
    kind: 'School',
  },
]
