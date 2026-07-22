import type { Metadata } from 'next'
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { QuoteForm } from '@/components/quote-form'
import { site, whatsappUrl } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact & Get a Quote',
  description:
    'Request a free solar quote from NV Solaris. Call, email or WhatsApp us, or fill in the form and our experts will design the perfect system for you.',
}

const contactCards = [
  {
    icon: Phone,
    label: 'Call us',
    value: site.phone,
    href: site.phoneHref,
  },
  {
    icon: Mail,
    label: 'Email us',
    value: site.email,
    href: site.emailHref,
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Chat with our team',
    href: whatsappUrl(),
  },
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumb="Contact"
        title="Let's design your solar system"
        description="Tell us a little about your property and energy needs. Our experts will prepare a free, tailored quote with clear savings estimates."
      />

      <section className="bg-background">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-5 lg:px-8">
          <div className="lg:col-span-2">
            <h2 className="font-heading text-2xl font-bold text-primary">Get in touch</h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Prefer to talk? Reach us through any of the channels below — we typically respond
              within one business day.
            </p>

            <div className="mt-8 space-y-4">
              {contactCards.map((card) => {
                const Icon = card.icon
                const external = card.href.startsWith('http')
                return (
                  <a
                    key={card.label}
                    href={card.href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/40"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm text-muted-foreground">{card.label}</span>
                      <span className="block font-semibold text-primary">{card.value}</span>
                    </span>
                  </a>
                )
              })}
            </div>

            <div className="mt-8 rounded-2xl border border-border bg-secondary p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-heading font-semibold text-primary">Head office</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{site.address}</p>
                </div>
              </div>
              <div className="mt-4 flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-heading font-semibold text-primary">Working hours</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    Mon – Sat: 9:00 AM – 7:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
              <h2 className="font-heading text-2xl font-bold text-primary">Request a free quote</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Fill in your details and we&apos;ll get back to you with a custom proposal.
              </p>
              <div className="mt-6">
                <QuoteForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
