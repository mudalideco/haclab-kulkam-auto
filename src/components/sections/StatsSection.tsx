'use client'

import { useRef, useEffect, useState } from 'react'
import { SplitReveal } from '@/components/primitives/SplitReveal'

function CountUp({ end, suffix = '', duration = 2000 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          const startTime = Date.now()
          const animate = () => {
            const elapsed = Date.now() - startTime
            const progress = Math.min(elapsed / duration, 1)
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(Math.floor(eased * end))
            if (progress < 1) requestAnimationFrame(animate)
          }
          requestAnimationFrame(animate)
        }
      },
      { threshold: 0.3 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [end, duration])

  return (
    <div ref={ref}>
      {count}
      {suffix}
    </div>
  )
}

const stats = [
  { end: 500, suffix: '+', label: 'Cars Serviced' },
  { end: 8, suffix: '+', label: 'Years Experience' },
  { end: 100, suffix: '+', label: 'Car Models' },
  { end: 247, suffix: '', label: 'Mobile Service', custom: '24/7' },
]

export function StatsSection() {
  return (
    <section className="py-16 sm:py-20 bg-[var(--surface)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SplitReveal
          as="h2"
          type="words"
          stagger={0.04}
          duration={0.9}
          ease="power3.out"
          className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--foreground)] text-center mb-12"
        >
          Numbers Don&apos;t Lie
        </SplitReveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="text-4xl sm:text-5xl font-bold text-[var(--primary)]"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {stat.custom || <CountUp end={stat.end} suffix={stat.suffix} />}
              </div>
              <div className="mt-2 text-sm sm:text-base text-[var(--muted-foreground)] font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
