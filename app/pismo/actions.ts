'use server'

import { headers } from 'next/headers'
import { mejlPotvrda } from '@/content/mejlovi'
import { MejlPotvrda } from '@/emails/potvrda'
import { napraviZeton, procitajZeton } from '@/lib/link-potvrde'
import { previseSlanja } from '@/lib/ogranicenje'
import { dodajKontakt, posaljiMejl } from '@/lib/posta'
import { semaFaze, semaImena, semaMejla, semaPorekla } from '@/lib/provera'
import type { Poreklo } from '@/lib/poreklo'

type Upis = { mejl: string; ime: string; faza: string; poreklo: Poreklo; zamka: string }

/** Prvi korak: šalje mejl sa linkom za potvrdu. Adresa se još nigde ne upisuje. */
export async function traziPotvrdu(upis: Upis): Promise<'poslato' | 'mejl' | 'greska'> {
  const mejl = semaMejla.safeParse(upis?.mejl)
  if (!mejl.success) return 'mejl'
  const ime = semaImena.safeParse(upis.ime)
  const faza = semaFaze.safeParse(upis.faza)
  if (!ime.success || !faza.success) return 'greska'
  if (upis.zamka || (await previseSlanja('pismo', 5))) return 'greska'
  const { izvor, kampanja } = semaPorekla.parse(upis.poreklo ?? {})

  const zeton = napraviZeton({ mejl: mejl.data, ime: ime.data, faza: faza.data, izvor, kampanja })
  if (!zeton) return 'greska'
  const sajt =
    process.env.NODE_ENV === 'development'
      ? `http://${(await headers()).get('host')}`
      : (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://nikolamirkovic.com')
  const poslato = await posaljiMejl({
    za: mejl.data,
    naslov: mejlPotvrda.naslov,
    sadrzaj: MejlPotvrda({ link: `${sajt}/pismo/potvrda?z=${zeton}` }),
  })
  return poslato ? 'poslato' : 'greska'
}

/** Drugi korak: tek sada se adresa dodaje u Resend. */
export async function potvrdiAdresu(
  zeton: string,
): Promise<{ ishod: 'uspeh'; izvor: string } | { ishod: 'istekao' | 'greska' }> {
  const podaci = procitajZeton(String(zeton))
  if (!podaci) return { ishod: 'istekao' }
  return (await dodajKontakt(podaci)) ? { ishod: 'uspeh', izvor: podaci.izvor } : { ishod: 'greska' }
}
