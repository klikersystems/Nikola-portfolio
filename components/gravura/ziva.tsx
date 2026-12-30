'use client'

import { useEffect, useRef } from 'react'
import type { ImeRecepta } from './recepti'

/** Platno iznad slike. Pokretač se učitava tek kad slika priđe ekranu. */
export function Ziva({ recept }: { recept: ImeRecepta }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const platno = ref.current
    const img = platno?.closest('.gravura')?.querySelector('img')
    if (!platno || !img) return
    const mirno = window.matchMedia('(prefers-reduced-motion: reduce)')
    let skini: (() => void) | undefined
    let gotovo = false

    const pokreni = async () => {
      const [{ ozivi }, { recepti }] = await Promise.all([import('./pokretac'), import('./recepti')])
      if (gotovo || mirno.matches || skini) return
      const r = recepti[recept]
      const [levo, gore, desno, dole] = r.okvir
      platno.style.left = `${levo * 100}%`
      platno.style.top = `${gore * 100}%`
      platno.style.width = `${(desno - levo) * 100}%`
      platno.style.height = `${(dole - gore) * 100}%`
      skini = ozivi(platno, img, r)
    }
    const blizu = new IntersectionObserver(
      (e) => {
        if (!e.some((x) => x.isIntersecting) || mirno.matches) return
        blizu.disconnect()
        void pokreni()
      },
      { rootMargin: '300px' },
    )
    const naPromenu = () => {
      skini?.()
      skini = undefined
      platno.style.opacity = '0'
      if (!mirno.matches) void pokreni()
    }
    blizu.observe(img)
    mirno.addEventListener('change', naPromenu)
    return () => {
      gotovo = true
      blizu.disconnect()
      mirno.removeEventListener('change', naPromenu)
      skini?.()
    }
  }, [recept])

  return <canvas ref={ref} aria-hidden="true" className="absolute opacity-0 transition-opacity duration-500" />
}
