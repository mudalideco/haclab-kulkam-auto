'use client'

import { PhoneCall } from 'lucide-react'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { MagneticButton } from '@/components/primitives/MagneticButton'

export function EmergencyCTASection() {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden bg-[var(--primary)]">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'radial-gradient(circle at 25% 50%, rgba(255,255,255,0.3) 0%, transparent 50%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(255,255,255,0.05) 20px, rgba(255,255,255,0.05) 40px)',
        }}
      />

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-6">
          <PhoneCall className="w-8 h-8 text-white" />
        </div>

        <h2
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Broken Down Right Now?
        </h2>

        <p className="mt-4 text-lg sm:text-xl text-white/80 max-w-md mx-auto">
          Don&apos;t stress. Call or WhatsApp — we&apos;re available 24/7.
        </p>

        <div className="mt-8">
          <MagneticButton>
            <a
              href="tel:+256752699063"
              className="inline-flex items-center gap-2 bg-white text-[var(--primary)] px-8 py-4 rounded-[var(--radius)] text-lg font-bold transition-all hover:bg-white/90 shadow-xl"
            >
              <PhoneCall className="w-5 h-5" />
              Call +256 752 699 063
            </a>
          </MagneticButton>
        </div>

        <p className="mt-4 text-sm text-white/60">
          Or WhatsApp:{' '}
          <a
            href="https://wa.me/256752699063"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-white/80 hover:text-white"
          >
            +256 752 699 063
          </a>
        </p>
      </div>
    </section>
  )
}
