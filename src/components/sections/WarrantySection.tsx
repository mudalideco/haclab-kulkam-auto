'use client'

import { ShieldCheck } from 'lucide-react'
import { SplitReveal } from '@/components/primitives/SplitReveal'

export function WarrantySection() {
  return (
    <section className="py-20 sm:py-28 bg-[var(--surface)]">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <div className="text-center bg-[var(--muted)] rounded-2xl p-10 sm:p-14 border border-[var(--border)]">
          <div className="w-16 h-16 rounded-full bg-[var(--primary)]/10 flex items-center justify-center mx-auto mb-6">
            <ShieldCheck className="w-8 h-8 text-[var(--primary)]" />
          </div>

          <SplitReveal
            as="h2"
            type="words"
            stagger={0.04}
            duration={0.9}
            ease="power3.out"
            className="text-3xl sm:text-4xl font-bold text-[var(--foreground)] leading-tight"
          >
            Fixed Right or We Make It Right
          </SplitReveal>

          <p className="mt-6 text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed max-w-lg mx-auto">
            We stand behind every repair. If a part we installed fails, or a job we completed
            doesn&apos;t meet our standard, we fix it — no questions asked. That&apos;s the
            Kulkam Auto promise.
          </p>
        </div>
      </div>
    </section>
  )
}
