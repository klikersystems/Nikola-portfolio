'use client'

import { useSyncExternalStore } from 'react'
import { kasa as tekst } from '@/content/kupovina'
import { uzBroj } from '@/lib/reci'
import { Oznaka } from '../osnovno'

type Rok = { rok: string | null }
type Iznosi = Rok & { cena: string; redovnaCena: string | null }

const minutSada = () => Math.floor(Date.now() / 60_000)
const svakogMinuta = (javi: () => void) => {
  const id = setInterval(javi, 1000)
  return () => clearInterval(id)
}

function useRok(rok: string | null) {
  // Na serveru nema vremena: mesto za brojeve je rezervisano, a upisuju se u pregledaču.
  const minut = useSyncExternalStore(svakogMinuta, minutSada, () => null)
  const kraj = rok ? Math.floor(new Date(rok).getTime() / 60_000) : null
  const ostalo = kraj === null || minut === null ? null : Math.max(0, kraj - minut)
  return { ostalo, traje: kraj !== null && ostalo !== 0, isteklo: kraj !== null && ostalo === 0 }
}

/** Odbrojavanje do kraja niže cene. Kad rok istekne ili ga nema, ne prikazuje se. */
export function Tajmer({ rok, className = '' }: Rok & { className?: string }) {
  const { ostalo, traje } = useRok(rok)
  if (!traje) return null
  const d = Math.floor((ostalo ?? 0) / 1440)
  const h = Math.floor((ostalo ?? 0) / 60) % 24
  const m = (ostalo ?? 0) % 60
  const sat = [
    { kljuc: 'd', broj: d, rec: uzBroj(d, 'dan', 'dana', 'dana') },
    { kljuc: 'h', broj: h, rec: uzBroj(h, 'sat', 'sata', 'sati') },
    { kljuc: 'm', broj: m, rec: uzBroj(m, 'minut', 'minuta', 'minuta') },
  ]
  return (
    <div role="timer" aria-label={tekst.rokOpis} className={className}>
      <span className="mb-3 block">{tekst.rok}</span>
      <div className="grid grid-cols-3 border border-current">
        {sat.map((s) => (
          <span key={s.kljuc} className="block border-l border-current px-2 pt-4.5 pb-3.5 text-center first:border-l-0">
            <span className="block font-serif text-[44px] leading-none tabular-nums">{ostalo === null ? '\u00a0' : s.broj}</span>
            <span className="mt-2 block text-16">{ostalo === null ? '\u00a0' : s.rec}</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/** Cena, a dok traje rok i precrtana redovna cena. */
export function Iznos({ cena, redovnaCena, rok }: Iznosi) {
  const { traje, isteklo } = useRok(rok)
  return (
    <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1.5">
      <span className="font-serif text-[80px] leading-none tracking-[-.03em]">{isteklo && redovnaCena ? redovnaCena : cena}</span>
      {traje && redovnaCena && (
        <>
          <s aria-label={`${tekst.redovnaCena} ${redovnaCena}`} className="text-26">
            {redovnaCena}
          </s>
          <Oznaka tekst="potvrdi" className="text-16" />
        </>
      )}
    </span>
  )
}
