import type { Metadata } from 'next'
import { PorukaStrane } from '@/components/poruka-strane'
import { opste } from '@/content/pocetna'
import { podesavanja } from '@/content/podesavanja'
import { hvala } from '@/content/prijava'

export const metadata: Metadata = {
  title: `${hvala.naslov} | ${opste.ime}`,
  robots: { index: false, follow: false },
}

export default function Hvala() {
  const { rokOdgovora } = podesavanja
  return (
    <PorukaStrane naslov={hvala.naslov} dugme={{ href: '/', tekst: hvala.dugme }}>
      {hvala.opis} {rokOdgovora && `${hvala.rok(rokOdgovora)} `}
      {hvala.spam}
    </PorukaStrane>
  )
}
