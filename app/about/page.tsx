import type { Metadata } from 'next'
import Image from 'next/image'
import { Eye, Leaf, ShieldCheck, Target, Users } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { CtaBanner } from '@/components/cta-banner'
import { stats } from '@/lib/content'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about NV Solaris — an Indian solar EPC company on a mission to make clean, affordable energy accessible to every home, business and industry.',
}

const values = [
  {
    icon: ShieldCheck,
    title: 'Integrity',
    description: 'Transparent pricing, honest advice and workmanship we proudly stand behind.',
  },
  {
    icon: Leaf,
    title: 'Sustainability',
    description: 'Every project is a step towards a cleaner, energy-independent India.',
  },
  {
    icon: Users,
    title: 'Customer first',
    description: 'From first call to lifetime O&M, your outcomes drive every decision we make.',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumb="About"
        title="Building India's clean energy future"
        description="NV Solaris is a full-service solar EPC company helping homes, businesses and industries harness the power of the sun with confidence."
      />

      <section className="bg-background">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl ring-1 ring-black/5">
            <Image
              src="/images/about-team.png"
              alt="The NV Solaris installation team at work on a rooftop"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Our story"
              title="Solar expertise you can rely on"
            />
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                Founded by a team of engineers passionate about renewable energy, NV Solaris was
                built on a simple belief: going solar should be simple, affordable and dependable
                for everyone.
              </p>
              <p>
                Today we design, engineer, procure, install and maintain solar systems across
                India — from single-home rooftops to megawatt-scale industrial plants. Our
                in-house EPC model means one accountable partner for the entire journey.
              </p>
              <p>
                With every panel we install, we help our customers save money while cutting
                carbon, moving the country closer to a sustainable, energy-secure future.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-heading text-3xl font-extrabold tracking-tight text-accent sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-primary-foreground/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Target className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-heading text-xl font-bold text-primary">Our Mission</h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                To accelerate India&apos;s transition to clean energy by delivering high-quality,
                affordable solar solutions backed by uncompromising engineering and service.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/20 text-primary">
                <Eye className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-heading text-xl font-bold text-primary">Our Vision</h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                A future where every rooftop generates clean power — making energy independence a
                reality for millions of Indian homes and businesses.
              </p>
            </div>
          </div>

          <div className="mt-16">
            <SectionHeading
              eyebrow="Our values"
              title="The principles that power us"
            />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {values.map((value) => {
                const Icon = value.icon
                return (
                  <div
                    key={value.title}
                    className="rounded-2xl border border-border bg-card p-6 text-center"
                  >
                    <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h4 className="mt-4 font-heading text-lg font-bold text-primary">{value.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {value.description}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
