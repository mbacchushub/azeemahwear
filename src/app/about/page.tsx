'use client'

import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Heart, Users, Award, Globe, Target, Sparkles } from 'lucide-react'

const AboutPage = () => {
  const team = [
    {
      name: 'Amina Hassan',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face',
      bio: 'Former fashion designer turned entrepreneur, passionate about empowering Muslim women through modest fashion.'
    },
    {
      name: 'Zara Ahmed',
      role: 'Creative Director',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
      bio: 'Award-winning designer with 10+ years experience in sustainable fashion and inclusive design.'
    },
    {
      name: 'Fatima Al-Zahra',
      role: 'Head of Community',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face',
      bio: 'Social media strategist and community builder, connecting with Muslim women worldwide.'
    }
  ]

  const values = [
    {
      icon: Heart,
      title: 'Faith-Centered Design',
      description: 'Every piece reflects Islamic values while celebrating contemporary style and self-expression.'
    },
    {
      icon: Users,
      title: 'Community First',
      description: 'Built by Muslim women for Muslim women, fostering sisterhood and mutual empowerment.'
    },
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'Ethically sourced materials and expert craftsmanship ensure lasting comfort and durability.'
    },
    {
      icon: Globe,
      title: 'Global Impact',
      description: 'Supporting Muslim communities worldwide through charitable partnerships and fair trade practices.'
    }
  ]

  const milestones = [
    { year: '2020', title: 'Founded', description: 'Started with a simple idea: modest fashion should be empowering' },
    { year: '2021', title: 'First Collection', description: 'Launched with 12 pieces and sold out within 48 hours' },
    { year: '2022', title: 'Celebrity Endorsements', description: 'Featured by Halima Aden and other influential Muslim women' },
    { year: '2023', title: 'Global Expansion', description: 'Now shipping to 25+ countries worldwide' },
    { year: '2024', title: 'Sustainability Pledge', description: 'Committed to 100% sustainable production by 2025' }
  ]

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-sage-50 to-primary-50">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-display text-5xl sm:text-6xl font-bold text-gray-900 mb-6">
              Our Story
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Faithful Threads was born from a simple belief: that modest fashion should empower, 
              inspire, and celebrate the beautiful diversity of Muslim women worldwide.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center space-x-3 mb-6">
                <Target size={32} className="text-sage-600" />
                <h2 className="font-display text-3xl font-bold text-gray-900">Our Mission</h2>
              </div>
              
              <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                <p>
                  We believe that faith and fashion aren't opposites – they're powerful allies. 
                  Our mission is to create clothing that allows Muslim women to express their 
                  values boldly while staying true to their personal style.
                </p>
                
                <p>
                  Every piece we design carries a message of empowerment, from "Faith Over Fear" 
                  to "Modest & Mighty." We're not just selling clothes; we're building a movement 
                  that celebrates the strength, beauty, and diversity of Muslim women.
                </p>
                
                <p>
                  Through ethical production, community engagement, and charitable partnerships, 
                  we're working to create positive change that extends far beyond fashion.
                </p>
              </div>
            </motion.div>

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
                
                <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-sm rounded-xl p-6">
                  <div className="flex items-center space-x-3 mb-3">
                    <Sparkles size={24} className="text-sage-600" />
                    <h3 className="font-semibold text-lg text-gray-900">Our Vision</h3>
                  </div>
                  <p className="text-gray-700">
                    To be the global leader in empowering modest fashion, inspiring confidence 
                    and celebrating faith in every Muslim woman.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do, from design to delivery
            </p>
          </motion.div>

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
                
                <h3 className="font-semibold text-xl text-gray-900 mb-3">
                  {value.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The passionate women behind Faithful Threads
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                
                <h3 className="font-semibold text-xl text-gray-900 mb-2">
                  {member.name}
                </h3>
                
                <p className="text-sage-600 font-medium mb-4">
                  {member.role}
                </p>
                
                <p className="text-gray-600 leading-relaxed">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section-padding bg-gradient-to-br from-sage-50 to-primary-50">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From humble beginnings to global impact
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-sage-300"></div>
              
              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <motion.div
                    key={milestone.year}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="relative flex items-start space-x-8"
                  >
                    <div className="flex-shrink-0 w-16 h-16 bg-sage-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {milestone.year.slice(-2)}
                    </div>
                    
                    <div className="flex-1 bg-white rounded-lg shadow-sm p-6">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="font-semibold text-xl text-gray-900">
                          {milestone.title}
                        </h3>
                        <span className="text-sage-600 font-medium">
                          {milestone.year}
                        </span>
                      </div>
                      <p className="text-gray-600">
                        {milestone.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
              Our Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Making a difference in communities worldwide
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-sage-600 mb-2">10K+</div>
              <div className="text-gray-600 font-medium">Empowered Women</div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-sage-600 mb-2">$50K+</div>
              <div className="text-gray-600 font-medium">Donated to Charity</div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-sage-600 mb-2">25+</div>
              <div className="text-gray-600 font-medium">Countries Reached</div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-sage-600 mb-2">100%</div>
              <div className="text-gray-600 font-medium">Ethical Production</div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
