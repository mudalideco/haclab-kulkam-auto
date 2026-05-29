'use client'

import { useEffect, useRef } from 'react'
import {
  Wrench,
  CircleDot,
  ArrowUpDown,
  Settings2,
  Paintbrush,
  Cpu,
  Shield,
  Monitor,
  Truck,
  ClipboardCheck,
} from 'lucide-react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { SplitReveal } from '@/components/primitives/SplitReveal'

gsap.registerPlugin(ScrollTrigger)

const services = [
  { icon: Wrench, title: 'Car Repairs & Diagnostics', desc: 'Complete mechanical repair for all makes and models.' },
  { icon: CircleDot, title: 'Brake Repair & Pads Replacement', desc: 'Pad replacement, rotor resurfacing, brake line inspection.' },
  { icon: ArrowUpDown, title: 'Suspension Overhaul', desc: 'Strut replacement, alignment, shock absorber service.' },
  { icon: Settings2, title: 'Gearbox Replacement', desc: 'Manual and automatic transmission repair and replacement.' },
  { icon: Paintbrush, title: 'Body Restoration', desc: 'Panel beating, paint repair, rust removal, dent fixing.' },
  { icon: Cpu, title: 'Engine Repair', desc: 'Full engine diagnostics, rebuilds, timing belt replacement.' },
  { icon: Shield, title: 'Catalytic Converter Protection', desc: 'Anti-theft cage installation, replacement, exhaust repair.' },
  { icon: Monitor, title: 'Computer Diagnostics', desc: 'ECU scanning, fault code reading, sensor diagnostics — all makes.' },
  { icon: Truck, title: 'Mobile Repair Van', desc: 'On-site repairs anywhere in Kampala. Call and we come to you.', featured: true },
  { icon: ClipboardCheck, title: 'Vehicle Maintenance', desc: 'Oil changes, filter replacement, fluid checks, routine service.' },
]

export function ServicesGrid() {
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[]
    if (cards.length === 0) return

    cards.forEach((card, i) => {
      gsap.from(card, {
        y: 40,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        delay: i * 0.08,
        scrollTrigger: {
          trigger: card,
          start: 'top 88%',
          once: true,
        },
      })
    })
  }, [])

  return (
    <section id="services" className="py-20 sm:py-28 bg-[var(--surface)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <SplitReveal
            as="h2"
            type="words"
            stagger={0.04}
            duration={0.9}
            ease="power3.out"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--foreground)] leading-tight"
          >
            Every Repair. Every Model. Everywhere in Kampala.
          </SplitReveal>
          <p className="mt-4 text-base sm:text-lg text-[var(--muted-foreground)]">
            From brake pads to gearboxes, from engine diagnostics to body restoration — we handle
            it all. And if you can&apos;t come to us, our mobile van comes to you.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={service.title}
              ref={(el) => { cardsRef.current[i] = el }}
              className={`rounded-[var(--radius)] p-6 transition-all duration-300 ${
                service.featured
                  ? 'bg-[var(--surface)] border-l-4 border-[var(--primary)] shadow-md hover:shadow-lg'
                  : 'bg-[var(--muted)] border border-[var(--border)] hover:shadow-md hover:border-[var(--primary)]/30'
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-[var(--primary)]/10 flex items-center justify-center mb-4">
                <service.icon className="w-6 h-6 text-[var(--primary)]" />
              </div>
              <h3
                className="text-lg font-semibold text-[var(--foreground)] mb-2"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {service.title}
              </h3>
              <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">{service.desc}</p>
              {service.featured && (
                <span className="inline-block mt-3 text-xs font-semibold text-[var(--primary)] uppercase tracking-wider">
                  Featured Service
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
