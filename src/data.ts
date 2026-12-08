export type Project = {
  title: string
  subtitle?: string
  category: string
  description: string
  thumbnail: string
  driveId: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    title: 'HEAT INEQUALITY',
    subtitle: "Who Can Escape the City's Heat?",
    category: 'Documentary Film',
    description:
      'An exploration of the unequal experience of urban heat in Dhaka, documenting the challenges faced by outdoor workers and everyday communities.',
    thumbnail: './images/projects/heat-inequality.jpg',
    driveId: '1iN4p8nZhmc1HSPrWjOCwAt8GQ7ekcrLq',
    featured: true,
  },
  {
    title: 'INK DANCE',
    category: 'Dance Film',
    description: 'A cinematic dance performance showcasing movement, rhythm, expression, and visual storytelling.',
    thumbnail: './images/projects/ink-dance.jpg',
    driveId: '1CkGScmkMPpLbVa0atrPcFP04DWMfXf7J',
  },
  {
    title: 'TU MERI',
    category: 'Dance Performance',
    description: 'A creative dance video combining expressive performance and cinematic presentation.',
    thumbnail: './images/projects/tu-meri.jpg',
    driveId: '1dAg1ua0zuDUi9oNDtO732M_WW2XlAySV',
  },
  {
    title: 'DILRUBA',
    category: 'Dance Performance',
    description: 'A performance-focused dance video exploring rhythm, movement, and creative expression.',
    thumbnail: './images/projects/dilruba.jpg',
    driveId: '1sYBDfmXyGdfFIU0vnk5C4ABKHChrRUXG',
  },
  {
    title: "CHEF'S TABLE",
    category: 'Brand Promotional Film',
    description: 'A promotional film developed through creative visualization, visual presentation, and promotional storytelling.',
    thumbnail: './images/projects/chefs-table.jpg',
    driveId: '1VCR3_VxPF7ghjgrFP6W1MK_PqQkHJW3y',
  },
]

