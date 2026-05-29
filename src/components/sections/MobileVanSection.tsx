'use client'

import { Phone, CheckCircle2 } from 'lucide-react'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { MagneticButton } from '@/components/primitives/MagneticButton'

const vanImageUrl =
  'https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=1964&auto=format&fit=crop'

const equipment = [
  'Computer diagnostic scanner (all makes)',
  'Full tool kit for engine, brake & suspension',
  'Common spare parts inventory',
  'Your repair, your location, your schedule',
]

export function MobileVanSection() {
  return (
    <section id="mobile-van" className="py-20 sm:py-28 bg-[var(--muted)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative lg:order-1">
            <div
              className="aspect-[4/3] rounded-xl bg-cover bg-center bg-no-repeat shadow-lg"
              style={{ backgroundImage: `url(${vanImageUrl})` }}
            />
            <div className="absolute -bottom-4 -right-4 bg-[var(--primary)] text-white text-sm font-semibold px-4 py-2 rounded-lg shadow-lg">
              Available 24/7
            </div>
          </div>

          {/* Content */}
          <div className="lg:order-2">
            <span
              className="text-xs font-semibold text-[var(--primary)] uppercase tracking-[0.2em]"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              KULKAM MOBILE SERVICE VAN
            </span>

            <SplitReveal
              as="h2"
              type="words"
              stagger={0.04}
              duration={0.9}
              ease="power3.out"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--foreground)] leading-tight mt-3"
            >
              We Come to You.
            </SplitReveal>

            <p className="mt-6 text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed">
              Most garages make you find a way to them. We do it the other way around. Our
              fully-equipped mobile service van arrives at your location — home, office,
              roadside — and handles most repairs on the spot.
            </p>

            <p className="mt-4 text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed">
              For larger jobs, we tow your vehicle to our Kibuli workshop and have it back
              to you in days, not weeks.
            </p>

            <div className="mt-8 space-y-3">
              {equipment.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[var(--primary)] mt-0.5 shrink-0" />
                  <span className="text-[var(--foreground)]">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <MagneticButton>
                <a
                  href="tel:+256752699063"
                  className="inline-flex items-center gap-2 bg-[var(--primary)] text-white px-8 py-4 rounded-[var(--radius)] text-base font-semibold hover:bg-[var(--primary)]/90 transition-all shadow-lg"
                >
                  <Phone className="w-5 h-5" />
                  Book the Mobile Van
                </a>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
