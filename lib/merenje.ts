import { pristanak } from './pristanak'

// Jedino mesto sa kog se šalje u Google Analytics, i to tek posle pristanka.
// Ime, mejl i tekst prijave nikad ne idu ovde.

type Dogadjaji = {
  video_pusten: undefined
  video_napredak: { procenat: 25 | 50 | 75 | 100 }
  kartice_vidjene: undefined
  kartica_izabrana: { kartica: number }
  velicina_publike: { publika: 'do 50.000' | 'preko 50.000' }
  izbor_preskocen: undefined
  put_otvoren: { put: 'a' | 'b' | 'oba' | 'link' }
  ponuda_vidjena: { ponuda: 'sam' | 'zajedno' }
  cta_klik: { dugme: string; mesto: string }
  prijava_pocetak: undefined
  prijava_greska: { polje: string }
  prijava_poslata: { put: string; publika: string }
  pismo_poslato: { izvor: string }
  pismo_potvrdjeno: { izvor: string }
  mreza_klik: { mreza: string }
}

declare global {
  interface Window {
    dataLayer?: unknown[]
  }
}

const GA = process.env.NEXT_PUBLIC_GA_ID
let ukljuceno = false

function gtag(...args: unknown[]) {
  void args
  // Google očekuje baš objekat arguments, ne običan niz.
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer?.push(arguments)
}

/** Učitava Google Analytics. Zove se samo kad postoji pristanak. */
export function ukljuciMerenje() {
  if (!GA || pristanak() !== 'da') return
  Reflect.set(window, `ga-disable-${GA}`, false)
  if (ukljuceno) return
  ukljuceno = true
  window.dataLayer = window.dataLayer ?? []
  gtag('js', new Date())
  gtag('config', GA, process.env.NODE_ENV === 'production' ? {} : { debug_mode: true })
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA}`
  document.head.append(s)
}

/** Povučen pristanak: slanje prestaje, a kolačići za statistiku se brišu. */
export function iskljuciMerenje() {
  if (!GA) return
  Reflect.set(window, `ga-disable-${GA}`, true)
  const domen = location.hostname.replace(/^www\./, '')
  for (const c of document.cookie.split('; ')) {
    const ime = c.split('=')[0]
    if (!ime.startsWith('_ga')) continue
    document.cookie = `${ime}=; path=/; max-age=0`
    document.cookie = `${ime}=; path=/; domain=.${domen}; max-age=0`
  }
}

export function izmeri<K extends keyof Dogadjaji>(
  dogadjaj: K,
  ...[podaci]: Dogadjaji[K] extends undefined ? [] : [Dogadjaji[K]]
) {
  if (process.env.NODE_ENV === 'development') console.debug('[merenje]', dogadjaj, podaci ?? '')
  if (!GA || pristanak() !== 'da') return
  ukljuciMerenje()
  gtag('event', dogadjaj, podaci)
}
