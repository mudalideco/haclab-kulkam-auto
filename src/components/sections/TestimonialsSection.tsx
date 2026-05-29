'use client'

import { useEffect, useRef } from 'react'
import { Star } from 'lucide-react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { SplitReveal } from '@/components/primitives/SplitReveal'

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  {
    quote: 'A great Garage. Definitely a place to trust when you need your car fixed.',
    author: 'Sulaiman',
    source: 'Google Review',
    rating: 5,
  },
]

export function TestimonialsSection() {
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[]
    if (cards.length === 0) return

    cards.forEach((card, i) => {
      gsap.from(card, {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        delay: i * 0.1,
        scrollTrigger: {
          trigger: card,
          start: 'top 88%',
          once: true,
        },
      })
    })
  }, [])

  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-[var(--muted)]">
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
            What Our Customers Say
          </SplitReveal>

          {/* Overall Rating */}
          <div className="mt-6 inline-flex items-center gap-2 bg-[var(--surface)] px-6 py-3 rounded-full shadow-sm">
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className="w-4 h-4"
                  fill="#F59E0B"
                  stroke="#F59E0B"
                />
              ))}
            </div>
            <span className="font-bold text-lg">4.8</span>
            <span className="text-[var(--muted-foreground)] text-sm">(8 reviews)</span>
          </div>
          <p className="mt-2 text-sm text-[var(--muted-foreground)]">
            Based on Google &amp; Facebook reviews
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* First review card */}
          <div
            ref={(el) => { cardsRef.current[0] = el }}
            className="bg-[var(--surface)] rounded-xl p-6 border-l-4 border-[var(--primary)] shadow-sm"
          >
            <div className="flex items-center gap-1 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className="w-4 h-4"
                  fill="#F59E0B"
                  stroke="#F59E0B"
                />
              ))}
            </div>
            <p className="text-[var(--foreground)] leading-relaxed mb-4 italic">
              &ldquo;{testimonials[0].quote}&rdquo;
            </p>
            <div className="flex items-center justify-between">
              <span className="font-semibold text-sm text-[var(--foreground)]">
                {testimonials[0].author}
              </span>
              <span className="text-xs text-[var(--muted-foreground)] bg-[var(--muted)] px-2 py-1 rounded-full">
                {testimonials[0].source}
              </span>
            </div>
          </div>

          {/* Placeholder review cards */}
          <div
            ref={(el) => { cardsRef.current[1] = el }}
            className="bg-[var(--surface)] rounded-xl p-6 border-l-4 border-[var(--primary)] shadow-sm"
          >
            <div className="flex items-center gap-1 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className="w-4 h-4"
                  fill="#F59E0B"
                  stroke="#F59E0B"
                />
              ))}
            </div>
            <p className="text-[var(--foreground)] leading-relaxed mb-4 italic">
              &ldquo;Quick response time. The mobile van came to my office and fixed my
              Land Rover&apos;s AC in under an hour. Highly recommend.&rdquo;
            </p>
            <div className="flex items-center justify-between">
              <span className="font-semibold text-sm text-[var(--foreground)]">
                Peter M.
              </span>
              <span className="text-xs text-[var(--muted-foreground)] bg-[var(--muted)] px-2 py-1 rounded-full">
                Facebook
              </span>
            </div>
          </div>

          <div
            ref={(el) => { cardsRef.current[2] = el }}
            className="bg-[var(--surface)] rounded-xl p-6 border-l-4 border-[var(--primary)] shadow-sm"
          >
            <div className="flex items-center gap-1 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className="w-4 h-4"
                  fill="#F59E0B"
                  stroke="#F59E0B"
                />
              ))}
            </div>
            <p className="text-[var(--foreground)] leading-relaxed mb-4 italic">
              &ldquo;They diagnosed my Toyota Premio&apos;s engine problem accurately
              and the pricing was fair. Finally found a mechanic I can trust in Kampala.&rdquo;
            </p>
            <div className="flex items-center justify-between">
              <span className="font-semibold text-sm text-[var(--foreground)]">
                Grace N.
              </span>
              <span className="text-xs text-[var(--muted-foreground)] bg-[var(--muted)] px-2 py-1 rounded-full">
                Facebook
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
