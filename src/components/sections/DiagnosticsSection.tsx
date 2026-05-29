'use client'

import { SplitReveal } from '@/components/primitives/SplitReveal'

const diagnosticImageUrl =
  'https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?q=80&w=2070&auto=format&fit=crop'

const makes = [
  'Toyota', 'Mercedes', 'Land Rover', 'Nissan', 'BMW',
  'Honda', 'Subaru', 'Lexus', 'Mitsubishi', 'VW',
]

export function DiagnosticsSection() {
  return (
    <section className="py-20 sm:py-28" style={{ backgroundColor: '#1E293B' }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div>
            <SplitReveal
              as="h2"
              type="words"
              stagger={0.04}
              duration={0.9}
              ease="power3.out"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight"
            >
              We Don&apos;t Guess. We Diagnose.
            </SplitReveal>

            <p className="mt-4 text-lg text-blue-200/80 font-medium">
              Advanced computer diagnostics on every make — Toyota, Mercedes, Land Rover, Nissan, and more.
            </p>

            <p className="mt-6 text-base text-gray-300 leading-relaxed">
              Your car&apos;s computer tells us exactly what&apos;s wrong before we touch a single
              bolt. Our diagnostic scanners read ECU fault codes, sensor data, transmission
              parameters, and ABS system health — giving you a precise repair plan with no surprises.
            </p>

            <div className="mt-8">
              <p className="text-sm text-blue-200/60 mb-3 font-medium uppercase tracking-wider">
                Makes we diagnose:
              </p>
              <div className="flex flex-wrap gap-2">
                {makes.map((make) => (
                  <span
                    key={make}
                    className="px-3 py-1.5 text-sm rounded-full bg-white/10 text-white/80 border border-white/10"
                  >
                    {make}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div
              className="aspect-[4/3] rounded-xl bg-cover bg-center bg-no-repeat shadow-2xl"
              style={{ backgroundImage: `url(${diagnosticImageUrl})` }}
            />
            <div className="absolute -bottom-4 -left-4 bg-[var(--primary)] text-white text-sm font-semibold px-4 py-2 rounded-lg shadow-lg">
              Professional-grade scanners
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
