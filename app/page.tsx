import Navigation from '@/components/Navigation'
import HeroSection from '@/components/HeroSection'
import LogoStrip from '@/components/LogoStrip'

export default function Home() {
  return (
    <main className="min-h-screen bg-dark-blue">
      <Navigation />
      <HeroSection />
      <LogoStrip />
    </main>
  )
}

