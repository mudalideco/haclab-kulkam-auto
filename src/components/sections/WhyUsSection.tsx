'use client'

import { CheckCircle2, XCircle } from 'lucide-react'
import { SplitReveal } from '@/components/primitives/SplitReveal'

const comparisons = [
  { kulkam: 'Computer diagnostics on every job', other: 'Guess-and-check repairs' },
  { kulkam: 'Mobile van comes to you', other: 'You must bring the car' },
  { kulkam: 'Transparent upfront pricing', other: 'Hidden fees and surprise bills' },
  { kulkam: 'Open 24/7 for emergencies', other: 'Limited business hours' },
  { kulkam: 'Work on all makes — Toyota to Mercedes', other: 'Specialize in only one brand' },
  { kulkam: 'Located in Kibuli — easy to find', other: 'Hard to locate or far from town' },
]

export function WhyUsSection() {
  return (
    <section className="py-20 sm:py-28 bg-[var(--muted)]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <SplitReveal
            as="h2"
            type="words"
            stagger={0.04}
            duration={0.9}
            ease="power3.out"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--foreground)] leading-tight"
          >
            Kulkam Auto vs. Every Other Garage in Kampala
          </SplitReveal>
          <p className="mt-4 text-base sm:text-lg text-[var(--muted-foreground)]">
            We don&apos;t just claim to be better. Here&apos;s exactly what sets us apart.
          </p>
        </div>

        <div className="rounded-xl overflow-hidden border border-[var(--border)]">
          {/* Header */}
          <div className="grid grid-cols-2 bg-[var(--foreground)] text-white">
            <div className="px-6 py-4 text-sm font-semibold uppercase tracking-wider text-center">
              Kulkam Auto
            </div>
            <div className="px-6 py-4 text-sm font-semibold uppercase tracking-wider text-center bg-white/5">
              Other Garages
            </div>
          </div>

          {/* Rows */}
          {comparisons.map((row, i) => (
            <div
              key={row.kulkam}
              className={`grid grid-cols-2 ${
                i % 2 === 0 ? 'bg-[var(--surface)]' : 'bg-[var(--muted)]'
              }`}
            >
              <div className="px-6 py-4 flex items-center gap-3 border-r border-[var(--border)]">
                <CheckCircle2 className="w-5 h-5 text-[var(--primary)] shrink-0" />
                <span className="text-sm sm:text-base text-[var(--foreground)]">{row.kulkam}</span>
              </div>
              <div className="px-6 py-4 flex items-center gap-3">
                <XCircle className="w-5 h-5 text-[var(--muted-foreground)]/50 shrink-0" />
                <span className="text-sm sm:text-base text-[var(--muted-foreground)]">{row.other}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
