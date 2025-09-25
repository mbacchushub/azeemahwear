'use client'

import React, { useState } from 'react'
import { useParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Heart, Share2, Star, Minus, Plus, ShoppingCart, ArrowLeft, Truck, Shield, RotateCcw } from 'lucide-react'
import { products } from '@/data/products'
import { useCart } from '@/contexts/CartContext'
import { CartItem } from '@/contexts/CartContext'

const ProductDetailPage = () => {
  const params = useParams()
  const productId = params.id as string
  const product = products.find(p => p.id === productId)
  
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [customPhrase, setCustomPhrase] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  
  const { addItem, openCart } = useCart()

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <Link href="/shop">
            <button className="btn-primary">Back to Shop</button>
          </Link>
        </div>
      </div>
    )
  }

  // Initialize selections with first available options
  React.useEffect(() => {
    if (product && !selectedSize) {
      setSelectedSize(product.sizes[0])
    }
    if (product && !selectedColor) {
      setSelectedColor(product.colors[0])
    }
    if (product && product.customizable && !customPhrase) {
      setCustomPhrase(product.catchphrase)
    }
  }, [product, selectedSize, selectedColor, customPhrase])

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) return

    const cartItem: CartItem = {
      ...product,
      quantity,
      selectedSize,
      selectedColor,
      customPhrase: product.customizable ? customPhrase : undefined
    }
    
    addItem(cartItem)
    openCart()
  }

  // Mock additional images for carousel
  const productImages = [
    product.image,
    product.image, // In a real app, these would be different angles
    product.image,
    product.image
  ]

  return (
    <div className="min-h-screen bg-white pt-16">
      <div className="container-max px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-sage-600">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-sage-600">Shop</Link>
          <span>/</span>
          <span className="text-gray-900">{product.name}</span>
        </nav>

        {/* Back Button */}
        <Link href="/shop">
          <button className="flex items-center space-x-2 text-sage-600 hover:text-sage-700 mb-8">
            <ArrowLeft size={20} />
            <span>Back to Shop</span>
          </button>
        </Link>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative aspect-square rounded-2xl overflow-hidden bg-gray-100"
            >
              <Image
                src={productImages[activeImageIndex]}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
              
              {/* Badges */}
              {product.customizable && (
                <div className="absolute top-4 left-4 bg-accent-500 text-white px-4 py-2 rounded-full font-medium">
                  Customizable
                </div>
              )}
            </motion.div>

            {/* Thumbnail Images */}
            <div className="flex space-x-4">
              {productImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImageIndex(index)}
                  className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                    activeImageIndex === index ? 'border-sage-600' : 'border-gray-200'
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${product.name} view ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
                {product.name}
              </h1>
              
              <p className="text-xl text-sage-600 font-medium italic mb-4">
                "{product.catchphrase}"
              </p>

              <div className="flex items-center space-x-4 mb-6">
                <div className="text-3xl font-bold text-gray-900">
                  ${product.price}
                </div>
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="text-sm text-gray-500 ml-2">(127 reviews)</span>
                </div>
              </div>

              <p className="text-gray-700 leading-relaxed mb-8">
                {product.description}
              </p>
            </motion.div>

            {/* Size Selection */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="font-semibold text-lg text-gray-900 mb-3">Size</h3>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border rounded-lg font-medium transition-colors ${
                      selectedSize === size
                        ? 'border-sage-600 bg-sage-600 text-white'
                        : 'border-gray-300 text-gray-700 hover:border-sage-300'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Color Selection */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h3 className="font-semibold text-lg text-gray-900 mb-3">Color</h3>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 border rounded-lg font-medium transition-colors ${
                      selectedColor === color
                        ? 'border-sage-600 bg-sage-600 text-white'
                        : 'border-gray-300 text-gray-700 hover:border-sage-300'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Custom Phrase */}
            {product.customizable && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <h3 className="font-semibold text-lg text-gray-900 mb-3">Custom Phrase</h3>
                <input
                  type="text"
                  value={customPhrase}
                  onChange={(e) => setCustomPhrase(e.target.value)}
                  placeholder="Enter your empowering phrase..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent"
                  maxLength={50}
                />
                <p className="text-sm text-gray-500 mt-1">
                  {customPhrase.length}/50 characters
                </p>
              </motion.div>
            )}

            {/* Quantity */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <h3 className="font-semibold text-lg text-gray-900 mb-3">Quantity</h3>
              <div className="flex items-center space-x-4">
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:bg-gray-50 transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="px-4 py-2 font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 hover:bg-gray-50 transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Add to Cart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="space-y-4"
            >
              <button
                onClick={handleAddToCart}
                disabled={!selectedSize || !selectedColor}
                className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingCart size={20} />
                <span>Add to Cart - ${(product.price * quantity).toFixed(2)}</span>
              </button>

              <div className="flex space-x-4">
                <button className="flex-1 btn-secondary flex items-center justify-center space-x-2">
                  <Heart size={20} />
                  <span>Add to Wishlist</span>
                </button>
                <button className="flex-1 btn-secondary flex items-center justify-center space-x-2">
                  <Share2 size={20} />
                  <span>Share</span>
                </button>
              </div>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="border-t border-gray-200 pt-6 space-y-4"
            >
              <div className="flex items-center space-x-3 text-gray-600">
                <Truck size={20} />
                <span>Free shipping on orders over $75</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-600">
                <RotateCcw size={20} />
                <span>30-day return policy</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-600">
                <Shield size={20} />
                <span>Secure checkout</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 border-t border-gray-200 pt-16"
        >
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-4">Product Details</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Premium cotton blend</li>
                  <li>• Machine washable</li>
                  <li>• Ethically sourced</li>
                  <li>• Modest fit design</li>
                  <li>• Durable construction</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-4">Size Guide</h3>
                <p className="text-gray-600 mb-4">
                  Our sizes run true to fit. For the most accurate fit, please refer to our detailed size chart.
                </p>
                <Link href="/size-guide" className="text-sage-600 hover:text-sage-700 font-medium">
                  View Size Guide →
                </Link>
              </div>
              
              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-4">Care Instructions</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Machine wash cold</li>
                  <li>• Tumble dry low</li>
                  <li>• Do not bleach</li>
                  <li>• Iron on low heat</li>
                  <li>• Dry clean if needed</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default ProductDetailPage
