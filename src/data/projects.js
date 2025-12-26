export const projectCategories = ['All', 'React', 'UI/UX']

export const projects = [
  {
    id: 'aurora-ui',
    title: 'Aurora UI System',
    category: 'UI/UX',
    summary: 'A glassmorphism component library with neon hover states and accessible patterns.',
    tech: ['Design Systems', 'Tailwind', 'Accessibility'],
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=80',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/example',
    sections: [
      { heading: 'Challenge', body: 'Unify inconsistent UI across multiple products while keeping a premium feel.' },
      { heading: 'Solution', body: 'Created a token-based design system with composable primitives and typography rules.' },
    ],
  },
  {
    id: 'neon-commerce',
    title: 'Neon Commerce',
    category: 'React',
    summary: 'A modern storefront with dynamic routing, animations, and conversion-focused UX.',
    tech: ['React', 'Router', 'Framer Motion'],
    image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/example',
    sections: [
      { heading: 'Highlights', body: 'Animated product flows, lazy-loaded routes, and a responsive checkout layout.' },
      { heading: 'Performance', body: 'Code splitting and image lazy loading improved LCP and time-to-interactive.' },
    ],
  },
  {
    id: 'wind-dashboard',
    title: 'Wind Analytics Dashboard',
    category: 'React',
    summary: 'A dashboard experience with crisp data visuals and a calm serif aesthetic.',
    tech: ['React', 'UI/UX', 'Charts'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/example',
    sections: [
      { heading: 'Scope', body: 'Designed and built key dashboard views with reusable data components.' },
      { heading: 'UX', body: 'Prioritized visual hierarchy, spacing, and color for faster scanning.' },
    ],
  },
  {
    id: 'studio-landing',
    title: 'Studio Landing Page',
    category: 'UI/UX',
    summary: 'A cinematic landing page with gradient lighting and smooth page transitions.',
    tech: ['Tailwind', 'Framer Motion', 'SEO'],
    image: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1400&q=80',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/example',
    sections: [
      { heading: 'Design', body: 'Elegant serif typography combined with glass cards and neon accents.' },
      { heading: 'SEO', body: 'Per-page meta tags and structured layout improved crawlability.' },
    ],
  },
  {
    id: 'portfolio-pro',
    title: 'Portfolio Pro Template',
    category: 'React',
    summary: 'A multi-page portfolio template with dynamic routes and content modules.',
    tech: ['React', 'Vite', 'Tailwind'],
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1400&q=80',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/example',
    sections: [
      { heading: 'Routing', body: 'Built static and dynamic routes with code splitting for fast navigation.' },
      { heading: 'Content', body: 'Data-driven project and blog modules keep the site easy to update.' },
    ],
  },
  {
    id: 'violet-contact',
    title: 'Violet Contact Flow',
    category: 'UI/UX',
    summary: 'A form UX rework with validation states and a clean, modern map section.',
    tech: ['Forms', 'EmailJS', 'UX Writing'],
    image: 'https://images.unsplash.com/photo-1523961131990-5ea7c61b2107?auto=format&fit=crop&w=1400&q=80',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/example',
    sections: [
      { heading: 'Problem', body: 'Low contact conversion due to unclear fields and weak feedback states.' },
      { heading: 'Fix', body: 'Added guided validation, strong CTA, and clarity-first field labels.' },
    ],
  },
]

export function getProjectById(id) {
  return projects.find((p) => p.id === id)
}
