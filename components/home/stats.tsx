import { stats } from '@/lib/content'

export function Stats() {
  return (
    <section className="bg-primary">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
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
  )
}
