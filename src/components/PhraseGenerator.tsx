'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Shuffle, Share2, Copy, Instagram, Twitter } from 'lucide-react'
import { catchphrases } from '@/data/products'

const PhraseGenerator = () => {
  const [inputWord, setInputWord] = useState('')
  const [generatedPhrase, setGeneratedPhrase] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  const generatePhrase = () => {
    if (!inputWord.trim()) return
    
    setIsGenerating(true)
    
    // Simulate generation delay for better UX
    setTimeout(() => {
      const templates = [
        `${inputWord} & Faith`,
        `${inputWord} Over Fear`,
        `Blessed & ${inputWord}`,
        `${inputWord} with Purpose`,
        `Modest & ${inputWord}`,
        `${inputWord} & Grateful`,
        `Faith-Filled ${inputWord}`,
        `${inputWord} & Strength`,
        `Humble & ${inputWord}`,
        `${inputWord} & Blessed`
      ]
      
      const randomTemplate = templates[Math.floor(Math.random() * templates.length)]
      setGeneratedPhrase(randomTemplate)
      setIsGenerating(false)
    }, 800)
  }

  const getRandomPhrase = () => {
    setIsGenerating(true)
    setTimeout(() => {
      const randomPhrase = catchphrases[Math.floor(Math.random() * catchphrases.length)]
      setGeneratedPhrase(randomPhrase)
      setIsGenerating(false)
    }, 500)
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedPhrase)
    // You could add a toast notification here
  }

  const shareToSocial = (platform: string) => {
    const text = `Check out this empowering phrase: "${generatedPhrase}" from @FaithfulThreads`
    const url = window.location.origin
    
    let shareUrl = ''
    switch (platform) {
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`
        break
      case 'instagram':
        // Instagram doesn't support direct sharing via URL, so we'll copy to clipboard
        copyToClipboard()
        alert('Phrase copied! Paste it in your Instagram story or post.')
        return
    }
    
    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400')
    }
  }

  return (
    <section className="section-padding bg-gradient-to-br from-sage-50 to-primary-50">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Create Your Empowering Phrase
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Generate personalized catchphrases that reflect your faith and values. Share them with the world!
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="card p-8"
          >
            {/* Input Section */}
            <div className="mb-8">
              <label htmlFor="word-input" className="block text-sm font-medium text-gray-700 mb-2">
                Enter a word that inspires you:
              </label>
              <div className="flex space-x-4">
                <input
                  id="word-input"
                  type="text"
                  value={inputWord}
                  onChange={(e) => setInputWord(e.target.value)}
                  placeholder="e.g., Strong, Confident, Brave..."
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent transition-colors"
                  onKeyPress={(e) => e.key === 'Enter' && generatePhrase()}
                />
                <button
                  onClick={generatePhrase}
                  disabled={!inputWord.trim() || isGenerating}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isGenerating ? 'Generating...' : 'Generate'}
                </button>
              </div>
            </div>

            {/* Random Phrase Button */}
            <div className="text-center mb-8">
              <button
                onClick={getRandomPhrase}
                disabled={isGenerating}
                className="btn-secondary flex items-center space-x-2 mx-auto"
              >
                <Shuffle size={20} />
                <span>Get Random Phrase</span>
              </button>
            </div>

            {/* Generated Phrase Display */}
            {generatedPhrase && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="text-center mb-8"
              >
                <div className="bg-gradient-to-r from-sage-600 to-accent-500 text-white p-8 rounded-xl">
                  <h3 className="font-display text-3xl sm:text-4xl font-bold mb-4">
                    "{generatedPhrase}"
                  </h3>
                  <p className="text-sage-100">Your personalized empowering phrase</p>
                </div>
              </motion.div>
            )}

            {/* Share Buttons */}
            {generatedPhrase && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-wrap items-center justify-center space-x-4"
              >
                <button
                  onClick={copyToClipboard}
                  className="flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg transition-colors"
                >
                  <Copy size={16} />
                  <span>Copy</span>
                </button>
                
                <button
                  onClick={() => shareToSocial('twitter')}
                  className="flex items-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  <Twitter size={16} />
                  <span>Tweet</span>
                </button>
                
                <button
                  onClick={() => shareToSocial('instagram')}
                  className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  <Instagram size={16} />
                  <span>Story</span>
                </button>
              </motion.div>
            )}
          </motion.div>

          {/* Popular Phrases */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-12"
          >
            <h3 className="text-2xl font-bold text-center text-gray-900 mb-6">
              Popular Phrases
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {catchphrases.slice(0, 8).map((phrase, index) => (
                <motion.button
                  key={phrase}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  onClick={() => setGeneratedPhrase(phrase)}
                  className="bg-white hover:bg-sage-50 border border-sage-200 hover:border-sage-300 text-sage-700 px-4 py-2 rounded-full text-sm font-medium transition-colors"
                >
                  {phrase}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default PhraseGenerator
