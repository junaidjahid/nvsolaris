import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { ProjectsGrid } from '@/components/projects-grid'
import { CtaBanner } from '@/components/cta-banner'

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Browse a selection of NV Solaris solar projects — residential rooftops, commercial and industrial EPC installations and EV charging hubs across India.',
}

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        breadcrumb="Projects"
        title="Our work in the field"
        description="From family homes to megawatt industrial plants, explore the solar systems we've designed, built and now keep performing across India."
      />

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <ProjectsGrid />
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
