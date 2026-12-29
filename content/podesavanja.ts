import { uzorakPodesavanja } from './uzorak'

// Prekidači sajta. Dok je vrednost null, false ili prazan spisak, taj deo se NE prikazuje.

export type Izjava = { ime: string; opis: string; /** Jedna rečenica iz videa. Dok je nema, ne prikazuje se. */ recenica?: string }
export type Podesavanja = {
  /** Strana staje kod četiri kartice dok posetilac ne izabere. */
  zaustaviKodKartica: boolean
  /** Rezultati za Jelenu, Ivanu i Danicu. Dok je false, prava objava se prekida. */
  brojkePotvrdjene: boolean
  /** Cena treninga koja se sada naplaćuje. */
  cena: string
  /** Redovna cena, na primer '467 $'. Prikazuje se precrtana samo dok traje rok. */
  redovnaCena: string | null
  /** Do kada važi niža cena, na primer '2027-01-31T20:00:00+01:00'. */
  rok: string | null
  /** Broj slobodnih mesta za saradnju, od 0 do 4. */
  slobodnaMesta: number | null
  /** Povraćaj novca u roku od 7 dana: rečenica ispod cene i peto pitanje. */
  povracajNovca: boolean
  /** Broj ljudi koji sada gledaju stranu. Samo stvaran broj. */
  gledaju: string | null
  ocena: { prosek: string; broj: string } | null
  logotipi: string[]
  bedzevi: string[]
  izjave: Izjava[]
  poruke: string[]
  /** Sekcija sa videom. Dok video ne postoji, u ramu piše „Video stiže uskoro“. */
  prikaziVideo: boolean
  /** Oznaka YouTube videa, na primer 'dQw4w9WgXcQ'. Pre uključivanja YouTube dodati u politiku privatnosti. */
  vslId: string | null
  /** Za koliko odgovaraš na prijavu, na primer 'tri radna dana'. */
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
  brojkePotvrdjene: false,
  cena: '17 $',
  redovnaCena: null,
  rok: null,
  slobodnaMesta: null,
  povracajNovca: false,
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
  prikaziVideo: true,
  vslId: null,
  rokOdgovora: null,
}

/** Prikaz sa svim praznim mestima iz reference. Samo za poređenje snimaka. */
export const uzorak = process.env.NEXT_PUBLIC_UZORAK === '1'

export const podesavanja: Podesavanja = uzorak ? { ...osnova, ...uzorakPodesavanja } : osnova
