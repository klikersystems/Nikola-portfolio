import type { ReactNode } from 'react'
import { opste } from '@/content/pocetna'
import { Dugme } from './osnovno'

type Props = { naslov: string; children?: ReactNode; dugme?: { href: string; tekst: string } }

/** Kratka strana sa klikerom i jednom porukom: hvala, potvrda adrese, strana ne postoji. */
export function PorukaStrane({ naslov, children, dugme }: Props) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-225 flex-col items-center justify-center px-6 py-20 text-center">
      <span aria-hidden="true" className="kliker-miruje" />
      <h1 className="mt-14 text-h2 leading-[1.04] tracking-h2 text-balance">{naslov}</h1>
      {children && <div className="mt-5 max-w-[30em] text-20 text-pretty text-siva-c8">{children}</div>}
      {dugme && (
        <Dugme href={dugme.href} className="mt-10 tel:w-full">
          {dugme.tekst}
        </Dugme>
      )}
      <p className="mt-16 font-serif text-21">{opste.ime}</p>
    </main>
  )
}
