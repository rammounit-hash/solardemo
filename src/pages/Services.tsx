import React from 'react'
import { Link } from 'react-router-dom'

export default function Services() {
  const services = [
    {
      id: 1,
      icon: '☀️',
      title: 'Solar Panel Installation',
      description: 'Professional installation of high-efficiency solar panels for residential and commercial properties.',
      details: 'Our certified technicians will install premium solar panels tailored to your energy needs. We handle everything from site assessment to final connections.',
      features: ['Premium equipment', 'Expert installation', '25-year warranty', 'Free site assessment']
    },
    {
      id: 2,
      icon: '⚡',
      title: 'Energy System Design',
      description: 'Custom solar energy systems designed to maximize efficiency and meet your specific needs.',
      details: 'We analyze your energy consumption and design a system that provides optimal coverage while maximizing your ROI.',
      features: ['Custom design', 'Energy analysis', '3D visualization', 'Performance modeling']
    },
    {
      id: 3,
      icon: '🔧',
      title: 'Maintenance & Support',
      description: '24/7 maintenance and technical support to keep your solar system running optimally.',
      details: 'Our support team provides regular maintenance, cleaning, and immediate assistance for any system issues.',
      features: ['24/7 support', 'Regular maintenance', 'Cleaning services', 'Remote monitoring']
    },
    {
      id: 4,
      icon: '💰',
      title: 'Financing Solutions',
      description: 'Flexible financing options including solar loans and leasing programs.',
      details: 'Make solar energy affordable with our multiple financing options. No money down programs available.',
      features: ['Solar loans', 'Lease options', 'Power purchase agreements', 'Tax credit assistance']
    },
    {
      id: 5,
      icon: '📊',
      title: 'Energy Monitoring',
      description: 'Real-time monitoring and analytics to track your solar system performance.',
      details: 'Monitor your energy production in real-time with our advanced monitoring dashboard. Get detailed insights into your energy savings.',
      features: ['Real-time dashboard', 'Performance analytics', 'Mobile app', 'Alert notifications']
    },
    {
      id: 6,
      icon: '🌍',
      title: 'Sustainability Consulting',
      description: 'Expert consulting to integrate renewable energy into your business strategy.',
      details: 'Work with our sustainability experts to develop a comprehensive renewable energy strategy for your organization.',
      features: ['Strategic planning', 'ROI analysis', 'Government incentives', 'Carbon offset tracking']
    }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-24">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            Comprehensive solar energy solutions from consultation to maintenance. We're your complete solar partner.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-100 hover:border-orange-300"
              >
                <div className="p-8">
                  <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>

                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Key Features:</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                          <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to="/"
                    className="inline-block px-6 py-2 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-lg transition-colors duration-200"
                  >
                    Learn More →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Our Process</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              From consultation to installation and beyond, we guide you through every step.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { num: '01', title: 'Consultation', desc: 'Free site assessment and energy audit' },
              { num: '02', title: 'Design', desc: 'Custom system design and proposal' },
              { num: '03', title: 'Installation', desc: 'Professional installation by certified team' },
              { num: '04', title: 'Support', desc: '25-year warranty and ongoing support' }
            ].map((step, idx) => (
              <div key={idx} className="text-center relative">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-600 to-orange-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                  {step.num}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
                {idx < 3 && (
                  <div className="hidden md:block absolute top-8 -right-4 text-orange-400 text-3xl">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-orange-500 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Go Solar?</h2>
          <p className="text-lg mb-8 text-orange-100">
            Schedule your free consultation today and discover which service is right for you.
          </p>
          <button className="px-8 py-3 bg-white text-orange-600 font-bold rounded-lg hover:bg-orange-50 transition-all transform hover:scale-105">
            Schedule Free Consultation
          </button>
        </div>
      </section>
    </div>
  )
}
