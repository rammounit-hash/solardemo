export type Post = {
  slug: string
  title: string
  date: string
  excerpt: string
  content: string
}

export const posts: Post[] = [
  {
    slug: 'introducing-solardev',
    title: 'Introducing Solardev',
    date: '2026-07-18',
    excerpt: 'Announcing Solardev — a small studio focused on modern web experiences.',
    content: `<p>Welcome to Solardev. We build fast, accessible websites using modern tools like React, Vite, and Tailwind CSS.</p>
<p>This is sample content for the first blog post.</p>`
  },
  {
    slug: 'design-systems-best-practices',
    title: 'Design Systems: Best Practices',
    date: '2026-06-02',
    excerpt: 'How to structure scalable design systems for teams of any size.',
    content: `<p>Design systems scale teams by providing reusable components, tokens, and documentation.</p>`
  }
]

export function getPostBySlug(slug: string) {
  return posts.find(p => p.slug === slug)
}
