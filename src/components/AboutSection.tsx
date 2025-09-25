'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Heart, Leaf, Users, Award } from 'lucide-react'

const AboutSection = () => {
  const values = [
    {
      icon: Heart,
      title: 'Faith-Centered',
      description: 'Every design reflects Islamic values and empowers Muslim women to express their faith boldly.'
    },
    {
      icon: Leaf,
      title: 'Sustainable',
      description: 'Ethically sourced materials and eco-friendly production processes that respect our planet.'
    },
    {
      icon: Users,
      title: 'Community-Driven',
      description: 'Built by and for the Muslim community, celebrating diversity and sisterhood.'
    },
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'Carefully crafted pieces that combine comfort, durability, and timeless style.'
    }
  ]

  return (
    <section className="section-padding bg-gradient-to-br from-primary-50 to-sage-50">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Our Story
            </h2>
            
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                Faithful Threads was born from a simple belief: that modest fashion should be 
                empowering, accessible, and unapologetically bold. Founded by Muslim women for 
                Muslim women, we understand the unique challenges of finding clothing that 
                reflects both your style and your values.
              </p>
              
              <p>
                Our journey began when we realized that faith and fashion aren't opposites – 
                they're powerful allies. Every piece in our collection carries a message of 
                empowerment, from "Faith Over Fear" to "Modest & Mighty," designed to inspire 
                confidence in every woman who wears them.
              </p>
              
              <p>
                Today, we're proud to serve a global community of strong, faithful women who 
                refuse to compromise on their values or their style. Join us in redefining 
                what it means to be modest, mighty, and magnificently Muslim.
              </p>
            </div>

            <div className="mt-8">
              <Link href="/about">
                <button className="btn-primary">
                  Learn More About Us
                </button>
              </Link>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=700&fit=crop"
                alt="Muslim women in modest fashion"
                width={600}
                height={700}
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              
              {/* Floating Quote */}
              <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-sm rounded-xl p-6">
                <p className="text-gray-900 font-medium italic mb-2">
                  "Modesty is not about hiding yourself. It's about revealing your character."
                </p>
                <p className="text-sage-600 text-sm font-semibold">
                  - Faithful Threads Founder
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Values Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h3 className="font-display text-3xl font-bold text-center text-gray-900 mb-12">
            Our Values
          </h3>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-sage-100 rounded-full mb-6 group-hover:bg-sage-200 transition-colors">
                  <value.icon size={32} className="text-sage-600" />
                </div>
                
                <h4 className="font-semibold text-xl text-gray-900 mb-3">
                  {value.title}
                </h4>
                
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Impact Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-20 bg-white rounded-2xl p-8 md:p-12 shadow-lg"
        >
          <h3 className="font-display text-3xl font-bold text-center text-gray-900 mb-12">
            Our Impact
          </h3>
          
          <div className="grid sm:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-sage-600 mb-2">$50K+</div>
              <div className="text-gray-600 font-medium">Donated to Muslim Charities</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-sage-600 mb-2">100%</div>
              <div className="text-gray-600 font-medium">Ethical Production</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-sage-600 mb-2">25+</div>
              <div className="text-gray-600 font-medium">Countries Reached</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default AboutSection
