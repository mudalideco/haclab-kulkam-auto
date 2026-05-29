'use client'

import { useRef, ReactNode } from 'react'
import gsap from 'gsap'

interface MagneticButtonProps {
  children: ReactNode
  className?: string
  as?: 'button' | 'a'
  href?: string
  onClick?: () => void
}

export function MagneticButton({
  children,
  className,
  as: Tag = 'button',
  href,
  onClick,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMove = (e: React.MouseEvent) => {
    const rect = ref.current!.getBoundingClientRect()
    const x = (e.clientX - rect.left - rect.width / 2) * 0.3
    const y = (e.clientY - rect.top - rect.height / 2) * 0.3
    gsap.to(ref.current, { x, y, duration: 0.3, ease: 'power2.out' })
  }

  const handleLeave = () => {
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.3)',
    })
  }

  if (Tag === 'a') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
      >
        <div ref={ref}>{children}</div>
      </a>
    )
  }

  return (
    <button className={className} onClick={onClick}>
      <div ref={ref} onMouseMove={handleMove} onMouseLeave={handleLeave}>
        {children}
      </div>
    </button>
  )
}
