export type Service = {
  slug: string
  title: string
  short: string
  description: string
  details: string
}

export const services: Service[] = [
  {
    slug: 'design',
    title: 'Design',
    short: 'UI/UX design and branding',
    description: 'Modern interfaces that feel polished and intuitive.',
    details: `We create accessible, user-focused designs for web and mobile products. Our work includes brand systems, interaction design, and visual direction that helps customers feel confident and engaged.`
  },
  {
    slug: 'development',
    title: 'Development',
    short: 'React, Vite, Tailwind CSS',
    description: 'Fast, responsive front-end development with modern tools.',
    details: `We build production-ready applications using React, Vite, and TypeScript. Our code is structured for maintainability, performance, and ongoing improvement.`
  },
  {
    slug: 'consulting',
    title: 'Consulting',
    short: 'Strategy, planning, and technical review',
    description: 'Guidance for product strategy, launches, and architecture.',
    details: `We help teams plan product roadmaps, analyze technical options, and ensure the final solution matches business goals. Our consulting work is practical, clear, and action oriented.`
  }
]
