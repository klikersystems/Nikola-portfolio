import { useSyncExternalStore } from 'react'

// Pristanak na kolačiće za statistiku. Pamti se u localStorage, bez servera.

const KLJUC = 'pristanak'
export type Pristanak = 'da' | 'ne' | null
/** 'server': još ne znamo, pa se ništa ne prikazuje. 'pitaj': obaveštenje je otvoreno. */
type Stanje = 'server' | 'pitaj' | 'da' | 'ne'

const slusaoci = new Set<() => void>()
let ponovoOtvoreno = false
let bezSkladista: Pristanak = null

export function pristanak(): Pristanak {
  try {
    const v = localStorage.getItem(KLJUC)
    return v === 'da' || v === 'ne' ? v : null
  } catch {
    return bezSkladista
  }
}

const javi = () => slusaoci.forEach((f) => f())

export function upisiPristanak(v: 'da' | 'ne') {
  bezSkladista = v
  try {
    localStorage.setItem(KLJUC, v)
  } catch {
    // Bez skladišta izbor važi do zatvaranja strane.
  }
  ponovoOtvoreno = false
  javi()
}

export function pitajPonovo() {
  ponovoOtvoreno = true
  javi()
}

const slusaj = (f: () => void) => {
  slusaoci.add(f)
  return () => {
    slusaoci.delete(f)
  }
}
const sada = (): Stanje => (ponovoOtvoreno ? 'pitaj' : (pristanak() ?? 'pitaj'))
export const usePristanak = () => useSyncExternalStore<Stanje>(slusaj, sada, () => 'server')
