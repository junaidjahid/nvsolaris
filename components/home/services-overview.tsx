import { SectionHeading } from '@/components/section-heading'
import { ServiceCard } from '@/components/service-card'
import { services } from '@/lib/content'

export function ServicesOverview() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What we do"
          title="Complete solar solutions, one partner"
          description="From a single rooftop to megawatt-scale industrial plants, we engineer, build and maintain solar systems that pay for themselves."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </div>
    </section>
  )
}
