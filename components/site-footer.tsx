import Link from 'next/link'
import { Mail, MapPin, Phone, Sun } from 'lucide-react'
import { navLinks, site } from '@/lib/site'

const services = [
  { href: '/services', label: 'Residential Rooftop Solar' },
  { href: '/services', label: 'Commercial & Industrial EPC' },
  { href: '/services', label: 'Solar Battery Storage' },
  { href: '/services', label: 'EV Charging Solutions' },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-1">
          <Link href="/" className="flex items-center gap-2" aria-label={`${site.name} home`}>
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
              <Sun className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="font-heading text-lg font-bold tracking-tight text-primary-foreground">
              NV<span className="text-accent">Solaris</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-primary-foreground/70">
            End-to-end solar EPC solutions engineered for Indian homes, businesses and industry.
            Design, supply, installation and lifetime support.
          </p>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-accent">
            Company
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-accent">
            Services
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.label}>
                <Link
                  href={s.href}
                  className="text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                >
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-accent">
            Get in touch
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <span className="text-primary-foreground/70">{site.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <a href={site.phoneHref} className="text-primary-foreground/70 hover:text-primary-foreground">
                {site.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <a href={site.emailHref} className="text-primary-foreground/70 hover:text-primary-foreground">
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-primary-foreground/60 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} NV Solaris. All rights reserved.</p>
          <p>Made with clean energy in India.</p>
        </div>
      </div>
    </footer>
  )
}
