import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center px-4">
      <div className="text-center">
        {/* Large 404 */}
        <div className="mb-8">
          <h1 className="text-9xl md:text-[150px] font-bold text-orange-600 drop-shadow-lg">404</h1>
        </div>

        {/* Content */}
        <div className="mb-8">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Page Not Found
          </h2>
          <p className="text-xl text-gray-300 max-w-md mx-auto mb-2">
            Sorry, the page you're looking for doesn't exist or has been moved.
          </p>
          <p className="text-gray-400">
            But don't worry, we can help you find what you need!
          </p>
        </div>

        {/* Illustration */}
        <div className="mb-12">
          <div className="text-8xl opacity-50 animate-bounce">☀️</div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="px-8 py-3 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold rounded-lg hover:shadow-lg transition-all transform hover:scale-105"
          >
            Back to Home
          </Link>
          <Link
            to="/contact"
            className="px-8 py-3 border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-gray-900 transition-all"
          >
            Contact Support
          </Link>
        </div>

        {/* Helpful Links */}
        <div className="mt-16">
          <p className="text-gray-400 mb-4">Or check out these popular pages:</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/services" className="text-orange-400 hover:text-orange-300 transition">
              Services
            </Link>
            <span className="text-gray-600">•</span>
            <Link to="/portfolio" className="text-orange-400 hover:text-orange-300 transition">
              Portfolio
            </Link>
            <span className="text-gray-600">•</span>
            <Link to="/blog" className="text-orange-400 hover:text-orange-300 transition">
              Blog
            </Link>
            <span className="text-gray-600">•</span>
            <Link to="/pricing" className="text-orange-400 hover:text-orange-300 transition">
              Pricing
            </Link>
            <span className="text-gray-600">•</span>
            <Link to="/about" className="text-orange-400 hover:text-orange-300 transition">
              About
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
