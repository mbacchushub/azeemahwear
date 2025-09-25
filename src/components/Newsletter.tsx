'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Gift, Sparkles, CheckCircle } from 'lucide-react'

const Newsletter = () => {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setIsLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsSubscribed(true)
      setIsLoading(false)
      setEmail('')
    }, 1500)
  }

  if (isSubscribed) {
    return (
      <section className="section-padding bg-gradient-to-r from-sage-600 to-accent-500">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center text-white"
          >
            <CheckCircle size={64} className="mx-auto mb-6 text-green-300" />
            <h2 className="font-display text-4xl font-bold mb-4">
              Welcome to the Family! 🎉
            </h2>
            <p className="text-xl text-sage-100 mb-6">
              Thank you for joining our community of empowered Muslim women. 
              Check your inbox for your welcome gift!
            </p>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-6 max-w-md mx-auto">
              <Gift size={32} className="mx-auto mb-3 text-yellow-300" />
              <p className="font-semibold mb-2">Your 15% off code is on its way!</p>
              <p className="text-sm text-sage-100">Plus exclusive access to new drops and styling tips</p>
            </div>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section className="section-padding bg-gradient-to-r from-sage-600 to-accent-500">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center text-white"
        >
          <div className="flex items-center justify-center space-x-2 mb-6">
            <Sparkles size={32} className="text-yellow-300" />
            <Mail size={32} />
            <Sparkles size={32} className="text-yellow-300" />
          </div>
          
          <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4">
            Join Our Sisterhood
          </h2>
          
          <p className="text-xl text-sage-100 mb-8 max-w-2xl mx-auto">
            Be the first to know about new drops, exclusive catchphrases, styling tips, 
            and get 15% off your first order when you join our newsletter.
          </p>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto mb-8">
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50"
                required
              />
              <button
                type="submit"
                disabled={isLoading}
                className="bg-white text-sage-600 font-semibold py-4 px-8 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Joining...' : 'Join Now'}
              </button>
            </div>
          </form>

          {/* Benefits */}
          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-sm rounded-lg p-6"
            >
              <Gift size={32} className="mx-auto mb-3 text-yellow-300" />
              <h3 className="font-semibold text-lg mb-2">15% Off First Order</h3>
              <p className="text-sage-100 text-sm">Exclusive welcome discount for new subscribers</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-sm rounded-lg p-6"
            >
              <Sparkles size={32} className="mx-auto mb-3 text-yellow-300" />
              <h3 className="font-semibold text-lg mb-2">Early Access</h3>
              <p className="text-sage-100 text-sm">Be first to shop new collections and limited drops</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-sm rounded-lg p-6"
            >
              <Mail size={32} className="mx-auto mb-3 text-yellow-300" />
              <h3 className="font-semibold text-lg mb-2">Style Tips</h3>
              <p className="text-sage-100 text-sm">Weekly modest fashion inspiration and styling guides</p>
            </motion.div>
          </div>

          <p className="text-sage-200 text-sm mt-8">
            We respect your privacy. Unsubscribe at any time. No spam, just empowerment.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default Newsletter
