'use client'

import { useEffect, useState } from 'react'
import { gledaju } from '@/content/pocetna'
import { bezKretanja } from '@/lib/kretanje'
import { jeZakljucano, NAJVISI_PROZOR } from '@/lib/put'
import { IkonaOko, IkonaZatvori } from '../ikone'

/** „[broj] ljudi sada gleda“. Iskoči jednom posle 2400px i nestane posle 8 sekundi ili kod kartica. */
export function Gledaju({ broj }: { broj: string }) {
  const [stanje, setStanje] = useState<'ceka' | 'vidi' | 'gotovo'>('ceka')

  useEffect(() => {
    if (stanje === 'gotovo') return
    const naSkrol = () => {
      const naDnu = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4
      if (stanje === 'vidi') {
        if (jeZakljucano() && naDnu) setStanje('gotovo')
      } else if (window.scrollY > 2400 && !bezKretanja() && window.innerHeight <= NAJVISI_PROZOR) {
        setStanje('vidi')
      }
    }
    window.addEventListener('scroll', naSkrol, { passive: true })
    const id = stanje === 'vidi' ? setTimeout(() => setStanje('gotovo'), 8000) : undefined
    return () => {
      window.removeEventListener('scroll', naSkrol)
      clearTimeout(id)
    }
  }, [stanje])

  if (stanje !== 'vidi') return null
  return (
    <div
      role="status"
      className="fixed bottom-5 left-5 z-6 flex max-w-[calc(100vw-40px)] animate-[iskoci_.5s_cubic-bezier(.2,.8,.2,1)] items-center gap-3.5 border border-crna bg-bela py-2.5 pr-2 pl-4 text-16 text-crna tel:inset-x-3 tel:bottom-[calc(12px+env(safe-area-inset-bottom))] tel:max-w-none tel:justify-between"
    >
      <IkonaOko />
      <span>{gledaju(broj)}</span>
      <button
        type="button"
        aria-label="Zatvori"
        onClick={() => setStanje('gotovo')}
        className="inline-flex size-11 items-center justify-center"
      >
        <IkonaZatvori velicina={18} />
      </button>
    </div>
  )
}
