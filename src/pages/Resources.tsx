import React, { useState } from 'react'

export default function Resources() {
  const [activeCategory, setActiveCategory] = useState('guides')

  const guides = [
    {
      id: 1,
      title: 'Solar 101: Complete Beginner\'s Guide',
      description: 'Everything you need to know about solar energy basics',
      type: 'PDF Guide',
      size: '2.4 MB',
      downloads: 1250
    },
    {
      id: 2,
      title: 'Residential vs Commercial Solar',
      description: 'Compare options and find the right system for you',
      type: 'PDF Guide',
      size: '1.8 MB',
      downloads: 890
    },
    {
      id: 3,
      title: 'Solar ROI Calculator Guide',
      description: 'Learn how to calculate your return on investment',
      type: 'PDF Guide',
      size: '1.2 MB',
      downloads: 2150
    },
    {
      id: 4,
      title: 'Maintenance & Care Manual',
      description: 'Keep your solar system running at peak performance',
      type: 'PDF Guide',
      size: '3.1 MB',
      downloads: 450
    },
    {
      id: 5,
      title: 'Tax Credits & Incentives 2024',
      description: 'Maximize your tax savings with solar incentives',
      type: 'PDF Guide',
      size: '2.6 MB',
      downloads: 3200
    },
    {
      id: 6,
      title: 'Home Energy Audit Checklist',
      description: 'Prepare for your solar consultation',
      type: 'PDF Guide',
      size: '0.9 MB',
      downloads: 1675
    }
  ]

  const videos = [
    {
      id: 1,
      title: 'How Solar Panels Work',
      duration: '8:45',
      views: 45230,
      thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=400&h=225&fit=crop'
    },
    {
      id: 2,
      title: 'Solar Installation Process',
      duration: '12:30',
      views: 32100,
      thumbnail: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=225&fit=crop'
    },
    {
      id: 3,
      title: 'Battery Storage Explained',
      duration: '10:15',
      views: 28500,
      thumbnail: 'https://images.unsplash.com/photo-1509391366360-2e938aa1ef14?w=400&h=225&fit=crop'
    },
    {
      id: 4,
      title: 'Monitoring Your Solar System',
      duration: '7:20',
      views: 19800,
      thumbnail: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&h=225&fit=crop'
    }
  ]

  const tools = [
    {
      id: 1,
      name: 'Solar Savings Calculator',
      description: 'Calculate your potential annual savings with solar',
      icon: '📊'
    },
    {
      id: 2,
      name: 'System Size Estimator',
      description: 'Determine the right system size for your home',
      icon: '⚡'
    },
    {
      id: 3,
      name: 'Incentive Finder',
      description: 'Find tax credits and incentives in your area',
      icon: '🎁'
    },
    {
      id: 4,
      name: 'ROI Calculator',
      description: 'Calculate your return on investment timeline',
      icon: '💰'
    },
    {
      id: 5,
      name: 'Energy Usage Tracker',
      description: 'Track and analyze your energy consumption',
      icon: '📈'
    },
    {
      id: 6,
      name: 'System Comparison Tool',
      description: 'Compare different solar system options',
      icon: '🔍'
    }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-24">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Solar Resources</h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            Learn everything you need to know about solar energy with our comprehensive guides, videos, and tools.
          </p>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-8 overflow-x-auto">
            {[
              { id: 'guides', label: 'Guides & Documents' },
              { id: 'videos', label: 'Video Tutorials' },
              { id: 'tools', label: 'Online Tools' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`py-6 px-2 border-b-2 font-semibold transition-all whitespace-nowrap ${
                  activeCategory === tab.id
                    ? 'border-orange-600 text-orange-600'
                    : 'border-transparent text-gray-600 hover:text-orange-600'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Guides Section */}
      {activeCategory === 'guides' && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {guides.map((guide) => (
                <div key={guide.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-6">
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-3xl">📄</span>
                    <span className="text-xs font-semibold bg-orange-100 text-orange-700 px-3 py-1 rounded-full">
                      {guide.type}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{guide.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{guide.description}</p>
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                    <span>{guide.size}</span>
                    <span>⬇️ {guide.downloads} downloads</span>
                  </div>
                  <button className="w-full px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-lg transition">
                    Download PDF
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Videos Section */}
      {activeCategory === 'videos' && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {videos.map((video) => (
                <div key={video.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
                  <div className="relative group cursor-pointer">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-56 object-cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition flex items-center justify-center">
                      <div className="w-16 h-16 bg-orange-600 group-hover:bg-orange-700 rounded-full flex items-center justify-center transition">
                        <span className="text-white text-2xl">▶️</span>
                      </div>
                    </div>
                    <span className="absolute bottom-3 right-3 bg-black text-white text-xs font-bold px-2 py-1 rounded">
                      {video.duration}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{video.title}</h3>
                    <p className="text-gray-600 text-sm">👁️ {video.views.toLocaleString()} views</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Tools Section */}
      {activeCategory === 'tools' && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {tools.map((tool) => (
                <div
                  key={tool.id}
                  className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-8 text-center group cursor-pointer hover:border-orange-600 border-2 border-transparent"
                >
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{tool.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{tool.name}</h3>
                  <p className="text-gray-600 mb-6">{tool.description}</p>
                  <button className="px-6 py-2 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-lg transition">
                    Use Tool
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">Still have questions?</h2>

          <div className="space-y-4">
            {[
              {
                q: 'How do I get started with solar?',
                a: 'Start with our free solar assessment tool. It only takes 2 minutes and will give you an estimate of your potential savings.'
              },
              {
                q: 'What\'s the difference between solar leasing and buying?',
                a: 'When you lease, we own the system and you pay for the energy. When you buy, you own the system and get all incentives and tax credits.'
              },
              {
                q: 'How much can I save with solar?',
                a: 'The average homeowner saves $10,000-$30,000 over the system\'s lifetime. Use our ROI calculator for a personalized estimate.'
              },
              {
                q: 'What happens on cloudy days?',
                a: 'Solar panels still generate electricity on cloudy days, though at reduced levels. Most systems are sized to handle average weather patterns.'
              }
            ].map((item, idx) => (
              <details key={idx} className="bg-gray-50 rounded-lg p-6 cursor-pointer group">
                <summary className="flex items-center justify-between font-bold text-gray-900 list-none">
                  <span>{item.q}</span>
                  <span className="transform group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-gray-600 mt-4">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-orange-500 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Learn More?</h2>
          <p className="text-lg text-orange-100 mb-8">
            Schedule a free consultation with our solar experts today.
          </p>
          <button className="px-8 py-3 bg-white text-orange-600 font-bold rounded-lg hover:bg-orange-50 transition-all transform hover:scale-105">
            Schedule Consultation
          </button>
        </div>
      </section>
    </div>
  )
}
