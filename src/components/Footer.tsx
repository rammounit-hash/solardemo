import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  const [email, setEmail] = useState('')

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    alert(`Thank you for subscribing with ${email}!`)
    setEmail('')
  }

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">☀️</span>
              <h3 className="text-2xl font-bold text-white">Solardev</h3>
            </div>
            <p className="text-gray-400 mb-6">
              Leading the renewable energy revolution with innovative solar solutions for homes and businesses.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-orange-600 transition">👍</a>
              <a href="#" className="text-gray-400 hover:text-orange-600 transition">🐦</a>
              <a href="#" className="text-gray-400 hover:text-orange-600 transition">💼</a>
              <a href="#" className="text-gray-400 hover:text-orange-600 transition">▶️</a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-gray-400 hover:text-orange-600 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-400 hover:text-orange-600 transition">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="text-gray-400 hover:text-orange-600 transition">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-gray-400 hover:text-orange-600 transition">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Services</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-400 hover:text-orange-600 transition">
                  Solar Installation
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-orange-600 transition">
                  System Design
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-orange-600 transition">
                  Maintenance
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-orange-600 transition">
                  Financing
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Contact & Updates</h4>
            <div className="space-y-4 mb-6">
              <p className="text-gray-400">
                <span className="block font-semibold text-white">Phone</span>
                (555) 123-4567
              </p>
              <p className="text-gray-400">
                <span className="block font-semibold text-white">Email</span>
                info@solardev.com
              </p>
              <p className="text-gray-400">
                <span className="block font-semibold text-white">Address</span>
                123 Solar Street, Green City, SC 12345
              </p>
            </div>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-orange-600"
                required
              />
              <button
                type="submit"
                className="w-full px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded transition"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <p className="text-gray-400 text-center md:text-left">
              © {new Date().getFullYear()} Solardev. All rights reserved. Powering sustainable energy solutions.
            </p>
            <div className="flex gap-6 justify-center md:justify-end text-gray-400 text-sm">
              <a href="#" className="hover:text-orange-600 transition">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-orange-600 transition">
                Terms of Service
              </a>
              <a href="#" className="hover:text-orange-600 transition">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
