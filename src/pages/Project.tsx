import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { projects } from '../data/portfolio'

export default function Project() {
  const { slug } = useParams()
  const project = slug ? projects.find(item => item.slug === slug) : undefined

  if (!project) {
    return (
      <div className="container py-16">
        <h1 className="text-2xl font-bold">Project not found</h1>
        <p className="mt-4">
          <Link to="/portfolio" className="text-sky-600">Back to portfolio</Link>
        </p>
      </div>
    )
  }

  return (
    <div className="container py-16">
      <h1 className="text-3xl font-bold">{project.title}</h1>
      <p className="text-sm uppercase tracking-wide text-sky-600 mt-2">{project.category}</p>
      <p className="mt-6 text-gray-700">{project.details}</p>
      <div className="mt-8">
        <Link to="/portfolio" className="text-sky-600">← Back to portfolio</Link>
      </div>
    </div>
  )
}
