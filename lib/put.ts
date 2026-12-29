import { podesavanja } from '@/content/podesavanja'

// Izbor puta kod kartica (specifikacija 5.1). Stanje živi ovde, a na <html> se upisuje:
//   class="zakljucano"  strana staje kod kartica
//   data-put="a" | "b"  preporučen put, po njemu se menjaju ponude i kliker
// Zato ponude i ostale sekcije mogu da ostanu serverske komponente.

export type Kartica = 1 | 2 | 3 | 4
export type Strana = 'a' | 'b' | 'n'
export type Put = {
  kartica: Kartica | null
  /** Odgovor na pitanje kod kartice 2: true je više od 20.000 pratilaca. */
  preko20: boolean | null
  otvoreno: boolean
}

export const KLJUC = 'put'
/** Delovi strane koji su sakriveni dok je zaključano. */
export const SAKRIVENA_SIDRA = ['sam', 'prijava', 'kako', 'merim', 'ja', 'pitanja', 'pismo']
/** Iznad ove visine prozora zaključavanja nema, isto kao u globals.css. */
export const NAJVISI_PROZOR = 2400

export const NA_SERVERU: Put = { kartica: null, preko20: null, otvoreno: true }

let stanje: Put | null = null
const slusaoci = new Set<() => void>()

function procitaj(): Put {
  const sidro = SAKRIVENA_SIDRA.includes(location.hash.slice(1))
  const pocetno: Put = { kartica: null, preko20: null, otvoreno: !podesavanja.zaustaviKodKartica || sidro }
  try {
    const s = JSON.parse(sessionStorage.getItem(KLJUC) ?? 'null') as Partial<Put> | null
    if (!s) return pocetno
    const kartica = s.kartica && [1, 2, 3, 4].includes(s.kartica) ? s.kartica : null
    return {
      kartica,
      preko20: kartica === 2 && typeof s.preko20 === 'boolean' ? s.preko20 : null,
      otvoreno: pocetno.otvoreno || s.otvoreno === true,
    }
  } catch {
    return pocetno
  }
}

export const put = (): Put => (stanje ??= procitaj())

export function strana({ kartica, preko20 }: Put): Strana {
  if (kartica === 1) return 'a'
  if (kartica === 2) return preko20 === null ? 'n' : preko20 ? 'b' : 'a'
  return kartica ? 'b' : 'n'
}

/** Upisuje stanje na <html>, odakle ga čitaju stilovi i motor klikera. */
export function upisiNaStranu() {
  const html = document.documentElement
  const s = strana(put())
  html.classList.toggle('zakljucano', !put().otvoreno)
  if (s === 'n') delete html.dataset.put
  else html.dataset.put = s
}

export function skiniSaStrane() {
  document.documentElement.classList.remove('zakljucano')
  delete document.documentElement.dataset.put
}

export function promeniPut(novo: Partial<Put>) {
  stanje = { ...put(), ...novo }
  try {
    sessionStorage.setItem(KLJUC, JSON.stringify(stanje))
  } catch {
    // Privatni režim bez skladišta: izbor važi do osvežavanja strane.
  }
  upisiNaStranu()
  slusaoci.forEach((f) => f())
}

export const jeZakljucano = () =>
  document.documentElement.classList.contains('zakljucano') && window.innerHeight <= NAJVISI_PROZOR

export const naPromenuPuta = (f: () => void) => {
  slusaoci.add(f)
  return () => {
    slusaoci.delete(f)
  }
}

/** Ide u <head> i radi pre prvog crtanja, da strana ne trepne. Važi samo za početnu. */
export const skriptaZaZakljucavanje = podesavanja.zaustaviKodKartica
  ? `(function(){try{if(location.pathname!=='/')return;var s=null;try{s=JSON.parse(sessionStorage.getItem('${KLJUC}'))}catch(e){}if(!(s&&s.otvoreno)&&${JSON.stringify(SAKRIVENA_SIDRA)}.indexOf(location.hash.slice(1))<0)document.documentElement.classList.add('zakljucano')}catch(e){}})()`
  : ''
