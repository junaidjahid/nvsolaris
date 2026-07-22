import {
  BatteryCharging,
  Building2,
  Home,
  Plug,
  type LucideIcon,
} from 'lucide-react'

export type Service = {
  slug: string
  icon: LucideIcon
  title: string
  short: string
  description: string
  image: string
  features: string[]
}

export const services: Service[] = [
  {
    slug: 'residential',
    icon: Home,
    title: 'Residential Rooftop Solar',
    short: 'Cut your electricity bills with a rooftop system tailored to your home.',
    description:
      'Turn your rooftop into a power plant. We design, install and commission grid-tied and hybrid rooftop systems for Indian homes, handling everything from load assessment to net-metering paperwork and subsidy assistance.',
    image: '/images/hero-rooftop.png',
    features: [
      'Free site survey & shadow analysis',
      'Tier-1 panels with 25-year performance warranty',
      'Net-metering & PM Surya Ghar subsidy support',
      'App-based generation monitoring',
    ],
  },
  {
    slug: 'commercial-industrial',
    icon: Building2,
    title: 'Commercial & Industrial EPC',
    short: 'Turnkey EPC for factories, warehouses and commercial rooftops.',
    description:
      'From MW-scale rooftops to ground-mount and captive power plants, our EPC team delivers bankable projects with optimised LCOE. We manage engineering, procurement, construction and O&M under one accountable roof.',
    image: '/images/commercial-solar.png',
    features: [
      'Detailed engineering & energy yield modelling',
      'CAPEX, OPEX & RESCO financing models',
      'DISCOM liaison, approvals & safety compliance',
      'Long-term O&M with performance guarantees',
    ],
  },
  {
    slug: 'battery-storage',
    icon: BatteryCharging,
    title: 'Solar Battery Storage',
    short: 'Store the sun and keep the power on, day and night.',
    description:
      'Add resilience with lithium battery storage. Our hybrid and backup solutions keep critical loads running during outages, maximise self-consumption and prepare your site for time-of-day tariffs.',
    image: '/images/battery-storage.png',
    features: [
      'Lithium-ion storage with smart BMS',
      'Seamless backup for critical loads',
      'Peak-shaving & time-of-use optimisation',
      'Scalable, modular capacity',
    ],
  },
  {
    slug: 'ev-charging',
    icon: Plug,
    title: 'EV Charging Solutions',
    short: 'Solar-powered AC & DC charging for homes and businesses.',
    description:
      'Charge vehicles with clean energy. We install OCPP-compliant AC and DC fast chargers integrated with solar and storage for homes, offices, fleets and public charging hubs.',
    image: '/images/ev-charging.png',
    features: [
      'AC & DC fast charging (OCPP compliant)',
      'Solar-integrated smart charging',
      'Fleet & workplace charging setups',
      'Billing, access control & remote management',
    ],
  },
]

export const stats = [
  { value: '35 MW+', label: 'Solar capacity installed' },
  { value: '1,200+', label: 'Projects commissioned' },
  { value: '48,000 t', label: 'CO₂ offset per year' },
  { value: '12', label: 'States served across India' },
]

export const processSteps = [
  {
    step: '01',
    title: 'Consultation & Survey',
    description:
      'We assess your energy needs, roof or site conditions and shadow profile to size the ideal system.',
  },
  {
    step: '02',
    title: 'Design & Proposal',
    description:
      'You receive a detailed engineering design, generation estimate, savings projection and transparent quote.',
  },
  {
    step: '03',
    title: 'Approvals & Installation',
    description:
      'We handle DISCOM approvals, net-metering and subsidy paperwork, then install with certified crews.',
  },
  {
    step: '04',
    title: 'Monitoring & Support',
    description:
      'Post-commissioning, you get app-based monitoring plus proactive O&M for peak performance.',
  },
]

export const differentiators = [
  {
    title: 'End-to-end EPC',
    description:
      'One accountable partner for engineering, procurement, construction and long-term O&M.',
  },
  {
    title: 'Bankable quality',
    description:
      'Tier-1 components, IEC-certified engineering and rigorous safety standards on every project.',
  },
  {
    title: 'Maximised savings',
    description:
      'Data-driven system sizing and subsidy assistance to deliver the best possible ROI.',
  },
  {
    title: 'Lifetime support',
    description:
      'Dedicated service teams and real-time monitoring keep your plant performing for decades.',
  },
]

export type Project = {
  title: string
  category: string
  location: string
  capacity: string
  image: string
  summary: string
}

export const projects: Project[] = [
  {
    title: 'Green Meadows Villa',
    category: 'Residential',
    location: 'Pune, Maharashtra',
    capacity: '10 kWp',
    image: '/images/project-residential.png',
    summary:
      'A hybrid rooftop system with battery backup cutting the household grid bill by over 90%.',
  },
  {
    title: 'Sunrise Logistics Park',
    category: 'Commercial',
    location: 'Ahmedabad, Gujarat',
    capacity: '850 kWp',
    image: '/images/project-commercial.png',
    summary:
      'Large commercial rooftop across warehouse sheds powering operations with clean daytime energy.',
  },
  {
    title: 'Precision Auto Components',
    category: 'Industrial',
    location: 'Chennai, Tamil Nadu',
    capacity: '2.4 MWp',
    image: '/images/project-industrial.png',
    summary:
      'Captive solar plant for a manufacturing facility, slashing energy costs and carbon footprint.',
  },
  {
    title: 'Metro Business Hub',
    category: 'Commercial',
    location: 'Bengaluru, Karnataka',
    capacity: '420 kWp',
    image: '/images/commercial-solar.png',
    summary:
      'Rooftop solar with smart monitoring for a multi-tenant commercial complex.',
  },
  {
    title: 'Lakeside Residency',
    category: 'Residential',
    location: 'Hyderabad, Telangana',
    capacity: '8 kWp',
    image: '/images/hero-rooftop.png',
    summary:
      'Grid-tied rooftop with net-metering delivering full energy independence for a family home.',
  },
  {
    title: 'EV Fast-Charging Hub',
    category: 'EV Charging',
    location: 'Mumbai, Maharashtra',
    capacity: '6 x 60 kW DC',
    image: '/images/ev-charging.png',
    summary:
      'Solar-integrated DC fast-charging plaza serving fleet and public electric vehicles.',
  },
]

export const testimonials = [
  {
    quote:
      'NV Solaris handled everything from design to subsidy paperwork. Our electricity bill dropped by 92% in the first month.',
    name: 'Rajesh Menon',
    role: 'Homeowner, Pune',
  },
  {
    quote:
      'Their EPC team delivered our 2.4 MW plant on time and on budget. Performance has exceeded the guaranteed yield.',
    name: 'Anita Deshpande',
    role: 'Plant Head, Precision Auto',
  },
  {
    quote:
      'Professional, transparent and responsive. The monitoring app makes it easy to track our savings every day.',
    name: 'Karan Malhotra',
    role: 'Facilities Director, Metro Hub',
  },
]

export const projectCategories = ['All', 'Residential', 'Commercial', 'Industrial', 'EV Charging'] as const
