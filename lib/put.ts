import { podesavanja } from '@/content/podesavanja'

// Izbor puta kod kartica (specifikacija 5.1). Stanje živi ovde, a na <html> se upisuje:
//   class="zakljucano"  strana staje kod kartica
//   data-put="a" | "b"  preporučen put, po njemu se menjaju ponude i kliker
// Zato ponude i ostale sekcije mogu da ostanu serverske komponente.

export type Kartica = 1 | 2 | 3 | 4
export type Strana = 'a' | 'b' | 'n'
export type Put = {
  kartica: Kartica | null
  /** Odgovor na pitanje kod kartica 2, 3 i 4: true je više od 50.000 pratilaca. */
  preko50: boolean | null
  otvoreno: boolean
}

export const KLJUC = 'put'
/** Delovi strane koji su sakriveni dok je zaključano. */
export const SAKRIVENA_SIDRA = ['sam', 'zajedno', 'merim', 'pitanja', 'pismo']
/** Iznad ove visine prozora zaključavanja nema, isto kao u globals.css. */
export const NAJVISI_PROZOR = 2400

export const NA_SERVERU: Put = { kartica: null, preko50: null, otvoreno: true }

let stanje: Put | null = null
const slusaoci = new Set<() => void>()

function procitaj(): Put {
  const sidro = SAKRIVENA_SIDRA.includes(location.hash.slice(1))
  const pocetno: Put = { kartica: null, preko50: null, otvoreno: !podesavanja.zaustaviKodKartica || sidro }
  try {
    const s = JSON.parse(sessionStorage.getItem(KLJUC) ?? 'null') as Partial<Put> | null
    if (!s) return pocetno
    const kartica = s.kartica && [1, 2, 3, 4].includes(s.kartica) ? s.kartica : null
    return {
      kartica,
      preko50: kartica && kartica > 1 && typeof s.preko50 === 'boolean' ? s.preko50 : null,
      otvoreno: pocetno.otvoreno || s.otvoreno === true,
    }
  } catch {
    return pocetno
  }
}

export const put = (): Put => (stanje ??= procitaj())

export function strana({ kartica, preko50 }: Put): Strana {
  if (kartica === 1) return 'a'
  if (!kartica || preko50 === null) return 'n'
  return preko50 ? 'b' : 'a'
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
