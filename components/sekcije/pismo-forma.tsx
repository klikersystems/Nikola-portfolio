'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { traziPotvrdu } from '@/app/pismo/actions'
import { futer } from '@/content/pocetna'
import { potvrda } from '@/content/prijava'
import { izmeri } from '@/lib/merenje'
import { poreklo } from '@/lib/poreklo'
import { GreskaSlanja } from '../greska-slanja'

/** Prijava na pismo utorkom. Ko dođe preko „Javi mi kad trening krene“ ide i na listu čekanja. */
export function PismoForma() {
  const [stanje, setStanje] = useState<'prazno' | 'salje' | 'poslato' | 'mejl' | 'greska'>('prazno')
  const trening = useRef(false)

  useEffect(() => {
    const naKlik = (e: MouseEvent) => {
      if ((e.target as Element).closest?.('[data-lista="trening"]')) trening.current = true
    }
    window.addEventListener('click', naKlik, true)
    return () => window.removeEventListener('click', naKlik, true)
  }, [])

  const posalji = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (stanje === 'salje') return
    const podaci = new FormData(e.currentTarget)
    const izvor = poreklo()
    setStanje('salje')
    try {
      const ishod = await traziPotvrdu({
        mejl: String(podaci.get('mejl') ?? ''),
        trening: trening.current,
        poreklo: izvor,
        zamka: String(podaci.get('sajt') ?? ''),
      })
      setStanje(ishod)
      if (ishod === 'poslato') izmeri('pismo_poslato', { izvor: izvor.izvor })
    } catch {
      setStanje('greska')
    }
  }

  if (stanje === 'poslato') {
    return (
      <p role="status" className="font-serif text-[30px] leading-[1.3] text-bela">
        {potvrda.poslato}
      </p>
    )
  }
  return (
    <form onSubmit={posalji} noValidate className="flex flex-wrap items-end gap-4">
      <label className="min-w-0 flex-[1_1_240px] text-siva-b4">
        {futer.polje}
        <input
          type="email"
          name="mejl"
          autoComplete="email"
          placeholder={futer.primer}
          aria-required
          aria-invalid={stanje === 'mejl'}
          aria-describedby={stanje === 'mejl' ? 'pismo-greska' : undefined}
          className="block h-14.5 w-full rounded-none border-b border-bela text-[22px] text-bela"
        />
      </label>
      <input type="text" name="sajt" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />
      <button type="submit" aria-disabled={stanje === 'salje'} className="dugme dugme-belo tel:w-full">
        {futer.dugme}
      </button>
      {stanje === 'mejl' && (
        <p id="pismo-greska" role="alert" className="basis-full text-bela">
          {potvrda.losMejl}
        </p>
      )}
      {stanje === 'greska' && <GreskaSlanja className="basis-full" />}
    </form>
  )
}
