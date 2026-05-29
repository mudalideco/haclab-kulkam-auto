'use client'

import { useEffect, useRef } from 'react'
import { MapPin, Phone, Clock } from 'lucide-react'
import { MagneticButton } from '@/components/primitives/MagneticButton'

// Using OpenStreetMap static map since Leaflet requires window object
export default function MapSection() {
  const mapContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Dynamic import of Leaflet only in browser
    const initMap = async () => {
      const L = await import('leaflet')
      await import('leaflet/dist/leaflet.css')

      if (!mapContainerRef.current) return

      // Fix default marker icon
      delete (L.Icon.Default.prototype as any)._getIconUrl
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
        iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
      })

      const map = L.map(mapContainerRef.current, {
        scrollWheelZoom: false,
        zoomControl: true,
      }).setView([0.3245, 32.5875], 15)

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19,
      }).addTo(map)

      L.marker([0.3245, 32.5875])
        .addTo(map)
        .bindPopup(
          '<b>Kulkam Auto</b><br/>54c Prince Badru Kakungulu Rd<br/>Kibuli, Kampala<br/>Near Fire Masters'
        )
        .openPopup()

      // Enable scroll wheel on click
      mapContainerRef.current.addEventListener('click', () => {
        map.scrollWheelZoom.enable()
      })
    }

    initMap()
  }, [])

  return (
    <div className="grid lg:grid-cols-2 gap-8 items-start">
      {/* Map */}
      <div
        ref={mapContainerRef}
        className="h-[400px] rounded-xl shadow-md z-10"
      />

      {/* Address Info */}
      <div className="space-y-6">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-[var(--primary)]/10 flex items-center justify-center shrink-0">
            <MapPin className="w-5 h-5 text-[var(--primary)]" />
          </div>
          <div>
            <h3 className="font-semibold text-lg text-[var(--foreground)]" style={{ fontFamily: 'var(--font-heading)' }}>
              Find Us in Kibuli
            </h3>
            <p className="text-[var(--muted-foreground)] mt-1">
              54c Prince Badru Kakungulu Rd, Kibuli, Kampala
            </p>
            <p className="text-sm text-[var(--primary)] mt-1 font-medium">
              Second Stage, near Fire Masters
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-[var(--primary)]/10 flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5 text-[var(--primary)]" />
          </div>
          <div>
            <h3 className="font-semibold text-lg text-[var(--foreground)]" style={{ fontFamily: 'var(--font-heading)' }}>
              Hours
            </h3>
            <p className="text-[var(--muted-foreground)] mt-1">
              24/7 — Call ahead for mobile service
            </p>
            <p className="text-sm text-[var(--muted-foreground)]">
              Ample parking at our Kibuli workshop
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-[var(--primary)]/10 flex items-center justify-center shrink-0">
            <Phone className="w-5 h-5 text-[var(--primary)]" />
          </div>
          <div>
            <h3 className="font-semibold text-lg text-[var(--foreground)]" style={{ fontFamily: 'var(--font-heading)' }}>
              Contact
            </h3>
            <p className="text-[var(--muted-foreground)] mt-1">+256 752 699 063</p>
          </div>
        </div>

        <MagneticButton>
          <a
            href="https://wa.me/256752699063"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[var(--primary)] text-white px-6 py-3 rounded-[var(--radius)] text-sm font-semibold hover:bg-[var(--primary)]/90 transition-all shadow-md"
          >
            Get Directions (WhatsApp)
          </a>
        </MagneticButton>
      </div>
    </div>
  )
}
