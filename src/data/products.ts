import { Product } from '@/contexts/CartContext'

export const products: Product[] = [
  {
    id: '1',
    name: 'Faith Over Fear Hoodie',
    price: 65,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&h=600&fit=crop',
    category: 'hoodies',
    catchphrase: 'Faith Over Fear',
    description: 'Premium cotton blend hoodie with empowering message. Perfect for daily wear and making a statement.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Sage Green', 'Cream', 'Charcoal', 'Dusty Rose'],
    customizable: true
  },
  {
    id: '2',
    name: 'Modest & Mighty Tee',
    price: 35,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=600&fit=crop',
    category: 'tees',
    catchphrase: 'Modest & Mighty',
    description: 'Soft organic cotton tee celebrating modest fashion with bold messaging.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Sage Green', 'Beige', 'Black'],
    customizable: true
  },
  {
    id: '3',
    name: 'Blessed & Grateful Sweatshirt',
    price: 55,
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500&h=600&fit=crop',
    category: 'sweatshirts',
    catchphrase: 'Blessed & Grateful',
    description: 'Cozy fleece sweatshirt perfect for layering and expressing gratitude.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Cream', 'Sage Green', 'Taupe', 'Soft Pink'],
    customizable: true
  },
  {
    id: '4',
    name: 'Dua Before Hustle Activewear Set',
    price: 85,
    image: 'https://images.unsplash.com/photo-1506629905607-d5b4671b4b7e?w=500&h=600&fit=crop',
    category: 'activewear',
    catchphrase: 'Dua Before Hustle',
    description: 'Modest activewear set designed for the faithful fitness enthusiast.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Sage Green', 'Navy', 'Charcoal'],
    customizable: false
  },
  {
    id: '5',
    name: 'Halal & Humble Crop Top',
    price: 40,
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=600&fit=crop',
    category: 'tops',
    catchphrase: 'Halal & Humble',
    description: 'Modest crop top perfect for layering with high-waisted bottoms.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['White', 'Beige', 'Sage Green', 'Dusty Rose'],
    customizable: true
  },
  {
    id: '6',
    name: 'Sabr & Strength Long Sleeve',
    price: 45,
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=600&fit=crop',
    category: 'long-sleeves',
    catchphrase: 'Sabr & Strength',
    description: 'Long sleeve tee celebrating patience and inner strength.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Sage Green', 'Cream', 'Charcoal', 'Soft Pink'],
    customizable: true
  },
  {
    id: '7',
    name: 'Covered & Confident Kimono',
    price: 75,
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=500&h=600&fit=crop',
    category: 'outerwear',
    catchphrase: 'Covered & Confident',
    description: 'Flowing kimono-style cardigan for elegant modest layering.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Sage Green', 'Cream', 'Taupe', 'Black'],
    customizable: false
  },
  {
    id: '8',
    name: 'Tawakkul & Trust Joggers',
    price: 50,
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=600&fit=crop',
    category: 'bottoms',
    catchphrase: 'Tawakkul & Trust',
    description: 'Comfortable modest joggers perfect for casual wear and workouts.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Sage Green', 'Charcoal', 'Navy'],
    customizable: true
  }
]

export const featuredProducts = products.slice(0, 6)

export const categories = [
  { id: 'all', name: 'All Products', count: products.length },
  { id: 'hoodies', name: 'Hoodies', count: products.filter(p => p.category === 'hoodies').length },
  { id: 'tees', name: 'T-Shirts', count: products.filter(p => p.category === 'tees').length },
  { id: 'activewear', name: 'Activewear', count: products.filter(p => p.category === 'activewear').length },
  { id: 'outerwear', name: 'Outerwear', count: products.filter(p => p.category === 'outerwear').length },
  { id: 'bottoms', name: 'Bottoms', count: products.filter(p => p.category === 'bottoms').length },
]

export const catchphrases = [
  'Faith Over Fear',
  'Modest & Mighty',
  'Blessed & Grateful',
  'Dua Before Hustle',
  'Halal & Humble',
  'Sabr & Strength',
  'Covered & Confident',
  'Tawakkul & Trust',
  'Hijab & Hustle',
  'Prayers & Purpose',
  'Modest & Motivated',
  'Faith & Fashion',
  'Blessed & Bold',
  'Grateful & Graceful',
  'Strong & Spiritual'
]
