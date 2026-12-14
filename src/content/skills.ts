export type SkillGroup = {
  title: string
  items: { name: string; note: string }[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Building',
    items: [
      { name: 'Web development', note: 'Core' },
      { name: 'JavaScript / TypeScript', note: 'Language' },
      { name: 'HTML & CSS', note: 'Front end' },
      { name: 'React', note: 'Front end' },
      { name: 'Node.js', note: 'Back end' },
      { name: 'API integration', note: 'Back end' },
      { name: 'Databases', note: 'Data' },
      { name: 'AI tools & automation', note: 'Exploration' },
    ],
  },
  {
    title: 'Working',
    items: [
      { name: 'Problem solving', note: 'Approach' },
      { name: 'Self-directed learning', note: 'Growth' },
      { name: 'Creative thinking', note: 'Ideas' },
      { name: 'Adaptability', note: 'Mindset' },
      { name: 'Attention to detail', note: 'Craft' },
      { name: 'Project ownership', note: 'Execution' },
      { name: 'Communication', note: 'Teamwork' },
    ],
  },
]
