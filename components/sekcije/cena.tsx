'use client'

import { useSyncExternalStore } from 'react'
import { ponude } from '@/content/pocetna'
import { uzBroj } from '@/lib/reci'
import { Dugme, Oznaka } from '../osnovno'

type Props = { cena: string; redovnaCena: string | null; rok: string | null; povracajNovca: boolean }

const minutSada = () => Math.floor(Date.now() / 60_000)
const svakogMinuta = (javi: () => void) => {
  const id = setInterval(javi, 1000)
  return () => clearInterval(id)
}

/** Tajmer i kartica sa cenom. Kad rok istekne, tajmer nestaje i ostaje redovna cena. */
export function Cena({ cena, redovnaCena, rok, povracajNovca }: Props) {
  // Na serveru nema vremena: mesto za brojeve je rezervisano, a upisuju se u pregledaču.
  const minut = useSyncExternalStore(svakogMinuta, minutSada, () => null)
  const kraj = rok ? Math.floor(new Date(rok).getTime() / 60_000) : null
  const ostalo = kraj === null || minut === null ? null : Math.max(0, kraj - minut)
  const traje = kraj !== null && ostalo !== 0
  const isteklo = kraj !== null && ostalo === 0

  const d = Math.floor((ostalo ?? 0) / 1440)
  const h = Math.floor((ostalo ?? 0) / 60) % 24
  const m = (ostalo ?? 0) % 60
  const sat = [
    { kljuc: 'd', broj: d, rec: uzBroj(d, 'dan', 'dana', 'dana') },
    { kljuc: 'h', broj: h, rec: uzBroj(h, 'sat', 'sata', 'sati') },
    { kljuc: 'm', broj: m, rec: uzBroj(m, 'minut', 'minuta', 'minuta') },
  ]
  const tekst = ponude.sam

  return (
    <>
      {traje && (
        <div role="timer" aria-label={tekst.rokOpis} className="pb-7">
          <span className="mb-3 block text-siva-c8">{tekst.rok}</span>
          <div className="grid grid-cols-3 gap-px border border-siva-4a bg-siva-4a">
            {sat.map((s) => (
              <span key={s.kljuc} className="block bg-crna px-2 pt-4.5 pb-3.5 text-center">
                <span className="block font-serif text-[44px] leading-none tabular-nums">
                  {ostalo === null ? '\u00a0' : s.broj}
                </span>
                <span className="mt-2 block text-16 text-siva-b4">{ostalo === null ? '\u00a0' : s.rec}</span>
              </span>
            ))}
          </div>
        </div>
      )}
      <div className="bg-bela px-6.5 pt-7 pb-6 text-crna transition-colors duration-500 put-b:bg-prazno put-b:text-bela">
        <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1.5">
          <span className="font-serif text-[80px] leading-none tracking-[-.03em]">
            {isteklo && redovnaCena ? redovnaCena : cena}
          </span>
          {traje && redovnaCena && (
            <>
              <s aria-label={`${tekst.redovnaCena} ${redovnaCena}`} className="text-26 text-siva-4a put-b:text-siva-d0">
                {redovnaCena}
              </s>
              <Oznaka tekst="potvrdi" className="text-16 text-siva-4a put-b:text-siva-d0" />
            </>
          )}
        </span>
        <Dugme
          mesto="ponuda"
          href="#pismo"
          data-lista="trening"
          className="mt-5.5 w-full border-crna! bg-crna! text-bela! hover:bg-bela! hover:text-crna! put-b:border-bela! put-b:bg-bela! put-b:text-prazno! put-b:hover:bg-prazno! put-b:hover:text-bela!"
        >
          {tekst.dugme}
        </Dugme>
        {povracajNovca && <p className="mt-3.5 text-16 text-siva-4a put-b:text-siva-d0">{tekst.povracaj}</p>}
      </div>
    </>
  )
}
