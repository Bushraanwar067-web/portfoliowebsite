export const postCategories = ['All', 'React', 'UI/UX', 'Performance']

export const posts = [
  {
    slug: 'serif-ui-that-feels-modern',
    title: 'Serif UI That Still Feels Modern',
    category: 'UI/UX',
    readTime: '6 min',
    excerpt: 'How to pair elegant serif type with glassmorphism and keep everything crisp on mobile.',
    heroImage: 'https://images.unsplash.com/photo-1526498460520-4c246339dccb?auto=format&fit=crop&w=1400&q=80',
    sections: [
      { id: 'why-serif', title: 'Why serif works', body: 'Serif typography adds authority and warmth when paired with modern spacing.' },
      { id: 'spacing', title: 'Spacing rules', body: 'Use generous line-height and consistent rhythm to avoid visual clutter.' },
      { id: 'contrast', title: 'Contrast and glow', body: 'Neon accents should be subtle; let them guide attention, not overwhelm.' },
    ],
  },
  {
    slug: 'react-router-v6-patterns',
    title: 'React Router v6 Patterns for Portfolios',
    category: 'React',
    readTime: '7 min',
    excerpt: 'Dynamic routes, lazy loading, and smooth transitions that feel native.',
    heroImage: 'https://images.unsplash.com/photo-1555066932-cc25383dcd3b?auto=format&fit=crop&w=1400&q=80',
    sections: [
      { id: 'structure', title: 'A clean route structure', body: 'Keep pages in a dedicated folder and load with React.lazy for code splitting.' },
      { id: 'transitions', title: 'AnimatePresence transitions', body: 'Key routes by pathname and use a shared motion wrapper per page.' },
      { id: 'seo', title: 'SEO per page', body: 'Use Helmet to update title/description based on route params.' },
    ],
  },
  {
    slug: 'framer-motion-microinteractions',
    title: 'Framer Motion Microinteractions',
    category: 'UI/UX',
    readTime: '5 min',
    excerpt: 'Small interactions that feel premium: hover, tap, and scroll-based movement.',
    heroImage: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1400&q=80',
    sections: [
      { id: 'principles', title: 'Principles', body: 'Use motion to communicate hierarchy and cause/effect.' },
      { id: 'hover', title: 'Hover states', body: 'Prefer subtle scale + glow rather than large movement.' },
      { id: 'reduced-motion', title: 'Reduced motion', body: 'Respect prefers-reduced-motion and keep transitions short.' },
    ],
  },
  {
    slug: 'vite-performance-checklist',
    title: 'Vite Performance Checklist',
    category: 'Performance',
    readTime: '8 min',
    excerpt: 'Practical steps: code splitting, image lazy loading, and sensible component boundaries.',
    heroImage: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=1400&q=80',
    sections: [
      { id: 'splitting', title: 'Route splitting', body: 'Lazy-load route components and keep shared UI in the shell.' },
      { id: 'images', title: 'Images', body: 'Use modern formats and lazy loading; avoid huge hero images without compression.' },
      { id: 'metrics', title: 'Measure', body: 'Use Lighthouse and web vitals to validate improvements.' },
    ],
  },
]

export function getPostBySlug(slug) {
  return posts.find((p) => p.slug === slug)
}

export function getRelatedPosts(slug, limit = 2) {
  const current = getPostBySlug(slug)
  if (!current) return []

  return posts.filter((p) => p.slug !== slug && p.category === current.category).slice(0, limit)
}
