'use client'

import { AlertTriangle, SearchX, ShieldQuestion } from 'lucide-react'
import { SplitReveal } from '@/components/primitives/SplitReveal'

const pains = [
  {
    icon: AlertTriangle,
    label: 'Stranded',
    desc: 'Your car won\'t start and you don\'t know who to call.',
  },
  {
    icon: SearchX,
    label: 'Overcharged',
    desc: 'Quotes that sound made up. Hidden fees appear out of nowhere.',
  },
  {
    icon: ShieldQuestion,
    label: 'No Trust',
    desc: 'Wondering if the person holding the wrench knows what they\'re doing.',
  },
]

export function PainPointSection() {
  return (
    <section className="py-20 sm:py-28 bg-[var(--surface)]">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Icon Badges */}
        <div className="flex items-center justify-center gap-6 sm:gap-10 mb-8">
          {pains.map((pain) => (
            <div key={pain.label} className="flex flex-col items-center gap-2">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[var(--accent)]/10 flex items-center justify-center">
                <pain.icon className="w-7 h-7 sm:w-8 sm:h-8 text-[var(--accent)]" />
              </div>
              <span className="text-xs sm:text-sm font-semibold text-[var(--accent)] uppercase tracking-wider">
                {pain.label}
              </span>
            </div>
          ))}
        </div>

        <SplitReveal
          as="h2"
          type="words"
          stagger={0.04}
          duration={0.9}
          ease="power3.out"
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--foreground)] leading-tight"
        >
          Stranded. Worried. Overcharged.
        </SplitReveal>

        <p className="mt-8 text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed max-w-2xl mx-auto">
          You know the feeling. Your car won&apos;t start. The mechanic quotes you a price
          that sounds made up. The part takes three weeks to arrive. And you&apos;re left
          wondering if you can trust the person holding the wrench.
        </p>

        <div className="mt-6 pt-6 border-t border-[var(--border)]">
          <p className="text-base sm:text-lg text-[var(--foreground)] font-semibold leading-relaxed">
            At Kulkam Auto, we built our business around fixing exactly that experience —{' '}
            <span className="text-[var(--primary)]">
              with transparent pricing, expert diagnostics, and a mobile van that meets you where you are.
            </span>
          </p>
        </div>
      </div>
    </section>
  )
}
