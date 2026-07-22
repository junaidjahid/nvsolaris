import Image from 'next/image'
import { Check } from 'lucide-react'
import { differentiators } from '@/lib/content'

export function WhyChoose() {
  return (
    <section className="bg-secondary">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="relative order-last lg:order-first">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl ring-1 ring-black/5">
            <Image
              src="/images/commercial-solar.png"
              alt="Large commercial solar installation by NV Solaris"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div>
          <span className="text-sm font-semibold uppercase tracking-wider">
            <span className="rounded-full bg-accent/20 px-3 py-1 text-primary">Why NV Solaris</span>
          </span>
          <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-primary text-balance sm:text-4xl">
            Engineering, quality and support you can bank on
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground text-pretty">
            We are more than an installer. As a full-service EPC company, we own every stage of your
            solar journey and stand behind performance for the life of your plant.
          </p>

          <dl className="mt-8 grid gap-6 sm:grid-cols-2">
            {differentiators.map((item) => (
              <div key={item.title} className="flex gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <dt className="font-heading font-semibold text-primary">{item.title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
