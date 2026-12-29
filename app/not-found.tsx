import type { Metadata } from 'next'
import { PorukaStrane } from '@/components/poruka-strane'
import { nemaStrane, opste } from '@/content/pocetna'

export const metadata: Metadata = { title: `${nemaStrane.naslov} | ${opste.ime}` }

export default function NemaStrane() {
  return <PorukaStrane naslov={nemaStrane.naslov} dugme={{ href: '/', tekst: nemaStrane.dugme }} />
}
