import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { CartProvider } from '@/contexts/CartContext'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
})

// Keep your existing metadata here (lines 1-17)
export const metadata: Metadata = {
  title: 'AzeemahWear - Faith-Forward Streetwear',
  description: 'Empowering Islamic streetwear with catchphrases like "Faith Over Fear" and "Modest & Mighty". Premium modest fashion for the modern Muslim.',
  keywords: 'Islamic streetwear, modest fashion, faith-based clothing, Muslim fashion, empowering catchphrases',
  authors: [{ name: 'AzeemahWear' }],
  openGraph: {
    title: 'AzeemahWear - Faith-Forward Streetwear',
    description: 'Empowering Islamic streetwear with catchphrases like "Faith Over Fear" and "Modest & Mighty".',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AzeemahWear - Faith-Forward Streetwear',
    description: 'Empowering Islamic streetwear with catchphrases like "Faith Over Fear" and "Modest & Mighty".',
  },
}

// ADD THIS MISSING PART:
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans">
        <CartProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  )
}