import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import Benefits from '@/components/Benefits'
import Timeline from '@/components/Timeline'
import Organization from '@/components/Organization'
import Features from '@/components/Features'
import Tools from '@/components/Tools'
import Audience from '@/components/Audience'
import Instructors from '@/components/Instructors'
import Checklist from '@/components/Checklist'
import FAQ from '@/components/FAQ'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <Benefits />
      <Timeline />
      <Organization />
      <Features />
      <Tools />
      <Audience />
      <Instructors />
      <Checklist />
      <FAQ />
      <Footer />
    </main>
  )
}
