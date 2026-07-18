import React from 'react'
import { Link } from 'react-router-dom'

export default function About() {
  const team = [
    {
      id: 1,
      name: 'James Mitchell',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      bio: '20+ years in renewable energy'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      role: 'Chief Technology Officer',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
      bio: 'Solar engineering expert'
    },
    {
      id: 3,
      name: 'Michael Chen',
      role: 'Operations Director',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
      bio: 'Project management specialist'
    },
    {
      id: 4,
      name: 'Emma Davis',
      role: 'Customer Success Manager',
      image: 'https://images.unsplash.com/photo-1507214246153-ff1ee4354de2?w=400&h=400&fit=crop',
      bio: 'Customer satisfaction advocate'
    }
  ]

  const values = [
    {
      icon: '🌱',
      title: 'Sustainability',
      description: 'We believe in renewable energy as the future of power generation for our planet.'
    },
    {
      icon: '🤝',
      title: 'Integrity',
      description: 'We operate with transparency and honesty in all our business dealings.'
    },
    {
      icon: '💡',
      title: 'Innovation',
      description: 'Continuously improving technology and processes to serve our customers better.'
    },
    {
      icon: '🎯',
      title: 'Excellence',
      description: 'Committed to delivering the highest quality solar solutions and services.'
    }
  ]

  const milestones = [
    { year: '2010', event: 'Founded Solardev with a vision for renewable energy' },
    { year: '2014', event: 'Installed 1,000th solar system' },
    { year: '2017', event: 'Expanded to 15 states across the nation' },
    { year: '2020', event: 'Reached 50MW of installed capacity' },
    { year: '2022', event: 'Certified as Top 100 Solar Companies' },
    { year: '2024', event: '5,000+ systems installed, $500M+ customer savings' }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-24">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">About Solardev</h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            Pioneering sustainable solar energy solutions for homes and businesses across America since 2010.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Solardev was founded in 2010 with a simple mission: to make solar energy accessible and affordable for everyone. Our founder, James Mitchell, recognized the untapped potential of renewable energy and set out to revolutionize the industry.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                What started as a small installation company has grown into a leading solar energy provider serving over 5,000 customers across 50 states. We've helped families and businesses save over $500 million in energy costs while reducing carbon emissions.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Today, we remain committed to our core values: sustainability, integrity, innovation, and excellence. Every installation represents our dedication to creating a cleaner, more sustainable future for the next generation.
              </p>
              <Link
                to="/contact"
                className="inline-block px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-lg transition"
              >
                Join Our Mission
              </Link>
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop"
                alt="Solardev Team"
                className="w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              These principles guide everything we do at Solardev
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, idx) => (
              <div key={idx} className="bg-white p-8 rounded-lg shadow-md text-center">
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-gray-600 text-lg">Key milestones in Solardev's growth</p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-orange-600 to-orange-500"></div>

            <div className="space-y-8 md:space-y-0">
              {milestones.map((milestone, idx) => (
                <div key={idx} className={`md:flex ${idx % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`md:w-1/2 ${idx % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'}`}>
                    <div className="bg-white p-6 rounded-lg shadow-md">
                      <div className="text-2xl font-bold text-orange-600 mb-2">{milestone.year}</div>
                      <p className="text-gray-700">{milestone.event}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex md:w-1/2 justify-center">
                    <div className="w-4 h-4 bg-orange-600 rounded-full mt-6 shadow-lg"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Leadership Team</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Experienced professionals dedicated to advancing renewable energy
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div key={member.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-orange-600 font-semibold mb-2">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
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
              <div className="text-4xl md:text-5xl font-bold mb-2">14+</div>
              <p className="text-orange-100">Years in Business</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">5000+</div>
              <p className="text-orange-100">Happy Customers</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">2.5M+</div>
              <p className="text-orange-100">kW Installed</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">50+</div>
              <p className="text-orange-100">States Served</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Ready to Join Us?</h2>
          <p className="text-gray-600 text-lg mb-8">
            Be part of the solar revolution. Let Solardev help you transition to clean, renewable energy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/services"
              className="px-8 py-3 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold rounded-lg hover:shadow-lg transition"
            >
              Explore Our Services
            </Link>
            <Link
              to="/contact"
              className="px-8 py-3 border-2 border-gray-400 text-gray-700 font-bold rounded-lg hover:border-orange-600 hover:text-orange-600 transition"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
