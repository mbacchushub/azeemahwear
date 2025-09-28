/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['images.unsplash.com', 'azeemahwear.infinityfree.me'],
    unoptimized: false
  },
  env: {
    WORDPRESS_SITE_URL: process.env.WORDPRESS_SITE_URL,
    WC_CONSUMER_KEY: process.env.WC_CONSUMER_KEY,
    WC_CONSUMER_SECRET: process.env.WC_CONSUMER_SECRET,
  }
}

module.exports = nextConfig
