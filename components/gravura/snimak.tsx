'use client'

import { useEffect, useRef } from 'react'

/** Nemi snimak iznad slike. Preuzima se tek kad priđe ekranu i radi samo dok se vidi. */
export function Snimak({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const mirno = window.matchMedia('(prefers-reduced-motion: reduce)')
    let vidi = false
    const uskladi = () => {
      if (vidi && !mirno.matches) {
        if (!v.src) v.src = src
        // Štednja baterije ume da odbije puštanje. Tada ostaje mirna slika.
        v.play().catch(() => {})
      } else {
        v.pause()
        if (mirno.matches) v.style.opacity = '0'
      }
    }
    const pokazi = () => (v.style.opacity = '1')
    const posmatrac = new IntersectionObserver(
      ([e]) => {
        vidi = e.isIntersecting
        uskladi()
      },
      { rootMargin: '200px' },
    )
    posmatrac.observe(v)
    v.addEventListener('playing', pokazi)
    mirno.addEventListener('change', uskladi)
    return () => {
      posmatrac.disconnect()
      v.removeEventListener('playing', pokazi)
      mirno.removeEventListener('change', uskladi)
      v.pause()
    }
  }, [src])

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      disablePictureInPicture
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      className="size-full object-cover opacity-0 transition-opacity duration-500"
    />
  )
}
