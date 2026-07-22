import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

type Props = {
  title: string
  description: string
  breadcrumb: string
}

export function PageHero({ title, description, breadcrumb }: Props) {
  return (
    <section className="bg-primary">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm text-primary-foreground/60">
          <Link href="/" className="transition-colors hover:text-primary-foreground">
            Home
          </Link>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
          <span className="text-accent">{breadcrumb}</span>
        </nav>
        <h1 className="mt-4 max-w-3xl font-heading text-4xl font-extrabold tracking-tight text-primary-foreground text-balance sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-primary-foreground/80 text-pretty">
          {description}
        </p>
      </div>
    </section>
  )
}
