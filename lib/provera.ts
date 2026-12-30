import { z } from 'zod'
import { MESTA, prijava, PUBLIKA } from '@/content/prijava'

// Ista provera u pregledaču i na serveru.

const g = prijava.greske
const PROFIL = /^(@[\w.]{2,40}|(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?)$/i
const red = (najvise: number) =>
  z
    .string()
    .transform((v) => v.replace(/\s+/g, ' ').trim())
    .pipe(z.string().max(najvise, g.predugo))
const pasus = z.string().trim().max(3000, g.predugo)

export const semaPrijave = z.object({
  ime: red(120).pipe(z.string().min(2, g.ime)),
  mejl: z.string().trim().max(200, g.predugo).pipe(z.email(g.mejl)),
  profil: red(300).pipe(z.string().regex(PROFIL, g.profil)),
  publika: z.enum(PUBLIKA, g.publika),
  mesto: z.enum(MESTA, g.mesto),
  znanje: pasus.min(10, g.znanje),
  prodaja: pasus,
  telefon: red(40),
})
export type Prijava = z.infer<typeof semaPrijave>
export type PoljePrijave = keyof Prijava
export const POLJA = Object.keys(semaPrijave.shape) as PoljePrijave[]

export const semaPorekla = z.object({
  izvor: red(120).catch('direktno'),
  medijum: red(120).optional().catch(undefined),
  kampanja: red(120).optional().catch(undefined),
  sadrzaj: red(120).optional().catch(undefined),
  prvaStrana: red(120).optional().catch(undefined),
})

export const semaImena = red(120).pipe(z.string().min(2))
export const semaFaze = z.enum(MESTA)
export const semaMejla = z.string().trim().max(200).pipe(z.email())

export function proveriPrijavu(podaci: FormData) {
  const r = semaPrijave.safeParse(Object.fromEntries(POLJA.map((p) => [p, String(podaci.get(p) ?? '')])))
  if (r.success) return { prijava: r.data, greske: null }
  const greske: Partial<Record<PoljePrijave, string>> = {}
  for (const i of r.error.issues) greske[i.path[0] as PoljePrijave] ??= i.message
  return { prijava: null, greske }
}
