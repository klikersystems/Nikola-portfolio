import type { Metadata } from 'next'
import { PotvrdaAdrese } from '@/components/potvrda-adrese'
import { opste } from '@/content/pocetna'
import { potvrda } from '@/content/prijava'

export const metadata: Metadata = {
  title: `${potvrda.dugme} | ${opste.ime}`,
  robots: { index: false, follow: false },
  // Link iz mejla sadrži adresu, pa se ne prosleđuje drugim sajtovima.
  referrer: 'no-referrer',
}

export default async function Potvrda({ searchParams }: PageProps<'/pismo/potvrda'>) {
  const { z } = await searchParams
  return <PotvrdaAdrese zeton={typeof z === 'string' ? z : ''} />
}
