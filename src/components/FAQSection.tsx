import React, { useState } from 'react'

export default function FAQSection() {
  const [openId, setOpenId] = useState<number | null>(0)

  const faqs = [
    {
      id: 0,
      question: 'How much does a solar system cost?',
      answer: 'The cost of a solar system depends on your energy needs, roof size, and location. On average, residential systems range from $15,000 to $25,000 before incentives. We offer flexible financing options and can help you explore tax credits and rebates that may reduce your costs significantly.'
    },
    {
      id: 1,
      question: 'How long does installation take?',
      answer: 'Most residential solar installations are completed within 1-3 days. The timeline depends on system size and roof complexity. We\'ll provide a specific timeline during your consultation. Permit approval typically takes 2-4 weeks.'
    },
    {
      id: 2,
      question: 'What is the solar panel warranty?',
      answer: 'Our solar panels come with a 25-year performance warranty, ensuring they operate at 80% efficiency or better. We also offer a 10-year workmanship warranty on all installation work. This is one of the best warranties in the industry.'
    },
    {
      id: 3,
      question: 'Will solar work if my roof is shaded?',
      answer: 'While some shade reduces efficiency, modern systems with microinverters can still work well with partial shading. We conduct a detailed shading analysis during our site assessment to determine if your roof is suitable and what output you can expect.'
    },
    {
      id: 4,
      question: 'Do I need batteries for a solar system?',
      answer: 'Batteries are optional. Most grid-connected systems don\'t need batteries because they can draw power from the grid at night. However, batteries provide backup power during outages and maximize your energy independence. We offer battery solutions for both new and existing systems.'
    },
    {
      id: 5,
      question: 'How much can I save with solar?',
      answer: 'Most homeowners save $10,000-$30,000 over the lifespan of their system. Your specific savings depend on your current electricity usage, local rates, and available incentives. We provide a detailed savings estimate during your free consultation.'
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-orange-600 font-semibold text-lg">FAQ</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 text-lg">
            Have questions about solar energy? We've got answers.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <button
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-orange-50 transition-colors duration-200"
              >
                <h3 className="text-lg font-semibold text-gray-900 text-left">{faq.question}</h3>
                <span
                  className={`text-orange-600 text-2xl transition-transform duration-300 flex-shrink-0 ml-4 ${
                    openId === faq.id ? 'rotate-45' : ''
                  }`}
                >
                  +
                </span>
              </button>

              {openId === faq.id && (
                <div className="px-6 py-4 bg-gradient-to-r from-orange-50 to-transparent border-t border-orange-100">
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-r from-orange-600 to-orange-500 rounded-lg p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-3">Still Have Questions?</h3>
          <p className="mb-6 text-orange-100">
            Our solar experts are ready to help you. Get in touch for a free consultation.
          </p>
          <button className="px-8 py-3 bg-white text-orange-600 font-bold rounded-lg hover:shadow-lg transition-all">
            Contact Our Experts
          </button>
        </div>
      </div>
    </section>
  )
}
