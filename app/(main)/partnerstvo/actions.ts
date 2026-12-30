'use server'

import { createHash } from 'node:crypto'
import { gdeSiTi, MEJL } from '@/content/pocetna'
import { mejlKandidatu, mejlNikoli } from '@/content/mejlovi'
import { MejlKandidatu } from '@/emails/kandidatu'
import { MejlNikoli } from '@/emails/nikoli'
import { previseSlanja } from '@/lib/ogranicenje'
import { posaljiMejl, probno } from '@/lib/posta'
import { proveriPrijavu, semaPorekla, type PoljePrijave } from '@/lib/provera'

export type StanjePrijave = {
  ishod: 'prazno' | 'poslato' | 'polja' | 'slanje'
  greske?: Partial<Record<PoljePrijave, string>>
}

const NAJKRACE_POPUNJAVANJE_MS = 3000

function objekat(v: FormDataEntryValue | null): Record<string, unknown> {
  try {
    const o: unknown = JSON.parse(String(v ?? '{}'))
    return o && typeof o === 'object' ? (o as Record<string, unknown>) : {}
  } catch {
    return {}
  }
}

/** Šta je izabrao na kartici, rečima, za mejl Nikoli. */
function izborRecima(o: Record<string, unknown>) {
  const kartica = gdeSiTi.kartice[Number(o.kartica) - 1]
  if (!kartica) return 'nije izabrao karticu'
  const publika = o.preko50 === true ? `, ${gdeSiTi.preko50}` : o.preko50 === false ? `, ${gdeSiTi.do50}` : ''
  return kartica.naslov + publika
}

export async function posaljiPrijavu(_pre: StanjePrijave, podaci: FormData): Promise<StanjePrijave> {
  const { prijava, greske } = proveriPrijavu(podaci)
  if (!prijava) return { ishod: 'polja', greske }

  // Roboti: skriveno polje, prebrzo popunjavanje i previše slanja. I tada se javlja greška
  // sa mejl adresom, da prijava pravog čoveka nikad ne nestane tiho.
  const trajanje = Number(podaci.get('trajanje') || Infinity)
  if (podaci.get('sajt') || trajanje < NAJKRACE_POPUNJAVANJE_MS || (await previseSlanja('prijava', 5))) {
    return { ishod: 'slanje' }
  }

  const poreklo = semaPorekla.parse({ izvor: 'direktno', ...objekat(podaci.get('poreklo')) })
  const izbor = izborRecima(objekat(podaci.get('put')))
  // Ista prijava poslata dva puta daje isti ključ, pa Resend drugu ne šalje.
  const otisak = createHash('sha256').update(JSON.stringify([prijava, izbor, poreklo])).digest('hex')

  const stiglo = await posaljiMejl({
    za: process.env.PRIJAVE_STIZU_NA ?? (probno ? MEJL : ''),
    naslov: mejlNikoli.naslov(prijava.ime, prijava.publika),
    sadrzaj: MejlNikoli({ prijava, izbor, poreklo }),
    odgovorNa: prijava.mejl,
    jednom: `prijava-${otisak}`,
  })
  if (!stiglo) return { ishod: 'slanje' }

  // Prijava je već kod Nikole, pa neuspela potvrda kandidatu nije greška za posetioca.
  await posaljiMejl({
    za: prijava.mejl,
    naslov: mejlKandidatu.naslov,
    sadrzaj: MejlKandidatu({ ime: prijava.ime }),
    odgovorNa: process.env.PRIJAVE_STIZU_NA ?? MEJL,
    jednom: `potvrda-${otisak}`,
  })
  return { ishod: 'poslato' }
}
