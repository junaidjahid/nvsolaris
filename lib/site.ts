export const site = {
  name: 'NV Solaris',
  tagline: 'Powering India with the Sun',
  phone: '+91 9805220686',
  phoneHref: 'tel:+919805220686',
  whatsapp: '919805220686',
  whatsappMessage:
    "Hi NV Solaris, I'm interested in going solar and would like to know more.",
  email: 'info@nvsolaris.in',
  emailHref: 'mailto:info@nvsolaris.in',
  address: 'Vpo Nerchowk, Tehsil Balh, Distt Mandi, Hiachal Pradesh - 175008, India',
} as const

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/contact', label: 'Contact' },
] as const

export function whatsappUrl(message: string = site.whatsappMessage) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
}
