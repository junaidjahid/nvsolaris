'use server'

export type QuoteState = {
  status: 'idle' | 'success' | 'error'
  message: string
  errors?: Record<string, string>
}

const services = [
  'Residential Rooftop Solar',
  'Commercial & Industrial EPC',
  'Solar Battery Storage',
  'EV Charging Solutions',
  'Not sure yet',
]

export async function submitQuote(
  _prev: QuoteState,
  formData: FormData,
): Promise<QuoteState> {
  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()
  const phone = String(formData.get('phone') ?? '').trim()
  const city = String(formData.get('city') ?? '').trim()
  const service = String(formData.get('service') ?? '').trim()
  const message = String(formData.get('message') ?? '').trim()

  const errors: Record<string, string> = {}

  if (name.length < 2) errors.name = 'Please enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Please enter a valid email address.'
  if (phone.replace(/\D/g, '').length < 10) errors.phone = 'Please enter a valid phone number.'
  if (!city) errors.city = 'Please enter your city.'
  if (!services.includes(service)) errors.service = 'Please select a service.'

  if (Object.keys(errors).length > 0) {
    return {
      status: 'error',
      message: 'Please correct the highlighted fields and try again.',
      errors,
    }
  }

  // In production this is where you would persist the lead or send an email/CRM webhook.
  console.log('[v0] New quote request:', { name, email, phone, city, service, message })

  return {
    status: 'success',
    message: `Thank you, ${name.split(' ')[0]}! Our solar experts will reach out within one business day.`,
  }
}
