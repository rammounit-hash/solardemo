export type Project = {
  slug: string
  title: string
  category: string
  excerpt: string
  details: string
}

export const projects: Project[] = [
  {
    slug: 'modern-ui',
    title: 'Modern UI Showcase',
    category: 'UI Design',
    excerpt: 'A clean web app dashboard for a SaaS product.',
    details: `This project includes a responsive dashboard, component library, and polished interactions. The interface focuses on clarity, ease of use, and a strong visual hierarchy.`
  },
  {
    slug: 'ecommerce-redesign',
    title: 'E-commerce Redesign',
    category: 'E-commerce',
    excerpt: 'A refreshed storefront experience for online sales.',
    details: `We redesigned checkout flows, product pages, and mobile navigation to improve conversions and brand consistency. The result is faster browsing and more product discoverability.`
  },
  {
    slug: 'marketing-site',
    title: 'Marketing Site Build',
    category: 'Brand Website',
    excerpt: 'A landing page experience built for lead generation.',
    details: `This marketing site highlights service offerings, client stories, and a clear call to action. The build is optimized for performance and responsive across devices.`
  }
]
