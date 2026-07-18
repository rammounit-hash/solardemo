import React from 'react'

export default function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      name: 'John Smith',
      title: 'Homeowner, California',
      content: 'Solardev installed our solar system 3 years ago and we\'ve saved over $15,000 on electricity bills. Their team was professional and the quality is outstanding.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
    },
    {
      id: 2,
      name: 'Maria Garcia',
      title: 'Business Owner, Texas',
      content: 'The best investment we made for our commercial property. Solardev handled everything from design to installation. Highly recommended!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
    },
    {
      id: 3,
      name: 'David Chen',
      title: 'Property Manager, Florida',
      content: 'Outstanding customer service and support. They answered all my questions and the maintenance team is always responsive. Five stars!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop'
    },
    {
      id: 4,
      name: 'Sarah Johnson',
      title: 'Eco-Conscious Homeowner, New York',
      content: 'Going solar was easy with Solardev. They made the entire process transparent and hassle-free. Great company with great values.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop'
    }
  ]

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[...Array(rating)].map((_, i) => (
          <span key={i} className="text-yellow-400">⭐</span>
        ))}
      </div>
    )
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-orange-600 font-semibold text-lg">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6">
            What Our Clients Say
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Don't just take our word for it. Hear from thousands of satisfied customers who have made the switch to solar energy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-start gap-4 mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{testimonial.name}</h3>
                  <p className="text-orange-600 text-sm font-semibold">{testimonial.title}</p>
                </div>
              </div>
              <div className="mb-4">
                {renderStars(testimonial.rating)}
              </div>
              <p className="text-gray-700 leading-relaxed italic">
                "{testimonial.content}"
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block bg-gradient-to-r from-orange-100 to-orange-50 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Join Thousands of Happy Customers</h3>
            <p className="text-gray-600 mb-6">Start your solar journey today and see the difference</p>
            <button className="px-8 py-3 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold rounded-lg hover:shadow-lg transition-all">
              Get Your Free Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
