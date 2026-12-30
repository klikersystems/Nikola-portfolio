import 'server-only'
import { createHmac, timingSafeEqual } from 'node:crypto'
import { z } from 'zod'

// Potpisan link za potvrdu mejla. Sve što treba je u samom linku, pa baza nije potrebna.

const VAZI_MS = 48 * 60 * 60 * 1000
const sema = z.object({
  mejl: z.email(),
  ime: z.string(),
  faza: z.string(),
  izvor: z.string(),
  kampanja: z.string().optional(),
  istice: z.number(),
})
export type PodaciLinka = Omit<z.infer<typeof sema>, 'istice'>

function tajna() {
  const t = process.env.TAJNA_ZA_POTVRDU
  if (t) return t
  if (process.env.NODE_ENV === 'development') return 'samo-za-probu-na-racunaru'
  return null
}
const potpis = (telo: string, t: string) => createHmac('sha256', t).update(telo).digest('base64url')

export function napraviZeton(podaci: PodaciLinka): string | null {
  const t = tajna()
  if (!t) {
    console.error('[pismo] Nedostaje TAJNA_ZA_POTVRDU.')
    return null
  }
  const telo = Buffer.from(JSON.stringify({ ...podaci, istice: Date.now() + VAZI_MS })).toString('base64url')
  return `${telo}.${potpis(telo, t)}`
}

export function procitajZeton(zeton: string): PodaciLinka | null {
  const t = tajna()
  const [telo, p] = zeton.split('.')
  if (!t || !telo || !p) return null
  const dato = Buffer.from(p)
  const treba = Buffer.from(potpis(telo, t))
  if (dato.length !== treba.length || !timingSafeEqual(dato, treba)) return null
  try {
    const r = sema.safeParse(JSON.parse(Buffer.from(telo, 'base64url').toString()))
    return r.success && r.data.istice > Date.now() ? r.data : null
  } catch {
    return null
  }
}
