'use client'

import { SplitReveal } from '@/components/primitives/SplitReveal'

const workshopImageUrl =
  'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=1974&auto=format&fit=crop'

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-[var(--surface)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative lg:order-1">
            <div
              className="aspect-[4/3] rounded-xl bg-cover bg-center bg-no-repeat shadow-lg"
              style={{ backgroundImage: `url(${workshopImageUrl})` }}
            />
            <div className="absolute -bottom-4 -right-4 bg-[var(--primary)] text-white text-sm font-semibold px-4 py-2 rounded-lg shadow-lg">
              Kibuli Workshop
            </div>
          </div>

          {/* Content */}
          <div className="lg:order-2">
            <SplitReveal
              as="h2"
              type="words"
              stagger={0.04}
              duration={0.9}
              ease="power3.out"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--foreground)] leading-tight"
            >
              Built by Mechanics Who Care
            </SplitReveal>

            <p className="mt-6 text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed">
              Kulkam Auto was built from the ground up to give Kampala drivers a garage they
              could actually trust. No inflated bills. No unnecessary repairs. No &ldquo;we&apos;ll
              get to it when we can.&rdquo;
            </p>

            <p className="mt-4 text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed">
              Every car that rolls into our Kibuli workshop — or gets met by our mobile van — is
              treated like our own. Because your car isn&apos;t just a machine. It&apos;s how
              you get to work, pick up your kids, and move your life forward.
            </p>

            <p className="mt-4 text-base sm:text-lg text-[var(--foreground)] font-semibold leading-relaxed">
              We&apos;re located at 54c Prince Badru Kakungulu Road, Kibuli — Second Stage, just
              near Fire Masters. Come see us.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
