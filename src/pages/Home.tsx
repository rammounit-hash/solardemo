import React from 'react'
import HeroCarousel from '../components/HeroCarousel'
import AboutSection from '../components/AboutSection'
import TestimonialsSection from '../components/TestimonialsSection'
import FAQSection from '../components/FAQSection'
import ContactForm from '../components/ContactForm'

export default function Home() {
  const services = [
    {
      id: 1,
      icon: '☀️',
      title: 'Solar Panel Installation',
      description: 'Professional installation of high-efficiency solar panels for residential and commercial properties.'
    },
    {
      id: 2,
      icon: '⚡',
      title: 'Energy System Design',
      description: 'Custom solar energy systems designed to maximize efficiency and meet your specific needs.'
    },
    {
      id: 3,
      icon: '🔧',
      title: 'Maintenance & Support',
      description: '24/7 maintenance and technical support to keep your solar system running optimally.'
    },
    {
      id: 4,
      icon: '💰',
      title: 'Financing Solutions',
      description: 'Flexible financing options including solar loans and leasing programs.'
    },
    {
      id: 5,
      icon: '📊',
      title: 'Energy Monitoring',
      description: 'Real-time monitoring and analytics to track your solar system performance.'
    },
    {
      id: 6,
      icon: '🌍',
      title: 'Sustainability Consulting',
      description: 'Expert consulting to integrate renewable energy into your business strategy.'
    }
  ]

  const projects = [
    {
      id: 1,
      title: 'Residential Solar System',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      location: 'California, USA'
    },
    {
      id: 2,
      title: 'Commercial Solar Farm',
      image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1d?w=400&h=300&fit=crop',
      location: 'Texas, USA'
    },
    {
      id: 3,
      title: 'Industrial Solar Installation',
      image: 'https://images.unsplash.com/photo-1509391366360-2e938aa1ef14?w=400&h=300&fit=crop',
      location: 'Florida, USA'
    }
  ]

  return (
    <div>
      {/* Hero Carousel */}
      <HeroCarousel />

      {/* About Section */}
      <AboutSection />

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-orange-600 font-semibold text-lg">Our Services</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6">
              Comprehensive Solar Solutions for Every Need
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              From installation to maintenance, we provide complete solar energy services tailored to your requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-orange-600 font-semibold text-lg">Recent Projects</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6">
              Successful Solar Installations
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Browse some of our latest completed solar energy projects across the nation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-orange-600 font-semibold flex items-center gap-2">
                    📍 {project.location}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="/portfolio"
              className="inline-block px-8 py-3 border-2 border-orange-600 text-orange-600 font-bold rounded-lg hover:bg-orange-50 transition-all"
            >
              View All Projects
            </a>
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
              <div className="text-4xl md:text-5xl font-bold mb-2">15+</div>
              <p className="text-orange-100">Years Experience</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">95%</div>
              <p className="text-orange-100">Customer Satisfaction</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">50MW+</div>
              <p className="text-orange-100">Energy Generated</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* FAQ Section */}
      <FAQSection />

      {/* Contact Form Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-orange-600 font-semibold text-lg">Get in Touch</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6">
              Contact Our Team
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Have questions? Our solar experts are here to help. Fill out the form below and we'll get back to you shortly.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Ready to Go Solar?
          </h2>
          <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
            Get a free quote today and discover how much you can save with solar energy. Our experts are ready to help you transition to clean, renewable power.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold rounded-lg hover:shadow-lg transition-all transform hover:scale-105">
              Get Free Quote
            </button>
            <button className="px-8 py-3 border-2 border-gray-400 text-gray-700 font-bold rounded-lg hover:border-orange-600 hover:text-orange-600 transition-all">
              Contact Sales
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
