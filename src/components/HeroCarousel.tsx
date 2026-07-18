import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

interface Slide {
  id: number
  title: string
  heading: string
  description: string
  image: string
  cta: string
}

const slides: Slide[] = [
  {
    id: 1,
    title: 'Welcome to Solardev',
    heading: 'Innovative Solar Technology',
    description: 'Explore cutting-edge solar panels and energy systems tailored to maximize efficiency and deliver reliable green energy all year round.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=600&fit=crop',
    cta: 'Learn More'
  },
  {
    id: 2,
    title: 'Welcome to Solardev',
    heading: 'Expert Solar Installation Services',
    description: 'Benefit from professional installation, maintenance, and consultation to ensure your solar investment performs at its best.',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=1200&h=600&fit=crop',
    cta: 'Learn More'
  },
  {
    id: 3,
    title: 'Welcome to Solardev',
    heading: 'Harness the Power of the Sun',
    description: 'Discover efficient and sustainable solar solutions designed to power your home and business while reducing your carbon footprint.',
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1d?w=1200&h=600&fit=crop',
    cta: 'Learn More'
  }
]

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0)
  const [autoplay, setAutoplay] = useState(true)

  useEffect(() => {
    if (!autoplay) return

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [autoplay])

  const goToSlide = (index: number) => {
    setCurrent(index)
    setAutoplay(false)
  }

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length)
    setAutoplay(false)
  }

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length)
    setAutoplay(false)
  }

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gray-900">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === current ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${slide.image})`,
              filter: 'brightness(0.5)'
            }}
          />

          {/* Content Overlay */}
          <div className="relative h-full flex items-center justify-center">
            <div className="max-w-3xl mx-auto px-4 text-center text-white z-10">
              <h5 className="text-orange-400 text-lg font-semibold mb-4 animate-fade-in">
                {slide.title}
              </h5>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight animate-slide-up">
                {slide.heading}
              </h1>
              <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto animate-fade-in-delay">
                {slide.description}
              </p>
              <Link
                to="/about"
                className="inline-block px-8 py-3 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold rounded-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                {slide.cta}
              </Link>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-8 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full transition-all duration-300"
        aria-label="Previous slide"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-8 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full transition-all duration-300"
        aria-label="Next slide"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots Navigation */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === current
                ? 'bg-orange-500 w-8'
                : 'bg-white/50 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Slide Counter */}
      <div className="absolute top-8 right-8 z-20 text-white font-semibold text-lg bg-black/30 px-4 py-2 rounded-lg">
        {current + 1} / {slides.length}
      </div>
    </div>
  )
}
