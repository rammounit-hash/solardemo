import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState('year')

  const packages = [
    {
      id: 1,
      name: 'Starter',
      subtitle: 'Perfect for small homes',
      price: 8999,
      capacity: '5 kW',
      panelCount: 12,
      warranty: '10 years',
      features: [
        'Standard solar panels',
        'Basic monitoring system',
        'Professional installation',
        'System maintenance (1st year)',
        'Email support',
        'Production guarantee'
      ],
      recommended: false
    },
    {
      id: 2,
      name: 'Professional',
      subtitle: 'Most popular choice',
      price: 14999,
      capacity: '8.5 kW',
      panelCount: 20,
      warranty: '25 years',
      features: [
        'Premium solar panels',
        'Advanced monitoring app',
        'Expert installation',
        'System maintenance (2 years)',
        'Priority phone support',
        'Production guarantee',
        'Battery backup option',
        'Energy optimization consultation'
      ],
      recommended: true
    },
    {
      id: 3,
      name: 'Enterprise',
      subtitle: 'Maximum savings',
      price: 24999,
      capacity: '12 kW',
      panelCount: 30,
      warranty: '30 years',
      features: [
        'Premium solar panels',
        'Advanced AI monitoring',
        'Premium installation service',
        'Lifetime maintenance included',
        '24/7 priority support',
        'Production guarantee +',
        'Battery storage system',
        'Complete energy independence',
        'Financial optimization service'
      ],
      recommended: false
    }
  ]

  const faqs = [
    {
      q: 'What does the price include?',
      a: 'Our pricing includes solar panels, inverters, mounting hardware, professional installation, and system monitoring setup. Optional add-ons like battery storage are available.'
    },
    {
      q: 'Do you offer financing?',
      a: 'Yes! We offer solar loans, leasing options, and power purchase agreements (PPAs). Most customers with good credit qualify for $0 down financing.'
    },
    {
      q: 'Are there tax credits available?',
      a: 'The federal Investment Tax Credit (ITC) allows you to deduct 30% of installation costs from your federal taxes. We help you maximize all available incentives.'
    },
    {
      q: 'What is your warranty?',
      a: 'All our systems include a 10-30 year warranty depending on package. This covers equipment defects and performance guarantees.'
    },
    {
      q: 'How long does installation take?',
      a: 'Most installations are completed within 1-3 days. Larger commercial systems may take longer. We schedule at your convenience.'
    },
    {
      q: 'Can I customize my system?',
      a: 'Absolutely! We customize every system based on your energy needs, roof space, and budget. Contact us for a personalized quote.'
    }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-24">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Transparent Pricing</h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            No hidden fees. Affordable solar solutions that fit your budget.
          </p>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Choose Your Plan</h2>
            <p className="text-gray-600 text-lg mb-8">
              Select the solar solution that works best for your home or business
            </p>

            {/* Billing Toggle */}
            <div className="flex justify-center items-center gap-4 mb-12">
              <span className={`font-semibold ${billingPeriod === 'month' ? 'text-gray-900' : 'text-gray-500'}`}>
                Monthly Financing
              </span>
              <button
                onClick={() => setBillingPeriod(billingPeriod === 'month' ? 'year' : 'month')}
                className="relative inline-flex items-center h-8 w-14 bg-gray-300 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-orange-600"
              >
                <span
                  className={`${
                    billingPeriod === 'year' ? 'translate-x-7' : 'translate-x-1'
                  } inline-block w-6 h-6 transform bg-white rounded-full transition-transform shadow-md`}
                />
              </button>
              <span className={`font-semibold ${billingPeriod === 'year' ? 'text-gray-900' : 'text-gray-500'}`}>
                Upfront Cost
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className={`rounded-lg shadow-lg overflow-hidden transition-all transform hover:scale-105 ${
                  pkg.recommended
                    ? 'ring-2 ring-orange-600 md:scale-105'
                    : ''
                }`}
              >
                {pkg.recommended && (
                  <div className="bg-gradient-to-r from-orange-600 to-orange-500 text-white py-2 text-center text-sm font-bold">
                    MOST POPULAR ⭐
                  </div>
                )}

                <div className="p-8 bg-white">
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">{pkg.name}</h3>
                  <p className="text-gray-600 text-sm mb-6">{pkg.subtitle}</p>

                  <div className="mb-6">
                    {billingPeriod === 'year' ? (
                      <div>
                        <span className="text-4xl font-bold text-gray-900">${(pkg.price / 1000).toFixed(1)}K</span>
                        <p className="text-gray-600 text-sm mt-2">Upfront cost (after incentives)</p>
                      </div>
                    ) : (
                      <div>
                        <span className="text-4xl font-bold text-gray-900">${(pkg.price / 120).toFixed(0)}</span>
                        <p className="text-gray-600 text-sm mt-2">/month (120 months)</p>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-8 text-center">
                    <div className="bg-gray-50 p-3 rounded">
                      <p className="text-2xl font-bold text-orange-600">{pkg.capacity}</p>
                      <p className="text-xs text-gray-600">Capacity</p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded">
                      <p className="text-2xl font-bold text-orange-600">{pkg.panelCount}</p>
                      <p className="text-xs text-gray-600">Panels</p>
                    </div>
                  </div>

                  <button
                    className={`w-full py-3 rounded-lg font-bold transition-all mb-8 ${
                      pkg.recommended
                        ? 'bg-gradient-to-r from-orange-600 to-orange-500 text-white hover:shadow-lg'
                        : 'border-2 border-orange-600 text-orange-600 hover:bg-orange-50'
                    }`}
                  >
                    Get Started
                  </button>

                  <div className="space-y-3 border-t border-gray-200 pt-6">
                    {pkg.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <span className="text-green-600 font-bold mt-1">✓</span>
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <p className="text-sm text-gray-600 mb-2">
                      <span className="font-semibold">Warranty:</span> {pkg.warranty}
                    </p>
                    <p className="text-xs text-gray-500">
                      Average savings: ${(pkg.price * 0.08).toFixed(0)}/year
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 bg-blue-50 rounded-lg border-2 border-blue-200">
            <h3 className="text-xl font-bold text-gray-900 mb-2">💡 Looking for a custom solution?</h3>
            <p className="text-gray-700 mb-4">
              Every property is unique. We'll design a system tailored to your specific energy needs and budget.
            </p>
            <Link
              to="/contact"
              className="inline-block px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition"
            >
              Get a Free Custom Quote
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <details key={idx} className="bg-white rounded-lg shadow-md p-6 cursor-pointer group">
                <summary className="flex items-center justify-between font-bold text-gray-900 list-none">
                  <span>{faq.q}</span>
                  <span className="transform group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-gray-600 mt-4">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Financing Options */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Flexible Financing Options</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Choose the payment plan that works best for you
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 border-2 border-gray-200 rounded-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">💳 Solar Loans</h3>
              <p className="text-gray-600 mb-4">
                Finance your solar system with competitive rates. Own your system immediately.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>✓ $0 down options available</li>
                <li>✓ 5-20 year terms</li>
                <li>✓ Competitive APR rates</li>
                <li>✓ Full system ownership</li>
              </ul>
            </div>

            <div className="p-8 border-2 border-orange-600 rounded-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">📊 Solar Leasing</h3>
              <p className="text-gray-600 mb-4">
                Low upfront costs with predictable monthly payments. We handle maintenance.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>✓ Little to no money down</li>
                <li>✓ Fixed monthly payments</li>
                <li>✓ Maintenance included</li>
                <li>✓ Upgrade options available</li>
              </ul>
            </div>

            <div className="p-8 border-2 border-gray-200 rounded-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">⚡ Power Purchase</h3>
              <p className="text-gray-600 mb-4">
                Pay only for the energy you produce. No upfront costs, all benefits.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>✓ Zero upfront investment</li>
                <li>✓ Fixed energy rates</li>
                <li>✓ Instant savings</li>
                <li>✓ 20-25 year agreements</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-orange-500 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Go Solar?</h2>
          <p className="text-lg text-orange-100 mb-8">
            Get your personalized solar quote today. It's free and takes just 2 minutes.
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-3 bg-white text-orange-600 font-bold rounded-lg hover:bg-orange-50 transition-all transform hover:scale-105"
          >
            Get Your Free Quote
          </Link>
        </div>
      </section>
    </div>
  )
}
