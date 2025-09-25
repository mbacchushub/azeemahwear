'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Calendar, User, Tag, ArrowRight, Search, TrendingUp } from 'lucide-react'

const BlogPage = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const blogPosts = [
    {
      id: 1,
      title: '5 Ways to Style Your Hijab for Every Occasion',
      excerpt: 'From casual coffee dates to formal events, discover versatile hijab styling techniques that complement your Faithful Threads pieces.',
      image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&h=400&fit=crop',
      author: 'Amina Hassan',
      date: '2024-01-15',
      category: 'styling',
      readTime: '5 min read',
      featured: true
    },
    {
      id: 2,
      title: 'The Power of Empowering Catchphrases in Fashion',
      excerpt: 'How wearing your values can boost confidence and inspire others. Exploring the psychology behind our favorite empowering messages.',
      image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&h=400&fit=crop',
      author: 'Zara Ahmed',
      date: '2024-01-12',
      category: 'empowerment',
      readTime: '7 min read',
      featured: true
    },
    {
      id: 3,
      title: 'Sustainable Fashion: Our Commitment to Ethical Production',
      excerpt: 'Behind the scenes of our sustainable practices and how we ensure every piece is made with respect for people and planet.',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop',
      author: 'Fatima Al-Zahra',
      date: '2024-01-10',
      category: 'sustainability',
      readTime: '6 min read',
      featured: false
    },
    {
      id: 4,
      title: 'Modest Activewear: Faith Meets Fitness',
      excerpt: 'Tips for staying active while maintaining modesty, plus our favorite workout routines for busy Muslim women.',
      image: 'https://images.unsplash.com/photo-1506629905607-d5b4671b4b7e?w=600&h=400&fit=crop',
      author: 'Aisha Rahman',
      date: '2024-01-08',
      category: 'lifestyle',
      readTime: '4 min read',
      featured: false
    },
    {
      id: 5,
      title: 'Building Confidence Through Modest Fashion',
      excerpt: 'Personal stories from our community about how modest fashion has transformed their relationship with style and self-expression.',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600&h=400&fit=crop',
      author: 'Mariam Hassan',
      date: '2024-01-05',
      category: 'community',
      readTime: '8 min read',
      featured: false
    },
    {
      id: 6,
      title: 'Color Psychology in Islamic Fashion',
      excerpt: 'Understanding how different colors affect mood and perception, and choosing the right palette for your personal style.',
      image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&h=400&fit=crop',
      author: 'Zara Ahmed',
      date: '2024-01-03',
      category: 'styling',
      readTime: '5 min read',
      featured: false
    }
  ]

  const categories = [
    { id: 'all', name: 'All Posts', count: blogPosts.length },
    { id: 'styling', name: 'Styling Tips', count: blogPosts.filter(p => p.category === 'styling').length },
    { id: 'empowerment', name: 'Empowerment', count: blogPosts.filter(p => p.category === 'empowerment').length },
    { id: 'lifestyle', name: 'Lifestyle', count: blogPosts.filter(p => p.category === 'lifestyle').length },
    { id: 'sustainability', name: 'Sustainability', count: blogPosts.filter(p => p.category === 'sustainability').length },
    { id: 'community', name: 'Community', count: blogPosts.filter(p => p.category === 'community').length }
  ]

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const featuredPosts = blogPosts.filter(post => post.featured)
  const regularPosts = filteredPosts.filter(post => !post.featured)

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-sage-50 to-primary-50 py-16">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              The Faithful Threads Blog
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Style inspiration, empowerment stories, and insights into modest fashion 
              from our community of strong, faithful women.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container-max px-4 sm:px-6 lg:px-8 py-16">
        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent"
              />
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-sage-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category.name} ({category.count})
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Featured Posts */}
        {selectedCategory === 'all' && featuredPosts.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-16"
          >
            <div className="flex items-center space-x-2 mb-8">
              <TrendingUp size={24} className="text-sage-600" />
              <h2 className="font-display text-3xl font-bold text-gray-900">
                Featured Articles
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {featuredPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  className="card group cursor-pointer"
                >
                  <div className="relative overflow-hidden rounded-t-xl">
                    <Image
                      src={post.image}
                      alt={post.title}
                      width={600}
                      height={400}
                      className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4 bg-accent-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Featured
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                      <div className="flex items-center space-x-1">
                        <User size={14} />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar size={14} />
                        <span>{new Date(post.date).toLocaleDateString()}</span>
                      </div>
                      <span>{post.readTime}</span>
                    </div>

                    <h3 className="font-semibold text-xl text-gray-900 mb-3 group-hover:text-sage-600 transition-colors">
                      {post.title}
                    </h3>

                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        <Tag size={14} className="text-sage-600" />
                        <span className="text-sm text-sage-600 capitalize">
                          {post.category}
                        </span>
                      </div>
                      
                      <Link href={`/blog/${post.id}`}>
                        <button className="flex items-center space-x-1 text-sage-600 hover:text-sage-700 font-medium transition-colors">
                          <span>Read More</span>
                          <ArrowRight size={16} />
                        </button>
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.section>
        )}

        {/* Regular Posts */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className="font-display text-3xl font-bold text-gray-900 mb-8">
            {selectedCategory === 'all' ? 'Latest Articles' : `${categories.find(c => c.id === selectedCategory)?.name} Articles`}
          </h2>

          {regularPosts.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Search size={48} className="mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No articles found</h3>
              <p className="text-gray-600 mb-6">Try adjusting your search or category filter</p>
              <button
                onClick={() => {
                  setSearchTerm('')
                  setSelectedCategory('all')
                }}
                className="btn-primary"
              >
                View All Articles
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                  className="card group cursor-pointer"
                >
                  <div className="relative overflow-hidden rounded-t-xl">
                    <Image
                      src={post.image}
                      alt={post.title}
                      width={400}
                      height={250}
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  <div className="p-6">
                    <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                      <div className="flex items-center space-x-1">
                        <User size={14} />
                        <span>{post.author}</span>
                      </div>
                      <span>{post.readTime}</span>
                    </div>

                    <h3 className="font-semibold text-lg text-gray-900 mb-3 group-hover:text-sage-600 transition-colors line-clamp-2">
                      {post.title}
                    </h3>

                    <p className="text-gray-600 mb-4 line-clamp-3 text-sm">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        <Tag size={14} className="text-sage-600" />
                        <span className="text-sm text-sage-600 capitalize">
                          {post.category}
                        </span>
                      </div>
                      
                      <Link href={`/blog/${post.id}`}>
                        <button className="flex items-center space-x-1 text-sage-600 hover:text-sage-700 font-medium transition-colors text-sm">
                          <span>Read</span>
                          <ArrowRight size={14} />
                        </button>
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </motion.section>

        {/* Newsletter Signup */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 bg-gradient-to-r from-sage-600 to-accent-500 rounded-2xl p-8 md:p-12 text-center text-white"
        >
          <h3 className="font-display text-3xl font-bold mb-4">
            Never Miss an Article
          </h3>
          <p className="text-sage-100 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for the latest styling tips, empowerment stories, 
            and exclusive content delivered straight to your inbox.
          </p>
          
          <div className="flex flex-col sm:flex-row max-w-md mx-auto space-y-4 sm:space-y-0 sm:space-x-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <button className="bg-white text-sage-600 font-semibold py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </motion.section>
      </div>
    </div>
  )
}

export default BlogPage
