'use client'

import { useState, useRef, useEffect } from 'react'
import { Plus, Minus } from 'lucide-react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { SplitReveal } from '@/components/primitives/SplitReveal'

gsap.registerPlugin(ScrollTrigger)

const faqs = [
  {
    q: 'What cars do you work on?',
    a: 'We service all makes — Japanese, European, and American. From Toyota and Honda to BMW, Mercedes, Land Rover, Nissan, Subaru, and more. If it has wheels, we can fix it.',
  },
  {
    q: 'How does the mobile mechanic service work?',
    a: 'Give us a call at +256 752 699 063. Our fully equipped van comes to your location in Kampala. Most common repairs — fluid changes, brake pads, battery, AC, diagnostics — are done on the spot.',
  },
  {
    q: 'How long do repairs usually take?',
    a: 'Minor services take 30–60 minutes. Diagnostics take about 30 minutes. More involved repairs can take a few hours to a day. We give you a clear timeline upfront — no surprises.',
  },
  {
    q: 'Do you use genuine parts?',
    a: 'We recommend OEM or high-quality aftermarket parts. You can supply your own parts if you prefer, and we will fit them at a fair labour rate.',
  },
  {
    q: 'Can I wait at the workshop while my car is being serviced?',
    a: 'Absolutely. Our Kibuli workshop has a comfortable waiting area with ample parking. You can watch the work or relax nearby.',
  },
  {
    q: 'Do you offer any warranty on repairs?',
    a: 'Yes. If a part we installed fails or a job we completed does not meet our standard, we fix it — no questions asked. Every job comes with our assurance.',
  },
  {
    q: 'What if I break down outside Kampala?',
    a: 'Our primary coverage is Greater Kampala. If you are outside, call us and we will advise on the best course of action or refer a trusted partner near you.',
  },
  {
    q: 'Do I need to book an appointment?',
    a: 'It helps, but drop-ins are welcome. Call or WhatsApp us at +256 752 699 063 to book a slot or request mobile service.',
  },
]

function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string
  answer: string
  isOpen: boolean
  onToggle: () => void
}) {
  const contentRef = useRef<HTMLDivElement>(null)

  return (
    <div
      className={`border ${isOpen ? 'border-[var(--primary)]' : 'border-[var(--border)]'} rounded-xl overflow-hidden transition-colors duration-200`}
    >
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full px-6 py-5 text-left text-[var(--foreground)] font-semibold gap-4 hover:bg-[var(--muted)]/50 transition-colors"
        style={{ fontFamily: 'var(--font-heading)' }}
      >
        <span className="text-base sm:text-lg">{question}</span>
        <span className="shrink-0 text-[var(--primary)]">
          {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
        </span>
      </button>
      <div
        ref={contentRef}
        className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <p className="px-6 pb-5 text-[var(--muted-foreground)] leading-relaxed">
          {answer}
        </p>
      </div>
    </div>
  )
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const headingRef = useRef<HTMLDivElement>(null)

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i)

  return (
    <section className="py-20 sm:py-28 bg-[var(--muted)]">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <SplitReveal
            as="h2"
            type="words"
            stagger={0.04}
            duration={0.9}
            ease="power3.out"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--foreground)] leading-tight"
          >
            Common Questions
          </SplitReveal>
          <p className="mt-4 text-base text-[var(--muted-foreground)]">
            Everything you need to know before you bring your car in.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              question={faq.q}
              answer={faq.a}
              isOpen={openIndex === i}
              onToggle={() => toggle(i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
