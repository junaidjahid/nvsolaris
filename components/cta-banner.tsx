import Link from 'next/link'
import { ArrowRight, Phone } from 'lucide-react'
import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'
import { site } from '@/lib/site'

export function CtaBanner() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center sm:px-12">
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent/20 blur-2xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-accent/10 blur-2xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-primary-foreground text-balance sm:text-4xl">
              Ready to switch to clean, reliable solar power?
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-primary-foreground/80 text-pretty">
              Get a free, no-obligation quote tailored to your home or business. Our experts will
              size the perfect system and show you exactly how much you can save.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className={cn(
                  buttonVariants(),
                  'h-12 gap-2 bg-accent px-7 text-base font-semibold text-accent-foreground hover:bg-accent/90',
                )}
              >
                Get a Free Quote
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <a
                href={site.phoneHref}
                className={cn(
                  buttonVariants({ variant: 'outline' }),
                  'h-12 gap-2 border-primary-foreground/30 bg-transparent px-7 text-base font-semibold text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground',
                )}
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                {site.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
