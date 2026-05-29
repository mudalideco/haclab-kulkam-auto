'use client'

import {
  SiToyota,
  SiNissan,
  SiBmw,
  SiHonda,
  SiSubaru,
  SiMitsubishi,
  SiVolkswagen,
  SiAudi,
  SiFord,
  SiMazda,
  SiHyundai,
  SiKia,
  SiVolvo,
  SiJeep,
  SiPorsche,
  SiTesla,
} from '@icons-pack/react-simple-icons'

const topRow = [
  { icon: SiToyota, name: 'Toyota' },
  { icon: SiBmw, name: 'BMW' },
  { icon: SiNissan, name: 'Nissan' },
  { icon: SiHonda, name: 'Honda' },
  { icon: SiAudi, name: 'Audi' },
  { icon: SiFord, name: 'Ford' },
]

const bottomRow = [
  { icon: SiSubaru, name: 'Subaru' },
  { icon: SiMitsubishi, name: 'Mitsubishi' },
  { icon: SiVolkswagen, name: 'VW' },
  { icon: SiMazda, name: 'Mazda' },
  { icon: SiHyundai, name: 'Hyundai' },
  { icon: SiKia, name: 'Kia' },
]

function BrandSlide({ items, direction }: { items: typeof topRow; direction: 'left' | 'right' }) {
  return (
    <div className="marquee-container flex overflow-hidden py-4">
      <div
        className={`flex items-center gap-16 ${
          direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'
        }`}
      >
        {[...items, ...items, ...items].map((brand, i) => (
          <div
            key={`${brand.name}-${i}`}
            className="flex items-center gap-3 group transition-all duration-300"
          >
            <brand.icon
              className="w-8 h-8 text-[var(--muted-foreground)]/40 group-hover:text-[var(--primary)] transition-colors duration-300"
            />
            <span className="text-sm font-medium text-[var(--muted-foreground)]/40 group-hover:text-[var(--primary)] transition-colors duration-300 whitespace-nowrap">
              {brand.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function BrandsSection() {
  return (
    <section id="brands" className="py-16 sm:py-20 bg-[var(--surface)] overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-10">
        <h2
          className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--foreground)] text-center"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Makes We Service
        </h2>
        <p className="mt-3 text-center text-[var(--muted-foreground)] max-w-lg mx-auto">
          From Japanese sedans to German engineering — we work on it all.
        </p>
      </div>

      <BrandSlide items={topRow} direction="left" />
      <BrandSlide items={bottomRow} direction="right" />
    </section>
  )
}
