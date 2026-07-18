import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { services } from '../data/services'

export default function Service() {
  const { slug } = useParams()
  const service = slug ? services.find(item => item.slug === slug) : undefined

  if (!service) {
    return (
      <div className="container py-16">
        <h1 className="text-2xl font-bold">Service not found</h1>
        <p className="mt-4">
          <Link to="/services" className="text-sky-600">Back to services</Link>
        </p>
      </div>
    )
  }

  return (
    <div className="container py-16">
      <h1 className="text-3xl font-bold">{service.title}</h1>
      <p className="text-sm uppercase tracking-wide text-sky-600 mt-2">{service.short}</p>
      <p className="mt-6 text-gray-700">{service.details}</p>
      <div className="mt-8">
        <Link to="/services" className="text-sky-600">← Back to services</Link>
      </div>
    </div>
  )
}
