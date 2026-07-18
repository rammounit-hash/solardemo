import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [servicesSubmenuOpen, setServicesSubmenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white">
      {/* Top Info Bar */}
      <div className="hidden md:block bg-gradient-to-r from-orange-600 to-orange-500 text-white py-3 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
          <div className="flex gap-6">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06m0 0L8 10m0 0l4.001-4.001m0 0l1.853 11.071A1 1 0 0115.383 18h-2.153a1 1 0 01-.986-.836l-.74-4.435m0 0L12 10m0 0l-4.001 4.001" />
              </svg>
              <span>+123-456-7890</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              <span>info@sunspot.com</span>
            </div>
          </div>
          <div className="flex gap-4">
            <a href="#facebook" className="hover:opacity-80 transition">f</a>
            <a href="#twitter" className="hover:opacity-80 transition">𝕏</a>
            <a href="#instagram" className="hover:opacity-80 transition">📷</a>
            <a href="#linkedin" className="hover:opacity-80 transition">in</a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-r from-orange-600 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                ☀
              </div>
              <span className="text-xl font-bold text-gray-900">Solardev</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 flex-1 ml-16">
            <Link to="/" className="text-gray-700 hover:text-orange-600 font-medium transition">
              Home
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-orange-600 font-medium transition">
              About
            </Link>

            {/* Services Dropdown */}
            <div className="relative group">
              <button className="text-gray-700 hover:text-orange-600 font-medium transition flex items-center gap-1">
                Services
                <svg className="w-4 h-4 transform group-hover:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </button>
              
              {/* Submenu */}
              <div className="absolute left-0 mt-0 w-48 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2 z-50">
                <Link
                  to="/services"
                  className="block px-4 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition"
                >
                  All Services
                </Link>
                <Link
                  to="/pricing"
                  className="block px-4 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition"
                >
                  Pricing Plans
                </Link>
                <Link
                  to="/resources"
                  className="block px-4 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition"
                >
                  Resources & Guides
                </Link>
              </div>
            </div>

            <Link to="/portfolio" className="text-gray-700 hover:text-orange-600 font-medium transition">
              Portfolio
            </Link>
            <Link to="/pricing" className="text-gray-700 hover:text-orange-600 font-medium transition">
              Pricing
            </Link>
            <Link to="/resources" className="text-gray-700 hover:text-orange-600 font-medium transition">
              Resources
            </Link>
            <Link to="/blog" className="text-gray-700 hover:text-orange-600 font-medium transition">
              Blog
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-orange-600 font-medium transition">
              Contact
            </Link>
          </div>

          {/* Right Section */}
          <div className="hidden md:flex items-center gap-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-orange-600"
              />
            </div>
            <Link
              to="/contact"
              className="px-6 py-2 bg-gradient-to-r from-orange-600 to-orange-500 text-white rounded-lg font-semibold hover:shadow-lg transition"
            >
              Get Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 px-4 py-4 space-y-3">
            <Link to="/" className="block text-gray-700 hover:text-orange-600 py-2">Home</Link>
            <Link to="/about" className="block text-gray-700 hover:text-orange-600 py-2">About</Link>
            
            {/* Mobile Services Submenu */}
            <div>
              <button
                onClick={() => setServicesSubmenuOpen(!servicesSubmenuOpen)}
                className="w-full text-left text-gray-700 hover:text-orange-600 py-2 flex items-center justify-between"
              >
                Services
                <svg className={`w-4 h-4 transform transition-transform ${servicesSubmenuOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </button>
              {servicesSubmenuOpen && (
                <div className="pl-4 space-y-2 mt-2 border-l-2 border-orange-600">
                  <Link to="/services" className="block text-gray-600 hover:text-orange-600 py-1 text-sm">All Services</Link>
                  <Link to="/pricing" className="block text-gray-600 hover:text-orange-600 py-1 text-sm">Pricing Plans</Link>
                  <Link to="/resources" className="block text-gray-600 hover:text-orange-600 py-1 text-sm">Resources & Guides</Link>
                </div>
              )}
            </div>

            <Link to="/portfolio" className="block text-gray-700 hover:text-orange-600 py-2">Portfolio</Link>
            <Link to="/pricing" className="block text-gray-700 hover:text-orange-600 py-2">Pricing</Link>
            <Link to="/resources" className="block text-gray-700 hover:text-orange-600 py-2">Resources</Link>
            <Link to="/blog" className="block text-gray-700 hover:text-orange-600 py-2">Blog</Link>
            <Link to="/contact" className="block text-gray-700 hover:text-orange-600 py-2">Contact</Link>
            <Link to="/contact" className="block w-full px-4 py-2 bg-gradient-to-r from-orange-600 to-orange-500 text-white rounded-lg font-semibold text-center">
              Get Quote
            </Link>
          </div>
        )}
      </nav>
    </header>
  )
}
