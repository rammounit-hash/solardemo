import React from 'react'

type Props = {
  title: string
  description?: string
  img: string
}

export default function Card({ title, description, img }: Props) {
  return (
    <article className="card">
      <div className="card-img">
        <img src={img} alt={title} className="w-full h-full object-cover" />
      </div>
      <div className="card-body">
        <h3 className="text-lg font-semibold">{title}</h3>
        {description && <p className="mt-2 text-sm text-gray-600">{description}</p>}
      </div>
    </article>
  )
}
