import type { Metadata } from 'next'
import { FormaPrijave } from '@/components/prijava/forma'
import { Zaglavlje } from '@/components/zaglavlje'
import { opste, ponude } from '@/content/pocetna'
import { prijava } from '@/content/prijava'

export const metadata: Metadata = {
  title: `${prijava.naslov} | ${opste.ime}`,
  description: ponude.zajedno.opis,
}

export default function StranaPrijave() {
  return (
    <>
      <Zaglavlje nazad={prijava.nazad} />
      <main className="mx-auto max-w-225 px-6 pt-20 pb-30 tel:pt-10 tel:pb-16">
        <h1 className="text-h2 leading-[1.04] tracking-h2 text-balance">{prijava.naslov}</h1>
        <p className="mt-5 mb-14 max-w-[34em] text-20 text-siva-c8 tel:mb-10">{prijava.opis}</p>
        <FormaPrijave />
      </main>
    </>
  )
}
