import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'
import { PageHero } from '@/components/page-hero'
import { Process } from '@/components/home/process'
import { CtaBanner } from '@/components/cta-banner'
import { services } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Explore NV Solaris services: residential rooftop solar, commercial & industrial EPC, solar battery storage and EV charging solutions across India.',
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumb="Services"
        title="Solar solutions for every need"
        description="Whether you're a homeowner, a growing business or a large industrial plant, we have an end-to-end solar offering engineered for you."
      />

      <section className="bg-background">
        <div className="mx-auto flex max-w-7xl flex-col gap-16 px-4 py-20 sm:px-6 lg:gap-24 lg:px-8">
          {services.map((service, index) => {
            const Icon = service.icon
            const reversed = index % 2 === 1
            return (
              <div
                key={service.slug}
                id={service.slug}
                className="grid scroll-mt-24 items-center gap-10 lg:grid-cols-2 lg:gap-14"
              >
                <div className={cn('relative', reversed && 'lg:order-last')}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl ring-1 ring-black/5">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(min-width: 1024px) 45vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div>
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 font-heading text-2xl font-bold tracking-tight text-primary text-balance sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-muted-foreground text-pretty">
                    {service.description}
                  </p>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-foreground">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className={cn(buttonVariants(), 'mt-8 h-11 gap-2 px-6 font-semibold')}
                  >
                    Request a quote
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <Process />

      <CtaBanner />
    </>
  )
}
