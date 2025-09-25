'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Star, Quote, ChevronLeft, ChevronRight, Play } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Aisha Rahman',
    role: 'Creative Professional',
    location: 'New York, NY',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    rating: 5,
    text: "Faithful Threads perfectly captures my style - modest yet trendy. The 'Faith Over Fear' hoodie is my go-to for both work and weekend. Quality is amazing!",
    product: 'Faith Over Fear Hoodie'
  },
  {
    id: 2,
    name: 'Zara Ahmed',
    role: 'Fitness Instructor',
    location: 'Los Angeles, CA',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    rating: 5,
    text: "The activewear collection is a game-changer! Finally found modest workout clothes that don't compromise on style or performance. 'Dua Before Hustle' is my mantra now.",
    product: 'Dua Before Hustle Activewear'
  },
  {
    id: 3,
    name: 'Fatima Al-Zahra',
    role: 'University Student',
    location: 'Toronto, ON',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    rating: 5,
    text: "Love how I can customize my catchphrases! Got 'Blessed & Brilliant' on my tee and it's become a conversation starter. The quality and message resonate with my values.",
    product: 'Custom Blessed & Brilliant Tee'
  },
  {
    id: 4,
    name: 'Mariam Hassan',
    role: 'Marketing Manager',
    location: 'London, UK',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
    rating: 5,
    text: "Faithful Threads understands the modern Muslim woman. The pieces are versatile, empowering, and beautifully made. I feel confident and authentic wearing them.",
    product: 'Modest & Mighty Collection'
  }
]

const celebrities = [
  {
    id: 1,
    name: 'Halima Aden',
    role: 'Model & Activist',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300&h=400&fit=crop&crop=face',
    quote: "Faithful Threads represents everything I stand for - modesty with confidence and style.",
    videoThumbnail: true
  },
  {
    id: 2,
    name: 'Noor Tagouri',
    role: 'Journalist & Speaker',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=400&fit=crop&crop=face',
    quote: "These pieces empower me to express my faith boldly while staying true to my personal style.",
    videoThumbnail: true
  }
]

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Loved by Our Community
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join thousands of empowered women who choose faith-forward fashion
          </p>
        </motion.div>

        {/* Customer Testimonials Carousel */}
        <div className="mb-20">
          <div className="relative max-w-4xl mx-auto">
            <motion.div
              key={currentTestimonial}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="card p-8 md:p-12 text-center"
            >
              <Quote size={48} className="text-sage-300 mx-auto mb-6" />
              
              <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed">
                "{testimonials[currentTestimonial].text}"
              </p>
              
              <div className="flex items-center justify-center space-x-1 mb-6">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              <div className="flex items-center justify-center space-x-4">
                <Image
                  src={testimonials[currentTestimonial].image}
                  alt={testimonials[currentTestimonial].name}
                  width={60}
                  height={60}
                  className="rounded-full"
                />
                <div className="text-left">
                  <h4 className="font-semibold text-gray-900">
                    {testimonials[currentTestimonial].name}
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {testimonials[currentTestimonial].role}
                  </p>
                  <p className="text-gray-500 text-sm">
                    {testimonials[currentTestimonial].location}
                  </p>
                </div>
              </div>
              
              <div className="mt-4 text-sm text-sage-600 font-medium">
                Purchased: {testimonials[currentTestimonial].product}
              </div>
            </motion.div>

            {/* Navigation Buttons */}
            <button
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-white shadow-lg rounded-full p-3 hover:bg-gray-50 transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-white shadow-lg rounded-full p-3 hover:bg-gray-50 transition-colors"
            >
              <ChevronRight size={20} />
            </button>

            {/* Dots Indicator */}
            <div className="flex justify-center space-x-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentTestimonial ? 'bg-sage-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Celebrity Spotlights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="font-display text-3xl font-bold text-center text-gray-900 mb-12">
            Celebrity Spotlights
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {celebrities.map((celebrity, index) => (
              <motion.div
                key={celebrity.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="card overflow-hidden group cursor-pointer"
              >
                <div className="relative">
                  <Image
                    src={celebrity.image}
                    alt={celebrity.name}
                    width={400}
                    height={300}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {celebrity.videoThumbnail && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="bg-white rounded-full p-4">
                        <Play size={24} className="text-gray-900 ml-1" />
                      </div>
                    </div>
                  )}
                  <div className="absolute top-4 right-4 bg-accent-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Featured
                  </div>
                </div>
                
                <div className="p-6">
                  <h4 className="font-semibold text-xl text-gray-900 mb-1">
                    {celebrity.name}
                  </h4>
                  <p className="text-sage-600 text-sm mb-4">{celebrity.role}</p>
                  <p className="text-gray-700 italic">"{celebrity.quote}"</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Social Proof Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
        >
          <div>
            <div className="text-3xl font-bold text-sage-600 mb-2">10K+</div>
            <div className="text-gray-600">Happy Customers</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-sage-600 mb-2">4.9</div>
            <div className="text-gray-600">Average Rating</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-sage-600 mb-2">50K+</div>
            <div className="text-gray-600">Social Followers</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-sage-600 mb-2">25+</div>
            <div className="text-gray-600">Countries Shipped</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials
