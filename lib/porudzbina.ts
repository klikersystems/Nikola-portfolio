import { PROIZVODI, type Proizvod } from '@/content/kupovina'

// Šta je kupac uzeo na putu kroz kasu, da se na kraju prikaže pregled. Samo za prikaz, u
// sessionStorage: kad se poveže naplata, tačan spisak daje server.

const KLJUC = 'porudzbina'

export function porudzbina(): Proizvod[] {
  try {
    const s: unknown = JSON.parse(sessionStorage.getItem(KLJUC) ?? '[]')
    return Array.isArray(s) ? s.filter((p): p is Proizvod => typeof p === 'string' && p in PROIZVODI) : []
  } catch {
    return []
  }
}

export function zapamtiPorudzbinu(stavke: Proizvod[]) {
  try {
    sessionStorage.setItem(KLJUC, JSON.stringify([...new Set(stavke)]))
  } catch {
    // Bez skladišta nema pregleda, spisak je svakako u mejlu.
  }
}

/** Kupac može da se vrati nazad i promeni odluku, pa „ne“ sklanja proizvod. */
export function odluci(proizvod: Proizvod, uzima: boolean) {
  const ostalo = porudzbina().filter((p) => p !== proizvod)
  zapamtiPorudzbinu(uzima ? [...ostalo, proizvod] : ostalo)
}
