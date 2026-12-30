import { uzorakPodesavanja } from './uzorak'

// Prekidači sajta. Dok je vrednost null, false ili prazan spisak, taj deo se NE prikazuje.

export type Izjava = { ime: string; opis: string; /** Jedna rečenica iz videa. Dok je nema, ne prikazuje se. */ recenica?: string }
export type Podesavanja = {
  /** Strana staje kod četiri kartice dok posetilac ne izabere. */
  zaustaviKodKartica: boolean
  /** Rezultati za Jelenu, Ivanu i Danicu. Dok je false, prava objava se prekida. */
  brojkePotvrdjene: boolean
  /** Prvi potez, broj u evrima. */
  cena: number
  /** Dodatak na kasi: „Prepiši i naplati“, broj u evrima. */
  cenaSkripti: number
  /** Prva ponuda posle kase: KlikerOS Autopilot. */
  cenaAutopilota: string
  /** KlikerOS Osnova, vidi je samo ko odbije Autopilot. */
  cenaOsnove: string
  /** Druga ponuda posle kase: Prva prodaja za 30 dana. */
  cenaPrveProdaje: string
  /** Adresa KlikerOS portala, dugme na /dobrodosao. */
  portal: string | null
  /** Nalog na KlikerOS-u posle 45 besplatnih dana, mesečno. */
  cenaNaloga: string
  /** Naplata radi. Dok je false, na pravom sajtu nema kase i strana vodi na besplatan plan. */
  naplataUkljucena: boolean
  /** Redovna cena, na primer '47 €'. Prikazuje se precrtana samo dok traje rok. */
  redovnaCena: string | null
  /** Do kada važi niža cena, na primer '2027-01-31T20:00:00+01:00'. */
  rok: string | null
  /** Broj slobodnih mesta za saradnju, od 0 do 4. */
  slobodnaMesta: number | null
  /** Povraćaj novca u roku od 7 dana: deo o garanciji na /prvi-potez. */
  povracajNovca: boolean
  /** Broj ljudi koji sada gledaju stranu. Samo stvaran broj. */
  gledaju: string | null
  ocena: { prosek: string; broj: string } | null
  logotipi: string[]
  bedzevi: string[]
  izjave: Izjava[]
  poruke: string[]
  /** Snimci ekrana iz KlikerOS-a, najviše tri. */
  klikerOs: string[]
  /** Sekcija sa videom. Dok video ne postoji, u ramu piše „Video stiže uskoro“. */
  prikaziVideo: boolean
  /** Oznaka YouTube videa, na primer 'dQw4w9WgXcQ'. Pre uključivanja YouTube dodati u politiku privatnosti. */
  vslId: string | null
  /** Kratak video na /partnerstvo, isto YouTube oznaka. */
  vslPartnerstvoId: string | null
  /** Za koliko odgovaraš na prijavu, na primer '24 sata'. */
  rokOdgovora: string | null
}

/**
 * Prazna mesta za logotipe, bedževe, izjave i poruke, dok pravi sadržaj ne stigne.
 * Na pravoj objavi se sama sakriju, da posetilac ne vidi prazna polja.
 */
const PRIKAZI_PRAZNA_MESTA = true
const prazna = PRIKAZI_PRAZNA_MESTA && process.env.VERCEL_ENV !== 'production'

const osnova: Podesavanja = {
  zaustaviKodKartica: true,
  brojkePotvrdjene: true,
  cena: 17,
  cenaSkripti: 17,
  cenaAutopilota: '197 €',
  cenaOsnove: '97 €',
  cenaPrveProdaje: '97 €',
  portal: null,
  cenaNaloga: '97 €',
  naplataUkljucena: false,
  redovnaCena: null,
  rok: null,
  slobodnaMesta: null,
  povracajNovca: true,
  gledaju: null,
  ocena: null,
  logotipi: prazna ? ['Logo 1', 'Logo 2', 'Logo 3', 'Logo 4', 'Logo 5', 'Logo 6'] : [],
  bedzevi: prazna ? ['Bedž 1', 'Bedž 2', 'Bedž 3'] : [],
  izjave: prazna
    ? [
        { ime: 'Jelena', opis: 'Jelena Krstić, vokalni trener' },
        { ime: 'Ivana', opis: 'Ivana Živojinović, Travel Akademija' },
        { ime: 'Danica', opis: 'Danica Gomilanović, health coach' },
      ]
    : [],
  poruke: prazna ? ['Poruka 1', 'Poruka 2', 'Poruka 3', 'Poruka 4'] : [],
  klikerOs: prazna ? ['KlikerOS 1', 'KlikerOS 2', 'KlikerOS 3'] : [],
  prikaziVideo: true,
  vslId: null,
  vslPartnerstvoId: null,
  rokOdgovora: '24 sata',
}

/** Prikaz sa svim praznim mestima iz reference. Samo za poređenje snimaka. */
export const uzorak = process.env.NEXT_PUBLIC_UZORAK === '1'

export const podesavanja: Podesavanja = uzorak ? { ...osnova, ...uzorakPodesavanja } : osnova

/** Van pravog sajta strane kupovine mogu da se prođu i bez naplate, da se vidi redosled. */
export const kupovinaVidljiva = podesavanja.naplataUkljucena || process.env.VERCEL_ENV !== 'production'
