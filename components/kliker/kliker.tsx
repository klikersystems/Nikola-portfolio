'use client'

import { useEffect, useRef } from 'react'
import klikerSlika from '@/slike/kliker.webp'
import { poskoci } from '@/components/sekcije/poskoci'
import { MotorKlikera } from './motor'

/** Stakleni kliker koji putuje niz stranu. Ukras: ne prima klikove i sakriven je za čitače ekrana. */
export function Kliker() {
  const ref = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const kliker = ref.current
    const koren = kliker?.parentElement
    if (!kliker || !koren) return
    const motor = new MotorKlikera(koren, kliker, koren.querySelector<HTMLElement>('[data-kraj]'), poskoci)
    motor.kreni()
    return () => motor.stani()
  }, [])

  return (
    // eslint-disable-next-line @next/next/no-img-element -- 17 KB, već u tačnoj veličini
    <img
      ref={ref}
      src={klikerSlika.src}
      alt=""
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 z-3 -mt-5.5 -ml-5.5 size-11 opacity-0 mix-blend-difference brightness-170 tel:-mt-3 tel:-ml-3 tel:size-6"
    />
  )
}
