import { SectionHeading } from '@/components/section-heading'
import { processSteps } from '@/lib/content'

export function Process() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How it works"
          title="From sunlight to savings in four steps"
          description="A transparent, hassle-free process managed end to end by our team."
        />
        <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((item) => (
            <li
              key={item.step}
              className="relative rounded-2xl border border-border bg-card p-6"
            >
              <span className="font-heading text-4xl font-extrabold text-accent/60">{item.step}</span>
              <h3 className="mt-3 font-heading text-lg font-bold text-primary">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
