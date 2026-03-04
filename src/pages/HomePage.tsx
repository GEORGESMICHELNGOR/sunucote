import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import HeroSection from '../sections/home/HeroSection'
import CategorySection from '../sections/home/CategorySection'
import PopularExperiences from '../sections/home/PopularExperiences'
import WhySunuCote from '../sections/home/WhySunuCote'
import CTASection from '../sections/home/CTASection'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <CategorySection />
      <PopularExperiences />
      <WhySunuCote />
      <CTASection />
      <Footer />
    </div>
  )
}
