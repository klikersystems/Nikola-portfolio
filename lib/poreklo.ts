// Odakle je posetilac došao. Čuva se samo pri prvom dolasku, do zatvaranja kartice,
// i šalje uz prijavu i pismo.

export type Poreklo = { izvor: string; medijum?: string; kampanja?: string; sadrzaj?: string; prvaStrana?: string }

const KLJUC = 'poreklo'
const kratko = (v: string | null) => v?.trim().slice(0, 120) || undefined

export function zapamtiPoreklo() {
  try {
    if (sessionStorage.getItem(KLJUC)) return
    const q = new URLSearchParams(location.search)
    let sa: string | undefined
    try {
      const r = new URL(document.referrer)
      if (r.host !== location.host) sa = r.host.replace(/^www\./, '')
    } catch {
      // Nema adrese sa koje je došao.
    }
    const p: Poreklo = {
      izvor: kratko(q.get('utm_source')) ?? kratko(sa ?? null) ?? 'direktno',
      medijum: kratko(q.get('utm_medium')),
      kampanja: kratko(q.get('utm_campaign')),
      sadrzaj: kratko(q.get('utm_content')),
      prvaStrana: kratko(location.pathname),
    }
    sessionStorage.setItem(KLJUC, JSON.stringify(p))
  } catch {
    // Bez skladišta se poreklo ne pamti.
  }
}

export function poreklo(): Poreklo {
  try {
    const p = JSON.parse(sessionStorage.getItem(KLJUC) ?? 'null') as Poreklo | null
    if (p?.izvor) return p
  } catch {
    // Pada na „direktno“.
  }
  return { izvor: 'direktno' }
}
