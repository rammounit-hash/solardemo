import React, { useState } from 'react'

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('all')

  const projects = [
    {
      id: 1,
      title: 'Residential Solar System',
      location: 'San Francisco, CA',
      type: 'residential',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop',
      capacity: '8.5 kW',
      savings: '$1,500/year',
      description: 'Complete residential solar installation for a family home'
    },
    {
      id: 2,
      title: 'Commercial Solar Farm',
      location: 'Austin, TX',
      type: 'commercial',
      image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1d?w=600&h=400&fit=crop',
      capacity: '150 kW',
      savings: '$35,000/year',
      description: 'Large-scale commercial solar installation'
    },
    {
      id: 3,
      title: 'Industrial Solar Installation',
      location: 'Tampa, FL',
      type: 'industrial',
      image: 'https://images.unsplash.com/photo-1509391366360-2e938aa1ef14?w=600&h=400&fit=crop',
      capacity: '250 kW',
      savings: '$60,000/year',
      description: 'Industrial warehouse solar power system'
    },
    {
      id: 4,
      title: 'Suburban Home Solar',
      location: 'Denver, CO',
      type: 'residential',
      image: 'https://images.unsplash.com/photo-1497435334941-0fa306a01d2d?w=600&h=400&fit=crop',
      capacity: '10 kW',
      savings: '$1,800/year',
      description: 'Modern residential solar installation'
    },
    {
      id: 5,
      title: 'Office Building Solar',
      location: 'Seattle, WA',
      type: 'commercial',
      image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&h=400&fit=crop',
      capacity: '75 kW',
      savings: '$18,000/year',
      description: 'Corporate office building solar system'
    },
    {
      id: 6,
      title: 'Community Solar Project',
      location: 'Portland, OR',
      type: 'community',
      image: 'https://images.unsplash.com/photo-1466611653033-d7cecba28b45?w=600&h=400&fit=crop',
      capacity: '500 kW',
      savings: '$120,000/year',
      description: 'Community-based solar energy project'
    }
  ]

  const filters = [
    { label: 'All Projects', value: 'all' },
    { label: 'Residential', value: 'residential' },
    { label: 'Commercial', value: 'commercial' },
    { label: 'Industrial', value: 'industrial' },
    { label: 'Community', value: 'community' }
  ]

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(project => project.type === activeFilter)

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-24">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Our Projects</h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            See the solar installations we've completed across the country, from residential homes to large commercial facilities.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap gap-4 justify-center">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`px-6 py-2 rounded-lg font-semibold transition-all duration-200 ${
                  activeFilter === filter.value
                    ? 'bg-orange-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-orange-600'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-100"
              >
                <div className="relative overflow-hidden h-64">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                    <div className="p-4 text-white w-full">
                      <p className="text-sm font-semibold text-orange-300">{project.type.toUpperCase()}</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-sm text-gray-600 mb-4 flex items-center gap-2">
                    📍 {project.location}
                  </p>

                  <p className="text-gray-700 mb-4 text-sm">{project.description}</p>

                  <div className="grid grid-cols-2 gap-4 mb-6 text-center">
                    <div className="bg-orange-50 rounded p-3">
                      <p className="text-2xl font-bold text-orange-600">{project.capacity}</p>
                      <p className="text-xs text-gray-600">Capacity</p>
                    </div>
                    <div className="bg-green-50 rounded p-3">
                      <p className="text-2xl font-bold text-green-600">{project.savings}</p>
                      <p className="text-xs text-gray-600">Annual Savings</p>
                    </div>
                  </div>

                  <button className="w-full px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-lg transition-colors duration-200">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-orange-600 to-orange-500 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">5000+</div>
              <p className="text-orange-100">Systems Installed</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">2.5M+</div>
              <p className="text-orange-100">kW Installed</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">$500M+</div>
              <p className="text-orange-100">Customer Savings</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">50+</div>
              <p className="text-orange-100">States Served</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Your Project Could Be Next
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Join thousands of satisfied customers who have switched to solar energy with Solardev.
          </p>
          <button className="px-8 py-3 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold rounded-lg hover:shadow-lg transition-all transform hover:scale-105">
            Start Your Free Assessment
          </button>
        </div>
      </section>
    </div>
  )
}
