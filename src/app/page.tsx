import Hero from '@/components/Hero'
import FeaturedProducts from '@/components/FeaturedProducts'
import PhraseGenerator from '@/components/PhraseGenerator'
import Testimonials from '@/components/Testimonials'
import AboutSection from '@/components/AboutSection'
import Newsletter from '@/components/Newsletter'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <FeaturedProducts />
      <PhraseGenerator />
      <Testimonials />
      <AboutSection />
      <Newsletter />
    </div>
  )
}
