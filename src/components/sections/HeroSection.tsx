'use client'

import { useEffect, useRef } from 'react'
import { Phone, ArrowRight, Truck } from 'lucide-react'
import Link from 'next/link'
import gsap from 'gsap'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { MagneticButton } from '@/components/primitives/MagneticButton'
import { ParallaxLayer } from '@/components/primitives/ParallaxLayer'

const heroImageUrl =
  'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?q=80&w=2070&auto=format&fit=crop'

export function HeroSection() {
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (overlayRef.current) {
      gsap.to(overlayRef.current, {
        opacity: 0.4,
        duration: 1.5,
        ease: 'power2.out',
      })
    }
  }, [])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Parallax */}
      <ParallaxLayer depth={0.25} className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImageUrl})` }}
        />
      </ParallaxLayer>

      {/* Gradient Overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-gradient-to-r from-[var(--foreground)]/90 via-[var(--foreground)]/70 to-[var(--foreground)]/30"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white/90 text-sm px-4 py-2 rounded-full mb-6">
            <Truck className="w-4 h-4 text-[var(--accent)]" />
            <span>Mobile repair van &mdash; we come to you</span>
          </div>

          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            <SplitReveal type="words" stagger={0.04} duration={0.9} ease="power3.out">
              Your Car Stops. We Don&apos;t.
            </SplitReveal>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-white/80 max-w-lg leading-relaxed">
            Expert diagnostics, repairs, and a mobile service van that comes to you. 24/7. Kibuli and across Kampala.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <MagneticButton>
              <a
                href="tel:+256752699063"
                className="inline-flex items-center justify-center gap-2 bg-[var(--primary)] text-white px-8 py-4 rounded-[var(--radius)] text-base font-semibold hover:bg-[var(--primary)]/90 transition-all shadow-lg shadow-[var(--primary)]/25"
              >
                <Phone className="w-5 h-5" />
                Call +256 752 699 063
              </a>
            </MagneticButton>

            <Link
              href="#services"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white px-8 py-4 rounded-[var(--radius)] text-base font-semibold hover:bg-white/10 transition-all"
            >
              Our Services
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-white/50 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-5 h-8 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-2 bg-white/60 rounded-full mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  )
}
