import React from 'react'

export default function AboutSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1513537398329-1c2cfe3b1dbe?w=600&h=500&fit=crop"
              alt="Solar Energy About"
              className="w-full h-auto rounded-lg shadow-lg object-cover"
            />
            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-orange-100 rounded-lg -z-10"></div>
          </div>

          {/* Right: Content */}
          <div>
            <div className="mb-6">
              <span className="text-orange-600 font-semibold text-lg">About Us</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Your Trusted Partner in Solar Energy Solutions
            </h2>

            <p className="text-gray-600 text-lg mb-6">
              Welcome to Solardev, your reliable source for professional solar energy services. We are committed to delivering efficient, sustainable, and innovative solar solutions that power your future.
            </p>

            <p className="text-gray-600 text-lg mb-8">
              With over 15 years of industry experience, we've helped thousands of homes and businesses transition to clean, renewable energy. Our team of certified experts ensures every installation meets the highest standards of quality and safety.
            </p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-orange-500 text-white">
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Efficient</h3>
                  <p className="text-gray-600 text-sm">Maximum energy output</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-orange-500 text-white">
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Reliable</h3>
                  <p className="text-gray-600 text-sm">25-year performance warranty</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-orange-500 text-white">
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Affordable</h3>
                  <p className="text-gray-600 text-sm">Competitive pricing options</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-orange-500 text-white">
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20H19a2 2 0 002-2v-2a2 2 0 00-2-2h-2.5a2.5 2.5 0 01-2.5-2.5V9.5a2.5 2.5 0 00-2.5-2.5H9.5a2 2 0 00-2 2v9.5A2.5 2.5 0 0010 19.5" />
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Sustainable</h3>
                  <p className="text-gray-600 text-sm">Eco-friendly energy</p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="flex gap-4">
              <button className="px-8 py-3 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold rounded-lg hover:shadow-lg transition-all">
                Learn More
              </button>
              <button className="px-8 py-3 border-2 border-orange-600 text-orange-600 font-bold rounded-lg hover:bg-orange-50 transition-all">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
