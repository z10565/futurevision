export const FIELDS = [
  {
    id: 'arts',
    label: 'Arts',
    description: 'Creative direction, visual storytelling, and aesthetic architecture.',
    icon: '🎨',
    color: 'sand',
    careers: [
      'UX Designer',
      'Creative Director',
      'Brand Strategist',
      'Motion Designer',
      'Product Designer',
      'Art Director',
    ],
  },
  {
    id: 'systems',
    label: 'Systems',
    description: 'Infrastructure, architecture, and complex organisational flow.',
    icon: '⚙️',
    color: 'teal',
    careers: [
      'Systems Architect',
      'DevOps Engineer',
      'Cloud Infrastructure Engineer',
      'Platform Engineer',
      'Solutions Engineer',
      'Site Reliability Engineer',
    ],
  },
  {
    id: 'stem',
    label: 'STEM',
    description: 'Algorithm development, data science, and technical logic.',
    icon: '💻',
    color: 'green',
    careers: [
      'Machine Learning Engineer',
      'Data Scientist',
      'Software Engineer',
      'AI Research Scientist',
      'Bioinformatics Analyst',
      'Quantitative Analyst',
    ],
  },
  {
    id: 'physical',
    label: 'Physical',
    description: 'Robotics, hardware, and real-world implementation.',
    icon: '🤖',
    color: 'pink',
    careers: [
      'Robotics Engineer',
      'Biomedical Engineer',
      'Hardware Engineer',
      'Mechanical Engineer',
      'Aerospace Engineer',
      'Manufacturing Technologist',
    ],
  },
];

export const FIELD_COLORS_YOUTH = {
  arts: 'bg-youth-sand',
  systems: 'bg-youth-teal text-white',
  stem: 'bg-youth-green',
  physical: 'bg-youth-pink text-white',
};
