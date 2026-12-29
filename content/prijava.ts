import { gdeSiTi, ponude } from './pocetna'

// Tekstovi za /prijava, /prijava/hvala, /pismo/potvrda i obaveštenje o kolačićima.

export const PUBLIKA = ['do 5.000', '5.000 do 20.000', '20.000 do 100.000', 'preko 100.000'] as const
export const MESTA = gdeSiTi.kartice.map((k) => k.naslov)

export const prijava = {
  naslov: 'Prijavi se za saradnju',
  opis: 'Napiši mi ko si i gde si sada. Što jasnije napišeš, to ću ti bolje odgovoriti.',
  nazad: 'Nazad na sajt',
  polja: {
    ime: 'Kako se zoveš',
    mejl: 'Tvoj mejl',
    profil: 'Link ka tvom profilu',
    publika: 'Koliko te ljudi prati',
    mesto: 'Gde si sada',
    znanje: 'Šta znaš i kome pomažeš',
    prodaja: 'Šta si do sada prodavao i kako je išlo',
    telefon: 'Telefon',
  },
  primeri: { mejl: 'ime@mejl.com', profil: 'instagram.com/ime ili @ime' },
  izaberi: 'Izaberi',
  neObavezno: 'nije obavezno',
  dugme: 'Pošalji prijavu',
  saljem: 'Šaljem...',
  napomena: ponude.zajedno.napomena,
  privatnost: 'Kako čuvam tvoje podatke',
  greske: {
    ime: 'Upiši ime.',
    mejl: 'Ovo ne liči na mejl adresu. Proveri je.',
    profil: 'Nalepi link ka profilu ili upiši @ime.',
    publika: 'Izaberi koliko te ljudi prati.',
    mesto: 'Izaberi gde si sada.',
    znanje: 'Napiši bar jednu rečenicu.',
    predugo: 'Ovo je predugačko, skrati malo.',
  },
}

export const hvala = {
  naslov: 'Prijava je stigla.',
  opis: 'Pogledaću tvoj profil i odgovoriti ti pisano, na mejl koji si ostavio.',
  rok: (dana: string) => `Odgovor stiže u roku od ${dana}.`,
  spam: 'Ako ga ne vidiš, pogledaj i u neželjenoj pošti.',
  dugme: 'Nazad na početnu',
}

export const potvrda = {
  poslato: 'Još jedan klik. Poslao sam ti mejl da potvrdiš adresu.',
  losMejl: 'Ovo ne liči na mejl adresu. Proveri je.',
  radim: 'Samo trenutak...',
  dugme: 'Potvrdi adresu',
  uspeh: 'Upao si. Vidimo se u utorak.',
  istekao: 'Ovaj link više ne važi.',
  istekaoOpis: 'Link za potvrdu važi 48 sati. Upiši mejl ponovo i poslaću ti novi.',
  ponovo: 'Upiši mejl ponovo',
  nazad: 'Nazad na početnu',
}

export const kolacici = {
  tekst: 'Brojim posete da vidim šta ljudima koristi. Mogu li da uključim kolačiće za statistiku?',
  da: 'Prihvatam',
  ne: 'Ne, hvala',
  link: 'Kolačići',
}
