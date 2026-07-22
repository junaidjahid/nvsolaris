import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, ShieldCheck, Sun, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'

const highlights = ['Free site survey', 'Subsidy assistance', '25-year warranty']

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-secondary">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/15 bg-background px-4 py-1.5 text-sm font-medium text-primary">
            <Sun className="h-4 w-4 text-accent" aria-hidden="true" />
            India&apos;s trusted solar EPC partner
          </span>
          <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight text-primary text-balance sm:text-5xl lg:text-6xl">
            Power your world with the sun
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
            NV Solaris delivers end-to-end solar solutions — residential rooftop, commercial &
            industrial EPC, battery storage and EV charging. Slash your energy bills and shrink
            your carbon footprint.
          </p>

          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-2 text-sm font-medium text-foreground">
                <CheckCircle2 className="h-5 w-5 text-primary" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className={cn(buttonVariants(), 'h-12 gap-2 px-7 text-base font-semibold')}>
              Get a Free Quote
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link
              href="/services"
              className={cn(
                buttonVariants({ variant: 'outline' }),
                'h-12 px-7 text-base font-semibold',
              )}
            >
              Explore Services
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl ring-1 ring-black/5">
            <Image
              src="/images/hero-rooftop.png"
              alt="Solar panels installed on the rooftop of a modern Indian home"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="absolute -bottom-5 -left-4 flex items-center gap-3 rounded-2xl bg-background p-4 shadow-lg ring-1 ring-black/5 sm:-left-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent-foreground">
              <Zap className="h-5 w-5 text-primary" aria-hidden="true" />
            </span>
            <div>
              <p className="font-heading text-lg font-bold leading-none text-primary">35 MW+</p>
              <p className="text-xs text-muted-foreground">Clean energy installed</p>
            </div>
          </div>

          <div className="absolute -right-2 top-6 flex items-center gap-3 rounded-2xl bg-background p-4 shadow-lg ring-1 ring-black/5 sm:top-10">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
              <ShieldCheck className="h-5 w-5 text-primary" aria-hidden="true" />
            </span>
            <div>
              <p className="font-heading text-lg font-bold leading-none text-primary">1,200+</p>
              <p className="text-xs text-muted-foreground">Projects delivered</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
