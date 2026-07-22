'use client'

import { useState } from 'react'
import Image from 'next/image'
import { MapPin, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'
import { projectCategories, projects } from '@/lib/content'

export function ProjectsGrid() {
  const [active, setActive] = useState<(typeof projectCategories)[number]>('All')

  const filtered =
    active === 'All' ? projects : projects.filter((p) => p.category === active)

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Project categories">
        {projectCategories.map((category) => {
          const selected = active === category
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(category)}
              className={cn(
                'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                selected
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-foreground/70 hover:border-primary/40 hover:text-primary',
              )}
            >
              {category}
            </button>
          )
        })}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <article
            key={project.title}
            className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={project.image}
                alt={`${project.title} — ${project.capacity} solar project in ${project.location}`}
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                {project.category}
              </span>
            </div>
            <div className="p-5">
              <h3 className="font-heading text-lg font-bold text-primary">{project.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-4 text-sm text-foreground/70">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                  {project.location}
                </span>
                <span className="flex items-center gap-1.5 font-semibold text-primary">
                  <Zap className="h-4 w-4 text-accent" aria-hidden="true" />
                  {project.capacity}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
