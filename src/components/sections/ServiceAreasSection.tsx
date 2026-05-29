'use client'

import dynamic from 'next/dynamic'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { MapPin } from 'lucide-react'

const MapSection = dynamic(() => import('@/components/sections/MapSection'), {
  ssr: false,
  loading: () => (
    <div className="h-[400px] bg-[var(--muted)] rounded-xl animate-pulse flex items-center justify-center">
      <MapPin className="w-8 h-8 text-[var(--muted-foreground)]" />
    </div>
  ),
})

const areas = [
  'Kibuli', 'Kololo', 'Bukoto', 'Naguru', 'Ntinda',
  'Kyambogo', 'Muyenga', 'Kabalagala', 'Namuwongo',
  'Kamwokya', 'Bugolobi', 'Nakawa', 'Jinja Road corridor',
]

export function ServiceAreasSection() {
  return (
    <section id="location" className="py-20 sm:py-28 bg-[var(--surface)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <SplitReveal
            as="h2"
            type="words"
            stagger={0.04}
            duration={0.9}
            ease="power3.out"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--foreground)] leading-tight"
          >
            Where We Serve
          </SplitReveal>
          <p className="mt-4 text-base sm:text-lg text-[var(--muted-foreground)]">
            Based in Kibuli. Mobile van covers all Kampala.
          </p>
        </div>

        {/* Area Pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {areas.map((area) => (
            <span
              key={area}
              className="px-4 py-2 text-sm font-medium rounded-full bg-[var(--primary)]/10 text-[var(--primary)] border border-[var(--primary)]/20"
            >
              {area}
            </span>
          ))}
          <span className="px-4 py-2 text-sm font-medium rounded-full bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/20">
            And beyond
          </span>
        </div>

        {/* Map */}
        <MapSection />
      </div>
    </section>
  )
}
