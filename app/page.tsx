import { Hero } from '@/components/home/hero'
import { Stats } from '@/components/home/stats'
import { ServicesOverview } from '@/components/home/services-overview'
import { WhyChoose } from '@/components/home/why-choose'
import { Process } from '@/components/home/process'
import { Testimonials } from '@/components/home/testimonials'
import { CtaBanner } from '@/components/cta-banner'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <ServicesOverview />
      <WhyChoose />
      <Process />
      <Testimonials />
      <CtaBanner />
    </>
  )
}
