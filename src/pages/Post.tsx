import React from 'react'
import { Link } from 'react-router-dom'

export default function Post() {
  const post = {
    title: 'The Complete Guide to Benefits of Solar Energy',
    author: 'John Smith',
    date: 'March 15, 2024',
    category: 'Education',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=1200&h=600&fit=crop'
  }

  const relatedPosts = [
    {
      id: 1,
      title: 'How Solar Energy Works: A Step-by-Step Explanation',
      date: 'February 28, 2024',
      image: 'https://images.unsplash.com/photo-1509391366360-2e938aa1ef14?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      title: 'Solar Panel Maintenance: Keep Your System Running Smoothly',
      date: 'March 10, 2024',
      image: 'https://images.unsplash.com/photo-1508601767725-4629e9e49b13?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      title: 'Federal Tax Credits and Incentives for Solar Energy',
      date: 'March 5, 2024',
      image: 'https://images.unsplash.com/photo-1554224311-beee415c15c7?w=400&h=300&fit=crop'
    }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm font-semibold bg-orange-600 px-3 py-1 rounded-full">
              {post.category}
            </span>
            <span className="text-sm text-gray-400">{post.readTime}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{post.title}</h1>
          <div className="flex items-center justify-between pt-6 border-t border-gray-700">
            <div>
              <p className="font-semibold text-white">By {post.author}</p>
              <p className="text-gray-400">{post.date}</p>
            </div>
            <div className="flex gap-4">
              <button className="p-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition">📱</button>
              <button className="p-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition">📧</button>
              <button className="p-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition">🔗</button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="bg-white py-12">
        <div className="max-w-4xl mx-auto px-4">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-96 object-cover rounded-lg shadow-lg"
          />
        </div>
      </section>

      {/* Article Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="prose prose-lg max-w-none">
            <p>
              Solar energy has emerged as one of the most promising renewable energy sources for both residential and commercial applications. As technology advances and costs decrease, more property owners are making the switch to solar. This comprehensive guide explores the multifaceted benefits of solar energy that make it an increasingly attractive option for homeowners and businesses alike.
            </p>

            <h2>Financial Benefits</h2>
            <p>
              One of the most compelling reasons to go solar is the significant reduction in energy costs. Solar panels generate free electricity from the sun, substantially lowering your monthly utility bills. Most homeowners see a return on investment within 6-8 years, after which the electricity is essentially free for the remaining system lifespan of 25-30+ years.
            </p>

            <h3>Tax Credits and Incentives</h3>
            <p>
              The federal Investment Tax Credit (ITC) allows homeowners to deduct 30% of installation costs from their federal taxes. Many states and municipalities offer additional incentives, rebates, and performance-based payments. These financial incentives significantly reduce the upfront cost of going solar.
            </p>

            <h3>Increased Home Value</h3>
            <p>
              Studies show that homes with solar panel systems sell for approximately 4% more than homes without them. Solar installations are viewed as upgrades similar to kitchen renovations, making your property more attractive to potential buyers.
            </p>

            <h2>Environmental Impact</h2>
            <p>
              Solar energy is clean and renewable, producing no greenhouse gas emissions or air pollutants during operation. By switching to solar, you're reducing your carbon footprint and contributing to a more sustainable future. The average residential solar system offsets approximately 3-4 tons of carbon emissions annually.
            </p>

            <h2>Energy Independence</h2>
            <p>
              With solar panels and battery storage, you can generate and store your own electricity, reducing dependence on the grid. This energy independence protects you from rising electricity rates and provides backup power during outages. In some areas, net metering allows you to sell excess energy back to the grid.
            </p>

            <h2>Low Maintenance Requirements</h2>
            <p>
              Solar panels require minimal maintenance—typically just occasional cleaning to remove dust and debris. Most systems come with 25-year warranties on panels and 10-year warranties on inverters. Professional maintenance services are affordable and usually unnecessary for most homeowners.
            </p>

            <h2>Health and Social Benefits</h2>
            <p>
              Improved air quality from reduced fossil fuel dependence leads to better public health outcomes. Solar energy creates local jobs in installation, maintenance, and manufacturing. By going solar, you're supporting the growth of the renewable energy industry and green jobs in your community.
            </p>

            <h2>Technological Advancements</h2>
            <p>
              Solar technology continues to improve. Modern solar panels are more efficient, durable, and aesthetically pleasing than older models. Smart inverters and monitoring systems allow real-time tracking of your energy production and usage.
            </p>

            <h2>Getting Started with Solar</h2>
            <p>
              The first step is to get a professional energy audit and solar assessment from a qualified installer. They'll evaluate your roof, sunlight exposure, and energy usage to design a system tailored to your needs. Most consultations are free, allowing you to understand your potential savings before making a commitment.
            </p>

            <p>
              Whether you're motivated by financial savings, environmental concerns, or energy independence, solar energy offers compelling benefits. With costs declining and incentives available, now is an excellent time to explore how solar can work for you.
            </p>
          </div>

          {/* Call to Action */}
          <div className="mt-12 p-8 bg-orange-50 rounded-lg border-2 border-orange-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Ready to Experience the Benefits of Solar?</h3>
            <p className="text-gray-700 mb-6">
              Get a free solar assessment from Solardev and discover how much you can save.
            </p>
            <button className="px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-lg transition-colors">
              Schedule Your Free Consultation
            </button>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">Related Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedPosts.map((relPost) => (
              <article
                key={relPost.id}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all overflow-hidden group cursor-pointer"
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={relPost.image}
                    alt={relPost.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                    {relPost.title}
                  </h3>
                  <p className="text-sm text-gray-500 mb-4">{relPost.date}</p>
                  <Link
                    to="/blog"
                    className="inline-flex items-center text-orange-600 hover:text-orange-700 font-semibold"
                  >
                    Read More →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gradient-to-r from-orange-600 to-orange-500 text-white">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Get More Solar Insights</h2>
          <p className="text-lg text-orange-100 mb-8">
            Subscribe to our newsletter for weekly solar tips, industry updates, and exclusive offers.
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

      {/* Navigation */}
      <section className="py-12 bg-white border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4">
          <Link
            to="/blog"
            className="inline-flex items-center text-orange-600 hover:text-orange-700 font-semibold transition-colors"
          >
            ← Back to Blog
          </Link>
        </div>
      </section>
    </div>
  )
}
