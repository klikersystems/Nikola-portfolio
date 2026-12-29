'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { futer } from '@/content/pocetna'
import { kolacici } from '@/content/prijava'
import { izmeri, iskljuciMerenje, ukljuciMerenje } from '@/lib/merenje'
import { zapamtiPoreklo } from '@/lib/poreklo'
import { pitajPonovo, upisiPristanak, usePristanak } from '@/lib/pristanak'

/** Obaveštenje o kolačićima, poreklo posete i merenje klikova. Stoji jednom, u layout-u. */
export function Kolacici({ prikazi }: { prikazi: boolean }) {
  const stanje = usePristanak()

  useEffect(() => {
    zapamtiPoreklo()
    ukljuciMerenje()
    const naKlik = (e: MouseEvent) => {
      const el = (e.target as Element).closest?.<HTMLElement>('[data-cta],[data-mreza]')
      if (el?.dataset.cta) izmeri('cta_klik', { dugme: el.innerText.trim(), mesto: el.dataset.cta })
      else if (el?.dataset.mreza) izmeri('mreza_klik', { mreza: el.dataset.mreza })
    }
    window.addEventListener('click', naKlik, true)
    return () => window.removeEventListener('click', naKlik, true)
  }, [])

  const odgovori = (v: 'da' | 'ne') => {
    upisiPristanak(v)
    if (v === 'da') ukljuciMerenje()
    else iskljuciMerenje()
  }

  if (!prikazi || stanje !== 'pitaj') return null
  return (
    <section
      aria-label={kolacici.link}
      className="fixed right-5 bottom-5 z-7 max-w-105 border border-siva-4a bg-crna p-5 text-16 text-siva-dc tel:inset-x-3 tel:bottom-[calc(12px+env(safe-area-inset-bottom))] tel:max-w-none tel:p-4"
    >
      <p>
        {kolacici.tekst}{' '}
        <Link href="/politika-privatnosti" className="border-b border-siva-8a">
          {futer.politika}
        </Link>
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2.5">
        {(['da', 'ne'] as const).map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => odgovori(v)}
            className="dugme dugme-crno min-h-11! px-3! text-17!"
          >
            {kolacici[v]}
          </button>
        ))}
      </div>
    </section>
  )
}

export function KolaciciDugme() {
  return (
    <button type="button" onClick={pitajPonovo} className="leading-11 underline-offset-6 hover:underline">
      {kolacici.link}
    </button>
  )
}
