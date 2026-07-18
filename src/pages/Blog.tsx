import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const blogPosts = [
    {
      id: 1,
      slug: 'benefits-of-solar-energy',
      title: 'The Complete Guide to Benefits of Solar Energy',
      category: 'education',
      date: 'March 15, 2024',
      author: 'John Smith',
      excerpt: 'Discover how solar energy can reduce your electricity bills by up to 80% while protecting the environment.',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=600&h=400&fit=crop',
      readTime: '8 min read'
    },
    {
      id: 2,
      slug: 'solar-maintenance-tips',
      title: 'Solar Panel Maintenance: Keep Your System Running Smoothly',
      category: 'maintenance',
      date: 'March 10, 2024',
      author: 'Sarah Johnson',
      excerpt: 'Learn essential maintenance tips to maximize your solar system efficiency and lifespan.',
      image: 'https://images.unsplash.com/photo-1508601767725-4629e9e49b13?w=600&h=400&fit=crop',
      readTime: '6 min read'
    },
    {
      id: 3,
      slug: 'government-solar-incentives',
      title: 'Federal Tax Credits and Incentives for Solar Energy',
      category: 'incentives',
      date: 'March 5, 2024',
      author: 'Mike Davis',
      excerpt: 'Understand the latest government incentives and tax credits available for solar installation in 2024.',
      image: 'https://images.unsplash.com/photo-1554224311-beee415c15c7?w=600&h=400&fit=crop',
      readTime: '10 min read'
    },
    {
      id: 4,
      slug: 'how-solar-works',
      title: 'How Solar Energy Works: A Step-by-Step Explanation',
      category: 'education',
      date: 'February 28, 2024',
      author: 'Emma Wilson',
      excerpt: 'Understanding the science behind solar panels and how they convert sunlight into electricity for your home.',
      image: 'https://images.unsplash.com/photo-1509391366360-2e938aa1ef14?w=600&h=400&fit=crop',
      readTime: '7 min read'
    },
    {
      id: 5,
      slug: 'residential-vs-commercial-solar',
      title: 'Residential vs Commercial Solar: Which is Right for You?',
      category: 'comparison',
      date: 'February 20, 2024',
      author: 'Tom Anderson',
      excerpt: 'Compare residential and commercial solar installations to find the perfect solution for your needs.',
      image: 'https://images.unsplash.com/photo-1497435334941-0fa306a01d2d?w=600&h=400&fit=crop',
      readTime: '9 min read'
    },
    {
      id: 6,
      slug: 'solar-battery-storage',
      title: 'Solar Battery Storage: Why You Need It',
      category: 'technology',
      date: 'February 15, 2024',
      author: 'Lisa Brown',
      excerpt: 'Explore how battery storage systems work with solar panels to provide energy independence and backup power.',
      image: 'https://images.unsplash.com/photo-1453814892917-30c26ffb2e00?w=600&h=400&fit=crop',
      readTime: '8 min read'
    },
    {
      id: 7,
      slug: 'environmental-impact-solar',
      title: 'The Environmental Impact of Going Solar',
      category: 'environment',
      date: 'February 10, 2024',
      author: 'Alex Green',
      excerpt: 'Learn how switching to solar energy helps reduce carbon emissions and protects our planet.',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&h=400&fit=crop',
      readTime: '6 min read'
    },
    {
      id: 8,
      slug: 'solar-installation-process',
      title: 'What to Expect During Your Solar Installation',
      category: 'education',
      date: 'February 5, 2024',
      author: 'James Martin',
      excerpt: 'A complete walkthrough of the solar installation process from consultation to final connection.',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop',
      readTime: '7 min read'
    }
  ]

  const categories = [
    { label: 'All Articles', value: 'all' },
    { label: 'Education', value: 'education' },
    { label: 'Maintenance', value: 'maintenance' },
    { label: 'Incentives', value: 'incentives' },
    { label: 'Technology', value: 'technology' }
  ]

  const filteredPosts = selectedCategory === 'all'
    ? blogPosts
    : blogPosts.filter(post => post.category === selectedCategory)

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-24">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Solardev Blog</h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            Stay informed with the latest news, tips, and insights about solar energy and renewable technology.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-6 py-2 rounded-lg font-semibold transition-all duration-200 ${
                  selectedCategory === cat.value
                    ? 'bg-orange-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-orange-600'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {filteredPosts.length > 0 && (
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="h-64 md:h-full">
                  <img
                    src={filteredPosts[0].image}
                    alt={filteredPosts[0].title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-sm font-semibold bg-orange-100 text-orange-700 px-3 py-1 rounded-full">
                      {filteredPosts[0].category.toUpperCase()}
                    </span>
                    <span className="text-sm text-gray-600">{filteredPosts[0].readTime}</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                    {filteredPosts[0].title}
                  </h2>
                  <p className="text-gray-600 mb-6">{filteredPosts[0].excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-500">
                      <p>By <span className="font-semibold">{filteredPosts[0].author}</span></p>
                      <p>{filteredPosts[0].date}</p>
                    </div>
                    <Link
                      to={`/blog/${filteredPosts[0].slug}`}
                      className="px-6 py-2 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-lg transition-colors"
                    >
                      Read More →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Posts Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.slice(1).map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="text-xs font-semibold bg-orange-600 text-white px-3 py-1 rounded-full">
                      {post.category.charAt(0).toUpperCase() + post.category.slice(1)}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                    {post.title}
                  </h3>

                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                    <span>{post.readTime}</span>
                    <span>•</span>
                    <span>{post.date}</span>
                  </div>

                  <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>

                  <div className="pt-4 border-t border-gray-200">
                    <Link
                      to={`/blog/${post.slug}`}
                      className="inline-flex items-center text-orange-600 hover:text-orange-700 font-semibold transition-colors"
                    >
                      Read Article →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-orange-500 text-white">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Stay Updated</h2>
          <p className="text-lg text-orange-100 mb-8">
            Subscribe to our newsletter for the latest solar energy news, tips, and exclusive offers.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-lg text-gray-900 focus:outline-none"
            />
            <button className="px-8 py-3 bg-white text-orange-600 font-bold rounded-lg hover:bg-orange-50 transition-all transform hover:scale-105">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
